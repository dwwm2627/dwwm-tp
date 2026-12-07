export function firstLongWord(words, minLength){
    return words.find((word)=> word.length >= minLength);
}