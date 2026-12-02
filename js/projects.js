/**
 * VOKASI INDONESIA - STUDENT PROJECTS SHOWCASE CONTROLLER
 * Menangani penjelajahan portofolio karya, filter kategori pill, filter sekolah/tahun,
 * pencarian real-time, dan Quick-View Modal dengan gallery viewer.
 */

let allProjects = [];
let filteredProjects = [];
let activeCategory = 'all';
let currentProjectsMode = 'showcase';
let currentEduCommerceStore = 'all';

document.addEventListener('DOMContentLoaded', () => {
  if (!window.VokasiStorage) return;

  allProjects = window.VokasiStorage.getProjects();
  filteredProjects = [...allProjects];

  populateSchoolFilter();
  setupFilterFromUrl();
  setupEventListeners();
  applyFiltersAndRender();
  renderEduCommerceProducts();
});

// Check URL query parameters (e.g. ?category=Teknologi+%26+Rekayasa or ?mode=educommerce)
function setupFilterFromUrl() {
  const urlParams = new URLSearchParams(window.location.search);
  const catParam = urlParams.get('category');
  if (catParam) {
    activeCategory = catParam;
  }
  const modeParam = urlParams.get('mode');
  if (modeParam === 'educommerce') {
    switchProjectsMode('educommerce');
  }
}

// Populate school dropdown dynamically
function populateSchoolFilter() {
  const schoolSelect = document.getElementById('filter-school');
  if (!schoolSelect || !window.VokasiStorage) return;

  const schools = window.VokasiStorage.getSchools();
  schools.forEach(school => {
    const opt = document.createElement('option');
    opt.value = school.id;
    opt.textContent = school.name;
    schoolSelect.appendChild(opt);
  });
}

// Setup input and button listeners
function setupEventListeners() {
  const searchInput = document.getElementById('search-projects-input');
  const schoolSelect = document.getElementById('filter-school');
  const yearSelect = document.getElementById('filter-year');
  const resetBtn = document.getElementById('reset-projects-filter');

  // Category pills
  const catButtons = document.querySelectorAll('.category-filter-pill');
  catButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      catButtons.forEach(b => {
        b.classList.remove('bg-navy-900', 'text-white', 'border-navy-900');
        b.classList.add('bg-white', 'text-slate-700', 'border-slate-200');
      });
      btn.classList.add('bg-navy-900', 'text-white', 'border-navy-900');
      btn.classList.remove('bg-white', 'text-slate-700', 'border-slate-200');

      activeCategory = btn.getAttribute('data-category');
      applyFiltersAndRender();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', applyFiltersAndRender);
  }

  if (schoolSelect) {
    schoolSelect.addEventListener('change', applyFiltersAndRender);
  }

  if (yearSelect) {
    yearSelect.addEventListener('change', applyFiltersAndRender);
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      if (schoolSelect) schoolSelect.value = 'all';
      if (yearSelect) yearSelect.value = 'all';
      activeCategory = 'all';

      // Reset category pills
      catButtons.forEach(b => {
        if (b.getAttribute('data-category') === 'all') {
          b.classList.add('bg-navy-900', 'text-white', 'border-navy-900');
          b.classList.remove('bg-white', 'text-slate-700', 'border-slate-200');
        } else {
          b.classList.remove('bg-navy-900', 'text-white', 'border-navy-900');
          b.classList.add('bg-white', 'text-slate-700', 'border-slate-200');
        }
      });

      applyFiltersAndRender();
    });
  }
}

