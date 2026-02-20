/*
Creare un array di oggetti:
Ogni oggetto descriverà una bici da corsa con le seguenti proprietà: nome e peso.
Stampare a schermo la bici con peso minore.
*/
let bicimania = [
    {
        nome: "fast1",
        peso: 120
    },
    {
        nome: "fast2",
        peso: 350
    },
    {
        nome: "fast3",
        peso: 500
    },
    {
        nome: "fast4",
        peso: 100
    }
];
let bicilight = bicimania[0];//inizializzo una variabile come base
for(let i = 1; i < bicimania.length; i++){//scorro l'array
    if(bicimania[i].peso < bicilight.peso){//controllo se il peso della bici selezionata sia minore di quella base
        bicileggera = bicimania[i]//se si, allora diventa la nuova bici base(in questo caso la più leggera)
    }
}
console.log(bicileggera)
