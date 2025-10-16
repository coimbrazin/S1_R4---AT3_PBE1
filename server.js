// Atividade 1

const express = require('express');
const app = express();
const PORT = 8081;


app.use(express.json());


function validarDados(pNome, pNotas) {
    if (!Array.isArray(pNotas) || pNotas.length === 0) {
        throw new Error("As notas devem ser enviadas em um Array e não podem estar vazias!");
       
    }


    if (!pNome || typeof pNome !== 'string' || pNome.trim() === '') {
        throw new Error("O nome do aluno é obrigatório, tente novamente!");
    }


    for (const nota of pNotas) {
        if (typeof nota !== 'number' || isNaN(nota)/* Verifica se o valor fornecido no Array é um NaN - Not a Number pois o typeof identifica um valor NaN como number */) {
            throw new Error("As notas estão inválidas, tente novamente!");
        }
    }


    let soma = 0;
    for (const nota of pNotas) {
        soma += nota;
    }


    const media = soma / pNotas.length;

    return media;
}


app.post('/alunos', (req, res) => {
    try {
        const { nome, notas } = req.body;
        const media = validarDados(nome, notas)
        const situacao = media > 6 ? "APROVADO(A)" : "REPROVADO(A)"
        console.log(`Aluno(a) ${nome} \nMédia: ${media} \nVocê está ${situacao}`);
        res.status(201).json({
            result: "Dados recebidos com sucesso no servidor.",
            nome: nome,
            media: media,
            situacao: situacao
        })
    } catch (error) {
        console.error(error);
        res.status(500).json({ errorMessage: error.message })
    }
});


app.listen(PORT, () => {
    console.log(`Servidor respondendo em: http://localhost:${PORT}`);
})
