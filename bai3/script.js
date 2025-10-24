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

