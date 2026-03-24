// Gerenciamento de Estado
const state = {
    posts: JSON.parse(localStorage.getItem("posts")) || [],
};

// Renderização Dinâmica
function renderPosts() {
    const feedContainer = document.getElementById("feed");
    if (!feedContainer) return;

    // Posts dinâmicos do localStorage combinados com os fixos
    const dynamicPostsHTML = state.posts.map((post, index) => `
        <article class="post">
            <img src="${post.image}" alt="Post do usuário">
            <div class="post-content">
                <p>${post.caption}</p>
                <div class="actions">
                    <span onclick="handleLike(${index})">❤️ ${post.likes}</span>
                </div>
            </div>
        </article>
    `).join('');

    // Inserir após os posts estáticos de conteúdo educativo
    feedContainer.insertAdjacentHTML('beforeend', dynamicPostsHTML);
}

// Funções de Interação Otimizadas
const handleLike = (index) => {
    state.posts[index].likes++;
    saveAndRefresh();
};

const saveAndRefresh = () => {
    localStorage.setItem("posts", JSON.stringify(state.posts));
    location.reload(); // Recarrega para manter a ordem e design
};

// Inicialização
document.addEventListener("DOMContentLoaded", () => {
    renderPosts();
});