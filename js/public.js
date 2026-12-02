/**
 * VOKASI INDONESIA - PUBLIC HOMEPAGE CONTROLLER
 * Menghubungkan data dinamis dari storage ke elemen beranda (Sekolah Unggulan, Karya Pilihan, EduCommerce, Kategori, Provinsi)
 */

document.addEventListener('DOMContentLoaded', () => {
  renderFeaturedSchools();
  renderFeaturedProjects();
  renderHomepageEduCommerce();
  renderHomepageJobs();
  renderProvincePills();
  renderHomepageAchievements();
});

// Render Featured Schools on Homepage
function renderFeaturedSchools() {
  const container = document.getElementById('featured-schools-grid');
  if (!container || !window.VokasiStorage) return;

  const schools = window.VokasiStorage.getSchools().filter(s => s.featured).slice(0, 4);

  container.innerHTML = schools.map(school => `
    <div class="editorial-card group">
      <div class="relative h-48 overflow-hidden bg-slate-900">
        <img src="${school.cover}" alt="${school.name}" class="img-editorial">
        <div class="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/20"></div>
        <div class="absolute top-3 left-3 flex items-center gap-1.5 bg-blue-600/90 text-white text-[11px] font-semibold px-2.5 py-1 rounded-full backdrop-blur-sm">
          <i data-lucide="shield-check" class="w-3.5 h-3.5"></i>
          <span>Pusat Keunggulan</span>
        </div>
        <div class="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
          <span class="flex items-center gap-1">
            <i data-lucide="map-pin" class="w-3.5 h-3.5 text-amber-400"></i>
            ${school.city}, ${school.province}
          </span>
          <span class="bg-black/40 px-2 py-0.5 rounded text-[11px] border border-white/20">Akreditasi ${school.accreditation.split(' ')[0]}</span>
        </div>
      </div>

      <div class="p-5">
        <div class="flex items-start gap-3 mb-3">
          <img src="${school.logo}" alt="Logo ${school.name}" class="w-12 h-12 rounded-lg object-cover border border-slate-200 shrink-0">
          <div>
            <h3 class="text-base font-bold text-slate-900 group-hover:text-blue-600 transition leading-snug">
              ${school.name}
            </h3>
            <p class="text-xs text-slate-500 font-mono mt-0.5">NPSN: ${school.npsn}</p>
          </div>
        </div>

        <p class="text-xs text-slate-600 line-clamp-2 mb-4 leading-relaxed">
          ${school.bio}
        </p>

        <div class="flex items-center justify-between pt-3 border-t border-slate-100 text-xs">
          <div class="flex items-center gap-3 text-slate-500">
            <span class="flex items-center gap-1"><i data-lucide="lightbulb" class="w-3.5 h-3.5 text-blue-600"></i> ${school.stats.projectsCount} Karya</span>
            <span class="flex items-center gap-1"><i data-lucide="award" class="w-3.5 h-3.5 text-amber-500"></i> ${school.stats.achievementsCount} Prestasi</span>
          </div>
          <a href="pages/school-detail.html?id=${school.id}" class="text-blue-600 font-semibold hover:text-blue-800 flex items-center gap-1 transition">
            Lihat Profil <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
          </a>
        </div>
      </div>
    </div>
  `).join('');

  if (window.lucide) window.lucide.createIcons();
}

