function validar(){
    let usuario = prompt("Digite seu usúario:")
    let senha = prompt("Digite sua senha:")

    if (usuario == 'carlos' && senha == '12345' ) {
        alert("Seja bem-vindo "+usuario)
        
    } else {
        alert("usúario inválido")
    }
}

validar()

