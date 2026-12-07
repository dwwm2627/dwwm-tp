// Pas à pas du lundi matin : l'affichage.
// Étape 1 : la liste ; étape 3 : l'événement input ; étape 4 : le résumé.
import { MUSEUMS } from './musees.js';

// ETAPE 3 : ecouter le champ
// la fonction de la logique, ecrite a l etape 2
import { filterByCity } from './logic.js';



// ETAPE 1 - afficher tous les musees
// la liste de la page
const list = document.querySelector(`#liste`);
// ETAPE 3
const search = document.querySelector(`#recherche`);
// ETAPE 4
const summary = document.querySelector(`#resume`);


//showList : afficher un li par musee
function showList(museums){
    // on vide la liste avant de la remplir
    list.textContent =``;
    // Pour chaque musee du tableau
    for(const museum of museums){
        // createElement : un nouvelle element li
        const item = document.createElement(`li`);
        // son texte : le nom, puis la ville
        item.textContent = `${museum.name} - ${museum.city}`;
        // append : on l'ajoute dans la liste
        list.append(item);
    }
    // ETAPE 4 : resume
    if(museums.length === 0){
        summary.textContent = `Aucun musee`;
    }else{
        summary.textContent = `Musees trouves : ${museums.length}`;
    }
}

// au chargement : tous les musees
showList(MUSEUMS);

// ETAPE 3
//input : a chaque caractere tape dans le champ
search.addEventListener(`input`, ()=>{
    // on garde les musees de la ville tape
    const found = filterByCity(MUSEUMS, search.value);
    // on affiche seulement ceux-la
    showList(found);
});
