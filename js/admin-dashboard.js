/**
 * VOKASI INDONESIA - NATIONAL ADMINISTRATOR DASHBOARD CONTROLLER
 * Menangani pengawasan tata kelola nasional, pengaduan maladministrasi,
 * moderasi karya siswa, basis data sekolah, penilaian kepatuhan UU 25/2009,
 * rekomendasi kebijakan Ombudsman RI, audit log akuntabilitas, dan analitik nasional.
 */

let currentAdminTab = 'overview';
let currentComplaintFilter = 'all';

// Chart instances storage for proper canvas destruction
window.adminCharts = {
  overview: null,
  nationalDist: null,
  complaintCategories: null,
  complianceZones: null
};

document.addEventListener('DOMContentLoaded', () => {
  if (!window.VokasiStorage) return;
  checkAdminAuth();
});

// Auth Guard for National Admin
function checkAdminAuth() {
  let user = window.VokasiStorage.getCurrentUser();
  if (!user || user.role !== 'admin') {
    // If in demo, auto-switch to admin
    const autoAdmin = window.VokasiStorage.setDemoSession('admin');
    if (autoAdmin) {
      user = autoAdmin;
      if (window.showToast) window.showToast('Masuk dengan peran Administrator Nasional (Ombudsman & Kemendikbud).', 'info');
    } else {
      window.location.href = 'login.html';
      return;
    }
  }

  initAdminDashboard(user);
}

function initAdminDashboard(user) {
  const userNameEl = document.getElementById('admin-user-name');
  if (userNameEl) userNameEl.textContent = user.name;

  setupAdminSidebar();
  updateAdminBadges();

  // Hash navigation support
  const validTabs = ['overview', 'pengaduan', 'moderasi', 'sekolah', 'lowongan', 'kepatuhan', 'rekomendasi', 'audit', 'pengguna', 'analitik'];
  let initialTab = 'overview';
  if (window.location.hash) {
    const hash = window.location.hash.replace('#', '');
    if (validTabs.includes(hash)) {
      initialTab = hash;
    }
  }

  window.addEventListener('hashchange', () => {
    const hash = window.location.hash.replace('#', '');
    if (validTabs.includes(hash) && hash !== currentAdminTab) {
      renderActiveAdminTab(hash);
    }
  });

  renderActiveAdminTab(initialTab);
}

function setupAdminSidebar() {
  const navItems = document.querySelectorAll('.admin-nav-item');
  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const tab = item.getAttribute('data-tab');
      if (tab === 'logout') {
        window.showConfirmDialog({
          title: 'Konfirmasi Logout Admin',
          message: 'Apakah Anda yakin ingin keluar dari portal pengawasan nasional?',
          confirmText: 'Keluar',
          cancelText: 'Batalkan',
          isDanger: true,
          onConfirm: () => {
            window.VokasiStorage.logout();
            window.location.href = 'login.html';
          }
        });
        return;
      }

      renderActiveAdminTab(tab);
    });
  });

  const toggleBtn = document.getElementById('toggle-admin-sidebar');
  const sidebar = document.getElementById('admin-sidebar');
  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener('click', () => {
      sidebar.classList.toggle('-translate-x-full');
    });
  }
}

function highlightSidebarTab(tab) {
  const navItems = document.querySelectorAll('.admin-nav-item');
  navItems.forEach(item => {
    const itemTab = item.getAttribute('data-tab');
    if (itemTab === tab) {
      item.classList.add('active', 'bg-amber-600', 'text-white');
      item.classList.remove('text-slate-400', 'hover:bg-slate-800', 'hover:text-white');
    } else if (itemTab !== 'logout') {
      item.classList.remove('active', 'bg-amber-600', 'text-white');
      item.classList.add('text-slate-400', 'hover:bg-slate-800', 'hover:text-white');
    }
  });
}

function updateAdminBadges() {
  const complaints = window.VokasiStorage.getComplaints ? window.VokasiStorage.getComplaints() : [];
  const activeComplaints = complaints.filter(c => c.status !== 'selesai' && c.status !== 'ditolak');
  const pending = window.VokasiStorage.getPendingSubmissions ? window.VokasiStorage.getPendingSubmissions() : [];

  const compBadge = document.getElementById('badge-complaints-count');
  if (compBadge) {
    compBadge.textContent = activeComplaints.length;
    compBadge.style.display = activeComplaints.length > 0 ? 'inline-block' : 'none';
  }

  const modBadge = document.getElementById('badge-moderation-count');
  if (modBadge) {
    modBadge.textContent = pending.length;
    modBadge.style.display = pending.length > 0 ? 'inline-block' : 'none';
  }

  const jobs = window.VokasiStorage.getJobs ? window.VokasiStorage.getJobs().filter(j => j.status === 'active') : [];
  const jobsBadge = document.getElementById('badge-jobs-count');
  if (jobsBadge) {
    jobsBadge.textContent = jobs.length;
    jobsBadge.style.display = jobs.length > 0 ? 'inline-block' : 'none';
  }
}

function renderActiveAdminTab(tab) {
  currentAdminTab = tab;
  if (window.location.hash !== `#${tab}`) {
    window.location.hash = tab;
  }

  document.querySelectorAll('.admin-tab-panel').forEach(p => p.classList.add('hidden'));
  const panel = document.getElementById(`admin-panel-${tab}`);
  if (panel) panel.classList.remove('hidden');

  highlightSidebarTab(tab);
  updateAdminBadges();

  switch (tab) {
    case 'overview':
      renderAdminOverview();
      break;
    case 'pengaduan':
      renderComplaintsManagement();
      break;
    case 'moderasi':
      renderPendingModeration();
      break;
    case 'sekolah':
      renderSchoolsManagement();
      break;
    case 'lowongan':
      renderAdminBkkManagement();
      break;
    case 'kepatuhan':
      renderComplianceManagement();
      break;
    case 'rekomendasi':
      renderRecommendationsManagement();
      break;
    case 'audit':
      renderAuditLogs();
      break;
    case 'pengguna':
      renderVerifiersManagement();
      break;
    case 'analitik':
      renderNationalAnalytics();
      break;
    default:
      renderAdminOverview();
  }

  if (window.lucide) window.lucide.createIcons();
}
window.renderActiveAdminTab = renderActiveAdminTab;

// ================= 1. ADMIN OVERVIEW =================
function renderAdminOverview() {
  const schools = window.VokasiStorage.getSchools();
  const pending = window.VokasiStorage.getPendingSubmissions();
  const complaints = window.VokasiStorage.getComplaints ? window.VokasiStorage.getComplaints() : [];
  const evaluations = window.VokasiStorage.getComplianceEvaluations ? window.VokasiStorage.getComplianceEvaluations() : [];

  const activeComplaints = complaints.filter(c => c.status !== 'selesai' && c.status !== 'ditolak');

  const schoolsKpi = document.getElementById('admin-kpi-schools');
  if (schoolsKpi) schoolsKpi.textContent = '14.320+';

  const compKpi = document.getElementById('admin-kpi-complaints');
  if (compKpi) compKpi.textContent = activeComplaints.length;

  const pendKpi = document.getElementById('admin-kpi-pending');
  if (pendKpi) pendKpi.textContent = pending.length;

  const complianceKpi = document.getElementById('admin-kpi-compliance');
  if (complianceKpi) {
    if (evaluations.length > 0) {
      const avgScore = (evaluations.reduce((sum, e) => sum + (e.score || 0), 0) / evaluations.length).toFixed(1);
      complianceKpi.textContent = `${avgScore}%`;
    } else {
      complianceKpi.textContent = '90.6%';
    }
  }

  // Mini moderation table
  const tbody = document.getElementById('admin-overview-pending-tbody');
  if (tbody) {
    if (pending.length === 0) {
      tbody.innerHTML = `<tr><td colspan="4" class="text-center py-6 text-xs text-slate-500">Semua pengajuan telah dimoderasi.</td></tr>`;
    } else {
      tbody.innerHTML = pending.slice(0, 3).map(sub => `
        <tr>
          <td>
            <div class="font-bold text-slate-900">${sub.title}</div>
            <div class="text-[11px] text-slate-500">${sub.schoolName}</div>
          </td>
          <td><span class="institutional-badge text-[10px]">${sub.category}</span></td>
          <td class="text-xs text-slate-500">${sub.submittedDate}</td>
          <td class="text-right">
            <button onclick="renderActiveAdminTab('moderasi')" class="text-amber-600 hover:text-amber-800 text-xs font-bold">Tinjau Berkas →</button>
          </td>
        </tr>
      `).join('');
    }
  }

  initAdminMiniChart();
}

function initAdminMiniChart() {
  const canvas = document.getElementById('admin-overview-chart');
  if (!canvas || !window.Chart) return;

  if (window.adminCharts.overview) {
    window.adminCharts.overview.destroy();
  }

  const ctx = canvas.getContext('2d');
  window.adminCharts.overview = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Jawa Barat', 'Jawa Tengah', 'Jawa Timur', 'Sumatera', 'Sulawesi', 'Bali & Nusa'],
      datasets: [{
        label: 'Sebaran SMK Terverifikasi',
        data: [2840, 2410, 2650, 1490, 680, 520],
        backgroundColor: '#D97706',
        borderRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: { beginAtZero: true }
      }
    }
  });
}

