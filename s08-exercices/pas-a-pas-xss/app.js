// Pas à pas du vendredi matin : la faille XSS.
// Déjà écrit : le formulaire, et la lecture du texte tapé.
const names = ['musée de la pêche', 'musée bigouden', 'port musée', 'musée de Bretagne'];
const form = document.querySelector('#recherche');
const field = document.querySelector('#requete');
const message = document.querySelector('#message');
const list = document.querySelector('#liste');
console.log(names, form, field, message, list);

// // ETAPE 1- LA VERSION DANGEREUSE
// // Ce qu'il ne faut pas faire
// // Au moment de l'envoi : afficher la saisie (version dangereuse)
// form.addEventListener(`submit`, (event)=>{
//     // la page ne se recharge pad
//     event.preventDefault();
//     // innerHTML : le text est lu comme du HTML, danger
//     message.innerHTML = `Resultats pour : ${field.value}`;
// });

// ETAPE 2 - REPARER - SUPPRIMER
// Le meme affichage, sans danger, a la place du precedent
form.addEventListener(`submit`, (event)=>{
    // la page ne se recharge pad
    event.preventDefault();
    // textContent : le texte reste du texte, jamais du HTML
    message.textContent = `Resultats pour : ${field.value}`;
});

// ETAPE 3 - LES RESULTATS SANS DANGER
//les resultats : des elements crees un par un
form.addEventListener(`submit`, (event)=>{
    // la page ne se recharge pad
    event.preventDefault();
    //on vide la liste avant de la remplir
    list.textContent=``;
    //les noms qui contiennent le texte tape
    const found = names.filter((name)=>name.includes(field.value));
    // un <li> par nom, rempli avec textContent
    for(const name of found){
        // createElement + texteContent : aucun HTML interprete
        const item = document.createElement('li');
        // le nom, comme du texte
        item.textContent = name;
        // ajouter a la liste
        list.append(item);
    } 
});
