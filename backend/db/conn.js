const { Sequelize } = require('sequelize')

const db = new Sequelize('db_cafe','root','senai',{
    port: 3306,
    host: 'localhost',
    dialect: 'mysql'
})

module.exports = db