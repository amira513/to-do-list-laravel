// =========================
// Configurazione API
// =========================
const API_BASE = 'http://127.0.0.1:8001/api';

// Funzione generica per richieste API
async function apiRequest(url, method = 'GET', data = null) {
  const options = {
    method,
    headers: { 'Content-Type': 'application/json' }
  };
  if (data && method !== 'GET') {
    options.body = JSON.stringify(data);
  }
  if (method === 'GET' && data) {
    const params = new URLSearchParams(data).toString();
    url += '?' + params;
  }

  try {
    const res = await fetch(url, options);
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error('API Error:', err);
    throw err;
  }
}

// =========================
// Elementi DOM
// =========================
const buttonList = document.querySelector('#tasto');
const listContainer = document.querySelector('#result3');
const formAdd = document.getElementById('btn1');
const inputAdd = document.querySelector('#name');

// Bottoni globali
let btnDeleteSelected = document.createElement('button');
btnDeleteSelected.textContent = 'Delete Selected';
btnDeleteSelected.className = 'btn-form';
let btnModifySelected = document.createElement('button');
btnModifySelected.textContent = 'Modify Selected';
btnModifySelected.className = 'btn-form';

// =========================
// Render lista
// =========================
function renderList(data) {
  listContainer.innerHTML = '';

  data.forEach(item => {
    const container = document.createElement('div');
    container.style.display = 'flex';
    container.style.alignItems = 'center';
    container.style.gap = '8px';

    // Checkbox
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.value = item.nota;
    checkbox.dataset.id = item.id;
    checkbox.className = 'todo-checkbox';

    // Testo nota
    const text = document.createTextNode(item.nota);

    container.appendChild(checkbox);
    container.appendChild(text);
    listContainer.appendChild(container);
  });

  // Aggiungi bottoni globali se non già presenti
  if (!listContainer.contains(btnDeleteSelected)) listContainer.appendChild(btnDeleteSelected);
  if (!listContainer.contains(btnModifySelected)) listContainer.appendChild(btnModifySelected);
}

// =========================
// Carica lista dal backend
// =========================
buttonList.addEventListener('click', async () => {
  try {
    const data = await apiRequest(`${API_BASE}/list/todo`);
    renderList(data);
  } catch {
    listContainer.innerHTML = 'Errore nel caricamento della lista.';
  }
});

// =========================
// Aggiungi nota
// =========================
formAdd.addEventListener('submit', async (event) => {
  event.preventDefault();
  const nota = inputAdd.value.trim();
  if (!nota) return;
  try {
    await apiRequest(`${API_BASE}/list/add`, 'POST', { nota });
    inputAdd.value = '';
    buttonList.click();
  } catch {
    alert('Errore nell\'aggiunta della nota.');
  }
});

// =========================
// Elimina note selezionate
// =========================
btnDeleteSelected.addEventListener('click', async () => {
  const checked = document.querySelectorAll('.todo-checkbox:checked');
  const promises = [];
  checked.forEach(cb => {
    promises.push(apiRequest(`${API_BASE}/list/delete`, 'POST', { nota: cb.value }));
  });
  await Promise.all(promises);
  buttonList.click();
});

// =========================
// Modifica note selezionate
// =========================
btnModifySelected.addEventListener('click', async () => {
  const checked = document.querySelectorAll('.todo-checkbox:checked');
  const promises = [];

  checked.forEach(cb => {
    const newNota = prompt('Modifica la nota:', cb.value);
    if (newNota && newNota !== cb.value) {
      promises.push(
        apiRequest(`${API_BASE}/list/delete`, 'POST', { nota: cb.value })
          .then(() => apiRequest(`${API_BASE}/list/add`, 'POST', { nota: newNota }))
      );
    }
  });

  await Promise.all(promises);
  buttonList.click();
});
