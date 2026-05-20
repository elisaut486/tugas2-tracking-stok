let trackings = readStorage('simple_trackings', DEFAULT_TRACKINGS);
let activeDO = null;

const trackingEls = {
  formPanel: byId('do-form-panel'),
  toggleForm: byId('btn-toggle-do'),
  form: byId('do-form'),
  reset: byId('btn-reset-do'),
  noDO: byId('no-do'),
  tanggal: byId('tanggal'),
  nama: byId('nama-penerima'),
  ekspedisi: byId('ekspedisi'),
  paket: byId('paket'),
  total: byId('total'),
  status: byId('status'),
  search: byId('search-do'),
  searchButton: byId('btn-search-do'),
  list: byId('do-list'),
  detail: byId('tracking-detail')
};

function nextDO() {
  const year = new Date().getFullYear();
  const prefix = `DO${year}-`;
  const max = trackings
    .map((item) => item.noDO)
    .filter((no) => no.startsWith(prefix))
    .map((no) => Number(no.replace(prefix, '')) || 0)
    .reduce((a, b) => Math.max(a, b), 0);
  return `${prefix}${String(max + 1).padStart(4, '0')}`;
}

function resetDOForm() {
  trackingEls.form.reset();
  trackingEls.noDO.value = nextDO();
  trackingEls.tanggal.value = todayDate();
  trackingEls.status.value = 'Penerimaan';
  document.querySelectorAll('.form-error').forEach((el) => el.classList.remove('show'));
}

