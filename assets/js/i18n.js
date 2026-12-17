// Language toggle. Spanish lives in the HTML; English lives here, keyed by data-i18n.
(function () {
    "use strict";

    var STORAGE_KEY = "rodx-lang";

    var english = {
        "meta.title": "Rodrigo Robles López | Full-stack web development & design",
        "meta.description": "Portfolio of Rodrigo Robles López (RodX), a Systems Engineering graduate: full-stack web development and interface design, with a networking background. Now specializing in application security.",
        "skip": "Skip to content",
        "hero.title": "Systems Engineering graduate",
        "hero.tagline": "Full-stack web development and interface design, with a networking background. Now specializing in application security.",
        "hero.cv": "View résumé (PDF)",
        "nav.label": "Sections",
        "nav.profile": "Profile",
        "nav.experience": "Experience",
        "nav.projects": "Projects",
        "nav.work": "Client work",
        "nav.contact": "Contact",
        "links.email": "Email",
        "lang.label": "Change language: Spanish or English",
        "profile.p1": "I am a Systems Engineering graduate from Santa Cruz de la Sierra, Bolivia, with ten months of software development internships: <strong>Odoo 17</strong> modules at Appex Bolivia and the <strong>React</strong> front end of a medical system at Rocazit. I have designed and built websites since 2023, and outside the internships I build my own projects, with public code.",
        "profile.p2": "I took the networking courses based on the <strong>Cisco CCNA</strong> curriculum and I work with Linux, Docker and SQL databases. I am now specializing in <strong>application security</strong>: in my projects I already apply JWT authentication, role-based access control and input validation.",
        "skills.back.title": "Backend &amp; data",
        "skills.back.text": "C#, ASP.NET Core, Python, FastAPI, PostgreSQL, SQL Server and MySQL",
        "skills.odoo.text": "Modules in Python, XML (QWeb) and JavaScript",
        "skills.front.text": "React, TypeScript, JavaScript, HTML and CSS",
        "skills.net.title": "Networking &amp; systems",
        "skills.net.text": "Cisco IOS, VLANs, ACLs, OSPF and VLSM; Linux, Docker and Git",
        "skills.sec.title": "Applied security",
        "skills.sec.text": "JWT, role-based access control, input validation and security headers",
        "exp.1.date": "Sep 2025 – Feb 2026",
        "exp.1.role": "Odoo developer, technical internship",
        "exp.1.text": "Odoo 17 modules in Python, XML (QWeb) and JavaScript for G8 Soluciones' online store: dynamic web snippets, per-branch stock rules and pricing by customer type, with the public retail catalog and wholesale price lists only for authorized customers. Also purchase and invoice reports, e-learning modules and a branch map, all versioned with Git and deployed to production.",
        "exp.2.date": "Sep – Dec 2024",
        "exp.2.role": "Web and frontend developer, internship",
        "exp.2.text": "React front end of Dr. Clic, a medical practice system with a Laravel and MySQL API. I built the dentistry module: the database extension and a responsive patient record with a visual odontogram. I also designed Rocazit's landing pages for each of its services, in line with its brand.",
        "exp.3.date": "Aug – Dec 2024",
        "exp.3.role": "Web designer and frontend developer",
        "exp.3.text": "I designed and built the bookstore's online catalog: simple navigation, in-browser product filtering and a look that matches the brand.",
        "exp.4.date": "Jul – Dec 2023",
        "exp.4.role": "Web developer",
        "exp.4.text": "I built the front end of the NutFiMed website, a nutrition, physical therapy and medicine center, designed to work well on phones.",
        "exp.cv": "View full résumé",
        "projects.own": "With public code",
        "work.title": "Client work",
        "work.appex": "Internship at Appex Bolivia",
        "work.rocazit": "Internship at Rocazit",
        "work.other": "Other work",
        "proj.netplanner": "Network planner: splits an IPv4 network with VLSM, explains the math step by step and generates the Cisco IOS configuration for the router and the switch. It validates every text so no commands can be slipped into the device.",
        "proj.libreria": "Inventory and sales REST API: sales, purchases and adjustments move stock in a single transaction, with JWT authentication, refresh tokens and integration tests against a real PostgreSQL.",
        "proj.taskflow": "Full-stack task manager: an ASP.NET Core REST API with Entity Framework Core and SQLite, documented with Swagger, and a React and TypeScript front end with optimistic updates and category and priority filters.",
        "site.g8": "Odoo e-commerce · 2025–2026 · the site has changed since",
        "site.drclic": "Medical platform · 2024",
        "site.influido": "English-learning landing page · 2024",
        "site.rocazit": "Corporate website · 2024 · archived version; the current site has changed",
        "site.libreria": "Online catalog · 2024",
        "site.nutfimed": "Health center · for Fisiomed · 2023",
        "contact.text": "I am looking for an internship or a first job in IT support, infrastructure or development, in Santa Cruz or remote. Write to me on WhatsApp, by email or with this form.",
        "contact.name": "Name",
        "contact.email": "Email",
        "contact.message": "Message",
        "contact.send": "Send message",
        "footer.text": "Built with HTML, CSS and JavaScript, no frameworks, and published on GitHub Pages. The code is at <a href=\"https://github.com/Rodx99/Rodx\" target=\"_blank\" rel=\"noopener\">github.com/Rodx99/Rodx</a>."
    };

    var spanish = {};

    function captureSpanish() {
        spanish["meta.title"] = document.title;
        var description = document.querySelector('meta[name="description"]');
        spanish["meta.description"] = description ? description.getAttribute("content") : "";
        document.querySelectorAll("[data-i18n]").forEach(function (el) {
            spanish[el.getAttribute("data-i18n")] = el.innerHTML;
        });
        document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
            spanish[el.getAttribute("data-i18n-aria")] = el.getAttribute("aria-label");
        });
    }

    function apply(lang) {
        var dict = lang === "en" ? english : spanish;
        document.documentElement.setAttribute("lang", lang);
        document.title = dict["meta.title"];
        var description = document.querySelector('meta[name="description"]');
        if (description) {
            description.setAttribute("content", dict["meta.description"]);
        }
        // Dictionary values are static strings written in this file, never visitor input.
        document.querySelectorAll("[data-i18n]").forEach(function (el) {
            var value = dict[el.getAttribute("data-i18n")];
            if (value !== undefined) {
                el.innerHTML = value;
            }
        });
        document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
            var value = dict[el.getAttribute("data-i18n-aria")];
            if (value !== undefined) {
                el.setAttribute("aria-label", value);
            }
        });
        document.querySelectorAll("#langToggle [data-lang-opt]").forEach(function (el) {
            el.setAttribute("aria-current", el.getAttribute("data-lang-opt") === lang ? "true" : "false");
        });
        try {
            localStorage.setItem(STORAGE_KEY, lang);
        } catch (error) {
            // Private mode or blocked storage: the choice just won't persist.
        }
    }

    document.addEventListener("DOMContentLoaded", function () {
        captureSpanish();
        var stored = null;
        try {
            stored = localStorage.getItem(STORAGE_KEY);
        } catch (error) {
            stored = null;
        }
        apply(stored === "en" ? "en" : "es");

        var toggle = document.getElementById("langToggle");
        if (toggle) {
            toggle.addEventListener("click", function () {
                apply(document.documentElement.getAttribute("lang") === "en" ? "es" : "en");
            });
        }
    });
})();
