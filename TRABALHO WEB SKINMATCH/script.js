// Menu de Usuário
function toggleMenu() {
    document.getElementById("userDropdown").classList.toggle("show");
}

// Fechar dropdown se clicar fora
window.onclick = function(event) {
    if (!event.target.matches('.user-icon') && !event.target.matches('.user-menu')) {
        var dropdowns = document.getElementsByClassName("dropdown");
        for (var i = 0; i < dropdowns.length; i++) {
            var openDropdown = dropdowns[i];
            if (openDropdown.classList.contains('show')) {
                openDropdown.classList.remove('show');
            }
        }
    }
}

// Banco de Dados dos Produtos (COM A SUA PASTA IMG!)
const products = [
    {
        name: "Sabonete Líquido Facial",
        desc: "Gel de limpeza suave que remove as impurezas sem agredir a barreira cutânea.",
        char: "Textura em gel, sem fragrância forte, pH balanceado.",
        use: "Aplique 1 pump nas mãos molhadas, massageie o rosto úmido e enxágue bem.",
        rec: "Todos os tipos de pele, inclusive sensíveis.",
        price: "R$ 45,90",
        image: "img/produto1.jpg"
    },
    {
        name: "Hidratante Facial",
        desc: "Creme leve que repõe a água da pele e fortalece a barreira de proteção.",
        char: "Rápida absorção, não comedogênico, contém ácido hialurônico.",
        use: "Após lavar o rosto, aplique uma camada fina sobre a pele seca de manhã e à noite.",
        rec: "Peles normais a secas.",
        price: "R$ 68,00",
        image: "img/produto2.jpg" 
    },
    {
        name: "Máscara de Argila Branca com Rosa Mosqueta",
        desc: "Máscara clareadora e revitalizante que uniformiza o tom da pele.",
        char: "Textura cremosa, rica em minerais e antioxidantes.",
        use: "Aplique no rosto limpo, deixe agir por 15 minutos e remova com água.",
        rec: "Peles com manchas ou ressecadas. Usar 1x na semana.",
        price: "R$ 55,50",
        image: "img/produto3.jpg"
    },
    {
        name: "Água Micelar Clareadora",
        desc: "Solução de limpeza que demaquila, purifica e ilumina o rosto.",
        char: "Sem enxágue, contém vitamina C na formulação.",
        use: "Umedeça um algodão e passe suavemente pelo rosto. Não precisa enxaguar.",
        rec: "Todos os tipos de pele, foco em viço e iluminação.",
        price: "R$ 39,90",
        image: "img/produto4.jpg"
    },
    {
        name: "Ácido Mandélico",
        desc: "Sérum renovador celular que atua em manchas e textura da pele.",
        char: "Alfa-hidroxiácido (AHA) suave, textura aquosa.",
        use: "Aplique 3 gotas no rosto limpo e seco APENAS NA ROTINA NOTURNA. Use protetor solar de dia.",
        rec: "Peles acneicas ou com manchas. Iniciantes com ácidos.",
        price: "R$ 89,00",
        image: "img/produto5.jpg"
    },
    {
        name: "Tônico Antioleosidade",
        desc: "Solução adstringente que controla o brilho e reduz poros dilatados.",
        char: "Contém ácido salicílico, toque seco e refrescante.",
        use: "Aplique com um algodão após a limpeza, focando na zona T.",
        rec: "Peles mistas e oleosas.",
        price: "R$ 52,00",
        image: "img/produto6.jpg"
    }
];

// Renderizar Carrossel e Lista
const track = document.getElementById('carouselTrack');
const list = document.getElementById('productList');

