// templates.js — Strategy pattern: each template is a function (resume) -> HTML
window.ResumeTemplates = (function () {

  const esc = function (s) {
    if (s == null) return '';
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  };

  const joinDates = function (s, e) {
    if (!s && !e) return '';
    if (!e) return esc(s);
    return esc(s) + ' &mdash; ' + esc(e);
  };

  const expBlock = function (xp) {
    const bullets = (xp.bullets || []).filter(Boolean).map(function (b) {
      return '<li>' + esc(b) + '</li>';
    }).join('');
    return '' +
      '<div class="r-item">' +
        '<div class="r-item__head">' +
          '<strong>' + esc(xp.role || '') + '</strong>' +
          (xp.company ? ' &middot; <span class="r-item__org">' + esc(xp.company) + '</span>' : '') +
          '<span class="r-item__dates">' + joinDates(xp.start, xp.end) + '</span>' +
        '</div>' +
        (xp.location ? '<div class="r-item__sub">' + esc(xp.location) + '</div>' : '') +
        (bullets ? '<ul class="r-bullets">' + bullets + '</ul>' : '') +
      '</div>';
  };

  const eduBlock = function (ed) {
    return '' +
      '<div class="r-item">' +
        '<div class="r-item__head">' +
          '<strong>' + esc(ed.degree || '') + '</strong>' +
          (ed.institution ? ' &middot; <span class="r-item__org">' + esc(ed.institution) + '</span>' : '') +
          '<span class="r-item__dates">' + joinDates(ed.start, ed.end) + '</span>' +
        '</div>' +
        (ed.location ? '<div class="r-item__sub">' + esc(ed.location) + '</div>' : '') +
        (ed.notes ? '<div class="r-item__notes">' + esc(ed.notes) + '</div>' : '') +
      '</div>';
  };

  const projBlock = function (p) {
    return '' +
      '<div class="r-item">' +
        '<div class="r-item__head">' +
          '<strong>' + esc(p.name || '') + '</strong>' +
          (p.tech ? ' <span class="r-item__sub">(' + esc(p.tech) + ')</span>' : '') +
        '</div>' +
        (p.description ? '<div class="r-item__notes">' + esc(p.description) + '</div>' : '') +
        (p.link ? '<div class="r-item__sub">' + esc(p.link) + '</div>' : '') +
      '</div>';
  };

  const certBlock = function (c) {
    return '<li>' + esc(c.name || '') +
      (c.issuer ? ' &middot; ' + esc(c.issuer) : '') +
      (c.year ? ' (' + esc(c.year) + ')' : '') + '</li>';
  };

  const contactLine = function (c) {
    const bits = [c.email, c.phone, c.location, c.linkedin, c.website]
      .filter(Boolean).map(esc).join(' &middot; ');
    return bits ? '<div class="r-contact">' + bits + '</div>' : '';
  };

  const buildBody = function (resume) {
    const parts = [];

    parts.push(
      '<header class="r-header">' +
        '<h1 class="r-name">' + esc(resume.contact.name || 'Your Name') + '</h1>' +
        (resume.contact.title ? '<div class="r-title">' + esc(resume.contact.title) + '</div>' : '') +
        contactLine(resume.contact) +
      '</header>'
    );

    if (resume.summary) {
      parts.push(
        '<section class="r-section">' +
          '<h2 class="r-section__title">Professional Summary</h2>' +
          '<p class="r-summary">' + esc(resume.summary) + '</p>' +
        '</section>'
      );
    }

    if (resume.experience && resume.experience.length) {
      parts.push(
        '<section class="r-section">' +
          '<h2 class="r-section__title">Experience</h2>' +
          resume.experience.map(expBlock).join('') +
        '</section>'
      );
    }

    if (resume.education && resume.education.length) {
      parts.push(
        '<section class="r-section">' +
          '<h2 class="r-section__title">Education</h2>' +
          resume.education.map(eduBlock).join('') +
        '</section>'
      );
    }

    if (resume.skills && resume.skills.length) {
      parts.push(
        '<section class="r-section">' +
          '<h2 class="r-section__title">Skills</h2>' +
          '<div class="r-skills">' +
            resume.skills.map(function (s) { return '<span class="r-skill">' + esc(s) + '</span>'; }).join('') +
          '</div>' +
        '</section>'
      );
    }

    if (resume.projects && resume.projects.length) {
      parts.push(
        '<section class="r-section">' +
          '<h2 class="r-section__title">Projects</h2>' +
          resume.projects.map(projBlock).join('') +
        '</section>'
      );
    }

    if (resume.certifications && resume.certifications.length) {
      parts.push(
        '<section class="r-section">' +
          '<h2 class="r-section__title">Certifications</h2>' +
          '<ul class="r-cert-list">' + resume.certifications.map(certBlock).join('') + '</ul>' +
        '</section>'
      );
    }

    return parts.join('');
  };

  const strategies = {
    modern: function (resume) {
      return '<article class="resume resume--modern">' + buildBody(resume) + '</article>';
    },
    classic: function (resume) {
      return '<article class="resume resume--classic">' + buildBody(resume) + '</article>';
    },
    minimal: function (resume) {
      return '<article class="resume resume--minimal">' + buildBody(resume) + '</article>';
    }
  };

  return {
    list: function () {
      return [
        { id: 'modern',  label: 'Modern'  },
        { id: 'classic', label: 'Classic' },
        { id: 'minimal', label: 'Minimal' }
      ];
    },
    render: function (resume) {
      const fn = strategies[resume.template] || strategies.modern;
      return fn(resume);
    }
  };
})();