// ================= 2. PENGADUAN & MALADMINISTRASI =================
function renderComplaintsManagement(filter = currentComplaintFilter) {
  currentComplaintFilter = filter;
  const tbody = document.getElementById('admin-complaints-table-tbody');
  if (!tbody || !window.VokasiStorage.getComplaints) return;

  const allComplaints = window.VokasiStorage.getComplaints();

  // Update stat counters
  const totalCount = allComplaints.length;
  const newCount = allComplaints.filter(c => c.status === 'baru').length;
  const investigatingCount = allComplaints.filter(c => c.status === 'investigasi').length;
  const resolvedCount = allComplaints.filter(c => c.status === 'selesai').length;

  const totalEl = document.getElementById('stat-complaints-total');
  const newEl = document.getElementById('stat-complaints-new');
  const invEl = document.getElementById('stat-complaints-investigating');
  const resEl = document.getElementById('stat-complaints-resolved');

  if (totalEl) totalEl.textContent = `${totalCount} Kasus`;
  if (newEl) newEl.textContent = newCount;
  if (invEl) invEl.textContent = investigatingCount;
  if (resEl) resEl.textContent = resolvedCount;

  // Filter list
  let filtered = allComplaints;
  if (filter !== 'all') {
    filtered = allComplaints.filter(c => c.status === filter);
  }

  if (filtered.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" class="text-center py-10 text-slate-500 text-xs">
          <div class="w-12 h-12 rounded-full bg-slate-100 text-slate-400 mx-auto flex items-center justify-center mb-2">
            <i data-lucide="inbox" class="w-6 h-6"></i>
          </div>
          Tidak ada laporan pengaduan dengan status <strong>"${filter.toUpperCase()}"</strong> saat ini.
        </td>
      </tr>
    `;
    if (window.lucide) window.lucide.createIcons();
    return;
  }

  tbody.innerHTML = filtered.map(c => {
    let priorityBadge = '';
    if (c.priority === 'Kritis') {
      priorityBadge = '<span class="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-100 text-rose-800 border border-rose-200">Kritis</span>';
    } else if (c.priority === 'Tinggi') {
      priorityBadge = '<span class="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-200">Tinggi</span>';
    } else {
      priorityBadge = '<span class="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-800 border border-blue-200">Sedang</span>';
    }

    let statusBadge = '';
    if (c.status === 'baru') {
      statusBadge = '<span class="px-2.5 py-1 rounded-full text-[10px] font-bold bg-rose-100 text-rose-800 flex items-center gap-1 w-max"><span class="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse"></span>Baru Masuk</span>';
    } else if (c.status === 'investigasi') {
      statusBadge = '<span class="px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 flex items-center gap-1 w-max"><span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span>Investigasi</span>';
    } else if (c.status === 'selesai') {
      statusBadge = '<span class="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 flex items-center gap-1 w-max"><i data-lucide="check" class="w-3 h-3"></i>Selesai</span>';
    } else {
      statusBadge = '<span class="px-2.5 py-1 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700 w-max">Ditolak</span>';
    }

    return `
      <tr>
        <td>
          <div class="font-mono text-xs font-bold text-slate-900">${c.ticketNo}</div>
          <div class="text-[11px] text-slate-500">${c.date}</div>
        </td>
        <td>
          <div class="font-bold text-slate-800 text-xs">${c.complainant}</div>
          <div class="text-[11px] text-slate-500 font-mono">${c.contact}</div>
        </td>
        <td>
          <div class="font-semibold text-slate-900 text-xs">${c.schoolName}</div>
        </td>
        <td>
          <div class="font-bold text-slate-800 text-xs max-w-xs truncate" title="${c.title}">${c.title}</div>
          <span class="text-[10px] text-rose-700 bg-rose-50 px-1.5 py-0.5 rounded font-medium">${c.category}</span>
        </td>
        <td>${priorityBadge}</td>
        <td>${statusBadge}</td>
        <td class="text-right">
          <div class="flex items-center justify-end gap-1.5">
            <button onclick="openFollowupComplaintModal('${c.id}')" class="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-50 text-amber-700 hover:bg-amber-100 transition" title="Tindak Lanjut & Investigasi">
              Tindak Lanjut
            </button>
            <button onclick="openDetailComplaintModal('${c.id}')" class="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition" title="Lihat Lembar Pengawasan">
              <i data-lucide="eye" class="w-4 h-4"></i>
            </button>
            <button onclick="deleteComplaintAction('${c.id}')" class="p-1.5 rounded-lg text-rose-500 hover:text-rose-700 hover:bg-rose-50 transition" title="Hapus Laporan">
              <i data-lucide="trash-2" class="w-4 h-4"></i>
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join('');

  if (window.lucide) window.lucide.createIcons();
}
window.renderComplaintsManagement = renderComplaintsManagement;

function filterComplaints(filter) {
  document.querySelectorAll('.complaint-filter-btn').forEach(btn => {
    if (btn.getAttribute('data-filter') === filter) {
      btn.className = 'complaint-filter-btn px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-900 text-white';
    } else {
      btn.className = 'complaint-filter-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 text-slate-600 hover:bg-slate-200';
    }
  });

  renderComplaintsManagement(filter);
}
window.filterComplaints = filterComplaints;

function openAddComplaintModal() {
  const modal = document.getElementById('modal-add-complaint');
  if (!modal) return;

  const form = document.getElementById('form-add-complaint');
  if (form) form.reset();

  const ticketNo = `OMBUD-VOK-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 900) + 100)}`;
  const ticketInput = document.getElementById('comp-ticket-no');
  if (ticketInput) ticketInput.value = ticketNo;

  // Populate school select
  const schoolSelect = document.getElementById('comp-school-select');
  if (schoolSelect) {
    const schools = window.VokasiStorage.getSchools();
    schoolSelect.innerHTML = schools.map(s => `
      <option value="${s.id}">${s.name} (${s.city})</option>
    `).join('');
  }

  modal.classList.add('active');
  if (window.lucide) window.lucide.createIcons();
}
window.openAddComplaintModal = openAddComplaintModal;

function closeAddComplaintModal() {
  const modal = document.getElementById('modal-add-complaint');
  if (modal) modal.classList.remove('active');
}
window.closeAddComplaintModal = closeAddComplaintModal;

function handleSaveComplaint(e) {
  e.preventDefault();
  const ticketNo = document.getElementById('comp-ticket-no').value;
  const priority = document.getElementById('comp-priority').value;
  const complainant = document.getElementById('comp-complainant').value.trim();
  const contact = document.getElementById('comp-contact').value.trim();
  const schoolSelect = document.getElementById('comp-school-select');
  const schoolId = schoolSelect.value;
  const schoolName = schoolSelect.options[schoolSelect.selectedIndex]?.text?.split(' (')[0] || 'Sekolah Vokasi';
  const category = document.getElementById('comp-category').value;
  const title = document.getElementById('comp-title').value.trim();
  const description = document.getElementById('comp-desc').value.trim();

  const now = new Date();
  const dateStr = now.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });

  const newComplaint = {
    id: 'aduan-' + Date.now(),
    ticketNo,
    date: dateStr,
    complainant,
    contact,
    schoolId,
    schoolName,
    category,
    status: 'baru',
    priority,
    title,
    description,
    evidenceUrl: '',
    findings: 'Laporan baru diregistrasi ke sistem intake Ombudsman.',
    recommendation: 'Menunggu penugasan verifikator lapangan.'
  };

  window.VokasiStorage.saveComplaint(newComplaint);
  closeAddComplaintModal();
  renderComplaintsManagement();
  updateAdminBadges();

  if (window.showModalAlert) {
    window.showModalAlert({
      title: 'Pengaduan Berhasil Dicatat!',
      message: `Laporan pengaduan masyarakat atas "${title}" telah resmi terdaftar dengan Nomor Tiket ${ticketNo}.`,
      type: 'success',
      details: `
        <div class="space-y-1 text-xs">
          <div><strong>Nomor Tiket:</strong> <span class="font-mono text-blue-700">${ticketNo}</span></div>
          <div><strong>Sekolah Terlapor:</strong> ${schoolName}</div>
          <div><strong>Kategori:</strong> ${category} • <strong>Prioritas:</strong> ${priority}</div>
          <div class="mt-1 text-slate-500 italic">Kerahasiaan identitas pelapor dilindungi berdasarkan UU No. 37/2008.</div>
        </div>
      `
    });
  }
}
window.handleSaveComplaint = handleSaveComplaint;

function openFollowupComplaintModal(id) {
  const comp = window.VokasiStorage.getComplaintById(id);
  if (!comp) return;

  const modal = document.getElementById('modal-followup-complaint');
  if (!modal) return;

  document.getElementById('followup-comp-id').value = comp.id;
  document.getElementById('followup-comp-title').textContent = `${comp.ticketNo} - ${comp.title}`;
  document.getElementById('followup-comp-meta').textContent = `Sekolah: ${comp.schoolName} • Kategori: ${comp.category} • Pelapor: ${comp.complainant}`;
  document.getElementById('followup-comp-status').value = comp.status;
  document.getElementById('followup-comp-findings').value = comp.findings || '';
  document.getElementById('followup-comp-recommendation').value = comp.recommendation || '';

  modal.classList.add('active');
  if (window.lucide) window.lucide.createIcons();
}
window.openFollowupComplaintModal = openFollowupComplaintModal;

function closeFollowupComplaintModal() {
  const modal = document.getElementById('modal-followup-complaint');
  if (modal) modal.classList.remove('active');
}
window.closeFollowupComplaintModal = closeFollowupComplaintModal;

function handleSaveFollowupComplaint(e) {
  e.preventDefault();
  const id = document.getElementById('followup-comp-id').value;
  const comp = window.VokasiStorage.getComplaintById(id);
  if (!comp) return;

  const status = document.getElementById('followup-comp-status').value;
  const findings = document.getElementById('followup-comp-findings').value.trim();
  const recommendation = document.getElementById('followup-comp-recommendation').value.trim();

  comp.status = status;
  comp.findings = findings;
  comp.recommendation = recommendation;

  window.VokasiStorage.saveComplaint(comp);
  closeFollowupComplaintModal();
  renderComplaintsManagement();
  updateAdminBadges();

  const statusLabels = {
    baru: 'Baru Masuk',
    investigasi: 'Dalam Investigasi',
    selesai: 'Selesai / Teratasi',
    ditolak: 'Ditolak'
  };

  if (window.showModalAlert) {
    window.showModalAlert({
      title: 'Tindak Lanjut Berhasil Disimpan!',
      message: `Status penanganan tiket ${comp.ticketNo} diperbarui menjadi "${statusLabels[status] || status}".`,
      type: 'success',
      details: `
        <div class="space-y-1 text-xs">
          <div><strong>Temuan Lapangan:</strong> ${findings || '-'}</div>
          <div><strong>Rekomendasi Tindakan:</strong> ${recommendation || '-'}</div>
        </div>
      `
    });
  }
}
window.handleSaveFollowupComplaint = handleSaveFollowupComplaint;

