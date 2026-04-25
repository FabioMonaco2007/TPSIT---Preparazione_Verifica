const express = require('express');
const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

let ricette = [
    { id: 1, nome: "Carbonara", ingredienti: "Guanciale, uova, pecorino, pepe" },
    { id: 2, nome: "Amatriciana", ingredienti: "Guanciale, pomodoro, pecorino" }
];

app.get('/', (req, res) => {
    res.render('index', { lista: ricette });
});

app.get('/ricetta/:id', (req, res) => {
    const idScelto = req.params.id;
    const trovata = ricette.find(r => r.id == idScelto);
    res.render('dettaglio', { r: trovata });
});

app.get('/nuova', (req, res) => {
    res.render('aggiungi');
});

app.post('/salva', (req, res) => {
    const nuovaRicetta = {
        id: ricette.length + 1,
        nome: req.body.nome,
        ingredienti: req.body.ingredienti
    };
    ricette.push(nuovaRicetta);
    res.redirect('/');
});

app.listen(3000, () => console.log("Server attivo su porta 3000"));