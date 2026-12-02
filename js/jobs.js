/**
 * VOKASI INDONESIA - BURSA KERJA KHUSUS (BKK) & PORTAL KARIER ALUMNI SMK MITRA
 * Menangani filter lowongan kerja perusahaan mitra, kartu lowongan eksklusif lulusan SMK mitra,
 * pelacakan tiket lamaran, dan integrasi dengan modal pendaftaran perusahaan mitra.
 */

let selectedCompanyId = 'all';

document.addEventListener('DOMContentLoaded', () => {
  if (!window.VokasiStorage) return;

  initJobsFromUrl();
  renderCareerKPIs();
  renderPartnerCompaniesStrip();
  renderJobsGrid();
  setupJobFilters();
});

function initJobsFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const companyParam = params.get('company');
  const majorParam = params.get('major');
  if (companyParam) selectedCompanyId = companyParam;
  if (majorParam) {
    const majorSelect = document.getElementById('job-major-filter');
    if (majorSelect) majorSelect.value = majorParam;
  }
}

function renderCareerKPIs() {
  if (!window.VokasiStorage || !window.VokasiStorage.getCareerStats) return;
  const stats = window.VokasiStorage.getCareerStats();

  const elActive = document.getElementById('jobs-kpi-active');
  const elComp = document.getElementById('jobs-kpi-companies');
  const elQuota = document.getElementById('jobs-kpi-quota');
  const elApps = document.getElementById('jobs-kpi-apps');

  if (elActive) elActive.textContent = stats.activeJobs;
  if (elComp) elComp.textContent = stats.totalCompanies;
  if (elQuota) elQuota.textContent = `${stats.totalQuota} Orang`;
  if (elApps) elApps.textContent = stats.totalApplications;
}

function renderPartnerCompaniesStrip() {
  const container = document.getElementById('partner-companies-strip');
  if (!container || !window.VokasiStorage.getPartnerCompanies) return;

  const companies = window.VokasiStorage.getPartnerCompanies();

  container.innerHTML = companies.map(c => {
    const isActive = selectedCompanyId === c.id;
    return `
      <button type="button" onclick="filterJobsByCompany('${c.id}')" class="p-3 rounded-xl border text-left transition flex items-center gap-2.5 ${isActive ? 'bg-blue-50 border-blue-500 ring-2 ring-blue-500/20' : 'bg-slate-50 border-slate-200 hover:border-blue-400 hover:bg-white'}">
        <img src="${c.logo}" alt="${c.name}" class="w-9 h-9 rounded-lg object-cover border border-slate-200 shrink-0 bg-white">
        <div class="min-w-0">
          <div class="text-[11px] font-bold text-slate-900 truncate">${c.name}</div>
          <div class="text-[10px] text-slate-500 truncate">${c.sector}</div>
        </div>
      </button>
    `;
  }).join('');
}

function filterJobsByCompany(companyId) {
  selectedCompanyId = companyId;
  renderPartnerCompaniesStrip();
  renderJobsGrid();
}
window.filterJobsByCompany = filterJobsByCompany;

function setupJobFilters() {
  const searchInput = document.getElementById('job-search-input');
  const majorSelect = document.getElementById('job-major-filter');
  const provSelect = document.getElementById('job-province-filter');
  const resetBtn = document.getElementById('reset-job-filters-btn');

  if (searchInput) searchInput.addEventListener('input', renderJobsGrid);
  if (majorSelect) majorSelect.addEventListener('change', renderJobsGrid);
  if (provSelect) provSelect.addEventListener('change', renderJobsGrid);
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      if (majorSelect) majorSelect.value = 'all';
      if (provSelect) provSelect.value = 'all';
      selectedCompanyId = 'all';
      renderPartnerCompaniesStrip();
      renderJobsGrid();
    });
  }
}

