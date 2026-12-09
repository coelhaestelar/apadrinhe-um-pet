// ===============================
// PATINHAS ACOLHIDAS
// ===============================

// Guarda todas as as patinhas escolhidas


// ===============================
// CADASTRO DOS ANIMAIS
// ===============================

const animais = [
    { id: "agatha", nome: "Ágatha", especie: "Gato", foto: "assets/img/pets/agatha.webp" },
    { id: "alfredo", nome: "Alfredo", especie: "Cachorro", foto: "assets/img/pets/alfredo.webp" },
    { id: "amelia", nome: "Amélia", especie: "Gato", foto: "assets/img/pets/amelia.webp" },
    { id: "angel", nome: "Angel", especie: "Gato", foto: "assets/img/pets/angel.webp" },
    { id: "baruk", nome: "Baruk", especie: "Cachorro", foto: "assets/img/pets/baruk.webp" },
    { id: "bento", nome: "Bento", especie: "Gato", foto: "assets/img/pets/bento.webp" },
    { id: "berenice", nome: "Berenice", especie: "Cachorro", foto: "assets/img/pets/berenice.webp" },
    { id: "bernadete", nome: "Bernadete", especie: "Cachorro", foto: "assets/img/pets/Bernadete.webp" },
    { id: "black", nome: "Black", especie: "Gato", foto: "assets/img/pets/black.webp" },
    { id: "bob", nome: "Bob", especie: "Cachorro", foto: "assets/img/pets/bob.webp" },
    { id: "bolt", nome: "Bolt", especie: "Cachorro", foto: "assets/img/pets/bolt.webp" },
    { id: "canela-gato", nome: "Canela", especie: "Gato", foto: "assets/img/pets/canela-gato.webp" },
    { id: "canela-cachorro", nome: "Canela", especie: "Cachorro", foto: "assets/img/pets/canela-cachorro.webp" },
    { id: "carlos-daniel-cachorro-1", nome: "Carlos Daniel", especie: "Cachorro", foto: "assets/img/pets/carlos-daniel-cachorro-1.webp" },
    { id: "carlos-daniel-cachorro-2", nome: "Carlos Daniel", especie: "Cachorro", foto: "assets/img/pets/carlos-daniel-cachorro-2.webp" },
    { id: "carmela", nome: "Carmela", especie: "Cachorro", foto: "assets/img/pets/carmela.webp" },
    { id: "cristal-gato", nome: "Cristal", especie: "Gato", foto: "assets/img/pets/cristal-gato.webp" },
    { id: "cristal-cachorro", nome: "Cristal", especie: "Cachorro", foto: "assets/img/pets/cristal-cachorro.webp" },
    { id: "dara", nome: "Dara", especie: "Gato", foto: "assets/img/pets/dara.webp" },
    { id: "duda", nome: "Duda", especie: "Gato", foto: "assets/img/pets/duda.webp" },
    { id: "duquesa", nome: "Duquesa", especie: "Cachorro", foto: "assets/img/pets/Duquesa.webp" },
    { id: "eros", nome: "Eros", especie: "Cachorro", foto: "assets/img/pets/eros.webp" },
    { id: "esmeralda", nome: "Esmeralda", especie: "Cachorro", foto: "assets/img/pets/esmeralda.webp" },
    { id: "furao", nome: "Furão", especie: "Cachorro", foto: "assets/img/pets/furao.webp" },
    { id: "gael", nome: "Gael", especie: "Cachorro", foto: "assets/img/pets/gael.webp" },
    { id: "jade", nome: "Jade", especie: "Cachorro", foto: "assets/img/pets/jade.webp" },
    { id: "jordan", nome: "Jordan", especie: "Cachorro", foto: "assets/img/pets/Jordan.webp" },
    { id: "juju", nome: "Juju", especie: "Gato", foto: "assets/img/pets/juju.webp" },
    { id: "leo", nome: "Léo", especie: "Cachorro", foto: "assets/img/pets/leo.webp" },
    { id: "lilica", nome: "Lilica", especie: "Gato", foto: "assets/img/pets/lilica.webp" },
    { id: "lucca", nome: "Lucca", especie: "Cachorro", foto: "assets/img/pets/lucca.webp" },
    { id: "luigi", nome: "Luigi", especie: "Cachorro", foto: "assets/img/pets/Luigi.webp" },
    { id: "luma", nome: "Luma", especie: "Cachorro", foto: "assets/img/pets/Luma.webp" },
    { id: "mabel-cachorro-1", nome: "Mabel", especie: "Cachorro", foto: "assets/img/pets/mabel-cachorro-1.webp" },
    { id: "mabel-cachorro-2", nome: "Mabel", especie: "Cachorro", foto: "assets/img/pets/mabel-cachorro-2.webp" },
    { id: "maria-vitoria", nome: "Maria Vitória", especie: "Cachorro", foto: "assets/img/pets/maria-vitoria.webp" },
    { id: "mateus", nome: "Mateus", especie: "Cachorro", foto: "assets/img/pets/mateus.webp" },
    { id: "meg", nome: "Meg", especie: "Cachorro", foto: "assets/img/pets/meg.webp" },
    { id: "mel-cachorro-1", nome: "Mel", especie: "Cachorro", foto: "assets/img/pets/mel-cachorro-1.webp" },
    { id: "mel-cachorro-2", nome: "Mel", especie: "Cachorro", foto: "assets/img/pets/mel-cachorro-2.webp" },
    { id: "mel-cachorro-3", nome: "Mel", especie: "Cachorro", foto: "assets/img/pets/mel-cachorro-3.webp" },
    { id: "nino", nome: "Nino", especie: "Cachorro", foto: "assets/img/pets/nino.webp" },
    { id: "noah", nome: "Noah", especie: "Gato", foto: "assets/img/pets/noah.webp" },
    { id: "ozzy", nome: "Ozzy", especie: "Cachorro", foto: "assets/img/pets/Ozzy.webp" },
    { id: "pandora", nome: "Pandora", especie: "Cachorro", foto: "assets/img/pets/pandora.webp" },
    { id: "pirata", nome: "Pirata", especie: "Cachorro", foto: "assets/img/pets/pirata.webp" },
    { id: "quindim", nome: "Quindim", especie: "Gato", foto: "assets/img/pets/quindim.webp" },
    { id: "romeu", nome: "Romeu", especie: "Cachorro", foto: "assets/img/pets/romeu.webp" },
    { id: "safira", nome: "Safira", especie: "Cachorro", foto: "assets/img/pets/safira.webp" },
    { id: "sansao", nome: "Sansão", especie: "Cachorro", foto: "assets/img/pets/sansao.webp" },
    { id: "ted", nome: "Ted", especie: "Cachorro", foto: "assets/img/pets/ted.webp" },
    { id: "teddy", nome: "Teddy", especie: "Cachorro", foto: "assets/img/pets/teddy.webp" },
    { id: "theo-cachorro-1", nome: "Theo", especie: "Cachorro", foto: "assets/img/pets/theo-cachorro-1.webp" },
    { id: "theo-cachorro-2", nome: "Theo", especie: "Cachorro", foto: "assets/img/pets/theo-cachorro-2.webp" },
    { id: "theo-cachorro-3", nome: "Theo", especie: "Cachorro", foto: "assets/img/pets/theo-cachorro-3.webp" },
    { id: "thor", nome: "Thor", especie: "Cachorro", foto: "assets/img/pets/Thor.webp" },
    { id: "thorzinho", nome: "Thorzinho", especie: "Cachorro", foto: "assets/img/pets/thorzinho.webp" },
    { id: "tom", nome: "Tom", especie: "Cachorro", foto: "assets/img/pets/tom.webp" }
];


