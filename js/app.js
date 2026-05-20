const rupiah = (value) => 'Rp ' + Number(value || 0).toLocaleString('id-ID');
const byId = (id) => document.getElementById(id);

function readStorage(key, defaultValue) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : structuredClone(defaultValue);
  } catch (error) {
    return JSON.parse(JSON.stringify(defaultValue));
  }
}

function writeStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function setActiveNav() {
  const file = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach((link) => {
    const href = link.getAttribute('href');
    link.classList.toggle('active', href === file || (file === 'traking.html' && href === 'tracking.html'));
  });
}

document.addEventListener('DOMContentLoaded', setActiveNav);

function showToast(message, type = 'success') {
  const toast = byId('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.className = `toast ${type === 'error' ? 'error' : ''} show`;
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    toast.classList.remove('show');
  }, 2600);
}

function todayDate() {
  return new Date().toISOString().slice(0, 10);
}

function nowText() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

function stockStatus(item) {
  if (Number(item.stok) <= 0) return { text: 'Habis', badge: 'badge-danger', icon: '🔴' };
  if (Number(item.stok) < Number(item.minimum)) return { text: 'Menipis', badge: 'badge-warning', icon: '🟠' };
  return { text: 'Aman', badge: 'badge-success', icon: '🟢' };
}

function statusBadge(status) {
  if (status === 'Terkirim') return 'badge-success';
  if (status === 'Dalam Perjalanan') return 'badge-info';
  if (status === 'Tiba di Tujuan') return 'badge-warning';
  return 'badge-warning';
}