function renderJobsGrid() {
  const container = document.getElementById('jobs-grid-container');
  const countEl = document.getElementById('jobs-results-count');
  if (!container || !window.VokasiStorage.getJobs) return;

  const query = (document.getElementById('job-search-input')?.value || '').toLowerCase().trim();
  const majorFilter = document.getElementById('job-major-filter')?.value || 'all';
  const provFilter = document.getElementById('job-province-filter')?.value || 'all';

  let jobs = window.VokasiStorage.getJobs().filter(j => j.status === 'active');

  if (selectedCompanyId !== 'all') {
    jobs = jobs.filter(j => j.companyId === selectedCompanyId);
  }
  if (provFilter !== 'all') {
    jobs = jobs.filter(j => j.province === provFilter);
  }
  if (majorFilter !== 'all') {
    const mf = majorFilter.toLowerCase();
    jobs = jobs.filter(j => (j.targetMajors || []).some(m => m.toLowerCase().includes(mf)) || j.industrySector.toLowerCase().includes(mf));
  }
  if (query) {
    jobs = jobs.filter(j =>
      j.title.toLowerCase().includes(query) ||
      j.companyName.toLowerCase().includes(query) ||
      j.location.toLowerCase().includes(query) ||
      j.description.toLowerCase().includes(query) ||
      (j.targetMajors || []).some(m => m.toLowerCase().includes(query))
    );
  }

  if (countEl) {
    countEl.textContent = `Menampilkan ${jobs.length} Lowongan Kerja Aktif Khusus SMK Mitra`;
  }

  if (jobs.length === 0) {
    container.innerHTML = `
      <div class="col-span-full py-12 text-center bg-white rounded-2xl border border-slate-200 p-8 space-y-3">
        <div class="w-14 h-14 rounded-full bg-slate-100 text-slate-400 mx-auto flex items-center justify-center">
          <i data-lucide="briefcase" class="w-6 h-6"></i>
        </div>
        <h3 class="text-base font-bold text-slate-800">Tidak Ada Lowongan yang Cocok</h3>
        <p class="text-xs text-slate-500 max-w-md mx-auto">Coba reset filter pencarian atau pilih perusahaan mitra lainnya untuk melihat posisi terbuka.</p>
      </div>
    `;
    if (window.lucide) window.lucide.createIcons();
    return;
  }

  container.innerHTML = jobs.map(job => {
    const remaining = Math.max(0, (Number(job.quota) || 0) - (Number(job.appliedCount) || 0));
    return `
      <div class="editorial-card group flex flex-col justify-between h-full bg-white border border-slate-200 rounded-2xl p-5 hover:border-blue-400 transition shadow-sm">
        <div class="space-y-3.5">
          <!-- Company Header -->
          <div class="flex items-start justify-between gap-3">
            <div class="flex items-center gap-3 min-w-0">
              <img src="${job.companyLogo}" alt="${job.companyName}" class="w-11 h-11 rounded-xl object-cover border border-slate-200 shrink-0 bg-slate-50">
              <div class="min-w-0">
                <div class="text-xs font-bold text-slate-900 truncate">${job.companyName}</div>
                <div class="text-[11px] text-slate-500 truncate">${job.industrySector}</div>
              </div>
            </div>
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">
              SMK Mitra
            </span>
          </div>

          <!-- Job Title & Meta -->
          <div>
            <h3 class="text-base font-extrabold text-slate-900 group-hover:text-blue-600 transition leading-snug mb-1.5">
              ${job.title}
            </h3>
            <div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-500">
              <span class="flex items-center gap-1"><i data-lucide="map-pin" class="w-3.5 h-3.5 text-amber-500"></i> ${job.location}</span>
              <span class="flex items-center gap-1"><i data-lucide="clock" class="w-3.5 h-3.5 text-blue-500"></i> ${job.jobType.split('(')[0].trim()}</span>
            </div>
          </div>

          <!-- Salary & Quota -->
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between text-xs">
            <div>
              <span class="text-[10px] text-slate-400 font-bold uppercase block">Estimasi Gaji</span>
              <span class="font-bold text-emerald-700 font-mono">${job.salaryRange}</span>
            </div>
            <div class="text-right">
              <span class="text-[10px] text-slate-400 font-bold uppercase block">Kebutuhan</span>
              <span class="font-bold text-slate-800">${job.quota} Orang <span class="text-[10px] font-normal text-slate-500">(sisa ${remaining})</span></span>
            </div>
          </div>

          <!-- Target Majors -->
          <div class="flex flex-wrap gap-1.5">
            ${(job.targetMajors || []).slice(0, 3).map(m => `
              <span class="px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-100 text-[10px] font-semibold">${m}</span>
            `).join('')}
          </div>

          <p class="text-xs text-slate-600 line-clamp-2 leading-relaxed">${job.description}</p>
        </div>

        <!-- Footer Actions -->
        <div class="pt-4 mt-4 border-t border-slate-100 space-y-2.5">
          <div class="flex items-center justify-between text-[11px] text-slate-500">
            <span class="flex items-center gap-1 text-emerald-700 font-medium"><i data-lucide="shield-check" class="w-3.5 h-3.5"></i> Gratis / Bebas Pungli</span>
            <span>Tutup: <strong class="text-slate-700">${job.deadline}</strong></span>
          </div>
          <div class="flex items-center gap-2">
            <button type="button" onclick="window.openJobDetailModal('${job.id}')" class="flex-1 btn-secondary text-xs py-2 justify-center">
              <i data-lucide="info" class="w-3.5 h-3.5"></i> Detail
            </button>
            <button type="button" onclick="window.openJobApplyModal('${job.id}')" class="flex-1 btn-primary text-xs py-2 justify-center bg-blue-600 hover:bg-blue-700 text-white font-bold">
              <i data-lucide="send" class="w-3.5 h-3.5"></i> Lamar Kerja
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  if (window.lucide) window.lucide.createIcons();
}

window.refreshJobsView = () => {
  renderCareerKPIs();
  renderJobsGrid();
};

// ================= APPLICATION TRACKER MODAL =================
function openTrackApplicationModal() {
  const modal = document.getElementById('modal-track-application');
  if (!modal) return;
  document.getElementById('track-query-input').value = '';
  renderTrackResults(window.VokasiStorage.getJobApplications());
  modal.classList.add('active');
  if (window.lucide) window.lucide.createIcons();
}
window.openTrackApplicationModal = openTrackApplicationModal;

function closeTrackApplicationModal() {
  const modal = document.getElementById('modal-track-application');
  if (modal) modal.classList.remove('active');
}
window.closeTrackApplicationModal = closeTrackApplicationModal;

function handleTrackApplicationSearch(e) {
  e.preventDefault();
  const query = document.getElementById('track-query-input').value.trim();
  const results = window.VokasiStorage.getJobApplicationByTicket(query);
  renderTrackResults(results, query);
}
window.handleTrackApplicationSearch = handleTrackApplicationSearch;

function renderTrackResults(apps, query = '') {
  const container = document.getElementById('track-results-container');
  if (!container) return;

  if (!apps || apps.length === 0) {
    container.innerHTML = `
      <div class="p-6 text-center bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-500">
        Tidak ditemukan lamaran dengan kata kunci "<strong>${query}</strong>". Pastikan kode tiket atau NISN sesuai.
      </div>
    `;
    return;
  }

  container.innerHTML = apps.map(app => {
    let badgeClass = 'bg-amber-100 text-amber-800 border-amber-200';
    if (app.status === 'Diterima Kerja') badgeClass = 'bg-emerald-100 text-emerald-800 border-emerald-200';
    else if (app.status === 'Panggilan Tes / Wawancara') badgeClass = 'bg-blue-100 text-blue-800 border-blue-200';
    else if (app.status === 'Direkomendasikan BKK Sekolah') badgeClass = 'bg-indigo-100 text-indigo-800 border-indigo-200';
    else if (app.status === 'Belum Sesuai') badgeClass = 'bg-rose-100 text-rose-800 border-rose-200';

    return `
      <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
        <div class="flex items-center justify-between gap-2">
          <span class="font-mono font-bold text-blue-700">${app.ticketCode}</span>
          <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${badgeClass}">${app.status}</span>
        </div>
        <div>
          <strong class="text-slate-900 text-sm block">${app.studentName} <span class="text-[11px] font-mono text-slate-500">(NISN: ${app.nisn})</span></strong>
          <span class="text-slate-600">${app.schoolName} • ${app.major}</span>
        </div>
        <div class="pt-2 border-t border-slate-200/80 text-slate-700">
          <div><strong>Melamar:</strong> ${app.jobTitle}</div>
          <div><strong>Perusahaan:</strong> ${app.companyName}</div>
          ${app.schoolVerifiedNote ? `<div class="mt-1 p-2 rounded bg-white border border-slate-200 text-[11px] text-slate-600"><strong>Catatan BKK:</strong> ${app.schoolVerifiedNote}</div>` : ''}
        </div>
      </div>
    `;
  }).join('');
}
