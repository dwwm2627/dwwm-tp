// 1. `logic.js` : exportez deux fonctions.

//    - `lastVisit(museum)` renvoie l'objet `{ id, name }` : `id` est le champ `Identifiant` du musée, `name` son champ `Nom_officiel`.
export function lastVisit(museum){
    return { id: museum.Identifiant, name: museum.Nom_officiel };
}

//    - `readLast(text)` reçoit ce que renvoie `localStorage.getItem` : pour `null`, elle renvoie `null` ; sinon,l'objet obtenu avec `JSON.parse(text)`.
export function readLast(text){
    if(text === null){
        return null;
    }
    return JSON.parse(text);
}