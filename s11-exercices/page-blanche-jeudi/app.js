// Page blanche du jeudi : une liste a partir d'un tableau.
// La consigne est dans CONSIGNE.md. Ecrivez votre code sous le tableau.

const names = [
  'musée des beaux-arts',
  'musée de la Marine',
  'écomusée des monts d\'Arrée',
  'musée de Pont-Aven',
  'musée départemental breton',
];

//Dans le paragraphe `#resume`, écrivez `5 musées`, avec la longueur du tableau (`names.length`).
document.querySelector(`#resume`).textContent = `${names.length} musées`;

//Pour chaque nom du tableau : créez un élément `li`, mettez-y le nom (sans `innerHTML`), puis ajoutez-le à la liste `#liste`.

const liste = document.querySelector(`#liste`);
for(const name of names){
  const item = document.createElement('li');
  item.textContent = name;
  liste.append(item);
}