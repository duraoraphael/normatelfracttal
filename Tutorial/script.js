// =========================================================================
// --- DADOS DOS TUTORIAIS (Editável) ---
// =========================================================================
const allTutorials = [
    {
        id: 1,
        titulo: "Guia de Consulta de Ativos via QR Code",
        descricao: "Guia para consultar ativos via QR CODE",
        categoria: "Fracttal",
        url: "pdfs/Tutorial_QRCODE.pdf",
        data: "23/10/2025"
    },
    {
        id: 2,
        titulo: "Tutorial visualizar ativos",
        descricao: "Como visualizar ativos do fracttal.",
        categoria: "Fracttal",
        url: "pdfs/TUTORIAL_ATIVOS.pdf",
        data: "23/10/2025"
    },
    {
        id: 3,
        titulo: "Cadastro de usuário",
        descricao: "Cadastro.",
        categoria: "Cadastro",
        url: "https://guestportal.fracttal.com/4755b525-8400-44dc-bea0-8dde3498b04d",
        data: "23/10/2025"
    }
];

// =========================================================================
// --- LÓGICA DA APLICAÇÃO (Modificado conforme solicitado) ---
// =========================================================================

document.addEventListener('DOMContentLoaded', () => {
    const tutorialGrid = document.getElementById('tutorialGrid');
    const searchInput = document.getElementById('searchInput');
    const categoryFilters = document.getElementById('categoryFilters');
    const noResults = document.getElementById('noResults');

    let currentCategory = 'todos';
    let currentSearch = '';

    // --- 1. Criar Botões de Filtro Dinamicamente ---
    function createCategoryFilters() {
        // Encontra todas as categorias únicas
        const categories = [...new Set(allTutorials.map(t => t.categoria))];
        categories.sort(); // Ordena alfabeticamente
        
        categories.forEach(category => {
            const button = document.createElement('button');
            button.className = "filter-btn py-2 px-4 rounded-full font-medium transition-colors bg-gray-200 text-gray-700 hover:bg-gray-300";
            button.dataset.category = category.toLowerCase();
            button.textContent = category;
            categoryFilters.appendChild(button);
        });
    }

    // --- 2. Função de Renderização dos Cards (MODIFICADA) ---
    function renderTutorials() {
        tutorialGrid.innerHTML = ''; // Limpa a grade atual

        // Filtra os tutoriais
        const filteredTutorials = allTutorials.filter(tutorial => {
            const matchesCategory = (currentCategory === 'todos' || tutorial.categoria.toLowerCase() === currentCategory);
            const matchesSearch = (
                tutorial.titulo.toLowerCase().includes(currentSearch) ||
                tutorial.descricao.toLowerCase().includes(currentSearch)
            );
            return matchesCategory && matchesSearch;
        });

        // Mostra ou esconde a mensagem "Nenhum resultado"
        noResults.classList.toggle('hidden', filteredTutorials.length > 0);
        tutorialGrid.classList.toggle('hidden', filteredTutorials.length === 0);

        // Cria e insere os cards
        filteredTutorials.forEach(tutorial => {
            const card = document.createElement('div');
            card.className = "tutorial-card bg-white rounded-lg shadow-md overflow-hidden flex flex-col";
            
            // Gera um nome de arquivo seguro para download
            const downloadName = `${tutorial.titulo.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.pdf`;

            // --- INÍCIO DA MODIFICAÇÃO: Lógica condicional dos botões ---
            
            const isCadastro = tutorial.categoria.toLowerCase() === 'cadastro';
            let buttonsHtml = '';

            // Botão Abrir (sempre presente, mas com classe ajustada)
            // Se for 'Cadastro', usa 'w-full'. Senão, usa 'flex-1'.
            const openButtonClass = isCadastro
                ? 'w-full' 
                : 'flex-1'; 

            buttonsHtml += `
                <!-- Link para Abrir (em nova aba) -->
                <a 
                    href="${tutorial.url}" 
                    target="_blank"
                    rel="noopener noreferrer"
                    class="${openButtonClass} inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#57B952] hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                >
                    <!-- Ícone Abrir (inline SVG) -->
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mr-2 -ml-1"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                    Abrir
                </a>
            `;

            // Botão Baixar (Apenas se NÃO for 'Cadastro')
            if (!isCadastro) {
                buttonsHtml += `
                    <!-- Link para Download -->
                    <a 
                        href="${tutorial.url}" 
                        download="${downloadName}"
                        class="flex-1 inline-flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-300 transition-colors"
                    >
                        <!-- Ícone Baixar (inline SVG) -->
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mr-2 -ml-1"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                        Baixar
                    </a>
                `;
            }
            // --- FIM DA MODIFICAÇÃO ---

            // Monta o HTML final do card
            card.innerHTML = `
                <!-- Conteúdo do Card -->
                <div class="p-6 flex-grow">
                    <span class="inline-block bg-[#57B952] text-white text-xs font-semibold px-2.5 py-0.5 rounded-full mb-3">${tutorial.categoria}</span>
                    <h3 class="text-xl font-semibold text-gray-900 mb-2 truncate" title="${tutorial.titulo}">${tutorial.titulo}</h3>
                    <p class="text-gray-600 text-sm mb-4 h-16 overflow-hidden text-ellipsis">${tutorial.descricao}</p>
                </div>
                
                <!-- Rodapé do Card -->
                <div class="p-6 bg-gray-50 border-t border-gray-100">
                    <p class="text-xs text-gray-400 mb-4">Atualizado em: ${tutorial.data}</p>
                    
                    <!-- Contêiner dos botões -->
                    <div class="flex gap-3">
                        ${buttonsHtml} <!-- Botões dinâmicos inseridos aqui -->
                    </div>
                </div>
            `;
            tutorialGrid.appendChild(card);
        });
    }

    // --- 3. Event Listeners (Sem alterações) ---

    // Busca
    searchInput.addEventListener('input', (e) => {
        currentSearch = e.target.value.toLowerCase();
        renderTutorials();
    });

    // Filtros de Categoria
    categoryFilters.addEventListener('click', (e) => {
        const targetButton = e.target.closest('button.filter-btn');
        if (targetButton) {
            // Remove a classe 'ativa' de todos
            categoryFilters.querySelectorAll('button').forEach(btn => {
                btn.classList.remove('bg-[#57B952]', 'text-white');
                btn.classList.add('bg-gray-200', 'text-gray-700', 'hover:bg-gray-300');
            });
            
            // Adiciona a classe 'ativa' ao clicado
            targetButton.classList.add('bg-[#57B952]', 'text-white');
            targetButton.classList.remove('bg-gray-200', 'text-gray-700', 'hover:bg-gray-300');
            
            currentCategory = targetButton.dataset.category;
            renderTutorials();
        }
    });

    // --- 4. Renderização Inicial ---
    createCategoryFilters();
    renderTutorials();
});
