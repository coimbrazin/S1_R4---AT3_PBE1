// Atividade 2

const express = require('express');
const app = express();
const PORT = 8081;

app.use(express.json());

function validarESomar(pNumeros) {
  for (const num of pNumeros) {
    if (typeof num !== 'number' || isNaN(num)) {
      throw new Error("As notas estão inválidas, tente novamente!");
    }
  }

  const soma = pNumeros.reduce((acumulador, valorAtual) => acumulador + valorAtual);

  return soma;
}

app.post('/soma', (req, res) => {
  try {
    const { numeros } = req.body;
    const resultado = validarESomar( numeros )
    console.log(`O resultado da soma é: ${resultado}`)
    res.status(201).json({ result: `Dados recebidos com sucesso no servidor.` });
  } catch (error) {
    console.error(error);
    res.status(500).json({ errorMessage: error.message })
  }
});

app.listen(PORT, () => {
  console.log(`Servidor respondendo em: http://localhost:${PORT}`);
})