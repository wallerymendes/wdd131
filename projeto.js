
// MENU DE NAVEGAÇÃO

const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector(".navigation");

if (menuButton && navigation) {

    menuButton.addEventListener("click", () => {

        navigation.classList.toggle("open");

        const menuAberto = navigation.classList.contains("open");

        menuButton.setAttribute("aria-expanded", menuAberto);

        menuButton.setAttribute(
        `aria-label`,
        `${menuAberto ? "Fechar" : "Abrir"} menu de navegação`
);
        

    });

}


// ANO ATUAL NO RODAPÉ

const currentYear = document.querySelector("#current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}



// FORMULÁRIO DE PARTICIPAÇÃO

const participateForm = document.querySelector("#participate-form");

if (participateForm) {

    participateForm.addEventListener("submit", (event) => {

        event.preventDefault();

        if (!participateForm.checkValidity()) {
            participateForm.reportValidity();
            return;
        }

        let totalInscricoes = Number(
            localStorage.getItem("totalInscricoes") || 0
        );

        totalInscricoes++;

        localStorage.setItem("totalInscricoes", totalInscricoes);

        window.location.href = "confirmacao.html";

    });

}


// CONTADOR DA PÁGINA DE CONFIRMAÇÃO

const contador = document.querySelector("#contador");

if (contador) {

    const totalInscricoes = Number(
        localStorage.getItem("totalInscricoes") || 0
    );

    contador.textContent = totalInscricoes;

}


// LIVROS DAS EDIÇÕES ANTERIORES

const livros = [
    {
        titulo: "O Clube do Crime das Quintas-Feiras",
        autor: "Richard Osman",
        genero: "Policial e mistério",
        imagem: "imagens/livro-1.jpg",
        descricao: "Capa do livro O Clube do Crime das Quintas-Feiras"
    },
    {
        titulo: "A Menina da Montanha",
        autor: "Tara Westover",
        genero: "Memórias e autobiografia",
        imagem: "imagens/livro-2.jpg",
        descricao: "Capa do livro A Menina da Montanha"
    },
    {
        titulo: "O Peso do Pássaro Morto",
        autor: "Aline Bei",
        genero: "Romance contemporâneo",
        imagem: "imagens/livro-3.jpg",
        descricao: "Capa do livro O Peso do Pássaro Morto"
    },
    {
        titulo: "A Amiga Genial",
        autor: "Elena Ferrante",
        genero: "Romance",
        imagem: "imagens/livro-4.jpg",
        descricao: "Capa do livro A Amiga Genial"
    },
    {
        titulo: "Mansfield Park",
        autor: "Jane Austen",
        genero: "Romance clássico",
        imagem: "imagens/livro-5.jpg",
        descricao: "Capa do livro Mansfield Park"
    },
    {
        titulo: "Uma Segunda Chance",
        autor: "Colleen Hoover",
        genero: "Romance contemporâneo",
        imagem: "imagens/livro-6.jpg",
        descricao: "Capa do livro Uma Segunda Chance"
    }
];

// EXIBIR LIVROS NA PÁGINA

function exibirLivros(listaLivros) {

    const booksContainer = document.querySelector("#books-container");

    if (booksContainer) {

        listaLivros.forEach((livro) => {

            const card = document.createElement("article");

            card.classList.add("book-card");

            card.innerHTML = `
                <h2>${livro.titulo}</h2>

                <p><strong>Autor:</strong> ${livro.autor}</p>

                <p><strong>Gênero:</strong> ${livro.genero}</p>

                <img
                    src="${livro.imagem}"
                    alt="${livro.descricao}"
                    loading="lazy">
            `;

            booksContainer.appendChild(card);

        });

    }

}

// CHAMAR A FUNÇÃO
exibirLivros(livros);

// CONTAR LIVROS CADASTRADOS

function contarLivros(listaLivros) {

    const totalLivros = listaLivros.length;

    console.log(`Total de livros cadastrados: ${totalLivros}`);

}

contarLivros(livros);

// FILTRAR LIVROS DE ROMANCE

function filtrarRomances(listaLivros) {

    const romances = listaLivros.filter((livro) =>
        livro.genero.includes("Romance")
    );

    console.log(`Livros de romance encontrados: ${romances.length}`);

}

filtrarRomances(livros);