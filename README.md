# O Código da Prosperidade

Landing page de vendas e autoconhecimento do projeto **O Código da Prosperidade**.

## Tecnologias e Escolhas
- **HTML5 semântico**: Estrutura clara e acessível.
- **CSS3 puro**: Sem frameworks (como Tailwind ou Bootstrap). Utiliza variáveis CSS para padronização de cores e design responsivo (Mobile First).
- **JavaScript ES6 puro**: Scripts comuns (sem `type="module"`), permitindo abrir o projeto diretamente no navegador (`file://`) sem necessidade de servidor local.
- **Tipografia (Google Fonts)**: 
  - *Playfair Display* (serifada elegante) para títulos e destaques.
  - *Inter* (sem serifa) para os textos do corpo, garantindo alta legibilidade e contraste adequado (WCAG AA).

## Estrutura de Arquivos e Finalidade
- `index.html`: Página principal contendo a recepção em vídeo, o quiz interativo de 7 perguntas, a exibição do perfil predominante e a seção "Sobre quem criou".
- `oferta.html`: Página de vendas com o vídeo de fechamento, apresentação dos produtos (Volume 1, Volume 2 e Pacote Completo), garantia e informações legais.
- `css/estilo.css`: Folha de estilos centralizada (cores, tipografia, layout responsivo, animações sutis).
- `js/quiz.js`: Lógica de navegação do quiz, cálculo de perfil, desempate e salvamento no `localStorage`.
- `js/oferta.js`: Lógica de exibição do perfil salvo, estados dos botões de compra, cálculo automático de economia e destaques por perfil.
- `config/produtos.js`: Centralizador de preços, descrições, status e links de checkout dos e-books.
- `config/vendedor.js`: Dados cadastrais do vendedor e texto da seção "Sobre quem criou".
- `materiais-privados/`: Pasta protegida contendo os arquivos PDF originais. **Atenção:** Esta pasta e seus arquivos estão listados no `.gitignore` e **nunca** devem ser publicados em servidores públicos ou repositórios abertos, pois qualquer pessoa com o link conseguiria baixá-los diretamente.

## Como Executar
Basta abrir o arquivo `index.html` diretamente em qualquer navegador web moderno (Chrome, Firefox, Edge, Safari).

## Como Alterar Preços e Links
Edite o arquivo `config/produtos.js`. Nele você encontra todos os valores, descrições, status de disponibilidade (`disponivel` ou `em_breve`) e links de checkout de forma centralizada.

## Como Fazer Commits (Git)
Para registrar alterações no versionamento local:
```bash
git status
git add .
git commit -m "descrição clara da alteração em português"
```
