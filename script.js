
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


/* VICTORIA: INGREDIENTES  */

    var todosLosIngredientes = [];
    var ingredientesFiltrados = [];  
    var mostrados = 0;              
    var porPagina = 24;          

    
 function crearTarjetaIngrediente(ingrediente) {
        var nombre = ingrediente.strIngredient;
        var imagen = "https://www.themealdb.com/images/ingredients/" + encodeURIComponent(nombre) + "-small.png";

        return '<a class="tarjeta-ingrediente" href="listado.html?ingrediente=' + encodeURIComponent(nombre) + '" data-aos="fade-up">' +
                    '<div class="tarjeta-ingrediente__imagen">' +
                        '<img src="' + imagen + '" alt="' + nombre + '" loading="lazy">' +
                    '</div>' +
                    '<p class="tarjeta-ingrediente__nombre">' + nombre + '</p>' +
                '</a>';
    }    


    function pintarMasIngredientes() {
        var hasta = mostrados + porPagina;

        if (hasta > ingredientesFiltrados.length) {
            hasta = ingredientesFiltrados.length;
        }

        var tarjetas = "";

        for (var i = mostrados; i < hasta; i++) {
            tarjetas += crearTarjetaIngrediente(ingredientesFiltrados[i]);
        }

        $("#rejilla-ingredientes").append(tarjetas);
        mostrados = hasta;

        AOS.refreshHard();

        $("#contador-ingredientes").text(mostrados + " of " + ingredientesFiltrados.length + " ingredients");

        /* El botón solo se ve si quedan ingredientes */
        if (mostrados < ingredientesFiltrados.length) {
            $("#cargar-mas").show();
        } else {
            $("#cargar-mas").hide();
        }
    }

    function pintarIngredientes(lista) {
        ingredientesFiltrados = lista;
        mostrados = 0;

        $("#rejilla-ingredientes").empty();
        $("#estado-despensa").text("");

        pintarMasIngredientes();
    }

    function filtrarIngredientes(texto) {
        texto = texto.trim().toLowerCase();

        if (texto === "") {
            pintarIngredientes(todosLosIngredientes);
            return;
        }

        var resultado = [];

        for (var i = 0; i < todosLosIngredientes.length; i++) {
            var nombre = todosLosIngredientes[i].strIngredient;

        if (nombre.toLowerCase().indexOf(texto) !== -1) {
                resultado.push(todosLosIngredientes[i]);
            }
        }

        if (resultado.length === 0) {
            $("#rejilla-ingredientes").empty();
            $("#cargar-mas").hide();
            $("#contador-ingredientes").text("");
            $("#estado-despensa").text("No ingredients match \"" + texto + "\". Try another word, like \"chicken\" or \"rice\".");
            return;
        }

        pintarIngredientes(resultado);
    }

    function cargarIngredientes() {
        $("#cargar-mas").hide();

        fetch(api + "list.php?i=list")

            .then(function (respuesta) {
                return respuesta.json();
            })

            .then(function (datos) {
                $("#cargando-despensa").hide();

                if (!datos.meals) {
                    $("#estado-despensa").text("There are no ingredients available right now.");
                    return;
                }
                
                todosLosIngredientes = datos.meals;

                var busqueda = new URLSearchParams(window.location.search).get("busqueda");

                if (busqueda) {
                    $("#filtro-ingredientes").val(busqueda);
                    filtrarIngredientes(busqueda);
                } else {
                    pintarIngredientes(todosLosIngredientes);
                }
            })

            .catch(function () {
                $("#cargando-despensa").hide();
                $("#estado-despensa").text("We couldn't load the ingredients. Check your connection and reload the page.");
            });
    }


    if ($("#rejilla-ingredientes").length > 0) {

        cargarIngredientes();

        $("#filtro-ingredientes").on("input", function () {
            filtrarIngredientes($(this).val());
        });

        $("#form-ingredientes").on("submit", function (evento) {
            evento.preventDefault();
        });

        $("#cargar-mas").on("click", pintarMasIngredientes);
    }

