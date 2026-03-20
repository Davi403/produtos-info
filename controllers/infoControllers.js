
const infoModels = require('../models/infoModels'); 

// Buscar todos os produtos
exports.getInfo = async (req, res) => { 
  try { 
    // CORRIGIDO: Usando o nome certo da constante importada
    const info = await infoModels.findAll(); 
    res.json(info);  
  } catch (err) { 
    console.error('Erro ao buscar produtos:', err); 
    res.status(500).json({ error: 'Erro interno ao buscar produtos' }); 
  } 
}; 

// Criar novo produto
exports.createInfo = async (req, res) => { 
    // CORRIGIDO: Extraindo os dados do corpo da requisição
    const { id, nome_prod, preco, cat_prod, modelo, fabricante, estoque, locall } = req.body;  
     
    // Validação
    if (!id || !nome_prod || !preco || !cat_prod || !modelo || !fabricante || !estoque || !locall) {
        return res.status(400).json({ error: 'Todos os campos são obrigatórios.' }); 
    } 

    try { 
        const newInfo = await infoModels.create(id, nome_prod, preco, cat_prod, modelo, fabricante, estoque, locall); 
        res.status(201).json(newInfo);  
    } catch (err) { 
        console.error('Erro ao criar produto:', err); 
        res.status(500).json({ error: 'Erro interno ao criar produto' }); 
    }
};

// Atualizar produto
exports.updateInfo = async (req, res) => { 
    const id = req.params.id; 
    const { nome_prod, preco, cat_prod, modelo, fabricante, estoque, locall } = req.body; 
     
    if (!id || !nome_prod || !preco || !cat_prod || !modelo || !fabricante || !estoque || !locall) { 
        return res.status(400).json({ error: 'Todos os campos são necessários para atualização.' }); 
    } 

    try { 
        const updatedInfo = await infoModels.update(id, nome_prod, preco, cat_prod, modelo, fabricante, estoque, locall); 
         
        if (!updatedInfo) { 
            return res.status(404).json({ error: 'Produto não encontrado.' }); 
        } 

        res.json(updatedInfo);  
    } catch (err) { 
        console.error('Erro ao atualizar produto:', err); 
        res.status(500).json({ error: 'Erro interno ao atualizar produto' }); 
    } 
}; 

// Deletar produto
exports.deleteInfo = async (req, res) => {
    const { id } = req.params;

    try {
        // CORRIGIDO: infoModels com "i" minúsculo para bater com a importação
        const deletedInfo = await infoModels.delete(id);
        
        if (!deletedInfo) {
            return res.status(404).json({ error: 'Produto não encontrado para exclusão.' });
        }
        
        res.json({ message: 'Produto removido com sucesso' });
    } catch (err) {
        console.error('Erro ao deletar produto:', err);
        res.status(500).json({ error: 'Erro interno ao deletar produto' });
    }
};