
$(document).ready(function () {

    /* ============ MENÚ HAMBURGUESA ============ */
    var menu = $(".menu");
    var botonMenu = $(".menu-btn");
    var iconoMenu = $(".menu-btn .material-symbols-rounded");


    /* Abrir y cerrar el menú */
    botonMenu.on("click", function () {
        menu.toggleClass("abierto");

        if (menu.hasClass("abierto")) {

            iconoMenu.text("close");
            botonMenu.attr("aria-expanded", "true");
            botonMenu.attr("aria-label", "Cerrar menú");

        } else {

            cerrarMenu();

        }
    });


    /* Función para cerrar el menú */
    function cerrarMenu() {
        menu.removeClass("abierto");

        iconoMenu.text("menu");

        botonMenu.attr("aria-expanded", "false");
        botonMenu.attr("aria-label", "Abrir menú");

    }


    /* Cerrar al pulsar fuera del menú */
    $(document).on("click", function (evento) {
        if ($(evento.target).closest(".menu, .menu-btn").length === 0) {

            cerrarMenu();

        }

    });


    /* Cerrar al pulsar un enlace */
    $(".menu__enlace").on("click", function () {
        cerrarMenu();

    });


    /* Cerrar al pulsar Escape */
    $(document).on("keydown", function (evento) {
        if (evento.key === "Escape" && menu.hasClass("abierto")) {

            cerrarMenu();
            botonMenu.focus();

        }

    });


    /* Restablecer el menú al volver a ordenador */
    $(window).on("resize", function () {
        if (window.innerWidth >= 1200) {

            cerrarMenu();

        }

    });





    /* ============ BUSCADOR DE INICIO ============ */

    var formulario = $("#form-buscar");
    var campoIngrediente = $("#buscar-ingrediente");
    var avisoBuscador = $("#aviso-buscador");


    /* Validar el formulario */
    formulario.on("submit", function (evento) {
        var ingrediente = campoIngrediente.val().trim();

        if (ingrediente === "") {
            evento.preventDefault();
            avisoBuscador.text("Escribe un ingrediente para empezar.");

            campoIngrediente.attr("aria-invalid", "true");

            campoIngrediente.focus();

        } else {
            avisoBuscador.text("");

            campoIngrediente.removeAttr("aria-invalid");
            campoIngrediente.val(ingrediente);
        }

    });

    campoIngrediente.on("input", function () {
        avisoBuscador.text("");

        campoIngrediente.removeAttr("aria-invalid");

    });






















});