// Filter and re-render project list
function applyFiltersAndRender() {
  const searchTerm = (document.getElementById('search-projects-input')?.value || '').toLowerCase().trim();
  const selectedSchool = document.getElementById('filter-school')?.value || 'all';
  const selectedYear = document.getElementById('filter-year')?.value || 'all';

  filteredProjects = allProjects.filter(project => {
    // Only published projects in public showcase
    if (project.status && project.status !== 'published') return false;

    // Search match
    const matchSearch = !searchTerm ||
      project.title.toLowerCase().includes(searchTerm) ||
      project.schoolName.toLowerCase().includes(searchTerm) ||
      project.team.toLowerCase().includes(searchTerm) ||
      project.shortDesc.toLowerCase().includes(searchTerm) ||
      (project.techStack && project.techStack.some(t => t.toLowerCase().includes(searchTerm)));

    // Category match
    const matchCat = activeCategory === 'all' || 
      project.category.toLowerCase().includes(activeCategory.toLowerCase());

    // School match
    const matchSchool = selectedSchool === 'all' || project.schoolId === selectedSchool;

    // Year match
    const matchYear = selectedYear === 'all' || project.year.toString() === selectedYear;

    return matchSearch && matchCat && matchSchool && matchYear;
  });

  // Update counter
  const counterEl = document.getElementById('projects-results-count');
  if (counterEl) {
    counterEl.textContent = `Menampilkan ${filteredProjects.length} dari ${allProjects.filter(p => p.status === 'published').length} Karya Terpublikasi`;
  }

  renderProjects();
}

// Render cards into grid
function renderProjects() {
  const container = document.getElementById('projects-grid-container');
  if (!container) return;

  if (filteredProjects.length === 0) {
    container.innerHTML = `
      <div class="col-span-full py-16 text-center bg-white rounded-2xl border border-slate-200 p-8">
        <div class="w-16 h-16 rounded-full bg-slate-100 text-slate-400 mx-auto flex items-center justify-center mb-4">
          <i data-lucide="lightbulb-off" class="w-8 h-8"></i>
        </div>
        <h3 class="text-base font-bold text-slate-800 mb-1">Belum Ada Karya yang Sesuai Filter</h3>
        <p class="text-xs text-slate-500 max-w-sm mx-auto mb-4">
          Silakan coba ubah kata kunci atau tekan tombol reset untuk menampilkan seluruh karya siswa.
        </p>
        <button onclick="document.getElementById('reset-projects-filter').click();" class="btn-secondary text-xs">
          Reset Filter Karya
        </button>
      </div>
    `;
    if (window.lucide) window.lucide.createIcons();
    return;
  }

  container.innerHTML = filteredProjects.map(proj => `
    <div class="editorial-card group flex flex-col justify-between h-full bg-white">
      <div>
        <!-- Project Cover with Badges -->
        <div class="relative h-56 overflow-hidden bg-slate-900">
          <img src="${proj.coverImage}" alt="${proj.title}" class="img-editorial">
          <div class="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/20"></div>

          <div class="absolute top-3 left-3 flex items-center gap-1.5">
            <span class="bg-navy-900/90 text-white text-[11px] font-medium px-2.5 py-1 rounded-full backdrop-blur-sm border border-white/20">
              ${proj.category}
            </span>
          </div>

          <div class="absolute top-3 right-3">
            <span class="bg-amber-500/90 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">
              Tahun ${proj.year}
            </span>
          </div>

          <div class="absolute bottom-3 left-3 right-3 text-white">
            <span class="text-[11px] text-amber-300 font-medium block mb-0.5">${proj.schoolName}</span>
            <h3 class="text-base font-bold text-white line-clamp-1 leading-snug">${proj.title}</h3>
          </div>
        </div>

        <!-- Body -->
        <div class="p-5">
          <p class="text-xs text-slate-600 line-clamp-2 mb-3 leading-relaxed">
            ${proj.shortDesc}
          </p>

          <div class="mb-4">
            <span class="text-[10px] text-slate-400 uppercase tracking-wider font-semibold block mb-1.5">Teknologi & Alat:</span>
            <div class="flex flex-wrap gap-1.5">
              ${(proj.techStack || []).slice(0, 3).map(tech => `
                <span class="text-[11px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-mono">${tech}</span>
              `).join('')}
              ${(proj.techStack || []).length > 3 ? `<span class="text-[11px] text-slate-400 self-center">+${proj.techStack.length - 3}</span>` : ''}
            </div>
          </div>

          <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-600 mb-2">
            <span class="font-bold text-slate-800 block text-[11px] mb-0.5">Kesiapan Teknologi:</span>
            <span class="text-blue-700 font-semibold text-[11px]">${proj.trlLevel || 'TRL 6 - Prototipe Teruji'}</span>
          </div>
        </div>
      </div>

      <!-- Footer Buttons -->
      <div class="p-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs bg-slate-50/50">
        <button onclick="openQuickViewModal('${proj.id}')" class="text-slate-600 hover:text-slate-900 font-semibold flex items-center gap-1.5 py-1 px-2 rounded hover:bg-slate-200/60 transition">
          <i data-lucide="eye" class="w-3.5 h-3.5"></i>
          <span>Pratinjau Cepat</span>
        </button>

        <a href="project-detail.html?id=${proj.id}" class="btn-primary text-xs py-1.5 px-3">
          <span>Studi Kasus</span>
          <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
        </a>
      </div>
    </div>
  `).join('');

  if (window.lucide) window.lucide.createIcons();
}

