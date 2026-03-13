// Selección de elementos
const btnAgregar = document.getElementById('btnAgregar');
const inputTarea = document.getElementById('nuevaTarea');
const lista = document.getElementById('listaTareas');
const titulo = document.getElementById('titulo');

// --- ACTIVIDAD 3: Modificar atributos y estilos ---
const colores = ['#1F3864', '#2E5FA3', '#E8A020', '#27AE60'];
let colorIdx = 0;

// Cambiar color del título con doble clic
titulo.addEventListener('dblclick', () => {
    colorIdx = (colorIdx + 1) % colores.length;
    titulo.style.color = colores[colorIdx];
});

// Contador dinámico de tareas
function actualizarContador() {
    const total = lista.querySelectorAll('li').length;
    titulo.setAttribute('data-count', total);
    titulo.textContent = `Mi Lista de Tareas (${total})`;
}

// Observar cambios en la lista con MutationObserver
const observer = new MutationObserver(actualizarContador);
observer.observe(lista, { childList: true });


// --- ACTIVIDAD 2: Manipulación del DOM ---
function agregarTarea() {
    const texto = inputTarea.value.trim();
    if (!texto) return; // Si el input está vacío, no hace nada

    // Crear elementos
    const li = document.createElement('li');
    const span = document.createElement('span');
    const btnDel = document.createElement('button');

    // Asignar contenido y clases
    span.textContent = texto;
    btnDel.textContent = '✕';
    btnDel.className = 'btn-eliminar';

    // Evento para eliminar el nodo del DOM
    btnDel.addEventListener('click', () => li.remove());

    // Evento para marcar/desmarcar como completada
    span.addEventListener('click', () => {
        li.classList.toggle('completada');
    });

    // Ensamblar los nodos hijos dentro del 'li' y agregarlo a la lista
    li.appendChild(span);
    li.appendChild(btnDel);
    lista.appendChild(li);

    // Limpiar el campo y devolver el foco
    inputTarea.value = '';
    inputTarea.focus();
}

// Escuchar el botón de agregar
btnAgregar.addEventListener('click', agregarTarea);

// Escuchar la tecla Enter en el input
inputTarea.addEventListener('keyup', e => {
    if (e.key === 'Enter') agregarTarea();
});