function openDOForm() {
  resetDOForm();
  trackingEls.formPanel.classList.remove('panel-hidden');
  trackingEls.toggleForm.textContent = '✕ Tutup Form';
  trackingEls.formPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function closeDOForm() {
  trackingEls.formPanel.classList.add('panel-hidden');
  trackingEls.toggleForm.textContent = '➕ Buat DO Baru';
}

function validateDOForm() {
  document.querySelectorAll('.form-error').forEach((el) => el.classList.remove('show'));
  let valid = true;
  const required = [
    ['tanggal', trackingEls.tanggal.value],
    ['nama-penerima', trackingEls.nama.value.trim()],
    ['ekspedisi', trackingEls.ekspedisi.value],
    ['paket', trackingEls.paket.value.trim()]
  ];
  required.forEach(([id, value]) => {
    if (!value) { byId(`err-${id}`)?.classList.add('show'); valid = false; }
  });
  if (trackingEls.total.value === '' || Number(trackingEls.total.value) < 0) {
    byId('err-total')?.classList.add('show');
    valid = false;
  }
  return valid;
}

function statusIndex(status) {
  const index = STATUS_STEPS.indexOf(status);
  return index >= 0 ? index : 0;
}

function renderStats() {
  const terkirim = trackings.filter((item) => item.status === 'Terkirim').length;
  const proses = trackings.filter((item) => item.status !== 'Terkirim').length;
  const paketAktif = new Set(trackings.map((item) => item.paket)).size;
  byId('stat-do').textContent = trackings.length;
  byId('stat-proses').textContent = proses;
  byId('stat-terkirim').textContent = terkirim;
  byId('stat-paket').textContent = paketAktif;
}

function renderDOList() {
  trackingEls.list.innerHTML = '';
  if (trackings.length === 0) {
    trackingEls.list.innerHTML = '<div class="empty"><p>Belum ada data DO.</p></div>';
    renderStats();
    return;
  }

  trackings.forEach((item) => {
    const div = document.createElement('div');
    div.className = `do-item ${activeDO === item.noDO ? 'active' : ''}`;
    div.dataset.do = item.noDO;
    div.innerHTML = `
      <strong class="code">${item.noDO}</strong>
      <div>${item.nama}</div>
      <div class="do-meta"><span>${item.ekspedisi}</span><span class="badge ${statusBadge(item.status)}">${item.status}</span></div>
    `;
    trackingEls.list.appendChild(div);
  });
  renderStats();
}

function renderSteps(status) {
  const current = statusIndex(status);
  return `<div class="steps">${STATUS_STEPS.map((step, index) => {
    const cls = index < current ? 'done' : index === current ? 'active' : '';
    const connector = index < STATUS_STEPS.length - 1 ? `<div class="connector ${index < current ? 'done' : ''}"></div>` : '';
    return `<div class="step ${cls}"><div class="step-circle">${index < current ? '✓' : index + 1}</div><small>${step}</small></div>${connector}`;
  }).join('')}</div>`;
}

function renderTimeline(item) {
  return `<div class="timeline">${[...item.timeline].reverse().map((row) => `
    <div class="timeline-row">
      <div><div class="dot"></div></div>
      <div><div class="time">${row.waktu}</div><div>${row.keterangan}</div></div>
    </div>
  `).join('')}</div>`;
}

function renderDetail(noDO) {
  const item = trackings.find((data) => data.noDO.toUpperCase() === String(noDO).trim().toUpperCase());
  if (!item) {
    activeDO = null;
    trackingEls.detail.innerHTML = `<div class="empty"><div class="big">❌</div><p>Nomor DO tidak ditemukan.</p></div>`;
    renderDOList();
    return;
  }

  activeDO = item.noDO;
  trackingEls.search.value = item.noDO;
  trackingEls.detail.innerHTML = `
    <div class="result-head">
      <small>${item.noDO}</small>
      <h2>${item.nama}</h2>
      <span class="badge ${statusBadge(item.status)}">${item.status}</span>
      <div class="meta-grid">
        <div class="meta-box"><span>Tanggal Kirim</span><strong>${item.tanggal}</strong></div>
        <div class="meta-box"><span>Ekspedisi</span><strong>${item.ekspedisi}</strong></div>
        <div class="meta-box"><span>Paket</span><strong>${item.paket}</strong></div>
        <div class="meta-box"><span>Total</span><strong>${rupiah(item.total)}</strong></div>
      </div>
    </div>

    <div class="card" style="box-shadow:none; margin-bottom:16px;">
      <div class="card-header"><h3>Progress Pengiriman</h3></div>
      <div class="card-body">${renderSteps(item.status)}</div>
    </div>

    <div class="card" style="box-shadow:none; margin-bottom:16px;">
      <div class="card-header"><h3>Update Status</h3></div>
      <div class="card-body">
        <div class="filter-row" style="grid-template-columns:1fr 2fr auto;">
          <div class="form-group"><label>Status Baru</label><select class="form-control" id="update-status">${STATUS_STEPS.map((s) => `<option ${s === item.status ? 'selected' : ''}>${s}</option>`).join('')}</select></div>
          <div class="form-group"><label>Keterangan</label><input class="form-control" id="update-note" placeholder="Contoh: Paket tiba di gudang tujuan"></div>
          <button class="btn" id="btn-update-status">Update</button>
        </div>
      </div>
    </div>

    <div class="card" style="box-shadow:none; margin-bottom:0;">
      <div class="card-header"><h3>Riwayat Perjalanan</h3></div>
      <div class="card-body">${renderTimeline(item)}</div>
    </div>
  `;
  renderDOList();
}

function createDO() {
  const noDO = trackingEls.noDO.value;
  const status = trackingEls.status.value;
  const newDO = {
    noDO,
    nama: trackingEls.nama.value.trim(),
    ekspedisi: trackingEls.ekspedisi.value,
    paket: trackingEls.paket.value.trim().toUpperCase(),
    total: Number(trackingEls.total.value),
    tanggal: trackingEls.tanggal.value,
    status,
    timeline: [
      { waktu: nowText(), keterangan: `Delivery Order dibuat dengan status ${status}.` }
    ]
  };
  trackings.unshift(newDO);
  writeStorage('simple_trackings', trackings);
  closeDOForm();
  renderDOList();
  renderDetail(noDO);
  showToast(`DO ${noDO} berhasil dibuat.`);
}

function updateStatus() {
  if (!activeDO) return;
  const item = trackings.find((data) => data.noDO === activeDO);
  if (!item) return;
  const newStatus = byId('update-status').value;
  const note = byId('update-note').value.trim() || `Status diperbarui menjadi ${newStatus}.`;
  item.status = newStatus;
  item.timeline.push({ waktu: nowText(), keterangan: note });
  writeStorage('simple_trackings', trackings);
  renderDetail(item.noDO);
  showToast('Status tracking berhasil diperbarui.');
}

function bindTrackingEvents() {
  trackingEls.toggleForm.addEventListener('click', () => {
    if (trackingEls.formPanel.classList.contains('panel-hidden')) openDOForm();
    else closeDOForm();
  });

  trackingEls.reset.addEventListener('click', resetDOForm);

  trackingEls.form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!validateDOForm()) return;
    createDO();
  });

  trackingEls.searchButton.addEventListener('click', () => renderDetail(trackingEls.search.value));
  trackingEls.search.addEventListener('keyup', (event) => {
    if (event.key === 'Enter') renderDetail(trackingEls.search.value);
  });

  trackingEls.list.addEventListener('click', (event) => {
    const item = event.target.closest('[data-do]');
    if (item) renderDetail(item.dataset.do);
  });

  trackingEls.detail.addEventListener('click', (event) => {
    if (event.target.closest('#btn-update-status')) updateStatus();
  });
}

resetDOForm();
bindTrackingEvents();
renderDOList();
