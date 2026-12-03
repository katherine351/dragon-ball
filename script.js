const form = document.getElementById('form-busca');
const campoNome = document.getElementById('nome');
const status = document.getElementById('status');
const resultado = document.getElementById('resultado');

function criarCard(personagem) {
    const card = document.createElement('article');
    card.className = 'card';

    const imagem = document.createElement('img');
    imagem.src = personagem.image;
    imagem.alt = personagem.name;

    const nome = document.createElement('h2');
    nome.textContent = personagem.name;

    const raca = document.createElement('p');
    raca.textContent = 'Raça: ' + personagem.race;

    const ki = document.createElement('p');
    ki.textContent = 'Ki: ' + personagem.ki;

    card.appendChild(imagem);
    card.appendChild(nome);
    card.appendChild(raca);
    card.appendChild(ki);

    resultado.appendChild(card);
}

form.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const termo = campoNome.value.trim();

    resultado.replaceChildren();

    if (termo === '') {
        status.textContent = 'Digite o nome de um personagem.';
        return;
    }

    const url = 'https://dragonball-api.com/api/characters';

    status.textContent = 'Buscando personagens...';

    try {
        const resposta = await axios.get(url, {
            params: {
                name: termo
            }
        });

        let personagens = resposta.data;

        if (personagens.items) {
            personagens = personagens.items;
        }

        if (!Array.isArray(personagens)) {
            personagens = [personagens];
        }

        if (personagens.length === 0) {
            status.textContent = 'Nenhum personagem encontrado.';
            return;
        }

        personagens.forEach(criarCard);

        status.textContent = personagens.length + ' personagem(ns) encontrado(s).';

    } catch (erro) {
        console.log(erro);
        status.textContent = 'Erro ao consultar a API.';
    }
});

