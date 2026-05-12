const form = document.getElementById('voluntarioForm');
const mensagem = document.getElementById('mensagem');
const contadorElemento = document.getElementById('contador');
const STORAGE_KEY = 'voluntarios';

const voluntarios = loadVoluntarios();
updateContador();

form.addEventListener('submit', event => {
    event.preventDefault();

    const novoVoluntario = coletarDadosDoFormulario();
    const erro = validarVoluntario(novoVoluntario);

    if (erro) {
        exibirMensagem(erro, 'error');
        return;
    }

    voluntarios.push({
        ...novoVoluntario,
        registradoEm: new Date().toISOString()
    });

    salvarVoluntarios(voluntarios);
    updateContador();
    exibirMensagem(`Obrigado por participar, ${novoVoluntario.nome}!`, 'success');
    form.reset();
    form.querySelector('#nome').focus();
});

function loadVoluntarios() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch (error) {
        console.error('Erro ao carregar voluntários:', error);
        return [];
    }
}

function salvarVoluntarios(lista) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
}

function coletarDadosDoFormulario() {
    return {
        nome: form.nome.value.trim(),
        idade: form.idade.value.trim(),
        email: form.email.value.trim(),
        alimento: form.alimento.value.trim()
    };
}

function validarVoluntario(voluntario) {
    if (!voluntario.nome || voluntario.nome.length < 3) {
        return 'Informe seu nome completo.';
    }

    if (!voluntario.idade || Number(voluntario.idade) < 12) {
        return 'Informe uma idade válida (mínimo 12 anos).';
    }

    if (!voluntario.email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(voluntario.email)) {
        return 'Informe um e-mail válido.';
    }

    if (!voluntario.alimento || voluntario.alimento.length < 3) {
        return 'Informe o alimento que deseja doar.';
    }

    return null;
}

function updateContador() {
    contadorElemento.textContent = voluntarios.length;
}

function exibirMensagem(texto, tipo = 'success') {
    mensagem.textContent = texto;
    mensagem.className = tipo;

    if (tipo === 'success') {
        mensagem.style.color = '#16a34a';
    } else {
        mensagem.style.color = '#b91c1c';
    }

    setTimeout(() => {
        mensagem.textContent = '';
    }, 4000);
}
