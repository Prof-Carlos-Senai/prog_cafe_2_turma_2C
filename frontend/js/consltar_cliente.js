let resposta = document.getElementById('resposta')
let btn_consultar = document.getElementById('btn_consultar')

btn_consultar.addEventListener('click', (e)=>{
    e.preventDefault()

    const codCliente = Number(document.getElementById('codCliente').value)
    

    fetch(`http://localhost:3000/cliente/${codCliente}`,{
        method: 'GET',
        headers: { 'Content-Type':'application/json'}, 
    })
    .then(res => res.json())
    .then(dados => {
        console.log(dados)
        resposta.innerHTML = `${dados.codCliente} <br>`
        resposta.innerHTML += `${dados.nome} <br>`
        resposta.innerHTML += `${dados.email} <br>`
        resposta.innerHTML += `${dados.cpf} <br>`
        resposta.innerHTML += `${dados.telefone} <br>`
    })
    .catch((err)=>{
        console.error('Erro ao cadastrar os dados!',err)
    })

})