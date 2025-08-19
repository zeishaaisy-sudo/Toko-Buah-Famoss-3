const products = [
  { id: 1, name: "Pisang", price: 15000, image: "images/Pisang.jpg" },
  { id: 2, name: "Strawberry", price: 1000000, image: "images/Strawberry.jpg" },
  { id: 3, name: "Semangka", price: 25000, image: "images/Semangka.jpg" },
  { id: 4, name: "Jeruk Manis", price: 18000, image: "images/Jeruk.jpg" },
  { id: 5, name: "Nanas", price: 10000, image: "images/Nanas.jpg" },
  { id: 6, name: "Cherry", price: 50000, image: "images/Cherry.jpg" },
  { id: 7, name: "Manggis", price: 30000, image: "images/Manggis.jpg" },
  { id: 8, name: "Pir", price: 45000, image: "images/Pir.jpg" },
  { id: 9, name: "Anggur", price: 60000, image: "images/Anggur.jpg" },
  { id: 10, name: "Belimbing", price: 15000, image: "images/Belimbing.jpg" },
  { id: 11, name: "Buah Naga", price: 140000, image: "images/Buah Naga.jpg" },
  { id: 12, name: "Peach", price: 65000, image: "images/Peach.jpg" },
  { id: 13, name: "Blueberry", price: 100000, image: "images/Blueberry.jpg" },
  { id: 14, name: "Melon", price: 50000, image: "images/Melon.jpg" },
  { id: 15, name: "Lemon", price: 70000, image: "images/Lemon.jpg" },
  { id: 16, name: "Mangga", price: 15000, image: "images/Mangga.jpg" },
  { id: 17, name: "Labu", price: 18000, image: "images/Labu.jpg" },
  { id: 18, name: "Kelapa", price: 100000, image: "images/Kelapa.jpg" },
  { id: 19, name: "Apel", price: 150000, image: "images/Apel.jpg" },
  { id: 20, name: "Durian", price: 800000, image: "images/Durian.jpg" },
];

const cart = [];
const clickSound = document.getElementById("click-sound");

function playClickSound() {
  clickSound.currentTime = 0;
  clickSound.play();
}

function displayProducts() {
  const productList = document.querySelector(".product-list");
  productList.innerHTML = "";

  products.forEach(product => {
    const div = document.createElement("div");
    div.classList.add("product");
    div.innerHTML = `
      <img src="${product.image}" alt="${product.name}" class="product-image">
      <h3>${product.name}</h3>
      <p>Rp ${product.price.toLocaleString()}</p>
      <button onclick="addToCart(${product.id}); playClickSound();">Tambah ke Keranjang</button>
    `;
    productList.appendChild(div);
  });
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  updateCartCount();
}

function updateCartCount() {
  document.getElementById("cart-count").textContent = cart.length;
}

function calculateTotal() {
  return cart.reduce((total, item) => total + item.price, 0);
}

function showCart() {
  playClickSound();
  const modal = document.getElementById("cart-modal");
  const cartItems = document.getElementById("cart-items");
  const totalPrice = document.getElementById("total-price");

  cartItems.innerHTML = "";

  if (cart.length === 0) {
    cartItems.innerHTML = "<li>Keranjang kosong</li>";
    totalPrice.textContent = "Total: Rp 0";
  } else {
    cart.forEach(item => {
      const li = document.createElement("li");
      li.textContent = `${item.name} - Rp ${item.price.toLocaleString()}`;
      cartItems.appendChild(li);
    });

    const total = calculateTotal();
    totalPrice.textContent = `Total: Rp ${total.toLocaleString()}`;
  }

  modal.classList.remove("hidden");
}

function closeModal() {
  playClickSound();
  document.getElementById("cart-modal").classList.add("hidden");
}

// Tampilkan opsi bank jika Transfer Bank dipilih
document.getElementById("payment-method").addEventListener("change", () => {
  const method = document.getElementById("payment-method").value;
  const bankOption = document.getElementById("bank-option");
  bankOption.classList.toggle("hidden", method !== "Transfer Bank");
});

document.getElementById("cart").addEventListener("click", showCart);
document.getElementById("close-modal").addEventListener("click", closeModal);

document.getElementById("pay-button").addEventListener("click", () => {
  playClickSound();

  if (cart.length === 0) {
    alert("Keranjang masih kosong!");
    return;
  }

  const address = document.getElementById("shipping-address").value.trim();
  if (address === "") {
    alert("Silakan masukkan alamat pengiriman!");
    return;
  }

  const paymentMethod = document.getElementById("payment-method").value;
  let paymentText = `Metode: ${paymentMethod}`;

  if (paymentMethod === "Transfer Bank") {
    const bank = document.getElementById("bank-name").value;
    paymentText += `\nBank: ${bank}`;
  }

  const total = calculateTotal();
  alert(`✅ Pembayaran berhasil!
Total: Rp ${total.toLocaleString()}
${paymentText}
Alamat: ${address}`);

  // Reset semua
  cart.length = 0;
  updateCartCount();
  closeModal();
  document.getElementById("shipping-address").value = "";
  document.getElementById("bank-option").classList.add("hidden");
});

displayProducts();
