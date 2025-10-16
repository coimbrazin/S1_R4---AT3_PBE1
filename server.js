// Atividade 4


const express = require('express');
const fs = require('fs');
const { json } = require('stream/consumers');
const app = express();
const PORT = 8081;


app.use(express.json());


function validarDados(pNome, pEmail, pSenha) {
    // Verificação de Nome
    if (!pNome || typeof pNome !== 'string') {
        throw new Error("O nome é obrigatório e deve ser uma 'string'.");
    }
    if (pNome.trim().length < 3){
        throw new Error("O nome deve conter pelo menos 3 caracteres.");
    }


    // Validação do e-mail
    if (!pEmail || typeof pEmail !== 'string' || !pEmail.includes("@")) {
        throw new Error("O e-mail é obrigatório e deve conter um '@'.");
       
    }

    // Verificação de senha
    if (!pSenha || String(pSenha).trim().length < 4) {
        throw new Error("A senha é obrigatório e deve conter pelo menos 4 caracteres.");
    }


    return {
        "vNome": pNome,
        "vEmail": pEmail,
        "vSenha": pSenha
    };
}


function salvarRegistro(pUsuario) {
    const arquivo = './usuarios.json'
    let usuarios = [];


    if(fs.existsSync(arquivo)){
        const dadosArquivo = fs.readFileSync(arquivo, 'utf8');
        if (dadosArquivo){
            usuarios = JSON.parse(dadosArquivo)
        }
    }


    usuarios.push(pUsuario)


    fs.writeFileSync(arquivo, JSON.stringify(usuarios, null, 2), 'utf8');
}


app.post('/usuarios', (req, res) => {
    try {
        const { nome, email, senha } = req.body;
        const { vNome, vEmail, vSenha } = validarDados(nome, email, senha)
        const novoUsuario = { nome: vNome, email: vEmail, senha: vSenha}
        salvarRegistro(novoUsuario)
        console.log(`Nome: ${vNome} \nE-mail: ${vEmail} \nSenha: ****`);
        res.status(201).json({
            result: "Login realizado com sucesso!",
            nome: vNome,
            email: vEmail,
            senha: "****"
        })
    } catch (error) {
        console.error(error);
        res.status(500).json({ errorMessage: error.message })
    }
});


app.listen(PORT, () => {
    console.log(`Servidor respondendo em: http://localhost:${PORT}`);
})
