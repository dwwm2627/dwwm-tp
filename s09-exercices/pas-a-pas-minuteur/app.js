// Pas à pas — Chargement..., puis la liste : l'affichage (lundi après-midi).
// Les deux lignes import sont déjà écrites : elles apportent les données et la fonction
// de logic.js (les modules sont expliqués en semaine 10). Ouvrez la page avec Live Preview.
import { MUSEUMS } from '../data/musees-bretagne.js';
import { museumLabel } from './logic.js';

console.log('Données chargées :', MUSEUMS.length, 'musées', museumLabel);

// ETAPE 1 - LE MESSAGE D'ATTENTE
// le bouton de la page
const button = document.querySelector('#action');
// le paragraphe du message
const message = document.querySelector("#message");
// au clic : le visiteur sait que sa demande est partie
button.addEventListener('click', ()=>{
    // Tout de suite : le message d'attente...
    message.textContent = "Chargement...";
// ETAPE 2 : DEUX SECONDES PLUS TARD
// setTimeout : cette focntionn s'executera dans deux secondes
setTimeout(()=>{
    // 2 secondes plus tard : le resume remplace l'attente
    message.textContent = `${MUSEUMS.length} musees`;
}, 2000);
})
