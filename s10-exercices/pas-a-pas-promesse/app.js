// L'affichage : il lit et écrit dans la page. Il se vérifie dans le navigateur.
// Les lignes import et les trois sélections sont déjà écrites (les modules seront
// expliqués plus tard). Ouvrez la page avec Live Preview, jamais par un double-clic.
import { loadMuseumOrFail } from '../data/museum-db.js';
import { cityMuseumNames } from './logic.js';

const button = document.querySelector('#charger');
const status = document.querySelector('#etat');
const list = document.querySelector('#liste');


// ETAPE 1 - DEMAMDER ET REGARDER CE QU ON RECOIT
// AU CLIC SUR LE BOUTON CHARGER
button.addEventListener(`click`, ()=>{
    // le message d'attente, tout de suite
    status.textContent= `Chargement...`
    // la demande part : ce musee n existe pad, la promesse sera rompue
    const promise = loadMuseumOrFail(`M0207`);
    // dans la console : la promesse, encore en attente
    console.log(promise);
// ETAPE 2 - QUAND LE MUSEE ARRIVE
    // then : la fonctio donnee s'executera a l arrivee
    promise
    .then((museum)=>{
    // le musee est arrive : son nom remplace le message
        status.textContent = museum.Nom_officiel;
    })
    .catch((error)=>{
        // Le message de l'erreur, dans la page
        status.textContent = error.message;
    })


// ETAPE 4 - AFFICHER LA LISTE
    // On vide la liste avant de la remplir
    list.textContent=``;
    //la logique renvoie une promesse : les noms de la ville
    cityMuseumNames(`M0207`).then((names)=>{
        //for...of : un <li> par nom recu
        for(const name of names){
            // un mouveau <li>
            const item = document.createElement(`li`);
            // son texte
            item.textContent=name;
            // ajoute a la fin de la liste
            list.append(item);
        }
    }) 
});
