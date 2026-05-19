// 1. Nossa "Base de Dados" (Array de Objetos)
const carros = [
    {
        id: "fiat-mobi-2023",
        nome: "Fiat Mobi 2023",
        descricao: "Compacto e econômico, perfeito para a rotina urbana.",
        imagem: "assets/fiat_mobi_2023.jpg",
        detalhes: [
            {nome: "Motor", valor: "1.0 Flex 3 cilindros"},
            {nome: "Consumo", valor: "até 13,9 km/l na cidade"},
            {nome: "Portas", valor: "4"},
            {nome: "Transmissão", valor: "Manual 5 marchas"},
            {nome: "Preço", valor: "A partir de R$ 65.990"},
            {nome: "Segurança", valor: "ABS, airbag duplo frontal"},
            {nome: "Dimensões", valor: "3.995 mm x 1.685 mm x 1.505 mm"},
            {nome: "Equipamentos", valor: "Ar condicionado, direção hidráulica, vidros elétricos dianteiros"}
        ]
    },
    {
        id: "renault-stepway-zen-1.0",
        nome: "Renault Stepway Zen 1.0",
        descricao: "Versátil e pronto para a família, com visual aventureiro.",
        imagem: "assets/renault_stepway_zen_1.0_2023.jpg",
        detalhes: [
            {nome: "Motor", valor: "1.0 SCe 3 cilindros"},
            {nome: "Consumo", valor: "até 12,7 km/l na estrada"},
            {nome: "Portas", valor: "4"},
            {nome: "Transmissão", valor: "Manual 5 marchas"},
            {nome: "Preço", valor: "A partir de R$ 72.490"},
            {nome: "Segurança", valor: "ABS, airbag duplo frontal"},
            {nome: "Dimensões", valor: "4.077 mm x 1.732 mm x 1.577 mm"},
            {nome: "Equipamentos", valor: "Ar condicionado, direção elétrica, vidros elétricos"}
        ]
    },
    {
        id: "citroen-c3-live-1.0-2023",
        nome: "Citroën C3 Live 1.0 2023",
        descricao: "Design moderno com tecnologia acessível para o dia a dia.",
        imagem: "assets/citroen_c3_live_1.0_2023.jpg",
        detalhes: [
            {nome: "Motor", valor: "1.0 Flex 3 cilindros"},
            {nome: "Consumo", valor: "até 14,0 km/l na cidade"},
            {nome: "Portas", valor: "4"},
            {nome: "Transmissão", valor: "Manual 5 marchas"},
            {nome: "Preço", valor: "A partir de R$ 69.990"},
            {nome: "Segurança", valor: "ABS, airbag duplo frontal"},
            {nome: "Dimensões", valor: "3.941 mm x 1.729 mm x 1.531 mm"},
            {nome: "Equipamentos", valor: "Ar condicionado, direção elétrica, vidros elétricos"}
        ]
    },
    {
        id: "fiat-argo-1.0",
        nome: "Fiat Argo 1.0",
        descricao: "Espaçoso e bem equipado, conforto e economia.",
        imagem: "assets/comparativo_fiat_argo_1.0.jpg",
        detalhes: [
            {nome: "Motor", valor: "1.0 Firefly 3 cilindros"},
            {nome: "Consumo", valor: "até 14,5 km/l na estrada"},
            {nome: "Portas", valor: "4"},
            {nome: "Transmissão", valor: "Manual 5 marchas"},
            {nome: "Preço", valor: "A partir de R$ 75.990"},
            {nome: "Segurança", valor: "ABS, airbag duplo frontal"},
            {nome: "Dimensões", valor: "3.999 mm x 1.724 mm x 1.502 mm"},
            {nome: "Equipamentos", valor: "Ar condicionado, direção elétrica, vidros elétricos"}
        ]
    },
    {
        id: "renault-kwid-zen-2023",
        nome: "Renault Kwid Zen 2023",
        descricao: "Compacto urbano com proposta crossover e desenho moderno.",
        imagem: "assets/renault-_wid_zen_2023.jpg",
        detalhes: [
            {nome: "Motor", valor: "1.0 SCe 3 cilindros"},
            {nome: "Consumo", valor: "até 13,0 km/l na cidade"},
            {nome: "Portas", valor: "4"},
            {nome: "Transmissão", valor: "Manual 5 marchas"},
            {nome: "Preço", valor: "A partir de R$ 66.490"},
            {nome: "Segurança", valor: "ABS, airbag duplo frontal"},
            {nome: "Dimensões", valor: "3.679 mm x 1.579 mm x 1.497 mm"},
            {nome: "Equipamentos", valor: "Ar condicionado, direção elétrica, vidros elétricos"}
        ]
    },
    {
        id: "volkswagen-polo-highline-1.0",
        nome: "Volkswagen Polo Highline 1.0",
        descricao: "Compacto hatch com design esportivo e tecnologia avançada.",
        imagem: "assets/volkswagen_polo.jpg",
        detalhes: [
            {nome: "Motor", valor: "1.0 TSI 3 cilindros"},
            {nome: "Consumo", valor: "até 15,0 km/l na estrada"},
            {nome: "Portas", valor: "4"},
            {nome: "Transmissão", valor: "Manual 5 marchas"},
            {nome: "Preço", valor: "A partir de R$ 85.000"},
            {nome: "Segurança", valor: "ABS, airbag duplo frontal, controle de estabilidade"},
            {nome: "Dimensões", valor: "3.971 mm x 1.682 mm x 1.468 mm"},
            {nome: "Equipamentos", valor: "Ar condicionado digital, direção elétrica, vidros elétricos, central multimídia"}
        ]
    },
    {
        id: "hyundai-hb20-comfort-plus-1.0",    
        nome: "Hyundai HB20 Comfort Plus 1.0",
        descricao: "Hatch compacto com conforto e eficiência energética.",
        imagem: "assets/hb20_comfort_plus.jpg",
        detalhes: [
            {nome: "Motor", valor: "1.0 Kappa Flex 3 cilindros"},
            {nome: "Consumo", valor: "até 14,2 km/l na estrada"},
            {nome: "Portas", valor: "4"},
            {nome: "Transmissão", valor: "Manual 5 marchas"},
            {nome: "Preço", valor: "A partir de R$ 78.000"},
            {nome: "Segurança", valor: "ABS, airbag duplo frontal"},
            {nome: "Dimensões", valor: "3.925 mm x 1.680 mm x 1.470 mm"},
            {nome: "Equipamentos", valor: "Ar condicionado, direção elétrica, vidros elétricos, central multimídia"}
        ]
    },
    {
        id: "toyota-etios-hatch-x-1.3",
        nome: "Toyota Etios Hatch X 1.3",
        descricao: "Robusto e confiável, ideal para uso diário.",
        imagem: "assets/Etios_Hatch.jpg",
        detalhes: [
            {nome: "Motor", valor: "1.3 Dual VVT-i Flex 4 cilindros"},
            {nome: "Consumo", valor: "até 13,5 km/l na estrada"},
            {nome: "Portas", valor: "4"},
            {nome: "Transmissão", valor: "Manual 5 marchas"},
            {nome: "Preço", valor: "A partir de R$ 72.000"},
            {nome: "Segurança", valor: "ABS, airbag duplo frontal"},
            {nome: "Dimensões", valor: "3.785 mm x 1.695 mm x 1.510 mm"},
            {nome: "Equipamentos", valor: "Ar condicionado, direção hidráulica, vidros elétricos"}
        ]
    }
];

