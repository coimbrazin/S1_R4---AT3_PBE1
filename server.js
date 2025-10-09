// Atividade 1

const express = require('express');
const app = express();
const PORT = 8081;

app.use(express.json());

function mediaNotas(pNotas) {
  for (const nota of pNotas) {
    if (typeof nota !== 'number' || isNaN(nota)) {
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
    const media = mediaNotas(notas)
    const situacao = media > 6 ? "APROVADO(A)" : "REPROVADO(A)"
    console.log(`Aluno(a) ${nome} \nMédia: ${media} \nVocê está ${situacao}`);
    res.status(201).json({ result: `Dados recebidos com sucesso no servidor.` });
  } catch (error) {
    console.error(error);
    res.status(500).json({ errorMessage: error.message })
  }
});

app.listen(PORT, () => {
  console.log(`Servidor respondendo em: http://localhost:${PORT}`);
})