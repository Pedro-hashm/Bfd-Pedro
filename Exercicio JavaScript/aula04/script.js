function verTabuada() {
    let numero

    try {
        numero = parseFloat(document.getElementById('numero').value)
    } catch (erro) {
        console.error('ocorreu o erro: ' + erro.message)
        return
    }

    for (let i = 1; i <= 10; i++) {
        alert(`${numero} x ${i} = ${numero * i}`)
    }
}
