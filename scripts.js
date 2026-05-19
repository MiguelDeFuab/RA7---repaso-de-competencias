document.addEventListener("DOMContentLoaded", function() {

    // Seccion interactiva 1: Objeto Math
    const btnGenerarDado = document.getElementById("btnGenerarDado");
    const resultadoDado = document.getElementById("resultadoDado");

    btnGenerarDado.addEventListener("click", function() {
        // Obtenemos un numero del 1 al 6 redondeando hacia abajo
        let tirada = Math.floor(Math.random() * 6) + 1;
        
        resultadoDado.textContent = "Has sacado un: " + tirada;
        
        // Efecto para que se note que se ha tirado de nuevo
        resultadoDado.style.color = "#0d6efd";
        setTimeout(() => {
            resultadoDado.style.color = "";
        }, 300);
    });

    // Seccion interactiva 2: Strings
    const inputPalabra = document.getElementById("inputPalabra");
    const btnMayusculas = document.getElementById("btnMayusculas");
    const salidaMayusculas = document.getElementById("salidaMayusculas");

    btnMayusculas.addEventListener("click", function() {
        let texto = inputPalabra.value;
        
        // Verificamos si ha escrito algo
        if(texto.trim() === "") {
            salidaMayusculas.textContent = "El campo está vacío.";
            salidaMayusculas.className = "mt-2 mb-0 fw-bold text-danger";
        } else {
            // Aplicamos el metodo y mostramos el resultado
            let formateado = texto.toUpperCase();
            salidaMayusculas.textContent = "Resultado: " + formateado;
            salidaMayusculas.className = "mt-2 mb-0 fw-bold text-success";
        }
    });

    // Seccion interactiva 3: Formularios
    const formDemo = document.getElementById("formDemo");
    const campoNombre = document.getElementById("campoNombre");
    const mensajeForm = document.getElementById("mensajeForm");

    formDemo.addEventListener("submit", function(evento) {
        // Evitamos que el formulario refresque la pagina web
        evento.preventDefault();
        
        let usuario = campoNombre.value;
        
        // Modificamos el DOM para dar feedback
        mensajeForm.textContent = "Datos procesados correctamente para: " + usuario;
        mensajeForm.classList.remove("d-none", "alert-danger");
        mensajeForm.classList.add("alert-success");
        
        // Vaciamos el input
        campoNombre.value = "";
    });

// Lógica de la burbuja hamburguesa
    const btnHamburguesa = document.getElementById("btnHamburguesa");
    const menuSidebar = document.getElementById("menuSidebar");

    if (btnHamburguesa) {
        btnHamburguesa.addEventListener("click", function() {
            menuSidebar.classList.toggle("mostrar");
        });
    }

    // Scroll suave y cierre automático en móviles
    const enlacesMenu = document.querySelectorAll('.menu-lista a');
    
    enlacesMenu.forEach(enlace => {
        enlace.addEventListener('click', function(e) {
            e.preventDefault();
            
            const idSeccion = this.getAttribute('href');
            const seccionDestino = document.querySelector(idSeccion);
            
            if(seccionDestino) {
                let posicionTop = seccionDestino.offsetTop - 80;
                
                window.scrollTo({
                    top: posicionTop,
                    behavior: 'smooth'
                });

                // Ocultar menú tras hacer clic si estamos en móvil
                if (window.innerWidth < 992 && menuSidebar) {
                    menuSidebar.classList.remove("mostrar");
                }
            }
        });
    });
});