// ===============================
// VITRINE DINÂMICA DOS PETS
// ===============================

const listaPets = document.getElementById("lista-pets");
const buscaPets = document.getElementById("busca-pets");
const contadorPets = document.getElementById("contador-pets");
const paginacaoPets = document.getElementById("paginacao-pets");
const botoesFiltro = document.querySelectorAll("[data-especie]");

const petsPorPagina = 12;

let paginaAtual = 1;
let especieAtual = "todos";
let buscaAtual = "";

function normalizarTexto(texto) {
    return texto
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();
}

function obterPetsFiltrados() {
    return animais.filter(animal => {
        const correspondeEspecie =
            especieAtual === "todos" ||
            animal.especie === especieAtual;

        const correspondeBusca =
            normalizarTexto(animal.nome).includes(
                normalizarTexto(buscaAtual)
            );

        return correspondeEspecie && correspondeBusca;
    });
}

function renderizarPets() {
    const petsFiltrados = obterPetsFiltrados();

    const totalPaginas = Math.ceil(
        petsFiltrados.length / petsPorPagina
    );

    if (paginaAtual > totalPaginas) {
        paginaAtual = Math.max(1, totalPaginas);
    }

    const inicio = (paginaAtual - 1) * petsPorPagina;

    const petsVisiveis = petsFiltrados.slice(
        inicio,
        inicio + petsPorPagina
    );

    listaPets.innerHTML = petsVisiveis.map(animal => `
        <div class="pet-card"
             data-pet-id="${animal.id}"
             data-pet="${animal.nome}">

        <div class="pet-foto-container">
             <img
                src="${animal.foto}"
                class="pet-foto"
                alt="${animal.nome}"
            >
        </div>

            <div class="pet-info">

                <span class="especie-pet" aria-label="${animal.especie}">
                    ${animal.especie === "Gato" ? "🐱" : "🐶"}
                </span>

                <h3>${animal.nome}</h3>

                <a href="#kits" class="botao-pet">
                    <i class="fa-solid fa-paw"></i>
                    Acolher ${animal.nome}
                </a>

            </div>
        </div>
    `).join("");

    contadorPets.textContent =
        `${petsFiltrados.length} animais encontrados`;

    renderizarPaginacao(totalPaginas);

    atualizarCards();

}

