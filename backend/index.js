const express = require('express')
const app = express()
const cors = require('cors')
const conn = require('./db/conn')

const PORT = 3000
const hostname = 'localhost'

require('./models/rel')

const clienteController = require('./controller/cliente.controller')


// ----------------middleware -----
app.use(express.urlencoded({extended: true}))
app.use(express.json())
app.use(cors())
// -------------------------------

app.post('/cliente', clienteController.cadastrar)
app.get('/cliente/:id', clienteController.consultar)

app.get('/', (req,res)=>{
    res.status(200).json({message: 'Aplicação Rodando!!'})
})

conn.sync()
.then(()=>{
    app.listen(PORT, hostname, ()=>{
        console.log(`Servidor rodando em http://${hostname}:${PORT}`)
    })
}) 
.catch((err)=>{
    console.error('Erro ao sincronizar com o banco de dados!',err)
})


