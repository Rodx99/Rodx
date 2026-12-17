// Section index: marks the section currently being read so its marker grows.
(function () {
    "use strict";

    document.addEventListener("DOMContentLoaded", function () {
        var links = Array.prototype.slice.call(document.querySelectorAll(".indice a"));
        if (!links.length || !("IntersectionObserver" in window)) {
            return;
        }

        var byId = {};
        links.forEach(function (link) {
            byId[link.getAttribute("href").slice(1)] = link;
        });

        function mark(id) {
            links.forEach(function (link) {
                link.setAttribute("aria-current", link === byId[id] ? "true" : "false");
            });
        }

        // A section counts as "being read" when it crosses a line 30% down the viewport.
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    mark(entry.target.id);
                }
            });
        }, { rootMargin: "-30% 0px -69% 0px" });

        Object.keys(byId).forEach(function (id) {
            var section = document.getElementById(id);
            if (section) {
                observer.observe(section);
            }
        });

        // At the very bottom the last section may never cross the line; mark it anyway.
        window.addEventListener("scroll", function () {
            var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
            if (atBottom) {
                mark(links[links.length - 1].getAttribute("href").slice(1));
            }
        }, { passive: true });

        mark(links[0].getAttribute("href").slice(1));
    });
})();
