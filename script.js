// Toggle class active untuk hamburger menu
const navbarNav = document.querySelector(".navbar-nav");
const hamburger = document.querySelector("#hamburger-menu");

if (hamburger && navbarNav) {
  hamburger.addEventListener("click", function (e) {
    e.preventDefault();
    navbarNav.classList.toggle("active");
  });

  document.addEventListener("click", function (e) {
    if (!hamburger.contains(e.target) && !navbarNav.contains(e.target)) {
      navbarNav.classList.remove("active");
    }
  });
}

// Data varian rasa setiap menu kopi
const menuVariants = {
  espresso: {
    name: "Espresso",
    desc: "Ekstraksi kopi murni dengan crema tebal dan aroma pekat.",
    img: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=500&q=80",
    flavors: [
      { label: "Single Shot Original", price: 15000 },
      { label: "Double Shot Bold", price: 18000 },
      { label: "Espresso Roast Hazelnut", price: 20000 },
      { label: "Espresso Lemon Tonic", price: 22000 }
    ]
  },
  cappuccino: {
    name: "Cappuccino",
    desc: "Perpaduan seimbang espresso, susu hangat, dan foam lembut.",
    img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=500&q=80",
    flavors: [
      { label: "Original Classic", price: 20000 },
      { label: "Cappuccino Hazelnut", price: 23000 },
      { label: "Cappuccino Vanilla", price: 23000 },
      { label: "Cappuccino Choco Cinnamon", price: 24000 }
    ]
  },
  latte: {
    name: "Caffe Latte",
    desc: "Espresso lembut dengan komposisi susu creamy lebih dominan.",
    img: "https://images.unsplash.com/photo-1561882468-9110e03e0f78?auto=format&fit=crop&w=500&q=80",
    flavors: [
      { label: "Classic Creamy Latte", price: 22000 },
      { label: "Pandan Latte", price: 25000 },
      { label: "Tiramisu Latte", price: 26000 },
      { label: "Oat Milk Latte", price: 28000 }
    ]
  },
  americano: {
    name: "Americano",
    desc: "Espresso yang dipadukan dengan air mineral untuk rasa ringan dan segar.",
    img: "https://images.unsplash.com/photo-1551030173-122aabc4489c?auto=format&fit=crop&w=500&q=80",
    flavors: [
      { label: "Classic Americano", price: 18000 },
      { label: "Peach Americano", price: 22000 },
      { label: "Honey Yuzu Americano", price: 23000 },
      { label: "Berry Splash Americano", price: 23000 }
    ]
  },
  "gula-aren": {
    name: "Kopi Gula Aren",
    desc: "Menu favorit nusantara dengan manis legit gula aren asli.",
    img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=500&q=80",
    flavors: [
      { label: "Aren Original Senja", price: 19000 },
      { label: "Aren Creamy Cheese", price: 23000 },
      { label: "Aren Pandan Wangi", price: 22000 },
      { label: "Aren Double Espresso", price: 23000 }
    ]
  },
  macchiato: {
    name: "Caramel Macchiato",
    desc: "Susu vanilla lembut berlapis espresso dan saus karamel gurih.",
    img: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=500&q=80",
    flavors: [
      { label: "Classic Caramel", price: 24000 },
      { label: "Salted Caramel", price: 26000 },
      { label: "Butterscotch Macchiato", price: 26000 },
      { label: "Mocha Caramel", price: 27000 }
    ]
  }
};

// State keranjang gabungan (makanan + kopi)
let keranjang = [];

function formatRupiah(num) {
  return "IDR " + (Number(num) || 0).toLocaleString("id-ID");
}

function tambahItemKeKeranjang({ nama, varian, hargaAngka, gambar }) {
  const hargaBersih = Number(hargaAngka) || 0;
  const idxSama = keranjang.findIndex(
    (item) => item.nama === nama && item.varian === varian
  );

  if (idxSama !== -1) {
    keranjang[idxSama].qty += 1;
  } else {
    keranjang.push({
      nama,
      varian,
      hargaAngka: hargaBersih,
      gambar: gambar || "",
      qty: 1
    });
  }

  renderKeranjang();
}

function hapusItem(index) {
  keranjang.splice(index, 1);
  renderKeranjang();
}

function renderKeranjang() {
  const listEl = document.getElementById("cartItems");
  const totalEl = document.getElementById("cartTotalPrice");
  const badgeEl = document.getElementById("cart-count");

  const totalQty = keranjang.reduce((sum, item) => sum + item.qty, 0);
  if (badgeEl) {
    badgeEl.textContent = totalQty;
  }

  if (!listEl) return;

  if (keranjang.length === 0) {
    listEl.innerHTML = '<p class="empty-cart-msg">Keranjang masih kosong.</p>';
    if (totalEl) totalEl.textContent = "IDR 0";
    return;
  }

  let totalBayar = 0;
  listEl.innerHTML = keranjang
    .map((item, idx) => {
      const subtotal = item.hargaAngka * item.qty;
      totalBayar += subtotal;
      return `
        <div class="cart-item">
          ${item.gambar ? `<img src="${item.gambar}" alt="${item.nama}" />` : ""}
          <div class="cart-item-info">
            <h4>${item.nama}</h4>
            <small>Varian: ${item.varian} (x${item.qty})</small>
            <span>${formatRupiah(subtotal)}</span>
          </div>
          <button type="button" class="remove-item-btn" onclick="hapusItem(${idx})">&times;</button>
        </div>
      `;
    })
    .join("");

  if (totalEl) {
    totalEl.textContent = formatRupiah(totalBayar);
  }
}

