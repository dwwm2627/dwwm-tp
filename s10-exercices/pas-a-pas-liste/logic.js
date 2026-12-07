// Pas à pas du lundi matin : la logique (testée).
// Étape 2 : écrivez ici la fonction filterByCity(museums, text).
// filterByCity : les musees dont la ville contient le text
export function filterByCity(museums, text){
    // le texte, sans espaces autour, en minuscules
    const wanted = text.trim().toLowerCase();
    //filter : un nouveau tableau, avec les musees gardes
    return museums.filter((museum) => museum.city.toLowerCase().includes(wanted));
}