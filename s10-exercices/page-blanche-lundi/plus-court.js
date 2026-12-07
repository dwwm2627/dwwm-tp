// Cree une fonction
export function shortestWord(words){
    // si on n'a aucun mot a retourner
    if (words.length === 0){
        return undefined;
    }

    //on intialise la variable shortest avec le premier mot du tableau
    let shortest = words[0];
    //on parcours le tableau de mot, index par index
    for(const word of words){
        //si le mot de l'index est plus petit que shortest alors shortest prend ce mot
        if(word.length < shortest.length){
            shortest = word;
        }
    }
    //retourne le mot le plus court
    return shortest;
}