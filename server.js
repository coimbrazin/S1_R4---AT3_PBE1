// Atividade 3


const express = require('express');
const app = express();
const PORT = 8081;


app.use(express.json());


function somaNumeros(pNumeros) {
    if (!Array.isArray(pNumeros) || pNumeros.length === 0) {
        throw new Error("O parâmetro deve ser um Array e ele não pode estar vazio!");
    }


    return soma = pNumeros.reduce((valorAnterior, valorAtual) => {
        if (typeof valorAtual === 'number' && !isNaN(valorAtual)) {
            return valorAnterior + valorAtual;
        } return valorAnterior
    }, 0);
}


app.post('/soma', (req, res) => {
    try {
        const { numeros } = req.body;
        const resultado = somaNumeros(numeros)
        console.log(`O resultado da soma é: ${resultado}`);
        res.status(201).json({
            result: "Dados recebidos com sucesso no servidor.",
            soma: resultado
        })
    } catch (error) {
        console.error(error);
        res.status(500).json({ errorMessage: error.message })
    }
});


app.listen(PORT, () => {
    console.log(`Servidor respondendo em: http://localhost:${PORT}`);
})
