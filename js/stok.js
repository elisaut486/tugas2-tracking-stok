let stocks = readStorage('simple_stocks', DEFAULT_STOCKS);
let filteredStocks = [];

const elements = {
  formPanel: byId('stock-form-panel'),
  form: byId('stock-form'),
  toggleForm: byId('btn-toggle-form'),
  resetForm: byId('btn-reset'),
  editIndex: byId('edit-index'),
  formTitle: byId('form-title'),
  kode: byId('kode'),
  nama: byId('nama'),
  kategori: byId('kategori'),
  lokasi: byId('lokasi'),
  rak: byId('rak'),
  harga: byId('harga'),
  stok: byId('stok'),
  minimum: byId('minimum'),
  search: byId('search'),
  filterKategori: byId('filter-kategori'),
  filterStatus: byId('filter-status'),
  sortBy: byId('sort-by'),
  resetFilter: byId('btn-reset-filter'),
  table: byId('stock-table'),
  tableInfo: byId('table-info')
};

function clearErrors() {
  document.querySelectorAll('.form-error').forEach((el) => el.classList.remove('show'));
}

function markError(id) {
  const el = byId(`err-${id}`);
  if (el) el.classList.add('show');
}

function validateStockForm() {
  clearErrors();
  let valid = true;
  const editIndex = elements.editIndex.value;
  const kode = elements.kode.value.trim().toUpperCase();
  const duplicate = stocks.some((item, index) => item.kode.toUpperCase() === kode && String(index) !== editIndex);

  if (!kode || duplicate) { markError('kode'); valid = false; }
  if (!elements.nama.value.trim()) { markError('nama'); valid = false; }
  if (!elements.kategori.value) { markError('kategori'); valid = false; }
  if (!elements.lokasi.value.trim()) { markError('lokasi'); valid = false; }
  if (elements.harga.value === '' || Number(elements.harga.value) < 0) { markError('harga'); valid = false; }
  if (elements.stok.value === '' || Number(elements.stok.value) < 0) { markError('stok'); valid = false; }
  if (elements.minimum.value === '' || Number(elements.minimum.value) < 0) { markError('minimum'); valid = false; }

  if (duplicate) showToast('Kode barang sudah ada. Gunakan kode lain.', 'error');
  return valid;
}

function getStockFromForm() {
  return {
    kode: elements.kode.value.trim().toUpperCase(),
    nama: elements.nama.value.trim(),
    kategori: elements.kategori.value,
    lokasi: elements.lokasi.value.trim(),
    rak: elements.rak.value.trim() || '-',
    harga: Number(elements.harga.value),
    stok: Number(elements.stok.value),
    minimum: Number(elements.minimum.value)
  };
}

function resetStockForm() {
  elements.form.reset();
  elements.editIndex.value = '';
  elements.formTitle.textContent = 'Tambah Data Stok';
  elements.toggleForm.textContent = '➕ Tambah Stok';
  clearErrors();
}