function openDetailComplaintModal(id) {
  const comp = window.VokasiStorage.getComplaintById(id);
  if (!comp) return;

  const modal = document.getElementById('modal-detail-complaint');
  if (!modal) return;

  document.getElementById('detail-comp-ticket').textContent = `Tiket Resmi: ${comp.ticketNo} • Tanggal: ${comp.date}`;

  const contentEl = document.getElementById('detail-comp-content');
  contentEl.innerHTML = `
    <div class="space-y-4">
      <div class="p-4 bg-slate-50 rounded-xl border border-slate-200">
        <div class="flex items-center justify-between mb-2">
          <span class="font-bold text-slate-900 text-sm">${comp.title}</span>
          <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800 uppercase">${comp.status}</span>
        </div>
        <div class="grid grid-cols-2 gap-2 text-xs text-slate-600 mb-2">
          <div><strong>Sekolah Terlapor:</strong> ${comp.schoolName}</div>
          <div><strong>Kategori:</strong> ${comp.category}</div>
          <div><strong>Pelapor:</strong> ${comp.complainant}</div>
          <div><strong>Kontak:</strong> ${comp.contact}</div>
        </div>
        <p class="text-xs text-slate-700 bg-white p-3 rounded-lg border border-slate-200 leading-relaxed">
          <strong>Uraian Laporan:</strong><br>${comp.description}
        </p>
      </div>

      <div class="p-4 bg-blue-50 border border-blue-200 rounded-xl">
        <h4 class="font-bold text-blue-900 mb-1 flex items-center gap-1.5">
          <i data-lucide="search" class="w-4 h-4"></i> Temuan Hasil Investigasi Ombudsman
        </h4>
        <p class="text-xs text-blue-800 leading-relaxed">
          ${comp.findings || 'Belum ada catatan investigasi lapangan yang dimasukkan.'}
        </p>
      </div>

      <div class="p-4 bg-emerald-50 border border-emerald-200 rounded-xl">
        <h4 class="font-bold text-emerald-900 mb-1 flex items-center gap-1.5">
          <i data-lucide="check-circle-2" class="w-4 h-4"></i> Instruksi & Rekomendasi Ombudsman RI
        </h4>
        <p class="text-xs text-emerald-800 leading-relaxed">
          ${comp.recommendation || 'Menunggu penetapan tindakan korektif.'}
        </p>
      </div>
    </div>
  `;

  modal.classList.add('active');
  if (window.lucide) window.lucide.createIcons();
}
window.openDetailComplaintModal = openDetailComplaintModal;

function closeDetailComplaintModal() {
  const modal = document.getElementById('modal-detail-complaint');
  if (modal) modal.classList.remove('active');
}
window.closeDetailComplaintModal = closeDetailComplaintModal;

function deleteComplaintAction(id) {
  const comp = window.VokasiStorage.getComplaintById(id);
  if (!comp) return;

  window.showConfirmDialog({
    title: 'Hapus Laporan Pengaduan?',
    message: `Apakah Anda yakin ingin menghapus arsip tiket ${comp.ticketNo} (${comp.title}) dari database Ombudsman? Tindakan ini tidak dapat dibatalkan.`,
    confirmText: 'Ya, Hapus Arsip',
    cancelText: 'Batalkan',
    isDanger: true,
    onConfirm: () => {
      const success = window.VokasiStorage.deleteComplaint(id);
      if (success) {
        renderComplaintsManagement();
        updateAdminBadges();
        if (window.showModalAlert) {
          window.showModalAlert({
            title: 'Laporan Pengaduan Dihapus',
            message: `Tiket ${comp.ticketNo} telah dihapus dari basis data aktif pengawasan.`,
            type: 'info'
          });
        }
      }
    }
  });
}
window.deleteComplaintAction = deleteComplaintAction;

// ================= 3. MODERASI KARYA (APPROVE / REJECT) =================
function renderPendingModeration() {
  const container = document.getElementById('admin-moderation-container');
  if (!container) return;

  const pending = window.VokasiStorage.getPendingSubmissions();

  if (pending.length === 0) {
    container.innerHTML = `
      <div class="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-lg mx-auto">
        <div class="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 mx-auto flex items-center justify-center mb-3">
          <i data-lucide="check-check" class="w-7 h-7"></i>
        </div>
        <h3 class="text-base font-bold text-slate-900 mb-1">Seluruh Berkas Telah Dimoderasi</h3>
        <p class="text-xs text-slate-500">Tidak ada pengajuan karya siswa yang tertunda saat ini.</p>
      </div>
    `;
    if (window.lucide) window.lucide.createIcons();
    return;
  }

  container.innerHTML = pending.map(sub => `
    <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
      <div class="flex flex-col md:flex-row md:items-start justify-between gap-4">
        
        <div class="flex items-start gap-4">
          <img src="${sub.coverImage}" alt="${sub.title}" class="w-24 h-24 rounded-xl object-cover border border-slate-200 shrink-0">
          <div>
            <div class="flex items-center gap-2 mb-1">
              <span class="institutional-badge text-[10px]">${sub.category}</span>
              <span class="text-xs text-slate-400">Diajukan: ${sub.submittedDate}</span>
            </div>
            <h3 class="text-base font-bold text-slate-900">${sub.title}</h3>
            <p class="text-xs text-blue-600 font-semibold mt-0.5">
              ${sub.schoolName} — Siswa: ${sub.studentName}
            </p>
            <p class="text-xs text-slate-600 mt-2 leading-relaxed max-w-2xl">
              ${sub.summary}
            </p>
          </div>
        </div>

        <div class="flex sm:flex-col items-center gap-2 shrink-0">
          <button onclick="approveSubmissionAction('${sub.id}')" class="w-full btn-accent text-xs py-2 px-3.5 bg-emerald-600 hover:bg-emerald-700 shadow-sm">
            <i data-lucide="check" class="w-4 h-4"></i>
            <span>Setujui & Terbitkan</span>
          </button>
          
          <button onclick="rejectSubmissionAction('${sub.id}')" class="w-full btn-secondary text-xs py-2 px-3.5 text-rose-600 hover:bg-rose-50 border-rose-200">
            <i data-lucide="x" class="w-4 h-4"></i>
            <span>Tolak dengan Alasan</span>
          </button>
        </div>

      </div>

      <div class="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
        <span>Pengawasan Keterbukaan Informasi • Kriteria Standardisasi Vokasi</span>
        <button onclick="window.openLightbox('${sub.coverImage}', '${sub.title.replace(/'/g, "\\'")}')" class="text-blue-600 hover:underline flex items-center gap-1">
          <i data-lucide="image" class="w-3.5 h-3.5"></i> Periksa Bukti Foto
        </button>
      </div>
    </div>
  `).join('');

  if (window.lucide) window.lucide.createIcons();
}
window.renderPendingModeration = renderPendingModeration;

function approveSubmissionAction(subId) {
  const sub = (window.VokasiStorage.getSubmissions() || []).find(s => s.id === subId);
  const title = sub ? sub.title : 'Karya Siswa';
  const schoolName = sub ? sub.schoolName : 'Sekolah';

  window.showConfirmDialog({
    title: 'Setujui Publikasi Karya Nasional?',
    message: `Karya ini akan langsung ditayangkan di etalase nasional Vokasi Indonesia dan dapat diakses oleh publik serta mitra industri.`,
    details: `
      <div class="space-y-1 text-xs">
        <div><strong>Karya:</strong> ${title}</div>
        <div><strong>Institusi Pengusul:</strong> ${schoolName}</div>
        <div><strong>Kategori:</strong> ${sub ? sub.category : '-'}</div>
      </div>
    `,
    confirmText: 'Ya, Setujui & Tayangkan',
    cancelText: 'Batalkan',
    onConfirm: () => {
      const success = window.VokasiStorage.approveSubmission(subId, 'Dokumentasi teruji dan memenuhi kriteria standar Showcase Nasional.');
      if (success) {
        renderPendingModeration();
        renderAdminOverview();
        renderAuditLogs();
        updateAdminBadges();

        if (window.showModalAlert) {
          window.showModalAlert({
            title: 'Karya Berhasil Disetujui!',
            message: `Karya inovasi "${title}" dari ${schoolName} telah diverifikasi dan resmi ditayangkan di portal etalase nasional.`,
            type: 'success',
            details: `
              <div class="space-y-1 text-xs">
                <div><strong>Status:</strong> <span class="badge-status badge-published">TERBIT NASIONAL</span></div>
                <div><strong>Catatan Verifikator:</strong> Lolos standar pengujian teknis & etalase publik.</div>
              </div>
            `
          });
        }
      }
    }
  });
}
window.approveSubmissionAction = approveSubmissionAction;

function rejectSubmissionAction(subId) {
  const sub = (window.VokasiStorage.getSubmissions() || []).find(s => s.id === subId);
  const modal = document.getElementById('moderation-reject-modal');
  if (!modal) return;

  document.getElementById('reject-sub-id').value = subId;
  document.getElementById('reject-sub-info').textContent = sub ? `${sub.title} — ${sub.schoolName}` : 'Karya Siswa';
  document.getElementById('reject-sub-reason').value = 'Dokumentasi foto pengujian teknis atau spesifikasi alat belum memenuhi standar etalase nasional.';

  modal.classList.add('active');
  if (window.lucide) window.lucide.createIcons();
}
window.rejectSubmissionAction = rejectSubmissionAction;

function closeRejectModal() {
  const modal = document.getElementById('moderation-reject-modal');
  if (modal) modal.classList.remove('active');
}
window.closeRejectModal = closeRejectModal;

function handleConfirmReject(e) {
  e.preventDefault();
  const subId = document.getElementById('reject-sub-id').value;
  const reason = document.getElementById('reject-sub-reason').value.trim();

  const success = window.VokasiStorage.rejectSubmission(subId, reason);
  closeRejectModal();

  if (success) {
    renderPendingModeration();
    renderAdminOverview();
    renderAuditLogs();
    updateAdminBadges();

    if (window.showModalAlert) {
      window.showModalAlert({
        title: 'Pengajuan Karya Ditolak',
        message: 'Catatan penolakan telah dikirimkan ke sekolah pengusul dan tercatat secara transparan pada log audit pengawasan.',
        type: 'warning',
        details: `
          <div class="text-xs">
            <strong>Catatan untuk Sekolah:</strong>
            <p class="mt-1 text-slate-700 italic">"${reason}"</p>
          </div>
        `
      });
    }
  }
}
window.handleConfirmReject = handleConfirmReject;