function renderizarPaginacao(totalPaginas) {
    paginacaoPets.innerHTML = "";

    if (totalPaginas <= 1) return;

    for (let pagina = 1; pagina <= totalPaginas; pagina++) {
        const botao = document.createElement("button");

        botao.textContent = pagina;
        botao.classList.toggle("pagina-ativa", pagina === paginaAtual);

        botao.addEventListener("click", () => {
            paginaAtual = pagina;
            renderizarPets();

            listaPets.scrollLeft = 0;

            document.getElementById("pets").scrollIntoView({
                behavior: "smooth"
            });
        });

        paginacaoPets.appendChild(botao);
    }
}

// Busca por nome
buscaPets.addEventListener("input", () => {
    buscaAtual = buscaPets.value;
    paginaAtual = 1;
    renderizarPets();
});

// Filtros por espécie
botoesFiltro.forEach(botao => {
    botao.addEventListener("click", () => {
        especieAtual = botao.dataset.especie;
        paginaAtual = 1;

        botoesFiltro.forEach(filtro => {
            filtro.classList.remove("filtro-ativo");
        });

        botao.classList.add("filtro-ativo");

        renderizarPets();
    });
});

// Guarda todos os animais escolhidos
const acolhidos = [];

// Guarda qual patinha está sendo configurada agora
let patinhaAtiva = null;

// Exibe a primeira página
renderizarPets();

// Botões
const botoesKits = document.querySelectorAll(".botao-kit");
const botaoFinalizar = document.querySelector("#botao-finalizar");


// ===============================
// ATUALIZA OS CARDS DOS PETS
// ===============================

function atualizarCards() {

    const cards = document.querySelectorAll(".pet-card");

    cards.forEach(card => {

        const idPet = card.dataset.petId;

        const animal = animais.find(item => item.id === idPet);

        const botao = card.querySelector(".botao-pet");

        const petSelecionado = acolhidos.find(item => item.id === idPet);

        if (petSelecionado) {

            card.classList.add("selecionado");

            if (patinhaAtiva === idPet) {

                botao.textContent = "💛 Acolhendo agora";

            } else {

                botao.textContent = "✏️ Editar acolhimento";

            }

        } else {

            card.classList.remove("selecionado");

            botao.textContent = `💙 Acolher ${animal.nome}`;

        }

    });

}



// ===============================
// ATUALIZA O RESUMO
// ===============================

function atualizarResumo() {

    const textoResumo = document.querySelector("#texto-resumo");

    const escolhidos = acolhidos.filter(item => item.kit !== null);

    if (escolhidos.length === 0) {
        textoResumo.innerHTML = "Ainda falta escolher um pet e um kit.";
        return;
    }

    const lista = escolhidos.map(item => {

        return `
            <div class="linha-resumo">
                <span class="pet-resumo">
                    <strong>${item.pet}</strong>
                    <small>${item.especie}</small>
                </span>

                <span class="kit-resumo">${item.kit}</span>

                <strong class="valor-item">R$ ${item.valor},00</strong>
            </div>
        `;

    });

    const total = escolhidos.reduce((soma, item) => {
        return soma + item.valor;
    }, 0);

    textoResumo.innerHTML = `
        <div class="tabela-resumo">
            <div class="cabecalho-resumo">
                <span>Pet</span>
                <span>Sacolinha</span>
                <span>Valor</span>
            </div>

            ${lista.join("")}
        </div>

        <hr class="divisor-resumo">

        <div class="total-doacao">
            💙 Total da doação: <strong>R$ ${total},00</strong>
        </div>
    `;

}




