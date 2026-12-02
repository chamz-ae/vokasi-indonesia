/**
 * VOKASI INDONESIA - SCHOOL DETAIL CONTROLLER
 * Menampilkan profil institusi lengkap, tab navigasi, spotlight Website Mandiri Sekolah,
 * serta karya dan prestasi spesifik dari sekolah yang dipilih.
 */

let currentSchool = null;

document.addEventListener('DOMContentLoaded', () => {
  if (!window.VokasiStorage) return;

  const urlParams = new URLSearchParams(window.location.search);
  const schoolId = urlParams.get('id') || 'smkn1-semarang';

  currentSchool = window.VokasiStorage.getSchoolById(schoolId);
  if (!currentSchool) {
    // Fallback to first available school
    currentSchool = window.VokasiStorage.getSchools()[0];
  }

  if (currentSchool) {
    renderSchoolHeader();
    renderOfficialWebsiteCard();
    renderTabs();
    setupTabSwitching();
  }
});

// Render School Header Banner & Identity
function renderSchoolHeader() {
  document.title = `${currentSchool.name} — Profil Institusi | Vokasi Indonesia`;

  // Cover image
  const coverEl = document.getElementById('school-cover-img');
  if (coverEl) coverEl.src = currentSchool.cover;

  // Logo
  const logoEl = document.getElementById('school-logo-img');
  if (logoEl) logoEl.src = currentSchool.logo;

  // Name & NPSN
  const nameEl = document.getElementById('school-name');
  if (nameEl) nameEl.textContent = currentSchool.name;

  const npsnEl = document.getElementById('school-npsn');
  if (npsnEl) npsnEl.textContent = `NPSN: ${currentSchool.npsn}`;

  // Location
  const locEl = document.getElementById('school-location');
  if (locEl) locEl.textContent = `${currentSchool.city}, ${currentSchool.province}`;

  // Accreditation
  const accEl = document.getElementById('school-accreditation');
  if (accEl) accEl.textContent = `Akreditasi ${currentSchool.accreditation}`;

  // Quick stats
  const statProjects = document.getElementById('stat-projects');
  if (statProjects) statProjects.textContent = currentSchool.stats?.projectsCount || 0;

  const statAchievements = document.getElementById('stat-achievements');
  if (statAchievements) statAchievements.textContent = currentSchool.stats?.achievementsCount || 0;

  const statPartners = document.getElementById('stat-partners');
  if (statPartners) statPartners.textContent = currentSchool.stats?.industryPartners || 0;

  const statStudents = document.getElementById('stat-students');
  if (statStudents) statStudents.textContent = (currentSchool.stats?.students || 0).toLocaleString('id-ID');
}

// Render Spotlight: Website Resmi Sekolah Mandiri
function renderOfficialWebsiteCard() {
  const container = document.getElementById('official-website-spotlight');
  if (!container) return;

  const hasWebsite = currentSchool.officialWebsite && currentSchool.officialWebsite.trim() !== '';

  container.innerHTML = `
    <div class="p-6 rounded-2xl bg-gradient-to-r from-navy-900 to-navy-800 text-white shadow-lg border border-navy-700/80">
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-6">
        
        <div class="space-y-2">
          <div class="flex items-center gap-2">
            <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${hasWebsite ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-slate-700 text-slate-300'}">
              <span class="w-1.5 h-1.5 rounded-full ${hasWebsite ? 'bg-emerald-400' : 'bg-slate-400'}"></span>
              ${currentSchool.websiteStatus || 'Website Resmi Terhubung'}
            </span>
            <span class="text-xs text-slate-400">Properti Digital Mandiri Sekolah</span>
          </div>

          <h3 class="text-lg font-bold text-white flex items-center gap-2">
            <i data-lucide="globe" class="w-5 h-5 text-blue-400"></i>
            Website Resmi Institusi:
            <span class="text-amber-400 font-mono text-base font-semibold underline underline-offset-4">
              ${hasWebsite ? currentSchool.officialWebsite : 'Belum Ditautkan'}
            </span>
          </h3>

          <p class="text-xs text-slate-300 max-w-2xl leading-relaxed">
            *Catatan Ombudsman: Website resmi sekolah merupakan domain mandiri milik institusi bersangkutan. Platform Vokasi Indonesia berfungsi sebagai etalase publikasi dan agregasi portofolio nasional, tanpa mengambil alih kepemilikan aset digital sekolah.
          </p>
        </div>

        <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
          ${hasWebsite ? `
            <a href="${currentSchool.officialWebsite}" target="_blank" rel="noopener noreferrer" class="btn-accent text-xs py-2.5 px-4 shadow-md">
              <span>Kunjungi Website Resmi</span>
              <i data-lucide="external-link" class="w-4 h-4"></i>
            </a>
          ` : `
            <button class="btn-secondary text-xs py-2.5 px-4 bg-white/10 text-white border-white/20 hover:bg-white/20">
              Gunakan Profil Platform Ini
            </button>
          `}
          <button onclick="copySchoolLink()" class="btn-secondary text-xs py-2.5 px-3 bg-white/10 text-white border-white/20 hover:bg-white/20" title="Salin Tautan Profil">
            <i data-lucide="share-2" class="w-4 h-4"></i>
          </button>
        </div>

      </div>
    </div>
  `;

  if (window.lucide) window.lucide.createIcons();
}

