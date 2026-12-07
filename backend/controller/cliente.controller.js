const Cliente = require('../models/Cliente')

const cadastrar = async (req,res)=>{
    const valores = req.body
    console.log(valores)

    

    try{
        await Cliente.create(valores)
        res.status(200).json({message: 'Dados do cliente cadastrado com sucesso!'})
    }catch(err){
        console.error('Não foi possível cadastrar os dados do cliente',err)
        res.status(500).json({message: 'Não foi possível cadastrar os dados do cliente'})
    }
}

module.exports = { cadastrar }