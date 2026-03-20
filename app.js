const express = require('express'); 
const app = express(); 
const musicRoutes = require('./routes/musicRoutes');  
 
// Middleware para interpretar JSON no corpo das requisições 
app.use(express.json()); 
 
// Aplica as rotas de musicas com o prefixo '/music' 
// O caminho '/' no musicRoutes.js se torna '/music' aqui. 
app.use('/musicas', musicRoutes);  
 
// Inicia o servidor na porta 3000 
app.listen(5000, () => { 
    console.log('Servidor rodando em http://localhost:5000/musicas'); 
}); 