products.forEach((prod, index) => {
    // Carrossel
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <img src="${prod.image}" alt="${prod.name}" class="product-image">
        <h3>${prod.name}</h3>
        <p>${prod.price}</p>
        <button onclick="openModal(${index})">Ver Detalhes</button>
    `;
    track.appendChild(card);

    // Lista (Box 1)
    const li = document.createElement('li');
    li.textContent = prod.name;
    li.onclick = () => openModal(index);
    list.appendChild(li);
});

// Lógica do Carrossel
let currentIndex = 0;
function moveCarousel(direction) {
    currentIndex += direction;
    if (currentIndex < 0) currentIndex = 3; 
    if (currentIndex > 3) currentIndex = 0;
    
    const cardWidth = 100 / 3;
    track.style.transform = `translateX(-${currentIndex * cardWidth}%)`;
}

// Lógica do Modal de Produto Específico
function openModal(index) {
    const p = products[index];
    document.getElementById('modal-title').innerText = p.name;
    document.getElementById('modal-desc').innerText = p.desc;
    document.getElementById('modal-char').innerText = p.char;
    document.getElementById('modal-use').innerText = p.use;
    document.getElementById('modal-rec').innerText = p.rec;
    document.getElementById('modal-price').innerText = p.price;
    document.getElementById('productModal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('productModal').style.display = 'none';
}

// Dados Estruturados da Anamnese (Perguntas e Respostas Específicas)
const quizData = [
    {
        question: "1. Como sua pele amanhece ao acordar?",
        options: [
            { text: "Opaca e com leve sensação de repuxamento", value: "seca" },
            { text: "Brilhante apenas na testa, nariz e queixo", value: "mista" },
            { text: "Com muito brilho e oleosidade no rosto todo", value: "oleosa" }
        ]
    },
    {
        question: "2. Como são os seus poros?",
        options: [
            { text: "Quase invisíveis, muito fechados", value: "seca" },
            { text: "Visíveis apenas na região do nariz e bochechas", value: "mista" },
            { text: "Muito dilatados e visíveis no rosto inteiro", value: "oleosa" }
        ]
    },
    {
        question: "3. Sua pele brilha ao longo do dia?",
        options: [
            { text: "Raramente, costuma ficar ressecada", value: "seca" },
            { text: "Sim, principalmente na famosa Zona T", value: "mista" },
            { text: "Sim, preciso secar ou lavar o rosto frequentemente", value: "oleosa" }
        ]
    },
    {
        question: "4. Como você sente a pele logo após lavá-la?",
        options: [
            { text: "Repuxando muito, precisando de hidratante urgente", value: "seca" },
            { text: "Confortável, mas um pouco seca nas laterais", value: "mista" },
            { text: "Sensação de limpeza que logo vai embora (volta a brilhar)", value: "oleosa" }
        ]
    },
    {
        question: "5. Você tem tendência a cravos e espinhas?",
        options: [
            { text: "Quase nunca aparecem", value: "seca" },
            { text: "Ocasionalmente, geralmente no nariz ou queixo", value: "mista" },
            { text: "Frequentemente e em várias áreas do rosto", value: "oleosa" }
        ]
    },
    {
        question: "6. Como você descreveria a textura da sua pele?",
        options: [
            { text: "Fina, às vezes descama e é um pouco áspera", value: "seca" },
            { text: "Lisa na maior parte, mas irregular no centro", value: "mista" },
            { text: "Mais espessa e com textura irregular em geral", value: "oleosa" }
        ]
    },
    {
        question: "7. Sua pele fica vermelha ou irritada com facilidade?",
        options: [
            { text: "Sim, é muito sensível a clima e a vários produtos", value: "seca" },
            { text: "Às vezes, dependendo do produto que utilizo", value: "mista" },
            { text: "Raramente, é uma pele bem resistente", value: "oleosa" }
        ]
    },
    {
        question: "8. Como a maquiagem (base) se comporta no seu rosto?",
        options: [
            { text: "Tende a craquelar ou marcar linhas de ressecamento", value: "seca" },
            { text: "Dura bem, mas sai mais rápido no nariz e na testa", value: "mista" },
            { text: "Derrete rápido no rosto todo se não for bem selada", value: "oleosa" }
        ]
    },
    {
        question: "9. Você tem sensação de repuxamento?",
        options: [
            { text: "Frequente, especialmente em dias frios", value: "seca" },
            { text: "Apenas se eu usar sabonetes muito fortes/adstringentes", value: "mista" },
            { text: "Nunca sinto o rosto repuxar", value: "oleosa" }
        ]
    },
    {
        question: "10. Como sua pele costuma reagir ao protetor solar?",
        options: [
            { text: "Fica confortável, a pele absorve bem o creme", value: "seca" },
            { text: "Alguns deixam a testa muito oleosa ao longo do dia", value: "mista" },
            { text: "Fica pesada e pegajosa se o protetor não for toque seco", value: "oleosa" }
        ]
    }
];

// Renderizar a Anamnese
const quizContainer = document.getElementById('quizContainer');

quizData.forEach((item, index) => {
    const div = document.createElement('div');
    div.className = 'quiz-question-block';
    
    // Criar as opções dinamicamente
    let optionsHTML = '<option value="" disabled selected>Escolha sua resposta...</option>';
    item.options.forEach(opt => {
        optionsHTML += `<option value="${opt.value}">${opt.text}</option>`;
    });

    div.innerHTML = `
        <label class="quiz-question">${item.question}</label>
        <select required name="q${index}">
            ${optionsHTML}
        </select>
    `;
    quizContainer.appendChild(div);
});

// Calcular Resultado da Anamnese
function calculateSkinType(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    let counts = { seca: 0, mista: 0, oleosa: 0 };
    
    // Contabiliza as respostas
    for (let [key, value] of formData.entries()) {
        if(value) counts[value]++;
    }

    let tipoPele = "Mista";
    let recomendacao = "";

    // Lógica simples de maioria de pontos
    if (counts.oleosa > 4) {
        tipoPele = "Oleosa";
        recomendacao = "<strong>Passo 1:</strong> Sabonete Líquido Facial<br><strong>Passo 2:</strong> Tônico Antioleosidade<br><strong>Passo 3:</strong> Ácido Mandélico (Apenas à Noite).";
    } else if (counts.seca > 4) {
        tipoPele = "Seca/Sensível";
        recomendacao = "<strong>Passo 1:</strong> Água Micelar Clareadora<br><strong>Passo 2:</strong> Hidratante Facial<br><strong>Passo 3:</strong> Máscara de Argila (1x na semana).";
    } else {
        tipoPele = "Mista/Normal";
        recomendacao = "<strong>Passo 1:</strong> Sabonete Líquido Facial<br><strong>Passo 2:</strong> Hidratante Facial<br><strong>Passo 3:</strong> Tônico (apenas na Zona T).";
    }

    const resultDiv = document.getElementById('quizResult');
    resultDiv.style.display = 'block';
    resultDiv.innerHTML = `
        <strong>✔️ Análise Concluída!</strong><br><br>
        <strong>Tipo de Pele Predominante:</strong> ${tipoPele}<br><br>
        <strong>Sua Rotina Ideal SkinMatch:</strong><br>
        <div style="margin-top: 10px; padding: 10px; background: white; border-radius: 5px; border-left: 4px solid var(--color-1);">
            ${recomendacao}
        </div>
    `;
    
    // Rola até o resultado
    const box2 = document.getElementById('box2');
    box2.scrollTop = box2.scrollHeight;
}

// ==========================================
// NOVO: LÓGICA DO MODAL DE PAGAMENTO
// ==========================================

function openPaymentModal(planName, planPrice) {
    // Altera o texto do modal com base no botão clicado
    document.getElementById('plan-name').innerText = planName;
    document.getElementById('plan-price').innerText = planPrice;
    
    // Exibe o modal
    document.getElementById('paymentModal').style.display = 'flex';
    
    // Força abrir na aba PIX primeiro
    switchPaymentTab('pix');
}

function closePaymentModal() {
    document.getElementById('paymentModal').style.display = 'none';
}

function switchPaymentTab(tabId) {
    // Tira a classe 'active' de todos os botões e conteúdos
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    
    // Adiciona a classe 'active' só na aba que a gente clicou
    if(tabId === 'pix') {
        document.querySelectorAll('.tab-btn')[0].classList.add('active');
        document.getElementById('tab-pix').classList.add('active');
    } else {
        document.querySelectorAll('.tab-btn')[1].classList.add('active');
        document.getElementById('tab-cartao').classList.add('active');
    }
}

function finishPayment(event) {
    // Se veio do form do cartão, evita que a página recarregue
    if(event) event.preventDefault(); 
    
    alert('✨ Pagamento aprovado com sucesso, diva! Bem-vinda ao SkinMatch Premium! ✨');
    closePaymentModal();
}