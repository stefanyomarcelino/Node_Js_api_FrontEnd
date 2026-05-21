//RECEBIMENTO DE DADOS DA OUTRA PASTA DA CONECXÃO DO SQL
const resultado = document.querySelector("#resultado"); //pegar o resultado(div) criado no html
const btnSave = document.querySelector("#btnSave");
const btnOpenModal = document.querySelector("#btnOpenModal");
const btnAtualizar = document.querySelector("#btnAtualizar");
const btnCancelar = document.querySelector("#btnCancelar");
const modalFormCadastro = document.querySelector("#modalFormCadastro");
const inputName = document.querySelector('input[id="nome"]');
const inputEmail = document.querySelector('input[id="email"]');
const inputTelefone = document.querySelector('input[id="telefone"]');
const inputCidade = document.querySelector('input[id="cidade"]');
const inputEstado = document.querySelector('input[id="estado"]');
const message = document.querySelector("#message");

const api = "http://localhost:4000/";  //dados do sql da outra pasta
console.log(api + "clientes")

const loadData = async () => {
// res = resposta
    const res = await fetch(api + "clientes"); //trazer as informaçoes da outra pasta q teve a conecxão com o sql
    const data = await res.json();

    return data; //retorna o dado do res.json
// API criada no chrome so abrir inspecionar
};

loadData();

const showdata = async () => {
    const getALLClientes = await loadData (); // variavel para pegar todos os clientes

    const showClientes = getALLClientes
    .map((cliente) => {
        const dataFormatada = new Date(cliente.data_cadastro).toLocaleDateString(
        "pt-BR",
        );
        return `
        <div class="row">
            <div class="col">${cliente.nome}</div>
            <div class="col">${cliente.email}</div>
            <div class="col">${cliente.telefone}</div>
            <div class="col">${cliente.cidade}</div>
            <div class="col">${cliente.estado}</div>
            <div class="col">${dataFormatada}</div>
            <div>
                <button>Editar</button>
                <button>Deletar</button>
            </div>
        </div>
        `;
    })
    .join("");

    resultado.innerHTML = showClientes  //precisa ser mostrado no HTML
};

btnSave.addEventListener("click", async (e) => {
    e.preventDefault();

    const clienteData = {
    nome: inputName.value,
    email: inputEmail.value,
    telefone: inputTelefone.value,
    cidade: inputCidade.value,
    estado: inputEstado.value,
    };

    const result = await fetch(api + "clientes", {
    method: "POST",
    headers: {
        "Content-Type": "application/json",
    },
    body: JSON.stringify(clienteData),
    });

    body: JSON.stringify(clienteData)


    const res = await result.json();

    message.innerHTML = `<div>${res.message}</div>`; 

    inputName.value = ""; //Limpar os campo quando for cadastrar
    inputEmail.value = ""; //Limpar os campo quando for cadastrar
    inputTelefone.value = ""; //Limpar os campo quando for cadastrar
    inputCidade.value = ""; //Limpar os campo quando for cadastrar
    inputEstado.value = ""; //Limpar os campo quando for cadastrar



    setTimeout(() => {  // faz o MODAL sumir quando cadastrado
            modalFormCadastro.classList.add("hide-modal");
    modalFormCadastro.classList.remove("show-modal");
    },3000) 
});






btnOpenModal.addEventListener("click", () => {
    modalFormCadastro.classList.remove("hide-modal");
    modalFormCadastro.classList.add("show-modal");
});

btnCancelar.addEventListener("click", (e) => {
    e.preventDefault();
    modalFormCadastro.classList.add("hide-modal");
    modalFormCadastro.classList.remove("show-modal");
});

showdata();