// Quick View Modal
function openQuickViewModal(projectId) {
  const project = window.VokasiStorage.getProjectById(projectId);
  if (!project) return;

  let modal = document.getElementById('project-quickview-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'project-quickview-modal';
    modal.className = 'modal-backdrop';
    document.body.appendChild(modal);
  }

  modal.innerHTML = `
    <div class="modal-container" style="max-width: 820px;">
      <div class="modal-header">
        <div class="flex items-center gap-2">
          <span class="institutional-badge text-[10px]">${project.category}</span>
          <span class="text-xs text-slate-500">Tahun ${project.year}</span>
        </div>
        <button id="close-quickview-btn" class="p-1 text-slate-400 hover:text-slate-800 rounded-lg">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>

      <div class="modal-body space-y-6">
        <div>
          <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900 leading-tight mb-2">${project.title}</h2>
          <p class="text-xs text-blue-600 font-semibold flex items-center gap-1">
            <i data-lucide="school" class="w-3.5 h-3.5"></i>
            ${project.schoolName} — Tim: ${project.team}
          </p>
        </div>

        <!-- Cover / Image Preview -->
        <div class="rounded-2xl overflow-hidden relative border border-slate-200 bg-slate-900 max-h-80">
          <img src="${project.coverImage}" alt="${project.title}" class="w-full h-full object-cover">
          <button onclick="window.openLightbox('${project.coverImage}', '${project.title.replace(/'/g, "\\'")}')" class="absolute bottom-3 right-3 bg-black/70 hover:bg-black/90 text-white text-xs px-2.5 py-1 rounded-lg backdrop-blur-sm flex items-center gap-1 transition">
            <i data-lucide="maximize-2" class="w-3.5 h-3.5"></i> Perbesar Gambar
          </button>
        </div>

        <!-- Problem & Solution Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="p-4 rounded-xl bg-rose-50 border border-rose-100">
            <h4 class="text-xs font-bold text-rose-800 uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <i data-lucide="alert-circle" class="w-3.5 h-3.5"></i> Permasalahan yang Dihadapi
            </h4>
            <p class="text-xs text-rose-900/80 leading-relaxed">${project.problem || project.shortDesc}</p>
          </div>

          <div class="p-4 rounded-xl bg-emerald-50 border border-emerald-100">
            <h4 class="text-xs font-bold text-emerald-800 uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <i data-lucide="check-circle-2" class="w-3.5 h-3.5"></i> Ide Solusi Inovatif
            </h4>
            <p class="text-xs text-emerald-900/80 leading-relaxed">${project.solution || project.shortDesc}</p>
          </div>
        </div>

        <!-- Tech Stack -->
        <div>
          <h4 class="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Teknologi & Perangkat Keras:</h4>
          <div class="flex flex-wrap gap-1.5">
            ${(project.techStack || []).map(t => `
              <span class="text-xs bg-slate-100 text-slate-800 px-2.5 py-1 rounded-md font-mono border border-slate-200">${t}</span>
            `).join('')}
          </div>
        </div>

        <!-- Results & Impact -->
        <div class="p-4 rounded-xl bg-blue-50 border border-blue-100 text-xs text-slate-700 space-y-2">
          <div>
            <strong class="text-blue-900 block font-bold mb-0.5">Hasil Pengujian & Spesifikasi:</strong>
            <p>${project.results || 'Telah teruji berfungsi dengan baik sesuai standar kelulusan kompetensi kejuruan.'}</p>
          </div>
          <div class="pt-2 border-t border-blue-200/60">
            <strong class="text-blue-900 block font-bold mb-0.5">Dampak bagi Masyarakat & Industri:</strong>
            <p>${project.impact || 'Membuka peluang efisiensi biaya dan kemitraan hilirisasi komersial.'}</p>
          </div>
        </div>
      </div>

      <div class="modal-footer">
        <a href="school-detail.html?id=${project.schoolId}" class="btn-secondary text-xs py-2 px-3.5">
          <i data-lucide="school" class="w-3.5 h-3.5"></i>
          Profil Sekolah Pembuat
        </a>
        <a href="project-detail.html?id=${project.id}" class="btn-primary text-xs py-2 px-4">
          <span>Buka Halaman Studi Lengkap</span>
          <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
        </a>
      </div>
    </div>
  `;

  modal.classList.add('active');
  if (window.lucide) window.lucide.createIcons();

  const closeBtn = modal.querySelector('#close-quickview-btn');
  const closeModal = () => modal.classList.remove('active');

  closeBtn.onclick = closeModal;
  modal.onclick = (e) => {
    if (e.target === modal) closeModal();
  };
}
window.openQuickViewModal = openQuickViewModal;

