# ✈️ Buenas Viagens! - Projeto de Tecnologias da Internet

Este repositório contém a entrega da atividade prática de desenvolvimento front-end para a disciplina de **Tecnologias da Internet**. O projeto consiste em um site institucional moderno, responsivo e interativo para uma agência de viagens fictícia especializada em destinos europeus, chamada **Buenas Viagens!**.

---

## 🎨 Protótipo no Figma

O design de interface, a escolha da paleta de cores e o planejamento visual da aplicação foram criados e estruturados no Figma:
*   🔗 **[Acessar Protótipo no Figma](https://www.figma.com/design/g2D3QyWumlELi4VcGqSxYu/Buenas-Viagens---Recria%C3%A7%C3%A3o-do-Site?node-id=0-1&t=QqiICLQdCPRs7Mmj-1)**

---

## 📌 Sobre o Projeto

O objetivo principal desta atividade é demonstrar o domínio sobre as tecnologias essenciais da Web: **HTML5 semântico**, **CSS3 moderno (Vanilla)** e **JavaScript assíncrono/interativo (ES6+)**. 

O site foi projetado seguindo as melhores práticas de design de interfaces modernas, incorporando conceitos de *glassmorphism*, micro-interações, efeitos de transição suaves e responsividade total (adaptando-se a dispositivos móveis, tablets e computadores de mesa).

---

## 🎨 Funcionalidades e Recursos Visuais

### 1. Cabeçalho Dinâmico (Header)
*   **Efeito Blur / Glassmorphism:** Quando o usuário rola a página (`scrollY > 80px`), o cabeçalho transiciona de transparente para um fundo semi-transparente escuro com efeito de desfoque (`backdrop-filter: blur`), garantindo melhor contraste e leitura.
*   **Menu Responsivo (Hambúrguer):** Em dispositivos móveis, o menu clássico de navegação é ocultado e um botão hambúrguer animado é exibido. Ao clicar, o menu surge lateralmente com transição suave.
*   **Fechamento Automático:** Ao clicar em qualquer link de seção no menu móvel, ele se fecha automaticamente facilitando a navegação.

### 2. Seção Principal (Hero & Buscador)
*   **Imagem de Fundo e Overlay:** Uma imagem imersiva de alta qualidade com uma camada de sombreamento escuro para destacar o título principal em letras maiúsculas.
*   **Widget de Busca:** Um formulário elegante e integrado com inputs estilizados para Destino, Data de Partida e Data de Retorno. O formulário possui validação nativa e tratamento no JavaScript.

### 3. Animação de Scroll Reveal
*   **Intersection Observer API:** Em vez de depender de bibliotecas pesadas externas, o site utiliza a API nativa do navegador para monitorar o scroll. Os elementos com a classe `.reveal` ganham a classe `.visible` (ativando animações CSS de fade-in e subida) apenas quando entram na área de visualização do usuário.

### 4. Galeria de Imagens e Cartões de Destinos
*   **Grade de Imagens Responsiva:** A seção introdutória possui uma galeria em grid de fotos de viajantes com efeito de carregamento lento (`lazy loading`) para otimização de performance.
*   **Cards de Destinos Europeus:** Apresentação de 6 cidades populares (Barcelona, Porto, Milão, Londres, Lauterbrunnen, Paris). Os cards contam com:
    *   Efeito de *zoom* suave na imagem ao passar o mouse (*hover*).
    *   Preço em destaque e comparação com o preço original.
    *   Layout flexível e adaptável usando CSS Grid.

### 5. Formulários Interativos
*   **Buscador de Viagens:** O formulário da seção Hero captura a intenção do usuário e exibe um alerta dinâmico com os dados preenchidos.
*   **Inscrição de Newsletter:** Localizado no rodapé, o formulário valida o endereço de e-mail e fornece feedback instantâneo ao usuário após o envio com `preventDefault`.

---

## 🛠️ Tecnologias Utilizadas

### **HTML5**
*   Uso rigoroso de tags semânticas para melhor acessibilidade e SEO (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`).
*   Atributos de acessibilidade (`aria-label` para o botão hambúrguer).
*   Imagens otimizadas com o atributo `loading="lazy"`.

### **CSS3**
*   **CSS Grid & Flexbox:** Utilizados estrategicamente para estruturar os alinhamentos e grades de cards de forma flexível e fluida.
*   **Design Responsivo:** Media queries personalizadas para garantir que a navegação e a diagramação fiquem perfeita em qualquer tamanho de tela.
*   **Variáveis CSS (Custom Properties):** (Opcional se definido no style.css) para facilitar a manutenção de cores e temas.
*   **Transições e Transformações:** Efeitos suaves de *hover* em botões, links e cards.

### **JavaScript (ES6+)**
*   **Manipulação da DOM:** Seleção e alteração dinâmica de classes, estilos e elementos da página.
*   **Escuta de Eventos (Event Listeners):** Monitoramento de cliques, rolagens de tela (`scroll`) e submissão de formulários (`submit`).
*   **API IntersectionObserver:** Utilizada para implementar o efeito de revelação de conteúdo sob demanda, reduzindo o processamento e melhorando a fluidez da rolagem.
*   **Smooth Scroll nativo:** Navegação interna suave ao clicar nos links do menu que apontam para âncoras na mesma página.

---

## 📁 Estrutura de Arquivos

```text
site_viagens/
│
├── index.html       # Estrutura HTML5 da página (Landing Page principal)
├── style.css        # Folha de estilos CSS contendo design, responsividade e animações
├── script.js        # Lógica de interatividade (Menu, Scroll Reveal, Form)
│
├── img/             # Pasta contendo imagens e ícones locais do projeto
│   ├── barcelona.png
│   ├── porto.png
│   ├── milan.png
│   ├── london.png
│   ├── lauterbrunnen.png
│   ├── paris.png
│   ├── hero.png
│   └── (outras imagens de suporte...)
│
└── read.me          # Este arquivo de documentação técnica
```

---

## 🚀 Como Executar o Projeto

Como o projeto foi desenvolvido inteiramente com tecnologias nativas do navegador (Front-End Estático), ele não necessita de etapas de compilação ou servidores complexos.

### Método 1: Abertura Direta
1. Faça o download ou clone esta pasta do projeto.
2. Localize o arquivo `index.html` na raiz do diretório.
3. Dê um clique duplo no arquivo ou abra-o diretamente utilizando qualquer navegador moderno (Chrome, Edge, Firefox, Safari).

### Método 2: Servidor Local (Recomendado para Desenvolvimento)
Para uma experiência ideal com atualização automática da página:
1. Abra a pasta do projeto no **Visual Studio Code**.
2. Instale a extensão **Live Server**.
3. Clique com o botão direito no arquivo `index.html` e selecione **"Open with Live Server"**.

---

## 👥 Identificação dos Integrantes (Trabalho Acadêmico)

*Substitua as informações abaixo com os dados do seu grupo:*

*   **Curso:** [Nome do Curso, ex: Engenharia de Software / Análise e Desenvolvimento de Sistemas]
*   **Disciplina:** Tecnologias da Internet
*   **Professor(a):** [Nome do Professor(a)]
*   **Integrantes do Grupo:**
    *   [Nome do Aluno 1] - RA: [00000000]
    *   [Nome do Aluno 2] - RA: [00000000]
    *   [Nome do Aluno 3] - RA: [00000000]
