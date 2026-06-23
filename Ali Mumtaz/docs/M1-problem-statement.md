# Milestone 1 — Project Initiation

## 1. Project Idea

**Project Name:** AI-Based Resume

**Category:** Productivity / Career Tools (Web Application)

**Technology Stack:** HTML5, CSS3, JavaScript (ES6+) — no backend, no external API, runs entirely in the browser.

---

## 2. Problem Statement

Job seekers — especially fresh graduates and students — face two common challenges:

1. **Poorly structured resumes** that fail Applicant Tracking Systems (ATS), resulting in automatic rejection before a human recruiter ever reads the application.
2. **Expensive or inconvenient tooling** — most resume checkers and builders require paid subscriptions or user accounts, and they send personal data to external servers.

There is a need for a **free, private, offline-capable** tool that helps a user build a professional resume and immediately evaluate it against real job descriptions, while also offering actionable suggestions to improve it — all without leaving the browser and without sharing data with any third party.

---

## 3. Proposed Solution

**AI-Based Resume** is a client-side web application that provides:

| Feature           | Description                                                                           |
| ----------------- | ------------------------------------------------------------------------------------- |
| Resume Builder    | Form-based editor with live preview and multiple professional templates               |
| Resume Upload     | Option to upload existing resume (PDF, DOCX, TXT) to quickly populate or analyze      |
| ATS Scorer        | Paste a job description and returns a 0–100 match score with missing-keyword analysis |
| AI Suggestions    | Rule-based engine detects weak language and suggests stronger action-verb rewrites    |
| Local Save / Load | Stores the resume in browser localStorage — no server, no account                     |
| PDF Export        | Uses browser's built-in print dialog with optimised CSS to produce a clean PDF        |

---

## 4. Stakeholders

| Stakeholder                   | Role                    | Interest                                             |
| ----------------------------- | ----------------------- | ---------------------------------------------------- |
| Job Seekers / Students        | Primary users           | Build ATS-friendly resumes quickly and for free      |
| Course Instructor             | Evaluator               | Assess software engineering process and deliverables |
| Solo Developer (Adan Hussain) | Developer / PM / Tester | Build and deliver all milestones within the semester |

---

## 5. Scope

### In Scope

- Resume builder with fields: Contact Info, Summary, Work Experience, Education, Skills, Projects, Certifications
- **Resume Upload Feature**: Users can upload existing resumes (PDF, DOCX, TXT) on Home, Builder, and Analyzer pages to auto-populate fields or directly analyze
- At least 3 resume templates (Modern, Classic, Minimal)
- ATS keyword matching and score (0–100) against a pasted job description
- Rule-based AI suggestions: weak-verb detection, missing-quantifier detection, completeness check
- Save / Load resume data via `localStorage`
- PDF export via browser print (`@media print` CSS)
- Responsive UI (desktop-first, readable on mobile)

### Out of Scope (this semester)

- Real LLM / AI API integration (e.g. OpenAI, Gemini)
- Cloud storage or user accounts
- Multi-user or collaborative editing
- Mobile native application
- Payment or subscription features
- Backend server of any kind
- Advanced PDF parsing (basic text extraction only)

---

## 6. Feasibility Study

### 6.1 Technical Feasibility

HTML, CSS, and JavaScript are mature, well-documented technologies available in every modern browser. `localStorage` provides persistent client-side storage without a backend. File upload handling using the native `File` API and `FileReader` is straightforward. PDF export via `window.print()` with print-specific CSS is a proven, widely-used technique. **No technical blockers identified.**

### 6.2 Operational Feasibility

The project is built by a single developer over approximately 14 weeks with one milestone due roughly every 1–2 weeks. The scope is bounded (no server, no AI API) so the operational complexity is low. **Operationally feasible for a solo student.**

### 6.3 Economic Feasibility

- Hosting cost: **$0** (runs as a local `file://` URL or free static hosting via GitHub Pages)
- API cost: **$0** (no external API calls)
- Tools: VS Code (free), draw.io (free), Git (free)

**Total cost: $0. Economically feasible.**

### 6.4 Schedule Feasibility

| Week  | Milestone                                                      |
| ----- | -------------------------------------------------------------- |
| 1–2   | M1: Project Initiation                                         |
| 3–4   | M2: Requirements & SRS                                         |
| 5–6   | M3: Architectural Design                                       |
| 7     | M4: UML Models                                                 |
| 8–9   | M5: Design Patterns & UI                                       |
| 10    | M6: Agile Dev – Sprint 1 (core modules)                        |
| 11    | M7: Agile Dev – Sprint 2 (advanced features + version control) |
| 12    | M8: Testing & QA                                               |
| 13–14 | M9: Licensing, Project Management, Final Submission            |

One deliverable per milestone within a 14-week semester. **Schedule is feasible.**

---

## 7. Summary

The AI-Based Resume project addresses a real need (accessible, private resume tooling), is technically simple to implement in pure HTML/CSS/JS, costs nothing to build, and maps cleanly to all nine course milestones. The bounded scope ensures all features can be delivered by a solo developer within the semester.
