document.addEventListener('DOMContentLoaded', () => {
    const dataList = document.getElementById('data-list');
    const refreshBtn = document.getElementById('refresh-btn');
    const serviceForm = document.getElementById('service-form');
    const submitBtn = document.getElementById('submit-btn');
    const btnText = document.getElementById('btn-text');
    const loader = document.getElementById('loader');
    const toast = document.getElementById('toast');

    const API_URL = 'api.php';

    // Función para mostrar el toast
    const showToast = (message) => {
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3000);
    };

    // Función para cargar datos (GET)
    const fetchData = async () => {
        try {
            dataList.innerHTML = '<p style="text-align:center; color: var(--text-muted);">Conectando con el servidor...</p>';
            
            const response = await fetch(API_URL);
            const result = await response.json();

            if (result.status === 'success') {
                dataList.innerHTML = '';
                result.data.forEach((item, index) => {
                    const li = document.createElement('li');
                    li.className = 'data-item';
                    li.style.animationDelay = `${index * 0.1}s`;
                    
                    const statusClass = item.status.toLowerCase();
                    
                    li.innerHTML = `
                        <div class="item-info">
                            <h4>${item.name} <span class="badge badge-${statusClass}">${item.status}</span></h4>
                            <p>${item.description}</p>
                        </div>
                        <div class="item-price">$${item.price}</div>
                    `;
                    dataList.appendChild(li);
                });
            }
        } catch (error) {
            dataList.innerHTML = '<p style="color: #ef4444; text-align:center;">Error al conectar con el servidor.</p>';
            console.error('Fetch error:', error);
        }
    };

    // Función para enviar datos (POST)
    serviceForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('name').value,
            price: document.getElementById('price').value,
            description: document.getElementById('description').value
        };

        // UI Feedback
        btnText.style.display = 'none';
        loader.style.display = 'block';
        submitBtn.disabled = true;

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            const result = await response.json();

            if (result.status === 'success') {
                showToast('Servicio registrado exitosamente');
                serviceForm.reset();
                // Opcionalmente agregar el nuevo item a la lista localmente
                addNewItemToList(result.received_data);
            }
        } catch (error) {
            showToast('Error al enviar los datos');
            console.error('POST error:', error);
        } finally {
            btnText.style.display = 'block';
            loader.style.display = 'none';
            submitBtn.disabled = false;
        }
    });

    const addNewItemToList = (item) => {
        const li = document.createElement('li');
        li.className = 'data-item';
        li.style.borderColor = 'var(--primary)';
        
        li.innerHTML = `
            <div class="item-info">
                <h4>${item.name} <span class="badge badge-new">${item.status}</span></h4>
                <p>${item.description}</p>
            </div>
            <div class="item-price">$${item.price}</div>
        `;
        
        dataList.prepend(li); // Agregar al inicio
    };

    refreshBtn.addEventListener('click', fetchData);

    // Carga inicial
    fetchData();
});
