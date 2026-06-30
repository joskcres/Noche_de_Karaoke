//clases
class Node {
    constructor(nombre, cantante, cancion) {
        this.nombre = nombre
        this.cantante = cantante
        this.cancion = cancion
        this.next = null
    }
}

class Queue {
    constructor() {
        this.firts = null
        this.last = null
        this.length = 0
    }

    peek() {
        return this.firts
    }

    enqueue(nombre, cantante, cancion) {
        const newNode = new Node(nombre, cantante, cancion)
        if (this.length == 0) {
            this.firts = newNode
            this.last = newNode
        } else {
            this.last.next = newNode
            this.last = newNode
        }
        this.length++;
        return this;
    }

    dequeue() {
        let firts = this.firts.nombre
        if (this.firts.next != null) {
            this.firts = this.firts.next
        } else {
            this.firts = null
            this.last = null
        }
        this.length--
        return firts
    }
    delete(value) {
        const previoaBorrar = this.getTheName(value)
        if (this.length > 0) {
            const holdingPointer = previoaBorrar.next
            previoaBorrar.next = holdingPointer.next
            this.length--
        }

        return previoaBorrar.next
    }
    getTheName(value) {
        let encontrado = false
        let counter = 0
        let currentNode = this.firts.next
        let prevNode = this.firts
        if (prevNode.nombre.toLowerCase() == value) {
            this.dequeue()
            return prevNode
        }
        while (counter !== this.length) {
            if (currentNode.nombre.toLowerCase() == value) {
                encontrado = true
                return prevNode
            }
            prevNode = prevNode.next
            currentNode = currentNode.next
            counter++
        }
        return prevNode
    }
    dibujarHTML() {
        let html = ''
        let itemActual = this.firts
        for (let i = 0; i < this.length; i++) {
            html += `<li class="list-group-item text-muted">${itemActual.nombre}</li>`
            itemActual = itemActual.next
        }
        return html
    }

    dibujarOpcines() {
        let html = ''
        let itemActual = this.firts
        for (let i = 0; i < this.length; i++) {
            html += `<option value="${itemActual.nombre}">${itemActual.nombre}</option>`
            itemActual = itemActual.next
        }
        return html
    }

    limpiarCola() {
        this.length = 0
        this.firts = 0
        this.last = 0
        return 'Listo'
    }

}

//variables
let colaDeEspera = new Queue()
let formulario = document.querySelector('#formAdd')
let listaEsperaVisual = document.querySelector('#queueList')
let nombre = document.querySelector('#name')
let cancion = document.querySelector('#song')
let cantante = document.querySelector('#artist')
let numeroEnEspera = document.querySelector('#countWaiting')
let siguiente = document.querySelector('#nextUp')
let LlamarSiguiente = document.querySelector('#btnNext')
let cancionAnctual = document.querySelector('#currentSong')
let cantanteActual = document.querySelector('#currentCard')
let historial = document.querySelector('#historyList')
let listaHistorial = new Queue()
let enEscenario = []
let formCancelar = document.querySelector('#formCancelar')
let opciones = document.querySelector('.opciones')
let select = document.querySelector('select')
let btnLimpiar = document.querySelector('#btnClearQueue')
//eventos


//voces
let voces = [];
const obtenerVoces = () => {
    voces = speechSynthesis.getVoices()
}


const hablar = (mensaje) => {
    let textoEscrito = new SpeechSynthesisUtterance(mensaje);
    textoEscrito.voice = voces[5]
    speechSynthesis.speak(textoEscrito)

    //propiedades para saber si empezo a reprodcuir audio o si ya terminó
    textoEscrito.onstart = () => {
        LlamarSiguiente.disabled = true
    };
    textoEscrito.onend = () => {
        LlamarSiguiente.disabled = false
    }
}
speechSynthesis.onvoiceschanged = obtenerVoces
//
formulario.addEventListener('submit', (event) => {
    event.preventDefault()
    if (nombre.value.trim() != '' && cantante.value.trim() != '' && cancion.value.trim() != '') {
        colaDeEspera.enqueue(nombre.value, cantante.value, cancion.value)
        dibujarListaEspera()
        formulario.reset()
    }
})

LlamarSiguiente.addEventListener('click', (event) => {
    if (colaDeEspera.firts == null) {
        cantanteActual.textContent = 'Nadie en el escenario'
        hablar('No hay nadie en la cola; lista de karaoke vacia')
        cancionAnctual.textContent = '---'
        return
    }
    enEscenario = [colaDeEspera.firts.nombre, colaDeEspera.firts.cantante, colaDeEspera.firts.cancion]
    listaHistorial.enqueue(enEscenario[0], enEscenario[1], enEscenario[2])
    listaHistorial.dibujarHTML()
    colaDeEspera.dequeue()
    dibujarListaEspera()
    dibujarHistorial()
    hablar(`Ahora sigue ${enEscenario[0]} con la canción ${enEscenario[2]} de ${enEscenario[1]}`)
    cancionAnctual.textContent = enEscenario[1]
    cantanteActual.textContent = enEscenario[0]

}
)

const dibujarListaEspera = () => {
    if (colaDeEspera.length <= 0) {
        listaEsperaVisual.innerHTML = '<li class="list-group-item text-muted">La cola está vacía</li>'
        siguiente.textContent = '---'
        numeroEnEspera.textContent = 0
        opciones.innerHTML = colaDeEspera.dibujarOpcines()
    } else {
        listaEsperaVisual.innerHTML = colaDeEspera.dibujarHTML()
        opciones.innerHTML = colaDeEspera.dibujarOpcines()
        siguiente.textContent = colaDeEspera.firts.nombre
        numeroEnEspera.textContent = colaDeEspera.length
    }
}

const dibujarHistorial = () => {
    if (listaHistorial.length < 1) {
        historial.innerHTML = '<li class="list-group-item text-muted">Aún no hay presentaciones</li>';
    } else {
        historial.innerHTML = listaHistorial.dibujarHTML()
    }
}

formCancelar.addEventListener('submit', (event) => {
    event.preventDefault()
    if (select.value != 'nada') {
        colaDeEspera.delete(select.value.toLowerCase())
    }
    dibujarListaEspera()
    formCancelar.reset()
})

btnLimpiar.addEventListener('click', (event) => {
    colaDeEspera.limpiarCola()
    dibujarListaEspera()
})