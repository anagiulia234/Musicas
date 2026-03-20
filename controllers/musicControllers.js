// controllers/musicController.js
const musicModel = require('../models/musicModel'); 

// 1. READ (GET /musicas) - Buscar todos 
exports.getMusic = async (req, res) => { 
  try { 
    const musicas = await musicModel.findAll(); 
    res.json(musicas);  
  } catch (err) { 
    console.error('Erro ao buscar musicas:', err); 
    res.status(500).json({ error: 'Erro interno ao buscar musicas' }); 
  } 
}; 

// 2. CREATE (POST /musicas) - Criar novo 
exports.createMusic = async (req, res) => { 
    // Extraímos os 4 campos do corpo da requisição
    const { musica, cantor, ano_de_lancamento, link_musica_youtube} = req.body;  
     
    // Validação: Todos os campos são obrigatórios para o cadastro
    if (!musica || !cantor || !ano_de_lancamento|| !link_musica_youtube) { 
        return res.status(400).json({ error: 'Os campos musicas, cantor, ano de lancamento e link da musica são obrigatórios.' }); 
    } 

    try { 
        // Passamos os 4 campos para o Model
        const newMusic = await musicModel.create(musica, cantor , ano_de_lancamento, link_musica_youtube); 
        res.status(201).json(newMusic);  
    } catch (err) { 
        console.error('Erro ao criar musica:', err); 
        res.status(500).json({ error: 'Erro interno ao criar musicas' }); 
    } 
}; 

// 3. UPDATE (PUT /musica/:id) - Atualizar existente 
exports.updateMusic = async (req, res) => { 
    const id = req.params.id; // Captura ID da URL 
    const { musica, cantor, ano_de_lancamento, link_musica_youtube} = req.body; // Captura os novos dados
     
    // Validação mínima
    if (!musica|| !cantor|| !ano_de_lancamento || !link_musica_youtube) { 
        return res.status(400).json({ error: 'Todos os campos são necessários para atualização.' }); 
    } 

    try { 
        // Passamos o ID e os novos campos para o Model
        const updateMusic= await musicModel.update(id, musica, cantor, ano_de_lancamento, link_musica_youtube); 
         
        if (!updateMusic) { 
            return res.status(404).json({ error: 'Musica não encontrada.' }); 
        } 

        res.json(updateMusic);  
    } catch (err) { 
        console.error('Erro ao atualizar musica:', err); 
        res.status(500).json({ error: 'Erro interno ao atualizar musica' }); 
    } 
}; 

// 4. DELETE (DELETE /Musica/:id) - Remover existente 
exports.deleteMusic= async (req, res) => {
    const { id } = req.params;

    try {
        const deleteMusic = await musicModel.delete(id);
       const result = await musicModel.delete(id);            
        
        if (!deleteMusic) {
            return res.status(404).json({ error: 'Musica não encontrada para exclusão.' });
            
        }
        
        // Retornamos a musica deletada ou apenas uma mensagem de sucesso
        res.json({ message: 'Musica removida com sucesso', music: deleteMusic });
    } catch (err) {
        console.error('Erro ao deletar musica:', err);
        res.status(500).json({ error: 'Erro interno ao deletar musica' });
    }
};