const products = [
  { id: "murakami", title: "Трилогия крысы", price: 549, category: "modern" },
  { id: "shusterman", title: "Междумир", price: 499, category: "fantasy" },
  { id: "hemingway", title: "Старик и море", price: 299, category: "classic" },
  { id: "dostoevsky", title: "Преступление и наказание", price: 599, category: "classic" },
];

let cart = [];

const productEls = document.querySelectorAll(".product");
const filterEl = document.querySelector("#categoryFilter");

const cartListEl = document.querySelector("#cartList");
const totalEl = document.querySelector("#total");
const payBtn = document.querySelector("#payBtn");
const clearBtn = document.querySelector("#clearBtn");

const saveCartToLocalStorage = () => {
  localStorage.setItem("cart", JSON.stringify(cart));
};

const loadCartFromLocalStorage = () => {
  const savedCart = localStorage.getItem("cart");

  if (savedCart) {
    cart = JSON.parse(savedCart);
  }
};

const calculateTotal = () => {
  let total = 0;
  cart.forEach(item => (total += item.price));
  return total;
};

const renderCart = () => {
  cartListEl.innerHTML = "";

  if (cart.length === 0) {
    const li = document.createElement("li");
    li.textContent = "Корзина пуста";
    cartListEl.appendChild(li);
    totalEl.textContent = "Итого: 0 ₽";
    return;
  }

  cart.forEach((item, index) => {
    const li = document.createElement("li");
    li.textContent = `${item.title} — ${item.price} ₽ `;

    const delBtn = document.createElement("button");
    delBtn.textContent = "Удалить";
    delBtn.style.marginLeft = "10px";

    delBtn.addEventListener("click", () => {
      cart.splice(index, 1);
      saveCartToLocalStorage();
      renderCart();
    });

    li.appendChild(delBtn);
    cartListEl.appendChild(li);
  });

  totalEl.textContent = "Итого: " + calculateTotal() + " ₽";
};

const addToCartFromElement = (el) => {
  const id = el.dataset.id;
  const title = el.dataset.title;
  const price = Number(el.dataset.price);

  cart.push({ id, title, price });
  saveCartToLocalStorage();
  renderCart();
};

productEls.forEach(productEl => {
  const btn = productEl.querySelector(".add-btn");
  btn.addEventListener("click", () => addToCartFromElement(productEl));
});

const applyFilter = (category) => {
  productEls.forEach(el => {
    const productCategory = el.dataset.category;
    if (category === "all" || productCategory === category) {
      el.style.display = "block";
    } else {
      el.style.display = "none";
    }
  });
};

filterEl.addEventListener("change", () => applyFilter(filterEl.value));

payBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Корзина пуста");
    return;
  }
  alert("Покупка прошла успешно!");
  cart = [];
  saveCartToLocalStorage();
  renderCart();
});

clearBtn.addEventListener("click", () => {
  cart = [];
  saveCartToLocalStorage();
  renderCart();
});

loadCartFromLocalStorage();
renderCart();