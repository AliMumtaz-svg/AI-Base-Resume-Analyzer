// analyzer.js — ATS scoring engine + suggestion runner
window.ResumeAnalyzer = (function () {
  // Flatten the resume object into one searchable text blob
  const flatten = function (resume) {
    const parts = [];
    if (resume.contact) {
      parts.push(resume.contact.name, resume.contact.title);
    }
    parts.push(resume.summary || "");
    (resume.experience || []).forEach(function (x) {
      parts.push(x.role, x.company, x.location, (x.bullets || []).join(" "));
    });
    (resume.education || []).forEach(function (e) {
      parts.push(e.degree, e.institution, e.notes);
    });
    (resume.skills || []).forEach(function (s) {
      parts.push(s);
    });
    (resume.projects || []).forEach(function (p) {
      parts.push(p.name, p.tech, p.description);
    });
    (resume.certifications || []).forEach(function (c) {
      parts.push(c.name, c.issuer);
    });
    return parts.filter(Boolean).join(" ").toLowerCase();
  };

  // NEW: Get searchable text from either structured resume or uploaded raw text
  const getResumeText = function (resume) {
    if (resume && resume.rawText) {
      return resume.rawText.toLowerCase();
    }
    return flatten(resume);
  };

  // Tokenize text into meaningful keywords (filter stop words & length)
  const tokenize = function (text) {
    return text
      .toLowerCase()
      .replace(/[^a-z0-9+#\.\-\s]/g, " ")
      .split(/\s+/)
      .filter(function (w) {
        if (!w) return false;
        if (w.length < 3) return false;
        if (PhraseBank.stopWords.has(w)) return false;
        return true;
      });
  };

  // Extract top N most-frequent keywords from job description
  const extractKeywords = function (jdText, topN) {
    const tokens = tokenize(jdText);
    const freq = {};
    tokens.forEach(function (t) {
      freq[t] = (freq[t] || 0) + 1;
    });
    return Object.keys(freq)
      .map(function (k) {
        return { word: k, count: freq[k] };
      })
      .sort(function (a, b) {
        return b.count - a.count;
      })
      .slice(0, topN || 25);
  };

  // ── Sub-score 1: Keyword match (0-60) ──────────────────────
  const scoreKeywordMatch = function (resumeText, keywords) {
    if (!keywords.length) return { score: 0, found: [], missing: [] };
    let matched = 0;
    const found = [];
    const missing = [];
    keywords.forEach(function (kw) {
      if (resumeText.indexOf(kw.word) >= 0) {
        matched++;
        found.push(kw.word);
      } else {
        missing.push(kw.word);
      }
    });
    const pct = matched / keywords.length;
    return {
      score: Math.round(pct * 60),
      found: found,
      missing: missing,
      total: keywords.length,
      matched: matched,
    };
  };

  // ── Sub-score 2: Section completeness (0-20) ───────────────
  const scoreCompleteness = function (resume) {
    const required = PhraseBank.requiredSections;
    let present = 0;
    const missingSections = [];
    required.forEach(function (s) {
      if ((resume[s] || []).length > 0) present++;
      else missingSections.push(s);
    });
    const hasSummary = !!(resume.summary && resume.summary.trim().length > 30);
    const hasContact = !!(resume.contact && resume.contact.email);
    const ratio =
      (present + (hasSummary ? 1 : 0) + (hasContact ? 1 : 0)) /
      (required.length + 2);
    return {
      score: Math.round(ratio * 20),
      missingSections: missingSections,
      hasSummary: hasSummary,
      hasContact: hasContact,
    };
  };

  // ── Sub-score 3: Quality (0-20) ────────────────────────────
  // Penalise weak openers; reward bullets containing numbers
  const scoreQuality = function (resume) {
    const bullets = [];
    (resume.experience || []).forEach(function (x) {
      (x.bullets || []).forEach(function (b) {
        bullets.push(b);
      });
    });
    if (!bullets.length)
      return { score: 0, weakBullets: [], strongBullets: 0, totalBullets: 0 };

    let weakCount = 0;
    let withNumbers = 0;
    const weakBullets = [];

    bullets.forEach(function (b) {
      const lower = b.toLowerCase();
      const isWeak = PhraseBank.weakOpeners.some(function (w) {
        return lower.indexOf(w) >= 0;
      });
      if (isWeak) {
        weakCount++;
        weakBullets.push(b);
      }
      if (/\d/.test(b)) withNumbers++;
    });

    const strongPct = 1 - weakCount / bullets.length;
    const numberPct = withNumbers / bullets.length;
    const combined = strongPct * 0.6 + numberPct * 0.4;

    return {
      score: Math.round(combined * 20),
      weakBullets: weakBullets,
      weakCount: weakCount,
      withNumbers: withNumbers,
      totalBullets: bullets.length,
    };
  };

  // ── Public: full report ────────────────────────────────────
  const analyze = function (resume, jobDescription) {
    const resumeText = getResumeText(resume); // ← Updated line
    const keywords = extractKeywords(jobDescription, 25);
    const kw = scoreKeywordMatch(resumeText, keywords);
    const comp = scoreCompleteness(resume);
    const qual = scoreQuality(resume);
    const total = kw.score + comp.score + qual.score;
    return {
      total: total,
      keyword: kw,
      completeness: comp,
      quality: qual,
      keywords: keywords,
    };
  };

  return {
    analyze: analyze,
    extractKeywords: extractKeywords,
    flatten: flatten,
  };
})();
