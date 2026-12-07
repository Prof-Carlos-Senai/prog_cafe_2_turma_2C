const Cliente = require('../models/Cliente')

const cadastrar = async (req,res)=>{
    const valores = req.body
    console.log(valores)

    if(!valores.nome || !valores.email || !valores.cpf || !valores.telefone){
        return res.status(400).json({message: 'Todos os dados são obrigatórios!'})
    }

    try{
        await Cliente.create(valores)
        res.status(200).json({message: 'Dados do cliente cadastrado com sucesso!'})
        
    }catch(err){
        console.error('Não foi possível cadastrar os dados do cliente',err)
        res.status(500).json({message: 'Não foi possível cadastrar os dados do cliente'})
    }
}
const consultar = async (req,res)=>{
    const id = req.params.id
    console.log(id)

    
    try{
        const dados = await Cliente.findByPk(id)
        if(!dados){
            return res.status(404).json({message: "Cliente não encontrado!"})
        }else{

            return res.status(200).json(dados)
        }
        
    }catch(err){
        console.error('Não foi possível consultar os dados do cliente',err)
        res.status(500).json({message: 'Não foi possível consultar os dados do cliente'})
    }
}

module.exports = { cadastrar, consultar }