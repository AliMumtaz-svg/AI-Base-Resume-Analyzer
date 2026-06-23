// analyzer-page.js — UI wiring for analyzer.html
(function () {
  if (!document.getElementById("jdInput")) return;

  const jdInput = document.getElementById("jdInput");
  const runBtn = document.getElementById("runBtn");
  const sampleBtn = document.getElementById("sampleJdBtn");
  const results = document.getElementById("results");
  const placeholder = document.getElementById("resultsPlaceholder");
  const warn = document.getElementById("noResumeWarning");

  if (!ResumeStorage.exists()) {
    warn.style.display = "block";
  }

  const SAMPLE_JD =
    "We are hiring a Full-Stack Software Engineer with strong experience in JavaScript, React, Node.js, and PostgreSQL. The ideal candidate will have built scalable web applications, optimized API performance, and worked with Docker and AWS. You will lead the development of new features, collaborate with cross-functional teams, and mentor junior engineers. Required: 3+ years experience, TypeScript, REST APIs, Git, agile methodologies. Bonus: Redis, microservices, GraphQL.";

  sampleBtn.addEventListener("click", function () {
    jdInput.value = SAMPLE_JD;
  });

  const scoreClass = function (score) {
    if (score >= 75) return "score-badge--high";
    if (score >= 50) return "score-badge--mid";
    return "score-badge--low";
  };

  const chipsHTML = function (items, cls) {
    if (!items.length) return '<em style="color:var(--color-muted);">None</em>';
    return items
      .map(function (w) {
        return '<span class="chip ' + cls + '">' + w + "</span>";
      })
      .join(" ");
  };

  const renderReport = function (report, resume) {
    const tier = scoreClass(report.total);
    const suggestions = ResumeSuggestions.runAll(resume);

    let html = "";

    // Overall score panel
    html += '<div class="panel">';
    html += '<div class="score-row">';
    html += '<div class="score-badge ' + tier + '">' + report.total + "</div>";
    html += '<div class="score-row__info">';
    html += '<div class="score-row__title">ATS Match Score</div>';
    html +=
      '<div class="score-row__sub">' +
      (report.total >= 75
        ? "Strong match — great work!"
        : report.total >= 50
          ? "Moderate match — apply the suggestions below."
          : "Low match — your resume needs significant alignment.") +
      "</div>";
    html += "</div>";
    html += "</div>";

    html += '<div class="score-grid">';
    html +=
      '<div class="score-grid__cell"><div class="score-grid__n">' +
      report.keyword.score +
      '/60</div><div class="score-grid__l">Keyword Match</div></div>';
    html +=
      '<div class="score-grid__cell"><div class="score-grid__n">' +
      report.completeness.score +
      '/20</div><div class="score-grid__l">Completeness</div></div>';
    html +=
      '<div class="score-grid__cell"><div class="score-grid__n">' +
      report.quality.score +
      '/20</div><div class="score-grid__l">Quality</div></div>';
    html += "</div>";
    html += "</div>";

    // Keyword breakdown
    html += '<div class="panel">';
    html += '<h2 class="panel__title">Keyword Analysis</h2>';
    html +=
      '<p style="font-size:.85rem; color:var(--color-muted); margin-bottom:.5rem;">Matched <strong>' +
      report.keyword.matched +
      "</strong> of <strong>" +
      report.keyword.total +
      "</strong> top keywords from the job description.</p>";
    html += '<h4 class="mini-h">Found in your resume</h4>';
    html +=
      '<div class="chip-row">' +
      chipsHTML(report.keyword.found, "chip--found") +
      "</div>";
    html +=
      '<h4 class="mini-h" style="margin-top:.85rem;">Missing — consider adding</h4>';
    html +=
      '<div class="chip-row">' +
      chipsHTML(report.keyword.missing, "chip--missing") +
      "</div>";
    html += "</div>";

    // Completeness
    html += '<div class="panel">';
    html += '<h2 class="panel__title">Section Completeness</h2>';
    html += '<ul class="check-list">';
    html +=
      "<li>" +
      (report.completeness.hasContact ? "✅" : "❌") +
      " Contact info (email present)</li>";
    html +=
      "<li>" +
      (report.completeness.hasSummary ? "✅" : "❌") +
      " Professional summary (30+ chars)</li>";
    html +=
      "<li>" +
      (!report.completeness.missingSections.includes("experience")
        ? "✅"
        : "❌") +
      " Experience section</li>";
    html +=
      "<li>" +
      (!report.completeness.missingSections.includes("education")
        ? "✅"
        : "❌") +
      " Education section</li>";
    html +=
      "<li>" +
      (!report.completeness.missingSections.includes("skills") ? "✅" : "❌") +
      " Skills section</li>";
    html += "</ul>";
    html += "</div>";

    // Quality
    html += '<div class="panel">';
    html += '<h2 class="panel__title">Bullet-Point Quality</h2>';
    html += '<p style="font-size:.9rem; margin-bottom:.5rem;">';
    html +=
      "Out of <strong>" + report.quality.totalBullets + "</strong> bullets: ";
    html +=
      "<strong>" +
      report.quality.withNumbers +
      "</strong> contain numbers/impact &middot; ";
    html +=
      "<strong>" + report.quality.weakCount + "</strong> use weak phrasing.";
    html += "</p>";
    if (report.quality.weakBullets.length) {
      html +=
        '<details><summary style="cursor:pointer; color:var(--color-primary); font-weight:600;">Show weak bullets (' +
        report.quality.weakBullets.length +
        ")</summary>";
      html += '<ul style="margin-top:.5rem; padding-left:1.25rem;">';
      report.quality.weakBullets.forEach(function (b) {
        html +=
          '<li style="font-size:.88rem; margin-bottom:.3rem;">' + b + "</li>";
      });
      html += "</ul></details>";
    }
    html += "</div>";

    // AI Suggestions
    html += '<div class="panel">';
    html += '<h2 class="panel__title">🤖 AI Suggestions</h2>';
    if (!suggestions.length) {
      html +=
        '<p style="color:#15803d; font-weight:600;">✓ No issues found — your resume looks well-written!</p>';
    } else {
      html +=
        '<p style="font-size:.85rem; color:var(--color-muted); margin-bottom:.75rem;">' +
        suggestions.length +
        " item" +
        (suggestions.length === 1 ? "" : "s") +
        " to improve:</p>";
      suggestions.forEach(function (s) {
        html += '<div class="suggestion">';
        html += '<div class="suggestion__loc">' + s.location + "</div>";
        html +=
          '<div class="suggestion__orig"><strong>Current:</strong> ' +
          s.original +
          "</div>";
        s.issues.forEach(function (i) {
          html += '<div class="suggestion__issue">⚠ ' + i.message + "</div>";
          if (i.rewrite)
            html +=
              '<div class="suggestion__fix"><strong>Try:</strong> ' +
              i.rewrite +
              "</div>";
        });
        html += "</div>";
      });
    }
    html += "</div>";

    results.innerHTML = html;
    placeholder.style.display = "none";
    results.style.display = "block";
  };

  // ==================== NEW: Support for Uploaded Resume ====================
  function getResumeForAnalysis() {
    // Prefer uploaded resume if available
    if (
      typeof window.uploadedResumeText !== "undefined" &&
      window.uploadedResumeText
    ) {
      return {
        rawText: window.uploadedResumeText,
        name: window.uploadedResumeName || "Uploaded Resume",
      };
    }
    // Fallback to saved resume
    if (ResumeStorage.exists()) {
      return ResumeStorage.load();
    }
    return null;
  }

  // Expose function for upload button in HTML
  window.setUploadedResume = function (text, filename) {
    window.uploadedResumeText = text;
    window.uploadedResumeName = filename;
  };
  // =====================================================================

  runBtn.addEventListener("click", function () {
    const jd = jdInput.value.trim();
    if (!jd) {
      alert("Please paste a job description first.");
      return;
    }

    const resume = getResumeForAnalysis();

    if (!resume) {
      alert(
        "No resume found. Please build one in the Builder or upload a resume file.",
      );
      return;
    }

    const report = ResumeAnalyzer.analyze(resume, jd);
    renderReport(report, resume);
  });
})();
