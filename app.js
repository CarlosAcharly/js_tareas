'use strict';

// Selectores
const form = document.getElementById('formTarea');
const inputTitulo = document.getElementById('inputTitulo');
const selectTag = document.getElementById('selectTag');
const lista = document.getElementById('listaTareas');

const inputBuscar = document.getElementById('inputBuscar');
const btnLimpiarBuscar = document.getElementById('btnLimpiarBuscar');

const filtros = document.querySelectorAll('.chip');
const statTotal = document.getElementById('statTotal');
const statVisibles = document.getElementById('statVisibles');
const statFavs = document.getElementById('statFavs');
const emptyState = document.getElementById('emptyState');

// Estado
let filtroActivo = 'all';
let contadorId = 100;

// Crear tarea
function crearTarea(titulo, tag) {
  const li = document.createElement('li');
  li.className = 'card';
  li.dataset.id = 't' + contadorId++;
  li.dataset.tag = tag;
  li.dataset.fav = '0';

  li.innerHTML = `
    <div class="card__head">
      <span class="badge">${tag}</span>
      <div class="actions">
        <button class="icon" type="button" data-action="fav">☆</button>
        <button class="icon" type="button" data-action="done">✓</button>
        <button class="icon danger" type="button" data-action="del">🗑</button>
      </div>
    </div>
    <p class="card__title">${titulo}</p>
  `;

  return li;
}

// Agregar tarea
form.addEventListener('submit', e => {
  e.preventDefault();

  const titulo = inputTitulo.value.trim();
  if (!titulo) return;

  const tag = selectTag.value;
  const nueva = crearTarea(titulo, tag);
  lista.appendChild(nueva);

  inputTitulo.value = '';
  aplicarFiltros();
});

// Delegación de eventos
lista.addEventListener('click', e => {
  const btn = e.target.closest('button');
  if (!btn) return;

  const action = btn.dataset.action;
  const card = btn.closest('.card');

  if (action === 'del') {
    card.remove();
  }

  if (action === 'done') {
    card.classList.toggle('is-done');
  }

  if (action === 'fav') {
    const esFav = card.dataset.fav === '1';
    card.dataset.fav = esFav ? '0' : '1';
    btn.textContent = esFav ? '☆' : '★';
  }

  aplicarFiltros();
});

// Filtros
filtros.forEach(btn => {
  btn.addEventListener('click', () => {
    filtros.forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');

    filtroActivo = btn.dataset.filter;
    aplicarFiltros();
  });
});

// Búsqueda en tiempo real
inputBuscar.addEventListener('input', aplicarFiltros);

btnLimpiarBuscar.addEventListener('click', () => {
  inputBuscar.value = '';
  aplicarFiltros();
});

// Aplicar filtros + búsqueda
function aplicarFiltros() {
  const texto = inputBuscar.value.toLowerCase();
  const tarjetas = document.querySelectorAll('.card');

  let visibles = 0;
  let favoritas = 0;

  tarjetas.forEach(card => {
    const titulo = card.querySelector('.card__title').textContent.toLowerCase();
    const tag = card.dataset.tag;
    const esFav = card.dataset.fav === '1';

    if (esFav) favoritas++;

    let coincideFiltro = false;

    if (filtroActivo === 'all') coincideFiltro = true;
    else if (filtroActivo === 'fav') coincideFiltro = esFav;
    else coincideFiltro = tag === filtroActivo;

    const coincideBusqueda = titulo.includes(texto);

    const mostrar = coincideFiltro && coincideBusqueda;

    card.classList.toggle('is-hidden', !mostrar);

    if (mostrar) visibles++;
  });

  // Estadísticas
  statTotal.textContent = tarjetas.length;
  statVisibles.textContent = visibles;
  statFavs.textContent = favoritas;

  // Estado vacío
  emptyState.classList.toggle('is-hidden', visibles > 0);
}

// Inicializar estadísticas
aplicarFiltros();