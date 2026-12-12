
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




    /* ============ API THEMEALDB ============ */
    var api = "https://www.themealdb.com/api/json/v1/1/";


    /* ============ INGREDIENTES DE INICIO ============ */

    var traducciones = {
        "Tomatoes": "Tomate",
        "Avocado": "Aguacate",
        "Lemon": "Limón",
        "Carrots": "Zanahoria",
        "Broccoli": "Brócoli",
        "Aubergine": "Berenjena",
        "Garlic": "Ajo"
    };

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
                                    '<img src="' + imagen + '" alt="' + traducciones[nombre] + '">' +
                                '</div>' +
                                '<p class="tarjeta-ingrediente__nombre">' + traducciones[nombre] + '</p>' +
                            '</a>';
                    }

                }

                $("#ingredientes-populares").html(tarjetas);
                $("#cargando-ingredientes").hide();
         

                if (tarjetas === "") {
                    $("#estado-ingredientes").text("No se han encontrado ingredientes.");
                }
            })

            .catch(function () {
                $("#cargando-ingredientes").hide();
                $("#estado-ingredientes").text("No se han podido cargar los ingredientes.");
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

    var masTraducciones = {
        "Tomato": "Tomate",
        "Lime": "Lima",
        "Onion": "Cebolla",
        "Onions": "Cebollas",
        "Red Onions": "Cebolla morada",
        "Potatoes": "Patatas",
        "Red Pepper": "Pimiento rojo",
        "Green Pepper": "Pimiento verde",
        "Rice": "Arroz",
        "Chicken": "Pollo",
        "Chicken Breast": "Pechuga de pollo",
        "Eggs": "Huevos",
        "Egg": "Huevo",
        "Salmon": "Salmón",
        "Beef": "Ternera",
        "Pork": "Cerdo",
        "Lamb": "Cordero",
        "Prawns": "Gambas",
        "Mushrooms": "Champiñones",
        "Spinach": "Espinacas",
        "Courgettes": "Calabacines",
        "Cucumber": "Pepino",
        "Lettuce": "Lechuga",
        "Cheese": "Queso",
        "Milk": "Leche",
        "Butter": "Mantequilla",
        "Flour": "Harina",
        "Sugar": "Azúcar",
        "Honey": "Miel",
        "Olive Oil": "Aceite de oliva",
        "Basil": "Albahaca",
        "Parsley": "Perejil",
        "Bread": "Pan",
        "Pasta": "Pasta",
        "Chickpeas": "Garbanzos",
        "Apple": "Manzana",
        "Banana": "Plátano",
        "Strawberries": "Fresas",
        "Chocolate": "Chocolate",
        "Ginger": "Jengibre",
        "Bacon": "Beicon",
        "Tuna": "Atún",
        "Peas": "Guisantes",
        "Bay Leaf": "Laurel",
        "Breakfast": "Desayuno",
        "Dessert": "Postres",
        "Seafood": "Pescado y marisco",
        "Side": "Guarniciones",
        "Starter": "Entrantes",
        "Vegan": "Vegano",
        "Vegetarian": "Vegetariano",
        "American": "Americana",
        "British": "Británica",
        "Canadian": "Canadiense",
        "Chinese": "China",
        "Croatian": "Croata",
        "Dutch": "Holandesa",
        "Egyptian": "Egipcia",
        "Filipino": "Filipina",
        "French": "Francesa",
        "Greek": "Griega",
        "Indian": "India",
        "Irish": "Irlandesa",
        "Italian": "Italiana",
        "Jamaican": "Jamaicana",
        "Japanese": "Japonesa",
        "Kenyan": "Keniana",
        "Malaysian": "Malasia",
        "Mexican": "Mexicana",
        "Moroccan": "Marroquí",
        "Polish": "Polaca",
        "Portuguese": "Portuguesa",
        "Russian": "Rusa",
        "Spanish": "Española",
        "Thai": "Tailandesa",
        "Tunisian": "Tunecina",
        "Turkish": "Turca",
        "Ukrainian": "Ucraniana",
        "Uruguayan": "Uruguaya",
        "Vietnamese": "Vietnamita",
        "Argentinian": "Argentina",
        "Australian": "Australiana",
        "Norwegian": "Noruega",
        "Syrian": "Siria",
        "Saudi Arabian": "Saudí",
        "Slovakian": "Eslovaca",
        "Venezulan": "Venezolana",
    };

    for (var clave in masTraducciones) {
        traducciones[clave] = masTraducciones[clave];
    }

 function traducir(nombre) {
        if (traducciones[nombre]) {
            return traducciones[nombre];
        }

        return nombre;
    }


    var todosLosIngredientes = [];
    var ingredientesFiltrados = [];  
    var mostrados = 0;              
    var porPagina = 24;          

    
 function crearTarjetaIngrediente(ingrediente) {
        var nombre = ingrediente.strIngredient;
        var nombreEs = traducir(nombre);
        var imagen = "https://www.themealdb.com/images/ingredients/" + encodeURIComponent(nombre) + "-small.png";

        return '<a class="tarjeta-ingrediente" href="listado.html?ingrediente=' + encodeURIComponent(nombre) + '" data-aos="fade-up">' +
                    '<div class="tarjeta-ingrediente__imagen">' +
                        '<img src="' + imagen + '" alt="' + nombreEs + '" loading="lazy">' +
                    '</div>' +
                    '<p class="tarjeta-ingrediente__nombre">' + nombreEs + '</p>' +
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

        $("#lista-ingredientes").append(tarjetas);
        mostrados = hasta;

        AOS.refreshHard();

        $("#contador-ingredientes").text(mostrados + " de " + ingredientesFiltrados.length + " ingredientes");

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

        $("#lista-ingredientes").empty();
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

            /* Buscamos en el nombre en inglés y en el traducido */
            var enIngles = nombre.toLowerCase().indexOf(texto) !== -1;
            var enEspanol = traducir(nombre).toLowerCase().indexOf(texto) !== -1;

            if (enIngles || enEspanol) {
                resultado.push(todosLosIngredientes[i]);
            }
        }

        if (resultado.length === 0) {
            $("#lista-ingredientes").empty();
            $("#cargar-mas").hide();
            $("#contador-ingredientes").text("");
            $("#estado-despensa").text("No hay ingredientes que coincidan con «" + texto + "». Prueba en español o en inglés: «pollo», «chicken»...");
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
                    $("#estado-despensa").text("Ahora mismo no hay ingredientes disponibles.");
                    return;
                }
                var traducidos = [];
                var resto = [];

                for (var i = 0; i < datos.meals.length; i++) {
                    if (traducciones[datos.meals[i].strIngredient]) {
                        traducidos.push(datos.meals[i]);
                    } else {
                        resto.push(datos.meals[i]);
                    }
                }

                todosLosIngredientes = traducidos.concat(resto);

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
                $("#estado-despensa").text("No se han podido cargar los ingredientes. Revisa tu conexión y recarga la página.");
            });
    }


    if ($("#lista-ingredientes").length > 0) {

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
                    '<p class="receta-destacada">Hoy te proponemos <strong>' + receta.strMeal + '</strong></p>'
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
                    $("#estado-categorias").text("Ahora mismo no hay categorías disponibles.");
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
                                '<img src="' + categorias[i].strCategoryThumb + '" alt="' + traducir(nombre) + '" loading="lazy">' +
                            '</div>' +
                            '<p class="tarjeta-categoria__nombre">' + traducir(nombre) +
                                '<span class="material-symbols-rounded" aria-hidden="true">arrow_forward</span>' +
                            '</p>' +
                        '</a>';
                }

                $("#lista-categorias").html(tarjetas);

                AOS.refreshHard();
            })

            .catch(function () {
                $("#cargando-categorias").hide();
                $("#estado-categorias").text("No se han podido cargar las categorías.");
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
        return '<button type="button" class="cocina" data-cocina="' + cocina + '"' +
                    ' aria-controls="panel-cocina" aria-expanded="false">' +
                    '<span class="material-symbols-rounded" aria-hidden="true">explore</span>' +
                    '<span class="cocina__nombre">' + traducir(cocina) + '</span>' +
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
                    $("#estado-cocinas").text("Ahora mismo no hay cocinas disponibles.");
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
                $("#estado-cocinas").text("No se han podido cargar las cocinas del mundo.");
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

        $("#titulo-cocina").text("Cocina " + traducir(cocina).toLowerCase());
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
                    $("#estado-recetas").text("Todavía no hay recetas de esta cocina.");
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

                $("#texto-ver-todas").text("Ver las " + recetas.length + " recetas");
                $("#ver-todas").show();
            })

            .catch(function () {
                $("#cargando-panel").hide();
                $("#estado-recetas").text("No se han podido cargar las recetas de esta cocina.");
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
                    $("#estado-cocineros").text("Ahora mismo no hay cocineros disponibles.");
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
                                '<span class="cocinero__info">' + cocinero.dob.age + ' años | Cocina ' + traducir(cocina).toLowerCase() + '</span>' +
                            '</span>' +
                            '<span class="material-symbols-rounded" aria-hidden="true">arrow_forward</span>' +
                        '</button>';
                }

                $("#lista-cocineros").html(tarjetas);

                AOS.refreshHard();
            })

            .catch(function () {
                $("#cargando-cocineros").hide();
                $("#estado-cocineros").text("No se han podido cargar los cocineros.");
            });
    }

        /* Al pulsar un cocinero: se marca, se abre el panel y se piden sus recetas */
    function elegirCocinero() {
        var boton = $(this);

        /* Si ya estaba abierto, lo cerramos */
        if (boton.hasClass("cocinero--activo")) {
            cerrarPanelCocinero();
            return;
        }

        $(".cocinero").removeClass("cocinero--activo").attr("aria-expanded", "false");
        boton.addClass("cocinero--activo").attr("aria-expanded", "true");

        $("#titulo-cocinero").text("Las recetas de " + boton.attr("data-nombre"));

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
                    $("#estado-recetas-cocinero").text("Este cocinero todavía no ha compartido recetas.");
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
                $("#estado-recetas-cocinero").text("No se han podido cargar sus recetas.");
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
                $("#aviso-recetas").text("Escribe al menos 2 letras para buscar una receta.");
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








































});
