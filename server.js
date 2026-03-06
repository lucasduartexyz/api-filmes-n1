const express = require("express"); // importando o express

const app = express(); // criando  o servidor
app.use(express.json()); // para o servidor entender o corpo da requisição

//Criando uma rota principal (/)

//Estrutura: servidor.verbo("caminho", (req, res) => {função})

//req entra no servidor
//res sai do servidor

app.get("/", (req, res) => {
  res.send("API de Filmes");
});

//Criação da porta, definir onde o servidor vai rodar

const PORT = 3000;

//Servidor(app), escute (listen) a nossa porta(PORT). E faça tal coisa: Mostre no localhost a nossa porta 3000
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta: http:localhost:${PORT}`);
});

// Criando um mini banco de dados, array de objetos [{},{},{}] - formato JSON
const filmes = [
  {
    id: 1,
    titulo: "Interestelar",
    genero: "Ficção",
  },
  {
    id: 2,
    titulo: "velozes e furiosos 5",
    genero: "ação",
  },
  {
    id: 3,
    titulo: "As branquelas",
    genero: "Comédia",
  },
  {
    id: 4,
    titulo: "O Poderoso Chefão ",
    genero: "Drama",
  },
  {
    id: 5,
    titulo: "missão impossive ",
    genero: "Ação",
  },
  { id: 6, titulo: "Até que a sorte nos separe", genero: "Comédia" },
  {
    id: 7,
    titulo: "Oblivion",
    genero: "Ficção",
  },
];

//Criando uma rota para mostrar os filmes
app.get("/filmes", (req, res) => {
  res.json(filmes);
});

/// --- Parametros de rotas

app.get("/filmes/:id", (req, res) => {
  const idQueFoiPegoNaURL = Number(req.params.id);
  const filmeEncontrado = filmes.find(
    (filmes) => filmes.id === idQueFoiPegoNaURL,
  );
  res.json(filmeEncontrado);
});

app.post("/filmes", (req, res) => {
  const novoFilme = {
    id: filmes.length + 1,
    titulo: req.body.titulo,
    genero: req.body.genero,
  };
  filmes.push(novoFilme);
  //res.send(novoFilme);
  res.send(`Filmes ${novoFilme.titulo} foi cadastrado com sucesso!`);
});

const series = [
  {
    id: 1,
    titulo: "Stranger Things",
    genero: "Ficção Científica",
  },
  {
    id: 2,
    titulo: "Friends",
    genero: "Comédia",
  },
  {
    id: 3,
    titulo: "O Mentalista",
    genero: "Drama",
  },
];

app.get("/series", (req, res) => {
  res.send(series);
});

app.post("/series", (req, res) => {
  const novaSerie = {
    id: series.length + 1,
    titulo: req.body.titulo,
    genero: req.body.genero,
  };
  series.push(novaSerie);
  res.send(`Série ${novaSerie.titulo} foi cadastrada com sucesso!`);
});
