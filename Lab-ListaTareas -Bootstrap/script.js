// Array para almacenar las tareas
let tasks = [];
let taskIdCounter = 1;

// Funciones para manejar localStorage
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    localStorage.setItem('taskIdCounter', taskIdCounter.toString());
}

function loadTasks() {
    const savedTasks = localStorage.getItem('tasks');
    const savedCounter = localStorage.getItem('taskIdCounter');
    
    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
    }
    
    if (savedCounter) {
        taskIdCounter = parseInt(savedCounter);
    }
}

// Función para mostrar alertas de Bootstrap
function showAlert(message, type = 'success') {
    const alertContainer = document.getElementById('alertContainer');
    const alertId = 'alert-' + Date.now();
    
    const alertHTML = `
        <div id="${alertId}" class="alert alert-${type} alert-dismissible fade show" role="alert">
            <i class="bi bi-check-circle-fill"></i> ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;
    
    alertContainer.innerHTML = alertHTML;
    
    // Auto-eliminar la alerta después de 3 segundos
    setTimeout(() => {
        const alert = document.getElementById(alertId);
        if (alert) {
            alert.remove();
        }
    }, 3000);
}

// Función para agregar una nueva tarea
function addTask() {
    const taskInput = document.getElementById('taskInput');
    const taskForm = document.getElementById('taskForm');
    const taskText = taskInput.value.trim();
    
    // Validar que no esté vacío
    if (taskText === '') {
        taskInput.classList.add('is-invalid');
        return false;
    }
    
    // Remover clase de validación si está válido
    taskInput.classList.remove('is-invalid');
    taskInput.classList.add('is-valid');
    
    // Crear nueva tarea
    const newTask = {
        id: taskIdCounter++,
        text: taskText,
        createdAt: new Date().toLocaleString()
    };
    
    // Agregar tarea al array
    tasks.push(newTask);
    
    // Guardar en localStorage
    saveTasks();
    
    // Mostrar alerta de éxito
    showAlert('¡Tarea agregada exitosamente!', 'success');
    
    // Limpiar el formulario
    taskInput.value = '';
    taskInput.classList.remove('is-valid');
    
    // Actualizar la lista en pantalla
    displayTasks();
    
    return false; // Prevenir envío del formulario
}

// Función para eliminar una tarea
function deleteTask(taskId) {
    // Confirmar eliminación
    if (confirm('¿Estás seguro de que quieres eliminar esta tarea?')) {
        // Filtrar el array para remover la tarea con el ID especificado
        tasks = tasks.filter(task => task.id !== taskId);
        
        // Guardar cambios en localStorage
        saveTasks();
        
        // Mostrar alerta de eliminación
        showAlert('Tarea eliminada correctamente', 'warning');
        
        // Actualizar la lista en pantalla
        displayTasks();
    }
}

// Función para mostrar todas las tareas
function displayTasks() {
    const taskList = document.getElementById('taskList');
    
    // Limpiar la lista actual
    taskList.innerHTML = '';
    
    // Si no hay tareas, mostrar mensaje
    if (tasks.length === 0) {
        taskList.innerHTML = `
            <div class="list-group-item text-center text-muted py-4">
                <i class="bi bi-clipboard-x fs-1"></i>
                <p class="mt-2 mb-0">No hay tareas pendientes</p>
                <small>¡Agrega tu primera tarea arriba!</small>
            </div>
        `;
        return;
    }
    
    // Crear elemento para cada tarea
    tasks.forEach((task, index) => {
        const listItem = document.createElement('div');
        listItem.className = 'list-group-item d-flex justify-content-between align-items-start';
        
        listItem.innerHTML = `
            <div class="ms-2 me-auto">
                <div class="fw-bold">
                    <i class="bi bi-check2-square text-primary"></i> 
                    Tarea ${index + 1}
                </div>
                <p class="mb-1">${task.text}</p>
                <small class="text-muted">
                    <i class="bi bi-calendar3"></i> ${task.createdAt}
                </small>
            </div>
            <button class="btn btn-outline-danger btn-sm" onclick="deleteTask(${task.id})" title="Eliminar tarea">
                <i class="bi bi-trash"></i>
            </button>
        `;
        
        taskList.appendChild(listItem);
    });
}

// Función para manejar el scroll suave a las secciones
function smoothScroll() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Inicialización cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    const taskInput = document.getElementById('taskInput');
    const taskForm = document.getElementById('taskForm');
    
    // Cargar tareas guardadas
    loadTasks();
    
    // Manejar envío del formulario
    taskForm.addEventListener('submit', function(e) {
        e.preventDefault();
        addTask();
    });
    
    // Permitir agregar tarea presionando Enter
    taskInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            event.preventDefault();
            addTask();
        }
    });
    
    // Limpiar validación al escribir
    taskInput.addEventListener('input', function() {
        if (this.value.trim() !== '') {
            this.classList.remove('is-invalid');
        }
    });
    
    // Inicializar scroll suave
    smoothScroll();
    
    // Mostrar tareas (cargadas desde localStorage)
    displayTasks();
    
    // Mensaje de bienvenida
    setTimeout(() => {
        const taskCount = tasks.length;
        const message = taskCount > 0 
            ? `¡Bienvenido de vuelta! Tienes ${taskCount} tarea${taskCount === 1 ? '' : 's'} guardada${taskCount === 1 ? '' : 's'}.`
            : '¡Bienvenido a tu lista de tareas!';
        showAlert(message, 'info');
    }, 500);
});