// ================= EDUCOMMERCE CONTROLLER EXTENSION =================
function switchProjectsMode(mode) {
  currentProjectsMode = mode;
  const viewShowcase = document.getElementById('view-showcase');
  const viewEdu = document.getElementById('view-educommerce');
  const btnShowcase = document.getElementById('mode-btn-showcase');
  const btnEdu = document.getElementById('mode-btn-educommerce');

  if (mode === 'educommerce') {
    if (viewShowcase) viewShowcase.classList.add('hidden');
    if (viewEdu) viewEdu.classList.remove('hidden');

    if (btnShowcase) {
      btnShowcase.className = 'flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:text-slate-900 transition';
    }
    if (btnEdu) {
      btnEdu.className = 'flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-white text-slate-900 shadow-sm transition';
    }

    renderEduCommerceProducts();
  } else {
    if (viewShowcase) viewShowcase.classList.remove('hidden');
    if (viewEdu) viewEdu.classList.add('hidden');

    if (btnShowcase) {
      btnShowcase.className = 'flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-white text-slate-900 shadow-sm transition';
    }
    if (btnEdu) {
      btnEdu.className = 'flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:text-slate-900 transition';
    }
  }

  if (window.lucide) window.lucide.createIcons();
}
window.switchProjectsMode = switchProjectsMode;

function filterEduCommerceStore(store) {
  currentEduCommerceStore = store;
  document.querySelectorAll('.educommerce-store-pill').forEach(btn => {
    if (btn.getAttribute('data-store') === store) {
      btn.className = 'educommerce-store-pill px-3.5 py-1.5 rounded-lg text-xs font-bold bg-slate-900 text-white';
    } else {
      btn.className = 'educommerce-store-pill px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 text-slate-600 hover:bg-slate-200';
    }
  });

  renderEduCommerceProducts(store);
}
window.filterEduCommerceStore = filterEduCommerceStore;

