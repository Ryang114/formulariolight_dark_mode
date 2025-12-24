// Seleciona o elemento do ícone (lua) pelo seu ID para podermos manipular ele
const mode = document.getElementById('mode_icon');

// Adiciona um "ouvinte de eventos" que espera pelo clique no ícone
mode.addEventListener('click', () => {
    // Seleciona o formulário pelo ID para podermos mudar a classe dele
    const form = document.getElementById('login_form');

    // Verifica se o ícone atual contém a classe 'fa-moon' (lua)
    if (mode.classList.contains('fa-moon')) {
        // Se for lua, remove a lua e adiciona o sol
        mode.classList.remove('fa-moon');
        mode.classList.add('fa-sun');

        // Adiciona a classe 'dark' ao formulário (ativando o CSS do modo escuro)
        form.classList.add('dark');
        // O return encerra a função aqui, para não executar o código abaixo
        return;
    }

    // Se não entrou no if (ou seja, era sol), volta a ser lua
    mode.classList.add('fa-moon');
    mode.classList.remove('fa-sun');

    // Remove a classe 'dark' do formulário (voltando ao modo claro)
    form.classList.remove('dark');

});