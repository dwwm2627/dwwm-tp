export function museumsOfCity(museums, city){

    return museums.filter((museum)=>museum.city===city);
}

export function firstMuseumOfCity(museums, city){

    return museums.find((museum)=>museum.city===city);
}