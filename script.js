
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
            botonMenu.attr("aria-label", "Close menu");
        } else {

            cerrarMenu();

        }
    });


    /* Función para cerrar el menú */
    function cerrarMenu() {
        menu.removeClass("abierto");

        iconoMenu.text("menu");

        botonMenu.attr("aria-expanded", "false");
        botonMenu.attr("aria-label", "Open menu");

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
    // Lo he modificado porque antes nos llevaba al listado de ingredientes únicamente, así que ahora mediante esta búsqueda pintaremos resultados varios en un listado

    var formulario = $("#form-buscar");
    var campoBusqueda = $("#buscar-receta");
    var avisoBuscador = $("#aviso-buscador");

    formulario.on("submit", function (evento) {

        var busqueda = campoBusqueda.val().trim();

        if (busqueda === "") {

            evento.preventDefault();

           avisoBuscador.text("Type something to get started.");

            campoBusqueda.attr("aria-invalid", "true");
            campoBusqueda.focus();

        } else {

            avisoBuscador.text("");
            campoBusqueda.removeAttr("aria-invalid");
            campoBusqueda.val(busqueda);

        }

    });

    campoBusqueda.on("input", function () {

        avisoBuscador.text("");
        campoBusqueda.removeAttr("aria-invalid");

    });




    /* ============ API THEMEALDB ============ */
    var api = "https://www.themealdb.com/api/json/v1/1/";





    /* ============ INGREDIENTES DE INICIO ============ */

    if ($("#ingredientes-populares").length > 0) {

        fetch(api + "list.php?i=list")

            .then(function (respuesta) {

                return respuesta.json();

            })

            .then(function (datos) {

                var ingredientes = datos.meals;
                var tarjetas = "";

                for (var i = 0; i < ingredientes.length; i++) {

                    var nombre = ingredientes[i].strIngredient;

                    if (nombre === "Tomatoes" ||
                        nombre === "Avocado" ||
                        nombre === "Lemon" ||
                        nombre === "Carrots" ||
                        nombre === "Broccoli" ||
                        nombre === "Aubergine") {

                        var imagen = "https://www.themealdb.com/images/ingredients/" + nombre + ".png";

                        tarjetas +=
                            '<a class="tarjeta-ingrediente" href="listado.html?ingrediente=' + nombre + '">' +
                                '<div class="tarjeta-ingrediente__imagen">' +
                                    '<img src="' + imagen + '" alt="' + nombre + '">' +
                                '</div>' +
                                '<p class="tarjeta-ingrediente__nombre">' + nombre + '</p>' +
                            '</a>';

                    }

                }

                $("#ingredientes-populares").html(tarjetas);
                $("#cargando-ingredientes").hide();

                if (tarjetas === "") {

                    $("#estado-ingredientes").text("No ingredients found.");

                }

            })

            .catch(function () {

                $("#cargando-ingredientes").hide();

                $("#estado-ingredientes").text("We couldn't load the ingredients.");

            });

    }



    /* ============ FOTOS DE INICIO ============ */

    function cargarImagen(contenedor) {     

        fetch(api + "random.php")

            .then(function (respuesta) {
                return respuesta.json();
            })

            .then(function (datos) {

                var receta = datos.meals[0];

                var imagen = $("<img>");

                imagen.attr("src", receta.strMealThumb);
                imagen.attr("alt", receta.strMeal);

                $(contenedor).html(imagen);
                // El SimpleParallax lo meto aquí porque en el html no está la imagen como tal (después de solicitar la imagen a la Api, meto el efecto)

                    if (contenedor === "#imagen-hero") {

                        var imagenes = document.querySelectorAll("#imagen-hero img");

                        new SimpleParallax(imagenes, {
                            scale: 1.2,
                            orientation: "up",
                            delay: 0.4,
                            overflow: false
                        });

                    }                   

            })

            .catch(function () {

                console.log("No se ha podido cargar la imagen.");

            });

    }

    if ($("#imagen-hero").length > 0) {

        cargarImagen("#imagen-hero");
        cargarImagen("#imagen-explorar");
        cargarImagen("#imagen-aleatoria");

    }


/* ============ ANIMACIONES AOS ============ */

AOS.init({
    duration: 600,
    offset: 50,
    once: true
});


    /* ============ BOTONES VOLVER Y REINTENTAR: DANI ============ */

    // Volver a la página anterior

    $("#volver, #volver-sin-resultados, #volver-detalle").on("click", function (evento) {

        if (document.referrer.indexOf(window.location.origin + "/") === 0) {

            evento.preventDefault();

            window.history.back();

        }

    });


    // Volver a intentar cargar la página

    $("#reintentar-recetas, #reintentar-detalle").on("click", function () {

        window.location.reload();

    });


/* ============ LISTADO DE RECETAS: DANI ============ */
    if ($("#listado").length > 0) {

    var parametros = new URLSearchParams(window.location.search);
    var busqueda = parametros.get("busqueda");
    
    var ingrediente = parametros.get("ingrediente");
    console.log(busqueda);

            var url;

            if (ingrediente) {

                url = api + "filter.php?i=" + encodeURIComponent(ingrediente);

            } else {

                url = api + "search.php?s=" + encodeURIComponent(busqueda);

            }

            fetch(url)

            .then(function (respuesta) {

                return respuesta.json();

            })

            .then(function (datos) {

                var recetas = datos.meals;
                    if (!recetas) {
                        $("#cargando-recetas").hide();
                        $("#contador-recetas").text("0 recipes found");
                        $("#sin-resultados").removeAttr("hidden");
                        return;
                    }   

                var tarjetas = "";

                for (var i = 0; i < recetas.length; i++) {

                    tarjetas +=
                        '<a class="tarjeta-receta" data-aos="fade-up" href="detalle.html?id=' + recetas[i].idMeal + '">' +

                            '<div class="tarjeta-receta__imagen">' +
                                '<img src="' + recetas[i].strMealThumb + '" alt="' + recetas[i].strMeal + '">' +
                            '</div>' +

                            '<h3 class="tarjeta-receta__nombre">' +
                                recetas[i].strMeal +
                            '</h3>' +

                            '<span class="tarjeta-receta__enlace">View recipe</span>' +

                        '</a>';

                }

                $("#listado-recetas").html(tarjetas);
                    $("#contador-recetas").text(recetas.length + " recipes found");

                $("#cargando-recetas").hide();

            })

            .catch(function () {

                $("#cargando-recetas").hide();

                $("#error-recetas").removeAttr("hidden");

                console.log("No se han podido cargar las recetas.");

            });

    }



/* ============ DETALLE DE RECETA: DANI ============ */

if ($("#detalle").length > 0) {

    var parametros = new URLSearchParams(window.location.search);
    var id = parametros.get("id");
    var aleatorio = parametros.get("aleatorio");


var url;

if (aleatorio === "true") {

    url = api + "random.php";

    $('.menu__enlace[href="detalle.html?aleatorio=true"]')
        .addClass("activo")
        .attr("aria-current", "page");

} else {

    url = api + "lookup.php?i=" + encodeURIComponent(id);

}

// Obtener los datos de la receta

fetch(url)

    .then(function (respuesta) {

        return respuesta.json();

    })

    .then(function (datos) {
        if (!datos.meals || datos.meals.length === 0) {

            $("#cargando-detalle").hide();

            $("#error-detalle").removeAttr("hidden");

            return;

        }

    var receta = datos.meals[0];

        $("#nombre-receta").text(receta.strMeal);
        $("#categoria-receta").text(receta.strCategory + " · " + receta.strArea);


        $("#imagen-receta").html(
            '<img src="' + receta.strMealThumb + '" alt="' + receta.strMeal + '">'
        );

        // Mostrar los ingredientes y sus cantidades

        var ingredientes = "";

        for (var i = 1; i <= 20; i++) {

            var ingrediente = receta["strIngredient" + i];

            var cantidad = receta["strMeasure" + i];

            if (ingrediente && ingrediente.trim() !== "") {

                ingredientes +=
                    '<li>' +
                        '<label class="ingrediente-receta">' +
                            '<input type="checkbox">' +
                            '<span class="ingrediente-receta__nombre">' +
                                ingrediente +
                            '</span>' +
                            '<span class="ingrediente-receta__cantidad">' +
                                (cantidad || "") +
                            '</span>' +
                        '</label>' +
                    '</li>';
            }

        }


        $("#lista-ingredientes").html(ingredientes);
        
        $(".ingrediente-receta input").on("change", function () {

            $(this).parent().toggleClass("marcado");

        });


        // Mostrar las instrucciones de preparación

        $("#instrucciones-receta").text(receta.strInstructions);
    

        var video = receta.strYoutube;

        if (video && video.indexOf("https://www.youtube.com/watch?v=") === 0) {

            $("#enlace-video").attr("href", video);
            $("#video-receta").removeAttr("hidden");

        }



        $("#cargando-detalle").hide();
        $("#contenido-detalle").removeAttr("hidden");

        AOS.refreshHard();

    })

    .catch(function () {

        $("#cargando-detalle").hide();

        $("#error-detalle").removeAttr("hidden");

        console.log("No se ha podido cargar la receta.");

    });

} 







}); 