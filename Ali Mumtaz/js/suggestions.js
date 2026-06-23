// suggestions.js — Rule-based "AI" rewrite engine
window.ResumeSuggestions = (function () {

  const findWeakOpener = function (bullet) {
    const lower = bullet.toLowerCase();
    let earliest = null;
    PhraseBank.weakOpeners.forEach(function (w) {
      const idx = lower.indexOf(w);
      if (idx >= 0 && (earliest === null || idx < earliest.idx)) {
        earliest = { phrase: w, idx: idx };
      }
    });
    return earliest;
  };

  const suggestForBullet = function (bullet) {
    const issues = [];
    const weak = findWeakOpener(bullet);
    if (weak) {
      issues.push({
        type: 'weak-verb',
        message: 'Weak phrase "' + weak.phrase + '" — replace with: ' + PhraseBank.rewriteMap[weak.phrase],
        rewrite: rewriteWeak(bullet, weak)
      });
    }
    if (!/\d/.test(bullet)) {
      issues.push({
        type: 'no-numbers',
        message: 'Bullet lacks measurable impact (no numbers, %, $, or counts).',
        rewrite: bullet + ' — quantify it: e.g. "improved X by Y%" or "for N users".'
      });
    }
    if (bullet.length < 40) {
      issues.push({
        type: 'too-short',
        message: 'Bullet is very short — add context: what, how, and the impact.',
        rewrite: null
      });
    }
    return issues;
  };

  const rewriteWeak = function (bullet, weak) {
    const replacement = PhraseBank.rewriteMap[weak.phrase].split(' / ')[0];
    const before = bullet.substring(0, weak.idx);
    const after  = bullet.substring(weak.idx + weak.phrase.length);
    return (before + replacement + after).trim();
  };

  const runAll = function (resume) {
    const out = [];
    (resume.experience || []).forEach(function (xp, xi) {
      (xp.bullets || []).forEach(function (b, bi) {
        const issues = suggestForBullet(b);
        if (issues.length) {
          out.push({
            location: 'Experience #' + (xi + 1) + ' (' + (xp.role || 'Untitled') + ') — bullet ' + (bi + 1),
            original: b,
            issues: issues
          });
        }
      });
    });

    // Summary check
    if (resume.summary) {
      const weak = findWeakOpener(resume.summary);
      if (weak) {
        out.push({
          location: 'Professional Summary',
          original: resume.summary,
          issues: [{
            type: 'weak-verb',
            message: 'Summary uses weak phrase "' + weak.phrase + '"',
            rewrite: rewriteWeak(resume.summary, weak)
          }]
        });
      }
    }

    // Section coverage
    PhraseBank.requiredSections.forEach(function (s) {
      if (!(resume[s] || []).length) {
        out.push({
          location: 'Missing Section',
          original: '(empty)',
          issues: [{
            type: 'missing-section',
            message: 'Add a "' + s.charAt(0).toUpperCase() + s.slice(1) + '" section — required for ATS parsing.',
            rewrite: null
          }]
        });
      }
    });

    return out;
  };

  return {
    runAll: runAll,
    suggestForBullet: suggestForBullet
  };
})();
