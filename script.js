const express = require('express');
const cors = require('cors');
const app = express();

app.use(express.json());
app.use(cors({
    origin: 'https://pedrosantanavieira.github.io'
}));

app.post('/comentarios', (req, res) => {
    const comentario = req.body.comentario;

    if (!comentario || comentario.toLowerCase().includes('<script>')) {
        return res.status(400).json({ erro: "Ataque detectado!" });
    }

    return res.json({ mensagem: "Comentário recebido!" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
