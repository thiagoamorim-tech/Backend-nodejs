const numeroCEP = document.getElementById("cepvalor");
const btnConsultar = document.getElementById("btnConsultar");
const mensagem = document.getElementById("mensagem");

const logradouroEl = document.getElementById("logradouro");
const bairroEl = document.getElementById("bairro");
const cidadeEl = document.getElementById("cidade");
const estadoEl = document.getElementById("estado");

async function consultarCEP() {
    const cep = numeroCEP.value.trim();

    // Validação básica no frontend
    if (!cep) {
        mensagem.textContent = "Por favor, informe um CEP.";
        return;
    }

    // Desabilitar botão e mostrar carregamento
    btnConsultar.disabled = true;
    mensagem.textContent = "Consultando...";

    try {
        const resposta = await fetch(`http://localhost:3000/api/cep/${cep}`);
        const dados = await resposta.json();

        if (!resposta.ok) {
            mensagem.textContent = dados.erro;
            limparCampos();
            return;
        }

        // Preencher os campos com os dados recebidos
        mensagem.textContent = "Endereço encontrado!";
        logradouroEl.textContent = "Logradouro: " + (dados.logradouro || "N/A");
        bairroEl.textContent = "Bairro: " + (dados.bairro || "N/A");
        cidadeEl.textContent = "Cidade: " + (dados.cidade || "N/A");
        estadoEl.textContent = "Estado: " + (dados.estado || "N/A");

    } catch (erro) {
        mensagem.textContent = "Falha na conexão com o servidor.";
        limparCampos();
    } finally {
        // Reabilitar o botão após a conclusão (independente do resultado)
        btnConsultar.disabled = false;
    }
}

function limparCampos() {
    logradouroEl.textContent = "Logradouro: ";
    bairroEl.textContent = "Bairro: ";
    cidadeEl.textContent = "Cidade: ";
    estadoEl.textContent = "Estado: ";
}