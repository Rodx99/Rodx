// Language toggle. Spanish lives in the HTML; English lives here, keyed by data-i18n.
(function () {
    "use strict";

    var STORAGE_KEY = "rodx-lang";

    var english = {
        "meta.title": "Rodrigo Robles López | Full-stack web development & design",
        "meta.description": "Portfolio of Rodrigo Robles López (RodX), a Systems Engineering graduate: full-stack web development and interface design, with a networking background. Later I plan to specialize in cybersecurity.",
        "skip": "Skip to content",
        "hero.title": "Systems Engineering graduate",
        "hero.tagline": "Full-stack web development and interface design, with a networking background. Later I plan to specialize in cybersecurity.",
        "hero.cv": "View résumé (PDF)",
        "nav.label": "Sections",
        "nav.profile": "Profile",
        "nav.experience": "Experience",
        "nav.projects": "Projects",
        "nav.work": "Client work",
        "nav.contact": "Contact",
        "links.email": "Email",
        "lang.label": "Change language: Spanish or English",
        "profile.p1": "I am a Systems Engineering graduate from Santa Cruz de la Sierra, Bolivia, with ten months of software development internships: <strong>Odoo 17</strong> modules at Appex Bolivia and the <strong>React</strong> front end of a medical system at Rocazit. I have built websites since 2023, and outside the internships I build my own projects, with public code.",
        "profile.p2": "I took the networking courses based on the <strong>Cisco CCNA</strong> curriculum and I work with Linux, Docker and SQL databases. In my projects I already apply JWT authentication, role-based access control and input validation, and later I plan to specialize in <strong>cybersecurity</strong>, starting with the security of the applications I build.",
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
        "exp.cv": "View full résumé",
        "projects.own": "With public code",
        "work.title": "Client work",
        "work.appex": "Internship at Appex Bolivia",
        "work.rocazit": "Internship at Rocazit",
        "work.other": "University projects for real clients",
        "proj.netplanner": "Network planner: splits an IPv4 network with VLSM, explains the math step by step and generates the Cisco IOS configuration for the router and the switch. It validates every text so no commands can be slipped into the device.",
        "proj.netplanner.vivo": "Try it live",
        "proj.libreria": "Inventory and sales REST API: sales, purchases and adjustments move stock in a single transaction, with JWT authentication, refresh tokens and integration tests against a real PostgreSQL.",
        "proj.taskflow.vivo": "Try the live demo",
        "proj.taskflow": "Full-stack task manager: an ASP.NET Core REST API with Entity Framework Core and SQLite, documented with Swagger, and a React and TypeScript front end with optimistic updates and category and priority filters.",
        "site.g8": "Odoo e-commerce · 2025–2026 · the site has changed since",
        "site.drclic": "Medical platform · 2024",
        "site.influido": "English-learning landing page · 2024",
        "site.rocazit": "Corporate website · 2024 · archived version; the current site has changed",
        "site.libreria": "Online catalog · template adapted as a team; I built the front end · 2024",
        "site.nutfimed": "Fisiomed health center · template adapted as a team; I built the front end · 2023",
        "contact.text": "I am looking for an internship or a first job in IT support, infrastructure or development, in Santa Cruz or remote. Write to me on WhatsApp, by email or with this form.",
        "contact.name": "Name",
        "contact.email": "Email",
        "contact.message": "Message",
        "contact.send": "Send message",
        "cases.back": "Back to portfolio",
        "cases.title": "Design case studies",
        "cases.lead": "Two pages I designed and built during my internship at Rocazit, told from the brief to the result: how I organized each one, which colors and typefaces I used, and what I improved later.",
        "cases.index": "Case studies",
        "cases.note": "The structure diagrams are reconstructed from the published sites. Screenshots are from December 2026.",
        "cases.brief": "The brief",
        "cases.structure": "Page structure",
        "cases.palette": "Colors and type",
        "cases.result": "Result",
        "cases.live": "View the live site",
        "cases.code": "View the code",
        "cases.footer": "Need a site like these? Write to me on <a href=\"https://wa.me/59163389950\" target=\"_blank\" rel=\"noopener\">WhatsApp</a> or at <a href=\"mailto:rlr50537@gmail.com\">rlr50537@gmail.com</a>, or see <a href=\"./\">my full portfolio</a>.",
        "viewer.open": "View larger",
        "viewer.label": "Enlarged screenshot",
        "viewer.close": "Close",
        "viewer.hint": "Full-size screenshot: scroll to see all of it.",
        "c1.meta": "English-learning landing page · internship at Rocazit · 2024",
        "c1.alt.desk": "inFluido home on desktop: the question about improving your English and the Start now button",
        "c1.alt.phone": "inFluido home on a phone",
        "c1.brief": "Rocazit needed a page to sell an online English course. It had to explain what the course offers, what it costs and when the classes are, and lead visitors to sign up.",
        "c1.role": "I designed and built it from scratch.",
        "c1.s1": "Home: the visitor's question and “Start now!”",
        "c1.s2": "Why choose inFluido: a different method",
        "c1.s3": "Conversation topics",
        "c1.s4": "Plans, with price and what each one includes",
        "c1.s5": "Available schedules",
        "c1.s6": "Frequently asked questions",
        "c1.s7": "Contact",
        "c1.c1": "Yellow",
        "c1.c2": "Action orange",
        "c1.c3": "Night blue",
        "c1.c4": "Light background",
        "c1.type": "Poppins for headings and Roboto for text. Orange waves repeat as a motif on the home section and the plans.",
        "c1.alt.detail": "inFluido plans section: Normal and Full plans with price and benefits",
        "c1.detail": "The two plans side by side, price first and benefits as a list, so they compare at a glance.",
        "c1.result": "The site is still live on Rocazit's domain. In 2026 I replaced its animation library, whose address had stopped existing, with a small script of my own that does the same without third parties.",
        "c4.meta": "Landing page for medical practice software · internship at Rocazit · 2024",
        "c4.alt.desk": "Dr. Clic home on desktop with one of its messages and the button to request information",
        "c4.alt.phone": "Dr. Clic home on a phone",
        "c4.brief": "Dr. Clic is a system for medical practices. Rocazit needed a page that explained what it does, showed its features and plans, and led visitors to request a demo.",
        "c4.role": "I designed the page. During the same internship I built the system's dentistry module in React: the patient record with a visual odontogram. That module is internal to the product, so here I only show the public page.",
        "c4.s1": "Home: four messages in a carousel, each with a button to request information or a demo",
        "c4.s2": "What is Dr. Clic?",
        "c4.s3": "Features: dashboard, patients, schedule, medical history, orders and prescriptions, payments",
        "c4.s4": "Software benefits",
        "c4.s5": "Pricing plans",
        "c4.s6": "Book a demo",
        "c4.s7": "FAQ, testimonials and contact",
        "c4.c1": "Teal green",
        "c4.c2": "Light mint",
        "c4.c3": "Dark gray",
        "c4.c4": "Logo red",
        "c4.type": "Inter and Roboto. Teal green marks the small headings and the features; red is kept for the logo only.",
        "c4.alt.detail": "Dr. Clic features section with screenshots of the system: dashboard, patients and schedule",
        "c4.detail": "Each feature is shown with a real screenshot of the system and its key points, so doctors see the product before requesting the demo.",
        "c4.result": "The page is still live on Rocazit's domain, and the section to book a demo uses a Calendly calendar.",
        "work.cases": "How I designed inFluido and Dr. Clic",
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
        document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
            spanish[el.getAttribute("data-i18n-alt")] = el.getAttribute("alt");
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
        document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
            var value = dict[el.getAttribute("data-i18n-alt")];
            if (value !== undefined) {
                el.setAttribute("alt", value);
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
