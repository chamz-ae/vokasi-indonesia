/**
 * VOKASI INDONESIA - SCHOOL DIRECTORY CONTROLLER
 * Menangani pencarian real-time, multi-filter provinsi/keahlian, sorting, tampilan grid/list, dan pagination.
 */

let allSchools = [];
let currentFilteredSchools = [];
let currentViewMode = 'grid'; // 'grid' or 'list'
let currentPage = 1;
const itemsPerPage = 8;

document.addEventListener('DOMContentLoaded', () => {
  if (!window.VokasiStorage) return;

  allSchools = window.VokasiStorage.getSchools();
  currentFilteredSchools = [...allSchools];

  setupFiltersFromUrl();
  setupFilterListeners();
  applyFiltersAndRender();
});

// Check if URL has filter query params (e.g. ?province=Jawa+Tengah)
function setupFiltersFromUrl() {
  const urlParams = new URLSearchParams(window.location.search);
  const provParam = urlParams.get('province');
  if (provParam) {
    const provSelect = document.getElementById('filter-province');
    if (provSelect) {
      provSelect.value = provParam;
    }
  }

  const searchParam = urlParams.get('q');
  if (searchParam) {
    const searchInput = document.getElementById('search-school-input');
    if (searchInput) {
      searchInput.value = searchParam;
    }
  }
}

// Attach event listeners for real-time filtering
function setupFilterListeners() {
  const searchInput = document.getElementById('search-school-input');
  const provSelect = document.getElementById('filter-province');
  const programSelect = document.getElementById('filter-program');
  const sortSelect = document.getElementById('sort-schools');
  const resetBtn = document.getElementById('reset-filters-btn');
  const gridViewBtn = document.getElementById('view-grid-btn');
  const listViewBtn = document.getElementById('view-list-btn');

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      currentPage = 1;
      applyFiltersAndRender();
    });
  }

  if (provSelect) {
    provSelect.addEventListener('change', () => {
      currentPage = 1;
      applyFiltersAndRender();
    });
  }

  if (programSelect) {
    programSelect.addEventListener('change', () => {
      currentPage = 1;
      applyFiltersAndRender();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      applyFiltersAndRender();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      if (provSelect) provSelect.value = 'all';
      if (programSelect) programSelect.value = 'all';
      if (sortSelect) sortSelect.value = 'name-asc';
      currentPage = 1;
      applyFiltersAndRender();
    });
  }

  if (gridViewBtn && listViewBtn) {
    gridViewBtn.addEventListener('click', () => {
      currentViewMode = 'grid';
      gridViewBtn.classList.add('bg-blue-50', 'text-blue-600', 'border-blue-200');
      gridViewBtn.classList.remove('bg-white', 'text-slate-600', 'border-slate-200');
      listViewBtn.classList.add('bg-white', 'text-slate-600', 'border-slate-200');
      listViewBtn.classList.remove('bg-blue-50', 'text-blue-600', 'border-blue-200');
      renderSchoolList();
    });

    listViewBtn.addEventListener('click', () => {
      currentViewMode = 'list';
      listViewBtn.classList.add('bg-blue-50', 'text-blue-600', 'border-blue-200');
      listViewBtn.classList.remove('bg-white', 'text-slate-600', 'border-slate-200');
      gridViewBtn.classList.add('bg-white', 'text-slate-600', 'border-slate-200');
      gridViewBtn.classList.remove('bg-blue-50', 'text-blue-600', 'border-blue-200');
      renderSchoolList();
    });
  }
}

// Apply filters, sort, and re-render
function applyFiltersAndRender() {
  const searchTerm = (document.getElementById('search-school-input')?.value || '').toLowerCase().trim();
  const selectedProv = document.getElementById('filter-province')?.value || 'all';
  const selectedProgram = document.getElementById('filter-program')?.value || 'all';
  const selectedSort = document.getElementById('sort-schools')?.value || 'name-asc';

  currentFilteredSchools = allSchools.filter(school => {
    // Search matching
    const matchSearch = !searchTerm || 
      school.name.toLowerCase().includes(searchTerm) ||
      school.city.toLowerCase().includes(searchTerm) ||
      school.province.toLowerCase().includes(searchTerm) ||
      school.npsn.includes(searchTerm) ||
      (school.programs && school.programs.some(p => p.name.toLowerCase().includes(searchTerm)));

    // Province matching
    const matchProv = selectedProv === 'all' || school.province.toLowerCase() === selectedProv.toLowerCase();

    // Program matching
    const matchProgram = selectedProgram === 'all' || 
      (school.programs && school.programs.some(p => p.name.toLowerCase().includes(selectedProgram.toLowerCase())));

    return matchSearch && matchProv && matchProgram;
  });

  // Sorting
  if (selectedSort === 'name-asc') {
    currentFilteredSchools.sort((a, b) => a.name.localeCompare(b.name));
  } else if (selectedSort === 'name-desc') {
    currentFilteredSchools.sort((a, b) => b.name.localeCompare(a.name));
  } else if (selectedSort === 'projects-desc') {
    currentFilteredSchools.sort((a, b) => (b.stats?.projectsCount || 0) - (a.stats?.projectsCount || 0));
  } else if (selectedSort === 'achievements-desc') {
    currentFilteredSchools.sort((a, b) => (b.stats?.achievementsCount || 0) - (a.stats?.achievementsCount || 0));
  }

  // Update counts in UI
  const countEl = document.getElementById('school-results-count');
  if (countEl) {
    countEl.textContent = `Menampilkan ${currentFilteredSchools.length} dari ${allSchools.length} Sekolah Terdaftar`;
  }

  renderSchoolList();
}

