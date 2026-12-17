// Palier 1 — Garder un favori : the display (solution).
import { MUSEUMS } from '../data/musees-bretagne.js';
import { addFavorite, readFavorites } from './logic.js';

// One key per page: every page opened with Live Preview shares the same localStorage.
const KEY = 'j1-favoris';

const summary = document.querySelector('#resume');
const list = document.querySelector('#liste');
const clearButton = document.querySelector('#vider');
const museums = MUSEUMS.filter((museum) => museum.Departement === 'Ille-et-Vilaine');

// Au chargement : les favoris enregistrés sous KEY
let favorites = readFavorites(localStorage.getItem(KEY));

// A click on a museum calls this function.
function choose(id) {
  // Un nouveau tableau, avec ce musée en plus
  favorites = addFavorite(favorites, id);
  // Le tableau, écrit en JSON, rangé sous KEY
  localStorage.setItem(KEY, JSON.stringify(favorites));
  showPage();
}

// Already written: the summary, then one button per museum; a favourite gets a star.
function showPage() {
  summary.textContent = `${favorites.length} favori(s)`;
  list.textContent = '';
  for (const museum of museums) {
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    const star = favorites.includes(museum.Identifiant) ? '* ' : '';
    button.textContent = `${star}${museum.Nom_officiel} - ${museum.Ville}`;
    button.addEventListener('click', () => choose(museum.Identifiant));
    item.append(button);
    list.append(item);
  }
}

// Already written: the button "Tout retirer".
clearButton.addEventListener('click', () => {
  localStorage.removeItem(KEY);
  favorites = [];
  showPage();
});

showPage();