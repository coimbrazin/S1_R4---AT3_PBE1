// Atividade 2


const express = require('express');
const app = express();
const PORT = 8081;


app.use(express.json());


function validarDados(pNumeros) {
    if (!Array.isArray(pNumeros) || pNumeros.length === 0) {
        throw new Error("O parâmetro deve ser um Array e ele não pode estar vazio!");
    }


    for (const nota of pNumeros) {
        if (typeof nota !== 'number' || isNaN(nota) /* Verifica se o valor fornecido no Array é um NaN - Not a Number pois o typeof identifica um valor NaN como number */) {
            throw new Error("As notas devem conter apenas números");
        }
    }

}

function somarNumeros(pNumeros) {
    validarDados(pNumeros)

    const soma = pNumeros.reduce((acumulador, valorAtual) => acumulador + valorAtual, 0);
    
    return soma;
}


app.post('/soma', (req, res) => {
    try {
        const { numeros } = req.body;
        const resultado = somarNumeros(numeros)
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
