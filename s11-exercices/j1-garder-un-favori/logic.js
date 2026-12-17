// Palier 1 — Garder un favori : the logic (solution). Same comments as the code given on the page.

export function addFavorite(favorites, id) {
  // Déjà dans les favoris : une copie, sans rien ajouter
  if (favorites.includes(id)) {
    // Spread : un nouveau tableau, le même contenu
    return [...favorites];
  }
  // Spread : un nouveau tableau, avec id à la fin
  return [...favorites, id];
}

export function readFavorites(text) {
  // Rien d'enregistré : getItem a renvoyé null
  if (text === null) {
    // Un tableau vide : aucun favori
    return [];
  }
  // JSON.parse : le texte redevient un tableau
  return JSON.parse(text);
}