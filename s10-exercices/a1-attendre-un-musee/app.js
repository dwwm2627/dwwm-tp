// Palier 1 — L'affichage (mardi matin). La ligne import est déjà écrite.
// Quand les tests sont au vert, remplacez la fonction show par celle de la page du cours,
// avec ses commentaires.
// Vérifiez dans le navigateur (Live Preview) : un clic sur « Charger » affiche « Chargement... »,
// puis « Le musée M0194 est à Dinan ».
import { museumCity } from './logic.js';

const button = document.querySelector('#charger');
const message = document.querySelector('#message');

async function show() {
  message.textContent = 'Chargement...';

  const city = await museumCity(`M0194`);
  message.textContent = `Le musee M0194 est a ${city}`
}

button.addEventListener('click', show);
