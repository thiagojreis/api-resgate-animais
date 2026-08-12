const express = require('express');
const cors = require('cors');

const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger.json');

const app = express();
const PORT = 3000;

//Middlewares
app.use(cors());
app.use(express.json());
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

//Banco de dados em memória
let animais = [
    { id: 1, nome: "Tofe", especie: "Cão", dtResgate: "10-01-2025", sexo: "Macho", status: "Disponível"}
];

let voluntarios = [
    { id: 1, nome: "Marco Paulo", telefone: "81998979495", email: "mp@email.com", }
];

let resgates = [
    { id: 1, animalId: 1, voluntarioId: 1, data: "10-01-2025", status: "concluído"}
];

//Rota de teste
app.get('/', (req, res) => {
    res.json({message: "API de Resgate de Animais rodando com sucesso!"});
});

//Métodos GET
//Lista de animais
app.get('/api/animais', (req, res) => {
    res.status(200).json(animais);
});

//Lista de voluntarios
app.get('/api/voluntarios', (req, res) => {
    res.status(200).json(voluntarios);
});

//lista de resgates
app.get('/api/resgates', (req, res) => {
    res.status(200).json(resgates);
});

//Métodos POST
//Cadastra um novo animal
app.post('/api/animais', (req, res) => {
    const { nome, especie, dtResgate, sexo, status } = req.body;
    
    if (!nome || !especie) {
        return res.status(400).json({ error: "Nome e espécie são obrigatórios." });
    }

    const novoAnimal = {
        id: animais.length > 0 ? animais[animais.length - 1].id + 1 : 1,
        nome,
        especie,
        dtResgate: dtResgate || new Date().toISOString().split('T')[0],
        sexo: sexo || "Não informado",
        status: status || "Resgatado"
    };

    animais.push(novoAnimal);
    res.status(201).json(novoAnimal);
});

//cadastra um novo voluntário
app.post('/api/voluntarios', (req, res) => {
    const { nome, telefone, email } = req.body;

    if (!nome || !telefone) {
        return res.status(400).json({ error: "Nome e telefone são obrigatórios." });
    }

    const novoVoluntario = {
        id: voluntarios.length > 0 ? voluntarios[voluntarios.length - 1].id + 1 : 1,
        nome,
        telefone,
        email: email || ""
    };

    voluntarios.push(novoVoluntario);
    res.status(201).json(novoVoluntario);
});

//Registra um novo resgate
app.post('/api/resgates', (req, res) => {
    const {animalId, voluntarioId, status} = req.body;
    if (!animalId || !voluntarioId) {
        return res.status(400).json({ error: "animalId e voluntarioId são obrigatórios."});
    }

    const novoResgate = {
        id: resgates.length > 0 ? resgates[resgates.length - 1].id + 1 : 1,
        animalId: Number(animalId),
        voluntarioId: Number(voluntarioId),
        data: new Date().toISOString().split('T') [0],
        status: status || "Em andamento"
    };

    resgates.push(novoResgate);
    res.status(201).json(novoResgate);
});

//Métodos PUT/PATCH
//PUT/PATCH Atualiza dados de um animal
app.put('/api/animais/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = animais.findIndex(a => a.id === id);

    if (index === -1) {
        return res.status(404).json({error: "Animal não encontrado."});
    }
});

//PATCH atualiza dados do voluntário
app.patch('/api/voluntarios/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const voluntario = voluntarios.find(v => v.id === id);

    if (!voluntario) {
        return res.status(404).json({error: "Volruntário não encontrado."});
    }
});

//PATCH Atualiza o status do resgate
app.patch('/api/resgates/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const resgate = resgates.find(r => r.id === id);

    if (!resgate) {
        return res.status(404).json({ error: "Resgate não encontrado."});
    }

    if (req.body.status) {
        resgate.status = req.body.status;
    }

    res.status(200).json(resgate);
});

//Metodos delete
// Remove um animal
app.delete('/api/animais/:id', (req, res) => {
    const id = parent(req.params.id);
    const index = animais.findIndex(a => a.id === id);

    if (index === -1) {
        return res.status(404).json({ error: "Animal não encontrado."});
    }
    animais.splice(index, 1);
    res.status(204).send();
});

//Remove um voluntário
app.delete('/api/voluntarios/:id', (req, res) => {
    const id = parent(req.params.id);
    const index = voluntarios.findIndex(a => a.id === id);

    if (index === -1) {
        return res.status(404).json({ error: "Voluntário não encontrado."});
    }
    voluntarios.splice(index, 1);
    res.status(204).send();
});

//Cancela/exclui um resgate
app.delete('/api/resgates/:id', (req, res) => {
    const id = parent(req.params.id);
    const index = resgates.findIndex(a => a.id === id);

    if (index === -1) {
        return res.status(404).json({ error: "Resgate não encontrado."});
    }
    resgates.splice(index, 1);
    res.status(204).send();
});


//inicialização do servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});