// Render schools into the container
function renderSchoolList() {
  const container = document.getElementById('directory-schools-container');
  if (!container) return;

  if (currentFilteredSchools.length === 0) {
    container.innerHTML = `
      <div class="col-span-full py-16 text-center bg-white rounded-2xl border border-slate-200 p-8">
        <div class="w-16 h-16 rounded-full bg-slate-100 text-slate-400 mx-auto flex items-center justify-center mb-4">
          <i data-lucide="search-x" class="w-8 h-8"></i>
        </div>
        <h3 class="text-base font-bold text-slate-800 mb-1">Tidak Ditemukan Sekolah yang Sesuai</h3>
        <p class="text-xs text-slate-500 max-w-sm mx-auto mb-4">
          Coba periksa kembali kata kunci pencarian Anda atau atur ulang filter provinsi dan program keahlian.
        </p>
        <button onclick="document.getElementById('reset-filters-btn').click();" class="btn-secondary text-xs">
          Reset Seluruh Filter
        </button>
      </div>
    `;
    if (window.lucide) window.lucide.createIcons();
    return;
  }

  // Pagination slice
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedItems = currentFilteredSchools.slice(startIndex, startIndex + itemsPerPage);

  if (currentViewMode === 'grid') {
    container.className = 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6';
    container.innerHTML = paginatedItems.map(school => `
      <div class="editorial-card group flex flex-col justify-between h-full bg-white">
        <div>
          <!-- Card Image Header -->
          <div class="relative h-48 overflow-hidden bg-slate-900">
            <img src="${school.cover}" alt="Foto ${school.name}" class="img-editorial">
            <div class="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/20"></div>
            
            <div class="absolute top-3 left-3 flex items-center gap-1.5 bg-blue-600/90 text-white text-[11px] font-semibold px-2.5 py-1 rounded-full backdrop-blur-sm">
              <i data-lucide="shield-check" class="w-3.5 h-3.5"></i>
              <span>SMK Pusat Keunggulan</span>
            </div>

            <div class="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
              <span class="flex items-center gap-1">
                <i data-lucide="map-pin" class="w-3.5 h-3.5 text-amber-400"></i>
                ${school.city}, ${school.province}
              </span>
              <span class="bg-black/40 px-2 py-0.5 rounded text-[11px] border border-white/20">Akreditasi ${school.accreditation.split(' ')[0]}</span>
            </div>
          </div>

          <!-- Body -->
          <div class="p-5">
            <div class="flex items-start gap-3 mb-3">
              <img src="${school.logo}" alt="Logo ${school.name}" class="w-12 h-12 rounded-lg object-cover border border-slate-200 shrink-0">
              <div>
                <h3 class="text-base font-bold text-slate-900 group-hover:text-blue-600 transition leading-snug">
                  ${school.name}
                </h3>
                <span class="text-xs text-slate-500 font-mono mt-0.5 block">NPSN: ${school.npsn}</span>
              </div>
            </div>

            <p class="text-xs text-slate-600 line-clamp-2 mb-4 leading-relaxed">
              ${school.bio}
            </p>

            <!-- Major tags -->
            <div class="space-y-1.5 mb-4">
              <span class="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">Program Unggulan:</span>
              <div class="flex flex-wrap gap-1">
                ${(school.programs || []).slice(0, 2).map(prog => `
                  <span class="text-[11px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded">${prog.name}</span>
                `).join('')}
                ${(school.programs || []).length > 2 ? `<span class="text-[11px] text-slate-400 self-center">+${school.programs.length - 2} lainnya</span>` : ''}
              </div>
            </div>
          </div>
        </div>

        <!-- Card Footer -->
        <div class="p-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs bg-slate-50/50">
          <div class="flex items-center gap-3 text-slate-500 font-medium">
            <span class="flex items-center gap-1" title="Karya Siswa"><i data-lucide="lightbulb" class="w-3.5 h-3.5 text-blue-600"></i> ${school.stats?.projectsCount || 0}</span>
            <span class="flex items-center gap-1" title="Prestasi Siswa"><i data-lucide="award" class="w-3.5 h-3.5 text-amber-500"></i> ${school.stats?.achievementsCount || 0}</span>
            <span class="flex items-center gap-1" title="Mitra Industri"><i data-lucide="briefcase" class="w-3.5 h-3.5 text-emerald-600"></i> ${school.stats?.industryPartners || 0}</span>
          </div>
          <a href="school-detail.html?id=${school.id}" class="btn-primary text-xs py-1.5 px-3">
            Lihat Profil
            <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
          </a>
        </div>
      </div>
    `).join('');
  } else {
    // List View Mode
    container.className = 'flex flex-col gap-4';
    container.innerHTML = paginatedItems.map(school => `
      <div class="editorial-card p-5 flex flex-col md:flex-row gap-5 items-start md:items-center justify-between bg-white group">
        <div class="flex items-start gap-4">
          <img src="${school.logo}" alt="Logo ${school.name}" class="w-14 h-14 rounded-xl object-cover border border-slate-200 shrink-0">
          <div>
            <div class="flex items-center gap-2 mb-1">
              <span class="badge-verified text-[10px]">Pusat Keunggulan</span>
              <span class="text-xs text-slate-500 font-mono">NPSN: ${school.npsn}</span>
              <span class="text-xs bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-semibold">Akreditasi ${school.accreditation.split(' ')[0]}</span>
            </div>
            <h3 class="text-base font-bold text-slate-900 group-hover:text-blue-600 transition">
              ${school.name}
            </h3>
            <p class="text-xs text-slate-500 flex items-center gap-1 mt-1">
              <i data-lucide="map-pin" class="w-3.5 h-3.5 text-amber-500"></i>
              ${school.address}
            </p>
            <div class="flex flex-wrap gap-1.5 mt-2.5">
              ${(school.programs || []).map(p => `
                <span class="text-[11px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded">${p.name}</span>
              `).join('')}
            </div>
          </div>
        </div>

        <div class="flex md:flex-col items-center md:items-end justify-between w-full md:w-auto gap-3 pt-3 md:pt-0 border-t md:border-t-0 border-slate-100 shrink-0">
          <div class="flex items-center gap-3 text-xs text-slate-500">
            <span class="flex items-center gap-1"><i data-lucide="lightbulb" class="w-3.5 h-3.5 text-blue-600"></i> ${school.stats?.projectsCount || 0} Karya</span>
            <span class="flex items-center gap-1"><i data-lucide="award" class="w-3.5 h-3.5 text-amber-500"></i> ${school.stats?.achievementsCount || 0} Prestasi</span>
          </div>
          <a href="school-detail.html?id=${school.id}" class="btn-primary text-xs py-2 px-4 whitespace-nowrap">
            Lihat Profil Lengkap <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
          </a>
        </div>
      </div>
    `).join('');
  }

  renderPagination();
  if (window.lucide) window.lucide.createIcons();
}