// ================= 4. MANAJEMEN BASIS DATA SEKOLAH =================
function renderSchoolsManagement() {
  const tbody = document.getElementById('admin-schools-table-tbody');
  if (!tbody) return;

  const schools = window.VokasiStorage.getSchools();

  tbody.innerHTML = schools.map(s => `
    <tr>
      <td>
        <div class="flex items-center gap-3">
          <img src="${s.logo}" alt="${s.name}" class="w-10 h-10 rounded-lg object-cover border border-slate-200 shrink-0">
          <div>
            <span class="font-bold text-slate-900 block">${s.name}</span>
            <span class="text-xs text-slate-500 font-mono">NPSN: ${s.npsn}</span>
          </div>
        </div>
      </td>
      <td>${s.city}, ${s.province}</td>
      <td>
        <span class="badge-status ${s.verified ? 'badge-published' : 'badge-pending'}">
          ${s.verified ? 'Terverifikasi' : 'Menunggu Validasi'}
        </span>
      </td>
      <td class="text-xs font-semibold text-slate-700">${s.accreditation.split(' ')[0]}</td>
      <td class="text-xs font-mono text-blue-600">${s.officialWebsite ? s.officialWebsite.replace('https://', '') : '-'}</td>
      <td class="text-right">
        <button onclick="toggleSchoolVerify('${s.id}')" class="text-xs font-semibold ${s.verified ? 'text-amber-600 hover:text-amber-700' : 'text-emerald-600 hover:text-emerald-700'} hover:underline mr-2">
          ${s.verified ? 'Bekukan' : 'Verifikasi'}
        </button>
        <a href="school-detail.html?id=${s.id}" target="_blank" class="text-xs text-blue-600 hover:underline">
          Profil Publik
        </a>
      </td>
    </tr>
  `).join('');

  if (window.lucide) window.lucide.createIcons();
}
window.renderSchoolsManagement = renderSchoolsManagement;

function toggleSchoolVerify(schoolId) {
  const school = window.VokasiStorage.getSchoolById(schoolId);
  if (!school) return;

  const willVerify = !school.verified;
  const actionTitle = willVerify ? 'Verifikasi Legitimasi Sekolah?' : 'Bekukan Status Verifikasi?';
  const actionMsg = willVerify 
    ? `Apakah Anda yakin ingin memverifikasi "${school.name}"? Status terverifikasi menjamin keaslian data NPSN bagi publik.`
    : `Apakah Anda yakin ingin menangguhkan verifikasi "${school.name}"? Sekolah tidak akan menampilkan lencana institusi resmi.`;

  window.showConfirmDialog({
    title: actionTitle,
    message: actionMsg,
    details: `
      <div class="space-y-1 text-xs">
        <div><strong>Institusi:</strong> ${school.name}</div>
        <div><strong>NPSN:</strong> ${school.npsn} • <strong>Wilayah:</strong> ${school.city}, ${school.province}</div>
      </div>
    `,
    confirmText: willVerify ? 'Verifikasi Sekolah' : 'Bekukan',
    cancelText: 'Batalkan',
    isDanger: !willVerify,
    onConfirm: () => {
      school.verified = willVerify;
      window.VokasiStorage.saveSchool(school);
      renderSchoolsManagement();
      renderAdminOverview();

      if (window.showModalAlert) {
        window.showModalAlert({
          title: willVerify ? 'Sekolah Resmi Terverifikasi!' : 'Status Verifikasi Dibekukan',
          message: `Status sekolah "${school.name}" berhasil diubah menjadi: ${willVerify ? 'Terverifikasi Resmi' : 'Menunggu Validasi'}.`,
          type: willVerify ? 'success' : 'warning'
        });
      }
    }
  });
}
window.toggleSchoolVerify = toggleSchoolVerify;

function openAddSchoolModal() {
  const modal = document.getElementById('admin-school-modal');
  if (!modal) return;
  document.getElementById('admin-school-form').reset();
  modal.classList.add('active');
  if (window.lucide) window.lucide.createIcons();
}
window.openAddSchoolModal = openAddSchoolModal;

function closeAddSchoolModal() {
  const modal = document.getElementById('admin-school-modal');
  if (modal) modal.classList.remove('active');
}
window.closeAddSchoolModal = closeAddSchoolModal;

function handleSaveSchool(e) {
  e.preventDefault();
  const name = document.getElementById('admin-form-school-name').value.trim();
  const npsn = document.getElementById('admin-form-school-npsn').value.trim();
  const city = document.getElementById('admin-form-school-city').value.trim();
  const province = document.getElementById('admin-form-school-province').value.trim();
  const accreditation = document.getElementById('admin-form-school-accreditation').value;
  const principal = document.getElementById('admin-form-school-principal').value.trim();
  const officialWebsite = document.getElementById('admin-form-school-website').value.trim();

  const id = 'smk-' + npsn;
  const newSchool = {
    id,
    name,
    npsn,
    city,
    province,
    accreditation,
    principal: principal || 'Kepala Sekolah',
    officialWebsite: officialWebsite || '',
    websiteStatus: officialWebsite ? 'Tersedia & Terverifikasi' : 'Dalam Pengembangan',
    verified: true,
    logo: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=300&auto=format&fit=crop&q=80',
    coverImage: 'https://images.unsplash.com/photo-1562774053-701939374585?w=1200&auto=format&fit=crop&q=80',
    programs: [],
    facilities: ['Ruang Kelas Representatif', 'Laboratorium Praktik'],
    stats: { students: 1200, teachers: 85, partners: 30, absorptionRate: 90 }
  };

  window.VokasiStorage.saveSchool(newSchool);
  closeAddSchoolModal();
  renderSchoolsManagement();
  renderAdminOverview();

  if (window.showModalAlert) {
    window.showModalAlert({
      title: 'Sekolah Baru Berhasil Didaftarkan!',
      message: `Institusi "${name}" telah ditambahkan ke database nasional dengan status Terverifikasi.`,
      type: 'success',
      details: `
        <div class="space-y-1 text-xs">
          <div><strong>Institusi:</strong> ${name} (NPSN: ${npsn})</div>
          <div><strong>Wilayah:</strong> ${city}, ${province}</div>
          <div><strong>Akreditasi:</strong> ${accreditation}</div>
        </div>
      `
    });
  }
}
window.handleSaveSchool = handleSaveSchool;

// ================= 5. STANDAR KEPATUHAN PELAYANAN (UU 25/2009) =================
function renderComplianceManagement() {
  const tbody = document.getElementById('admin-compliance-table-tbody');
  if (!tbody || !window.VokasiStorage.getComplianceEvaluations) return;

  const evaluations = window.VokasiStorage.getComplianceEvaluations();

  const greenCount = evaluations.filter(e => e.zone === 'Hijau').length;
  const yellowCount = evaluations.filter(e => e.zone === 'Kuning').length;
  const redCount = evaluations.filter(e => e.zone === 'Merah').length;

  const gEl = document.getElementById('stat-zone-green');
  const yEl = document.getElementById('stat-zone-yellow');
  const rEl = document.getElementById('stat-zone-red');

  if (gEl) gEl.textContent = `${greenCount} Sekolah`;
  if (yEl) yEl.textContent = `${yellowCount} Sekolah`;
  if (rEl) rEl.textContent = `${redCount} Sekolah`;

  tbody.innerHTML = evaluations.map(e => {
    let zoneBadge = '';
    if (e.zone === 'Hijau') {
      zoneBadge = '<span class="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">Zona Hijau (Tinggi)</span>';
    } else if (e.zone === 'Kuning') {
      zoneBadge = '<span class="px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-300">Zona Kuning (Sedang)</span>';
    } else {
      zoneBadge = '<span class="px-2.5 py-1 rounded-full text-[10px] font-bold bg-rose-100 text-rose-800 border border-rose-300">Zona Merah (Rendah)</span>';
    }

    return `
      <tr>
        <td>
          <div class="font-bold text-slate-900 text-xs">${e.schoolName}</div>
          <div class="text-[11px] text-slate-500 font-mono">NPSN: ${e.npsn || '-'}</div>
        </td>
        <td class="text-xs text-slate-600">${e.province || '-'}</td>
        <td>
          <div class="flex items-center gap-2">
            <span class="font-mono font-black text-sm text-slate-900">${e.score}</span>
            ${zoneBadge}
          </div>
        </td>
        <td class="text-xs text-slate-700 max-w-sm truncate" title="${e.notes}">
          ${e.notes}
        </td>
        <td>
          <div class="text-xs font-semibold text-slate-800">${e.lastEvaluated}</div>
          <div class="text-[10px] text-slate-500">${e.evaluator}</div>
        </td>
        <td class="text-right">
          <button onclick="openComplianceEvaluationModal('${e.id}')" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition">
            Nilai Ulang / Edit
          </button>
        </td>
      </tr>
    `;
  }).join('');

  if (window.lucide) window.lucide.createIcons();
}
window.renderComplianceManagement = renderComplianceManagement;

function recalculateComplianceScore() {
  const criteria = [
    'crit-maklumat',
    'crit-bos',
    'crit-sp4n',
    'crit-domain',
    'crit-disabilitas',
    'crit-ppdb',
    'crit-kompensasi',
    'crit-sop'
  ];

  let checkedCount = 0;
  criteria.forEach(id => {
    const el = document.getElementById(id);
    if (el && el.checked) checkedCount++;
  });

  const score = Math.round(checkedCount * 12.5); // 8 items = 100 max
  let zone = 'Hijau';
  let zoneColor = 'bg-emerald-600';
  let scoreColor = 'bg-emerald-100 text-emerald-800';

  if (score < 54) {
    zone = 'MERAH';
    zoneColor = 'bg-rose-600';
    scoreColor = 'bg-rose-100 text-rose-800';
  } else if (score < 88) {
    zone = 'KUNING';
    zoneColor = 'bg-amber-500';
    scoreColor = 'bg-amber-100 text-amber-800';
  } else {
    zone = 'HIJAU';
    zoneColor = 'bg-emerald-600';
    scoreColor = 'bg-emerald-100 text-emerald-800';
  }

  const scoreEl = document.getElementById('eval-calculated-score');
  const zoneEl = document.getElementById('eval-calculated-zone');

  if (scoreEl) {
    scoreEl.textContent = score;
    scoreEl.className = `text-sm font-black font-mono px-2 py-0.5 rounded ${scoreColor}`;
  }

  if (zoneEl) {
    zoneEl.textContent = zone;
    zoneEl.className = `text-[10px] font-bold px-2 py-0.5 rounded text-white ${zoneColor}`;
  }

  return { score, zone: zone.charAt(0) + zone.slice(1).toLowerCase() };
}
window.recalculateComplianceScore = recalculateComplianceScore;

