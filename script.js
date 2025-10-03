//script. js

const form = document.getElementById('cadastroFormulario');
const campos = ['nome', 'email', 'cep', 'logradouro', 'numero', 'bairro', 'cidade', 'estado'];


// Restaurando dados salvos no localStorage quando a página carregar
window.onload = () => {                                                                  // "window.onload" é como se fosse um "quando a página carregar..."
    campos.forEach(campo => {                                                            // percorre todos os campos e para cada campo da lista "campos", faz o que está dentro da função anonima "campo => {...}"
        const valor = localStorage.getItem(campo);                                       // cria a variável "valor" e atribui a ela o valor do campo que está no localStorage (salvo no navegador), com o "getItem(campo)", que pega o valor do campo que está na variável "campo"
        if (valor) {                                                                     // se o valor existir (se for diferente de null ou undefined)
            document.getElementById(campo).value = valor;                                // se o valor existir, pega o elemento do HTML com o id igual ao nome do campo "document.getElementById(...)" e atribui a ele o valor que está na variável "valor", ".value = valor"
        }
    });
};


// Salvando dados no localStorage ao enviar o formulário
form.addEventListener('submit', (evento) => {                                            // adiciona um evento de "submit" (quando o formulário é enviado) ao formulário "form", e quando o evento acontecer, executa a função anonima "(evento) => {...}"
    evento.preventDefault();                                                             // previne o comportamento padrão do formulário, que é recarregar a página ao ser enviado, impedindo que o formulario seja enviado
    
    campos.forEach(campo => {                                                            // percorre todos os campos e para cada campo da lista "campos", faz o que está dentro da função anonima "campo => {...}"
        const valor = document.getElementById(campo).value;                              // cria a variável "valor" e atribui a ela o valor do campo que está no formulário, pegando o elemento do HTML com o id igual ao nome do campo "document.getElementById(...)" e pegando o valor que está dentro do campo ".value"
        localStorage.setItem(campo, valor);                                              // salva o valor do campo no localStorage (no navegador), com o "setItem(campo, valor)", que salva o valor do campo que está na variável "campo" com o valor que está na variável "valor", substituindo o valor antigo se já existir
    });

    alert('Cadastro salvo com sucesso!');                                                // exibe um alerta informando que o cadastro foi salvo com sucesso
});

// Buscando endereço pelo CEP usando API ViaCEP
document.getElementById('cep').addEventListener('blur', () => {                          // adiciona um evento de "blur" (quando o usuário sai do campo) ao campo de CEP, e quando o evento acontecer, executa a função anonima "() => {...}"
    const cep = document.getElementById('cep').value.replace(/\D/g, '');                 // Cria a variável "cep" e atribui a ela o valor do campo de CEP, removendo qualquer caractere que não seja número com o "replace(/\D/g, '')"

    if(cep.length === 8){                                                                // se o CEP tiver 8 caracteres (CEP válido no Brasil)
        fetch(`https://viacep.com.br/ws/${cep}/json/`)                                   // faz uma requisição para a API ViaCEP com o "fetch(...)", substituindo "${cep}" pelo valor da variável "cep", retornando no formato JSON, para leitura dos dados
            .then(resposta => resposta.json())                                           // ".then", quando a resposta da requisição chegar, converte a resposta para JSON com o ".json()"
            .then(dados => {                                                             // ".then", quando os dados convertidos para JSON estiverem prontos, executa a função anonima "dados => {...}", onde "dados" é o objeto JSON retornado pela API
                if(!dados.erro){                                                         // se não houver erro na resposta da API (se o CEP for válido)
                    document.getElementById('logradouro').value = dados.logradouro;      // preenche o campo de logradouro com o valor retornado pela API
                    document.getElementById('bairro').value = dados.bairro;              // preenche o campo de bairro com o valor retornado pela API
                    document.getElementById('cidade').value = dados.localidade;              // preenche o campo de cidade com o valor retornado pela API
                    document.getElementById('estado').value = dados.uf;              // preenche o campo de estado com o valor retornado pela API
                }
                else {
                    alert('Cep informado não é válido.');                                // se houver erro na resposta da API (se o CEP for inválido), exibe um alerta informando que o CEP é inválido
                }
            })
            .catch(() => {                                                               // ".catch", se houver um erro na requisição (problema de rede, por exemplo), executa a função anonima "() => {...}"
                alert('Erro ao buscar o CEP.');                                          //  exibe um alerta informando que houve um erro ao buscar o CEP
            });
    } 
});