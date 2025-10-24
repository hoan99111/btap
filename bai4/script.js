// --- DANH SÁCH SẢN PHẨM BAN ĐẦU ---
let products = [
  {
    name: "Sữa rửa mặt trà xanh",
    desc: "Làm sạch nhẹ nhàng, giảm dầu và mụn.",
    src: "https://product.hstatic.net/1000301613/product/sua-rua-mat-tra-xanh-150ml_1d3e5a023e82475b91ac346703167f13.jpg",
    price: 190000,
  },
  {
    name: "Kem dưỡng hoa cúc",
    desc: "Dưỡng ẩm sâu, làm dịu làn da nhạy cảm.",
    src: "https://product.hstatic.net/1000301613/product/kem-duong-hoa-cuc-50g_8f6f3f3e1f5b4e2e8e4f4c8e4d5c6a7b.jpg",
    price: 280000,
  },
  {
    name: "Mặt nạ đất sét thiên nhiên",
    desc: "Làm sạch sâu, se khít lỗ chân lông.",
    src: "https://xachtaynhat.net/wp-content/uploads/2020/05/mat-na-tro-Innisfre.jpg",
    price: 150000,
  },
];

// --- HIỂN THỊ SẢN PHẨM ---
const displayProducts = () => {
  const list = document.getElementById("product-list");
  list.innerHTML = ""; // Xóa nội dung cũ

  products.forEach((p) => {
    const item = document.createElement("article");
    item.className = "product-item";
    item.innerHTML = `
     <img src="${p.src}"
            />
      <h3 class="product-name">${p.name}</h3>
      <p>${p.desc}</p>
      <p class="product-price">${Number(p.price).toLocaleString()}₫</p>
    `;
    list.appendChild(item);
  });
};

// --- LƯU DỮ LIỆU VÀO localStorage ---
const saveData = () => {
  localStorage.setItem("products", JSON.stringify(products));
};

// --- LOAD DỮ LIỆU TỪ localStorage ---
const loadData = () => {
  const saved = localStorage.getItem("products");
  if (saved) {
    products = JSON.parse(saved);
  } else {
    saveData(); // lưu dữ liệu mẫu nếu chưa có
  }
  displayProducts();
};

// --- THÊM SẢN PHẨM MỚI ---
const addProduct = () => {
  const name = document.getElementById("newName").value.trim();
  const price = document.getElementById("newPrice").value.trim();
  const desc = document.getElementById("newDesc").value.trim();

  if (!name || !price || price <= 0) {
    alert("Vui lòng nhập tên và giá hợp lệ!");
    return;
  }

  const newProduct = { name, desc, price: Number(price) };
  products.unshift(newProduct); // thêm lên đầu danh sách
  saveData(); // lưu vào localStorage
  displayProducts(); // cập nhật lại giao diện
};

// --- XỬ LÝ FORM ---
const form = document.getElementById("addProductForm");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  addProduct();
  form.reset();
  form.classList.add("hidden");
});

// --- NÚT ẨN / HIỆN FORM ---
const addBtn = document.getElementById("addProductBtn");
addBtn.addEventListener("click", () => {
  form.classList.toggle("hidden");
});

// --- TÌM KIẾM ---
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", () => {
  const keyword = searchInput.value.toLowerCase();
  const items = document.querySelectorAll(".product-item");

  items.forEach((p) => {
    const name = p.querySelector(".product-name").textContent.toLowerCase();
    p.style.display = name.includes(keyword) ? "" : "none";
  });
});

// --- TỰ ĐỘNG LOAD KHI MỞ TRANG ---
window.onload = loadData;
