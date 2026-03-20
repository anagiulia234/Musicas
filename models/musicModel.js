// models/userModel.js 
const pool = require('../db'); 

// 1. GET (Listar todos)
exports.findAll = async () => { 
    const text = 'SELECT id, musica, cantor, ano_de_lancamento, link_musica_youtube FROM musicas ORDER BY id'; 
    const result = await pool.query(text); 
    return result.rows;  
};

// 2. POST (Criar novo)
exports.create = async (musica, cantor, ano_de_lancamento, link_musica_youtube) => { 
    const text = `
        INSERT INTO musicas(musica, cantor, ano_de_lancamento, link_musica_youtube) 
        VALUES($1, $2, $3, $4) 
        RETURNING *`; 
    const values = [musica, cantor, ano_de_lancamento, link_musica_youtube];  
    const result = await pool.query(text, values); 
    return result.rows[0]; 
};

// 3. PUT (Atualizar existente)
exports.update = async (id, musica, cantor, ano_de_lancamento, link_musica_youtube) => {
    const text = `
        UPDATE musicas
        SET musica= $1, cantor = $2, ano_de_lancamento= $3, link_musica_youtube = $4 
        WHERE id = $5 
        RETURNING *`;
    const values = [musica, cantor, ano_de_lancamento, link_musica_youtube, id];
    const result = await pool.query(text, values);
    return result.rows[0]; // Retorna o registro atualizado ou undefined se não achar o ID
};

// 4. DELETE (Remover registro)
exports.delete = async (id) => {
    const text = 'DELETE FROM musicas WHERE id = $1 RETURNING *';
    const values = [id];
    const result = await pool.query(text, values);
    return result.rows[0]; // Retorna o registro que foi deletado para confirmação
};