function copySchoolLink() {
  navigator.clipboard.writeText(window.location.href);
  if (window.showToast) window.showToast('Tautan profil sekolah berhasil disalin ke clipboard!', 'success');
}
window.copySchoolLink = copySchoolLink;

// Render Tab Sections Content
function renderTabs() {
  // Tab 1: Sambutan, Sejarah, Visi Misi
  const overviewContainer = document.getElementById('tab-overview-content');
  if (overviewContainer) {
    overviewContainer.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        <!-- Left: Sambutan Kepala Sekolah -->
        <div class="lg:col-span-7 space-y-6">
          <div class="bg-white p-7 rounded-2xl border border-slate-200 shadow-sm">
            <div class="flex items-center gap-2 mb-4 text-xs font-bold text-blue-600 uppercase tracking-wider">
              <i data-lucide="message-square" class="w-4 h-4"></i>
              Sambutan Kepala Sekolah
            </div>
            
            <div class="flex items-start gap-4 mb-4">
              <div class="w-16 h-16 rounded-2xl bg-slate-100 border border-slate-200 overflow-hidden shrink-0">
                <img src="${currentSchool.logo}" alt="${currentSchool.principal}" class="w-full h-full object-cover">
              </div>
              <div>
                <h4 class="text-base font-bold text-slate-900">${currentSchool.principal}</h4>
                <p class="text-xs text-slate-500">Kepala ${currentSchool.name}</p>
              </div>
            </div>

            <blockquote class="italic text-sm text-slate-700 bg-slate-50 p-4 rounded-xl border-l-4 border-blue-600 leading-relaxed mb-4">
              "${currentSchool.principalQuote}"
            </blockquote>

            <p class="text-xs text-slate-600 leading-relaxed">
              ${currentSchool.bio}
            </p>
          </div>

          <!-- Sejarah -->
          <div class="bg-white p-7 rounded-2xl border border-slate-200 shadow-sm">
            <h4 class="text-base font-bold text-slate-900 mb-3 flex items-center gap-2">
              <i data-lucide="history" class="w-4 h-4 text-slate-500"></i>
              Sejarah Singkat & Rekam Jejak
            </h4>
            <p class="text-xs text-slate-600 leading-relaxed">
              ${currentSchool.history} Didirikan sejak tahun ${currentSchool.established || 1952}, sekolah ini terus berevolusi memenuhi kebutuhan standar teknologi industri masa kini.
            </p>
          </div>
        </div>

        <!-- Right: Visi & Misi -->
        <div class="lg:col-span-5 space-y-6">
          <div class="bg-white p-7 rounded-2xl border border-slate-200 shadow-sm">
            <div class="flex items-center gap-2 mb-4 text-xs font-bold text-amber-600 uppercase tracking-wider">
              <i data-lucide="compass" class="w-4 h-4"></i>
              Visi & Misi Institusi
            </div>

            <div class="mb-5">
              <h5 class="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Visi:</h5>
              <p class="text-sm font-semibold text-slate-800 leading-relaxed">
                "${currentSchool.vision}"
              </p>
            </div>

            <div>
              <h5 class="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Misi Utama:</h5>
              <ul class="space-y-2.5 text-xs text-slate-600">
                ${(currentSchool.mission || []).map(m => `
                  <li class="flex items-start gap-2.5">
                    <i data-lucide="check-circle" class="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"></i>
                    <span class="leading-relaxed">${m}</span>
                  </li>
                `).join('')}
              </ul>
            </div>
          </div>

          <!-- Kontak Singkat -->
          <div class="bg-slate-900 text-white p-6 rounded-2xl border border-slate-800">
            <h4 class="text-sm font-bold text-white mb-3">Informasi Kontak Resmi</h4>
            <div class="space-y-2.5 text-xs text-slate-300">
              <p class="flex items-center gap-2"><i data-lucide="phone" class="w-4 h-4 text-blue-400"></i> ${currentSchool.phone}</p>
              <p class="flex items-center gap-2"><i data-lucide="mail" class="w-4 h-4 text-blue-400"></i> ${currentSchool.email}</p>
              <p class="flex items-start gap-2"><i data-lucide="map-pin" class="w-4 h-4 text-amber-400 shrink-0 mt-0.5"></i> ${currentSchool.address}</p>
            </div>
          </div>
        </div>

      </div>
    `;
  }

  // Tab 2: Program Keahlian
  const programsContainer = document.getElementById('tab-programs-content');
  if (programsContainer) {
    programsContainer.innerHTML = `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        ${(currentSchool.programs || []).map(prog => `
          <div class="editorial-card p-6 bg-white">
            <div class="flex items-start justify-between gap-3 mb-3">
              <div>
                <span class="text-[11px] font-mono bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded font-semibold border border-blue-200/60">${prog.code}</span>
                <h4 class="text-base font-bold text-slate-900 mt-2">${prog.name}</h4>
              </div>
              <span class="text-xs bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full font-medium shrink-0">Masa Studi ${prog.duration}</span>
            </div>

            <p class="text-xs text-slate-600 leading-relaxed mb-4">
              ${prog.description}
            </p>

            <div class="pt-3 border-t border-slate-100">
              <span class="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-2">Fasilitas Bengkel / Lab Khusus:</span>
              <div class="flex flex-wrap gap-1.5">
                ${(prog.facilities || []).map(f => `
                  <span class="text-[11px] bg-slate-50 text-slate-700 px-2 py-1 rounded border border-slate-200 flex items-center gap-1">
                    <i data-lucide="tool" class="w-3 h-3 text-blue-500"></i>
                    ${f}
                  </span>
                `).join('')}
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  // Tab 3: Fasilitas & Lab
  const facilitiesContainer = document.getElementById('tab-facilities-content');
  if (facilitiesContainer) {
    facilitiesContainer.innerHTML = `
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        ${(currentSchool.facilities || []).map(fac => `
          <div class="editorial-card p-6 bg-white">
            <div class="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
              <i data-lucide="${fac.icon || 'cpu'}" class="w-6 h-6"></i>
            </div>
            <h4 class="text-sm font-bold text-slate-900 mb-1.5">${fac.name}</h4>
            <p class="text-xs text-slate-600 leading-relaxed">${fac.description}</p>
          </div>
        `).join('')}
      </div>
    `;
  }

  // Tab 4: Karya Siswa Sekolah Ini
  const schoolProjectsContainer = document.getElementById('tab-projects-content');
  if (schoolProjectsContainer && window.VokasiStorage) {
    const projects = window.VokasiStorage.getProjectsBySchool(currentSchool.id);
    if (projects.length === 0) {
      schoolProjectsContainer.innerHTML = `
        <div class="text-center py-12 bg-white rounded-2xl border border-slate-200 p-8">
          <i data-lucide="lightbulb" class="w-10 h-10 text-slate-300 mx-auto mb-2"></i>
          <p class="text-xs text-slate-500">Belum ada karya siswa yang dipublikasikan untuk sekolah ini.</p>
        </div>
      `;
    } else {
      schoolProjectsContainer.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          ${projects.map(p => `
            <div class="editorial-card group flex flex-col justify-between h-full bg-white">
              <div class="relative h-48 overflow-hidden bg-slate-900">
                <img src="${p.coverImage}" alt="${p.title}" class="img-editorial">
                <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <span class="absolute top-3 left-3 bg-slate-900/80 text-white text-[10px] font-semibold px-2 py-0.5 rounded backdrop-blur-sm border border-white/20">
                  ${p.category}
                </span>
                <h4 class="absolute bottom-3 left-3 right-3 text-white text-sm font-bold line-clamp-1 leading-snug">
                  ${p.title}
                </h4>
              </div>

              <div class="p-5 flex-1 flex flex-col justify-between">
                <p class="text-xs text-slate-600 line-clamp-2 mb-3 leading-relaxed">
                  ${p.shortDesc}
                </p>

                <div class="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span class="text-slate-500 font-medium">Tahun ${p.year}</span>
                  <a href="project-detail.html?id=${p.id}" class="text-blue-600 font-bold hover:text-blue-800 flex items-center gap-1 transition">
                    Lihat Proyek <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
                  </a>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      `;
    }
  }

  // Tab: EduCommerce TEFA & Toko Siswa
  const eduCommerceContainer = document.getElementById('tab-educommerce-content');
  if (eduCommerceContainer && window.VokasiStorage) {
    const products = window.VokasiStorage.getProductsBySchool(currentSchool.id);
    const formatRp = (num) => 'Rp ' + Number(num).toLocaleString('id-ID');

    if (products.length === 0) {
      eduCommerceContainer.innerHTML = `
        <div class="text-center py-12 bg-white rounded-2xl border border-slate-200 p-8 space-y-3">
          <div class="w-12 h-12 rounded-xl bg-slate-100 text-slate-400 mx-auto flex items-center justify-center">
            <i data-lucide="shopping-bag" class="w-6 h-6"></i>
          </div>
          <h4 class="text-sm font-bold text-slate-800">Belum Ada Produk TEFA yang Diterbitkan</h4>
          <p class="text-xs text-slate-500 max-w-md mx-auto">
            Unit Teaching Factory ${currentSchool.name} belum mendaftarkan produk komersial aktif dalam katalog EduCommerce saat ini.
          </p>
          <a href="projects.html?mode=educommerce" class="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800">
            Jelajahi Produk EduCommerce dari Sekolah Lain <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
          </a>
        </div>
      `;
    } else {
      eduCommerceContainer.innerHTML = `
        <div class="space-y-6">
          <div class="p-5 rounded-2xl bg-gradient-to-r from-emerald-900 to-teal-950 text-white flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <span class="text-[10px] font-bold text-emerald-300 uppercase tracking-wider block mb-1">Teaching Factory & PjBL Mandiri</span>
              <h3 class="text-lg font-bold text-white">Etalase Toko Jurusan ${currentSchool.name}</h3>
              <p class="text-xs text-slate-300">Setiap pesanan langsung memberdayakan kas TEFA dan portofolio kewirausahaan siswa pembuat.</p>
            </div>
            <div class="flex items-center gap-2">
              <span class="px-3 py-1.5 rounded-xl bg-white/10 backdrop-blur text-xs font-semibold text-white border border-white/20">
                ${products.length} Produk Siap Pesan
              </span>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            ${products.map(prod => `
              <div class="editorial-card group flex flex-col justify-between h-full bg-white hover:border-emerald-400 transition shadow-sm">
                <div>
                  <div class="relative h-48 overflow-hidden bg-slate-900 rounded-t-2xl">
                    <img src="${prod.image}" alt="${prod.name || prod.title}" class="img-editorial">
                    <div class="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/20"></div>
                    <span class="absolute top-3 left-3 bg-emerald-600/90 text-white text-[11px] font-semibold px-2.5 py-1 rounded-full backdrop-blur-sm border border-emerald-400/40">
                      ${prod.storeCategory}
                    </span>
                    <span class="absolute top-3 right-3 bg-slate-900/80 text-amber-300 text-[11px] font-bold px-2 py-0.5 rounded backdrop-blur-sm flex items-center gap-1">
                      ⭐ ${prod.rating}
                    </span>
                    <div class="absolute bottom-3 left-3 right-3 text-white">
                      <span class="text-xs text-emerald-300 font-semibold">Siswa: ${prod.studentName || prod.studentCreator || 'Siswa TEFA'}</span>
                    </div>
                  </div>

                  <div class="p-5 space-y-2">
                    <h4 class="text-sm font-bold text-slate-900 group-hover:text-emerald-700 transition line-clamp-2 leading-snug">
                      ${prod.name || prod.title}
                    </h4>
                    <p class="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                      ${prod.description}
                    </p>
                    <div class="pt-2 flex items-baseline justify-between border-t border-slate-100">
                      <div>
                        <span class="text-[10px] text-slate-400 block uppercase font-bold">Harga Satuan:</span>
                        <span class="text-base font-extrabold text-slate-900 font-mono">${formatRp(prod.price)}</span>
                      </div>
                      <div class="text-right">
                        <span class="text-[10px] font-medium text-slate-500 block">${prod.soldCount} terjual</span>
                        <span class="text-[11px] font-semibold ${prod.stock > 0 ? 'text-emerald-600' : 'text-rose-600'}">
                          ${prod.stock > 0 ? `Stok: ${prod.stock}` : 'Habis'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="p-5 pt-0">
                  <button type="button" onclick="openEduCommerceCheckoutModal('${prod.id}')" class="w-full btn-primary text-xs py-2 justify-center bg-emerald-600 hover:bg-emerald-700 text-white font-bold flex items-center gap-1.5 shadow-sm">
                    <i data-lucide="shopping-bag" class="w-3.5 h-3.5"></i>
                    <span>Beli Sekarang (PjBL)</span>
                  </button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }
  }

  // Tab: Bursa Kerja Khusus (BKK) Alumni Sekolah Mitra
  const bkkContainer = document.getElementById('tab-bkk-content');
  if (bkkContainer && window.VokasiStorage && window.VokasiStorage.getJobs) {
    const activeJobs = window.VokasiStorage.getJobs().filter(j => j.status === 'active');

    bkkContainer.innerHTML = `
      <div class="space-y-6">
        <div class="p-5 rounded-2xl bg-gradient-to-r from-navy-900 to-blue-900 text-white flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <span class="text-[10px] font-bold text-amber-300 uppercase tracking-wider block mb-1">SMK Mitra Terverifikasi • Penyaluran Lulusan</span>
            <h3 class="text-lg font-bold text-white">Bursa Kerja Khusus (BKK) ${currentSchool.name}</h3>
            <p class="text-xs text-slate-200 max-w-2xl">
              Siswa tingkat akhir & alumni ${currentSchool.name} berhak melamar ke seluruh lowongan perusahaan mitra DUDI di bawah ini secara langsung dan gratis.
            </p>
          </div>
          <a href="jobs.html" class="btn-accent text-xs py-2 px-4 shrink-0">
            <i data-lucide="briefcase" class="w-4 h-4"></i>
            <span>Buka Portal BKK Lengkap</span>
          </a>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          ${activeJobs.slice(0, 6).map(job => `
            <div class="editorial-card flex flex-col justify-between h-full bg-white p-5 border border-slate-200 rounded-2xl">
              <div class="space-y-3">
                <div class="flex items-center gap-3">
                  <img src="${job.companyLogo}" alt="${job.companyName}" class="w-10 h-10 rounded-xl object-cover border border-slate-200 bg-slate-50 shrink-0">
                  <div class="min-w-0">
                    <div class="text-xs font-bold text-slate-900 truncate">${job.companyName}</div>
                    <div class="text-[11px] text-slate-500 truncate">${job.location}</div>
                  </div>
                </div>
                <h4 class="text-sm font-extrabold text-slate-900 leading-snug">${job.title}</h4>
                <p class="text-xs text-slate-600 line-clamp-2">${job.description}</p>
                <div class="flex flex-wrap gap-1.5">
                  ${(job.targetMajors || []).slice(0, 2).map(m => `<span class="px-2 py-0.5 rounded bg-blue-50 text-blue-700 text-[10px] font-semibold">${m}</span>`).join('')}
                </div>
                <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
                  <span class="font-bold text-emerald-700 font-mono text-[11px]">${job.salaryRange}</span>
                  <span class="text-[11px] font-semibold text-slate-700">Kuota: ${job.quota}</span>
                </div>
              </div>
              <div class="pt-4 mt-4 border-t border-slate-100 flex items-center gap-2">
                <button type="button" onclick="window.openJobDetailModal('${job.id}')" class="flex-1 btn-secondary text-xs py-2 justify-center">Detail</button>
                <button type="button" onclick="window.openJobApplyModal('${job.id}', '${currentSchool.id}')" class="flex-1 btn-primary text-xs py-2 justify-center bg-blue-600 hover:bg-blue-700 text-white font-bold">Lamar via BKK</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  // Tab 5: Prestasi Sekolah Ini
  const schoolAchContainer = document.getElementById('tab-achievements-content');
  if (schoolAchContainer && window.VokasiStorage) {
    const achs = window.VokasiStorage.getAchievements().filter(a => a.schoolId === currentSchool.id);
    if (achs.length === 0) {
      schoolAchContainer.innerHTML = `
        <div class="text-center py-12 bg-white rounded-2xl border border-slate-200 p-8">
          <i data-lucide="award" class="w-10 h-10 text-slate-300 mx-auto mb-2"></i>
          <p class="text-xs text-slate-500">Belum ada rekor prestasi yang dicatatkan.</p>
        </div>
      `;
    } else {
      schoolAchContainer.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          ${achs.map(ach => `
            <div class="editorial-card p-6 bg-white flex items-start gap-4">
              <div class="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center shrink-0">
                <i data-lucide="trophy" class="w-6 h-6"></i>
              </div>
              <div>
                <span class="institutional-badge-gold text-[10px] mb-1.5">${ach.level} • ${ach.year}</span>
                <h4 class="text-base font-bold text-slate-900 leading-snug mb-1">${ach.title}</h4>
                <p class="text-xs text-slate-500 mb-2 font-medium">Peraih: ${ach.recipient}</p>
                <p class="text-xs text-slate-600 leading-relaxed">${ach.description}</p>
              </div>
            </div>
          `).join('')}
        </div>
      `;
    }
  }

  // Tab 6: Kontak & Lokasi
  const contactContainer = document.getElementById('tab-contact-content');
  if (contactContainer) {
    contactContainer.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div class="lg:col-span-6 space-y-4 bg-white p-7 rounded-2xl border border-slate-200 shadow-sm">
          <h4 class="text-base font-bold text-slate-900 mb-2">Sekretariat & Hubungan Industri</h4>
          <div class="space-y-3 text-xs text-slate-600">
            <div class="flex items-start gap-3">
              <div class="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <i data-lucide="map-pin" class="w-4 h-4"></i>
              </div>
              <div>
                <span class="font-bold text-slate-800 block">Alamat Kampus:</span>
                <span>${currentSchool.address}</span>
              </div>
            </div>

            <div class="flex items-start gap-3">
              <div class="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <i data-lucide="phone" class="w-4 h-4"></i>
              </div>
              <div>
                <span class="font-bold text-slate-800 block">Telepon / Fax:</span>
                <span>${currentSchool.phone}</span>
              </div>
            </div>

            <div class="flex items-start gap-3">
              <div class="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <i data-lucide="mail" class="w-4 h-4"></i>
              </div>
              <div>
                <span class="font-bold text-slate-800 block">Email Resmi:</span>
                <span class="font-mono text-blue-600">${currentSchool.email}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="lg:col-span-6 bg-white p-7 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center items-center text-center">
          <div class="w-14 h-14 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-3">
            <i data-lucide="map" class="w-7 h-7"></i>
          </div>
          <h4 class="text-base font-bold text-slate-900 mb-1">Peta Lokasi & Koordinat Geografis</h4>
          <p class="text-xs text-slate-500 max-w-sm mb-4">
            Terletak strategis di pusat sentra industri ${currentSchool.city}.
          </p>
          <a href="https://maps.google.com/?q=${encodeURIComponent(currentSchool.name + ' ' + currentSchool.address)}" target="_blank" rel="noopener noreferrer" class="btn-primary text-xs py-2 px-4">
            <i data-lucide="external-link" class="w-4 h-4"></i>
            Buka di Google Maps
          </a>
        </div>
      </div>
    `;
  }

  if (window.lucide) window.lucide.createIcons();
}

// Setup Tab Switching behavior
function setupTabSwitching() {
  const tabButtons = document.querySelectorAll('.nav-tab-button');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');

      // Update buttons
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Update panels
      tabPanels.forEach(panel => {
        if (panel.id === `tab-${targetTab}`) {
          panel.classList.remove('hidden');
        } else {
          panel.classList.add('hidden');
        }
      });

      if (window.lucide) window.lucide.createIcons();
    });
  });
}
