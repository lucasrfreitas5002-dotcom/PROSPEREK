/**
 * config/produtos.js
 * Arquivo único de configuração dos produtos do projeto Prospere.
 * Centraliza preços, descrições, status e regras de recomendação por perfil.
 */

const produtosConfig = {
    // Títulos de oferta personalizados por perfil para a página de vendas
    titulosOfertaPorPerfil: {
        "Desbravador da Prosperidade": "O Caminho Ideal para o Desbravador da Prosperidade",
        "Arquiteto da Abundância": "O Caminho Ideal para o Arquiteto da Abundância",
        "Realizador": "O Caminho Ideal para o Realizador",
        "Guardião do Equilíbrio": "O Caminho Ideal para o Guardião do Equilíbrio"
    },

    // Lista de produtos
    produtos: [
        {
            id: "guia-2027",
            nome: "Guia 2027 — O Despertar do Sol",
            descricao: "Guia prático de autoconhecimento e organização para 2027.",
            conteudo: "E-book digital (PDF).",
            preco: 28.50,
            linkCheckout: "https://pay.cakto.com.br/7ncw9s9_1460944",
            status: "disponivel",
            recomendadoPara: [
                "Desbravador da Prosperidade",
                "Arquiteto da Abundância",
                "Realizador",
                "Guardião do Equilíbrio"
            ],
            promocaoAte: ""
        }
    ],

    // Campo de bônus (mantido vazio conforme regras)
    bonus: {
        titulo: "",
        descricao: "",
        status: "oculto"
    }
};
