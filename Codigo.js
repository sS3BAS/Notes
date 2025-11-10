
const btnAgregar = document.getElementById('btnAgregar');
const contenedorNotas = document.querySelector('.contenedor-de-notas'); 


function eliminarNota(notaElement) {
    const confirmar = confirm("¿Estás seguro de que quieres eliminar esta nota?");
    if (confirmar) {
        notaElement.remove();
        console.log("Nota eliminada.");
    }
}

function crearNuevaNota() {
    const notaDiv = document.createElement('div');
    notaDiv.classList.add('nota-cuadro'); 
    
    const btnEliminar = document.createElement('button');
    btnEliminar.classList.add('btn-eliminar');
    btnEliminar.textContent = 'X';
    

    btnEliminar.addEventListener('click', () => {
        eliminarNota(notaDiv); 
    });

    const textarea = document.createElement('textarea');
    textarea.placeholder = 'Escribe tu nota aquí...';
    textarea.classList.add('nota-texto'); 

    const fechaCreacion = new Date();
    const fechaFormateada = fechaCreacion.toLocaleDateString() + ' ' + 
                            fechaCreacion.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const pieFecha = document.createElement('p');
    pieFecha.classList.add('nota-fecha');
    pieFecha.textContent = fechaFormateada;


    notaDiv.appendChild(btnEliminar); 
    notaDiv.appendChild(textarea);
    notaDiv.appendChild(pieFecha);

    contenedorNotas.appendChild(notaDiv); 
}


btnAgregar.addEventListener('click', crearNuevaNota);