// No renderizarCards, vamos passar o ID do carro em vez do index
function renderizarCards(container) {
    container.innerHTML = carros.map(carro => `
        <div class="card">
            <img src="${carro.imagem}" alt="${carro.nome}">
            <h3>${carro.nome}</h3>
            <p>${carro.descricao}</p>
            <button class="btn-saiba-mais" onclick="abrirModalPorId('${carro.id}')">
                Ver detalhes
            </button>
        </div>
    `).join('');
}

// Nova função de abrir modal usando o ID (mais segura e escalável)
function abrirModalPorId(id) {
    const carro = carros.find(c => c.id === id); // Busca o carro pelo ID
    if (!carro) return;

    const modal = document.getElementById('modal');
    document.getElementById('modal-title').textContent = carro.nome;
    document.getElementById('modal-description').textContent = carro.descricao;
    
    const modalDetails = document.getElementById('modal-details');
    modalDetails.innerHTML = carro.detalhes.map(detalhe => `
        <li><strong>${detalhe.nome}:</strong> ${detalhe.valor}</li>
    `).join('');

    modal.classList.remove('hidden');
}

function fecharModal() {
    document.getElementById('modal').classList.add('hidden');
}

window.addEventListener('click', (event) => {
    const modal = document.getElementById('modal');
    if (event.target === modal) {
        fecharModal();
    }
});

// Inicialização quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('carros');
    if (!container) {
        console.error('Container #carros não encontrado.');
        return;
    }
    renderizarCards(container);
});