// Render Featured Projects on Homepage
function renderFeaturedProjects() {
  const container = document.getElementById('featured-projects-grid');
  if (!container || !window.VokasiStorage) return;

  const projects = window.VokasiStorage.getProjects().filter(p => p.status === 'published').slice(0, 6);

  container.innerHTML = projects.map(proj => `
    <div class="editorial-card group flex flex-col h-full">
      <div class="relative h-52 overflow-hidden bg-slate-900">
        <img src="${proj.coverImage}" alt="${proj.title}" class="img-editorial">
        <div class="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/20"></div>
        <div class="absolute top-3 left-3 bg-slate-900/80 text-white text-[11px] font-medium px-2.5 py-1 rounded-full backdrop-blur-sm border border-white/20">
          ${proj.category}
        </div>
        <div class="absolute bottom-3 left-3 right-3 text-white">
          <span class="text-[11px] text-amber-300 font-medium block mb-0.5">${proj.schoolName}</span>
          <h4 class="text-sm font-bold text-white line-clamp-1 leading-snug">${proj.title}</h4>
        </div>
      </div>

      <div class="p-5 flex-1 flex flex-col justify-between">
        <div>
          <p class="text-xs text-slate-600 line-clamp-2 mb-3 leading-relaxed">
            ${proj.shortDesc}
          </p>

          <div class="flex flex-wrap gap-1.5 mb-4">
            ${proj.techStack.slice(0, 3).map(tech => `
              <span class="text-[11px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-mono">${tech}</span>
            `).join('')}
            ${proj.techStack.length > 3 ? `<span class="text-[11px] text-slate-400 self-center">+${proj.techStack.length - 3}</span>` : ''}
          </div>
        </div>

        <div class="flex items-center justify-between pt-3 border-t border-slate-100 text-xs">
          <span class="text-slate-500 font-medium">Tim: ${proj.team.split('(')[0]}</span>
          <a href="pages/project-detail.html?id=${proj.id}" class="text-blue-600 font-semibold hover:text-blue-800 flex items-center gap-1 transition">
            Detail Karya <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i>
          </a>
        </div>
      </div>
    </div>
  `).join('');

  if (window.lucide) window.lucide.createIcons();
}

// Render EduCommerce Showcase on Homepage (Teaching Factory & Multi-Toko Siswa)
function renderHomepageEduCommerce() {
  const container = document.getElementById('homepage-educommerce-grid');
  if (!container || !window.VokasiStorage) return;

  const products = window.VokasiStorage.getProducts().slice(0, 4);
  const formatRp = (num) => 'Rp ' + Number(num).toLocaleString('id-ID');

  container.innerHTML = products.map(prod => `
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
            <span class="text-[10px] text-slate-300 block">${prod.schoolName}</span>
            <span class="text-xs text-emerald-300 font-semibold">Karya: ${prod.studentName || prod.studentCreator || 'Siswa TEFA'}</span>
          </div>
        </div>

        <div class="p-4 space-y-2">
          <h4 class="text-sm font-bold text-slate-900 group-hover:text-emerald-700 transition line-clamp-2 leading-snug">
            ${prod.name || prod.title}
          </h4>
          <p class="text-xs text-slate-500 line-clamp-2 leading-relaxed">
            ${prod.description}
          </p>
          <div class="pt-2 flex items-baseline justify-between border-t border-slate-100">
            <div>
              <span class="text-[10px] text-slate-400 block uppercase font-bold">Harga Produk:</span>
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

      <div class="p-4 pt-0">
        <button type="button" onclick="openEduCommerceCheckoutModal('${prod.id}')" class="w-full btn-primary text-xs py-2 justify-center bg-emerald-600 hover:bg-emerald-700 text-white font-bold flex items-center gap-1.5 shadow-sm">
          <i data-lucide="shopping-bag" class="w-3.5 h-3.5"></i>
          <span>Pesan Sekarang (TEFA)</span>
        </button>
      </div>
    </div>
  `).join('');

  if (window.lucide) window.lucide.createIcons();
}

