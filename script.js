// Obtener elementos del HTML en constantes (no cambian)
const inputImagen = document.getElementById("inputImagen");
const lienzo = document.getElementById("lienzo");
const brillo = document.getElementById("brillo");
const contraste = document.getElementById("contraste");
const restablecer = document.getElementById("btnRestablecer");
const descargar = document.getElementById("btnDescargar");

// Conexión con Canvas - 2d pintar en canvas para leer y modificar pixeles
const contexto = lienzo.getContext("2d");

// Variable que guarda imagen original
let imagenOriginal;

// Usuario sube archivo y se recoge
inputImagen.addEventListener("change", () =>{
    const archivo = inputImagen.files[0];

    //Si no elige archivo, sale
    if(!archivo) return;


    // Imagen vacía
    const imagen = new Image();

    // Cuando se cargue la imagen:
    imagen.onload = () =>{
        //Canvas toma el tamaño de la imagen
        lienzo.width = imagen.width;
        lienzo.height = imagen.height;

        // Dibuja la imagen
        contexto.drawImage(imagen, 0, 0);

        // Leer los píxeles originales y guardarlos
        imagenOriginal = contexto.getImageData(0, 0, lienzo.width, lienzo.height);

        // Activar botones
        brillo.disabled = false;
        contraste.disabled = false;
        restablecer.disabled = false;
        descargar.disabled = false;

        // Volver valores a 0
        brillo.value = "0";
        contraste.value ="0";

        // Libera direccion temporal para evitar acumulación por imagenes
        URL.revokeObjectURL(imagen.src);

    };

    // URL temporal donde se guarda la imagen
    imagen.src = URL.createObjectURL(archivo); 
});

// Aplica brillo y contraste
function aplicarAjustes() {
    // Copia de la original para no estropearla
    const copia = new ImageData(
        new Uint8ClampedArray(imagenOriginal.data),
        imagenOriginal.width,
        imagenOriginal.height
    );

    const pixeles = copia.data;
    const valor = Number(brillo.value);
    const ajusteContraste = Number(contraste.value);
    const factor = (100 + ajusteContraste) / 100;

    // Recorrer los píxeles y modificar RGB
    for (let i = 0; i < pixeles.length; i += 4) {
        pixeles[i] = factor * (pixeles[i] - 128) + 128 + valor;         // rojo
        pixeles[i + 1] = factor * (pixeles[i + 1] - 128) + 128 + valor; // verde
        pixeles[i + 2] = factor * (pixeles[i + 2] - 128) + 128 + valor; // azul
    }

    // Pintar la copia modificada
    contexto.putImageData(copia, 0, 0);
}

// Las dos barras ejecutan la misma función
brillo.addEventListener("input", aplicarAjustes);
contraste.addEventListener("input", aplicarAjustes);

// Volver a la imagen original
restablecer.addEventListener("click", () => {
    brillo.value = "0";
    contraste.value = "0";
    contexto.putImageData(imagenOriginal, 0, 0);
});

// Descargar la imagen modificada
descargar.addEventListener("click", () => {
    const enlace = document.createElement("a");
    enlace.href = lienzo.toDataURL("image/png");
    enlace.download = "imagen-editada.png";
    enlace.click();
});