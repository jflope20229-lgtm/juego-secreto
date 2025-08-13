    let numeroSecreto = 0;
    let intentos = 0;   
    let listanumerosSorteados = [];
    let numeroMaximo = 10;

    console.log(numeroSecreto);

    function asignarTextoElemento(elemento, texto){
        let elementoHTML = document.querySelector(elemento);
        elementoHTML.innerHTML = texto; 
        return;

    }

    function verificarIntento() {
        let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
               
        if (numeroDeUsuario === numeroSecreto) {
            asignarTextoElemento('p',`acertaste el numero en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}`);            
            document.getElementById('reiniciar').removeAttribute('disabled');
        } else { 
        // el usuario no acerto.
            if (numeroDeUsuario > numeroSecreto) {
                asignarTextoElemento('p','El numero secreto es menor');
            } else {
                asignarTextoElemento('p','El numero secreto es mayor');
            }
            intentos++;
            limpiarCaja();
        return;
        }
    }

    function limpiarCaja() {
        document.querySelector('#valorUsuario').value = '';
        
    }   
    function generarNumeroSecreto() {
        let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;

        console.log(numeroGenerado);
        console.log(listanumerosSorteados);
        // si ya sorteamos todos los numeros
        if (listanumerosSorteados.length == numeroMaximo) {
            asignarTextoElemento('p','ya se sortearon todos los numeros posibles');
        } else {

            // si el numero generado esta incluido en la lista 
            if (listanumerosSorteados.includes(numeroGenerado)) {
                return generarNumeroSecreto();
            } else {
                listanumerosSorteados.push(numeroGenerado);
                return numeroGenerado;

              
            }
        }    
    }


    function condicionesIniciales() {
        asignarTextoElemento("h1","juego del numero secreto");
        asignarTextoElemento("p",`indica un numero del 1 al 10 ${numeroMaximo}`);
        numeroSecreto = generarNumeroSecreto();
        intentos = 1;
    }

    function reiniciarJuego() {
        // Limpiar la caja
        limpiarCaja(); 
        // Indicar mensaje de Intervalo de numeros
        // Generar el numero aleatorio
        // Inicializar el numero de intentos
        condicionesIniciales();
        //Deshabilitar el boton de nuevo juego
    }

    condicionesIniciales()