document.addEventListener("DOMContentLoaded", function() {
    
    // 1. Configuración del Reloj de Cuenta Regresiva al 25 de Julio
    const anioActual = new Date().getFullYear();
    const fechaCumple = new Date("July 25, " + anioActual + " 00:00:00").getTime();

    const intervaloReloj = setInterval(function() {
        const ahora = new Date().getTime();
        const distancia = fechaCumple - ahora;

        const dias = Math.floor(distancia / (1000 * 60 * 60 * 24));
        const horas = Math.floor((distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutos = Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60));
        const segundos = Math.floor((distancia % (1000 * 60)) / 1000);

        // Validamos que los elementos existan en la pantalla antes de cambiar su texto
        if (document.getElementById("dias")) {
            document.getElementById("dias").innerText = dias < 10 ? "0" + dias : dias;
            document.getElementById("horas").innerText = horas < 10 ? "0" + horas : horas;
            document.getElementById("minutos").innerText = minutos < 10 ? "0" + minutos : minutos;
            document.getElementById("segundos").innerText = segundos < 10 ? "0" + segundos : segundos;
        }

        // Cuando llegue la medianoche del 25 de julio
        if (distancia < 0) {
            clearInterval(intervaloReloj);
            const bloqueContador = document.querySelector(".bloque-contador");
            if (bloqueContador) {
                bloqueContador.innerHTML = "<h2 style='color:#e5989b; font-size:1.4rem;'>¡Feliz Cumpleaños número 18, Liss! ♥️</h2><p style='font-size:0.9rem; margin-top:5px;'>Tu gran carta secreta e interactiva se ha desbloqueado... 🤍</p>";
            }
        }
    }, 1000);

    // 2. Base de datos de Mensajes Largos (Días 1 al 5) con comillas normales
    const sorpresasDiarias = {
        1: "<span class='decoracion-carta'>🌸✨🌸</span><p class='carta-diaria'><b>¡Bienvenida a tu mes especial, mi Liss preciosa!</b><br><br>Desde hoy, primero de julio, arranca oficialmente la cuenta regresiva para el día más importante del año: ¡tus 18! 🎁<br><br>Cada día que pase, una cajita se abrirá aquí para recordarte lo hermosa que es nuestra historia. Gracias por existir y por llenar mi mundo de alegría desde aquel día en octavo grado... Te adoro. 🤍</p>",
        
        2: "<span class='decoracion-carta'>👀😷✨</span><p class='carta-diaria'><b>Esos ojitos hermosos...</b><br><br>¿Te acuerdas en octavo grado cuando andabas mascarilla por lo del COVID? Todos andaban igual, pero tú tenías algo diferente.<br><br>A lo lejos mis compañeras te mencionaron, volteé a verte y, desde que vi tus ojos por primera vez, noté una ternura tan pura y única que me derretía. Eras una niña sumamente linda y apartada, igual que yo. Jamás olvidaré esa mirada. 🤍</p>",
        
        3: "<span class='decoracion-carta'>🏫👣💓</span><p class='carta-diaria'><b>El día que me cambió la vida...</b><br><br>Estábamos fuera del aula en el recreo y yo solo estaba ahí parado. De repente te acercaste y me dijiste esas palabras que se quedaron grabadas en mi alma para siempre:<br><br><i>'Cristofer, vamos a caminar'</i> 🥺<br><br>Mi cara de asombro fue enorme, ¡no me lo creía! Pero desde ese preciso segundo, mi corazón empezó a latir por ti y nunca más volvió a ser el mismo. Tu voz me cambió la vida, Liss.</p>",
        
        4: "<span class='decoracion-carta'>🎒🍱📝</span><p class='carta-diaria'><b>Volviéndonos inseparables...</b><br><br>Después de esa primera caminata, caminar se volvió nuestra hermosa rutina diaria en octavo grado. Nos conocíamos más y más.<br><br>Pronto compartíamos todo: la comida, los juegos, las tareas y las exposiciones en el salón. Aunque nunca nos declaramos, nos convertimos en los mejores amigos del mundo. ¡Ese año fue el mejor de todos gracias a ti! 🌸</p>",
        
        5: "<span class='decoracion-carta'>🏃‍♀️🎒✨</span><p class='carta-diaria'><b>Mi momento favorito del día...</b><br><br>¿Te confieso algo, Liss? En octavo grado, yo siempre intentaba llegar primero al salón solo para esperar por ti.<br><br>Me encantaba ver cómo entrabas por la puerta, ponías tu mochila en tu asiento y corrías directamente hacia donde mí para sentarte a mi lado y platicar. Sentirte tan cerquita desde la mañana hacía que todo mi día fuera perfecto. ✨</p>"
    };

    // 3. Generar las 24 cajitas en la pantalla
    const contenedorRegalos = document.getElementById("contenedor-regalos");
    const modal = document.getElementById("ventana-modal");
    const cuerpoMensaje = document.getElementById("cuerpo-mensaje");
    const botonCerrar = document.getElementById("boton-cerrar");

    if (contenedorRegalos) {
        for (let i = 1; i <= 24; i++) {
            const caja = document.createElement("div");
            caja.classList.add("caja-regalo");
            caja.innerHTML = "<span style='font-size:0.65rem; display:block; opacity:0.6; font-weight:400;'>Julio</span>" + i;
            
            // Lógica de bloqueo en false para que tú las pruebes todas libremente ahorita
            const estaBloqueado = false; 

            if (estaBloqueado) {
                caja.classList.add("bloqueado");
            }

            caja.addEventListener("click", function() {
                if (estaBloqueado) {
                    if (cuerpoMensaje) {
                        cuerpoMensaje.innerHTML = "<span class='decoracion-carta'>🔒🙈✨</span><p class='carta-diaria'><b>¡Ay, mi Liss pillina!</b><br><br>Aún falta un poquito de tiempo para que el reloj marque el <b>" + i + " de julio</b>.<br><br>Sé que tienes curiosidad, pero guarda la emoción... ¡Regresa ese día para descubrir qué detalle te preparó Criss! 🤍</p>";
                    }
                    if (modal) modal.classList.remove("oculto");
                } else {
                    const mensaje = sorpresasDiarias[i] || "<span class='decoracion-carta'>💝✨</span><p class='carta-diaria'><b>Día " + i + " de nuestro camino</b><br><br>Aquí pondremos los siguientes recuerdos hermosos de Criss y Liss: nuestra pulsera de latidos, el anillo de promesa y nuestras clases de los sábados... 💕</p>";
                    if (cuerpoMensaje) {
                        cuerpoMensaje.innerHTML = mensaje;
                    }
                    if (modal) modal.classList.remove("oculto");
                }
            });

            contenedorRegalos.appendChild(caja);
        }
    }

    // Cerrar la ventana flotante al darle clic a la X
    if (botonCerrar && modal) {
        botonCerrar.addEventListener("click", function() {
            modal.classList.add("oculto");
        });
        
        modal.addEventListener("click", function(e) {
            if (e.target === modal) {
                modal.classList.add("oculto");
            }
        });
    }
});