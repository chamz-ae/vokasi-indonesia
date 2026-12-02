/**
 * VOKASI INDONESIA - SCHOOL OWNER DASHBOARD CONTROLLER
 * Menangani kontrol akses privat, alur kerja CRUD lengkap (Create, Read, Update, Delete)
 * untuk karya siswa, program keahlian, prestasi, pengaturan website mandiri, dan visualisasi analitik Chart.js.
 */

let currentOwnerSchool = null;
let currentTab = 'overview';
let activeEditProjectId = null;
let activeEditProgramCode = null;
let activeEditAchievementId = null;

// Temporary image base64 cache for uploads
let uploadedProjectCoverBase64 = null;

document.addEventListener('DOMContentLoaded', () => {
  if (!window.VokasiStorage) return;

  checkOwnerAuth();
});

// Auth Guard for Owner
function checkOwnerAuth() {
  let user = window.VokasiStorage.getCurrentUser();
  if (!user || user.role !== 'owner') {
    // Auto-login fallback for prototype simulation
    const autoDemo = window.VokasiStorage.setDemoSession('owner');
    if (autoDemo) {
      user = autoDemo;
      if (window.showToast) window.showToast('Masuk otomatis dengan akun simulasi Owner Sekolah.', 'info');
    } else {
      window.location.href = 'login.html';
      return;
    }
  }

  // Load School
  const schoolId = user.schoolId || 'smkn1-semarang';
  currentOwnerSchool = window.VokasiStorage.getSchoolById(schoolId) || window.VokasiStorage.getSchools()[0];

  initOwnerDashboard(user);
}

function initOwnerDashboard(user) {
  // Update header and profile identity
  const userNameEl = document.getElementById('owner-user-name');
  if (userNameEl) userNameEl.textContent = user.name;

  const schoolNameEl = document.getElementById('owner-school-name');
  if (schoolNameEl) schoolNameEl.textContent = currentOwnerSchool.name;

  const schoolLogoEl = document.getElementById('owner-school-logo');
  if (schoolLogoEl) schoolLogoEl.src = currentOwnerSchool.logo;

  // Setup sidebar navigation
  setupSidebarNavigation();

  // Render initial tab
  renderActiveTab('overview');
  updateOwnerBkkBadge();

  // Listen to hash changes (e.g. #karya or #educommerce or #bkk)
  if (window.location.hash) {
    const hash = window.location.hash.replace('#', '');
    if (['overview', 'profil', 'program', 'karya', 'educommerce', 'bkk', 'prestasi', 'website', 'analitik'].includes(hash)) {
      renderActiveTab(hash);
    }
  }
}

// Sidebar Navigation
function setupSidebarNavigation() {
  const navItems = document.querySelectorAll('.dashboard-nav-item');
  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const tab = item.getAttribute('data-tab');
      if (tab === 'logout') {
        handleLogout();
        return;
      }
      if (tab === 'preview') {
        window.open(`school-detail.html?id=${currentOwnerSchool.id}`, '_blank');
        return;
      }

      navItems.forEach(i => i.classList.remove('active', 'bg-blue-600', 'text-white'));
      navItems.forEach(i => i.classList.add('text-slate-400', 'hover:bg-slate-800', 'hover:text-white'));

      item.classList.add('active', 'bg-blue-600', 'text-white');
      item.classList.remove('text-slate-400', 'hover:bg-slate-800', 'hover:text-white');

      renderActiveTab(tab);
    });
  });

  // Mobile sidebar toggle
  const toggleBtn = document.getElementById('toggle-owner-sidebar');
  const sidebar = document.getElementById('owner-sidebar');
  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener('click', () => {
      sidebar.classList.toggle('-translate-x-full');
    });
  }
}

function handleLogout() {
  if (window.showConfirmDialog) {
    window.showConfirmDialog({
      title: 'Konfirmasi Logout',
      message: 'Apakah Anda yakin ingin mengakhiri sesi dashboard sekolah?',
      confirmText: 'Keluar',
      onConfirm: () => {
        window.VokasiStorage.logout();
        window.location.href = 'login.html';
      }
    });
  } else {
    window.VokasiStorage.logout();
    window.location.href = 'login.html';
  }
}

// Render Tab Contents
function renderActiveTab(tab) {
  currentTab = tab;
  window.location.hash = tab;

  // Hide all panels
  document.querySelectorAll('.owner-tab-panel').forEach(p => p.classList.add('hidden'));

  const activePanel = document.getElementById(`panel-${tab}`);
  if (activePanel) {
    activePanel.classList.remove('hidden');
  }

  // Hydrate specific panels
  if (tab === 'overview') {
    renderOverviewPanel();
  } else if (tab === 'karya') {
    renderProjectsCrud();
  } else if (tab === 'educommerce') {
    renderEduCommercePanel();
  } else if (tab === 'bkk') {
    renderOwnerBkkPanel();
  } else if (tab === 'program') {
    renderProgramsCrud();
  } else if (tab === 'prestasi') {
    renderAchievementsCrud();
  } else if (tab === 'profil') {
    renderProfileSettings();
  } else if (tab === 'website') {
    renderWebsiteSettings();
  } else if (tab === 'analitik') {
    renderAnalyticsCharts();
  }

  if (window.lucide) window.lucide.createIcons();
}

// ================= 1. OVERVIEW PANEL =================
function renderOverviewPanel() {
  const projects = window.VokasiStorage.getProjectsBySchool(currentOwnerSchool.id);
  const achievements = window.VokasiStorage.getAchievements().filter(a => a.schoolId === currentOwnerSchool.id);

  // Counters
  document.getElementById('overview-total-projects').textContent = projects.length;
  document.getElementById('overview-published-projects').textContent = projects.filter(p => p.status === 'published').length;
  document.getElementById('overview-achievements').textContent = achievements.length;
  document.getElementById('overview-completeness').textContent = '95%';

  // Recent Projects Table Preview
  const tbody = document.getElementById('overview-recent-projects-tbody');
  if (tbody) {
    tbody.innerHTML = projects.slice(0, 4).map(p => `
      <tr>
        <td class="font-bold text-slate-900">${p.title}</td>
        <td><span class="institutional-badge text-[10px]">${p.category}</span></td>
        <td>
          <span class="badge-status ${p.status === 'published' ? 'badge-published' : 'badge-pending'}">
            ${p.status === 'published' ? 'Terbit' : 'Draft / Review'}
          </span>
        </td>
        <td>${p.year}</td>
        <td class="text-right">
          <button onclick="renderActiveTab('karya')" class="text-blue-600 hover:text-blue-800 text-xs font-semibold">Kelola</button>
        </td>
      </tr>
    `).join('');
  }

  // Initialize mini chart
  initOverviewMiniChart();
}

function initOverviewMiniChart() {
  const canvas = document.getElementById('overview-traffic-chart');
  if (!canvas || !window.Chart) return;

  if (window.overviewChartInstance) {
    window.overviewChartInstance.destroy();
  }

  const ctx = canvas.getContext('2d');
  window.overviewChartInstance = new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov'],
      datasets: [{
        label: 'Kunjungan Profil Sekolah',
        data: [1240, 1680, 2100, 2850, 3420, 4120],
        borderColor: '#2563EB',
        backgroundColor: 'rgba(37, 99, 235, 0.08)',
        fill: true,
        tension: 0.35,
        borderWidth: 2.5,
        pointBackgroundColor: '#2563EB',
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: {
          beginAtZero: false,
          grid: { color: '#F1F5F9' }
        },
        x: {
          grid: { display: false }
        }
      }
    }
  });
}

// ================= 2. KARYA SISWA CRUD (MANDATORY CRUD) =================
function renderProjectsCrud() {
  const container = document.getElementById('owner-projects-table-tbody');
  if (!container) return;

  const projects = window.VokasiStorage.getProjectsBySchool(currentOwnerSchool.id);

  if (projects.length === 0) {
    container.innerHTML = `
      <tr>
        <td colspan="6" class="text-center py-8 text-slate-500 text-xs">
          Belum ada karya siswa. Klik tombol "Tambah Karya Baru" di atas untuk menambahkan.
        </td>
      </tr>
    `;
    return;
  }

  container.innerHTML = projects.map(p => `
    <tr>
      <td>
        <div class="flex items-center gap-3">
          <img src="${p.coverImage}" alt="${p.title}" class="w-12 h-12 rounded-lg object-cover border border-slate-200 shrink-0">
          <div>
            <span class="font-bold text-slate-900 block leading-tight">${p.title}</span>
            <span class="text-[11px] text-slate-500 font-mono">ID: ${p.id}</span>
          </div>
        </div>
      </td>
      <td><span class="text-xs bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md font-medium">${p.category}</span></td>
      <td>
        <span class="badge-status ${p.status === 'published' ? 'badge-published' : (p.status === 'review' ? 'badge-pending' : 'badge-draft')}">
          ${p.status === 'published' ? 'Dipublikasikan' : (p.status === 'review' ? 'Menunggu Moderasi' : 'Draft')}
        </span>
      </td>
      <td class="text-xs text-slate-600">${p.team}</td>
      <td class="text-xs text-slate-500 font-medium">${p.year}</td>
      <td>
        <div class="flex items-center justify-end gap-2">
          <button onclick="toggleProjectStatus('${p.id}')" title="Ubah Status Publikasi" class="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600 transition">
            <i data-lucide="${p.status === 'published' ? 'eye-off' : 'eye'}" class="w-4 h-4"></i>
          </button>
          <button onclick="openEditProjectModal('${p.id}')" title="Ubah Seluruh Data" class="p-1.5 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition">
            <i data-lucide="edit-3" class="w-4 h-4"></i>
          </button>
          <button onclick="deleteProjectPrompt('${p.id}')" title="Hapus Karya" class="p-1.5 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 transition">
            <i data-lucide="trash-2" class="w-4 h-4"></i>
          </button>
        </div>
      </td>
    </tr>
  `).join('');

  if (window.lucide) window.lucide.createIcons();
}

