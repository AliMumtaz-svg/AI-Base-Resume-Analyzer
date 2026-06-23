// storage.js — Repository pattern over localStorage
window.ResumeStorage = (function () {
  const KEY = 'aiResume_v1';

  const empty = function () {
    return {
      contact: { name: '', title: '', email: '', phone: '', location: '', linkedin: '', website: '' },
      summary: '',
      experience: [],
      education: [],
      skills: [],
      projects: [],
      certifications: [],
      template: 'modern'
    };
  };

  return {
    empty: empty,
    load: function () {
      try {
        const raw = localStorage.getItem(KEY);
        if (!raw) return empty();
        const data = JSON.parse(raw);
        return Object.assign(empty(), data);
      } catch (e) {
        return empty();
      }
    },
    save: function (resume) {
      localStorage.setItem(KEY, JSON.stringify(resume));
    },
    clear: function () {
      localStorage.removeItem(KEY);
    },
    exists: function () {
      return !!localStorage.getItem(KEY);
    }
  };
})();
