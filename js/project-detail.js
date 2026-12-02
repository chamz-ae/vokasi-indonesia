/**
 * VOKASI INDONESIA - PROJECT DETAIL & CASE STUDY CONTROLLER
 * Menampilkan studi kasus mendalam dari karya siswa: Latar belakang masalah,
 * solusi, metodologi pengerjaan, spesifikasi teknis, TRL, galeri lightbox, dan navigasi antarproyek.
 */

let currentProject = null;
let allProjects = [];

document.addEventListener('DOMContentLoaded', () => {
  if (!window.VokasiStorage) return;

  allProjects = window.VokasiStorage.getProjects();
  const urlParams = new URLSearchParams(window.location.search);
  const projectId = urlParams.get('id') || 'proj-smart-irrigation';

  currentProject = window.VokasiStorage.getProjectById(projectId);
  if (!currentProject) {
    currentProject = allProjects[0];
  }

  if (currentProject) {
    renderProjectDetail();
    renderGallery();
    renderPrevNextNavigation();
  }
});

function renderProjectDetail() {
  document.title = `${currentProject.title} — Karya Siswa | Vokasi Indonesia`;

  // Breadcrumb
  const breadcrumbTitle = document.getElementById('breadcrumb-title');
  if (breadcrumbTitle) breadcrumbTitle.textContent = currentProject.title;

  // Title & Header info
  const titleEl = document.getElementById('project-title');
  if (titleEl) titleEl.textContent = currentProject.title;

  const catEl = document.getElementById('project-category');
  if (catEl) catEl.textContent = currentProject.category;

  const yearEl = document.getElementById('project-year');
  if (yearEl) yearEl.textContent = `Tahun ${currentProject.year}`;

  const trlEl = document.getElementById('project-trl');
  if (trlEl) trlEl.textContent = currentProject.trlLevel || 'TRL 7 - Prototipe Teruji di Lingkungan Riil';

  // Team & Mentor
  const teamEl = document.getElementById('project-team');
  if (teamEl) teamEl.textContent = currentProject.team;

  const mentorEl = document.getElementById('project-mentor');
  if (mentorEl) mentorEl.textContent = currentProject.mentor || 'Guru Pembimbing Kejuruan';

  // School Link & Info
  const schoolEl = document.getElementById('project-school');
  if (schoolEl) {
    schoolEl.textContent = currentProject.schoolName;
    schoolEl.href = `school-detail.html?id=${currentProject.schoolId}`;
  }

  // Cover Image
  const coverImg = document.getElementById('project-cover-image');
  if (coverImg) {
    coverImg.src = currentProject.coverImage;
    coverImg.alt = currentProject.title;
  }

  // Problem & Solution
  const problemEl = document.getElementById('project-problem');
  if (problemEl) problemEl.textContent = currentProject.problem || currentProject.shortDesc;

  const solutionEl = document.getElementById('project-solution');
  if (solutionEl) solutionEl.textContent = currentProject.solution || currentProject.shortDesc;

  // Process & Methodology
  const processEl = document.getElementById('project-process');
  if (processEl) {
    const steps = (currentProject.process || '').split('\n').filter(s => s.trim() !== '');
    if (steps.length > 0) {
      processEl.innerHTML = steps.map(step => `
        <div class="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
          <div class="w-6 h-6 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
            <i data-lucide="check" class="w-3.5 h-3.5"></i>
          </div>
          <span class="text-xs sm:text-sm text-slate-700 leading-relaxed">${step}</span>
        </div>
      `).join('');
    } else {
      processEl.textContent = currentProject.process || 'Metodologi perancangan bertahap sesuai siklus rekayasa teknik (design, prototype, test, iterate).';
    }
  }

  // Tech Stack Pills
  const techEl = document.getElementById('project-tech-stack');
  if (techEl) {
    techEl.innerHTML = (currentProject.techStack || []).map(tech => `
      <span class="px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-slate-100 text-slate-800 border border-slate-200">
        ${tech}
      </span>
    `).join('');
  }

  // Results & Specs
  const resultsEl = document.getElementById('project-results');
  if (resultsEl) resultsEl.textContent = currentProject.results || 'Telah lolos uji fungsionalitas dan toleransi batas operasional standar industri.';

  // Impact
  const impactEl = document.getElementById('project-impact');
  if (impactEl) impactEl.textContent = currentProject.impact || 'Mendukung efisiensi operasional dan memberikan solusi praktis bagi masyarakat lokal.';

  // EduCommerce Widget Hydration
  let matchedProduct = null;
  if (window.VokasiStorage && window.VokasiStorage.getProducts) {
    const products = window.VokasiStorage.getProducts();
    matchedProduct = products.find(p => p.schoolId === currentProject.schoolId) || products[0];
  }

  window.activeWidgetProductId = matchedProduct ? matchedProduct.id : 'prod-01';

  const wTitle = document.getElementById('widget-product-title');
  const wDesc = document.getElementById('widget-product-desc');
  const wPrice = document.getElementById('widget-product-price');
  const wStock = document.getElementById('widget-product-stock');

  if (matchedProduct) {
    if (wTitle) wTitle.textContent = matchedProduct.name;
    if (wDesc) wDesc.textContent = `Dihasilkan oleh ${matchedProduct.studentName} di Teaching Factory ${matchedProduct.schoolName}.`;
    if (wPrice) wPrice.textContent = 'Rp ' + Number(matchedProduct.price).toLocaleString('id-ID');
    if (wStock) wStock.textContent = `Stok: ${matchedProduct.stock} pcs`;
  }

  window.handleWidgetBuyClick = () => {
    if (window.openEduCommerceCheckoutModal) {
      window.openEduCommerceCheckoutModal(window.activeWidgetProductId);
    }
  };

  if (window.lucide) window.lucide.createIcons();
}

function renderGallery() {
  const container = document.getElementById('project-gallery-container');
  if (!container) return;

  const gallery = currentProject.gallery || [currentProject.coverImage];

  container.innerHTML = gallery.map((imgSrc, idx) => `
    <div class="rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 relative group cursor-pointer h-48 sm:h-56" onclick="window.openLightbox('${imgSrc}', 'Dokumentasi Proyek: ${currentProject.title.replace(/'/g, "\\'")} - Foto ${idx + 1}')">
      <img src="${imgSrc}" alt="Dokumentasi ${idx + 1}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500">
      <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center text-white">
        <div class="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
          <i data-lucide="zoom-in" class="w-5 h-5"></i>
        </div>
      </div>
    </div>
  `).join('');

  if (window.lucide) window.lucide.createIcons();
}

function renderPrevNextNavigation() {
  const currentIndex = allProjects.findIndex(p => p.id === currentProject.id);
  const prevProject = currentIndex > 0 ? allProjects[currentIndex - 1] : allProjects[allProjects.length - 1];
  const nextProject = currentIndex < allProjects.length - 1 ? allProjects[currentIndex + 1] : allProjects[0];

  const prevLink = document.getElementById('prev-project-link');
  const nextLink = document.getElementById('next-project-link');

  if (prevLink && prevProject) {
    prevLink.href = `project-detail.html?id=${prevProject.id}`;
    prevLink.querySelector('.nav-proj-title').textContent = prevProject.title;
  }

  if (nextLink && nextProject) {
    nextLink.href = `project-detail.html?id=${nextProject.id}`;
    nextLink.querySelector('.nav-proj-title').textContent = nextProject.title;
  }
}