// CREATE / EDIT PROJECT MODAL
function openAddProjectModal() {
  activeEditProjectId = null;
  uploadedProjectCoverBase64 = null;

  document.getElementById('project-modal-title').textContent = 'Tambah Karya Siswa Baru';
  document.getElementById('project-form').reset();
  document.getElementById('preview-upload-cover').src = 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&auto=format&fit=crop&q=80';
  document.getElementById('project-modal').classList.add('active');
  if (window.lucide) window.lucide.createIcons();
}
window.openAddProjectModal = openAddProjectModal;

function openEditProjectModal(id) {
  activeEditProjectId = id;
  const project = window.VokasiStorage.getProjectById(id);
  if (!project) return;

  document.getElementById('project-modal-title').textContent = 'Edit Data Karya Siswa';
  document.getElementById('form-proj-title').value = project.title;
  document.getElementById('form-proj-category').value = project.category;
  document.getElementById('form-proj-year').value = project.year;
  document.getElementById('form-proj-status').value = project.status || 'published';
  document.getElementById('form-proj-trl').value = project.trlLevel || 'TRL 6 - Prototipe Teruji';
  document.getElementById('form-proj-team').value = project.team;
  document.getElementById('form-proj-mentor').value = project.mentor || '';
  document.getElementById('form-proj-desc').value = project.shortDesc;
  document.getElementById('form-proj-problem').value = project.problem || '';
  document.getElementById('form-proj-solution').value = project.solution || '';
  document.getElementById('form-proj-tech').value = (project.techStack || []).join(', ');
  document.getElementById('form-proj-results').value = project.results || '';
  document.getElementById('form-proj-impact').value = project.impact || '';

  uploadedProjectCoverBase64 = project.coverImage;
  document.getElementById('preview-upload-cover').src = project.coverImage;

  document.getElementById('project-modal').classList.add('active');
  if (window.lucide) window.lucide.createIcons();
}
window.openEditProjectModal = openEditProjectModal;

function closeProjectModal() {
  document.getElementById('project-modal').classList.remove('active');
}
window.closeProjectModal = closeProjectModal;

