// Screenshot viewer: opens a case screenshot at its real size inside a dialog.
// Without JavaScript or <dialog> support, each link simply opens the image file.
(function () {
    "use strict";

    document.addEventListener("DOMContentLoaded", function () {
        var visor = document.getElementById("visor");
        if (!visor || typeof visor.showModal !== "function") {
            return;
        }

        var lienzo = document.getElementById("visorLienzo");
        var imagen = document.getElementById("visorImagen");
        var ayuda = document.getElementById("visorAyuda");
        var cerrar = document.getElementById("visorCerrar");

        // Below this scale the text inside the screenshots is too small to read,
        // so the viewer keeps the real size and lets the visitor pan instead.
        var ESCALA_MINIMA = 0.6;
        // The screenshot's 1px border on each side.
        var BORDE = 2;

        function escalaLegible(ancho, alto) {
            var estilo = getComputedStyle(lienzo);
            var libreX = lienzo.clientWidth - parseFloat(estilo.paddingLeft) - parseFloat(estilo.paddingRight) - BORDE;
            var libreY = lienzo.clientHeight - parseFloat(estilo.paddingTop) - parseFloat(estilo.paddingBottom) - BORDE;
            var entera = Math.min(1, libreX / ancho, libreY / alto);
            if (entera >= ESCALA_MINIMA) {
                return entera;
            }
            var aLoAncho = Math.min(1, libreX / ancho);
            return aLoAncho >= ESCALA_MINIMA ? aLoAncho : 1;
        }

        function abrir(enlace) {
            var origen = enlace.querySelector("img");
            var ancho = Number(origen.getAttribute("width"));
            var alto = Number(origen.getAttribute("height"));
            imagen.src = enlace.getAttribute("href");
            imagen.alt = origen.getAttribute("alt") || "";
            visor.showModal();
            var escala = escalaLegible(ancho, alto);
            imagen.width = Math.round(ancho * escala);
            imagen.height = Math.round(alto * escala);
            lienzo.scrollTo(0, 0);
            // The hint only matters when the screenshot is larger than the screen.
            ayuda.hidden = lienzo.scrollWidth <= lienzo.clientWidth + 1
                && lienzo.scrollHeight <= lienzo.clientHeight + 1;
        }

        document.querySelectorAll(".ampliable").forEach(function (enlace) {
            enlace.addEventListener("click", function (event) {
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
                    return;
                }
                event.preventDefault();
                abrir(enlace);
            });
        });

        cerrar.addEventListener("click", function () {
            visor.close();
        });

        // A tap on the empty area around the screenshot closes the viewer too.
        lienzo.addEventListener("click", function (event) {
            if (event.target === lienzo) {
                visor.close();
            }
        });
    });
})();
