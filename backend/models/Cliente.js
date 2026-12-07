const { DataTypes } = require('sequelize')
const db = require('../db/conn')

const Cliente = db.define('cliente',{
    codCliente: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nome: {
        type: DataTypes.STRING(40),
        allowNull: false
    },
    email: {
        type: DataTypes.STRING(60),
        unique: true,
        allowNull: false
    },
    cpf: {
        type: DataTypes.STRING(14),  // 11 caracteres mais pontos e traço
        unique: true,
        allowNull: false
    },
    telefone: {
        type: DataTypes.STRING(20),  
        unique: true,
        allowNull: false
    },
},{
    timestamps: false,
    tableName: 'clientes'
})

module.exports = Cliente