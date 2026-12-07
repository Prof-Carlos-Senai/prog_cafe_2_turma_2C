let resposta = document.getElementById('resposta')
let btn_cadastrar = document.getElementById('btn_cadastrar')

btn_cadastrar.addEventListener('click', (e)=>{
    e.preventDefault()

    const nome = document.getElementById('nome').value
    const email = document.getElementById('email').value
    const cpf = document.getElementById('cpf').value
    const telefone = document.getElementById('telefone').value

    const valores = {
        nome: nome,
        email: email,
        cpf: cpf,
        telefone: telefone,
    }

    fetch(`http://localhost:3000/cliente`,{
        method: 'POST',
        headers: { 'Content-Type':'application/json'},
        body: JSON.stringify(valores) 
    })
    .then(res => res.json())
    .then(dados => {
        console.log(dados)
        resposta.innerHTML = `${dados.message} <br>`
    })
    .catch((err)=>{
        console.error('Erro ao cadastrar os dados!',err)
    })

})