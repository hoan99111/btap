// --- TÌM KIẾM SẢN PHẨM ---
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');

searchBtn.addEventListener('click', () => {
  const keyword = searchInput.value.toLowerCase();
  const products = document.querySelectorAll('.product-item');

  products.forEach(p => {
    const name = p.querySelector('.product-name').textContent.toLowerCase();
    p.style.display = name.includes(keyword) ? '' : 'none';
  });
});

// --- HIỆN/ẨN FORM THÊM SẢN PHẨM ---
const addBtn = document.getElementById('addProductBtn');
const form = document.getElementById('addProductForm');

addBtn.addEventListener('click', () => {
  form.classList.toggle('hidden');
});

// --- XỬ LÝ THÊM SẢN PHẨM ---
form.addEventListener('submit', e => {
  e.preventDefault();

  const name = document.getElementById('newName').value.trim();
  const price = document.getElementById('newPrice').value.trim();
  const desc = document.getElementById('newDesc').value.trim();

  if (!name || !price || price <= 0) {
    alert("Vui lòng nhập tên và giá hợp lệ!");
    return;
  }

  const newItem = document.createElement('article');
  newItem.className = 'product-item';
  newItem.innerHTML = `
    <h3 class="product-name">${name}</h3>
    <p>${desc}</p>
    <p class="product-price">${Number(price).toLocaleString()}₫</p>
  `;

  document.getElementById('product-list').prepend(newItem);
  form.reset();
  form.classList.add('hidden');
});
