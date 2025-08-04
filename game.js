// --- Lógica del juego de Doctor Osito ---
import { preguntas } from "./data.js";

let preguntasAleatorias = [];
let preguntaActual = 0;

function mezclarPreguntas() {
  const mezcladas = [...preguntas];
  for (let i = mezcladas.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [mezcladas[i], mezcladas[j]] = [mezcladas[j], mezcladas[i]];
  }
  return mezcladas;
}

function cargarPregunta() {
  const contenedor = document.getElementById("contenedor-pregunta");
  if (!contenedor || preguntaActual >= preguntasAleatorias.length) return;

  const pregunta = preguntasAleatorias[preguntaActual];
  contenedor.innerHTML = `
    <div id="tipoPregunta">${pregunta.tipo}</div>
    <div id="preguntaTexto">${pregunta.texto}</div>
    <div id="opciones"></div>
    <div id="retroalimentacion"></div>
  `;

  const opcionesContainer = document.getElementById("opciones");
  const opcionesMezcladas = [...pregunta.opciones].sort(() => Math.random() - 0.5);

  opcionesMezcladas.forEach(opcion => {
    const boton = document.createElement("button");
    boton.classList.add("btn-opcion");
    boton.textContent = opcion;
    boton.addEventListener("click", () => verificarRespuesta(opcion));
    opcionesContainer.appendChild(boton);
  });
}

function verificarRespuesta(opcionSeleccionada) {
  const respuestaCorrecta = preguntasAleatorias[preguntaActual].respuesta;
  const retro = document.getElementById("retroalimentacion");

  if (opcionSeleccionada === respuestaCorrecta) {
    retro.textContent = "¡Correcto! 🎉";
    retro.style.color = "green";
    mostrarEstrellas();

    preguntaActual++;
    if (preguntaActual < preguntasAleatorias.length) {
      setTimeout(cargarPregunta, 1500);
    } else {
      setTimeout(mostrarFinal, 1500);
    }
  } else {
    retro.textContent = "¡Intenta de nuevo! 💡";
    retro.style.color = "red";
  }
}

function mostrarEstrellas() {
  const contenedor = document.getElementById("efecto-estrellas");
  for (let i = 0; i < 10; i++) {
    const estrella = document.createElement("div");
    estrella.className = "estrella";
    estrella.style.left = Math.random() * 100 + "vw";
    estrella.style.top = Math.random() * 100 + "vh";
    contenedor.appendChild(estrella);
    setTimeout(() => contenedor.removeChild(estrella), 1000);
  }
}

function mostrarFinal() {
  const contenedor = document.getElementById("contenedor-pregunta");
  contenedor.innerHTML = `
    <h2>🏅 ¡Misión completada! Doctor Osito está orgulloso de ti.</h2>
    <div class="botones-misiones">
      <a href="derechos.html" class="btn btn-final">📜 Ver derechos y deberes</a>
    </div>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  const contenedor = document.getElementById("contenedor-pregunta");
  if (contenedor) {
    preguntasAleatorias = mezclarPreguntas();
    cargarPregunta();
  }
});