function openStockForm(editing = false) {
  elements.formPanel.classList.remove('panel-hidden');
  elements.toggleForm.textContent = editing ? '✕ Tutup Form' : '✕ Tutup Form';
  elements.formPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function closeStockForm() {
  elements.formPanel.classList.add('panel-hidden');
  resetStockForm();
}

function renderStats() {
  const aman = stocks.filter((item) => stockStatus(item).text === 'Aman').length;
  const menipis = stocks.filter((item) => stockStatus(item).text === 'Menipis').length;
  const habis = stocks.filter((item) => stockStatus(item).text === 'Habis').length;
  byId('stat-item').textContent = stocks.length;
  byId('stat-aman').textContent = aman;
  byId('stat-menipis').textContent = menipis;
  byId('stat-habis').textContent = habis;
}

function applyFilter() {
  const search = elements.search.value.trim().toLowerCase();
  const kategori = elements.filterKategori.value;
  const status = elements.filterStatus.value;
  const sortBy = elements.sortBy.value;

  filteredStocks = stocks.filter((item) => {
    const searchText = `${item.kode} ${item.nama} ${item.lokasi} ${item.rak}`.toLowerCase();
    const itemStatus = stockStatus(item).text;
    return (!search || searchText.includes(search)) &&
           (!kategori || item.kategori === kategori) &&
           (!status || itemStatus === status);
  });

  filteredStocks.sort((a, b) => {
    if (sortBy === 'stok' || sortBy === 'harga') return Number(a[sortBy]) - Number(b[sortBy]);
    return String(a[sortBy]).localeCompare(String(b[sortBy]), 'id-ID');
  });
}

function renderTable() {
  applyFilter();
  elements.table.innerHTML = '';

  if (filteredStocks.length === 0) {
    elements.table.innerHTML = `<tr><td colspan="11"><div class="empty"><div class="big">📭</div><p>Data stok tidak ditemukan.</p></div></td></tr>`;
  } else {
    filteredStocks.forEach((item, number) => {
      const originalIndex = stocks.findIndex((s) => s.kode === item.kode);
      const status = stockStatus(item);
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${number + 1}</td>
        <td><span class="code">${item.kode}</span></td>
        <td>${item.nama}</td>
        <td>${item.kategori}</td>
        <td>${item.lokasi}</td>
        <td>${item.rak}</td>
        <td>${rupiah(item.harga)}</td>
        <td><strong>${Number(item.stok).toLocaleString('id-ID')}</strong></td>
        <td>${Number(item.minimum).toLocaleString('id-ID')}</td>
        <td><span class="badge ${status.badge}">${status.icon} ${status.text}</span></td>
        <td>
          <div class="actions">
            <button class="btn btn-sm" data-edit="${originalIndex}">Edit</button>
            <button class="btn btn-sm btn-danger" data-delete="${originalIndex}">Hapus</button>
          </div>
        </td>
      `;
      elements.table.appendChild(row);
    });
  }

  elements.tableInfo.textContent = `Menampilkan ${filteredStocks.length} dari ${stocks.length} data`;
  renderStats();
}

function editStock(index) {
  const item = stocks[index];
  if (!item) return;
  elements.editIndex.value = index;
  elements.formTitle.textContent = 'Edit Data Stok';
  elements.kode.value = item.kode;
  elements.nama.value = item.nama;
  elements.kategori.value = item.kategori;
  elements.lokasi.value = item.lokasi;
  elements.rak.value = item.rak;
  elements.harga.value = item.harga;
  elements.stok.value = item.stok;
  elements.minimum.value = item.minimum;
  openStockForm(true);
}

function deleteStock(index) {
  const item = stocks[index];
  if (!item) return;
  const ok = confirm(`Hapus data stok ${item.kode} - ${item.nama}?`);
  if (!ok) return;
  stocks.splice(index, 1);
  writeStorage('simple_stocks', stocks);
  renderTable();
  showToast('Data stok berhasil dihapus.');
}

function bindEvents() {
  elements.toggleForm.addEventListener('click', () => {
    if (elements.formPanel.classList.contains('panel-hidden')) openStockForm();
    else closeStockForm();
  });

  elements.resetForm.addEventListener('click', resetStockForm);

  elements.form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!validateStockForm()) return;

    const data = getStockFromForm();
    const index = elements.editIndex.value;
    if (index === '') {
      stocks.push(data);
      showToast('Data stok berhasil ditambahkan.');
    } else {
      stocks[Number(index)] = data;
      showToast('Data stok berhasil diperbarui.');
    }
    writeStorage('simple_stocks', stocks);
    closeStockForm();
    renderTable();
  });

  [elements.search, elements.filterKategori, elements.filterStatus, elements.sortBy].forEach((input) => {
    input.addEventListener('input', renderTable);
    input.addEventListener('change', renderTable);
  });

  elements.resetFilter.addEventListener('click', () => {
    elements.search.value = '';
    elements.filterKategori.value = '';
    elements.filterStatus.value = '';
    elements.sortBy.value = 'nama';
    renderTable();
  });

  elements.table.addEventListener('click', (event) => {
    const editButton = event.target.closest('[data-edit]');
    const deleteButton = event.target.closest('[data-delete]');
    if (editButton) editStock(Number(editButton.dataset.edit));
    if (deleteButton) deleteStock(Number(deleteButton.dataset.delete));
  });
}

bindEvents();
renderTable();
