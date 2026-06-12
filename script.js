document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('btnInspiracao');
    const mensagemOutput = document.getElementById('mensagemSucesso');

    // Lista de frases baseadas nos argumentos da sua redação
    const frasesApoio = [
        "🌱 A tecnologia no campo transforma desafios em colheitas sustentáveis!",
        "🏛️ O apoio técnico ao produtor rural é a semente para um futuro mais verde.",
        "🛒 Consumo consciente: a nossa escolha de hoje preserva os recursos de amanhã.",
        "🌾 Unir alta produtividade e preservação ambiental é o nosso maior objetivo!"
    ];

    btn.addEventListener('click', () => {
        // Seleciona uma frase aleatória da lista
        const indiceAleatorio = Math.floor(Math.random() * frasesApoio.length);
        const fraseSelecionada = frasesApoio[indiceAleatorio];

        // Exibe a frase na tela retirando a classe 'hidden'
        mensagemOutput.textContent = fraseSelecionada;
        mensagemOutput.classList.remove('hidden');
        
        // Pequena animação de pulso no botão ao clicar
        btn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            btn.style.transform = 'scale(1)';
        }, 100);
    });
});