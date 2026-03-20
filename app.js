require('dotenv').config();
const express = require('express'); 
const app = express(); 
const infoRoutes = require('./routes/infoRoutes'); 

// Middleware para interpretar JSON
app.use(express.json()); 

// Aplica as rotas
app.use('/info', infoRoutes);  

// CORREÇÃO AQUI: Use .listen em vez de .info
app.listen(5000, () => { 
    console.log('Servidor rodando em http://localhost:5000'); 
});