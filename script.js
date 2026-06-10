/*
  COLOQUE OS LINKS DOS JOGOS AQUI.
  Troque somente o que esta dentro das aspas.

  Exemplo:
  quiz: "https://site-da-pessoa.com"
*/
const linksDosJogos = {
    quiz: "https://merry-treacle-727dc3.netlify.app/",
    labirinto: "https://cute-beijinho-372170.netlify.app/",
    eco: "https://spiffy-rugelach-0f95c1.netlify.app/",
    memoria: "https://mellow-pithivier-0a980d.netlify.app/",
    space: "https://superb-blini-f25780.netlify.app/"
};

const jogosDestaque = [{
        id: "quiz",
        titulo: "Merry treacle",
        genero: "Raciocinio",
        descricao: "Responda perguntas rapidas e avance no desafio."
    },
    {
        id: "labirinto",
        titulo: "Cute beijinho",
        genero: "Acao",
        descricao: "Entre no desafio e tente chegar ate o final."
    },
    {
        id: "eco",
        titulo: "Bob Esponja",
        genero: "Educativo",
        descricao: "Jogue, aprenda e complete o desafio."
    },
    {
        id: "memoria",
        titulo: "Branca de Neve",
        genero: "Raciocinio",
        descricao: "Use atencao e memoria para vencer."
    },
    {
        id: "space",
        titulo: "Sapinho e Frutinhas",
        genero: "Educativo",
        descricao: "Resolva o desafio e avance no jogo."
    }
];

const heroGame = document.querySelector("#heroGame");
const heroGenre = document.querySelector("#heroGenre");
const spotlightTitle = document.querySelector("#spotlightTitle");
const spotlightText = document.querySelector("#spotlightText");
const spotlightLink = document.querySelector("#spotlightLink");
const controlDots = document.querySelectorAll(".control-dot");
const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".game-card");
const toast = document.querySelector("#toast");

let destaqueAtual = 0;
let tempoDoDestaque;

function pegarLink(idDoJogo) {
    return linksDosJogos[idDoJogo] || "#";
}

function mostrarAviso(texto) {
    if (!toast) return;

    toast.textContent = texto;
    toast.classList.add("is-visible");

    setTimeout(() => {
        toast.classList.remove("is-visible");
    }, 1300);
}

function colocarLinksNosBotoes() {
    document.querySelectorAll("[data-game-link]").forEach((botao) => {
        const idDoJogo = botao.dataset.gameLink;

        botao.href = pegarLink(idDoJogo);
        botao.target = "_blank";
        botao.rel = "noopener noreferrer";
    });
}

function atualizarDestaque(index) {
    if (!heroGame || !heroGenre || !spotlightTitle || !spotlightText || !spotlightLink) return;

    const jogo = jogosDestaque[index];
    destaqueAtual = index;

    heroGame.textContent = jogo.titulo;
    heroGenre.textContent = jogo.genero;
    spotlightTitle.textContent = jogo.titulo;
    spotlightText.textContent = jogo.descricao;
    spotlightLink.href = pegarLink(jogo.id);
    spotlightLink.target = "_blank";
    spotlightLink.rel = "noopener noreferrer";

    controlDots.forEach((dot) => {
        dot.classList.toggle("is-active", Number(dot.dataset.hero) === index);
    });
}

function iniciarDestaqueAutomatico() {
    if (!controlDots.length || !heroGame) return;

    clearInterval(tempoDoDestaque);
    tempoDoDestaque = setInterval(() => {
        atualizarDestaque((destaqueAtual + 1) % jogosDestaque.length);
    }, 3600);
}

controlDots.forEach((dot) => {
    dot.addEventListener("click", () => {
        atualizarDestaque(Number(dot.dataset.hero));
        iniciarDestaqueAutomatico();
    });
});

filters.forEach((filter) => {
    filter.addEventListener("click", () => {
        const categoria = filter.dataset.filter;

        filters.forEach((item) => item.classList.remove("is-active"));
        filter.classList.add("is-active");

        cards.forEach((card) => {
            const mostrar = categoria === "todos" || card.dataset.category === categoria;
            card.classList.toggle("is-hidden", !mostrar);
        });
    });
});

cards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
        if (!spotlightTitle || !spotlightText || !spotlightLink) return;

        spotlightTitle.textContent = card.dataset.title;
        spotlightText.textContent = card.dataset.description;
        spotlightLink.href = pegarLink(card.dataset.game);
    });
});

document.querySelectorAll(".game-card a, #spotlightLink").forEach((link) => {
    link.addEventListener("click", () => {
        const card = link.closest(".game-card");
        let nomeDoJogo = "jogo";

        if (card) {
            nomeDoJogo = card.dataset.title;
        } else if (spotlightTitle) {
            nomeDoJogo = spotlightTitle.textContent;
        }

        mostrarAviso("Abrindo " + nomeDoJogo);
    });
});

colocarLinksNosBotoes();
atualizarDestaque(0);
iniciarDestaqueAutomatico();
