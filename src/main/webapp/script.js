function mensaje() {
    alert("Eres gay");
}

function colorchange() {

    this.style.color = 'red'; 
}
function revert() {

    this.style.color = 'teal'; 
}

function makkapakka(){
	// 1. Obtener la referencia a la imagen (por su ID)
	    var imagen = document.getElementById('dios');

	    // 2. Comprobar el estado de visibilidad actual (por la propiedad 'display')
	    if (imagen.style.display === 'none'|| imagen.style.display === '') {
	        // Si está oculta, la mostramos
	        imagen.style.display = 'block'; // Usar 'block' o 'inline-block' para mostrar
	    } else {
	        // Si está visible, la ocultamos
	        imagen.style.display = 'none';
	    }
}


window.onload = function() {
    

    var elementoCero = document.getElementById("0");
        elementoCero.onclick = mensaje;
    
   
    var headers = document.getElementsByClassName("t"); 

    for (var i = 0; i < headers.length; i++) {

        headers[i].onmouseover = colorchange;
        headers[i].onmouseleave = revert;
    }
    
};