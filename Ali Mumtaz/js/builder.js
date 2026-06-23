// builder.js — Form ↔ Resume object ↔ Live preview (Observer pattern)
(function () {
  if (!document.getElementById("builderRoot")) return;

  let resume = ResumeStorage.load();

  // ── DOM refs ───────────────────────────────────────────────
  const el = function (id) {
    return document.getElementById(id);
  };
  const previewBox = el("preview");
  const templateSel = el("templateSelect");
  const statusBar = el("statusBar");

  // ── Live preview render ────────────────────────────────────
  const render = function () {
    previewBox.innerHTML = ResumeTemplates.render(resume);
  };

  const flashStatus = function (msg) {
    statusBar.textContent = msg;
    statusBar.classList.add("status--show");
    clearTimeout(flashStatus._t);
    flashStatus._t = setTimeout(function () {
      statusBar.classList.remove("status--show");
    }, 2200);
  };

  // ── Contact ────────────────────────────────────────────────
  const contactFields = [
    "name",
    "title",
    "email",
    "phone",
    "location",
    "linkedin",
    "website",
  ];
  contactFields.forEach(function (f) {
    const inp = el("contact_" + f);
    if (!inp) return;
    inp.value = resume.contact[f] || "";
    inp.addEventListener("input", function () {
      resume.contact[f] = inp.value;
      render();
    });
  });

  // ── Summary ────────────────────────────────────────────────
  const summaryEl = el("summary");
  summaryEl.value = resume.summary || "";
  summaryEl.addEventListener("input", function () {
    resume.summary = summaryEl.value;
    render();
  });

  // ── Repeating sections (experience / education / projects / certs) ──
  const sections = {
    experience: {
      listEl: el("expList"),
      addBtn: el("addExp"),
      fields: [
        { key: "role", label: "Role / Job Title", type: "text" },
        { key: "company", label: "Company", type: "text" },
        { key: "location", label: "Location", type: "text" },
        { key: "start", label: "Start (e.g. Jan 2023)", type: "text" },
        { key: "end", label: 'End (or "Present")', type: "text" },
        {
          key: "bullets",
          label: "Bullet points (one per line)",
          type: "textarea",
          isBullets: true,
        },
      ],
      blank: function () {
        return {
          role: "",
          company: "",
          location: "",
          start: "",
          end: "",
          bullets: [],
        };
      },
    },
    education: {
      listEl: el("eduList"),
      addBtn: el("addEdu"),
      fields: [
        { key: "degree", label: "Degree / Qualification", type: "text" },
        { key: "institution", label: "Institution", type: "text" },
        { key: "location", label: "Location", type: "text" },
        { key: "start", label: "Start", type: "text" },
        { key: "end", label: "End", type: "text" },
        { key: "notes", label: "Notes (GPA, honors, etc.)", type: "text" },
      ],
      blank: function () {
        return {
          degree: "",
          institution: "",
          location: "",
          start: "",
          end: "",
          notes: "",
        };
      },
    },
    projects: {
      listEl: el("projList"),
      addBtn: el("addProj"),
      fields: [
        { key: "name", label: "Project Name", type: "text" },
        { key: "tech", label: "Tech / Stack", type: "text" },
        { key: "description", label: "Description", type: "textarea" },
        { key: "link", label: "Link", type: "text" },
      ],
      blank: function () {
        return { name: "", tech: "", description: "", link: "" };
      },
    },
    certifications: {
      listEl: el("certList"),
      addBtn: el("addCert"),
      fields: [
        { key: "name", label: "Certification", type: "text" },
        { key: "issuer", label: "Issuer", type: "text" },
        { key: "year", label: "Year", type: "text" },
      ],
      blank: function () {
        return { name: "", issuer: "", year: "" };
      },
    },
  };

  const renderSection = function (sectionKey) {
    const cfg = sections[sectionKey];
    const items = resume[sectionKey];
    cfg.listEl.innerHTML = "";
    items.forEach(function (item, idx) {
      const card = document.createElement("div");
      card.className = "repeater-item";

      const header = document.createElement("div");
      header.className = "repeater-item__head";
      header.innerHTML = "<strong>#" + (idx + 1) + "</strong>";
      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "btn btn--sm btn--danger";
      removeBtn.textContent = "Remove";
      removeBtn.onclick = function () {
        items.splice(idx, 1);
        renderSection(sectionKey);
        render();
      };
      header.appendChild(removeBtn);
      card.appendChild(header);

      cfg.fields.forEach(function (f) {
        const wrap = document.createElement("div");
        wrap.className = "form-group";
        const label = document.createElement("label");
        label.textContent = f.label;
        wrap.appendChild(label);

        let input;
        if (f.type === "textarea") {
          input = document.createElement("textarea");
          if (f.isBullets) {
            input.value = (item[f.key] || []).join("\n");
          } else {
            input.value = item[f.key] || "";
          }
        } else {
          input = document.createElement("input");
          input.type = "text";
          input.value = item[f.key] || "";
        }
        input.addEventListener("input", function () {
          if (f.isBullets) {
            item[f.key] = input.value
              .split("\n")
              .map(function (s) {
                return s.trim();
              })
              .filter(Boolean);
          } else {
            item[f.key] = input.value;
          }
          render();
        });
        wrap.appendChild(input);
        card.appendChild(wrap);
      });

      cfg.listEl.appendChild(card);
    });
  };

  Object.keys(sections).forEach(function (key) {
    sections[key].addBtn.addEventListener("click", function () {
      resume[key].push(sections[key].blank());
      renderSection(key);
      render();
    });
    renderSection(key);
  });

  // ── Skills (comma-separated input) ─────────────────────────
  const skillsInp = el("skillsInput");
  skillsInp.value = (resume.skills || []).join(", ");
  skillsInp.addEventListener("input", function () {
    resume.skills = skillsInp.value
      .split(",")
      .map(function (s) {
        return s.trim();
      })
      .filter(Boolean);
    render();
  });

  // ── Template select ────────────────────────────────────────
  ResumeTemplates.list().forEach(function (t) {
    const opt = document.createElement("option");
    opt.value = t.id;
    opt.textContent = t.label;
    templateSel.appendChild(opt);
  });
  templateSel.value = resume.template;
  templateSel.addEventListener("change", function () {
    resume.template = templateSel.value;
    render();
  });

  // ── Actions ────────────────────────────────────────────────
  el("saveBtn").addEventListener("click", function () {
    ResumeStorage.save(resume);
    flashStatus("✓ Resume saved to your browser");
  });

  el("loadBtn").addEventListener("click", function () {
    resume = ResumeStorage.load();
    location.reload();
  });

  el("clearBtn").addEventListener("click", function () {
    if (!confirm("Clear all fields and saved data?")) return;
    ResumeStorage.clear();
    resume = ResumeStorage.empty();
    location.reload();
  });

  el("sampleBtn").addEventListener("click", function () {
    resume = sampleResume();
    ResumeStorage.save(resume);
    location.reload();
  });

  el("exportBtn").addEventListener("click", function () {
    window.location.href = "preview.html";
  });

  el("analyzeBtn").addEventListener("click", function () {
    ResumeStorage.save(resume);
    window.location.href = "analyzer.html";
  });

  // ── Sample data (for quick demo) ───────────────────────────
  function sampleResume() {
    return {
      contact: {
        name: "ALi Mumtaz",
        title: "Full-Stack Software Engineer",
        email: "ali.mumtaz@example.com",
        phone: "+92 300 1234567",
        location: "Lahore, Pakistan",
        linkedin: "linkedin.com/in/alimumtaz",
        website: "alimumtaz.dev",
      },
      summary:
        "Full-stack developer with 3+ years of experience building scalable web applications using React, Node.js, and PostgreSQL. Passionate about clean code, user experience, and shipping fast.",
      experience: [
        {
          role: "Software Engineer",
          company: "TechFlow Solutions",
          location: "Lahore, Pakistan",
          start: "Jul 2023",
          end: "Present",
          bullets: [
            "Built a real-time analytics dashboard in React + WebSockets serving 12,000+ daily users",
            "Reduced API latency by 45% by introducing Redis caching and query optimization",
            "Led migration from monolith to microservices for the billing module",
          ],
        },
        {
          role: "Junior Developer",
          company: "WebCraft Inc.",
          location: "Remote",
          start: "Aug 2021",
          end: "Jun 2023",
          bullets: [
            "Developed 8+ client websites using HTML, CSS, JavaScript and WordPress",
            "Improved page load speed by 60% through asset optimization and lazy loading",
          ],
        },
      ],
      education: [
        {
          degree: "BS Computer Science",
          institution: "University of the Lahore",
          location: "Lahore",
          start: "2017",
          end: "2021",
          notes: "CGPA: 3.7 / 4.0 — Dean's List 2019, 2020",
        },
      ],
      skills: [
        "JavaScript",
        "TypeScript",
        "React",
        "Node.js",
        "Express",
        "PostgreSQL",
        "MongoDB",
        "Docker",
        "AWS",
        "Git",
        "HTML",
        "CSS",
      ],
      projects: [
        {
          name: "Smart Resume Analyzer",
          tech: "HTML, CSS, JavaScript",
          description:
            "A browser-based tool that scores resumes against job descriptions using keyword matching and suggests improvements.",
          link: "github.com/aishakhan/smart-resume",
        },
      ],
      certifications: [
        {
          name: "AWS Certified Cloud Practitioner",
          issuer: "Amazon Web Services",
          year: "2024",
        },
      ],
      template: "modern",
    };
  }

  // initial paint
  render();
})();
