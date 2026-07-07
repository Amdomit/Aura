

document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================================================
    // 1. VISTA: DJ AURA PLAYER (djaura.html)
    // ==========================================================================
    const elPortada = document.getElementById('reproductor-portada');
    if (elPortada) {
        // Catálogo local para el reproductor
        const playlist = [
            { titulo: "Debí Tirar Más Fotos", artista: "DJ Aura", portada: "img/unveranosinti.jpg", duracion: "1:20" },
            { titulo: "COLUMBIA", artista: "Quevedo", portada: "img/columbia.jpg", duracion: "3:04" },
            { titulo: "ESPRESSO", artista: "Sabrina Carpenter", portada: "img/espresso.jpg", duracion: "2:55" }
        ];

        let indiceActual = 0;
        let estaReproduciendo = false;
        let intervaloProgreso = null;

        const elTitulo = document.getElementById('reproductor-titulo');
        const elTiempoTotal = document.getElementById('reproductor-tiempo-total');
        const elProgreso = document.getElementById('reproductor-progreso');
        const btnPlay = document.getElementById('btn-play');
        const btnNext = document.getElementById('btn-next');
        const btnPrev = document.getElementById('btn-prev');

        function cargarCancion(cancion) {
            elPortada.src = cancion.portada;
            elPortada.alt = cancion.titulo;
            elTitulo.textContent = cancion.titulo;
            elTiempoTotal.textContent = cancion.duracion;
            resetearProgreso();
        }

        function simularProgreso() {
            let porcentaje = 0;
            elProgreso.style.width = '0%';
            if (intervaloProgreso) clearInterval(intervaloProgreso);

            intervaloProgreso = setInterval(() => {
                if (estaReproduciendo && porcentaje < 100) {
                    porcentaje += 1;
                    elProgreso.style.width = porcentaje + '%';
                } else if (porcentaje >= 100) {
                    siguienteCancion();
                }
            }, 500);
        }

        function resetearProgreso() {
            if (intervaloProgreso) clearInterval(intervaloProgreso);
            elProgreso.style.width = '0%';
            if (estaReproduciendo) simularProgreso();
        }

        function siguienteCancion() {
            indiceActual = (indiceActual + 1) % playlist.length;
            cargarCancion(playlist[indiceActual]);
        }

        function anteriorCancion() {
            indiceActual = (indiceActual - 1 + playlist.length) % playlist.length;
            cargarCancion(playlist[indiceActual]);
        }

        if (btnNext) btnNext.addEventListener('click', siguienteCancion);
        if (btnPrev) btnPrev.addEventListener('click', anteriorCancion);
        
        if (btnPlay) {
            btnPlay.addEventListener('click', () => {
                estaReproduciendo = !estaReproduciendo;
                if (estaReproduciendo) {
                    btnPlay.textContent = "⏸";
                    simularProgreso();
                } else {
                    btnPlay.textContent = "▶";
                    if (intervaloProgreso) clearInterval(intervaloProgreso);
                }
            });
        }

        // Inicializar reproductor
        cargarCancion(playlist[indiceActual]);
    }

    // ==========================================================================
    // 2. VISTA: LISTA DE LETRAS (letras.html)
    // ==========================================================================
    const enlacesLetras = document.querySelectorAll('.link-letra-accion');
    if (enlacesLetras.length > 0) {
        enlacesLetras.forEach(enlace => {
            enlace.addEventListener('click', () => {
                const tarjetaInfo = enlace.closest('.info-horizontal-letra');
                const artista = tarjetaInfo.querySelector('h3').textContent.trim();
                const cancion = tarjetaInfo.querySelector('.nombre-pista').textContent.trim();
                
                localStorage.setItem('artistaSeleccionado', artista);
                localStorage.setItem('cancionSeleccionada', cancion);
            });
        });
    }

    // ==========================================================================
    // 3. VISTA: REGISTRO DE USUARIOS (registro.html)
    // ==========================================================================
    const formularioRegistro = document.querySelector('.formulario-registro');
    if (formularioRegistro) {
        const fraseAura = document.getElementById('trigger-frase-aura');

        function verificarYCrearUsuario() {
            alert("¡Usuario creado exitosamente!");
            window.location.href = "index.html";
        }

        formularioRegistro.addEventListener('submit', function(event) {
            event.preventDefault(); 
            verificarYCrearUsuario();
        });

        if (fraseAura) {
            fraseAura.addEventListener('click', function() {
                if (formularioRegistro.checkValidity()) {
                    verificarYCrearUsuario();
                } else {
                    formularioRegistro.reportValidity();
                }
            });
        }
    }

    // ==========================================================================
    // 4. VISTA: SUBIDA DE CONTENIDO (subir.html)
    // ==========================================================================
    const formLanzarMusica = document.getElementById('form-lanzar-musica');
    if (formLanzarMusica) {
        formLanzarMusica.addEventListener('submit', function(event) {
            event.preventDefault();
            alert('¡Tu contenido ha sido compartido con DJ Aura con éxito!');
            window.location.href = 'djaura.html'; 
        });
    }

    // ==========================================================================
    // 5. VISTA: VER LETRA DINÁMICA (ver-letra.html)
    // ==========================================================================
    const contenedorLetra = document.getElementById('dinamico-cuerpo-letra');
    if (contenedorLetra) {
        const tituloDinamico = document.getElementById('dinamico-titulo-cancion');
        const enlaceYoutube = document.getElementById('dinamico-enlace-youtube');
        const miniaturaFoto = document.getElementById('dinamico-miniatura-foto');

        // Base de datos de letras y URLs de video
        const datosCanciones = {
            "Sebastián Yatra": {
                video: "https://youtu.be/sD9_l3oDOag?si=LEipylf3fCLZIm44",
                foto: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvrGCn-vInuW6fhxV2KpC4Dgg_qSdtXFfCaS3maU6ZnMwM23jEZ9jLb3U2&s=10",
                letra: `Recuerdo aquel día como si fuera hoy<br>No hay nada como ella y siquiera me encontró...<br>[Letra acortada para legibilidad]`
            },
            "Rauw Alejandro": {
                video: "https://youtu.be/b_5qRBxJaiU?si=kXjvpMI8eTJxStCo",
                foto: "https://i.scdn.co/image/ab67616d0000b273f793c0c53727d8c5c950f809",
                letra: `Dice que no le hace falta nada en su vida<br>Pero cuando organiza su cuarto me mira...`
            },
            "Myke Towers": {
                video: "https://youtu.be/vViWkmUa78Y?si=Xu5DgihL474V7mit",
                foto: "https://m.media-amazon.com/images/I/81Bq347S9OL.jpg",
                letra: `Me dijeron que te vieron por ahí<br>Viviendo la vida loca y yo infeliz...`
            },
            "Christian Nodal": {
                video: "https://youtu.be/ETLoTxVVjM?si=wEREuOp71vEjoGG4",
                foto: "https://i1.sndcdn.com/artworks-000574098899-sjwd17-t500x500.jpg",
                letra: `Mírame a los ojos y dime que me amas<br>Sé que tus palabras ya no son las de ayer...`
            }
        };

        // NOTA RECOMENDADA: Restaura aquí los textos completos de las letras de tu archivo original si deseas mantener las canciones enteras.
        datosCanciones["Sebastián Yatra"].letra = `Recuerdo aquel día como si fuera hoy<br>No hay nada como ella y siquiera me encontró<br>Recuerdo todavía la vez que la besé<br>Fue mi primer amor y ahora escribo su canción<br><br>Hay algo más inexplicable como su mirada<br>Inigualable como la manera en que me cela<br>Y trata de disimular que no está mal<br><br>Voy a cuidarte por las noches<br>Voy a amarte sin reproches<br>Te voy a extrañar en la tempestad<br>Y aunque existan mil razones para renunciar<br>No hay nadie más, no hay nadie más<br><br>Se llevó todo, se llevó mi tristeza<br>Ya no existe espacio en la melancolía<br>Porque a su lado todo tiene más razón<br><br>Me llevé sus lágrimas, llegaron risas<br>Cuando estamos juntos la Tierra se paraliza<br>Se paraliza...<br><br>Hay algo más inexplicable como su mirada<br>Inigualable como la manera en que me cela<br>Y trata de disimular que no está mal<br><br>Voy a cuidarte por las noches<br>Voy a amarte sin reproches<br>Te voy a extrañar en la tempestad<br>Y aunque existan mil razones para renunciar<br><br>No hay nadie más (no hay nadie más)<br>No quiero a nadie más<br>Oh, no hay nadie más<br>No hay nadie más`;
        datosCanciones["Rauw Alejandro"].letra = `Dice que no le hace falta nada en su vida<br>Pero cuando organiza su cuarto me mira<br>Ella sabe que yo soy su debilidad<br>Aunque me intente negar, mami, tú eres mía<br><br>Y yo soy tuyo, tú lo sabes<br>Conmigo no valen los orgullo'<br>Me mata cuando me baila' así<br>Haciendo que todo el cuarto sea tuyo y mío<br><br>Tú y yo haciendo de todo<br>En mi mente se quedó<br>El olor de tu cuerpo en mi cama<br>Y el sol que nos despertó<br><br>Pasamos de todo, nos consumió el lodo<br>Y ahora me encuentro solo en mi habitación<br>Buscando una explicación de cómo te vas<br>Y cómo me dejas atrás<br><br>Y es que todo cambió de repente<br>Ya no estás aquí presente<br>Te busco en la gente y nadie se te iguala<br>Este dolor en el pecho no sana<br><br>Baby, dime qué pasó si lo nuestro era de los dos<br>Ahora el frío se queda conmigo<br>Y la noche es mi peor testigo<br><br>Me tienes dando vueltas en un bucle eterno<br>Pasando del cielo directo al infierno<br>Viceversa la historia que construimos<br>Olvidando todo lo que nos dijimos`;
        datosCanciones["Myke Towers"].letra = `Me dijeron que te vieron por ahí<br>Viviendo la vida loca y yo infeliz<br>Pensando en las cosas que te prometí<br>Y en la falta que me haces desde que te perdí<br><br>Pero la vida es una, una sola<br>Y el tiempo no perdona, no se detiene la hora<br>Disfruta el momento, que el pasado ya pasó<br>Y lo que dolió, el viento se lo llevó<br><br>Saliste a la calle dispuesta a olvidar<br>Con tus amigas te fuiste a rumbear<br>Ya no hay espacio para el celular<br>Esta noche es tuya y nadie la va a apagar<br><br>Porque la vida es una, una sola<br>Y el tiempo no perdona, no se detiene la hora<br>Disfruta el momento, que el pasado ya pasó<br>Y lo que dolió, el viento se lo llevó<br><br>Ahora brillas más que el mismo sol<br>Te ves mucho mejor sin tanto control<br>La cuenta está paga, la noche empezó<br>Y tu aura se eleva, ya todo cambió<br><br>La vida es una sola, aprovéchala bien<br>No dejes que nadie te venga a joder<br>Disfruta tu nota, ponte a bailar<br>Que el mundo da vueltas y no va a parar`;
        datosCanciones["Christian Nodal"].letra = `Mírame a los ojos y dime que me amas<br>Sé que tus palabras ya no son las de ayer<br>Tu mirada esquiva me dice que te marchas<br>Que nuestro castillo se empieza a caer<br><br>Te noto distante, tan fría y cambiada<br>Ya no eres la misma que me enamoró<br>Se apagó la llama que nos devoraba<br>Y en tu tierno pecho el amor se acabó<br><br>Adiós amor, me voy de ti<br>Y esta vez para siempre<br>Me partiste el alma en dos<br>Y no me queda más que verte partir<br><br>Me dolió perderte, pero más quedarme<br>Donde ya no valgo, donde ya no hay fe<br>Sigue tu camino, que yo veré el mío<br>Aunque me deshaga y me muera de frío<br><br>Te di mi vida entera, mis mejores años<br>Y a cambio recibo silencios y engaños<br>No te guardo rencor, te deseo la suerte<br>Aunque hoy mi destino sea ya no verte<br><br>Adiós amor, me voy de ti<br>Y esta vez para siempre<br>Me partiste el alma en dos<br>Y no me queda más que verte partir`;

        const artistaGuardado = localStorage.getItem('artistaSeleccionado');
        const cancionGuardada = localStorage.getItem('cancionSeleccionada');

        if (artistaGuardado && cancionGuardada) {
            if (tituloDinamico) tituloDinamico.textContent = `${cancionGuardada} - ${artistaGuardado}`;

            const infoTema = datosCanciones[artistaGuardado];
            if (infoTema) {
                if (enlaceYoutube) enlaceYoutube.href = infoTema.video;
                if (miniaturaFoto) miniaturaFoto.src = infoTema.foto;
                contenedorLetra.innerHTML = `<p>${infoTema.letra}</p>`;
            } else {
                contenedorLetra.innerHTML = "<p>❌ Canción no registrada en el catálogo local de AURA.</p>";
            }
        } else {
            contenedorLetra.innerHTML = "<p>Por favor, selecciona una canción desde la lista de tendencias primero.</p>";
        }
    }
});