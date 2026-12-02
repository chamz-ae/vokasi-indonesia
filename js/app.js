/**
 * VOKASI INDONESIA - GLOBAL APP CONTROLLER
 * Menyediakan utilitas UI: Toasts, Modals, Lightbox, Animated Counters, dan Lucide Icons
 */

// Toast System
function showToast(message, type = 'info', duration = 3500) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast-item ${type}`;

  let iconName = 'info';
  if (type === 'success') iconName = 'check-circle';
  if (type === 'error') iconName = 'alert-triangle';
  if (type === 'warning') iconName = 'alert-circle';

  toast.innerHTML = `
    <i data-lucide="${iconName}" style="width: 20px; height: 20px; flex-shrink: 0;"></i>
    <span style="flex: 1;">${message}</span>
  `;

  container.appendChild(toast);
  if (window.lucide) window.lucide.createIcons();

  // Animate in
  setTimeout(() => toast.classList.add('show'), 10);

  // Auto remove
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 250);
  }, duration);
}

// Global Modal Popup Alert System (Replaces plain JS alerts for all CRUD actions)
function showModalAlert({ title, message, type = 'success', details = '', buttonText = 'Tutup', onAction = null }) {
  let modal = document.getElementById('global-alert-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'global-alert-modal';
    modal.className = 'modal-backdrop';
    document.body.appendChild(modal);
  }

  let iconName = 'check-circle-2';
  let iconBg = '#ECFDF5';
  let iconColor = '#059669';
  let iconBorder = '#A7F3D0';

  if (type === 'error') {
    iconName = 'alert-octagon';
    iconBg = '#FEF2F2';
    iconColor = '#DC2626';
    iconBorder = '#FECACA';
  } else if (type === 'warning') {
    iconName = 'alert-triangle';
    iconBg = '#FFFBEB';
    iconColor = '#D97706';
    iconBorder = '#FDE68A';
  } else if (type === 'info') {
    iconName = 'info';
    iconBg = '#EFF6FF';
    iconColor = '#2563EB';
    iconBorder = '#BFDBFE';
  }

  modal.innerHTML = `
    <div class="modal-container" style="max-width: 480px; border-radius: 1.25rem;">
      <div class="modal-body" style="padding: 2rem; text-align: center;">
        <div style="width: 58px; height: 58px; margin: 0 auto 1.25rem; border-radius: 50%; background: ${iconBg}; border: 2px solid ${iconBorder}; display: flex; align-items: center; justify-content: center; color: ${iconColor};">
          <i data-lucide="${iconName}" style="width: 30px; height: 30px;"></i>
        </div>
        <h3 style="font-size: 1.25rem; font-weight: 800; color: #0F172A; margin-bottom: 0.5rem; font-family: var(--font-heading);">${title}</h3>
        <p style="font-size: 0.875rem; color: #475569; line-height: 1.6; margin-bottom: 1.25rem;">${message}</p>
        ${details ? `<div style="text-align: left; background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 0.75rem; padding: 0.875rem 1rem; margin-bottom: 1.5rem; font-size: 0.8125rem; color: #334155;">${details}</div>` : ''}
        <button id="global-alert-close-btn" class="btn-primary" style="width: 100%; justify-content: center; padding: 0.75rem 1.25rem; font-weight: 700;">
          ${buttonText}
        </button>
      </div>
    </div>
  `;

  modal.classList.add('active');
  if (window.lucide) window.lucide.createIcons();

  const closeBtn = modal.querySelector('#global-alert-close-btn');
  const closeAlert = () => {
    modal.classList.remove('active');
    if (typeof onAction === 'function') onAction();
  };

  closeBtn.onclick = closeAlert;
  modal.onclick = (e) => {
    if (e.target === modal) closeAlert();
  };
}
window.showModalAlert = showModalAlert;

// Global Confirmation Dialog
function showConfirmDialog({ title, message, details = '', confirmText = 'Konfirmasi', cancelText = 'Batal', onConfirm, isDanger = false }) {
  let modal = document.getElementById('confirm-dialog-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'confirm-dialog-modal';
    modal.className = 'modal-backdrop';
    document.body.appendChild(modal);
  }

  modal.innerHTML = `
    <div class="modal-container" style="max-width: 460px; border-radius: 1.25rem;">
      <div class="modal-body" style="padding: 2rem; text-align: center;">
        <div style="width: 58px; height: 58px; margin: 0 auto 1.25rem; border-radius: 50%; background: ${isDanger ? '#FEE2E2' : '#EFF6FF'}; border: 2px solid ${isDanger ? '#FECACA' : '#BFDBFE'}; display: flex; align-items: center; justify-content: center; color: ${isDanger ? '#DC2626' : '#2563EB'};">
          <i data-lucide="${isDanger ? 'trash-2' : 'help-circle'}" style="width: 30px; height: 30px;"></i>
        </div>
        <h3 style="font-size: 1.25rem; font-weight: 800; color: #0F172A; margin-bottom: 0.5rem; font-family: var(--font-heading);">${title}</h3>
        <p style="font-size: 0.875rem; color: #475569; margin-bottom: 1.25rem; line-height: 1.5;">${message}</p>
        ${details ? `<div style="text-align: left; background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 0.75rem; padding: 0.875rem 1rem; margin-bottom: 1.5rem; font-size: 0.8125rem; color: #334155;">${details}</div>` : ''}
        <div style="display: flex; gap: 0.75rem; justify-content: center;">
          <button id="confirm-cancel-btn" class="btn-secondary" style="flex: 1; padding: 0.7rem 1rem; font-weight: 600;">${cancelText}</button>
          <button id="confirm-ok-btn" class="${isDanger ? 'btn-primary' : 'btn-accent'}" style="flex: 1; padding: 0.7rem 1rem; font-weight: 700; ${isDanger ? 'background: #DC2626;' : ''}">${confirmText}</button>
        </div>
      </div>
    </div>
  `;

  modal.classList.add('active');
  if (window.lucide) window.lucide.createIcons();

  const cancelBtn = modal.querySelector('#confirm-cancel-btn');
  const okBtn = modal.querySelector('#confirm-ok-btn');

  const closeDialog = () => {
    modal.classList.remove('active');
  };

  cancelBtn.onclick = closeDialog;
  modal.onclick = (e) => {
    if (e.target === modal) closeDialog();
  };

  okBtn.onclick = () => {
    closeDialog();
    if (typeof onConfirm === 'function') onConfirm();
  };
}
window.showConfirmDialog = showConfirmDialog;
window.showModalConfirm = showConfirmDialog;

// Lightbox Viewer
function openLightbox(imageSrc, caption = '') {
  let lightbox = document.getElementById('global-lightbox');
  if (!lightbox) {
    lightbox = document.createElement('div');
    lightbox.id = 'global-lightbox';
    lightbox.className = 'lightbox-modal';
    lightbox.innerHTML = `
      <button class="lightbox-close" id="lightbox-close-btn" aria-label="Tutup Preview">
        <i data-lucide="x" style="width: 24px; height: 24px;"></i>
      </button>
      <div style="text-align: center; max-width: 90vw;">
        <img class="lightbox-img" id="lightbox-img" src="" alt="Preview Gambar">
        <p id="lightbox-caption" style="color: #E2E8F0; margin-top: 1rem; font-size: 0.9375rem;"></p>
      </div>
    `;
    document.body.appendChild(lightbox);
  }

  const imgEl = lightbox.querySelector('#lightbox-img');
  const capEl = lightbox.querySelector('#lightbox-caption');
  imgEl.src = imageSrc;
  capEl.textContent = caption;

  lightbox.classList.add('active');
  if (window.lucide) window.lucide.createIcons();

  const closeBtn = lightbox.querySelector('#lightbox-close-btn');
  const close = () => lightbox.classList.remove('active');

  closeBtn.onclick = close;
  lightbox.onclick = (e) => {
    if (e.target === lightbox) close();
  };
}

// Animated Viewport Counters
function initAnimatedCounters() {
  const counters = document.querySelectorAll('[data-counter-target]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-counter-target'), 10) || 0;
        const prefix = el.getAttribute('data-counter-prefix') || '';
        const suffix = el.getAttribute('data-counter-suffix') || '';
        const duration = 1600;
        const startTime = performance.now();

        function updateCounter(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          // Ease out cubic
          const easeProgress = 1 - Math.pow(1 - progress, 3);
          const currentVal = Math.floor(easeProgress * target);
          el.textContent = `${prefix}${currentVal.toLocaleString('id-ID')}${suffix}`;

          if (progress < 1) {
            requestAnimationFrame(updateCounter);
          } else {
            el.textContent = `${prefix}${target.toLocaleString('id-ID')}${suffix}`;
          }
        }

        requestAnimationFrame(updateCounter);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.2 });

  counters.forEach(c => observer.observe(c));
}

// Update Active Auth State in Navigation
function updateNavAuthState() {
  const currentUser = window.VokasiStorage ? window.VokasiStorage.getCurrentUser() : null;
  const userSlot = document.getElementById('nav-user-slot');
  if (!userSlot) return;

  // Determine relative path depth
  const isPagesDir = window.location.pathname.includes('/pages/');
  const loginPath = isPagesDir ? 'login.html' : 'pages/login.html';
  const ownerPath = isPagesDir ? 'owner-dashboard.html' : 'pages/owner-dashboard.html';
  const adminPath = isPagesDir ? 'admin-dashboard.html' : 'pages/admin-dashboard.html';

  if (currentUser) {
    const isOwner = currentUser.role === 'owner';
    const targetDashboard = isOwner ? ownerPath : adminPath;
    const badgeBg = isOwner ? 'bg-blue-900/10 text-blue-800 border-blue-200' : 'bg-amber-900/10 text-amber-800 border-amber-300';
    const roleLabel = isOwner ? 'Owner Sekolah' : 'Admin Nasional';

    userSlot.innerHTML = `
      <div class="flex items-center gap-2">
        <a href="${targetDashboard}" class="inline-flex items-center gap-2 text-xs font-semibold py-1.5 px-3 rounded-full border ${badgeBg} hover:opacity-90 transition">
          <span class="w-2 h-2 rounded-full ${isOwner ? 'bg-blue-600' : 'bg-amber-500'}"></span>
          <span>${roleLabel}</span>
          <i data-lucide="layout-dashboard" class="w-3.5 h-3.5"></i>
        </a>
        <button id="nav-logout-btn" title="Keluar dari sesi" class="text-xs text-slate-500 hover:text-red-600 transition p-1">
          <i data-lucide="log-out" class="w-4 h-4"></i>
        </button>
      </div>
    `;

    const logoutBtn = userSlot.querySelector('#nav-logout-btn');
    if (logoutBtn) {
      logoutBtn.onclick = () => {
        showConfirmDialog({
          title: 'Konfirmasi Keluar',
          message: 'Apakah Anda yakin ingin mengakhiri sesi simulasi?',
          confirmText: 'Keluar',
          onConfirm: () => {
            window.VokasiStorage.logout();
            showToast('Sesi telah diakhiri.', 'info');
            setTimeout(() => {
              window.location.reload();
            }, 600);
          }
        });
      };
    }
  } else {
    userSlot.innerHTML = `
      <a href="${loginPath}" class="btn-primary text-xs py-2 px-3.5 sm:text-sm">
        <i data-lucide="log-in" class="w-4 h-4"></i>
        <span>Login Sekolah</span>
      </a>
    `;
  }

  if (window.lucide) window.lucide.createIcons();
}

// ================= EDUCOMMERCE GLOBAL CHECKOUT & INVOICE SYSTEM =================
function openEduCommerceCheckoutModal(productId, initialQty = 1) {
  if (!window.VokasiStorage) return;
  const product = window.VokasiStorage.getProductById(productId);
  if (!product) {
    if (window.showToast) window.showToast('Produk tidak ditemukan.', 'error');
    return;
  }

  let modal = document.getElementById('global-educommerce-checkout-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'global-educommerce-checkout-modal';
    modal.className = 'modal-backdrop';
    document.body.appendChild(modal);
  }

  let currentQty = Math.min(initialQty, product.stock > 0 ? product.stock : 1);
  let shippingCost = 0;
  let shippingMethod = 'Ambil di Sekolah (Pick-up di Bengkel/TEFA SMK)';
  let paymentMethod = 'QRIS Nasional Terintegrasi';

  const formatRp = (num) => 'Rp ' + Number(num).toLocaleString('id-ID');

  const updateCalculation = () => {
    const subtotal = product.price * currentQty;
    const total = subtotal + shippingCost;
    const subtotalEl = modal.querySelector('#checkout-subtotal');
    const shippingEl = modal.querySelector('#checkout-shipping');
    const totalEl = modal.querySelector('#checkout-total');
    const qtyValEl = modal.querySelector('#checkout-qty-val');

    if (subtotalEl) subtotalEl.textContent = formatRp(subtotal);
    if (shippingEl) shippingEl.textContent = shippingCost === 0 ? 'Gratis (Rp 0)' : formatRp(shippingCost);
    if (totalEl) totalEl.textContent = formatRp(total);
    if (qtyValEl) qtyValEl.textContent = currentQty;
  };

  modal.innerHTML = `
    <div class="modal-container" style="max-width: 580px; border-radius: 1.25rem;">
      <div class="modal-header">
        <div>
          <span class="text-[10px] font-bold text-emerald-600 uppercase tracking-wider block">EduCommerce Mandiri SMK • Teaching Factory</span>
          <h3 class="font-bold text-slate-900 text-lg">Pemesanan Produk Karya Siswa</h3>
        </div>
        <button type="button" onclick="closeEduCommerceCheckoutModal()" class="p-1 text-slate-400 hover:text-slate-800 rounded-lg">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>

      <form id="form-educommerce-checkout">
        <div class="modal-body space-y-4 max-h-[75vh] overflow-y-auto">
          
          <!-- Product Summary Card -->
          <div class="flex items-center gap-3.5 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <img src="${product.image}" alt="${product.name}" class="w-20 h-20 rounded-lg object-cover border border-slate-200 shrink-0">
            <div class="min-w-0 flex-1">
              <span class="institutional-badge text-[10px]">${product.storeCategory}</span>
              <h4 class="font-bold text-slate-900 text-sm truncate mt-0.5">${product.name}</h4>
              <p class="text-[11px] text-blue-600 font-medium">${product.schoolName} — ${product.studentName}</p>
              <div class="flex items-center justify-between mt-1.5">
                <span class="font-bold text-slate-900 text-sm">${formatRp(product.price)}</span>
                <span class="text-[11px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-semibold">Tersedia ${product.stock} pcs</span>
              </div>
            </div>
          </div>

          <!-- Quantity Selector -->
          <div class="flex items-center justify-between p-3 rounded-xl bg-white border border-slate-200">
            <span class="text-xs font-bold text-slate-800">Jumlah Pesanan:</span>
            <div class="flex items-center gap-2">
              <button type="button" id="btn-qty-minus" class="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 font-bold text-slate-700 flex items-center justify-center">-</button>
              <span id="checkout-qty-val" class="w-10 text-center font-bold text-slate-900 text-sm">${currentQty}</span>
              <button type="button" id="btn-qty-plus" class="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 font-bold text-slate-700 flex items-center justify-center">+</button>
            </div>
          </div>

          <!-- Buyer Details -->
          <div class="space-y-3 pt-1">
            <span class="text-xs font-bold text-slate-900 block">Identitas Pemesan:</span>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="text-[11px] font-semibold text-slate-600 block mb-1">Nama Lengkap</label>
                <input type="text" id="checkout-buyer-name" class="form-control text-xs" placeholder="Contoh: Dra. Nurul Hidayah" required>
              </div>
              <div>
                <label class="text-[11px] font-semibold text-slate-600 block mb-1">Nomor WhatsApp / HP</label>
                <input type="text" id="checkout-buyer-phone" class="form-control text-xs font-mono" placeholder="Contoh: 0812-xxxx-xxxx" required>
              </div>
            </div>
            <div>
              <label class="text-[11px] font-semibold text-slate-600 block mb-1">Status Pembeli</label>
              <select id="checkout-buyer-role" class="custom-select w-full text-xs">
                <option value="Guru / Tenaga Pendidik">Guru / Tenaga Pendidik</option>
                <option value="Wali Murid / Orang Tua">Wali Murid / Orang Tua</option>
                <option value="Masyarakat Umum">Masyarakat Umum</option>
                <option value="Mitra Industri / DUDI">Mitra Industri / DUDI</option>
              </select>
            </div>
          </div>

          <!-- Shipping Method -->
          <div class="space-y-2 pt-2 border-t border-slate-100">
            <span class="text-xs font-bold text-slate-900 block">Opsi Pengambilan / Pengiriman:</span>
            <label class="flex items-start gap-3 p-3 rounded-xl border border-slate-200 hover:border-blue-400 cursor-pointer bg-white transition">
              <input type="radio" name="shipping-option" value="pickup" checked class="mt-0.5 text-blue-600">
              <div class="text-xs">
                <span class="font-bold text-slate-900 block">Ambil di Sekolah (Pick-up Bengkel TEFA) — <span class="text-emerald-600 font-semibold">Gratis</span></span>
                <span class="text-slate-500 text-[11px] block mt-0.5">Ambil langsung di bengkel/teaching factory ${product.schoolName}.</span>
              </div>
            </label>
            <label class="flex items-start gap-3 p-3 rounded-xl border border-slate-200 hover:border-blue-400 cursor-pointer bg-white transition">
              <input type="radio" name="shipping-option" value="courier" class="mt-0.5 text-blue-600">
              <div class="text-xs">
                <span class="font-bold text-slate-900 block">Kurir Lokal / Ekspedisi — <span class="text-blue-600 font-semibold">Rp 15.000</span></span>
                <span class="text-slate-500 text-[11px] block mt-0.5">Dikirim ke alamat Anda melalui kurir logistik sekolah / ekspedisi rekanan.</span>
              </div>
            </label>
            <div id="checkout-address-container" class="hidden mt-2">
              <label class="text-[11px] font-semibold text-slate-600 block mb-1">Alamat Lengkap Pengiriman</label>
              <textarea id="checkout-shipping-address" class="form-control text-xs" rows="2" placeholder="Nama jalan, nomor rumah, RT/RW, kelurahan, kecamatan, kota..."></textarea>
            </div>
          </div>

          <!-- Payment Method -->
          <div class="space-y-2 pt-2 border-t border-slate-100">
            <span class="text-xs font-bold text-slate-900 block">Metode Pembayaran Aman:</span>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
              <label class="flex items-center gap-2 p-2.5 rounded-xl border border-slate-200 hover:border-emerald-500 cursor-pointer bg-white">
                <input type="radio" name="payment-method" value="QRIS Nasional Terintegrasi" checked class="text-emerald-600">
                <span class="font-semibold text-slate-800">QRIS Instan</span>
              </label>
              <label class="flex items-center gap-2 p-2.5 rounded-xl border border-slate-200 hover:border-blue-500 cursor-pointer bg-white">
                <input type="radio" name="payment-method" value="E-Wallet (OVO / DANA / GoPay)" class="text-blue-600">
                <span class="font-semibold text-slate-800">E-Wallet</span>
              </label>
              <label class="flex items-center gap-2 p-2.5 rounded-xl border border-slate-200 hover:border-indigo-500 cursor-pointer bg-white">
                <input type="radio" name="payment-method" value="Transfer Virtual Account" class="text-indigo-600">
                <span class="font-semibold text-slate-800">Virtual Account</span>
              </label>
            </div>
          </div>

          <!-- Summary Calculation Box -->
          <div class="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5 text-xs">
            <div class="flex justify-between text-slate-600">
              <span>Subtotal Produk:</span>
              <span id="checkout-subtotal" class="font-semibold text-slate-800">${formatRp(product.price * currentQty)}</span>
            </div>
            <div class="flex justify-between text-slate-600">
              <span>Ongkos Kirim:</span>
              <span id="checkout-shipping" class="font-semibold text-slate-800">Gratis (Rp 0)</span>
            </div>
            <div class="flex justify-between text-sm font-bold text-slate-900 pt-1.5 border-t border-slate-200">
              <span>Total Pembayaran:</span>
              <span id="checkout-total" class="text-emerald-700">${formatRp(product.price * currentQty)}</span>
            </div>
          </div>

        </div>

        <div class="modal-footer">
          <button type="button" onclick="closeEduCommerceCheckoutModal()" class="btn-secondary text-xs py-2 px-4">Batal</button>
          <button type="submit" class="btn-primary text-xs py-2 px-5 bg-emerald-600 hover:bg-emerald-700 text-white flex items-center gap-1.5">
            <i data-lucide="shield-check" class="w-4 h-4"></i>
            <span>Bayar & Terbitkan Pesanan</span>
          </button>
        </div>
      </form>
    </div>
  `;

  modal.classList.add('active');
  if (window.lucide) window.lucide.createIcons();

  const minusBtn = modal.querySelector('#btn-qty-minus');
  const plusBtn = modal.querySelector('#btn-qty-plus');
  const addressContainer = modal.querySelector('#checkout-address-container');
  const shippingRadios = modal.querySelectorAll('input[name="shipping-option"]');
  const paymentRadios = modal.querySelectorAll('input[name="payment-method"]');
  const form = modal.querySelector('#form-educommerce-checkout');

  minusBtn.onclick = () => {
    if (currentQty > 1) {
      currentQty--;
      updateCalculation();
    }
  };

  plusBtn.onclick = () => {
    if (currentQty < product.stock) {
      currentQty++;
      updateCalculation();
    } else {
      if (window.showToast) window.showToast(`Batas maksimal stok tersedia: ${product.stock}`, 'warning');
    }
  };

  shippingRadios.forEach(r => {
    r.onchange = () => {
      if (r.value === 'courier') {
        shippingCost = 15000;
        shippingMethod = 'Kurir Lokal / Ekspedisi (JNE/J&T)';
        addressContainer.classList.remove('hidden');
      } else {
        shippingCost = 0;
        shippingMethod = 'Ambil di Sekolah (Pick-up di Bengkel/TEFA SMK)';
        addressContainer.classList.add('hidden');
      }
      updateCalculation();
    };
  });

  paymentRadios.forEach(r => {
    r.onchange = () => {
      paymentMethod = r.value;
    };
  });

  form.onsubmit = (e) => {
    e.preventDefault();
    const buyerName = modal.querySelector('#checkout-buyer-name').value.trim();
    const buyerPhone = modal.querySelector('#checkout-buyer-phone').value.trim();
    const buyerRole = modal.querySelector('#checkout-buyer-role').value;
    const shippingAddress = shippingCost > 0 
      ? (modal.querySelector('#checkout-shipping-address').value.trim() || 'Alamat Belum Lengkap') 
      : `${product.schoolName} (Bengkel / Teaching Factory)`;

    const subtotal = product.price * currentQty;
    const totalAmount = subtotal + shippingCost;
    const orderNumber = `ORD-TEFA-${new Date().getFullYear()}-${String(Math.floor(100 + Math.random() * 900))}`;
    const dateStr = new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });

    const newOrder = {
      id: 'ord-' + Date.now(),
      orderNumber,
      date: dateStr,
      buyerName,
      buyerPhone,
      buyerRole,
      schoolId: product.schoolId,
      schoolName: product.schoolName,
      items: [
        { productId: product.id, name: product.name, qty: currentQty, price: product.price, storeCategory: product.storeCategory }
      ],
      subtotal,
      shippingCost,
      totalAmount,
      shippingMethod,
      shippingAddress,
      paymentMethod,
      paymentStatus: 'Lunas',
      orderStatus: shippingCost === 0 ? 'Siap Diambil di Sekolah' : 'Diproses di Bengkel TEFA',
      notes: `Pembelian produk ${product.name} melalui etalase digital EduCommerce Mandiri SMK.`
    };

    window.VokasiStorage.saveOrder(newOrder);
    closeEduCommerceCheckoutModal();

    // Trigger Success Notification & Open Invoice
    if (window.showModalAlert) {
      window.showModalAlert({
        title: 'Pesanan Berhasil Diterbitkan!',
        message: `Terima kasih! Pesanan ${orderNumber} telah terverifikasi LUNAS dan diteruskan langsung ke Teaching Factory ${product.schoolName}.`,
        type: 'success',
        details: `
          <div class="space-y-1 text-xs">
            <div><strong>Nomor Pesanan:</strong> <span class="font-mono text-emerald-700 font-bold">${orderNumber}</span></div>
            <div><strong>Produk:</strong> ${product.name} (${currentQty} pcs)</div>
            <div><strong>Total Pembayaran:</strong> ${formatRp(totalAmount)}</div>
            <div><strong>Metode:</strong> ${shippingMethod}</div>
          </div>
        `,
        buttonText: 'Lihat Nota / Invoice Digital',
        onAction: () => {
          openEduCommerceInvoiceModal(newOrder.id);
        }
      });
    } else {
      openEduCommerceInvoiceModal(newOrder.id);
    }

    // Refresh store if on projects page
    if (typeof window.refreshEduCommerceView === 'function') {
      window.refreshEduCommerceView();
    }
  };
}
window.openEduCommerceCheckoutModal = openEduCommerceCheckoutModal;

function closeEduCommerceCheckoutModal() {
  const modal = document.getElementById('global-educommerce-checkout-modal');
  if (modal) modal.classList.remove('active');
}
window.closeEduCommerceCheckoutModal = closeEduCommerceCheckoutModal;

// Global Invoice / Digital Receipt Modal
function openEduCommerceInvoiceModal(orderId) {
  if (!window.VokasiStorage) return;
  const order = window.VokasiStorage.getOrderById(orderId);
  if (!order) return;

  let modal = document.getElementById('global-educommerce-invoice-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'global-educommerce-invoice-modal';
    modal.className = 'modal-backdrop';
    document.body.appendChild(modal);
  }

  const formatRp = (num) => 'Rp ' + Number(num).toLocaleString('id-ID');

  modal.innerHTML = `
    <div class="modal-container" style="max-width: 620px; border-radius: 1.25rem;">
      <div class="modal-header">
        <div>
          <span class="text-[10px] font-bold text-emerald-600 uppercase tracking-wider block">Bukti Transaksi Resmi</span>
          <h3 class="font-bold text-slate-900 text-lg">Nota Digital EduCommerce SMK</h3>
        </div>
        <button type="button" onclick="closeEduCommerceInvoiceModal()" class="p-1 text-slate-400 hover:text-slate-800 rounded-lg">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>

      <div class="modal-body p-6 space-y-5 bg-white text-slate-800 max-h-[75vh] overflow-y-auto" id="invoice-print-area">
        
        <!-- Header Nota -->
        <div class="border-b-2 border-slate-900 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div class="flex items-center gap-2">
              <span class="font-heading font-black text-slate-900 text-base">EDUCOMMERCE VOKASI</span>
              <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">LUNAS</span>
            </div>
            <p class="text-xs text-slate-500 mt-0.5">Teaching Factory & Project-Based Learning (PjBL)</p>
          </div>
          <div class="text-right text-xs">
            <span class="font-mono font-bold text-slate-900 block">${order.orderNumber}</span>
            <span class="text-slate-500">${order.date}</span>
          </div>
        </div>

        <!-- Meta Pembeli & Penjual -->
        <div class="grid grid-cols-2 gap-4 text-xs">
          <div>
            <span class="text-[10px] uppercase font-bold text-slate-400 block mb-1">Penyelenggara TEFA:</span>
            <strong class="text-slate-900 block">${order.schoolName}</strong>
            <span class="text-slate-500">Unit Teaching Factory & Kewirausahaan Siswa</span>
          </div>
          <div>
            <span class="text-[10px] uppercase font-bold text-slate-400 block mb-1">Diterbitkan Untuk:</span>
            <strong class="text-slate-900 block">${order.buyerName}</strong>
            <span class="text-slate-500">${order.buyerRole} • ${order.buyerPhone}</span>
          </div>
        </div>

        <!-- Rincian Produk -->
        <div class="border rounded-xl border-slate-200 overflow-hidden text-xs">
          <table class="w-full text-left">
            <thead class="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
              <tr>
                <th class="p-2.5">Item Produk Karya Siswa</th>
                <th class="p-2.5 text-center">Qty</th>
                <th class="p-2.5 text-right">Harga Satuan</th>
                <th class="p-2.5 text-right">Total</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${(order.items || []).map(item => `
                <tr>
                  <td class="p-2.5">
                    <strong class="text-slate-900 block">${item.name}</strong>
                    <span class="text-[11px] text-slate-500">${item.storeCategory || 'Produk Vokasi'}</span>
                  </td>
                  <td class="p-2.5 text-center font-bold">${item.qty}</td>
                  <td class="p-2.5 text-right">${formatRp(item.price)}</td>
                  <td class="p-2.5 text-right font-bold text-slate-900">${formatRp(item.price * item.qty)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        <!-- Total Calculation -->
        <div class="space-y-1 text-xs border-t border-slate-200 pt-3">
          <div class="flex justify-between text-slate-600">
            <span>Subtotal:</span>
            <span>${formatRp(order.subtotal || order.totalAmount)}</span>
          </div>
          <div class="flex justify-between text-slate-600">
            <span>Metode Kirim (${order.shippingMethod}):</span>
            <span>${order.shippingCost ? formatRp(order.shippingCost) : 'Gratis'}</span>
          </div>
          <div class="flex justify-between text-slate-600">
            <span>Metode Bayar:</span>
            <span class="font-semibold text-emerald-700">${order.paymentMethod}</span>
          </div>
          <div class="flex justify-between text-sm font-bold text-slate-900 pt-2 border-t border-slate-200">
            <span>Total Akhir:</span>
            <span class="text-emerald-700 font-mono">${formatRp(order.totalAmount)}</span>
          </div>
        </div>

        <!-- Instruksi Pengambilan / Pengiriman -->
        <div class="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-700 space-y-1">
          <strong class="block text-slate-900">Petunjuk Pengambilan / Penerimaan Barang:</strong>
          <p class="leading-relaxed text-slate-600">
            ${order.shippingCost === 0 
              ? `Tunjukkan nota digital ini atau sebutkan nomor pesanan <strong>${order.orderNumber}</strong> kepada petugas piket Teaching Factory di sekolah.` 
              : `Barang akan dikirim ke alamat: <strong>${order.shippingAddress}</strong>. Konfirmasi resi pengiriman akan dikirimkan ke nomor WhatsApp Anda.`}
          </p>
        </div>

        <div class="text-[10px] text-slate-400 text-center pt-2">
          Transaksi ini resmi mendukung program kewirausahaan siswa dan Teaching Factory SMK Pusat Keunggulan.
        </div>

      </div>

      <div class="modal-footer">
        <button type="button" onclick="closeEduCommerceInvoiceModal()" class="btn-secondary text-xs py-2 px-4">Tutup</button>
        <button type="button" onclick="window.print()" class="btn-primary text-xs py-2 px-5 bg-emerald-600 hover:bg-emerald-700 text-white flex items-center gap-1.5">
          <i data-lucide="printer" class="w-4 h-4"></i>
          <span>Cetak Nota / Simpan PDF</span>
        </button>
      </div>
    </div>
  `;

  modal.classList.add('active');
  if (window.lucide) window.lucide.createIcons();
}
window.openEduCommerceInvoiceModal = openEduCommerceInvoiceModal;

function closeEduCommerceInvoiceModal() {
  const modal = document.getElementById('global-educommerce-invoice-modal');
  if (modal) modal.classList.remove('active');
}
window.closeEduCommerceInvoiceModal = closeEduCommerceInvoiceModal;

// Global Partnership Inquiry Modal (Berdasarkan Proposal EduCommerce Bab 6 & 7)
function openPartnershipInquiryModal(defaultModel = 'Sistem Bagi Hasil (Revenue Share)') {
  let modal = document.getElementById('global-partnership-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'global-partnership-modal';
    modal.className = 'modal-backdrop';
    document.body.appendChild(modal);
  }

  modal.innerHTML = `
    <div class="modal-container" style="max-width: 580px; border-radius: 1.25rem;">
      <div class="modal-header">
        <div>
          <span class="text-[10px] font-bold text-blue-600 uppercase tracking-wider block">Proposal Kemitraan Strategis EduCommerce</span>
          <h3 class="font-bold text-slate-900 text-lg">Jadwalkan Sesi Demo & Kemitraan SMK</h3>
        </div>
        <button type="button" onclick="closePartnershipInquiryModal()" class="p-1 text-slate-400 hover:text-slate-800 rounded-lg">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>

      <form id="form-partnership-inquiry" onsubmit="handlePartnershipInquirySubmit(event)">
        <div class="modal-body space-y-4 text-xs">
          
          <div class="p-3 bg-blue-50 border border-blue-200 rounded-xl text-blue-900 leading-relaxed">
            Mari ciptakan pengusaha muda dari bangku SMK! Daftarkan institusi Anda untuk menjadwalkan sesi demo gratis dan kustomisasi platform EduCommerce sesuai kejuruan sekolah Anda.
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="form-label font-bold">Nama Lengkap Penanggung Jawab</label>
              <input type="text" id="inq-contact-name" class="form-control" placeholder="Contoh: Joe / Drs. Sutrisno" required>
            </div>
            <div>
              <label class="form-label font-bold">Nama SMK Tujuan</label>
              <input type="text" id="inq-school-name" class="form-control" placeholder="Contoh: SMK Negeri 1 Jakarta" required>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="form-label font-bold">Nomor WhatsApp / Kontak</label>
              <input type="text" id="inq-whatsapp" class="form-control font-mono" placeholder="0812-xxxx-xxxx" required>
            </div>
            <div>
              <label class="form-label font-bold">Alamat Email Kedinasan</label>
              <input type="email" id="inq-email" class="form-control" placeholder="kepsek@smk.sch.id" required>
            </div>
          </div>

          <div>
            <label class="form-label font-bold">Pilihan Model Kerjasama Fleksibel</label>
            <select id="inq-model" class="custom-select w-full">
              <option value="Sistem Bagi Hasil (Revenue Share)" ${defaultModel.includes('Bagi Hasil') ? 'selected' : ''}>1. Sistem Bagi Hasil (Revenue Share - Gratis Awal)</option>
              <option value="Sistem Berlangganan" ${defaultModel.includes('Berlangganan') ? 'selected' : ''}>2. Sistem Berlangganan (Bulanan/Tahunan)</option>
              <option value="Lisensi Penuh (Beli Putus)" ${defaultModel.includes('Lisensi') ? 'selected' : ''}>3. Lisensi Penuh (Beli Putus / One-time Payment)</option>
            </select>
          </div>

          <div>
            <label class="form-label font-bold">Rumpun Jurusan / Toko yang Ingin Diwadahi</label>
            <input type="text" id="inq-departments" class="form-control" placeholder="Contoh: Tata Boga, Tata Busana, Kriya Kayu, Rekayasa Otomasi" required>
          </div>

          <div>
            <label class="form-label font-bold">Catatan Kebutuhan Khusus / Jadwal Demo yang Diinginkan</label>
            <textarea id="inq-notes" class="form-control" rows="2" placeholder="Tuliskan jadwal webinar/presentasi luring yang diinginkan..."></textarea>
          </div>

        </div>

        <div class="modal-footer">
          <button type="button" onclick="closePartnershipInquiryModal()" class="btn-secondary text-xs py-2 px-4">Batal</button>
          <button type="submit" class="btn-primary text-xs py-2 px-5 bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-1.5">
            <i data-lucide="send" class="w-4 h-4"></i>
            <span>Kirim Pengajuan Kemitraan</span>
          </button>
        </div>
      </form>
    </div>
  `;

  modal.classList.add('active');
  if (window.lucide) window.lucide.createIcons();
}
window.openPartnershipInquiryModal = openPartnershipInquiryModal;

function closePartnershipInquiryModal() {
  const modal = document.getElementById('global-partnership-modal');
  if (modal) modal.classList.remove('active');
}
window.closePartnershipInquiryModal = closePartnershipInquiryModal;

function handlePartnershipInquirySubmit(e) {
  e.preventDefault();
  const contactName = document.getElementById('inq-contact-name').value.trim();
  const schoolName = document.getElementById('inq-school-name').value.trim();
  const whatsapp = document.getElementById('inq-whatsapp').value.trim();
  const email = document.getElementById('inq-email').value.trim();
  const model = document.getElementById('inq-model').value;
  const departmentsStr = document.getElementById('inq-departments').value.trim();
  const notes = document.getElementById('inq-notes').value.trim();

  const newInq = {
    id: 'inq-' + Date.now(),
    contactName,
    schoolName,
    whatsapp,
    email,
    model,
    departments: departmentsStr.split(',').map(d => d.trim()),
    notes
  };

  if (window.VokasiStorage && window.VokasiStorage.savePartnershipInquiry) {
    window.VokasiStorage.savePartnershipInquiry(newInq);
  }

  closePartnershipInquiryModal();

  if (window.showModalAlert) {
    window.showModalAlert({
      title: 'Pengajuan Kemitraan Terkirim!',
      message: `Terima kasih Bapak/Ibu ${contactName}. Tim EduCommerce akan segera menghubungi nomor WhatsApp ${whatsapp} untuk mengonfirmasi jadwal sesi demo gratis bagi ${schoolName}.`,
      type: 'success',
      details: `
        <div class="space-y-1 text-xs">
          <div><strong>Institusi Pemohon:</strong> ${schoolName}</div>
          <div><strong>Model Kerjasama:</strong> ${model}</div>
          <div><strong>Status:</strong> Terdaftar dalam Jadwal Presentasi Kemitraan</div>
        </div>
      `
    });
  }
}
window.handlePartnershipInquirySubmit = handlePartnershipInquirySubmit;

// ================= BURSA KERJA KHUSUS (BKK) & PORTAL KARIER ALUMNI SMK MITRA =================
function openJobDetailModal(jobId) {
  if (!window.VokasiStorage || !window.VokasiStorage.getJobById) return;
  const job = window.VokasiStorage.getJobById(jobId);
  if (!job) {
    if (window.showToast) window.showToast('Lowongan pekerjaan tidak ditemukan.', 'error');
    return;
  }

  let modal = document.getElementById('global-job-detail-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'global-job-detail-modal';
    modal.className = 'modal-backdrop';
    document.body.appendChild(modal);
  }

  const remainingQuota = Math.max(0, (Number(job.quota) || 0) - (Number(job.appliedCount) || 0));

  modal.innerHTML = `
    <div class="modal-container" style="max-width: 680px; border-radius: 1.25rem;">
      <div class="modal-header">
        <div class="flex items-center gap-3 min-w-0">
          <img src="${job.companyLogo}" alt="${job.companyName}" class="w-11 h-11 rounded-xl object-cover border border-slate-200 shrink-0 bg-white">
          <div class="min-w-0">
            <div class="flex items-center gap-1.5 flex-wrap">
              <span class="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded uppercase tracking-wider">Mitra DUDI Terverifikasi</span>
              <span class="text-[10px] font-bold text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded uppercase tracking-wider">Khusus Siswa/Alumni SMK Mitra</span>
            </div>
            <h3 class="font-bold text-slate-900 text-base sm:text-lg truncate mt-0.5">${job.title}</h3>
          </div>
        </div>
        <button type="button" onclick="closeJobDetailModal()" class="p-1 text-slate-400 hover:text-slate-800 rounded-lg shrink-0">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>

      <div class="modal-body p-6 space-y-5 max-h-[75vh] overflow-y-auto">
        <!-- Info Perusahaan & Ringkasan -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs">
          <div>
            <span class="text-slate-400 block text-[10px] font-bold uppercase">Perusahaan Mitra</span>
            <strong class="text-slate-900 text-sm">${job.companyName}</strong>
            <span class="text-slate-600 block mt-0.5">${job.industrySector}</span>
          </div>
          <div>
            <span class="text-slate-400 block text-[10px] font-bold uppercase">Penempatan & Tipe</span>
            <strong class="text-slate-900">${job.location}, ${job.province}</strong>
            <span class="text-blue-700 font-semibold block mt-0.5">${job.jobType}</span>
          </div>
          <div>
            <span class="text-slate-400 block text-[10px] font-bold uppercase">Estimasi Gaji / Kompensasi</span>
            <strong class="text-emerald-700 font-mono text-sm">${job.salaryRange}</strong>
          </div>
          <div>
            <span class="text-slate-400 block text-[10px] font-bold uppercase">Kebutuhan & Batas Pendaftaran</span>
            <strong class="text-slate-900">${job.quota} Orang</strong> <span class="text-slate-500">(${job.appliedCount || 0} pelamar, sisa ${remainingQuota} slot)</span>
            <span class="text-rose-600 font-semibold block mt-0.5">Batas Lamaran: ${job.deadline}</span>
          </div>
        </div>

        <!-- Jurusan Sasaran -->
        <div>
          <span class="text-xs font-bold text-slate-800 block mb-2">Kompetensi Keahlian / Jurusan Sasaran:</span>
          <div class="flex flex-wrap gap-1.5">
            ${(job.targetMajors || []).map(m => `<span class="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-800 border border-blue-200 text-xs font-semibold">${m}</span>`).join('')}
          </div>
        </div>

        <!-- Deskripsi Pekerjaan -->
        <div>
          <h4 class="text-xs font-bold text-slate-900 uppercase tracking-wider mb-1.5">Deskripsi Pekerjaan</h4>
          <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">${job.description}</p>
        </div>

        <!-- Persyaratan & Keuntungan -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div class="p-4 rounded-xl bg-white border border-slate-200">
            <h4 class="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <i data-lucide="check-square" class="w-4 h-4 text-blue-600"></i> Persyaratan Khusus
            </h4>
            <ul class="space-y-1.5 text-xs text-slate-600">
              ${(job.requirements || []).map(req => `<li class="flex items-start gap-2"><span class="text-blue-600 font-bold">•</span><span>${req}</span></li>`).join('')}
            </ul>
          </div>
          <div class="p-4 rounded-xl bg-emerald-50/50 border border-emerald-200">
            <h4 class="text-xs font-bold text-emerald-900 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <i data-lucide="award" class="w-4 h-4 text-emerald-600"></i> Fasilitas & Jaminan
            </h4>
            <ul class="space-y-1.5 text-xs text-emerald-900">
              ${(job.benefits || []).map(ben => `<li class="flex items-start gap-2"><span class="text-emerald-600 font-bold">✓</span><span>${ben}</span></li>`).join('')}
            </ul>
          </div>
        </div>

        <!-- Jaminan Bebas Pungli -->
        <div class="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2.5">
          <i data-lucide="shield-check" class="w-4 h-4 text-amber-600 shrink-0 mt-0.5"></i>
          <div>
            <strong>Rekrutmen Eksklusif & Bebas Pungutan Liar:</strong> Lowongan ini dikhususkan bagi siswa/alumni dari SMK yang bekerja sama dalam ekosistem Vokasi Indonesia. Seluruh tahapan seleksi bersama BKK Sekolah <strong>100% GRATIS</strong> tanpa biaya calo.
          </div>
        </div>
      </div>

      <div class="modal-footer">
        <button type="button" onclick="closeJobDetailModal()" class="btn-secondary text-xs py-2 px-4">Tutup</button>
        <button type="button" onclick="closeJobDetailModal(); openJobApplyModal('${job.id}')" class="btn-primary text-xs py-2 px-5 bg-blue-600 hover:bg-blue-700 text-white font-bold flex items-center gap-1.5">
          <i data-lucide="send" class="w-4 h-4"></i>
          <span>Lamar Posisi Ini (Khusus SMK Mitra)</span>
        </button>
      </div>
    </div>
  `;

  modal.classList.add('active');
  if (window.lucide) window.lucide.createIcons();
}
window.openJobDetailModal = openJobDetailModal;

function closeJobDetailModal() {
  const modal = document.getElementById('global-job-detail-modal');
  if (modal) modal.classList.remove('active');
}
window.closeJobDetailModal = closeJobDetailModal;

function openJobApplyModal(jobId, preselectedSchoolId = '') {
  if (!window.VokasiStorage || !window.VokasiStorage.getJobById) return;
  const job = window.VokasiStorage.getJobById(jobId);
  if (!job) return;

  const schools = window.VokasiStorage.getSchools ? window.VokasiStorage.getSchools() : [];
  const projects = window.VokasiStorage.getProjects ? window.VokasiStorage.getProjects() : [];

  let modal = document.getElementById('global-job-apply-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'global-job-apply-modal';
    modal.className = 'modal-backdrop';
    document.body.appendChild(modal);
  }

  modal.innerHTML = `
    <div class="modal-container" style="max-width: 640px; border-radius: 1.25rem;">
      <div class="modal-header">
        <div>
          <span class="text-[10px] font-bold text-blue-600 uppercase tracking-wider block">Bursa Kerja Khusus (BKK) Alumni SMK Mitra</span>
          <h3 class="font-bold text-slate-900 text-lg">Formulir Lamaran Pekerjaan Lulusan</h3>
        </div>
        <button type="button" onclick="closeJobApplyModal()" class="p-1 text-slate-400 hover:text-slate-800 rounded-lg">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>

      <form id="form-global-job-apply" onsubmit="handleJobApplySubmit(event)">
        <input type="hidden" id="apply-job-id" value="${job.id}">
        <div class="modal-body p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          
          <!-- Target Posisi -->
          <div class="p-3.5 rounded-xl bg-navy-900 text-white flex items-center gap-3">
            <img src="${job.companyLogo}" alt="${job.companyName}" class="w-10 h-10 rounded-lg object-cover bg-white shrink-0">
            <div class="min-w-0">
              <div class="text-[11px] text-amber-400 font-semibold truncate">${job.companyName}</div>
              <div class="text-sm font-bold text-white truncate">${job.title}</div>
              <div class="text-[11px] text-slate-300">${job.location} • ${job.salaryRange}</div>
            </div>
          </div>

          <!-- Notifikasi Eksklusivitas SMK Mitra -->
          <div class="p-3 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-900 flex items-start gap-2">
            <i data-lucide="shield-check" class="w-4 h-4 text-blue-600 shrink-0 mt-0.5"></i>
            <span>Lowongan ini disediakan khusus bagi siswa tingkat akhir & alumni dari <strong>SMK yang telah bekerja sama</strong> dengan Vokasi Indonesia.</span>
          </div>

          <!-- Pilih Sekolah Mitra -->
          <div class="form-group">
            <label class="form-label font-bold">Asal SMK Mitra (Yang Bekerjasama) <span class="text-rose-500">*</span></label>
            <select id="apply-school-id" class="custom-select w-full" required>
              <option value="">-- Pilih SMK Asal Anda --</option>
              ${schools.map(s => `<option value="${s.id}" ${s.id === preselectedSchoolId ? 'selected' : ''}>${s.name} (NPSN: ${s.npsn} — ${s.city})</option>`).join('')}
            </select>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="form-group">
              <label class="form-label font-bold">Nama Lengkap Siswa / Alumni <span class="text-rose-500">*</span></label>
              <input type="text" id="apply-student-name" class="form-control" placeholder="Contoh: Raka Pratama" required>
            </div>
            <div class="form-group">
              <label class="form-label font-bold">NISN / No. Induk Siswa <span class="text-rose-500">*</span></label>
              <input type="text" id="apply-nisn" class="form-control font-mono" placeholder="Contoh: 0075432198" required>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="form-group">
              <label class="form-label font-bold">Kompetensi Keahlian / Jurusan <span class="text-rose-500">*</span></label>
              <input type="text" id="apply-major" class="form-control" placeholder="Contoh: Teknik Mekatronika / RPL / Boga" required>
            </div>
            <div class="form-group">
              <label class="form-label font-bold">Status & Tahun Kelulusan <span class="text-rose-500">*</span></label>
              <select id="apply-grad-year" class="custom-select w-full" required>
                <option value="2026 (Kelas XII Siap Lulus)">2026 (Kelas XII Siap Lulus)</option>
                <option value="2025 (Alumni Lulus)">2025 (Alumni Lulus)</option>
                <option value="2024 (Alumni Lulus)">2024 (Alumni Lulus)</option>
              </select>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="form-group">
              <label class="form-label font-bold">Nomor WhatsApp Aktif <span class="text-rose-500">*</span></label>
              <input type="tel" id="apply-phone" class="form-control" placeholder="0812-xxxx-xxxx" required>
            </div>
            <div class="form-group">
              <label class="form-label font-bold">Email Aktif <span class="text-rose-500">*</span></label>
              <input type="email" id="apply-email" class="form-control" placeholder="nama.alumni@email.com" required>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label font-bold">Tautkan Portofolio Karya Siswa (Nilai Tambah Seleksi)</label>
            <select id="apply-portfolio-select" class="custom-select w-full">
              <option value="Tidak ada tautan karya (menggunakan nilai praktik PKL)">-- Pilih Karya Siswa dari Platform (Opsional) --</option>
              ${projects.map(p => `<option value="${p.id} (${p.title})">${p.title} — ${p.schoolName}</option>`).join('')}
            </select>
          </div>

          <div class="form-group">
            <label class="form-label font-bold">Pengalaman PKL / Sertifikasi Keahlian (BNSP/LKS/TEFA)</label>
            <input type="text" id="apply-experience" class="form-control" placeholder="Contoh: PKL 6 Bulan di PT Industri Mesin & Sertifikat Kompetensi CNC" required>
          </div>

          <div class="form-group">
            <label class="form-label font-bold">Ringkasan Motivasi & Kesiapan Kerja</label>
            <textarea id="apply-motivation" class="form-control" rows="2" placeholder="Jelaskan kesiapan Anda bekerja setelah lulus sekolah..." required></textarea>
          </div>

        </div>

        <div class="modal-footer">
          <button type="button" onclick="closeJobApplyModal()" class="btn-secondary text-xs py-2 px-4">Batal</button>
          <button type="submit" class="btn-primary text-xs py-2 px-5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold flex items-center gap-1.5">
            <i data-lucide="send" class="w-4 h-4"></i>
            <span>Kirim Lamaran via BKK Mitra</span>
          </button>
        </div>
      </form>
    </div>
  `;

  modal.classList.add('active');
  if (window.lucide) window.lucide.createIcons();
}
window.openJobApplyModal = openJobApplyModal;

function closeJobApplyModal() {
  const modal = document.getElementById('global-job-apply-modal');
  if (modal) modal.classList.remove('active');
}
window.closeJobApplyModal = closeJobApplyModal;

function handleJobApplySubmit(e) {
  e.preventDefault();
  if (!window.VokasiStorage) return;

  const jobId = document.getElementById('apply-job-id').value;
  const job = window.VokasiStorage.getJobById(jobId);
  const schoolId = document.getElementById('apply-school-id').value;
  const school = window.VokasiStorage.getSchoolById(schoolId);

  const studentName = document.getElementById('apply-student-name').value.trim();
  const nisn = document.getElementById('apply-nisn').value.trim();
  const major = document.getElementById('apply-major').value.trim();
  const graduationYear = document.getElementById('apply-grad-year').value;
  const phone = document.getElementById('apply-phone').value.trim();
  const email = document.getElementById('apply-email').value.trim();
  const portfolioLink = document.getElementById('apply-portfolio-select').value;
  const experience = document.getElementById('apply-experience').value.trim();
  const motivation = document.getElementById('apply-motivation').value.trim();

  const savedApp = window.VokasiStorage.saveJobApplication({
    jobId,
    jobTitle: job ? job.title : 'Lowongan Mitra',
    companyName: job ? job.companyName : 'Perusahaan Mitra',
    studentName,
    nisn,
    schoolId,
    schoolName: school ? school.name : 'SMK Mitra',
    major,
    graduationYear,
    phone,
    email,
    portfolioLink,
    experience,
    motivation,
    status: 'Menunggu Seleksi BKK'
  });

  closeJobApplyModal();

  if (typeof window.refreshJobsView === 'function') {
    window.refreshJobsView();
  }

  if (window.showModalAlert) {
    window.showModalAlert({
      title: 'Lamaran Pekerjaan Berhasil Dikirim!',
      message: `Berkas lamaran Anda untuk posisi "${savedApp.jobTitle}" telah diteruskan ke BKK ${savedApp.schoolName} dan HRD ${savedApp.companyName}.`,
      type: 'success',
      details: `
        <div class="space-y-1.5 text-xs">
          <div><strong>Kode Tiket Seleksi BKK:</strong> <span class="font-mono font-bold text-blue-700">${savedApp.ticketCode}</span></div>
          <div><strong>Pelamar:</strong> ${savedApp.studentName} (NISN: ${savedApp.nisn})</div>
          <div><strong>Asal SMK Mitra:</strong> ${savedApp.schoolName}</div>
          <div><strong>Status Awal:</strong> <span class="font-semibold text-amber-700">${savedApp.status}</span></div>
          <div class="text-[11px] text-slate-500 pt-1">Simpan kode tiket untuk melacak progres panggilan wawancara Anda pada halaman Lowongan Kerja.</div>
        </div>
      `
    });
  }
}
window.handleJobApplySubmit = handleJobApplySubmit;

function openPartnerCompanyModal() {
  let modal = document.getElementById('global-partner-company-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'global-partner-company-modal';
    modal.className = 'modal-backdrop';
    document.body.appendChild(modal);
  }

  modal.innerHTML = `
    <div class="modal-container" style="max-width: 600px; border-radius: 1.25rem;">
      <div class="modal-header">
        <div>
          <span class="text-[10px] font-bold text-emerald-600 uppercase tracking-wider block">Kemitraan Industri (DUDI) & Rekrutmen SMK</span>
          <h3 class="font-bold text-slate-900 text-lg">Daftar Perusahaan Mitra / Pasang Lowongan</h3>
        </div>
        <button type="button" onclick="closePartnerCompanyModal()" class="p-1 text-slate-400 hover:text-slate-800 rounded-lg">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>

      <form id="form-partner-company-request" onsubmit="handlePartnerCompanySubmit(event)">
        <div class="modal-body p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          <div class="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-900 leading-relaxed">
            Perusahaan yang membutuhkan tenaga kerja terampil dapat mengajukan kemitraan resmi untuk menjaring siswa tingkat akhir dan alumni terbaik dari seluruh SMK mitra Vokasi Indonesia.
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="form-group">
              <label class="form-label font-bold">Nama Perusahaan / Industri</label>
              <input type="text" id="pcreq-company" class="form-control" placeholder="Contoh: PT Maju Manufaktur Nusantara" required>
            </div>
            <div class="form-group">
              <label class="form-label font-bold">Sektor Industri</label>
              <select id="pcreq-sector" class="custom-select w-full">
                <option value="Otomotif & Manufaktur">Otomotif & Manufaktur</option>
                <option value="Teknologi Informasi, RPL & TKJ">Teknologi Informasi, RPL & TKJ</option>
                <option value="Elektronika & Otomasi Industri">Elektronika & Otomasi Industri</option>
                <option value="Agribisnis & Teknologi Pangan">Agribisnis & Teknologi Pangan</option>
                <option value="Kuliner, Pastry & Hospitality">Kuliner, Pastry & Hospitality</option>
                <option value="Desain Kreatif, DKV & Animasi">Desain Kreatif, DKV & Animasi</option>
                <option value="Bisnis, Logistik & Retail">Bisnis, Logistik & Retail</option>
              </select>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="form-group">
              <label class="form-label font-bold">Nama PIC / HRD</label>
              <input type="text" id="pcreq-pic" class="form-control" placeholder="Contoh: Budi Santoso" required>
            </div>
            <div class="form-group">
              <label class="form-label font-bold">Jabatan PIC</label>
              <input type="text" id="pcreq-position" class="form-control" placeholder="Contoh: HR Recruitment Manager" required>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="form-group">
              <label class="form-label font-bold">No. WhatsApp / Telepon HRD</label>
              <input type="tel" id="pcreq-phone" class="form-control" placeholder="0811-xxxx-xxxx" required>
            </div>
            <div class="form-group">
              <label class="form-label font-bold">Email Resmi Perusahaan</label>
              <input type="email" id="pcreq-email" class="form-control" placeholder="hrd@perusahaan.co.id" required>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="form-group">
              <label class="form-label font-bold">Kota / Wilayah Penempatan</label>
              <input type="text" id="pcreq-location" class="form-control" placeholder="Contoh: Kawasan Industri Kendal / Jakarta" required>
            </div>
            <div class="form-group">
              <label class="form-label font-bold">Estimasi Kebutuhan Tenaga Kerja (Orang)</label>
              <input type="number" id="pcreq-quota" class="form-control" min="1" value="15" required>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label font-bold">Jurusan SMK yang Dibutuhkan</label>
            <input type="text" id="pcreq-majors" class="form-control" placeholder="Contoh: Teknik Pemesinan, Mekatronika, RPL" required>
          </div>

          <div class="form-group">
            <label class="form-label font-bold">Keterangan Posisi & Kualifikasi Singkat</label>
            <textarea id="pcreq-notes" class="form-control" rows="2" placeholder="Tuliskan posisi yang dibutuhkan dan komitmen rekrutmen bebas biaya pungutan..." required></textarea>
          </div>
        </div>

        <div class="modal-footer">
          <button type="button" onclick="closePartnerCompanyModal()" class="btn-secondary text-xs py-2 px-4">Batal</button>
          <button type="submit" class="btn-primary text-xs py-2 px-5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold flex items-center gap-1.5">
            <i data-lucide="building-2" class="w-4 h-4"></i>
            <span>Kirim Pengajuan Kemitraan DUDI</span>
          </button>
        </div>
      </form>
    </div>
  `;

  modal.classList.add('active');
  if (window.lucide) window.lucide.createIcons();
}
window.openPartnerCompanyModal = openPartnerCompanyModal;

function closePartnerCompanyModal() {
  const modal = document.getElementById('global-partner-company-modal');
  if (modal) modal.classList.remove('active');
}
window.closePartnerCompanyModal = closePartnerCompanyModal;

function handlePartnerCompanySubmit(e) {
  e.preventDefault();
  if (!window.VokasiStorage || !window.VokasiStorage.saveCompanyPartnershipRequest) return;

  const companyName = document.getElementById('pcreq-company').value.trim();
  const industrySector = document.getElementById('pcreq-sector').value;
  const picName = document.getElementById('pcreq-pic').value.trim();
  const picPosition = document.getElementById('pcreq-position').value.trim();
  const phone = document.getElementById('pcreq-phone').value.trim();
  const email = document.getElementById('pcreq-email').value.trim();
  const location = document.getElementById('pcreq-location').value.trim();
  const estimatedQuota = parseInt(document.getElementById('pcreq-quota').value, 10) || 1;
  const neededMajors = document.getElementById('pcreq-majors').value.trim();
  const notes = document.getElementById('pcreq-notes').value.trim();

  const savedReq = window.VokasiStorage.saveCompanyPartnershipRequest({
    companyName,
    industrySector,
    picName,
    picPosition,
    phone,
    email,
    location,
    estimatedQuota,
    neededMajors,
    notes
  });

  closePartnerCompanyModal();

  if (window.showModalAlert) {
    window.showModalAlert({
      title: 'Pengajuan Mitra Perusahaan Terkirim!',
      message: `Terima kasih Bapak/Ibu ${picName} (${companyName}). Pengajuan kemitraan rekrutmen lulusan SMK telah diterima oleh Administrator Nasional & koordinator BKK sekolah mitra.`,
      type: 'success',
      details: `
        <div class="space-y-1 text-xs">
          <div><strong>Perusahaan:</strong> ${savedReq.companyName}</div>
          <div><strong>Kebutuhan Kuota:</strong> ${savedReq.estimatedQuota} Lulusan SMK Mitra</div>
          <div><strong>Jurusan Dicari:</strong> ${savedReq.neededMajors}</div>
          <div><strong>Status:</strong> ${savedReq.status}</div>
        </div>
      `
    });
  }
}
window.handlePartnerCompanySubmit = handlePartnerCompanySubmit;

// Global initialization on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  // Ensure storage is ready
  if (window.VokasiStorage) {
    window.VokasiStorage.init();
  }

  // Init Lucide
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // Init counters
  initAnimatedCounters();

  // Init nav auth state
  updateNavAuthState();
});