// Render Pagination Controls
function renderPagination() {
  const paginationContainer = document.getElementById('directory-pagination');
  if (!paginationContainer) return;

  const totalPages = Math.ceil(currentFilteredSchools.length / itemsPerPage);
  if (totalPages <= 1) {
    paginationContainer.innerHTML = '';
    return;
  }

  let html = `
    <div class="flex items-center justify-center gap-2 pt-6">
      <button onclick="changePage(${currentPage - 1})" class="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed" ${currentPage === 1 ? 'disabled' : ''}>
        <i data-lucide="chevron-left" class="w-4 h-4"></i>
      </button>
  `;

  for (let i = 1; i <= totalPages; i++) {
    html += `
      <button onclick="changePage(${i})" class="w-9 h-9 rounded-lg text-xs font-bold transition ${currentPage === i ? 'bg-blue-600 text-white' : 'border border-slate-200 text-slate-700 hover:bg-slate-50'}">
        ${i}
      </button>
    `;
  }

  html += `
      <button onclick="changePage(${currentPage + 1})" class="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed" ${currentPage === totalPages ? 'disabled' : ''}>
        <i data-lucide="chevron-right" class="w-4 h-4"></i>
      </button>
    </div>
  `;

  paginationContainer.innerHTML = html;
  if (window.lucide) window.lucide.createIcons();
}

function changePage(page) {
  const totalPages = Math.ceil(currentFilteredSchools.length / itemsPerPage);
  if (page < 1 || page > totalPages) return;
  currentPage = page;
  renderSchoolList();
  window.scrollTo({ top: 300, behavior: 'smooth' });
}
window.changePage = changePage;