// ===============================
// CLIQUE NOS PETS
// ===============================

listaPets.addEventListener("click", function (evento) {

    const botao = evento.target.closest(".botao-pet");

    if (!botao) return;

    evento.preventDefault();

    const card = botao.closest(".pet-card");

    const idPet = card.dataset.petId;

    const animal = animais.find(item => item.id === idPet);

    if (!animal) return;

    patinhaAtiva = idPet;

    console.log("Patinha ativa:", patinhaAtiva);

    const jaExiste = acolhidos.find(item => item.id === idPet);

    if (!jaExiste) {

        acolhidos.push({

            id: idPet,
            pet: animal.nome,
            especie: animal.especie,
            kit: null,
            valor: 0

        });

    }

    atualizarCards();

    console.table(acolhidos);

    document.getElementById("kits").scrollIntoView({
    behavior: "smooth"
    });

});



// ===============================
// CLIQUE NOS KITS
// ===============================

botoesKits.forEach(botao => {

    botao.addEventListener("click", function () {

        const card = botao.closest(".kit-card");
        const nomeKit = card.dataset.kit;
        const valorKit = Number(card.dataset.valor);

        const petSelecionado = acolhidos.find(item => item.id === patinhaAtiva);

        if (petSelecionado) {

            petSelecionado.kit = nomeKit;
            petSelecionado.valor = valorKit;

            // Atualiza o visual dos botões
            botoesKits.forEach(outroBotao => {
                outroBotao.textContent = "Quero esta sacolinha";
                outroBotao.classList.remove("kit-selecionado");
            });

            botao.textContent = "✓ Sacolinha escolhida!";
            botao.classList.add("kit-selecionado");

            atualizarResumo();

        }

        console.log("Objeto atualizado:");
        console.table(acolhidos);

        console.log("Kit:", nomeKit);
        console.log("Valor:", valorKit);
        console.log("Patinha ativa:", patinhaAtiva);

    });

});


botaoFinalizar.addEventListener("click", () => {

    const escolhidos = acolhidos.filter(item => item.kit !== null);

    if (escolhidos.length === 0) {

        alert("Escolha pelo menos um pet e um kit!");
        return;

    }

    const total = escolhidos.reduce(
    (soma, item) => soma + item.valor,
    0
);

    let mensagem = `Olá! 

Acabei de fazer uma doação para a campanha *Apadrinhe um Pet*, da Villa Puppy com o Cantinho dos Fofuchos.

Escolhi aquecer as patinhas de:

`;

    escolhidos.forEach(item => {

        mensagem += ` ${item.pet} — ${item.especie}\n`;
        mensagem += ` - ${item.kit}\n`;
        mensagem += ` - R$ ${item.valor}\n\n`;

    });

    mensagem += ` *Valor total da doação: R$ ${total},00*

Segue meu comprovante:`;

    window.open(
        `https://wa.me/5511917411212?text=${encodeURIComponent(mensagem)}`,
        "_blank"
    );

});


const botaoCopiar = document.getElementById("copiar-pix");

botaoCopiar.addEventListener("click", async () => {

    const chavePix = "48.641.769/0001-15";

    try {

        await navigator.clipboard.writeText(chavePix);

        botaoCopiar.textContent = "✅ Chave copiada!";

        botaoCopiar.style.background = "#25D366";

        setTimeout(() => {

            botaoCopiar.textContent = "📋 Copiar chave Pix";

            botaoCopiar.style.background = "";

        }, 2500);

    } catch (erro) {

        alert("Não foi possível copiar a chave Pix.");

    }

});   // ← O addEventListener do Pix termina AQUI



// ===============================
// BOTÃO VOLTAR AOS PETS
// ===============================

const botaoVoltar = document.getElementById("voltar-pets");

const secaoPets = document.getElementById("pets");

window.addEventListener("scroll", () => {

    const saiuDaTela = secaoPets.getBoundingClientRect().bottom < 0;

    if(saiuDaTela){

        botaoVoltar.classList.add("mostrar");

    }else{

        botaoVoltar.classList.remove("mostrar");

    }

});

botaoVoltar.addEventListener("click", () => {

    secaoPets.scrollIntoView({

        behavior: "smooth"

    });

});