function renderEduCommerceProducts(store = currentEduCommerceStore) {
  const container = document.getElementById('educommerce-grid-container');
  if (!container || !window.VokasiStorage) return;

  const allProducts = window.VokasiStorage.getProducts ? window.VokasiStorage.getProducts() : [];
  let filtered = allProducts;
  if (store !== 'all') {
    filtered = allProducts.filter(p => p.storeCategory === store);
  }

  const countEl = document.getElementById('educommerce-products-count');
  if (countEl) {
    countEl.textContent = `Menampilkan ${filtered.length} Produk Siap Beli`;
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="col-span-full py-12 text-center bg-white rounded-2xl border border-slate-200 p-8">
        <div class="w-14 h-14 rounded-full bg-slate-100 text-slate-400 mx-auto flex items-center justify-center mb-3">
          <i data-lucide="package" class="w-6 h-6"></i>
        </div>
        <h3 class="text-base font-bold text-slate-800 mb-1">Belum Ada Produk pada Kategori Ini</h3>
        <p class="text-xs text-slate-500">Pilih kategori toko jurusan lain untuk menjelajahi karya siswa.</p>
      </div>
    `;
    if (window.lucide) window.lucide.createIcons();
    return;
  }

  const formatRp = (num) => 'Rp ' + Number(num).toLocaleString('id-ID');

  container.innerHTML = filtered.map(p => `
    <div class="editorial-card group flex flex-col justify-between h-full bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition">
      <div>
        <!-- Product Photo with Store Badge -->
        <div class="relative h-52 overflow-hidden bg-slate-900">
          <img src="${p.image}" alt="${p.name}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500">
          <div class="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/20"></div>

          <div class="absolute top-3 left-3 flex items-center gap-1.5">
            <span class="bg-navy-900/90 text-white text-[11px] font-bold px-2.5 py-1 rounded-full backdrop-blur-sm border border-white/20">
              ${p.storeCategory}
            </span>
          </div>

          <div class="absolute top-3 right-3">
            <span class="bg-emerald-600/95 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">
              Stok: ${p.stock}
            </span>
          </div>

          <div class="absolute bottom-3 left-3 right-3 text-white">
            <span class="text-[11px] text-amber-300 font-medium block mb-0.5">${p.schoolName}</span>
            <h3 class="text-base font-bold text-white line-clamp-1 leading-snug">${p.name}</h3>
          </div>
        </div>

        <!-- Card Body -->
        <div class="p-5 space-y-3">
          <div class="flex items-center justify-between text-xs">
            <div class="flex items-center gap-1 text-amber-500 font-bold">
              <span>★ ${p.rating || '4.9'}</span>
              <span class="text-slate-400 font-normal">(${p.soldCount || 0} terjual)</span>
            </div>
            <span class="text-[11px] text-slate-500 font-medium">Satuan: ${p.unit || 'Pcs'}</span>
          </div>

          <p class="text-xs text-slate-600 line-clamp-2 leading-relaxed">
            ${p.description}
          </p>

          <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs">
            <span class="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Karya Wirausaha Siswa:</span>
            <span class="font-bold text-slate-800 text-xs">${p.studentName}</span>
            <span class="text-[11px] text-slate-500 block">${p.studentClass || 'Siswa Berprestasi'}</span>
          </div>

          <div class="pt-2 flex items-center justify-between">
            <div>
              <span class="text-[10px] text-slate-400 block uppercase font-bold">Harga Produk:</span>
              <span class="text-lg font-black text-slate-900 font-heading">${formatRp(p.price)}</span>
            </div>
            <span class="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-semibold flex items-center gap-1">
              <i data-lucide="truck" class="w-3 h-3"></i> Pick-up / Kurir
            </span>
          </div>
        </div>
      </div>

      <!-- Action Footer -->
      <div class="p-4 pt-3 border-t border-slate-100 flex items-center gap-2 bg-slate-50/50">
        <button onclick="openEduCommerceDetailModal('${p.id}')" class="flex-1 btn-secondary text-xs py-2 px-3 justify-center">
          <i data-lucide="info" class="w-3.5 h-3.5"></i>
          <span>Detail</span>
        </button>
        <button onclick="window.openEduCommerceCheckoutModal('${p.id}')" class="flex-1 btn-primary text-xs py-2 px-3 justify-center bg-emerald-600 hover:bg-emerald-700 text-white">
          <i data-lucide="shopping-bag" class="w-3.5 h-3.5"></i>
          <span>Pesan Sekarang</span>
        </button>
      </div>
    </div>
  `).join('');

  if (window.lucide) window.lucide.createIcons();
}
window.renderEduCommerceProducts = renderEduCommerceProducts;
window.refreshEduCommerceView = renderEduCommerceProducts;

// Quick Detail Modal for EduCommerce Products
function openEduCommerceDetailModal(productId) {
  const p = window.VokasiStorage.getProductById(productId);
  if (!p) return;

  const formatRp = (num) => 'Rp ' + Number(num).toLocaleString('id-ID');

  let modal = document.getElementById('global-educommerce-detail-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'global-educommerce-detail-modal';
    modal.className = 'modal-backdrop';
    document.body.appendChild(modal);
  }

  modal.innerHTML = `
    <div class="modal-container" style="max-width: 600px; border-radius: 1.25rem;">
      <div class="modal-header">
        <div>
          <span class="institutional-badge text-[10px]">${p.storeCategory}</span>
          <h3 class="font-bold text-slate-900 text-lg">${p.name}</h3>
        </div>
        <button type="button" onclick="document.getElementById('global-educommerce-detail-modal').classList.remove('active')" class="p-1 text-slate-400 hover:text-slate-800 rounded-lg">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>

      <div class="modal-body space-y-4 max-h-[75vh] overflow-y-auto text-xs">
        <div class="rounded-xl overflow-hidden border border-slate-200 h-64 bg-slate-900">
          <img src="${p.image}" alt="${p.name}" class="w-full h-full object-cover">
        </div>

        <div class="flex items-center justify-between p-3.5 bg-slate-50 rounded-xl border border-slate-200">
          <div>
            <span class="text-[10px] text-slate-500 uppercase font-bold block">Harga Satuan Resmi:</span>
            <span class="text-xl font-black text-slate-900 font-heading">${formatRp(p.price)}</span>
          </div>
          <div class="text-right">
            <span class="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
              Stok: ${p.stock} ${p.unit || 'Pcs'}
            </span>
          </div>
        </div>

        <div>
          <strong class="text-slate-900 block mb-1">Deskripsi Produk & Jaminan Mutu TEFA:</strong>
          <p class="text-slate-600 leading-relaxed">${p.description}</p>
        </div>

        <div class="p-3.5 bg-blue-50 border border-blue-200 rounded-xl space-y-1">
          <strong class="text-blue-900 block font-bold">Portofolio Emas Siswa Pembuat:</strong>
          <p class="text-blue-800">
            Dibuat oleh <strong>${p.studentName}</strong> (${p.studentClass}) di Teaching Factory ${p.schoolName}. Transaksi ini mendukung kemandirian finansial dan rekam jejak praktik kewirausahaan siswa.
          </p>
        </div>

        <div class="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100">
          <div>
            <span class="text-slate-400 text-[10px] uppercase font-bold block">Berat / Estimasi:</span>
            <span class="text-slate-800 font-semibold">${p.weight ? p.weight + ' gram' : 'Standar'}</span>
          </div>
          <div>
            <span class="text-slate-400 text-[10px] uppercase font-bold block">Metode Penyerahan:</span>
            <span class="text-slate-800 font-semibold">Pick-up di Sekolah / Kurir Lokal</span>
          </div>
        </div>
      </div>

      <div class="modal-footer">
        <button type="button" onclick="document.getElementById('global-educommerce-detail-modal').classList.remove('active')" class="btn-secondary text-xs py-2 px-4">Tutup</button>
        <button type="button" onclick="document.getElementById('global-educommerce-detail-modal').classList.remove('active'); window.openEduCommerceCheckoutModal('${p.id}')" class="btn-primary text-xs py-2 px-5 bg-emerald-600 hover:bg-emerald-700 text-white flex items-center gap-1.5">
          <i data-lucide="shopping-bag" class="w-4 h-4"></i>
          <span>Pesan Produk Ini</span>
        </button>
      </div>
    </div>
  `;

  modal.classList.add('active');
  if (window.lucide) window.lucide.createIcons();
}
window.openEduCommerceDetailModal = openEduCommerceDetailModal;
