const form = document.getElementById('form-ajuda');
const listaPostsDiv = document.getElementById('lista-posts');

let posts = JSON.parse(localStorage.getItem('postsVizinhos')) || [];

form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const novoPost = {
        tipo: document.getElementById('tipo').value,
        titulo: document.getElementById('titulo').value,
        descricao: document.getElementById('descricao').value,
        contato: document.getElementById('contato').value,
        data: new Date().toLocaleString()
    };
    
    posts.unshift(novoPost); // Adiciona no início da lista
    localStorage.setItem('postsVizinhos', JSON.stringify(posts));
    
    renderizarPosts();
    form.reset();
});

function renderizarPosts() {
    listaPostsDiv.innerHTML = '';
    
    if (posts.length === 0) {
        listaPostsDiv.innerHTML = '<p id="sem-posts">Nenhum post ainda. Seja o primeiro!</p>';
        return;
    }
    
    posts.forEach(post => {
        const card = document.createElement('div');
        card.classList.add('post-card', post.tipo); // Adiciona classe para estilização
        
        const tipoLabel = post.tipo === 'pedido' ? '🚨 PEDIDO DE AJUDA' : '🌟 OFERTA DE AJUDA';
        
        card.innerHTML = `
            <h3>${tipoLabel}: ${post.titulo}</h3>
            <p><strong>Descrição:</strong> ${post.descricao}</p>
            <p><strong>Contato:</strong> ${post.contato}</p>
            <p><small>Publicado em: ${post.data}</small></p>
        `;
        listaPostsDiv.appendChild(card);
    });
}

// Carregar posts ao iniciar
renderizarPosts();