# Mural de Recados - Full Stack (Node.js + Front-end)

Uma aplicação web interativa onde os usuários podem deixar comentários. O grande diferencial deste projeto é a segurança: o sistema possui proteção contra ataques XSS (Cross-Site Scripting) tanto no front-end quanto no back-end.

## 🔗 Links do Projeto
- **Site no ar (GitHub Pages):** [https://pedrosantanavieira.github.io/mural-de-recados/](https://pedrosantanavieira.github.io/mural-de-recados/)
- **API Back-end (Render):** [https://api-mural-de-recados.onrender.com](https://api-mural-de-recados.onrender.com)

## 🚀 Tecnologias Utilizadas
- **Front-end:** HTML5, CSS3, JavaScript (Fetch API, manipulação de DOM).
- **Back-end:** Node.js, Express, CORS, Dotenv.
- **Deploy:** GitHub Pages (Front) e Render (Back).

## 🛡️ Segurança (Prevenção de XSS)
O projeto bloqueia qualquer tentativa de injeção de código `<script>`. A validação acontece nas duas pontas:
1. **No Front-end:** Impede o envio e mostra um alerta amigável.
2. **No Back-end:** O servidor Express barra a requisição com Status 400 (Bad Request) e uma mensagem de erro.

## ⚙️ Funcionalidades
- Envio de comentários via requisição POST (`fetch`).
- Estados de carregamento (loading) e feedback visual de sucesso (verde) ou erro (vermelho).
- API RESTful respondendo com JSON.

## 🧠 O que eu aprendi
Este foi o meu primeiro projeto full-stack completo. Aprendi a conectar o front-end ao back-end na nuvem, lidar com CORS (Cross-Origin Resource Sharing), proteger a aplicação contra XSS e fazer o deploy de ambos os lados usando serviços gratuitos (GitHub Pages e Render).
