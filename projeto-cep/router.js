const express = require('express');
const router = express.Router();

// GET /api/cep/:cep
router.get('/cep/:cep', async (req, res) => {
    try {
        // Pegar o CEP da URL e remover o hífen
        let cep = req.params.cep.replace(/-/g, '');

        // Validar: deve ter exatamente 8 dígitos numéricos
        if (!/^\d{8}$/.test(cep)) {
            return res.status(400).json({
                erro: 'CEP inválido. Informe exatamente 8 dígitos numéricos.'
            });
        }

        // 3. Configurar timeout de 5 segundos
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 5000);

        // Consultar a API ViaCEP
        const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`, {
            signal: controller.signal
        });

        clearTimeout(timeout);

        // Verificar se a resposta HTTP foi bem-sucedida
        if (!resposta.ok) {
            return res.status(resposta.status).json({
                erro: `Erro HTTP: ${resposta.status}`
            });
        }

        // Interpretar o JSON
        const dados = await resposta.json();

        // 7. Verificar se o CEP existe 
        if (dados.erro) {
            return res.status(404).json({
                erro: 'CEP não encontrado.'
            });
        }

        // Retornar apenas os campos solicitados
        res.status(200).json({
            cep: dados.cep,
            logradouro: dados.logradouro,
            bairro: dados.bairro,
            cidade: dados.localidade,
            estado: dados.uf
        });

    } catch (erro) {
        // Tratamento de timeout ou falha de conexão
        if (erro.name === 'AbortError') {
            return res.status(408).json({
                erro: 'Timeout: a requisição demorou mais de 5 segundos.'
            });
        }
        res.status(500).json({
            erro: 'Falha na conexão com o servidor externo.'
        });
    }
});

module.exports = router;