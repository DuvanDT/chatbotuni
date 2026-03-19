document.addEventListener('DOMContentLoaded', () => {
    // --- Data Sections ---
    let products = [
        { id: 1, name: "Shampoo", price: "$85.00", image: "p1.jpg", features: "Limpieza profunda, brillo natural.", materials: "Extractos naturales.", variations: "Seco/Graso" },
        { id: 2, name: "Maleta", price: "$120.00", image: "p2.jpg", features: "Gran capacidad, resistente.", materials: "Poliéster.", variations: "Negro/Azul" },
        { id: 3, name: "Bolso de Lujo", price: "$95.00", image: "p3.jpg", features: "Diseño exclusivo.", materials: "Cuero sintético.", variations: "Marrón/Negro" },
        { id: 4, name: "Coca Cola", price: "$75.00", image: "p4.jpg", features: "Sabor original.", materials: "Envase.", variations: "Individual/Familiar" }
    ];

    let sales = [
        { id: 101, date: "2024-03-18", customer: "Juan Perez", product: "Shampoo", total: "$85.00", status: "Completado" },
        { id: 102, date: "2024-03-18", customer: "Maria Lopez", product: "Maleta", total: "$120.00", status: "Enviado" },
    ];

    let users = [
        { id: 1, name: "Ana Gomez", email: "ana@example.com", totalSpent: 520.00, status: "Activo" },
        { id: 2, name: "Maria Lopez", email: "maria@example.com", totalSpent: 450.00, status: "Activo" },
        { id: 3, name: "Juan Perez", email: "juan@example.com", totalSpent: 380.00, status: "Activo" },
        { id: 4, name: "Carlos Ruiz", email: "carlos@example.com", totalSpent: 210.00, status: "Inactivo" }
    ];

    // --- UI Elements ---
    const screens = {
        login: document.getElementById('login-screen'),
        chat: document.getElementById('chat-screen'),
        dashboard: document.getElementById('dashboard-screen'),
        inventory: document.getElementById('inventory-screen'),
        sales: document.getElementById('sales-screen'),
        users: document.getElementById('users-screen'),
        report: document.getElementById('report-screen'),
        register: document.getElementById('register-screen')
    };

    const loginForm = document.getElementById('login-form');
    const emailInput = document.getElementById('email');
    const logoutButtons = document.querySelectorAll('.logout-btn');

    // Registration
    const goToRegisterLink = document.getElementById('go-to-register');
    const backToLoginLink = document.getElementById('back-to-login');
    const registerForm = document.getElementById('register-form');

    // Chat
    const chatMessages = document.getElementById('chat-messages');
    const chatForm = document.getElementById('chat-form');
    const chatInput = document.getElementById('chat-input');

    // Inventory elements
    const inventoryGrid = document.getElementById('inventory-grid');
    const inventorySearch = document.getElementById('inventory-search');
    const addProductBtn = document.getElementById('add-product-btn');

    // Editor Modal elements
    const editorModal = document.getElementById('editor-modal');
    const closeEditor = document.getElementById('close-editor');
    const productForm = document.getElementById('product-form');
    const editorTitle = document.getElementById('editor-title');
    const editId = document.getElementById('edit-id');
    const editName = document.getElementById('edit-name');
    const editPrice = document.getElementById('edit-price');
    const editImage = document.getElementById('edit-image');
    const editFeatures = document.getElementById('edit-features');
    const editMaterials = document.getElementById('edit-materials');
    const editVariations = document.getElementById('edit-variations');

    const productModal = document.getElementById('product-modal');
    const closeModal = document.querySelector('.close-modal');
    const modalBody = document.getElementById('modal-body');

    // Reports elements
    const runReportBtn = document.getElementById('run-report-btn');
    const reportRange = document.getElementById('report-range');
    const reportResults = document.getElementById('report-results');
    let myChart = null;

    // --- Core Logic: Navigation ---
    function showScreen(screenId) {
        Object.values(screens).forEach(s => s.classList.add('hidden'));
        screens[screenId].classList.remove('hidden');
    }

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = emailInput.value.toLowerCase().trim();
        if (email === 'adm') showScreen('dashboard');
        else {
            showScreen('chat');
            setTimeout(() => {
                addMessage('¡Hola! 👋 Es un gusto saludarte. Soy Diego, ¿en qué puedo ayudarte hoy? Cuéntame lo que necesites.', 'bot');
            }, 500);
        }
    });

    // Register Navigation
    goToRegisterLink.addEventListener('click', (e) => {
        e.preventDefault();
        showScreen('register');
    });

    backToLoginLink.addEventListener('click', (e) => {
        e.preventDefault();
        showScreen('login');
    });

    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('reg-name').value;
        alert(`¡Bienvenido, ${name}! Tu cuenta ha sido creada exitosamente. Ya puedes iniciar sesión.`);
        showScreen('login');
        registerForm.reset();
    });

    logoutButtons.forEach(btn => btn.onclick = () => {
        showScreen('login');
        loginForm.reset();
    });

    document.getElementById('view-inventory-btn').onclick = () => { showScreen('inventory'); renderInventory(); };
    document.getElementById('back-to-dashboard').onclick = () => showScreen('dashboard');
    document.getElementById('back-to-dashboard-sales').onclick = () => showScreen('dashboard');
    document.getElementById('back-to-dashboard-users').onclick = () => showScreen('dashboard');
    document.getElementById('back-to-dashboard-reports').onclick = () => showScreen('dashboard');

    // Dashboard dynamic buttons
    document.querySelectorAll('.action-btn').forEach(btn => {
        const text = btn.textContent;
        if(text.includes("Ver Ventas")) btn.onclick = () => { showScreen('sales'); renderSales(); };
        if(text.includes("Ver Usuarios")) btn.onclick = () => { showScreen('users'); renderUsers(); };
        if(text.includes("Generar Reporte")) btn.onclick = () => { showScreen('report'); };
    });

    // --- Chat Logic ---
    chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = chatInput.value.trim();
        if (text) {
            addMessage(text, 'user');
            chatInput.value = '';
            setTimeout(() => botResponse(text), 1000);
        }
    });

    function botResponse(userText) {
        const lower = userText.toLowerCase();
        
        const greetings = ['hola', 'que tal', 'saludos', 'buenos dias', 'buenas tardes'];
        const farewells = ['adios', 'chao', 'nos vemos', 'gracias', 'hasta luego'];
        
        if (greetings.some(word => lower.includes(word))) {
            addMessage("¡Hola! 😊 Qué alegría hablar contigo. ¿Buscas algo especial hoy?", 'bot');
            return;
        }

        if (farewells.some(word => lower.includes(word))) {
            addMessage("¡De nada! Fue un placer. ¡Espero verte pronto por aquí! ✨", 'bot');
            return;
        }

        const recKeywords = ['recomienda', 'recomendación', 'recomiéndame', 'qué hay de nuevo', 'sugerencia', 'mejores productos'];
        if (recKeywords.some(word => lower.includes(word))) {
            const randomProducts = [...products].sort(() => 0.5 - Math.random()).slice(0, 2);
            addMessage("¡Claro! 🎁 Basado en lo más buscado, te recomiendo enormemente estos productos:", 'bot');
            randomProducts.forEach(p => addProductCard(p));
            return;
        }

        const foundProduct = products.find(p => lower.includes(p.name.toLowerCase()));
        if (foundProduct) {
            addMessage(`¡Excelente elección! 🤩 El **${foundProduct.name}** es uno de nuestros favoritos. Aquí tienes los detalles:`, 'bot');
            addProductCard(foundProduct);
            return;
        }

        const responses = [
            "Eso suena interesante. 🧐 ¿Te gustaría que te mostrara nuestro catálogo?",
            "Entiendo perfectamente. Por cierto, ¿viste nuestras ofertas en Maletas? Son geniales.",
            "¡Qué bien! Estamos aquí para lo que necesites. ¿Quieres que te recomiende un producto estrella?",
            "Jajaja, ¡tienes toda la razón! Pero cuéntame, ¿podemos ayudarte con alguna compra hoy?"
        ];
        addMessage(responses[Math.floor(Math.random() * responses.length)], 'bot');
    }

    function addProductCard(p) {
        const cardMsg = document.createElement('div');
        cardMsg.classList.add('message', 'bot');
        cardMsg.innerHTML = `
            <div class="message-content">
                <div class="msg-product-card">
                    <img src="${p.image}" alt="${p.name}">
                    <div class="msg-product-info">
                        <strong>${p.name}</strong><br>
                        Precio: ${p.price}<br>
                        ${p.features}
                    </div>
                </div>
                <p style="margin-top: 10px; font-weight: 600;">¿Deseas adquirirlo? 🛍️</p>
            </div>
        `;
        chatMessages.appendChild(cardMsg);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function addMessage(text, sender) {
        const div = document.createElement('div');
        div.className = `message ${sender}`;
        div.innerHTML = `<div class="message-content">${text}</div>`;
        chatMessages.appendChild(div);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // --- Inventory & Creation Logic ---
    addProductBtn.onclick = () => {
        openEditor(); // Now directly opens the create form
    };

    function openEditor(p = null) {
        if (p) {
            editorTitle.textContent = "Modificar Producto";
            editId.value = p.id;
            editName.value = p.name;
            editPrice.value = p.price;
            editImage.value = p.image;
            editFeatures.value = p.features;
            editMaterials.value = p.materials;
            editVariations.value = p.variations;
        } else {
            editorTitle.textContent = "Crear Producto";
            productForm.reset();
            editId.value = "";
        }
        editorModal.classList.remove('hidden');
    }

    closeEditor.onclick = () => editorModal.classList.add('hidden');

    productForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const id = editId.value;
        const newProd = {
            id: id ? parseInt(id) : Date.now(),
            name: editName.value,
            price: editPrice.value,
            image: editImage.value,
            features: editFeatures.value,
            materials: editMaterials.value,
            variations: editVariations.value
        };

        if (id) {
            const index = products.findIndex(p => p.id == id);
            if (index !== -1) products[index] = newProd;
        } else {
            products.push(newProd);
        }

        editorModal.classList.add('hidden');
        renderInventory();
    });

    function renderInventory() {
        inventoryGrid.innerHTML = '';
        const query = inventorySearch.value.toLowerCase();
        const filtered = products.filter(p => p.name.toLowerCase().includes(query));
        filtered.forEach(p => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `<img src="${p.image}" class="product-image"><div class="product-info"><h3>${p.name}</h3><p>${p.price}</p></div>`;
            card.onclick = () => showProductDetails(p);
            inventoryGrid.appendChild(card);
        });
    }

    inventorySearch.addEventListener('input', renderInventory);

    function showProductDetails(p) {
        modalBody.innerHTML = `
            <div class="modal-detail-grid">
                <img src="${p.image}" class="modal-image">
                <div class="modal-details">
                    <h2>${p.name}</h2>
                    <div class="detail-section"><h3>Precio</h3><p>${p.price}</p></div>
                    <div class="detail-section"><h3>Características</h3><p>${p.features}</p></div>
                    <div class="detail-section"><h3>Materiales</h3><p>${p.materials}</p></div>
                    <div class="detail-section"><h3>Variaciones</h3><p>${p.variations}</p></div>
                    <button id="modal-edit-btn" class="btn-primary" style="background: var(--accent); margin-top: 15px;">Modificar Producto</button>
                </div>
            </div>
        `;
        productModal.classList.remove('hidden');
        document.getElementById('modal-edit-btn').onclick = () => {
            productModal.classList.add('hidden');
            openEditor(p);
        };
    }

    closeModal.onclick = () => productModal.classList.add('hidden');

    // --- Management Rendering ---
    function renderSales() {
        const salesList = document.getElementById('sales-list');
        salesList.innerHTML = '';
        sales.forEach(s => {
            const item = document.createElement('div');
            item.className = 'sales-item';
            item.innerHTML = `
                <div class="sale-info">
                    <div class="sale-info-block"><span>Fecha</span><p>${s.date}</p></div>
                    <div class="sale-info-block"><span>Cliente</span><p>${s.customer}</p></div>
                    <div class="sale-info-block"><span>Total</span><p>${s.total}</p></div>
                </div>
                <div class="sale-actions">
                    <button class="ellipsis-btn" onclick="toggleDropdown(this)">⋮</button>
                    <div class="sale-dropdown hidden">
                        <button onclick="alert('Modificar venta ${s.id}')">Modificar Venta</button>
                        <button class="btn-delete" onclick="deleteSale(${s.id})">Eliminar Venta</button>
                    </div>
                </div>
            `;
            salesList.appendChild(item);
        });
    }

    function renderUsers() {
        const usersList = document.getElementById('users-list');
        usersList.innerHTML = '';
        const sorted = [...users].sort((a,b) => b.totalSpent - a.totalSpent);
        sorted.forEach(u => {
            const item = document.createElement('div');
            item.className = 'users-item';
            item.innerHTML = `
                <div class="user-info">
                    <div class="user-info-block"><span>Nombre</span><p>${u.name}</p></div>
                    <div class="user-info-block"><span>Email</span><p>${u.email}</p></div>
                    <div class="user-info-block"><span>Total Gastado</span><p>$${u.totalSpent.toFixed(2)}</p></div>
                    <div class="user-info-block"><span>Estado</span><p class="${u.status === 'Inactivo' ? 'btn-inactive' : ''}">${u.status}</p></div>
                </div>
                <div class="user-actions">
                    <button class="ellipsis-btn" onclick="toggleDropdown(this)">⋮</button>
                    <div class="user-dropdown hidden">
                        <button onclick="changeUserStatus(${u.id}, 'Activo')">Marcar Activo</button>
                        <button class="btn-inactive" onclick="changeUserStatus(${u.id}, 'Inactivo')">Marcar Inactivo</button>
                    </div>
                </div>
            `;
            usersList.appendChild(item);
        });
    }

    window.toggleDropdown = (btn) => {
        const dropdown = btn.nextElementSibling;
        document.querySelectorAll('.sale-dropdown, .user-dropdown').forEach(d => { if(d !== dropdown) d.classList.add('hidden'); });
        dropdown.classList.toggle('hidden');
    };

    window.changeUserStatus = (id, status) => {
        const user = users.find(u => u.id === id);
        if(user) { user.status = status; renderUsers(); }
    };

    window.deleteSale = (id) => {
        if(confirm('¿Eliminar venta?')) { sales = sales.filter(s => s.id !== id); renderSales(); }
    };

    // --- Reports ---
    runReportBtn.onclick = () => {
        const range = reportRange.value;
        reportResults.classList.remove('hidden');
        renderReportChart(range);
    };

    function renderReportChart(range) {
        const ctx = document.getElementById('salesChart').getContext('2d');
        if (myChart) myChart.destroy();
        let labels = [], data = [];
        if(range === '1dia') { labels = ['08:00', '11:00', '14:00', '17:00']; data = [12, 19, 3, 5]; document.getElementById('rep-total-sales').textContent = "$1,200"; }
        else if(range === '1mes') { labels = ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4']; data = [120, 190, 150, 200]; document.getElementById('rep-total-sales').textContent = "$8,450"; }
        else { labels = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun']; data = [1200, 1900, 1500, 2100, 2400, 2800]; document.getElementById('rep-total-sales').textContent = "$24,000"; }
        document.getElementById('rep-total-orders').textContent = data.reduce((a,b) => a+b, 0);
        myChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Ventas ($)',
                    data: data,
                    borderColor: '#6B46C1',
                    backgroundColor: 'rgba(107, 70, 193, 0.1)',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: { responsive: true, plugins: { legend: { display: false } } }
        });
    }

    // Global click handler
    window.onclick = (e) => {
        if (!e.target.closest('.ellipsis-btn')) document.querySelectorAll('.sale-dropdown, .user-dropdown').forEach(d => d.classList.add('hidden'));
        if (e.target == productModal) productModal.classList.add('hidden');
        if (e.target == editorModal) editorModal.classList.add('hidden');
    };
});
