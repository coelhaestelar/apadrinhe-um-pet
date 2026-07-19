// ===============================
// PATINHAS ACOLHIDAS
// ===============================

// Guarda todas as as patinhas escolhidas
const acolhidos = [];

// Guarda qual patinha está sendo configurada agora
let patinhaAtiva = null;

// Botões
const botoesPets = document.querySelectorAll(".botao-pet");
const botoesKits = document.querySelectorAll(".botao-kit");
const botaoFinalizar = document.querySelector("#botao-finalizar");


// ===============================
// ATUALIZA OS CARDS DOS PETS
// ===============================

function atualizarCards() {

    const cards = document.querySelectorAll(".pet-card");

    cards.forEach(card => {

        const nomePet = card.dataset.pet;

        const botao = card.querySelector(".botao-pet");

        const petSelecionado = acolhidos.find(item => item.pet === nomePet);

        if (petSelecionado) {

            card.classList.add("selecionado");

            if (patinhaAtiva === nomePet) {

                botao.textContent = "💛 Acolhendo agora";

            } else {

                botao.textContent = "✏️ Editar acolhimento";

            }

        } else {

            card.classList.remove("selecionado");

            botao.textContent = `💙 Acolher ${nomePet}`;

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
    <div class="item-resumo">

    <strong> ${item.pet}</strong>

    <div class="linha-kit">
        <span>${item.kit}</span>
    </div>

</div>
`;

});

    const total = escolhidos.reduce((soma, item) => {

    return soma + item.valor;

}, 0);

    textoResumo.innerHTML = `
    ${lista.join("")}

    <hr class="divisor-resumo">

<div class="total-doacao">

    💙 Total da doação: <strong>R$ ${total},00</strong>

</div>
`;

}


// ===============================
// CLIQUE NOS PETS
// ===============================

botoesPets.forEach(botao => {

    botao.addEventListener("click", function () {

        const card = botao.closest(".pet-card");

        const nomePet = card.dataset.pet;

        patinhaAtiva = nomePet;

        console.log("Patinha ativa:", patinhaAtiva);

        const jaExiste = acolhidos.find(item => item.pet === nomePet);

        if (!jaExiste) {

            acolhidos.push({

                pet: nomePet,
                kit: null,
                valor: 0

            });

        }

        atualizarCards();

        console.table(acolhidos);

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

        const petSelecionado = acolhidos.find(item => item.pet === patinhaAtiva);

        if (petSelecionado) {

            petSelecionado.kit = nomeKit;

            petSelecionado.valor = valorKit;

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

Acabei de fazer uma doação para o *Projeto Patinhas Quentinhas*.

Escolhi aquecer as patinhas de:

`;

    escolhidos.forEach(item => {

        mensagem += ` ${item.pet}\n`;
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