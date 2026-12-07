// Essai de la logique, sans navigateur : node essai.js (depuis pas-a-pas-promesse)
import { cityMuseumNames } from './logic.js';

// then : quand la promesse est tenue, on affiche sa valeur dans le terminal
cityMuseumNames('M0207').then((names) => console.log(names));


// ajouter une ligne qui affiche les noms des musees de la ville du musee 'M0211'
// avec cityMuseumNames, then et son commentaire : node essai.js affiche les trois musees de Rennes
cityMuseumNames('M0211').then((names) => console.log(names));