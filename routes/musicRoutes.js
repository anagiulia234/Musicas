// routes/userRoutes.js 
const express = require('express'); 
const router = express.Router(); 
const musicControllers = require('../controllers/musicControllers'); 

// Lista todos os usuários
router.get('/', musicControllers.getMusic); 
 
// Cria um novo usuário (espera nome, cpf, email, telefone no body)
router.post('/', musicControllers.createMusic); 
 
// Atualiza um usuário pelo ID (espera nome, cpf, email, telefone no body)
router.put('/:id', musicControllers.updateMusic); 
 
// Remove um usuário pelo ID
router.delete('/:id', musicControllers.deleteMusic); 
 
module.exports = router;