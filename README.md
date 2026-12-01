# Editor de imágenes

Página web que permite subir una imagen, ajustar su brillo y contraste a nivel de píxel y descargar el resultado. Es una prueba técnica para Fractal Manifold.

## Funcionalidades

- Subir una imagen desde el ordenador.
- Ajustar el brillo y el contraste.
- Restablecer la imagen original.
- Descargar la imagen modificada en PNG.

## Tecnologías

HTML, CSS y JavaScript (Canvas API). Sin backend ni librerías.

## Cómo usarlo

1. Abre `index.html` en el navegador.
2. Elige una imagen.
3. Mueve los controles de brillo y contraste.
4. Pulsa **Descargar**.

## Decisiones

- Uso `canvas` porque permite leer y modificar los píxeles de la imagen.
- Los ajustes parten siempre de la imagen original, para que no se acumulen.
- Brillo y contraste comparten una función, para aplicarlos a la vez.
- Los controles y botones están desactivados hasta que se carga una imagen.

## Cómo funcionan los ajustes

Cada píxel tiene cuatro valores: rojo, verde, azul y transparencia. Se modifican los tres colores:

- **Brillo:** suma o resta un valor.
- **Contraste:** multiplica la distancia de cada color respecto al gris medio (128).