function openComplianceEvaluationModal(id = null) {
  const modal = document.getElementById('modal-evaluate-compliance');
  if (!modal) return;

  const schools = window.VokasiStorage.getSchools();
  const schoolSelect = document.getElementById('comp-eval-school');
  if (schoolSelect) {
    schoolSelect.innerHTML = schools.map(s => `
      <option value="${s.id}">${s.name} (${s.city})</option>
    `).join('');
  }

  document.getElementById('comp-eval-id').value = id || '';

  if (id) {
    const comp = window.VokasiStorage.getComplianceById(id);
    if (comp) {
      if (schoolSelect) schoolSelect.value = comp.schoolId;
      document.getElementById('comp-eval-notes').value = comp.notes || '';
      
      const cr = comp.criteria || {};
      document.getElementById('crit-maklumat').checked = cr.maklumatPelayanan ?? true;
      document.getElementById('crit-bos').checked = cr.transparansiBiayaBOS ?? true;
      document.getElementById('crit-sp4n').checked = cr.saranaAduanSP4N ?? true;
      document.getElementById('crit-domain').checked = cr.domainMandiriAktif ?? true;
      document.getElementById('crit-disabilitas').checked = cr.fasilitasDisabilitas ?? false;
      document.getElementById('crit-ppdb').checked = cr.transparansiPPDB ?? true;
      document.getElementById('crit-kompensasi').checked = cr.kompensasiKeterlambatan ?? false;
      document.getElementById('crit-sop').checked = cr.ketersediaanSOP ?? true;
    }
  } else {
    document.getElementById('comp-eval-notes').value = 'Observasi kepatuhan standar pelayanan publik menunjukkan komitmen pemenuhan transparansi.';
    document.getElementById('crit-maklumat').checked = true;
    document.getElementById('crit-bos').checked = true;
    document.getElementById('crit-sp4n').checked = true;
    document.getElementById('crit-domain').checked = true;
    document.getElementById('crit-disabilitas').checked = true;
    document.getElementById('crit-ppdb').checked = true;
    document.getElementById('crit-kompensasi').checked = false;
    document.getElementById('crit-sop').checked = true;
  }

  recalculateComplianceScore();
  modal.classList.add('active');
  if (window.lucide) window.lucide.createIcons();
}
window.openComplianceEvaluationModal = openComplianceEvaluationModal;

function closeComplianceModal() {
  const modal = document.getElementById('modal-evaluate-compliance');
  if (modal) modal.classList.remove('active');
}
window.closeComplianceModal = closeComplianceModal;

function handleSchoolSelectForCompliance(schoolId) {
  const existing = (window.VokasiStorage.getComplianceEvaluations() || []).find(e => e.schoolId === schoolId);
  if (existing) {
    document.getElementById('comp-eval-id').value = existing.id;
    document.getElementById('comp-eval-notes').value = existing.notes || '';
    const cr = existing.criteria || {};
    document.getElementById('crit-maklumat').checked = cr.maklumatPelayanan ?? true;
    document.getElementById('crit-bos').checked = cr.transparansiBiayaBOS ?? true;
    document.getElementById('crit-sp4n').checked = cr.saranaAduanSP4N ?? true;
    document.getElementById('crit-domain').checked = cr.domainMandiriAktif ?? true;
    document.getElementById('crit-disabilitas').checked = cr.fasilitasDisabilitas ?? false;
    document.getElementById('crit-ppdb').checked = cr.transparansiPPDB ?? true;
    document.getElementById('crit-kompensasi').checked = cr.kompensasiKeterlambatan ?? false;
    document.getElementById('crit-sop').checked = cr.ketersediaanSOP ?? true;
  }
  recalculateComplianceScore();
}
window.handleSchoolSelectForCompliance = handleSchoolSelectForCompliance;

function handleSaveCompliance(e) {
  e.preventDefault();
  const id = document.getElementById('comp-eval-id').value || ('comp-' + Date.now());
  const schoolSelect = document.getElementById('comp-eval-school');
  const schoolId = schoolSelect.value;
  const school = window.VokasiStorage.getSchoolById(schoolId);
  const schoolName = school ? school.name : 'Sekolah Vokasi';
  const npsn = school ? school.npsn : '20300000';
  const province = school ? school.province : 'Indonesia';

  const { score, zone } = recalculateComplianceScore();
  const notes = document.getElementById('comp-eval-notes').value.trim();

  const criteria = {
    maklumatPelayanan: document.getElementById('crit-maklumat').checked,
    transparansiBiayaBOS: document.getElementById('crit-bos').checked,
    saranaAduanSP4N: document.getElementById('crit-sp4n').checked,
    domainMandiriAktif: document.getElementById('crit-domain').checked,
    fasilitasDisabilitas: document.getElementById('crit-disabilitas').checked,
    transparansiPPDB: document.getElementById('crit-ppdb').checked,
    kompensasiKeterlambatan: document.getElementById('crit-kompensasi').checked,
    ketersediaanSOP: document.getElementById('crit-sop').checked
  };

  const evalData = {
    id,
    schoolId,
    schoolName,
    npsn,
    province,
    score,
    zone,
    lastEvaluated: new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }),
    evaluator: 'Tim Pengawasan Pendidikan Ombudsman RI',
    criteria,
    notes
  };

  window.VokasiStorage.saveComplianceEvaluation(evalData);
  closeComplianceModal();
  renderComplianceManagement();
  renderAdminOverview();

  if (window.showModalAlert) {
    window.showModalAlert({
      title: 'Hasil Evaluasi Kepatuhan Tersimpan!',
      message: `Penilaian kepatuhan terhadap "${schoolName}" menghasilkan skor ${score} (${zone}).`,
      type: 'success',
      details: `
        <div class="space-y-1 text-xs">
          <div><strong>Skor:</strong> ${score}/100 • <strong>Zona:</strong> Zona ${zone}</div>
          <div><strong>Catatan Evaluasi:</strong> ${notes}</div>
        </div>
      `
    });
  }
}
window.handleSaveCompliance = handleSaveCompliance;

// ================= 6. REKOMENDASI KEBIJAKAN OMBUDSMAN =================
function renderRecommendationsManagement() {
  const container = document.getElementById('admin-recommendations-grid');
  if (!container || !window.VokasiStorage.getRecommendations) return;

  const recs = window.VokasiStorage.getRecommendations();

  if (recs.length === 0) {
    container.innerHTML = `
      <div class="p-8 text-center text-slate-500 bg-white rounded-2xl border border-slate-200 text-xs">
        Belum ada rekomendasi kebijakan resmi yang diterbitkan.
      </div>
    `;
    return;
  }

  container.innerHTML = recs.map(r => {
    let statusBadge = '';
    if (r.status === 'Telah Diterapkan') {
      statusBadge = '<span class="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">Telah Diterapkan</span>';
    } else if (r.status === 'Dalam Pembahasan') {
      statusBadge = '<span class="px-2.5 py-1 rounded-full text-[10px] font-bold bg-blue-100 text-blue-800 border border-blue-200">Dalam Pembahasan</span>';
    } else {
      statusBadge = '<span class="px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-200">Menunggu Respons</span>';
    }

    return `
      <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div>
            <div class="flex items-center gap-2 mb-1">
              <span class="font-mono text-xs font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">${r.refNumber}</span>
              <span class="text-xs text-slate-400">Diterbitkan: ${r.date}</span>
              ${statusBadge}
            </div>
            <h3 class="text-base font-bold text-slate-900">${r.title}</h3>
            <p class="text-xs text-slate-500 mt-0.5">
              <strong>Tujuan:</strong> ${r.targetAuthority}
            </p>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <button onclick="openUpdateRecommendationStatus('${r.id}')" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition" title="Ubah Status Tindak Lanjut">
              Ubah Status
            </button>
            <button onclick="printRecommendationAction('${r.id}')" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-indigo-50 hover:bg-indigo-100 text-indigo-700 transition" title="Pratinjau Surat Resmi">
              Cetak Dokumen
            </button>
            <button onclick="deleteRecommendationAction('${r.id}')" class="p-1.5 rounded-lg text-rose-500 hover:text-rose-700 hover:bg-rose-50 transition" title="Hapus Rekomendasi">
              <i data-lucide="trash-2" class="w-4 h-4"></i>
            </button>
          </div>
        </div>

        <div class="p-4 bg-slate-50 rounded-xl border border-slate-100 text-xs text-slate-700 leading-relaxed">
          <strong class="text-slate-900 block mb-1">Substansi Rekomendasi Pengawasan:</strong>
          ${r.summary}
        </div>

        <div class="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 text-[11px] text-slate-500">
          <div><strong>Landasan Hukum:</strong> ${r.legalBasis}</div>
          <div class="font-bold text-rose-600 flex items-center gap-1">
            <i data-lucide="calendar" class="w-3.5 h-3.5"></i> Batas Waktu Tindak Lanjut: ${r.deadline}
          </div>
        </div>
      </div>
    `;
  }).join('');

  if (window.lucide) window.lucide.createIcons();
}
window.renderRecommendationsManagement = renderRecommendationsManagement;

function openAddRecommendationModal() {
  const modal = document.getElementById('modal-add-recommendation');
  if (!modal) return;

  const form = document.getElementById('form-add-recommendation');
  if (form) form.reset();

  const refNumber = `REK-OMBUD/VOK/XI/${new Date().getFullYear()}/${String(Math.floor(Math.random() * 80) + 10)}`;
  document.getElementById('rec-id').value = '';
  document.getElementById('rec-ref-number').value = refNumber;
  document.getElementById('rec-deadline').value = '30 Hari Kerja (15 Des 2026)';
  document.getElementById('rec-legal').value = 'Pasal 8 UU No. 37 Tahun 2008 tentang Ombudsman RI & UU No. 25/2009';

  modal.classList.add('active');
  if (window.lucide) window.lucide.createIcons();
}
window.openAddRecommendationModal = openAddRecommendationModal;

function closeAddRecommendationModal() {
  const modal = document.getElementById('modal-add-recommendation');
  if (modal) modal.classList.remove('active');
}
window.closeAddRecommendationModal = closeAddRecommendationModal;

function handleSaveRecommendation(e) {
  e.preventDefault();
  const refNumber = document.getElementById('rec-ref-number').value.trim();
  const deadline = document.getElementById('rec-deadline').value.trim();
  const targetAuthority = document.getElementById('rec-target').value.trim();
  const title = document.getElementById('rec-title').value.trim();
  const legalBasis = document.getElementById('rec-legal').value.trim();
  const summary = document.getElementById('rec-summary').value.trim();

  const now = new Date();
  const dateStr = now.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });

  const newRec = {
    id: 'rec-' + Date.now(),
    refNumber,
    date: dateStr,
    title,
    targetAuthority,
    status: 'Menunggu Respons',
    deadline,
    summary,
    legalBasis
  };

  window.VokasiStorage.saveRecommendation(newRec);
  closeAddRecommendationModal();
  renderRecommendationsManagement();

  if (window.showModalAlert) {
    window.showModalAlert({
      title: 'Rekomendasi Kebijakan Resmi Diterbitkan!',
      message: `Surat Rekomendasi Nomor ${refNumber} telah dicatat ke dalam instrumen pengawasan kebijakan publik.`,
      type: 'success',
      details: `
        <div class="space-y-1 text-xs">
          <div><strong>Nomor Surat:</strong> <span class="font-mono text-indigo-700">${refNumber}</span></div>
          <div><strong>Tujuan:</strong> ${targetAuthority}</div>
          <div><strong>Perihal:</strong> ${title}</div>
        </div>
      `
    });
  }
}
window.handleSaveRecommendation = handleSaveRecommendation;

