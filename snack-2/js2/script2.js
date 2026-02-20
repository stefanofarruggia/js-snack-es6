/*
Creare un array di oggetti di squadre di calcio.
Ogni squadra avrà diverse proprietà: nome, punti fatti, falli subiti.
Nome sarà l’unica proprietà da compilare, le altre saranno tutte settate a 0.
Generare numeri random al posto degli 0 nelle proprietà “punti” fatti e “falli subiti”.
Infine, creiamo un nuovo array i cui elementi contengono solo nomi e falli subiti e stampiamo tutto in console.
*/
let squadre = [
    {
        nome: "Milan",
        "punti fatti": 0,
        "falli subiti": 0
    },
    {
        nome: "Juventus",
        "punti fatti": 0,
        "falli subiti": 0
    },
    {
        nome: "Inter",
        "punti fatti": 0,
        "falli subiti": 0
    },
    {
        nome: "Roma",
        "punti fatti": 0,
        "falli subiti": 0
    },
    {
        nome: "Napoli",
        "punti fatti": 0,
        "falli subiti": 0
    }
];
let nopoints = [];//inizializzo un array vuoto che useremo dopo per mettere dentro le squadre e i falli

for (let i = 0; i < squadre.length; i++) {//scorro l'array
    squadre[i]["punti fatti"] = Math.floor(Math.random() * 31);//assegno ai punti un valore random fra 0 e 30
    squadre[i]["falli subiti"] = Math.floor(Math.random() * 11);//assegno ai falli un valore random fra 0 e 10
    console.log(squadre[i])//stampo tutte le squadre per vedere se tutto funziona
    nopoints.push(//pushiamo nell'array solo le squadre e i falli
        {
            nome:squadre[i].nome,//nel nuovo array la chiave nome sarà la stessa del precente array
            "falli subiti": squadre[i]["falli subiti"]// "   "   "   " "falli subiti"   "    "    " 
        },
    )
}
console.log(nopoints)//stamppo il nuovo array e confronto i falli ai nomi per verificare che sia tutto corretto

