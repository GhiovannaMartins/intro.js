// Uma função é um bloco de código reutilizável
// executa uma tarefa especifica
// funções são chamadas/invocadas

/*
function nomeDaFuncao(){
// código da função

}

 */

// 1 - criando a função
function saudacao() {
    document.body.innerHTML = "Olá, bem vindo(a)"
   }

//2 - para a função funcionar/executar, precisamos chama-la/invocar
saudacao()

/// função com parametros
function cumprimento(nome){
    // o sinal de + está sendo usado para concatenar (unir/juntar) o texto de boas vindas com o texto do parametro nome
    document.body.innerHTML = "Olá, bem vindo(a)" + nome
}

// chamando/invocando uma função com parametro
cumprimento("Emerson Valença")

//exemplo de uma aplicação
let user = true
if (user=== true){
    cumprimento(" Erick Martins")
} else{
    document.body.innerHTML ="Credenciais inválidas"
}


/* Outros exemplos de funções com parametros */
function soma (a,b) {
document.body.innerHTML = a + b
}

soma(8, 20)