// Render Bursa Kerja Khusus (BKK) Jobs Showcase on Homepage
function renderHomepageJobs() {
  const container = document.getElementById('homepage-jobs-grid');
  if (!container || !window.VokasiStorage || !window.VokasiStorage.getJobs) return;

  const jobs = window.VokasiStorage.getJobs().filter(j => j.status === 'active').slice(0, 3);

  container.innerHTML = jobs.map(job => `
    <div class="editorial-card group flex flex-col justify-between h-full bg-white border border-slate-200 rounded-2xl p-5 hover:border-blue-400 transition shadow-sm">
      <div class="space-y-3">
        <div class="flex items-start justify-between gap-3">
          <div class="flex items-center gap-3 min-w-0">
            <img src="${job.companyLogo}" alt="${job.companyName}" class="w-10 h-10 rounded-xl object-cover border border-slate-200 shrink-0 bg-slate-50">
            <div class="min-w-0">
              <div class="text-xs font-bold text-slate-900 truncate">${job.companyName}</div>
              <div class="text-[11px] text-slate-500 truncate">${job.location}</div>
            </div>
          </div>
          <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200 shrink-0">
            SMK Mitra
          </span>
        </div>

        <div>
          <h4 class="text-sm font-extrabold text-slate-900 group-hover:text-blue-600 transition line-clamp-2 leading-snug">
            ${job.title}
          </h4>
          <p class="text-xs text-slate-500 line-clamp-2 mt-1 leading-relaxed">
            ${job.description}
          </p>
        </div>

        <div class="flex flex-wrap gap-1.5">
          ${(job.targetMajors || []).slice(0, 2).map(m => `
            <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-semibold">${m}</span>
          `).join('')}
        </div>

        <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between text-xs">
          <span class="font-bold text-emerald-700 font-mono text-[11px]">${job.salaryRange}</span>
          <span class="text-[11px] font-semibold text-slate-700">Kuota: ${job.quota} org</span>
        </div>
      </div>

      <div class="pt-4 mt-4 border-t border-slate-100 flex items-center gap-2">
        <button type="button" onclick="openJobDetailModal('${job.id}')" class="flex-1 btn-secondary text-xs py-2 justify-center">
          Detail
        </button>
        <button type="button" onclick="openJobApplyModal('${job.id}')" class="flex-1 btn-primary text-xs py-2 justify-center bg-blue-600 hover:bg-blue-700 text-white font-bold">
          Lamar Sekarang
        </button>
      </div>
    </div>
  `).join('');

  if (window.lucide) window.lucide.createIcons();
}

// Render Province Pills on Homepage
function renderProvincePills() {
  const container = document.getElementById('province-pills-container');
  if (!container || !window.VokasiStorage) return;

  const provinces = window.VokasiStorage.getProvinces().filter(p => p.name !== 'Semua Provinsi').slice(0, 8);

  container.innerHTML = provinces.map(prov => `
    <a href="pages/directory.html?province=${encodeURIComponent(prov.name)}" class="flex items-center justify-between p-3.5 bg-white border border-slate-200 rounded-xl hover:border-blue-500 hover:shadow-md transition group">
      <div class="flex items-center gap-2.5">
        <div class="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition">
          <i data-lucide="map-pin" class="w-4 h-4"></i>
        </div>
        <div>
          <span class="text-xs font-bold text-slate-800 block">${prov.name}</span>
          <span class="text-[11px] text-slate-500">${prov.count.toLocaleString('id-ID')} Sekolah</span>
        </div>
      </div>
      <i data-lucide="chevron-right" class="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition"></i>
    </a>
  `).join('');

  if (window.lucide) window.lucide.createIcons();
}

// Render Achievements on Homepage
function renderHomepageAchievements() {
  const container = document.getElementById('homepage-achievements-grid');
  if (!container || !window.VokasiStorage) return;

  const achievements = window.VokasiStorage.getAchievements().slice(0, 3);

  container.innerHTML = achievements.map(ach => `
    <div class="editorial-card p-5 flex flex-col justify-between">
      <div class="flex items-start gap-4">
        <div class="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center shrink-0">
          <i data-lucide="trophy" class="w-6 h-6"></i>
        </div>
        <div>
          <span class="institutional-badge-gold text-[10px] mb-1.5">${ach.level} • ${ach.year}</span>
          <h4 class="text-sm font-bold text-slate-900 leading-snug mb-1">${ach.title}</h4>
          <p class="text-xs text-slate-500 mb-2">${ach.schoolName} — ${ach.recipient}</p>
          <p class="text-xs text-slate-600 leading-relaxed">${ach.description}</p>
        </div>
      </div>
    </div>
  `).join('');

  if (window.lucide) window.lucide.createIcons();
}