// File Upload Reader
function handleCoverImageUpload(input) {
  if (input.files && input.files[0]) {
    const file = input.files[0];
    if (file.size > 5 * 1024 * 1024) {
      if (window.showToast) window.showToast('Ukuran berkas maksimal 5MB.', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = function(e) {
      uploadedProjectCoverBase64 = e.target.result;
      document.getElementById('preview-upload-cover').src = e.target.result;
      if (window.showToast) window.showToast('Foto berhasil dimuat.', 'info');
    };
    reader.readAsDataURL(file);
  }
}
window.handleCoverImageUpload = handleCoverImageUpload;

// Save Project (Create / Update)
function handleSaveProject(e) {
  e.preventDefault();

  const title = document.getElementById('form-proj-title').value.trim();
  const category = document.getElementById('form-proj-category').value;
  const year = parseInt(document.getElementById('form-proj-year').value, 10) || 2026;
  const status = document.getElementById('form-proj-status').value;
  const trlLevel = document.getElementById('form-proj-trl').value;
  const team = document.getElementById('form-proj-team').value.trim();
  const mentor = document.getElementById('form-proj-mentor').value.trim();
  const shortDesc = document.getElementById('form-proj-desc').value.trim();
  const problem = document.getElementById('form-proj-problem').value.trim();
  const solution = document.getElementById('form-proj-solution').value.trim();
  const techStack = document.getElementById('form-proj-tech').value.split(',').map(t => t.trim()).filter(Boolean);
  const results = document.getElementById('form-proj-results').value.trim();
  const impact = document.getElementById('form-proj-impact').value.trim();

  const coverImage = uploadedProjectCoverBase64 || 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&auto=format&fit=crop&q=80';

  const projectPayload = {
    id: activeEditProjectId || ('proj-' + Date.now()),
    schoolId: currentOwnerSchool.id,
    schoolName: currentOwnerSchool.name,
    title,
    category,
    year,
    status,
    trlLevel,
    team,
    mentor,
    shortDesc,
    problem,
    solution,
    techStack,
    results,
    impact,
    coverImage,
    gallery: [coverImage],
    views: activeEditProjectId ? (window.VokasiStorage.getProjectById(activeEditProjectId)?.views || 100) : 50
  };

  window.VokasiStorage.saveProject(projectPayload);
  closeProjectModal();
  renderProjectsCrud();

  if (window.showModalAlert) {
    window.showModalAlert({
      title: activeEditProjectId ? 'Karya Siswa Berhasil Diperbarui!' : 'Karya Siswa Baru Berhasil Diterbitkan!',
      message: `Data inovasi "${title}" telah berhasil disimpan ke dalam repositori karya vokasi nasional.`,
      type: 'success',
      details: `
        <div class="space-y-1 text-xs">
          <div><strong class="text-slate-800">Judul Karya:</strong> ${title}</div>
          <div><strong class="text-slate-800">Kategori:</strong> ${category} • <strong>Tahun:</strong> ${year}</div>
          <div><strong class="text-slate-800">Tim Siswa:</strong> ${team}</div>
          <div><strong class="text-slate-800">Status:</strong> <span class="badge-status ${status === 'published' ? 'badge-published' : 'badge-pending'}">${status.toUpperCase()}</span></div>
        </div>
      `
    });
  } else if (window.showToast) {
    window.showToast(activeEditProjectId ? 'Data karya berhasil diperbarui!' : 'Karya baru berhasil ditambahkan!', 'success');
  }
}
window.handleSaveProject = handleSaveProject;

// Toggle Status
function toggleProjectStatus(id) {
  const proj = window.VokasiStorage.getProjectById(id);
  if (!proj) return;

  const nextStatus = proj.status === 'published' ? 'draft' : 'published';
  proj.status = nextStatus;
  window.VokasiStorage.saveProject(proj);
  renderProjectsCrud();

  if (window.showModalAlert) {
    window.showModalAlert({
      title: 'Status Publikasi Karya Diperbarui',
      message: `Status karya "${proj.title}" berhasil diubah menjadi "${nextStatus === 'published' ? 'Terbit (Publik)' : 'Draft (Privat)'}".`,
      type: 'info'
    });
  } else if (window.showToast) {
    window.showToast(`Status karya diubah menjadi: ${nextStatus === 'published' ? 'Terbit' : 'Draft'}`, 'info');
  }
}
window.toggleProjectStatus = toggleProjectStatus;

// Delete Project
function deleteProjectPrompt(id) {
  const proj = window.VokasiStorage.getProjectById(id);
  if (!proj) return;
  const title = proj.title;

  window.showConfirmDialog({
    title: 'Hapus Karya Siswa?',
    message: `Apakah Anda yakin ingin menghapus "${title}"? Data karya yang dihapus tidak dapat dipulihkan.`,
    details: `
      <div class="space-y-1 text-xs text-slate-600">
        <div><strong>Judul:</strong> ${proj.title}</div>
        <div><strong>Kategori:</strong> ${proj.category}</div>
        <div><strong>Sekolah:</strong> ${proj.schoolName}</div>
      </div>
    `,
    confirmText: 'Ya, Hapus Data',
    cancelText: 'Batalkan',
    isDanger: true,
    onConfirm: () => {
      window.VokasiStorage.deleteProject(id);
      renderProjectsCrud();
      if (window.showModalAlert) {
        window.showModalAlert({
          title: 'Karya Siswa Berhasil Dihapus',
          message: `Data inovasi "${title}" telah dihapus secara permanen dari sistem repositori sekolah.`,
          type: 'success'
        });
      } else if (window.showToast) {
        window.showToast('Karya berhasil dihapus.', 'success');
      }
    }
  });
}
window.deleteProjectPrompt = deleteProjectPrompt;

// ================= 3. PROGRAM KEAHLIAN CRUD =================
function renderProgramsCrud() {
  const container = document.getElementById('owner-programs-grid');
  if (!container) return;

  const programs = currentOwnerSchool.programs || [];

  container.innerHTML = programs.map(p => `
    <div class="editorial-card p-5 bg-white">
      <div class="flex items-start justify-between gap-3 mb-2">
        <div>
          <span class="text-[10px] font-mono bg-blue-50 text-blue-700 px-2 py-0.5 rounded font-bold">${p.code}</span>
          <h4 class="text-sm font-bold text-slate-900 mt-1">${p.name}</h4>
        </div>
        <div class="flex items-center gap-1.5">
          <button onclick="openEditProgramModal('${p.code}')" title="Edit Program Keahlian" class="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition">
            <i data-lucide="edit-2" class="w-4 h-4"></i>
          </button>
          <button onclick="deleteProgramPrompt('${p.code}')" title="Hapus Program Keahlian" class="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition">
            <i data-lucide="trash-2" class="w-4 h-4"></i>
          </button>
        </div>
      </div>
      <p class="text-xs text-slate-600 leading-relaxed mb-3">${p.description}</p>
      <div class="text-[11px] text-slate-500 pt-2 border-t border-slate-100 flex items-center justify-between">
        <span>Kuota: <strong>${p.quota || 72} Siswa</strong></span>
        <span>Durasi: <strong>${p.duration}</strong></span>
      </div>
    </div>
  `).join('');

  if (window.lucide) window.lucide.createIcons();
}

function openAddProgramModal() {
  const modal = document.getElementById('program-modal');
  if (!modal) return;
  document.getElementById('program-modal-title').textContent = 'Tambah Program Keahlian Baru';
  document.getElementById('program-form').reset();
  document.getElementById('form-prog-original-code').value = '';
  document.getElementById('form-prog-quota').value = '72';
  document.getElementById('form-prog-duration').value = '3 Tahun';
  modal.classList.add('active');
  if (window.lucide) window.lucide.createIcons();
}
window.openAddProgramModal = openAddProgramModal;

function openEditProgramModal(code) {
  const p = (currentOwnerSchool.programs || []).find(prog => prog.code === code);
  if (!p) return;
  const modal = document.getElementById('program-modal');
  if (!modal) return;

  document.getElementById('program-modal-title').textContent = 'Edit Data Program Keahlian';
  document.getElementById('form-prog-original-code').value = p.code;
  document.getElementById('form-prog-code').value = p.code;
  document.getElementById('form-prog-name').value = p.name;
  document.getElementById('form-prog-duration').value = p.duration || '3 Tahun';
  document.getElementById('form-prog-quota').value = p.quota || 72;
  document.getElementById('form-prog-desc').value = p.description || '';
  document.getElementById('form-prog-facilities').value = (p.facilities || []).join(', ');

  modal.classList.add('active');
  if (window.lucide) window.lucide.createIcons();
}
window.openEditProgramModal = openEditProgramModal;

function closeProgramModal() {
  const modal = document.getElementById('program-modal');
  if (modal) modal.classList.remove('active');
}
window.closeProgramModal = closeProgramModal;

function handleSaveProgram(e) {
  e.preventDefault();
  const originalCode = document.getElementById('form-prog-original-code').value.trim();
  const code = document.getElementById('form-prog-code').value.trim();
  const name = document.getElementById('form-prog-name').value.trim();
  const duration = document.getElementById('form-prog-duration').value;
  const quota = parseInt(document.getElementById('form-prog-quota').value, 10) || 72;
  const description = document.getElementById('form-prog-desc').value.trim();
  const facilities = document.getElementById('form-prog-facilities').value.split(',').map(f => f.trim()).filter(Boolean);

  if (!currentOwnerSchool.programs) currentOwnerSchool.programs = [];

  if (originalCode) {
    const idx = currentOwnerSchool.programs.findIndex(p => p.code === originalCode);
    if (idx !== -1) {
      currentOwnerSchool.programs[idx] = { code, name, duration, quota, description, facilities };
    }
  } else {
    currentOwnerSchool.programs.push({ code, name, duration, quota, description, facilities });
  }

  window.VokasiStorage.saveSchool(currentOwnerSchool);
  closeProgramModal();
  renderProgramsCrud();

  if (window.showModalAlert) {
    window.showModalAlert({
      title: originalCode ? 'Program Keahlian Berhasil Diperbarui!' : 'Program Keahlian Baru Berhasil Ditambahkan!',
      message: `Program keahlian "${name}" (${code}) telah resmi tersimpan dalam kurikulum kejuruan sekolah.`,
      type: 'success',
      details: `
        <div class="space-y-1 text-xs">
          <div><strong>Kode & Nama:</strong> [${code}] ${name}</div>
          <div><strong>Durasi / Kuota:</strong> ${duration} • ${quota} Siswa</div>
          <div><strong>Fasilitas Terkait:</strong> ${facilities.join(', ') || '-'}</div>
        </div>
      `
    });
  } else if (window.showToast) {
    window.showToast('Program keahlian berhasil disimpan!', 'success');
  }
}
window.handleSaveProgram = handleSaveProgram;

function deleteProgramPrompt(code) {
  const p = (currentOwnerSchool.programs || []).find(prog => prog.code === code);
  const name = p ? p.name : code;

  window.showConfirmDialog({
    title: 'Hapus Program Keahlian?',
    message: `Apakah Anda yakin ingin menghapus program keahlian "${name}" (${code})?`,
    details: `
      <div class="text-xs text-slate-600">
        <div><strong>Kode:</strong> ${code}</div>
        <div><strong>Nama Program:</strong> ${name}</div>
      </div>
    `,
    confirmText: 'Ya, Hapus Program',
    cancelText: 'Batalkan',
    isDanger: true,
    onConfirm: () => {
      currentOwnerSchool.programs = (currentOwnerSchool.programs || []).filter(prog => prog.code !== code);
      window.VokasiStorage.saveSchool(currentOwnerSchool);
      renderProgramsCrud();
      if (window.showModalAlert) {
        window.showModalAlert({
          title: 'Program Keahlian Dihapus',
          message: `Program keahlian "${name}" (${code}) telah dihapus dari profil sekolah.`,
          type: 'success'
        });
      } else if (window.showToast) {
        window.showToast('Program berhasil dihapus.', 'info');
      }
    }
  });
}
window.deleteProgramPrompt = deleteProgramPrompt;

// ================= 4. PRESTASI CRUD =================
function renderAchievementsCrud() {
  const container = document.getElementById('owner-achievements-tbody');
  if (!container) return;

  const achs = window.VokasiStorage.getAchievements().filter(a => a.schoolId === currentOwnerSchool.id);

  if (achs.length === 0) {
    container.innerHTML = `<tr><td colspan="5" class="text-center py-6 text-xs text-slate-500">Belum ada catatan prestasi.</td></tr>`;
    return;
  }

  container.innerHTML = achs.map(a => `
    <tr>
      <td class="font-bold text-slate-900">${a.title}</td>
      <td>${a.recipient}</td>
      <td><span class="institutional-badge-gold text-[10px]">${a.level}</span></td>
      <td>${a.year}</td>
      <td class="text-right">
        <div class="flex items-center justify-end gap-1.5">
          <button onclick="openEditAchievementModal('${a.id}')" title="Edit Data Prestasi" class="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition">
            <i data-lucide="edit-2" class="w-4 h-4"></i>
          </button>
          <button onclick="deleteAchievementPrompt('${a.id}')" title="Hapus Prestasi" class="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition">
            <i data-lucide="trash-2" class="w-4 h-4"></i>
          </button>
        </div>
      </td>
    </tr>
  `).join('');

  if (window.lucide) window.lucide.createIcons();
}

function openAddAchievementModal() {
  const modal = document.getElementById('achievement-modal');
  if (!modal) return;
  document.getElementById('achievement-modal-title').textContent = 'Tambah Rekor Prestasi Siswa';
  document.getElementById('achievement-form').reset();
  document.getElementById('form-ach-id').value = '';
  document.getElementById('form-ach-year').value = '2026';
  document.getElementById('form-ach-level').value = 'Nasional';
  document.getElementById('form-ach-category').value = 'Inovasi Rekayasa Vokasi';
  modal.classList.add('active');
  if (window.lucide) window.lucide.createIcons();
}
window.openAddAchievementModal = openAddAchievementModal;

function openEditAchievementModal(id) {
  const a = window.VokasiStorage.getAchievements().find(ach => ach.id === id);
  if (!a) return;
  const modal = document.getElementById('achievement-modal');
  if (!modal) return;

  document.getElementById('achievement-modal-title').textContent = 'Edit Rekor Prestasi Siswa';
  document.getElementById('form-ach-id').value = a.id;
  document.getElementById('form-ach-title').value = a.title;
  document.getElementById('form-ach-recipient').value = a.recipient;
  document.getElementById('form-ach-level').value = a.level || 'Nasional';
  document.getElementById('form-ach-medal').value = a.medal || 'Medali Emas';
  document.getElementById('form-ach-year').value = a.year || 2026;
  document.getElementById('form-ach-category').value = a.category || 'Inovasi Rekayasa Vokasi';
  document.getElementById('form-ach-desc').value = a.description || '';

  modal.classList.add('active');
  if (window.lucide) window.lucide.createIcons();
}
window.openEditAchievementModal = openEditAchievementModal;

function closeAchievementModal() {
  const modal = document.getElementById('achievement-modal');
  if (modal) modal.classList.remove('active');
}
window.closeAchievementModal = closeAchievementModal;

function handleSaveAchievement(e) {
  e.preventDefault();
  const id = document.getElementById('form-ach-id').value.trim();
  const title = document.getElementById('form-ach-title').value.trim();
  const recipient = document.getElementById('form-ach-recipient').value.trim();
  const level = document.getElementById('form-ach-level').value;
  const medal = document.getElementById('form-ach-medal').value.trim();
  const year = parseInt(document.getElementById('form-ach-year').value, 10) || 2026;
  const category = document.getElementById('form-ach-category').value.trim();
  const description = document.getElementById('form-ach-desc').value.trim();

  const payload = {
    id: id || ('ach-' + Date.now()),
    title,
    recipient,
    level,
    medal,
    year,
    category,
    schoolId: currentOwnerSchool.id,
    schoolName: currentOwnerSchool.name,
    description: description || 'Pencapaian kompetensi dalam ajang seleksi keahlian vokasi.',
    image: 'https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=800&auto=format&fit=crop&q=80'
  };

  window.VokasiStorage.saveAchievement(payload);
  closeAchievementModal();
  renderAchievementsCrud();

  if (window.showModalAlert) {
    window.showModalAlert({
      title: id ? 'Data Prestasi Berhasil Diperbarui!' : 'Rekor Prestasi Berhasil Ditambahkan!',
      message: `Pencapaian "${title}" atas nama ${recipient} telah resmi dicatatkan di profil sekolah.`,
      type: 'success',
      details: `
        <div class="space-y-1 text-xs">
          <div><strong>Prestasi:</strong> ${title}</div>
          <div><strong>Peraih:</strong> ${recipient}</div>
          <div><strong>Tingkat & Penghargaan:</strong> ${level} • ${medal} (${year})</div>
        </div>
      `
    });
  } else if (window.showToast) {
    window.showToast('Prestasi berhasil disimpan!', 'success');
  }
}
window.handleSaveAchievement = handleSaveAchievement;

function deleteAchievementPrompt(id) {
  const achs = window.VokasiStorage.getAchievements();
  const a = achs.find(item => item.id === id);
  const title = a ? a.title : 'Prestasi ini';

  window.showConfirmDialog({
    title: 'Hapus Rekor Prestasi?',
    message: `Apakah Anda yakin ingin menghapus data prestasi "${title}"?`,
    details: a ? `
      <div class="text-xs text-slate-600">
        <div><strong>Judul:</strong> ${a.title}</div>
        <div><strong>Peraih:</strong> ${a.recipient} (${a.year})</div>
      </div>
    ` : '',
    confirmText: 'Ya, Hapus Prestasi',
    cancelText: 'Batalkan',
    isDanger: true,
    onConfirm: () => {
      window.VokasiStorage.deleteAchievement(id);
      renderAchievementsCrud();
      if (window.showModalAlert) {
        window.showModalAlert({
          title: 'Rekor Prestasi Berhasil Dihapus',
          message: `Data prestasi "${title}" telah dihapus dari sistem.`,
          type: 'success'
        });
      } else if (window.showToast) {
        window.showToast('Prestasi dihapus.', 'info');
      }
    }
  });
}
window.deleteAchievementPrompt = deleteAchievementPrompt;

// ================= 5. PROFIL & WEBSITE RESMI SETTINGS =================
function renderProfileSettings() {
  document.getElementById('set-school-name').value = currentOwnerSchool.name || '';
  document.getElementById('set-principal-name').value = currentOwnerSchool.principal || '';
  document.getElementById('set-principal-quote').value = currentOwnerSchool.principalQuote || '';
  document.getElementById('set-school-bio').value = currentOwnerSchool.bio || '';
  document.getElementById('set-school-vision').value = currentOwnerSchool.vision || '';
  document.getElementById('set-school-phone').value = currentOwnerSchool.phone || '';
  document.getElementById('set-school-email').value = currentOwnerSchool.email || '';
  document.getElementById('set-school-address').value = currentOwnerSchool.address || '';
}

function handleSaveProfileSettings(e) {
  e.preventDefault();
  currentOwnerSchool.principal = document.getElementById('set-principal-name').value.trim();
  currentOwnerSchool.principalQuote = document.getElementById('set-principal-quote').value.trim();
  currentOwnerSchool.bio = document.getElementById('set-school-bio').value.trim();
  currentOwnerSchool.vision = document.getElementById('set-school-vision').value.trim();
  currentOwnerSchool.phone = document.getElementById('set-school-phone').value.trim();
  currentOwnerSchool.email = document.getElementById('set-school-email').value.trim();
  currentOwnerSchool.address = document.getElementById('set-school-address').value.trim();

  window.VokasiStorage.saveSchool(currentOwnerSchool);

  if (window.showModalAlert) {
    window.showModalAlert({
      title: 'Profil Sekolah Berhasil Disimpan!',
      message: 'Seluruh pembaruan data institusi, visi, dan informasi pimpinan sekolah telah berhasil disimpan dan disinkronkan.',
      type: 'success',
      details: `
        <div class="space-y-1 text-xs">
          <div><strong>Institusi:</strong> ${currentOwnerSchool.name}</div>
          <div><strong>Kepala Sekolah:</strong> ${currentOwnerSchool.principal || '-'}</div>
          <div><strong>Kontak:</strong> ${currentOwnerSchool.phone} • ${currentOwnerSchool.email}</div>
        </div>
      `
    });
  } else if (window.showToast) {
    window.showToast('Profil sekolah berhasil disimpan dan diperbarui!', 'success');
  }
}
window.handleSaveProfileSettings = handleSaveProfileSettings;

function renderWebsiteSettings() {
  document.getElementById('set-official-website').value = currentOwnerSchool.officialWebsite || '';
  document.getElementById('set-website-status').value = currentOwnerSchool.websiteStatus || 'Tersedia & Terverifikasi';
}

function handleSaveWebsiteSettings(e) {
  e.preventDefault();
  const officialWebsite = document.getElementById('set-official-website').value.trim();
  const websiteStatus = document.getElementById('set-website-status').value;
  currentOwnerSchool.officialWebsite = officialWebsite;
  currentOwnerSchool.websiteStatus = websiteStatus;

  window.VokasiStorage.saveSchool(currentOwnerSchool);

  if (window.showModalAlert) {
    window.showModalAlert({
      title: 'Pengaturan Domain Website Berhasil Disimpan!',
      message: 'Konfigurasi tautan website resmi mandiri institusi telah diperbarui secara publik.',
      type: 'success',
      details: `
        <div class="space-y-1 text-xs">
          <div><strong>Domain Resmi:</strong> <span class="font-mono text-blue-600">${officialWebsite || 'Belum diatur'}</span></div>
          <div><strong>Status Keterhubungan:</strong> ${websiteStatus}</div>
        </div>
      `
    });
  } else if (window.showToast) {
    window.showToast('Pengaturan tautan website resmi mandiri berhasil diperbarui!', 'success');
  }
}
window.handleSaveWebsiteSettings = handleSaveWebsiteSettings;

// ================= 6. ANALITIK DASHBOARD (CHART.JS) =================
function renderAnalyticsCharts() {
  const canvasViews = document.getElementById('chart-analytics-views');
  const canvasCategories = document.getElementById('chart-analytics-categories');

  if (canvasViews && window.Chart) {
    new Chart(canvasViews.getContext('2d'), {
      type: 'bar',
      data: {
        labels: ['Minggu 1', 'Minggu 2', 'Minggu 3', 'Minggu 4'],
        datasets: [{
          label: 'Kunjungan Halaman Karya Siswa',
          data: [620, 840, 1150, 1420],
          backgroundColor: '#3B82F6',
          borderRadius: 6
        }, {
          label: 'Kunjungan Profil Institusi',
          data: [410, 520, 680, 890],
          backgroundColor: '#93C5FD',
          borderRadius: 6
        }]
      },
      options: {
        responsive: true,
        scales: {
          y: { beginAtZero: true }
        }
      }
    });
  }

  if (canvasCategories && window.Chart) {
    new Chart(canvasCategories.getContext('2d'), {
      type: 'doughnut',
      data: {
        labels: ['Mekatronika', 'TIK / RPL', 'CNC Manufaktur', 'EBT'],
        datasets: [{
          data: [40, 25, 20, 15],
          backgroundColor: ['#2563EB', '#10B981', '#F59E0B', '#6366F1'],
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { position: 'bottom' }
        }
      }
    });
  }
}

// ================= EDUCOMMERCE & TEFA MARKET CONTROLLER (PROPOSAL IMPLEMENTASI) =================
let currentEduOwnerSubtab = 'products';
let currentEduOwnerStoreFilter = 'all';

function renderEduCommercePanel() {
  if (!window.VokasiStorage) return;

  const schoolId = currentOwnerSchool ? currentOwnerSchool.id : 'smkn1-semarang';
  const products = window.VokasiStorage.getProductsBySchool ? window.VokasiStorage.getProductsBySchool(schoolId) : [];
  const orders = window.VokasiStorage.getOrdersBySchool ? window.VokasiStorage.getOrdersBySchool(schoolId) : [];
  const evals = window.VokasiStorage.getEvaluationsBySchool ? window.VokasiStorage.getEvaluationsBySchool(schoolId) : [];

  // Update Top KPIs
  const totalRev = orders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
  const revEl = document.getElementById('owner-kpi-tefa-revenue');
  const prodEl = document.getElementById('owner-kpi-tefa-products');
  const ordEl = document.getElementById('owner-kpi-tefa-orders');
  const studEl = document.getElementById('owner-kpi-tefa-students');

  if (revEl) revEl.textContent = 'Rp ' + Number(totalRev).toLocaleString('id-ID');
  if (prodEl) prodEl.textContent = products.length;
  if (ordEl) ordEl.textContent = orders.length;
  if (studEl) studEl.textContent = evals.length;

  const badgeOrder = document.getElementById('owner-badge-orders-count');
  if (badgeOrder) {
    const pendingOrders = orders.filter(o => o.orderStatus !== 'Selesai');
    badgeOrder.textContent = pendingOrders.length;
    badgeOrder.style.display = pendingOrders.length > 0 ? 'inline-block' : 'none';
  }

  // Render current subtab
  switchOwnerEduSubtab(currentEduOwnerSubtab);
}
window.renderEduCommercePanel = renderEduCommercePanel;

function switchOwnerEduSubtab(subtab) {
  currentEduOwnerSubtab = subtab;

  const tabProducts = document.getElementById('owner-edu-subtab-products');
  const tabOrders = document.getElementById('owner-edu-subtab-orders');
  const tabTeacher = document.getElementById('owner-edu-subtab-teacher');

  const btnProducts = document.getElementById('owner-subtab-btn-products');
  const btnOrders = document.getElementById('owner-subtab-btn-orders');
  const btnTeacher = document.getElementById('owner-subtab-btn-teacher');

  // Reset all buttons
  [btnProducts, btnOrders, btnTeacher].forEach(b => {
    if (b) b.className = 'px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 text-slate-600 hover:bg-slate-200 transition';
  });

  // Hide all views
  if (tabProducts) tabProducts.classList.add('hidden');
  if (tabOrders) tabOrders.classList.add('hidden');
  if (tabTeacher) tabTeacher.classList.add('hidden');

  if (subtab === 'products') {
    if (tabProducts) tabProducts.classList.remove('hidden');
    if (btnProducts) btnProducts.className = 'px-4 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white transition';
    renderOwnerEduProducts();
  } else if (subtab === 'orders') {
    if (tabOrders) tabOrders.classList.remove('hidden');
    if (btnOrders) btnOrders.className = 'px-4 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white transition';
    renderOwnerEduOrders();
  } else if (subtab === 'teacher') {
    if (tabTeacher) tabTeacher.classList.remove('hidden');
    if (btnTeacher) btnTeacher.className = 'px-4 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white transition';
    renderOwnerEduTeacherDashboard();
  }

  if (window.lucide) window.lucide.createIcons();
}
window.switchOwnerEduSubtab = switchOwnerEduSubtab;

function filterOwnerEduProducts(store) {
  currentEduOwnerStoreFilter = store;
  document.querySelectorAll('.owner-store-filter-btn').forEach(btn => {
    if (btn.getAttribute('data-store') === store) {
      btn.className = 'owner-store-filter-btn px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-900 text-white';
    } else {
      btn.className = 'owner-store-filter-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 text-slate-600 hover:bg-slate-200';
    }
  });

  renderOwnerEduProducts(store);
}
window.filterOwnerEduProducts = filterOwnerEduProducts;

function renderOwnerEduProducts(store = currentEduOwnerStoreFilter) {
  const tbody = document.getElementById('owner-edu-products-tbody');
  if (!tbody || !window.VokasiStorage) return;

  const schoolId = currentOwnerSchool ? currentOwnerSchool.id : 'smkn1-semarang';
  const allProducts = window.VokasiStorage.getProductsBySchool ? window.VokasiStorage.getProductsBySchool(schoolId) : [];

  let filtered = allProducts;
  if (store !== 'all') {
    filtered = allProducts.filter(p => p.storeCategory === store);
  }

  if (filtered.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="8" class="text-center py-10 text-slate-500 text-xs">
          Belum ada produk yang didaftarkan pada kategori ini. Klik <strong>"Tambah Produk TEFA Baru"</strong> untuk mendaftarkan karya siswa.
        </td>
      </tr>
    `;
    return;
  }

  const formatRp = (num) => 'Rp ' + Number(num).toLocaleString('id-ID');

  tbody.innerHTML = filtered.map(p => `
    <tr>
      <td>
        <div class="flex items-center gap-3">
          <img src="${p.image}" alt="${p.name}" class="w-12 h-12 rounded-xl object-cover border border-slate-200 shrink-0">
          <div>
            <span class="font-bold text-slate-900 block text-xs">${p.name}</span>
            <span class="text-[10px] text-slate-500 font-mono">ID: ${p.id}</span>
          </div>
        </div>
      </td>
      <td>
        <span class="institutional-badge text-[10px]">${p.storeCategory}</span>
      </td>
      <td>
        <div class="text-xs font-semibold text-slate-800">${p.studentName}</div>
        <div class="text-[10px] text-slate-500">${p.studentClass || '-'}</div>
      </td>
      <td>
        <span class="font-bold text-slate-900 text-xs">${formatRp(p.price)}</span>
      </td>
      <td>
        <div class="flex items-center gap-2">
          <span class="font-bold text-slate-800 text-xs font-mono">${p.stock}</span>
          <button onclick="quickUpdateProductStock('${p.id}')" class="text-[10px] text-blue-600 hover:underline">
            Ubah
          </button>
        </div>
      </td>
      <td>
        <span class="text-xs text-slate-600 font-semibold">${p.soldCount || 0} ${p.unit || 'pcs'}</span>
      </td>
      <td>
        <span class="badge-status ${p.stock > 0 ? 'badge-published' : 'badge-pending'} text-[10px]">
          ${p.stock > 0 ? 'Tersedia' : 'Habis'}
        </span>
      </td>
      <td class="text-right">
        <div class="flex items-center justify-end gap-1">
          <button onclick="openAddEduProductModal('${p.id}')" class="p-1 text-slate-500 hover:text-blue-600 transition" title="Edit Produk">
            <i data-lucide="edit-3" class="w-4 h-4"></i>
          </button>
          <button onclick="deleteEduProductAction('${p.id}')" class="p-1 text-slate-500 hover:text-rose-600 transition" title="Hapus Produk">
            <i data-lucide="trash-2" class="w-4 h-4"></i>
          </button>
        </div>
      </td>
    </tr>
  `).join('');

  if (window.lucide) window.lucide.createIcons();
}
window.renderOwnerEduProducts = renderOwnerEduProducts;

function openAddEduProductModal(productId = null) {
  const modal = document.getElementById('modal-educommerce-product');
  if (!modal) return;

  const form = document.getElementById('form-edu-product');
  if (form) form.reset();

  const titleEl = document.getElementById('modal-edu-prod-title');
  const idInput = document.getElementById('form-edu-prod-id');

  if (productId) {
    const prod = window.VokasiStorage.getProductById(productId);
    if (prod) {
      if (titleEl) titleEl.textContent = 'Edit Data Produk TEFA';
      if (idInput) idInput.value = prod.id;
      document.getElementById('form-edu-prod-name').value = prod.name;
      document.getElementById('form-edu-prod-category').value = prod.storeCategory;
      document.getElementById('form-edu-prod-price').value = prod.price;
      document.getElementById('form-edu-prod-stock').value = prod.stock;
      document.getElementById('form-edu-prod-unit').value = prod.unit || 'Pcs';
      document.getElementById('form-edu-prod-weight').value = prod.weight || 500;
      document.getElementById('form-edu-prod-student').value = prod.studentName;
      document.getElementById('form-edu-prod-class').value = prod.studentClass || '';
      document.getElementById('form-edu-prod-image').value = prod.image;
      document.getElementById('form-edu-prod-desc').value = prod.description;
    }
  } else {
    if (titleEl) titleEl.textContent = 'Tambah Produk TEFA Baru';
    if (idInput) idInput.value = '';
    document.getElementById('form-edu-prod-unit').value = 'Pcs';
    document.getElementById('form-edu-prod-weight').value = 500;
    document.getElementById('form-edu-prod-image').value = 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=800&auto=format&fit=crop&q=80';
  }

  modal.classList.add('active');
  if (window.lucide) window.lucide.createIcons();
}
window.openAddEduProductModal = openAddEduProductModal;

function closeAddEduProductModal() {
  const modal = document.getElementById('modal-educommerce-product');
  if (modal) modal.classList.remove('active');
}
window.closeAddEduProductModal = closeAddEduProductModal;

function handleSaveEduProduct(e) {
  e.preventDefault();
  const id = document.getElementById('form-edu-prod-id').value;
  const name = document.getElementById('form-edu-prod-name').value.trim();
  const storeCategory = document.getElementById('form-edu-prod-category').value;
  const price = parseInt(document.getElementById('form-edu-prod-price').value, 10);
  const stock = parseInt(document.getElementById('form-edu-prod-stock').value, 10);
  const unit = document.getElementById('form-edu-prod-unit').value.trim();
  const weight = parseInt(document.getElementById('form-edu-prod-weight').value || '500', 10);
  const studentName = document.getElementById('form-edu-prod-student').value.trim();
  const studentClass = document.getElementById('form-edu-prod-class').value.trim();
  const image = document.getElementById('form-edu-prod-image').value.trim();
  const description = document.getElementById('form-edu-prod-desc').value.trim();

  const schoolId = currentOwnerSchool ? currentOwnerSchool.id : 'smkn1-semarang';
  const schoolName = currentOwnerSchool ? currentOwnerSchool.name : 'SMK Negeri 1 Semarang';

  const productData = {
    id: id || ('prod-' + Date.now()),
    name,
    storeCategory,
    schoolId,
    schoolName,
    studentName,
    studentClass,
    price,
    stock,
    unit,
    weight,
    image,
    description,
    deliveryOptions: ['pickup', 'courier'],
    status: stock > 0 ? 'active' : 'out_of_stock'
  };

  window.VokasiStorage.saveProduct(productData);
  closeAddEduProductModal();
  renderEduCommercePanel();

  if (window.showModalAlert) {
    window.showModalAlert({
      title: 'Produk TEFA Berhasil Disimpan!',
      message: `Produk "${name}" telah berhasil didaftarkan ke etalase ${storeCategory} dan siap dipesan pembeli.`,
      type: 'success',
      details: `
        <div class="space-y-1 text-xs">
          <div><strong>Produk:</strong> ${name}</div>
          <div><strong>Kategori:</strong> ${storeCategory}</div>
          <div><strong>Harga:</strong> Rp ${price.toLocaleString('id-ID')} (${stock} ${unit} tersedia)</div>
          <div><strong>Siswa:</strong> ${studentName} (${studentClass})</div>
        </div>
      `
    });
  }
}
window.handleSaveEduProduct = handleSaveEduProduct;

function quickUpdateProductStock(productId) {
  const prod = window.VokasiStorage.getProductById(productId);
  if (!prod) return;

  const newStockStr = prompt(`Masukkan jumlah stok baru untuk "${prod.name}":`, prod.stock);
  if (newStockStr !== null) {
    const newStock = parseInt(newStockStr, 10);
    if (!isNaN(newStock) && newStock >= 0) {
      prod.stock = newStock;
      prod.status = newStock > 0 ? 'active' : 'out_of_stock';
      window.VokasiStorage.saveProduct(prod);
      renderOwnerEduProducts();
      if (window.showToast) window.showToast(`Stok ${prod.name} diperbarui menjadi ${newStock}.`, 'success');
    }
  }
}
window.quickUpdateProductStock = quickUpdateProductStock;

function deleteEduProductAction(productId) {
  const prod = window.VokasiStorage.getProductById(productId);
  if (!prod) return;

  window.showConfirmDialog({
    title: 'Hapus Produk dari Etalase?',
    message: `Apakah Anda yakin ingin menghapus produk "${prod.name}"? Data penjualan dan riwayat transaksi sebelumnya tetap tercatat di sistem.`,
    confirmText: 'Ya, Hapus Produk',
    cancelText: 'Batalkan',
    isDanger: true,
    onConfirm: () => {
      window.VokasiStorage.deleteProduct(productId);
      renderEduCommercePanel();
      if (window.showModalAlert) {
        window.showModalAlert({
          title: 'Produk Dihapus',
          message: `Produk "${prod.name}" telah dihapus dari etalase toko mandiri.`,
          type: 'info'
        });
      }
    }
  });
}
window.deleteEduProductAction = deleteEduProductAction;

// ================= ORDERS LOGISTICS CONTROLLER =================
function renderOwnerEduOrders() {
  const tbody = document.getElementById('owner-edu-orders-tbody');
  if (!tbody || !window.VokasiStorage) return;

  const schoolId = currentOwnerSchool ? currentOwnerSchool.id : 'smkn1-semarang';
  const orders = window.VokasiStorage.getOrdersBySchool ? window.VokasiStorage.getOrdersBySchool(schoolId) : [];

  if (orders.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" class="text-center py-10 text-slate-500 text-xs">
          Belum ada pesanan masuk dari pembeli untuk saat ini.
        </td>
      </tr>
    `;
    return;
  }

  const formatRp = (num) => 'Rp ' + Number(num).toLocaleString('id-ID');

  tbody.innerHTML = orders.map(o => {
    let statusBadge = '';
    if (o.orderStatus === 'Selesai') {
      statusBadge = '<span class="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">Selesai</span>';
    } else if (o.orderStatus === 'Siap Diambil di Sekolah') {
      statusBadge = '<span class="px-2.5 py-1 rounded-full text-[10px] font-bold bg-blue-100 text-blue-800 border border-blue-300">Siap Pick-up</span>';
    } else if (o.orderStatus === 'Dikirim via Kurir') {
      statusBadge = '<span class="px-2.5 py-1 rounded-full text-[10px] font-bold bg-purple-100 text-purple-800 border border-purple-300">Sedang Dikirim</span>';
    } else {
      statusBadge = '<span class="px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-300">Diproses di Bengkel</span>';
    }

    return `
      <tr>
        <td>
          <div class="font-mono text-xs font-bold text-slate-900">${o.orderNumber}</div>
          <div class="text-[11px] text-slate-500">${o.date}</div>
        </td>
        <td>
          <div class="font-bold text-slate-800 text-xs">${o.buyerName}</div>
          <div class="text-[11px] text-slate-500 font-mono">${o.buyerPhone} • ${o.buyerRole}</div>
        </td>
        <td>
          <div class="text-xs font-semibold text-slate-900">${(o.items || []).map(i => `${i.name} (x${i.qty})`).join(', ')}</div>
        </td>
        <td>
          <span class="font-bold text-slate-900 text-xs font-mono">${formatRp(o.totalAmount)}</span>
          <span class="text-[10px] text-emerald-700 block">${o.paymentMethod}</span>
        </td>
        <td class="text-xs text-slate-600">
          <span class="font-medium">${o.shippingMethod}</span>
        </td>
        <td>${statusBadge}</td>
        <td class="text-right">
          <div class="flex items-center justify-end gap-1.5">
            <button onclick="openUpdateOrderStatusModal('${o.id}')" class="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition" title="Ubah Status Penyerahan">
              Ubah Status
            </button>
            <button onclick="window.openEduCommerceInvoiceModal('${o.id}')" class="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-emerald-50 hover:bg-emerald-100 text-emerald-700 transition" title="Cetak Nota">
              Nota
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join('');

  if (window.lucide) window.lucide.createIcons();
}
window.renderOwnerEduOrders = renderOwnerEduOrders;

function openUpdateOrderStatusModal(orderId) {
  const o = window.VokasiStorage.getOrderById(orderId);
  if (!o) return;

  const modal = document.getElementById('modal-update-order-status');
  if (!modal) return;

  document.getElementById('update-order-id').value = o.id;
  document.getElementById('update-order-meta-info').textContent = `${o.orderNumber} — Pembeli: ${o.buyerName}`;
  document.getElementById('update-order-select-status').value = o.orderStatus;
  document.getElementById('update-order-notes').value = o.notes || '';

  modal.classList.add('active');
  if (window.lucide) window.lucide.createIcons();
}
window.openUpdateOrderStatusModal = openUpdateOrderStatusModal;

function closeUpdateOrderStatusModal() {
  const modal = document.getElementById('modal-update-order-status');
  if (modal) modal.classList.remove('active');
}
window.closeUpdateOrderStatusModal = closeUpdateOrderStatusModal;

function handleSaveOrderStatus(e) {
  e.preventDefault();
  const id = document.getElementById('update-order-id').value;
  const status = document.getElementById('update-order-select-status').value;
  const notes = document.getElementById('update-order-notes').value.trim();

  window.VokasiStorage.updateOrderStatus(id, status, notes);
  closeUpdateOrderStatusModal();
  renderOwnerEduOrders();

  if (window.showModalAlert) {
    window.showModalAlert({
      title: 'Status Pesanan Diperbarui',
      message: `Status pesanan berhasil diubah menjadi "${status}". Catatan logistik tersimpan.`,
      type: 'success'
    });
  }
}
window.handleSaveOrderStatus = handleSaveOrderStatus;

// ================= TEACHER DASHBOARD FOR ENTREPRENEURSHIP (PROPOSAL BAB 3 & 4) =================
function renderOwnerEduTeacherDashboard() {
  const tbody = document.getElementById('owner-edu-teacher-tbody');
  if (!tbody || !window.VokasiStorage) return;

  const schoolId = currentOwnerSchool ? currentOwnerSchool.id : 'smkn1-semarang';
  const evals = window.VokasiStorage.getEvaluationsBySchool ? window.VokasiStorage.getEvaluationsBySchool(schoolId) : [];

  if (evals.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="9" class="text-center py-10 text-slate-500 text-xs">
          Belum ada rekapitulasi penilaian praktik kewirausahaan siswa.
        </td>
      </tr>
    `;
    return;
  }

  const formatRp = (num) => 'Rp ' + Number(num).toLocaleString('id-ID');

  tbody.innerHTML = evals.map(ev => `
    <tr>
      <td>
        <div class="font-bold text-slate-900 text-xs">${ev.studentName}</div>
        <div class="text-[11px] text-slate-500">${ev.class}</div>
      </td>
      <td>
        <span class="institutional-badge text-[10px]">${ev.storeCategory}</span>
      </td>
      <td class="text-xs text-slate-700 max-w-xs truncate" title="${ev.productName}">
        ${ev.productName}
      </td>
      <td>
        <span class="text-xs font-mono font-semibold text-slate-800">${ev.storeVisits || 0} hits</span>
      </td>
      <td>
        <span class="text-xs font-mono font-bold text-emerald-700">${ev.itemsSold || 0} terjual</span>
      </td>
      <td>
        <span class="font-bold text-slate-900 text-xs font-mono">${formatRp(ev.totalRevenue || 0)}</span>
      </td>
      <td>
        <div class="flex items-center gap-1.5">
          <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-purple-800 border border-purple-200">
            ${ev.teacherGrade || 'Belum Dinilai'}
          </span>
          <span class="font-mono text-xs font-bold text-slate-700">(${ev.score || '-'})</span>
        </div>
      </td>
      <td class="text-xs text-slate-600 max-w-xs truncate" title="${ev.teacherNotes}">
        ${ev.teacherNotes || '-'}
      </td>
      <td class="text-right">
        <button onclick="openScoreEntrepreneurshipModal('${ev.id}')" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-purple-50 text-purple-700 hover:bg-purple-100 transition">
          Beri / Edit Nilai
        </button>
      </td>
    </tr>
  `).join('');

  if (window.lucide) window.lucide.createIcons();
}
window.renderOwnerEduTeacherDashboard = renderOwnerEduTeacherDashboard;

function openScoreEntrepreneurshipModal(evalId) {
  const ev = (window.VokasiStorage.getEntrepreneurshipEvaluations() || []).find(item => item.id === evalId);
  if (!ev) return;

  const modal = document.getElementById('modal-score-entrepreneurship');
  if (!modal) return;

  document.getElementById('score-eval-id').value = ev.id;
  document.getElementById('score-modal-student-name').textContent = `${ev.studentName} (${ev.class}) • ${ev.storeCategory}`;
  document.getElementById('score-summary-product').textContent = `Produk: ${ev.productName}`;
  document.getElementById('score-summary-metrics').textContent = `Kunjungan Toko: ${ev.storeVisits} • Terjual: ${ev.itemsSold} pcs • Omzet Penjualan: Rp ${Number(ev.totalRevenue).toLocaleString('id-ID')}`;

  document.getElementById('score-select-grade').value = ev.teacherGrade || 'A (Sangat Kompeten)';
  document.getElementById('score-input-number').value = ev.score || 95;
  document.getElementById('score-teacher-notes').value = ev.teacherNotes || '';

  // Store hidden fields
  document.getElementById('score-student-name').value = ev.studentName;
  document.getElementById('score-student-class').value = ev.class;
  document.getElementById('score-product-name').value = ev.productName;
  document.getElementById('score-store-category').value = ev.storeCategory;
  document.getElementById('score-revenue').value = ev.totalRevenue;
  document.getElementById('score-sold').value = ev.itemsSold;
  document.getElementById('score-visits').value = ev.storeVisits;
  document.getElementById('score-conversion').value = ev.conversionRate || '5%';

  modal.classList.add('active');
  if (window.lucide) window.lucide.createIcons();
}
window.openScoreEntrepreneurshipModal = openScoreEntrepreneurshipModal;

function closeScoreEntrepreneurshipModal() {
  const modal = document.getElementById('modal-score-entrepreneurship');
  if (modal) modal.classList.remove('active');
}
window.closeScoreEntrepreneurshipModal = closeScoreEntrepreneurshipModal;

function handleSaveTeacherScore(e) {
  e.preventDefault();
  const id = document.getElementById('score-eval-id').value;
  const teacherGrade = document.getElementById('score-select-grade').value;
  const score = parseInt(document.getElementById('score-input-number').value, 10);
  const teacherNotes = document.getElementById('score-teacher-notes').value.trim();

  const studentName = document.getElementById('score-student-name').value;
  const studentClass = document.getElementById('score-student-class').value;
  const productName = document.getElementById('score-product-name').value;
  const storeCategory = document.getElementById('score-store-category').value;
  const totalRevenue = parseInt(document.getElementById('score-revenue').value, 10);
  const itemsSold = parseInt(document.getElementById('score-sold').value, 10);
  const storeVisits = parseInt(document.getElementById('score-visits').value, 10);
  const conversionRate = document.getElementById('score-conversion').value;

  const schoolId = currentOwnerSchool ? currentOwnerSchool.id : 'smkn1-semarang';

  const evalData = {
    id,
    schoolId,
    studentName,
    class: studentClass,
    storeCategory,
    productName,
    totalRevenue,
    itemsSold,
    storeVisits,
    conversionRate,
    teacherGrade,
    score,
    teacherNotes,
    evaluator: 'Guru Mata Pelajaran Kewirausahaan & TEFA'
  };

  window.VokasiStorage.saveEntrepreneurshipEvaluation(evalData);
  closeScoreEntrepreneurshipModal();
  renderOwnerEduTeacherDashboard();

  if (window.showModalAlert) {
    window.showModalAlert({
      title: 'Nilai Praktik Siswa Berhasil Disimpan!',
      message: `Penilaian objektif berbasis data penjualan untuk ${studentName} telah berhasil dicatat ke dalam rekapitulasi nilai PjBL.`,
      type: 'success',
      details: `
        <div class="space-y-1 text-xs">
          <div><strong>Siswa:</strong> ${studentName} (${studentClass})</div>
          <div><strong>Predikat:</strong> ${teacherGrade} • <strong>Skor:</strong> ${score}/100</div>
          <div><strong>Catatan Evaluasi:</strong> ${teacherNotes}</div>
        </div>
      `
    });
  }
}
window.handleSaveTeacherScore = handleSaveTeacherScore;

// ================= BURSA KERJA KHUSUS (BKK) & PENYALURAN ALUMNI CONTROLLER =================
function updateOwnerBkkBadge() {
  if (!window.VokasiStorage || !window.VokasiStorage.getJobApplicationsBySchool) return;
  const schoolId = currentOwnerSchool ? currentOwnerSchool.id : 'smkn1-semarang';
  const apps = window.VokasiStorage.getJobApplicationsBySchool(schoolId);
  const badge = document.getElementById('owner-badge-bkk-count');
  if (badge) {
    badge.textContent = apps.length;
    badge.style.display = apps.length > 0 ? 'inline-block' : 'none';
  }
}

function renderOwnerBkkPanel() {
  if (!window.VokasiStorage || !window.VokasiStorage.getJobApplicationsBySchool) return;
  const schoolId = currentOwnerSchool ? currentOwnerSchool.id : 'smkn1-semarang';
  const apps = window.VokasiStorage.getJobApplicationsBySchool(schoolId);
  const jobs = window.VokasiStorage.getJobs ? window.VokasiStorage.getJobs().filter(j => j.status === 'active') : [];
  const companies = window.VokasiStorage.getPartnerCompanies ? window.VokasiStorage.getPartnerCompanies() : [];

  const elApps = document.getElementById('owner-bkk-kpi-apps');
  const elHired = document.getElementById('owner-bkk-kpi-hired');
  const elJobs = document.getElementById('owner-bkk-kpi-jobs');
  const elComp = document.getElementById('owner-bkk-kpi-companies');

  if (elApps) elApps.textContent = apps.length;
  if (elHired) elHired.textContent = apps.filter(a => a.status === 'Diterima Kerja' || a.status === 'Panggilan Tes / Wawancara').length;
  if (elJobs) elJobs.textContent = jobs.length;
  if (elComp) elComp.textContent = companies.length;

  updateOwnerBkkBadge();
  renderOwnerBkkApplications();
  renderOwnerBkkJobs();
}
window.renderOwnerBkkPanel = renderOwnerBkkPanel;

function switchOwnerBkkSubtab(subtab) {
  const panelApps = document.getElementById('owner-bkk-subtab-apps');
  const panelJobs = document.getElementById('owner-bkk-subtab-jobs');
  const btnApps = document.getElementById('owner-bkk-subtab-btn-apps');
  const btnJobs = document.getElementById('owner-bkk-subtab-btn-jobs');

  if (subtab === 'jobs') {
    panelApps?.classList.add('hidden');
    panelJobs?.classList.remove('hidden');
    if (btnJobs) btnJobs.className = 'px-4 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white transition';
    if (btnApps) btnApps.className = 'px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 text-slate-600 hover:bg-slate-200 transition';
    renderOwnerBkkJobs();
  } else {
    panelJobs?.classList.add('hidden');
    panelApps?.classList.remove('hidden');
    if (btnApps) btnApps.className = 'px-4 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white transition';
    if (btnJobs) btnJobs.className = 'px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 text-slate-600 hover:bg-slate-200 transition';
    renderOwnerBkkApplications();
  }
  if (window.lucide) window.lucide.createIcons();
}
window.switchOwnerBkkSubtab = switchOwnerBkkSubtab;

function renderOwnerBkkApplications() {
  const tbody = document.getElementById('owner-bkk-apps-tbody');
  if (!tbody || !window.VokasiStorage.getJobApplicationsBySchool) return;

  const schoolId = currentOwnerSchool ? currentOwnerSchool.id : 'smkn1-semarang';
  const apps = window.VokasiStorage.getJobApplicationsBySchool(schoolId);

  if (apps.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" class="text-center py-10 text-slate-500 text-xs">
          Belum ada siswa/alumni dari sekolah Anda yang mengirimkan lamaran melalui Bursa Kerja Khusus (BKK).
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = apps.map(app => {
    let badgeClass = 'bg-amber-100 text-amber-800 border-amber-200';
    if (app.status === 'Diterima Kerja') badgeClass = 'bg-emerald-100 text-emerald-800 border-emerald-200';
    else if (app.status === 'Panggilan Tes / Wawancara') badgeClass = 'bg-blue-100 text-blue-800 border-blue-200';
    else if (app.status === 'Direkomendasikan BKK Sekolah') badgeClass = 'bg-indigo-100 text-indigo-800 border-indigo-200';
    else if (app.status === 'Belum Sesuai') badgeClass = 'bg-rose-100 text-rose-800 border-rose-200';

    return `
      <tr>
        <td>
          <div class="font-mono text-xs font-bold text-blue-700">${app.ticketCode}</div>
          <div class="text-[11px] text-slate-500">${app.appliedDate}</div>
        </td>
        <td>
          <div class="font-bold text-slate-900 text-xs">${app.studentName}</div>
          <div class="text-[11px] text-slate-500 font-mono">NISN: ${app.nisn} • ${app.phone}</div>
        </td>
        <td>
          <div class="text-xs font-semibold text-slate-800">${app.major}</div>
          <div class="text-[11px] text-slate-500">${app.graduationYear}</div>
        </td>
        <td>
          <div class="text-xs font-bold text-slate-900">${app.jobTitle}</div>
          <div class="text-[11px] text-slate-500">${app.companyName}</div>
        </td>
        <td class="text-xs text-slate-600 max-w-[180px] truncate" title="${app.portfolioLink || '-'}">
          ${app.portfolioLink || '-'}
        </td>
        <td>
          <span class="px-2.5 py-1 rounded-full text-[10px] font-bold border ${badgeClass}">${app.status}</span>
        </td>
        <td class="text-right">
          <button onclick="openBkkAppStatusModal('${app.id}')" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-blue-50 hover:bg-blue-100 text-blue-700 transition">
            Rekomendasi / Status
          </button>
        </td>
      </tr>
    `;
  }).join('');

  if (window.lucide) window.lucide.createIcons();
}

function renderOwnerBkkJobs() {
  const tbody = document.getElementById('owner-bkk-jobs-tbody');
  if (!tbody || !window.VokasiStorage.getJobs) return;

  const jobs = window.VokasiStorage.getJobs().filter(j => j.status === 'active');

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
      <td class="text-xs text-slate-600">${j.deadline}</td>
      <td class="text-right">
        <button onclick="window.openJobDetailModal('${j.id}')" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition">
          Detail Lowongan
        </button>
      </td>
    </tr>
  `).join('');
}

function openBkkAppStatusModal(appId) {
  const app = (window.VokasiStorage.getJobApplications() || []).find(a => a.id === appId);
  if (!app) return;

  const modal = document.getElementById('modal-bkk-application-status');
  if (!modal) return;

  document.getElementById('bkk-app-id').value = app.id;
  document.getElementById('bkk-modal-meta').textContent = `Kode Tiket: ${app.ticketCode} • Dikirim: ${app.appliedDate}`;
  document.getElementById('bkk-app-student-summary').textContent = `${app.studentName} (${app.major} — ${app.graduationYear})`;
  document.getElementById('bkk-app-job-summary').textContent = `Melamar: ${app.jobTitle} di ${app.companyName}`;
  document.getElementById('bkk-app-select-status').value = app.status;
  document.getElementById('bkk-app-note').value = app.schoolVerifiedNote || '';

  modal.classList.add('active');
  if (window.lucide) window.lucide.createIcons();
}
window.openBkkAppStatusModal = openBkkAppStatusModal;

function closeBkkAppStatusModal() {
  const modal = document.getElementById('modal-bkk-application-status');
  if (modal) modal.classList.remove('active');
}
window.closeBkkAppStatusModal = closeBkkAppStatusModal;

function handleSaveBkkAppStatus(e) {
  e.preventDefault();
  const id = document.getElementById('bkk-app-id').value;
  const status = document.getElementById('bkk-app-select-status').value;
  const note = document.getElementById('bkk-app-note').value.trim();

  const updated = window.VokasiStorage.updateJobApplicationStatus(id, status, note);
  closeBkkAppStatusModal();
  renderOwnerBkkPanel();

  if (window.showModalAlert && updated) {
    window.showModalAlert({
      title: 'Status Seleksi BKK Diperbarui!',
      message: `Status lamaran untuk ${updated.studentName} berhasil diperbarui menjadi "${status}".`,
      type: 'success',
      details: `
        <div class="space-y-1 text-xs">
          <div><strong>Tiket:</strong> ${updated.ticketCode}</div>
          <div><strong>Posisi:</strong> ${updated.jobTitle}</div>
          <div><strong>Catatan BKK:</strong> ${note}</div>
        </div>
      `
    });
  }
}
window.handleSaveBkkAppStatus = handleSaveBkkAppStatus;

function openOwnerAddJobModal() {
  const modal = document.getElementById('modal-owner-add-job');
  if (!modal) return;
  document.getElementById('form-owner-add-job').reset();
  modal.classList.add('active');
  if (window.lucide) window.lucide.createIcons();
}
window.openOwnerAddJobModal = openOwnerAddJobModal;

function closeOwnerAddJobModal() {
  const modal = document.getElementById('modal-owner-add-job');
  if (modal) modal.classList.remove('active');
}
window.closeOwnerAddJobModal = closeOwnerAddJobModal;

function handleSaveOwnerJob(e) {
  e.preventDefault();
  const title = document.getElementById('owner-job-title').value.trim();
  const companyName = document.getElementById('owner-job-company').value.trim();
  const location = document.getElementById('owner-job-location').value.trim();
  const province = document.getElementById('owner-job-province').value;
  const salaryRange = document.getElementById('owner-job-salary').value.trim();
  const quota = parseInt(document.getElementById('owner-job-quota').value, 10) || 10;
  const deadline = document.getElementById('owner-job-deadline').value.trim();
  const majorsStr = document.getElementById('owner-job-majors').value.trim();
  const description = document.getElementById('owner-job-desc').value.trim();

  const newJob = {
    title,
    companyId: 'comp-mitra-' + Date.now(),
    companyName,
    companyLogo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200&auto=format&fit=crop&q=80',
    industrySector: 'Mitra DUDI Sekolah',
    location,
    province,
    jobType: 'Full-Time (Mitra BKK SMK)',
    salaryRange,
    quota,
    minGraduationYear: 'Lulusan 2024 - 2026 / Kelas XII',
    targetMajors: majorsStr.split(',').map(m => m.trim()).filter(Boolean),
    exclusiveForPartnerSMK: true,
    partnerSchoolsScope: `Direkomendasikan BKK ${currentOwnerSchool ? currentOwnerSchool.name : 'SMK Mitra'}`,
    requirements: [
      'Lulusan atau siswa Kelas XII dari SMK Mitra yang bekerja sama dengan Vokasi Indonesia.',
      'Melampirkan sertifikat kompetensi / pengalaman PKL yang relevan.'
    ],
    benefits: [
      'Penyaluran kerja resmi bersama BKK Sekolah Mitra',
      '100% Gratis tanpa biaya penempatan atau pungutan calo'
    ],
    description,
    deadline,
    status: 'active',
    bkkFreeOfCharge: true
  };

  window.VokasiStorage.saveJob(newJob);
  closeOwnerAddJobModal();
  renderOwnerBkkPanel();
  switchOwnerBkkSubtab('jobs');

  if (window.showModalAlert) {
    window.showModalAlert({
      title: 'Lowongan Kerja Mitra Diterbitkan!',
      message: `Lowongan "${title}" dari ${companyName} kini tayang di Portal Bursa Kerja Alumni khusus SMK Mitra.`,
      type: 'success',
      details: `
        <div class="space-y-1 text-xs">
          <div><strong>Perusahaan:</strong> ${companyName}</div>
          <div><strong>Kuota:</strong> ${quota} Lulusan SMK Mitra</div>
          <div><strong>Wilayah:</strong> ${location}, ${province}</div>
        </div>
      `
    });
  }
}
window.handleSaveOwnerJob = handleSaveOwnerJob;