// Fungsi pilih varian untuk kartu menu makanan (dan non-modal)
function pilihVarian(tombol, hargaBaru, gambarBaru) {
  const card = tombol.closest(".menu-card");
  if (!card) return;

  card.querySelectorAll(".varian-btn").forEach((btn) => btn.classList.remove("active"));
  tombol.classList.add("active");

  const hargaEl = card.querySelector(".menu-card-price");
  const hargaTeks = hargaBaru || (hargaEl ? hargaEl.textContent.trim() : "IDR 0");
  if (hargaEl && hargaBaru) {
    hargaEl.textContent = hargaBaru;
  }

  const imgEl = card.querySelector(".menu-card-img");
  if (imgEl && gambarBaru) {
    imgEl.src = gambarBaru;
  }

  const judulEl = card.querySelector(".menu-card-title");
  const nama = judulEl ? judulEl.textContent.replace(/-/g, "").trim() : "Menu";
  const varian = tombol.textContent.trim();
  const hargaAngka = parseInt(hargaTeks.replace(/[^0-9]/g, ""), 10) || 0;
  const gambar = imgEl ? imgEl.src : "";

  tambahItemKeKeranjang({
    nama,
    varian,
    hargaAngka,
    gambar
  });
}

// Elemen Modal Kopi
const modal = document.getElementById("varian-modal");
const closeModalBtn = document.getElementById("close-modal");
const modalImg = document.getElementById("modal-img");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");
const flavorOptionsEl = document.getElementById("flavor-options");
const modalPriceEl = document.getElementById("modal-price");
const addToCartBtn = document.getElementById("add-to-cart-btn");

let selectedCoffee = "";
let selectedFlavor = "";
let selectedPrice = 0;
let selectedTemp = "Ice (Dingin)";
let selectedSugar = "Normal Sugar";
let selectedImg = "";

function bukaModalKopiDariCard(card) {
  if (!card || !modal) return;
  const key = card.getAttribute("data-menu");
  const data = menuVariants[key];
  if (!data) return;

  selectedCoffee = data.name;
  selectedImg = data.img;
  if (modalImg) modalImg.src = data.img;
  if (modalTitle) modalTitle.textContent = data.name;
  if (modalDesc) modalDesc.textContent = data.desc;

  if (flavorOptionsEl) {
    flavorOptionsEl.innerHTML = "";
    data.flavors.forEach((item, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip" + (index === 0 ? " active" : "");
      btn.textContent = `${item.label} (${item.price / 1000}K)`;
      btn.addEventListener("click", () => {
        flavorOptionsEl.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
        btn.classList.add("active");
        selectedFlavor = item.label;
        selectedPrice = item.price;
        if (modalPriceEl) modalPriceEl.textContent = formatRupiah(selectedPrice);
      });
      flavorOptionsEl.appendChild(btn);
    });
  }

  selectedFlavor = data.flavors[0].label;
  selectedPrice = data.flavors[0].price;
  if (modalPriceEl) modalPriceEl.textContent = formatRupiah(selectedPrice);

  modal.classList.add("show");
  modal.classList.add("active");
}
// Tambah pesanan kopi ke keranjang agar tampil di #cartItems
addToCartBtn.addEventListener("click", () => {
  const varianKopinya = `${selectedFlavor} • ${selectedTemp} • ${selectedSugar}`;
  const gambarKopinya = selectedImg || (modalImg ? modalImg.src : "");

  const idxSama = keranjang.findIndex(
    (item) => item.nama === selectedCoffee && item.varian === varianKopinya
  );

  if (idxSama !== -1) {
    keranjang[idxSama].qty += 1;
  } else {
    keranjang.push({
      nama: selectedCoffee,
      varian: varianKopinya,
      hargaAngka: selectedPrice,
      gambar: gambarKopinya,
      qty: 1,
    });
  }

  renderKeranjang();
  modal.classList.remove("show");
  modal.classList.remove("active");

  alert(
    `Ditambahkan ke pesanan:\n` +
      `• Menu: ${selectedCoffee}\n` +
      `• Varian: ${selectedFlavor}\n` +
      `• Penyajian: ${selectedTemp} | ${selectedSugar}\n` +
      `• Harga: ${formatRupiah(selectedPrice)}`
  );
});

// Tutup modal kopi
if (closeModalBtn && modal) {
  closeModalBtn.addEventListener("click", () => {
    modal.classList.remove("show");
    modal.classList.remove("active");
  });
}

if (modal) {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("show");
      modal.classList.remove("active");
    }
  });
}

// Buka/tutup panel keranjang belanja
document.addEventListener("DOMContentLoaded", () => {
  const shoppingCart = document.getElementById("shoppingCart");
  const cartBtn = document.getElementById("shopping-cart-button");
  const closeCartBtn =
    document.getElementById("closeCartBtnLui") || document.querySelector(".close-cart");

  if (cartBtn && shoppingCart) {
    cartBtn.addEventListener("click", (e) => {
      e.preventDefault();
      shoppingCart.classList.toggle("active");
      renderKeranjang();
    });
  }

  if (closeCartBtn && shoppingCart) {
    closeCartBtn.addEventListener("click", () => {
      shoppingCart.classList.remove("active");
    });
  }

  renderKeranjang();
});

// Form kontak
const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Terima kasih! Pesanmu untuk Kopi Kenangan Senja sudah terkirim.");
    contactForm.reset();
  });
}