function openUpdateRecommendationStatus(id) {
  const r = window.VokasiStorage.getRecommendationById(id);
  if (!r) return;

  const statuses = ['Menunggu Respons', 'Dalam Pembahasan', 'Telah Diterapkan'];
  const currentIndex = statuses.indexOf(r.status);
  const nextStatus = statuses[(currentIndex + 1) % statuses.length];

  window.showConfirmDialog({
    title: 'Perbarui Status Rekomendasi?',
    message: `Ubah status rekomendasi "${r.title}" dari [${r.status}] menjadi [${nextStatus}]?`,
    details: `
      <div class="space-y-1 text-xs">
        <div><strong>Nomor:</strong> ${r.refNumber}</div>
        <div><strong>Instansi Sasaran:</strong> ${r.targetAuthority}</div>
      </div>
    `,
    confirmText: `Ubah ke "${nextStatus}"`,
    cancelText: 'Batalkan',
    onConfirm: () => {
      r.status = nextStatus;
      window.VokasiStorage.saveRecommendation(r);
      renderRecommendationsManagement();

      if (window.showModalAlert) {
        window.showModalAlert({
          title: 'Status Rekomendasi Diperbarui',
          message: `Status rekomendasi telah diperbarui menjadi "${nextStatus}".`,
          type: 'success'
        });
      }
    }
  });
}
window.openUpdateRecommendationStatus = openUpdateRecommendationStatus;

function printRecommendationAction(id) {
  const r = window.VokasiStorage.getRecommendationById(id);
  if (!r) return;

  const content = document.getElementById('export-doc-preview-content');
  if (!content) return;

  content.innerHTML = `
    <div class="bg-white p-8 rounded-xl border border-slate-300 shadow-sm space-y-6 font-serif">
      <div class="text-center border-b-2 border-slate-900 pb-4">
        <h2 class="text-lg font-black tracking-wider uppercase text-slate-900 font-heading">OMBUDSMAN REPUBLIK INDONESIA</h2>
        <p class="text-xs text-slate-600 font-sans">Jl. HR. Rasuna Said Kav. C-19 Kuningan, Jakarta Selatan • Website: ombudsman.go.id</p>
        <p class="text-xs font-bold text-amber-800 font-sans mt-1">LEMBAR REKOMENDASI KEBIJAKAN PENGAWASAN PELAYANAN PUBLIK VOKASI</p>
      </div>

      <div class="grid grid-cols-2 gap-4 text-xs font-sans">
        <div>
          <div><strong>Nomor Surat:</strong> <span class="font-mono font-bold">${r.refNumber}</span></div>
          <div><strong>Tanggal Penerbitan:</strong> ${r.date}</div>
          <div><strong>Sifat:</strong> Penting / Wajib Tindak Lanjut</div>
        </div>
        <div>
          <div><strong>Kepada Yth:</strong></div>
          <div class="font-bold text-slate-900">${r.targetAuthority}</div>
          <div><strong>Batas Akhir Respons:</strong> <span class="text-rose-600 font-bold">${r.deadline}</span></div>
        </div>
      </div>

      <div class="space-y-2 font-sans text-xs leading-relaxed">
        <h4 class="font-bold text-slate-900 uppercase">Perihal: ${r.title}</h4>
        <p><strong>1. Dasar Hukum Pengawasan:</strong><br>${r.legalBasis}</p>
        <p><strong>2. Pokok Temuan & Rekomendasi Tindakan:</strong><br>${r.summary}</p>
        <p><strong>3. Status Kepatuhan Saat Ini:</strong> ${r.status}</p>
      </div>

      <div class="pt-8 border-t border-slate-200 flex justify-between items-end font-sans text-xs">
        <div class="text-slate-400 text-[10px]">
          Dokumen ini diterbitkan secara sah melalui Portal Fasilitasi Vokasi Nasional Ombudsman RI.
        </div>
        <div class="text-right">
          <div>Jakarta, ${r.date}</div>
          <div class="font-bold mt-12 underline">Dr. Pratama Yudha, S.T., M.T.</div>
          <div class="text-[11px] text-slate-500">Anggota Tim Pengawasan Pendidikan Ombudsman RI</div>
        </div>
      </div>
    </div>
  `;

  const modal = document.getElementById('modal-export-doc');
  if (modal) modal.classList.add('active');
  if (window.lucide) window.lucide.createIcons();
}
window.printRecommendationAction = printRecommendationAction;

function deleteRecommendationAction(id) {
  const r = window.VokasiStorage.getRecommendationById(id);
  if (!r) return;

  window.showConfirmDialog({
    title: 'Hapus Rekomendasi Kebijakan?',
    message: `Apakah Anda yakin ingin menghapus arsip surat rekomendasi ${r.refNumber}?`,
    confirmText: 'Ya, Hapus',
    cancelText: 'Batalkan',
    isDanger: true,
    onConfirm: () => {
      window.VokasiStorage.deleteRecommendation(id);
      renderRecommendationsManagement();
      if (window.showModalAlert) {
        window.showModalAlert({
          title: 'Rekomendasi Dihapus',
          message: `Arsip nomor ${r.refNumber} telah dihapus.`,
          type: 'info'
        });
      }
    }
  });
}
window.deleteRecommendationAction = deleteRecommendationAction;

// ================= 7. JEJAK AUDIT & EKSPOR DOKUMEN =================
function renderAuditLogs() {
  const tbody = document.getElementById('admin-audit-logs-tbody');
  if (!tbody) return;

  const logs = window.VokasiStorage.getAuditLogs();

  tbody.innerHTML = logs.map(log => `
    <tr>
      <td class="text-xs font-mono text-slate-500 whitespace-nowrap">${log.timestamp}</td>
      <td class="text-xs font-semibold text-slate-800">${log.user}</td>
      <td class="text-xs font-bold text-slate-900">${log.action}</td>
      <td class="text-xs text-blue-700 font-medium">${log.target}</td>
      <td>
        <span class="badge-status ${log.status === 'Disetujui' || log.status === 'Berhasil' || log.status === 'Tercatat' ? 'badge-published' : 'badge-pending'} text-[10px]">
          ${log.status}
        </span>
      </td>
      <td class="text-xs text-slate-600">${log.details}</td>
    </tr>
  `).join('');

  if (window.lucide) window.lucide.createIcons();
}
window.renderAuditLogs = renderAuditLogs;