/* VICTORIA: EXPLORAR  */

 function cargarRecetaDestacada() {

        fetch(api + "random.php")

            .then(function (respuesta) {
                return respuesta.json();
            })

            .then(function (datos) {
                var receta = datos.meals[0];

                $("#receta-destacada").html(
                    '<a href="detalle.html?id=' + receta.idMeal + '" data-aos="fade">' +
                        '<img src="' + receta.strMealThumb + '" alt="' + receta.strMeal + '">' +
                    '</a>' +
                    '<p class="receta-destacada"> Today we suggest <strong>' + receta.strMeal + '</strong></p>'
                );

                /* AOS tiene que buscar la foto nueva para animarla */
                AOS.refreshHard();
            })

            .catch(function () {
                /* Si falla se queda el fondo neutro: la foto no es imprescindible */
                console.log("No se ha podido cargar la receta destacada.");
            });
    }

    function cargarCategorias() {

        fetch(api + "categories.php")

            .then(function (respuesta) {
                return respuesta.json();
            })

            .then(function (datos) {
                $("#cargando-categorias").hide();


                if (!datos.categories) {
                    $("#estado-categorias").text("There are no categories available right now.");
                    return;
                }

                var categorias = datos.categories;
                var tarjetas = "";
                var pintadas = 0;

                for (var i = 0; i < categorias.length; i++) {
                    var nombre = categorias[i].strCategory;

                     if (nombre === "Miscellaneous" || nombre === "Goat") {
                        continue;
                    }
                    
                    var retraso = (pintadas % 4) * 100;
                    pintadas++;

                    tarjetas +=
                        '<a class="tarjeta-categoria" href="listado.html?categoria=' + encodeURIComponent(nombre) + '"' +
                            ' data-aos="fade-up" data-aos-delay="' + retraso + '">' +
                            '<div class="tarjeta-categoria__imagen">' +
                                '<img src="' + categorias[i].strCategoryThumb + '" alt="' + nombre + '" loading="lazy">' +
                            '</div>' +
                            '<p class="tarjeta-categoria__nombre">' + nombre +
                                '<span class="material-symbols-rounded" aria-hidden="true">arrow_forward</span>' +
                            '</p>' +
                        '</a>';
                }

                $("#lista-categorias").html(tarjetas);

                AOS.refreshHard();
            })

            .catch(function () {
                $("#cargando-categorias").hide();
                $("#estado-categorias").text("We couldn't load the categories.");
            });
    }


    var cocinasConRecetas = [
        "Algerian", "American", "Australian", "British", "Canadian",
        "Chinese", "Croatian", "Dutch", "Egyptian", "Filipino",
        "French", "Greek", "Indian", "Irish", "Italian",
        "Jamaican", "Japanese", "Kenyan", "Malaysian", "Mexican",
        "Moroccan", "Polish", "Portuguese", "Russian", "Saudi Arabian",
        "Spanish", "Syrian", "Thai", "Tunisian", "Turkish",
        "Ukrainian", "Uruguayan", "Vietnamese"
    ];
    var todasLasCocinas = [];   
    var cocinasMostradas = 0;   
    var cocinasPorVez = 6;   

    function desordenar(lista) {
        for (var i = lista.length - 1; i > 0; i--) {
            var j = Math.floor(Math.random() * (i + 1));

            var temporal = lista[i];
            lista[i] = lista[j];
            lista[j] = temporal;
        }

        return lista;
    }


    
    function crearBotonCocina(cocina) {
        return '<button type="button" class="cocina" data-cocina="' + cocina + '</span>' +
                    ' aria-controls="panel-cocina" aria-expanded="false">' +
                    '<span class="material-symbols-rounded" aria-hidden="true">explore</span>' +
                    '<span class="cocina__nombre">' + cocina + '</span>' +
                    '<span class="material-symbols-rounded" aria-hidden="true">arrow_forward</span>' +
                '</button>';
    }

    function pintarMasCocinas() {
        var hasta = cocinasMostradas + cocinasPorVez;

        if (hasta > todasLasCocinas.length) {
            hasta = todasLasCocinas.length;
        }

        var botones = "";

        for (var i = cocinasMostradas; i < hasta; i++) {
            botones += crearBotonCocina(todasLasCocinas[i]);
        }

        $("#lista-cocinas").append(botones);
        cocinasMostradas = hasta;

        if (cocinasMostradas < todasLasCocinas.length) {
            $("#mas-cocinas").show();
        } else {
            $("#mas-cocinas").hide();
        }
    }

    function cargarCocinas() {
        $("#mas-cocinas").hide();

        fetch(api + "list.php?a=list")

            .then(function (respuesta) {
                return respuesta.json();
            })

            .then(function (datos) {
                $("#cargando-cocinas").hide();

                if (!datos.meals) {
                    $("#estado-cocinas").text("There are no cuisines available right now.");
                    return;
                }

                var cocinas = [];

                for (var i = 0; i < datos.meals.length; i++) {

                    var cocina = datos.meals[i].strArea;

                    if (cocinasConRecetas.indexOf(cocina) !== -1) {
                        cocinas.push(cocina);
                    }
                }

                todasLasCocinas = desordenar(cocinas);

                pintarMasCocinas();
            })

            .catch(function () {
                $("#cargando-cocinas").hide();
                $("#estado-cocinas").text("We couldn't load the world cuisines.");
            });
        }

        function elegirCocina() {
        var boton = $(this);
        var cocina = boton.attr("data-cocina");

        if (boton.hasClass("cocina--activa")) {
            cerrarPanelCocina();
            return;
        }

        $(".cocina").removeClass("cocina--activa").attr("aria-expanded", "false");
        boton.addClass("cocina--activa").attr("aria-expanded", "true");

        $("#titulo-cocina").text(cocina + " cuisine");
        $("#ver-todas").attr("href", "listado.html?cocina=" + encodeURIComponent(cocina)).hide();

        $("#recetas-cocina").empty();
        $("#estado-recetas").text("");
        $("#cargando-panel").show();

        $("#panel-cocina").stop().slideDown(300);

        cargarRecetasDeCocina(cocina);
    }


    function cargarRecetasDeCocina(cocina) {

        fetch(api + "filter.php?a=" + encodeURIComponent(cocina))

            .then(function (respuesta) {
                return respuesta.json();
            })

            .then(function (datos) {

                if ($(".cocina--activa").attr("data-cocina") !== cocina) {
                    return;
                }

                $("#cargando-panel").hide();

                if (!datos.meals) {
                    $("#estado-recetas").text("There are no recipes from this cuisine yet.");
                    return;
                }

                var recetas = datos.meals;
                var cuantas = 6;

                if (recetas.length < cuantas) {
                    cuantas = recetas.length;
                }

                var tarjetas = "";

                for (var i = 0; i < cuantas; i++) {
                    tarjetas +=
                        '<a class="mini-receta" href="detalle.html?id=' + recetas[i].idMeal + '">' +
                            '<img src="' + recetas[i].strMealThumb + '/small" alt="' + recetas[i].strMeal + '" loading="lazy">' +
                            '<p class="mini-receta__nombre">' + recetas[i].strMeal + '</p>' +
                        '</a>';
                }

                $("#recetas-cocina").html(tarjetas);

                $("#texto-ver-todas").text("See all " + recetas.length + " recipes");
                $("#ver-todas").show();
            })

            .catch(function () {
                $("#cargando-panel").hide();
                $("#estado-recetas").text("We couldn't load the recipes for this cuisine.");
            });
    }

    function cerrarPanelCocina() {
        $(".cocina").removeClass("cocina--activa").attr("aria-expanded", "false");
        $("#panel-cocina").stop().slideUp(300);
    }

        
    var cocinaPorPais = {
        "AU": "Australian",
        "CA": "Canadian",
        "ES": "Spanish",
        "FR": "French",
        "GB": "British",
        "IE": "Irish",
        "IN": "Indian",
        "MX": "Mexican",
        "NL": "Dutch",
        "TR": "Turkish",
        "UA": "Ukrainian",
        "US": "American"
    };


    function cargarCocineros() {

        fetch("https://randomuser.me/api/?results=2&inc=name,dob,picture,nat&nat=au,ca,es,fr,gb,ie,in,mx,nl,tr,ua,us")

            .then(function (respuesta) {
                return respuesta.json();
            })

            .then(function (datos) {
                $("#cargando-cocineros").hide();

                if (!datos.results || datos.results.length === 0) {
                    $("#estado-cocineros").text("There are no chefs available right now.");
                    return;
                }

                var tarjetas = "";

                for (var i = 0; i < datos.results.length; i++) {
                    var cocinero = datos.results[i];
                    var nombre = cocinero.name.first + " " + cocinero.name.last;
                    var cocina = cocinaPorPais[cocinero.nat];

                    tarjetas +=
                        '<button type="button" class="cocinero" data-nombre="' + nombre + '" data-cocina="' + cocina + '"' +
                            ' aria-controls="panel-cocinero" aria-expanded="false"' +
                            ' data-aos="fade-up" data-aos-delay="' + (i * 100) + '">' +
                            '<img class="cocinero__foto" src="' + cocinero.picture.large + '" alt="' + nombre + '">' +
                            '<span class="cocinero__datos">' +
                            '<span class="cocinero__nombre">' + nombre + '</span>' +
                            '<span class="cocinero__info">' + cocinero.dob.age + ' years old, ' + cocina + ' cuisine</span>' +
                            '</span>' +
                            '<span class="material-symbols-rounded" aria-hidden="true">arrow_forward</span>' +
                        '</button>';
                }

                $("#lista-cocineros").html(tarjetas);

                AOS.refreshHard();
            })

            .catch(function () {
                $("#cargando-cocineros").hide();
                $("#estado-cocineros").text("We couldn't load the chefs.");
            });
    }

    function elegirCocinero() {
        var boton = $(this);

        if (boton.hasClass("cocinero--activo")) {
            cerrarPanelCocinero();
            return;
        }

        $(".cocinero").removeClass("cocinero--activo").attr("aria-expanded", "false");
        boton.addClass("cocinero--activo").attr("aria-expanded", "true");

        $("#titulo-cocinero").text("Recipes by " + boton.attr("data-nombre"));

        $("#recetas-cocinero").empty();
        $("#estado-recetas-cocinero").text("");
        $("#cargando-recetas-cocinero").show();

        $("#panel-cocinero").stop().slideDown(300);

        cargarRecetasDeCocinero(boton.attr("data-cocina"), boton.attr("data-nombre"));
    }


    function cargarRecetasDeCocinero(cocina, nombre) {

        fetch(api + "filter.php?a=" + encodeURIComponent(cocina))

            .then(function (respuesta) {
                return respuesta.json();
            })

            .then(function (datos) {

                if ($(".cocinero--activo").attr("data-nombre") !== nombre) {
                    return;
                }

                $("#cargando-recetas-cocinero").hide();

                if (!datos.meals) {
                    $("#estado-recetas-cocinero").text("This chef hasn't shared any recipes yet.");
                    return;
                }

                var recetas = datos.meals;

                var cuantas = 3;

                if (recetas.length < cuantas) {
                    cuantas = recetas.length;
                }

                var tarjetas = "";

                for (var i = 0; i < cuantas; i++) {
                    tarjetas +=
                        '<a class="mini-receta" href="detalle.html?id=' + recetas[i].idMeal + '">' +
                            '<img src="' + recetas[i].strMealThumb + '/medium" alt="' + recetas[i].strMeal + '" loading="lazy">' +
                            '<p class="mini-receta__nombre">' + recetas[i].strMeal + '</p>' +
                        '</a>';
                }

                $("#recetas-cocinero").html(tarjetas);
            })

            .catch(function () {
                $("#cargando-recetas-cocinero").hide();
                $("#estado-recetas-cocinero").text("We couldn't load their recipes.");
            });
    }

    function cerrarPanelCocinero() {
        $(".cocinero").removeClass("cocinero--activo").attr("aria-expanded", "false");
        $("#panel-cocinero").stop().slideUp(300);
    }

        if ($("#explorar").length > 0) {

        cargarRecetaDestacada();
        cargarCategorias();
        cargarCocinas();

        $("#cerrar-cocinero").on("click", cerrarPanelCocinero);
        cargarCocineros();

        $("#lista-cocineros").on("click", ".cocinero", elegirCocinero);

        $("#mas-cocinas").on("click", pintarMasCocinas);

        $("#lista-cocinas").on("click", ".cocina", elegirCocina);
        
        $("#cerrar-panel").on("click", cerrarPanelCocina);

        $("#form-recetas").on("submit", function (evento) {
            var receta = $("#buscar-receta").val().trim();

            if (receta.length < 2) {
                evento.preventDefault();
                $("#aviso-recetas").text("Type at least 2 letters to search for a recipe.");
                $("#buscar-receta").attr("aria-invalid", "true");
                $("#buscar-receta").focus();
            } else {
                $("#buscar-receta").val(receta);
            }

        });


        $("#buscar-receta").on("input", function () {
            $("#aviso-recetas").text("");
            $("#buscar-receta").removeAttr("aria-invalid");
        });
    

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
    var categoria = parametros.get("categoria");
    var cocina = parametros.get("cocina");
    
    console.log(busqueda);

            var url;

            if (ingrediente) {

            url = api + "filter.php?i=" + encodeURIComponent(ingrediente);

            } else if (categoria) {

                url = api + "filter.php?c=" + encodeURIComponent(categoria);

            } else if (cocina) {

                url = api + "filter.php?a=" + encodeURIComponent(cocina);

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
