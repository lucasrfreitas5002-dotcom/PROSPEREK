/**
 * js/oferta.js
 * Lógica da página de oferta do Guia 2027.
 */

document.addEventListener('DOMContentLoaded', () => {
    const perfilSalvo = localStorage.getItem('perfilPredominante') || '';

    // Helper: safe get element
    const $ = (id) => document.getElementById(id);

    // 1. Topo: título com o perfil (via titulosOfertaPorPerfil; se vazio, título padrão)
    const tituloEl = $('titulo-oferta');
    const etiquetaEl = $('etiqueta-perfil');
    const etiquetaTextoEl = $('etiqueta-perfil-texto');

    if (
        perfilSalvo &&
        typeof produtosConfig !== 'undefined' &&
        produtosConfig.titulosOfertaPorPerfil &&
        produtosConfig.titulosOfertaPorPerfil[perfilSalvo]
    ) {
        if (tituloEl) {
            tituloEl.textContent = produtosConfig.titulosOfertaPorPerfil[perfilSalvo];
        }
        if (etiquetaEl && etiquetaTextoEl) {
            etiquetaTextoEl.textContent = `Seu perfil: ${perfilSalvo}`;
            etiquetaEl.hidden = false;
        }
    }

    // 1. Vídeo de recepção (só aparece se houver URL configurada)
    const videoContainer = $('video-recepcao-container');
    const videoUrl =
        (typeof vendedorConfig !== 'undefined' && vendedorConfig.videoRecepcaoUrl) ||
        (typeof produtosConfig !== 'undefined' && produtosConfig.videoRecepcaoUrl) ||
        '';

    if (videoContainer && videoUrl.trim() !== '') {
        const iframe = document.createElement('iframe');
        iframe.src = videoUrl.trim();
        iframe.title = 'Vídeo de recepção - Guia 2027';
        iframe.allow = 'accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
        iframe.loading = 'lazy';
        iframe.setAttribute('referrerpolicy', 'no-referrer-when-downgrade');
        videoContainer.appendChild(iframe);
        videoContainer.classList.add('ativo');
    }

    // 2. Como você recebe & 4. Garantia & 5. Rodapé (vendedorConfig)
    if (typeof vendedorConfig !== 'undefined') {
        const formaAcessoEl = $('texto-forma-acesso');
        if (formaAcessoEl && vendedorConfig.formaAcesso) {
            formaAcessoEl.textContent = vendedorConfig.formaAcesso;
        }

        const diasGarantia = Number(vendedorConfig.prazoGarantiaDias) || 7;
        const garantiaDiasEl = $('garantia-dias');
        const textoGarantiaEl = $('texto-garantia');
        if (garantiaDiasEl) {
            garantiaDiasEl.textContent = String(diasGarantia);
        }
        if (textoGarantiaEl) {
            textoGarantiaEl.textContent = `Você conta com garantia de ${diasGarantia} dias corridos a contar do recebimento do acesso para solicitar o reembolso integral, conforme o direito de arrependimento previsto no Código de Defesa do Consumidor, art. 49.`;
        }

        // Plataforma de checkout: só exibir se preenchida
        const plataformaEl = $('compra-plataforma');
        if (plataformaEl && vendedorConfig.plataformaCheckout && vendedorConfig.plataformaCheckout.trim() !== '') {
            plataformaEl.textContent = `Pagamento processado por ${vendedorConfig.plataformaCheckout.trim()}.`;
            plataformaEl.classList.add('ativo');
        }

        // Rodapé: dados do vendedor
        const dadosVendedorEl = $('dados-vendedor');
        if (dadosVendedorEl) {
            const endereco = vendedorConfig.endereco || '[A PREENCHER - Endereço]';
            dadosVendedorEl.innerHTML = '';

            const p1 = document.createElement('p');
            p1.textContent = `Vendedor: ${vendedorConfig.nome} | CNPJ: ${vendedorConfig.cnpj}`;

            const p2 = document.createElement('p');
            p2.textContent = `E-mail: ${vendedorConfig.email} | WhatsApp: ${vendedorConfig.whatsapp}`;

            const p3 = document.createElement('p');
            p3.textContent = `Endereço: ${endereco}`;

            dadosVendedorEl.appendChild(p1);
            dadosVendedorEl.appendChild(p2);
            dadosVendedorEl.appendChild(p3);
        }

        // Rodapé: links legais (somente se as URLs estiverem preenchidas)
        const footerLinksEl = $('footer-links');
        if (footerLinksEl) {
            footerLinksEl.innerHTML = '';
            const linksConfig = [
                { url: vendedorConfig.termosUrl, label: 'Termos de Uso' },
                { url: vendedorConfig.privacidadeUrl, label: 'Política de Privacidade' },
                { url: vendedorConfig.reembolsoUrl, label: 'Política de Reembolso' }
            ];

            const linksValidos = linksConfig.filter((item) => typeof item.url === 'string' && item.url.trim() !== '');

            if (linksValidos.length > 0) {
                linksValidos.forEach((item) => {
                    const a = document.createElement('a');
                    a.href = item.url.trim();
                    a.textContent = item.label;
                    a.rel = 'noopener noreferrer';
                    footerLinksEl.appendChild(a);
                });
                footerLinksEl.hidden = false;
            } else {
                footerLinksEl.hidden = true;
            }
        }
    }

    // 4 & 6. Compra (Guia 2027), Topo e Barra fixa no celular
    const produto =
        typeof produtosConfig !== 'undefined' && Array.isArray(produtosConfig.produtos)
            ? produtosConfig.produtos.find((p) => p.id === 'guia-2027')
            : null;

    const precoNumero = produto && typeof produto.preco === 'number' ? produto.preco : 28.5;
    const precoFormatado = precoNumero.toFixed(2).replace('.', ',');
    const linkCheckout = produto && produto.linkCheckout ? produto.linkCheckout.trim() : '';

    const produtoNomeEl = $('compra-produto-nome');
    const precoEl = $('compra-preco');
    if (produtoNomeEl && produto && produto.nome) {
        produtoNomeEl.textContent = produto.nome;
    }
    if (precoEl) {
        precoEl.textContent = `R$ ${precoFormatado}`;
    }

    function criarBotaoCompra() {
        if (linkCheckout !== '') {
            const link = document.createElement('a');
            link.href = linkCheckout;
            link.target = '_blank';
            link.className = 'btn-compra';
            link.textContent = `Quero o Guia 2027 · R$ ${precoFormatado}`;
            link.rel = 'noopener noreferrer';
            return link;
        }

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn-compra btn-desativado';
        btn.disabled = true;
        btn.setAttribute('aria-disabled', 'true');
        btn.textContent = 'Em breve';
        return btn;
    }

    const topoAcaoContainer = $('topo-acao-container');
    const compraAcaoContainer = $('compra-acao-container');
    const compraAvisoBreve = $('compra-aviso-breve');
    const barraFixaAcao = $('barra-fixa-acao');

    if (topoAcaoContainer) {
        topoAcaoContainer.innerHTML = '';
        topoAcaoContainer.appendChild(criarBotaoCompra());
    }
    if (compraAcaoContainer) {
        compraAcaoContainer.innerHTML = '';
        compraAcaoContainer.appendChild(criarBotaoCompra());
    }
    if (compraAvisoBreve) {
        compraAvisoBreve.hidden = linkCheckout !== '';
    }
    if (barraFixaAcao) {
        barraFixaAcao.innerHTML = '';
        barraFixaAcao.appendChild(criarBotaoCompra());
    }

    // Barra fixa no celular: aparece depois do topo; controle de inert/visibility
    const secaoTopo = $('secao-topo');
    const barraFixa = $('barra-fixa-celular');

    if (secaoTopo && barraFixa && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    const passouDoTopo = !entry.isIntersecting && entry.boundingClientRect.top < 0;
                    barraFixa.classList.toggle('visivel', passouDoTopo);
                    barraFixa.setAttribute('aria-hidden', passouDoTopo ? 'false' : 'true');

                    if (passouDoTopo) {
                        barraFixa.removeAttribute('inert');
                    } else {
                        barraFixa.setAttribute('inert', '');
                    }

                    document.body.classList.toggle('com-barra-fixa', passouDoTopo);
                });
            },
            { threshold: 0 }
        );
        observer.observe(secaoTopo);
    }

    // 5. Perguntas frequentes (config/faq.js)
    const faqListaEl = $('faq-lista');
    if (faqListaEl && typeof faqConfig !== 'undefined' && Array.isArray(faqConfig)) {
        faqListaEl.innerHTML = '';
        faqConfig.forEach((item) => {
            const details = document.createElement('details');
            details.className = 'faq-item';

            const summary = document.createElement('summary');
            summary.textContent = item.pergunta;

            const p = document.createElement('p');
            p.textContent = item.resposta;

            details.appendChild(summary);
            details.appendChild(p);
            faqListaEl.appendChild(details);
        });
    }
});
