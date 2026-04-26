const express = require('express'); 
const app = express(); 

app.set('view engine', 'ejs'); //Dice a Express di usare EJS per le pagine
app.use(express.urlencoded({ extended: true })); //Serve per leggere i dati inviati dai form HTML

//Array di oggetti che simula un database con due ricette iniziali
let ricette = [
    { id: 1, nome: "Carbonara", ingredienti: "Guanciale, Uova, Pecorino e Pepe" },
    { id: 2, nome: "Amatriciana", ingredienti: "Guanciale, Pomodoro e Pecorino" }
];

//Rotta per la Home: mostra la lista di tutte le ricette
app.get('/', (req, res) => {
    res.render('index', { lista: ricette }); //Apre index.ejs e gli passa l'array "ricette" chiamandolo "lista"
});

//Rotta per la ricetta: usa :id come parametro dinamico
app.get('/ricetta/:id', (req, res) => {
    const idScelto = req.params.id; //Recupera l'ID dall'indirizzo URL
    const trovata = ricette.find(r => r.id == idScelto); // Cerca nell'array la ricetta con quell'ID
    res.render('ricetta', { r: trovata }); // Apre ricettta.ejs e gli passa la ricetta trovata
});

//Rotta per mostrare la pagina con il form di inserimento
app.get('/nuova', (req, res) => {
    res.render('aggiungi_ricetta'); // Apre il file aggiungi_ricetta.ejs
});

//Rotta POST per ricevere i dati dal form e salvarli
app.post('/salva', (req, res) => {
    const nuovaRicetta = {
        id: ricette.length + 1, //Crea un nuovo ID in base a quante ricette ci sono già
        nome: req.body.nome, //Prende il nome scritto nel form
        ingredienti: req.body.ingredienti //Prende gli ingredienti scritti nel form
    };
    ricette.push(nuovaRicetta); //Aggiunge la nuova ricetta all'array
    res.redirect('/'); //Torna alla home per vedere la lista aggiornata
});

//Avvia il server sulla porta 3000
app.listen(3000, () => console.log("Server attivo su porta 3000"));