function openExportAuditModal() {
  const logs = window.VokasiStorage.getAuditLogs();
  const content = document.getElementById('export-doc-preview-content');
  if (!content) return;

  content.innerHTML = `
    <div class="bg-white p-6 rounded-xl border border-slate-300 shadow-sm space-y-4">
      <div class="border-b-2 border-slate-900 pb-3 flex items-center justify-between">
        <div>
          <h2 class="text-base font-black uppercase text-slate-900 font-heading">REKAPITULASI JEJAK AUDIT PENGAWASAN VOKASI NASIONAL</h2>
          <p class="text-xs text-slate-500">Ombudsman Republik Indonesia • Tanggal Cetak: ${new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' })}</p>
        </div>
        <span class="px-2.5 py-1 rounded bg-slate-900 text-white font-mono text-[10px] font-bold">TOTAL: ${logs.length} AKTIVITAS</span>
      </div>

      <div class="max-h-96 overflow-y-auto">
        <table class="w-full text-left text-xs border-collapse">
          <thead>
            <tr class="border-b border-slate-200 bg-slate-50 text-slate-700 font-bold">
              <th class="p-2">Waktu</th>
              <th class="p-2">Pelaksana</th>
              <th class="p-2">Aktivitas</th>
              <th class="p-2">Target Entitas</th>
              <th class="p-2">Status</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            ${logs.slice(0, 15).map(l => `
              <tr>
                <td class="p-2 font-mono text-[11px] text-slate-500 whitespace-nowrap">${l.timestamp}</td>
                <td class="p-2 font-semibold text-slate-800">${l.user}</td>
                <td class="p-2 font-bold text-slate-900">${l.action}</td>
                <td class="p-2 text-blue-700">${l.target}</td>
                <td class="p-2"><span class="px-1.5 py-0.5 rounded text-[10px] bg-slate-100 font-semibold">${l.status}</span></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>

      <div class="pt-4 border-t border-slate-200 text-right text-xs">
        <span class="text-slate-500">Diverifikasi secara digital oleh Administrator Ombudsman RI</span>
      </div>
    </div>
  `;

  const modal = document.getElementById('modal-export-doc');
  if (modal) modal.classList.add('active');
  if (window.lucide) window.lucide.createIcons();
}
window.openExportAuditModal = openExportAuditModal;

function closeExportModal() {
  const modal = document.getElementById('modal-export-doc');
  if (modal) modal.classList.remove('active');
}
window.closeExportModal = closeExportModal;

// ================= 8. TIM PENGAWAS & VERIFIKATOR =================
function renderVerifiersManagement() {
  const tbody = document.getElementById('admin-verifiers-table-tbody');
  if (!tbody || !window.VokasiStorage.getVerifiers) return;

  const verifiers = window.VokasiStorage.getVerifiers();

  tbody.innerHTML = verifiers.map(v => `
    <tr>
      <td>
        <div class="font-bold text-slate-900 text-xs">${v.name}</div>
        <div class="text-[11px] text-slate-500 font-mono">NIP: ${v.nip}</div>
      </td>
      <td class="text-xs text-slate-700">${v.office}</td>
      <td>
        <span class="institutional-badge text-[10px]">${v.role}</span>
      </td>
      <td>
        <div class="text-xs text-slate-800">${v.email}</div>
        <div class="text-[11px] text-slate-500 font-mono">${v.phone || '-'}</div>
      </td>
      <td>
        <span class="badge-status ${v.status === 'Aktif' ? 'badge-published' : 'badge-pending'} text-[10px]">
          ${v.status}
        </span>
      </td>
      <td class="text-right">
        <button onclick="toggleVerifierStatus('${v.id}')" class="text-xs font-semibold ${v.status === 'Aktif' ? 'text-amber-600 hover:text-amber-700' : 'text-emerald-600 hover:text-emerald-700'} hover:underline mr-2">
          ${v.status === 'Aktif' ? 'Nonaktifkan' : 'Aktifkan'}
        </button>
        <button onclick="deleteVerifierAction('${v.id}')" class="text-xs font-semibold text-rose-600 hover:text-rose-700 hover:underline">
          Hapus
        </button>
      </td>
    </tr>
  `).join('');

  if (window.lucide) window.lucide.createIcons();
}
window.renderVerifiersManagement = renderVerifiersManagement;

function openAddVerifierModal() {
  const modal = document.getElementById('modal-add-verifier');
  if (!modal) return;
  document.getElementById('form-add-verifier').reset();
  modal.classList.add('active');
  if (window.lucide) window.lucide.createIcons();
}
window.openAddVerifierModal = openAddVerifierModal;

function closeAddVerifierModal() {
  const modal = document.getElementById('modal-add-verifier');
  if (modal) modal.classList.remove('active');
}
window.closeAddVerifierModal = closeAddVerifierModal;

function handleSaveVerifier(e) {
  e.preventDefault();
  const name = document.getElementById('ver-name').value.trim();
  const nip = document.getElementById('ver-nip').value.trim();
  const email = document.getElementById('ver-email').value.trim();
  const phone = document.getElementById('ver-phone').value.trim();
  const office = document.getElementById('ver-office').value;
  const role = document.getElementById('ver-role').value;

  const newVerifier = {
    id: 'ver-' + Date.now(),
    name,
    nip,
    email,
    phone,
    office,
    role,
    status: 'Aktif'
  };

  window.VokasiStorage.saveVerifier(newVerifier);
  closeAddVerifierModal();
  renderVerifiersManagement();

  if (window.showModalAlert) {
    window.showModalAlert({
      title: 'Pengawas Baru Berhasil Didaftarkan!',
      message: `${name} telah diberikan hak akses verifikasi pada wilayah ${office}.`,
      type: 'success',
      details: `
        <div class="space-y-1 text-xs">
          <div><strong>NIP:</strong> ${nip}</div>
          <div><strong>Peran:</strong> ${role}</div>
          <div><strong>Email:</strong> ${email}</div>
        </div>
      `
    });
  }
}
window.handleSaveVerifier = handleSaveVerifier;

function toggleVerifierStatus(id) {
  const v = (window.VokasiStorage.getVerifiers() || []).find(item => item.id === id);
  if (!v) return;

  const newStatus = v.status === 'Aktif' ? 'Nonaktif' : 'Aktif';
  v.status = newStatus;
  window.VokasiStorage.saveVerifier(v);
  renderVerifiersManagement();

  if (window.showModalAlert) {
    window.showModalAlert({
      title: 'Status Pengawas Diperbarui',
      message: `Akun pengawas "${v.name}" diubah statusnya menjadi: ${newStatus}.`,
      type: 'info'
    });
  }
}
window.toggleVerifierStatus = toggleVerifierStatus;

function deleteVerifierAction(id) {
  const v = (window.VokasiStorage.getVerifiers() || []).find(item => item.id === id);
  if (!v) return;

  window.showConfirmDialog({
    title: 'Hapus Personel Pengawas?',
    message: `Apakah Anda yakin ingin menghapus akun verifikator "${v.name}" (NIP: ${v.nip})?`,
    confirmText: 'Hapus Personel',
    cancelText: 'Batalkan',
    isDanger: true,
    onConfirm: () => {
      window.VokasiStorage.deleteVerifier(id);
      renderVerifiersManagement();
      if (window.showModalAlert) {
        window.showModalAlert({
          title: 'Akun Pengawas Dihapus',
          message: `Data personel "${v.name}" berhasil dihapus dari sistem.`,
          type: 'info'
        });
      }
    }
  });
}
window.deleteVerifierAction = deleteVerifierAction;

// ================= 9. ANALITIK SEBARAN & KINERJA =================
function renderNationalAnalytics() {
  if (!window.Chart) return;

  // Chart 1: Rumpun Vokasi
  const canvasNational = document.getElementById('chart-national-distribution');
  if (canvasNational) {
    if (window.adminCharts.nationalDist) window.adminCharts.nationalDist.destroy();
    window.adminCharts.nationalDist = new Chart(canvasNational.getContext('2d'), {
      type: 'doughnut',
      data: {
        labels: ['Teknologi Rekayasa', 'TIK & AI', 'Otomotif & Listrik', 'Agribisnis', 'Seni Kreatif', 'Kuliner & Pariwisata'],
        datasets: [{
          data: [38, 26, 18, 10, 5, 3],
          backgroundColor: ['#2563EB', '#3B82F6', '#F59E0B', '#10B981', '#EC4899', '#8B5CF6'],
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'right' }
        }
      }
    });
  }

  // Chart 2: Kategori Pengaduan Maladministrasi
  const canvasComplaints = document.getElementById('chart-complaint-categories');
  if (canvasComplaints) {
    if (window.adminCharts.complaintCategories) window.adminCharts.complaintCategories.destroy();
    window.adminCharts.complaintCategories = new Chart(canvasComplaints.getContext('2d'), {
      type: 'bar',
      data: {
        labels: ['Pungli', 'Penahanan Ijazah', 'Sarpras Mangkrak', 'Diskriminasi', 'Ketertutupan Info'],
        datasets: [{
          label: 'Jumlah Laporan Masuk',
          data: [12, 8, 5, 3, 2],
          backgroundColor: '#EF4444',
          borderRadius: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        },
        scales: {
          y: { beginAtZero: true }
        }
      }
    });
  }

  // Chart 3: Sebaran Zona Kepatuhan
  const canvasCompliance = document.getElementById('chart-compliance-zones');
  if (canvasCompliance) {
    if (window.adminCharts.complianceZones) window.adminCharts.complianceZones.destroy();

    const evaluations = window.VokasiStorage.getComplianceEvaluations ? window.VokasiStorage.getComplianceEvaluations() : [];
    const g = evaluations.filter(e => e.zone === 'Hijau').length || 2;
    const y = evaluations.filter(e => e.zone === 'Kuning').length || 1;
    const r = evaluations.filter(e => e.zone === 'Merah').length || 0;

    window.adminCharts.complianceZones = new Chart(canvasCompliance.getContext('2d'), {
      type: 'pie',
      data: {
        labels: ['Zona Hijau (Kepatuhan Tinggi)', 'Zona Kuning (Kepatuhan Sedang)', 'Zona Merah (Kepatuhan Rendah)'],
        datasets: [{
          data: [g, y, r],
          backgroundColor: ['#10B981', '#F59E0B', '#EF4444'],
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom' }
        }
      }
    });
  }
}
window.renderNationalAnalytics = renderNationalAnalytics;

// ================= 10. BURSA KERJA & MITRA DUDI (BKK NASIONAL) =================
function renderAdminBkkManagement() {
  if (!window.VokasiStorage || !window.VokasiStorage.getCareerStats) return;
  const stats = window.VokasiStorage.getCareerStats();

  const elJobs = document.getElementById('admin-bkk-kpi-jobs');
  const elComp = document.getElementById('admin-bkk-kpi-companies');
  const elQuota = document.getElementById('admin-bkk-kpi-quota');
  const elApps = document.getElementById('admin-bkk-kpi-apps');

  if (elJobs) elJobs.textContent = stats.activeJobs;
  if (elComp) elComp.textContent = stats.totalCompanies;
  if (elQuota) elQuota.textContent = `${stats.totalQuota} Orang`;
  if (elApps) elApps.textContent = stats.totalApplications;

  renderAdminBkkJobsTable();
  renderAdminBkkRequestsTable();
  renderAdminBkkAppsTable();
}
window.renderAdminBkkManagement = renderAdminBkkManagement;

function switchAdminBkkSubtab(subtab) {
  const panels = {
    jobs: document.getElementById('admin-bkk-subtab-jobs'),
    reqs: document.getElementById('admin-bkk-subtab-reqs'),
    apps: document.getElementById('admin-bkk-subtab-apps')
  };
  const btns = {
    jobs: document.getElementById('admin-bkk-subbtn-jobs'),
    reqs: document.getElementById('admin-bkk-subbtn-reqs'),
    apps: document.getElementById('admin-bkk-subbtn-apps')
  };

  Object.keys(panels).forEach(k => {
    if (k === subtab) {
      panels[k]?.classList.remove('hidden');
      if (btns[k]) btns[k].className = 'px-4 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white transition';
    } else {
      panels[k]?.classList.add('hidden');
      if (btns[k]) btns[k].className = 'px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 text-slate-600 hover:bg-slate-200 transition';
    }
  });
}
window.switchAdminBkkSubtab = switchAdminBkkSubtab;

function renderAdminBkkJobsTable() {
  const tbody = document.getElementById('admin-bkk-jobs-tbody');
  if (!tbody || !window.VokasiStorage.getJobs) return;

  const jobs = window.VokasiStorage.getJobs();
  tbody.innerHTML = jobs.map(j => `
    <tr>
      <td>
        <div class="font-bold text-slate-900 text-xs">${j.title}</div>
        <div class="text-[11px] text-slate-500">${j.companyName}</div>
      </td>
      <td>
        <div class="text-xs text-slate-800">${j.location}, ${j.province}</div>
        <div class="text-[11px] font-mono text-emerald-700 font-semibold">${j.salaryRange}</div>
      </td>
      <td>
        <div class="flex flex-wrap gap-1">
          ${(j.targetMajors || []).slice(0, 2).map(m => `<span class="px-2 py-0.5 rounded bg-blue-50 text-blue-700 text-[10px] font-semibold">${m}</span>`).join('')}
        </div>
      </td>
      <td class="text-xs font-semibold text-slate-800">
        ${j.quota} org <span class="text-[11px] font-normal text-slate-500">(${j.appliedCount || 0} pelamar)</span>
      </td>
      <td>
        <span class="badge-status ${j.status === 'active' ? 'badge-published' : 'badge-pending'} text-[10px]">
          ${j.status === 'active' ? 'Aktif (SMK Mitra)' : 'Ditutup'}
        </span>
      </td>
      <td class="text-right">
        <div class="flex items-center justify-end gap-2">
          <button onclick="openAdminEditJobModal('${j.id}')" class="text-xs font-semibold text-blue-600 hover:underline">Edit</button>
          <button onclick="toggleAdminJobStatus('${j.id}')" class="text-xs font-semibold text-amber-600 hover:underline">${j.status === 'active' ? 'Tutup' : 'Aktifkan'}</button>
          <button onclick="deleteAdminJobAction('${j.id}')" class="text-xs font-semibold text-rose-600 hover:underline">Hapus</button>
        </div>
      </td>
    </tr>
  `).join('');
}

function renderAdminBkkRequestsTable() {
  const tbody = document.getElementById('admin-bkk-reqs-tbody');
  if (!tbody || !window.VokasiStorage.getCompanyPartnershipRequests) return;

  const reqs = window.VokasiStorage.getCompanyPartnershipRequests();
  if (reqs.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" class="text-center py-8 text-xs text-slate-500">Belum ada pengajuan perusahaan mitra baru.</td></tr>';
    return;
  }

  tbody.innerHTML = reqs.map(r => `
    <tr>
      <td>
        <div class="font-bold text-slate-900 text-xs">${r.companyName}</div>
        <div class="text-[11px] text-slate-500">${r.industrySector} • ${r.location}</div>
      </td>
      <td>
        <div class="text-xs font-semibold text-slate-800">${r.picName} (${r.picPosition})</div>
        <div class="text-[11px] text-slate-500 font-mono">${r.phone} • ${r.email}</div>
      </td>
      <td>
        <div class="text-xs text-slate-800">${r.neededMajors}</div>
        <div class="text-[11px] font-bold text-blue-700">Kebutuhan: ${r.estimatedQuota} Lulusan SMK</div>
      </td>
      <td>
        <span class="badge-status ${r.status === 'Terverifikasi Mitra' ? 'badge-published' : 'badge-pending'} text-[10px]">
          ${r.status}
        </span>
      </td>
      <td class="text-right">
        ${r.status !== 'Terverifikasi Mitra' ? `
          <button onclick="approveCompanyRequestAction('${r.id}')" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white transition">
            Verifikasi Mitra
          </button>
        ` : '<span class="text-[11px] font-semibold text-emerald-700">✓ Sudah Bermitra</span>'}
      </td>
    </tr>
  `).join('');
}

function renderAdminBkkAppsTable() {
  const tbody = document.getElementById('admin-bkk-apps-tbody');
  if (!tbody || !window.VokasiStorage.getJobApplications) return;

  const apps = window.VokasiStorage.getJobApplications();
  tbody.innerHTML = apps.map(a => `
    <tr>
      <td>
        <div class="font-mono text-xs font-bold text-blue-700">${a.ticketCode}</div>
        <div class="text-[11px] text-slate-500">${a.appliedDate}</div>
      </td>
      <td>
        <div class="font-bold text-slate-900 text-xs">${a.studentName} (${a.graduationYear})</div>
        <div class="text-[11px] text-slate-600">${a.schoolName} • ${a.major}</div>
      </td>
      <td>
        <div class="text-xs font-bold text-slate-900">${a.jobTitle}</div>
        <div class="text-[11px] text-slate-500">${a.companyName}</div>
      </td>
      <td>
        <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-800 border border-blue-200">${a.status}</span>
      </td>
    </tr>
  `).join('');
}

function openAdminAddJobModal() {
  const modal = document.getElementById('modal-admin-job');
  if (!modal) return;
  document.getElementById('form-admin-job').reset();
  document.getElementById('admin-job-id').value = '';
  document.getElementById('admin-job-modal-title').textContent = 'Tambah Lowongan Kerja Perusahaan Mitra';
  modal.classList.add('active');
  if (window.lucide) window.lucide.createIcons();
}
window.openAdminAddJobModal = openAdminAddJobModal;

function openAdminEditJobModal(jobId) {
  const job = window.VokasiStorage.getJobById(jobId);
  if (!job) return;
  const modal = document.getElementById('modal-admin-job');
  if (!modal) return;

  document.getElementById('admin-job-id').value = job.id;
  document.getElementById('admin-job-modal-title').textContent = 'Edit Lowongan Perusahaan Mitra';
  document.getElementById('admin-job-title').value = job.title;
  document.getElementById('admin-job-company').value = job.companyName;
  document.getElementById('admin-job-sector').value = job.industrySector;
  document.getElementById('admin-job-type').value = job.jobType;
  document.getElementById('admin-job-location').value = job.location;
  document.getElementById('admin-job-province').value = job.province;
  document.getElementById('admin-job-salary').value = job.salaryRange;
  document.getElementById('admin-job-quota').value = job.quota;
  document.getElementById('admin-job-deadline').value = job.deadline;
  document.getElementById('admin-job-majors').value = (job.targetMajors || []).join(', ');
  document.getElementById('admin-job-desc').value = job.description;

  modal.classList.add('active');
  if (window.lucide) window.lucide.createIcons();
}
window.openAdminEditJobModal = openAdminEditJobModal;

function closeAdminJobModal() {
  const modal = document.getElementById('modal-admin-job');
  if (modal) modal.classList.remove('active');
}
window.closeAdminJobModal = closeAdminJobModal;

function handleSaveAdminJob(e) {
  e.preventDefault();
  const id = document.getElementById('admin-job-id').value;
  const title = document.getElementById('admin-job-title').value.trim();
  const companyName = document.getElementById('admin-job-company').value.trim();
  const industrySector = document.getElementById('admin-job-sector').value.trim();
  const jobType = document.getElementById('admin-job-type').value;
  const location = document.getElementById('admin-job-location').value.trim();
  const province = document.getElementById('admin-job-province').value;
  const salaryRange = document.getElementById('admin-job-salary').value.trim();
  const quota = parseInt(document.getElementById('admin-job-quota').value, 10) || 10;
  const deadline = document.getElementById('admin-job-deadline').value.trim();
  const targetMajors = document.getElementById('admin-job-majors').value.split(',').map(m => m.trim()).filter(Boolean);
  const description = document.getElementById('admin-job-desc').value.trim();

  const existing = id ? window.VokasiStorage.getJobById(id) : null;

  const jobData = {
    id: id || ('job-' + Date.now()),
    title,
    companyId: existing ? existing.companyId : ('comp-' + Date.now()),
    companyName,
    companyLogo: existing ? existing.companyLogo : 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200&auto=format&fit=crop&q=80',
    industrySector,
    location,
    province,
    jobType,
    salaryRange,
    quota,
    appliedCount: existing ? existing.appliedCount : 0,
    minGraduationYear: 'Lulusan 2024 - 2026 / Kelas XII',
    targetMajors,
    exclusiveForPartnerSMK: true,
    partnerSchoolsScope: 'Khusus Siswa & Alumni SMK Mitra Vokasi Indonesia',
    requirements: existing ? existing.requirements : [
      'Lulusan atau siswa kelas XII dari SMK Mitra yang bekerja sama dengan Vokasi Indonesia.',
      'Memiliki sertifikat keahlian / pengalaman PKL relevan.'
    ],
    benefits: existing ? existing.benefits : [
      'Gaji standar industri & BPJS lengkap',
      'Proses seleksi resmi BKK gratis bebas pungli'
    ],
    description,
    deadline,
    status: existing ? existing.status : 'active',
    bkkFreeOfCharge: true
  };

  window.VokasiStorage.saveJob(jobData);
  closeAdminJobModal();
  renderAdminBkkManagement();
  updateAdminBadges();

  if (window.showModalAlert) {
    window.showModalAlert({
      title: id ? 'Lowongan Mitra Diperbarui!' : 'Lowongan Mitra Baru Diterbitkan!',
      message: `Lowongan "${title}" di ${companyName} telah tersimpan dan tersedia khusus bagi siswa/alumni SMK mitra.`,
      type: 'success'
    });
  }
}
window.handleSaveAdminJob = handleSaveAdminJob;

function toggleAdminJobStatus(jobId) {
  const job = window.VokasiStorage.getJobById(jobId);
  if (!job) return;
  job.status = job.status === 'active' ? 'closed' : 'active';
  window.VokasiStorage.saveJob(job);
  renderAdminBkkManagement();
  updateAdminBadges();
  if (window.showToast) window.showToast(`Status lowongan "${job.title}" diubah menjadi ${job.status === 'active' ? 'Aktif' : 'Ditutup'}.`, 'info');
}
window.toggleAdminJobStatus = toggleAdminJobStatus;

function deleteAdminJobAction(jobId) {
  const job = window.VokasiStorage.getJobById(jobId);
  if (!job) return;
  window.showConfirmDialog({
    title: 'Hapus Lowongan Kerja?',
    message: `Apakah Anda yakin ingin menghapus lowongan "${job.title}" dari ${job.companyName}?`,
    confirmText: 'Ya, Hapus Lowongan',
    cancelText: 'Batalkan',
    isDanger: true,
    onConfirm: () => {
      window.VokasiStorage.deleteJob(jobId);
      renderAdminBkkManagement();
      updateAdminBadges();
      if (window.showModalAlert) {
        window.showModalAlert({
          title: 'Lowongan Dihapus',
          message: `Lowongan "${job.title}" telah dihapus dari daftar Bursa Kerja Mitra.`,
          type: 'info'
        });
      }
    }
  });
}
window.deleteAdminJobAction = deleteAdminJobAction;

function approveCompanyRequestAction(reqId) {
  const req = (window.VokasiStorage.getCompanyPartnershipRequests() || []).find(r => r.id === reqId);
  if (!req) return;
  window.VokasiStorage.updateCompanyRequestStatus(reqId, 'Terverifikasi Mitra');
  window.VokasiStorage.savePartnerCompany({
    name: req.companyName,
    sector: req.industrySector,
    city: req.location,
    province: 'Jawa Tengah',
    verifiedPartner: true,
    mouNumber: `MOU-DUDI/${new Date().getFullYear()}/${Math.floor(100 + Math.random() * 899)}`,
    logo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=200&auto=format&fit=crop&q=80',
    description: req.notes
  });
  renderAdminBkkManagement();
  if (window.showModalAlert) {
    window.showModalAlert({
      title: 'Perusahaan Mitra Terverifikasi!',
      message: `${req.companyName} resmi tercatat sebagai Perusahaan Mitra DUDI yang berhak membuka lowongan kerja khusus siswa/alumni SMK mitra.`,
      type: 'success'
    });
  }
}
window.approveCompanyRequestAction = approveCompanyRequestAction;
