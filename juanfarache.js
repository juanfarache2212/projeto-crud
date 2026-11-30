
const express = require('express');

const app = express();

app.use(express.json());

// Array para armazenar os produtos
let produtos = [];
let proximoId = 1;

// POST - Cadastrar produto
app.post('/produtos', (req, res) => {
    const { nome, preco } = req.body;

    const novoProduto = {
        id: proximoId++,
        nome,
        preco
    };

    produtos.push(novoProduto);

    res.status(201).json(novoProduto);
});

// GET - Listar todos os produtos
app.get('/produtos', (req, res) => {
    res.json(produtos);
});

// GET - Consultar produto pelo ID
app.get('/produtos/:id', (req, res) => {
    const id = Number(req.params.id);

    const produto = produtos.find(p => p.id === id);

    if (!produto) {
        return res.status(404).json({
            mensagem: 'Produto não encontrado'
        });
    }

    res.json(produto);
});

// PUT - Atualizar produto
app.put('/produtos/:id', (req, res) => {
    const id = Number(req.params.id);

    const produto = produtos.find(p => p.id === id);

    if (!produto) {
        return res.status(404).json({
            mensagem: 'Produto não encontrado'
        });
    }

    const { nome, preco } = req.body;

    produto.nome = nome;
    produto.preco = preco;

    res.json(produto);
});

// DELETE - Excluir produto
app.delete('/produtos/:id', (req, res) => {
    const id = Number(req.params.id);

    const indice = produtos.findIndex(p => p.id === id);

    if (indice === -1) {
        return res.status(404).json({
            mensagem: 'Produto não encontrado'
        });
    }

    produtos.splice(indice, 1);

    res.json({
        mensagem: 'Produto excluído com sucesso'
    });
});

// Iniciar servidor
app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});
