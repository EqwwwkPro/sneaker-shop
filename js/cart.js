const DELIVERY_PRICE = 1500;
const FREE_DELIVERY_FROM = 50000;
const PROMO_CODE = "KROSS10";

let promoApplied = false;

// вывод корзины
function renderCart() {
  const cart = getCart();
  const list = document.getElementById("cartList");
  const emptyBlock = document.getElementById("cartEmpty");
  const content = document.getElementById("cartContent");

  if (cart.length === 0) {
    emptyBlock.classList.remove("d-none");
    content.classList.add("d-none");
    return;
  }

  emptyBlock.classList.add("d-none");
  content.classList.remove("d-none");
  list.innerHTML = "";

  cart.forEach(function (item, index) {
    const product = getProductById(item.id);
    if (!product) {
      return;
    }

    const row = document.createElement("article");
    row.className = "cart-item";
    row.innerHTML =
      '<img class="cart-item__image" src="' + product.image + '" alt="Кроссовки ' + product.name + '" width="110" height="110">' +
      "<div>" +
        '<h3 class="cart-item__title"><a href="product.html?id=' + product.id + '">' + product.name + "</a></h3>" +
        '<p class="cart-item__meta">Размер ' + item.size + " · " + product.color + " · " + formatPrice(product.price) + " / пара</p>" +
        '<div class="qty qty--small">' +
          '<button type="button" data-action="minus" data-index="' + index + '" aria-label="Уменьшить количество">−</button>' +
          '<span class="qty__value">' + item.qty + "</span>" +
          '<button type="button" data-action="plus" data-index="' + index + '" aria-label="Увеличить количество">+</button>' +
        "</div>" +
      "</div>" +
      '<div class="cart-item__side">' +
        '<span class="price">' + formatPrice(product.price * item.qty) + "</span>" +
        '<button type="button" class="cart-item__remove" data-action="remove" data-index="' + index + '">Удалить</button>' +
      "</div>";

    list.appendChild(row);
  });

  renderSummary();
}

// подсчёт суммы
function calculateTotals() {
  const cart = getCart();
  let subtotal = 0;
  let count = 0;

  cart.forEach(function (item) {
    const product = getProductById(item.id);
    if (product) {
      subtotal += product.price * item.qty;
      count += item.qty;
    }
  });

  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const afterDiscount = subtotal - discount;

  const deliveryType = document.querySelector('input[name="delivery"]:checked').value;
  let delivery = 0;
  if (deliveryType === "courier" && afterDiscount < FREE_DELIVERY_FROM) {
    delivery = DELIVERY_PRICE;
  }

  return {
    count: count,
    subtotal: subtotal,
    discount: discount,
    delivery: delivery,
    total: afterDiscount + delivery,
    afterDiscount: afterDiscount,
    deliveryType: deliveryType
  };
}

function renderSummary() {
  const totals = calculateTotals();

  document.getElementById("sumCount").textContent = totals.count;
  document.getElementById("sumSubtotal").textContent = formatPrice(totals.subtotal);
  document.getElementById("sumDiscount").textContent = totals.discount > 0 ? "−" + formatPrice(totals.discount) : "0 ₸";
  document.getElementById("sumDelivery").textContent = totals.delivery > 0 ? formatPrice(totals.delivery) : "Бесплатно";
  document.getElementById("sumTotal").textContent = formatPrice(totals.total);

  const hint = document.getElementById("freeDeliveryHint");
  if (totals.deliveryType === "courier" && totals.afterDiscount < FREE_DELIVERY_FROM) {
    hint.textContent = "До бесплатной доставки осталось " + formatPrice(FREE_DELIVERY_FROM - totals.afterDiscount);
  } else {
    hint.textContent = "";
  }

  renderDeliveryDate();
}

// дата доставки
function renderDeliveryDate() {
  const deliveryType = document.querySelector('input[name="delivery"]:checked').value;
  const city = document.getElementById("city").value;
  const date = new Date();

  let text;
  if (deliveryType === "pickup") {
    date.setDate(date.getDate() + 1);
    text = "Заберите заказ начиная с ";
  } else {
    const days = (city === "Алматы" || city === "Астана") ? 2 : 5;
    date.setDate(date.getDate() + days);
    text = "Ориентировочная дата доставки: ";
  }

  const formatted = date.toLocaleDateString("ru-RU", {
    weekday: "long",
    day: "numeric",
    month: "long"
  });

  document.getElementById("deliveryDate").textContent = "📅 " + text + formatted;
  return formatted;
}

// изменение количества
function changeCartItem(action, index) {
  const cart = getCart();

  if (action === "plus" && cart[index].qty < 10) {
    cart[index].qty++;
  } else if (action === "minus") {
    cart[index].qty--;
    if (cart[index].qty === 0) {
      cart.splice(index, 1);
    }
  } else if (action === "remove") {
    cart.splice(index, 1);
  }

  saveCart(cart);
  renderCart();
}

// проверка формы

function setError(input, errorId, message) {
  input.classList.add("is-invalid");
  document.getElementById(errorId).textContent = message;
  return false;
}

function clearError(input, errorId) {
  input.classList.remove("is-invalid");
  document.getElementById(errorId).textContent = "";
  return true;
}

function validateName() {
  const input = document.getElementById("name");
  const value = input.value.trim();
  const namePattern = /^[a-zA-Zа-яА-ЯёЁәғқңөұүһіӘҒҚҢӨҰҮҺІ\s-]+$/;

  if (value === "") {
    return setError(input, "nameError", "Введите имя");
  }
  if (value.length < 2) {
    return setError(input, "nameError", "Имя слишком короткое");
  }
  if (!namePattern.test(value)) {
    return setError(input, "nameError", "Имя может содержать только буквы");
  }
  return clearError(input, "nameError");
}

function validatePhone() {
  const input = document.getElementById("phone");
  const digits = input.value.replace(/\D/g, "");

  if (digits === "") {
    return setError(input, "phoneError", "Введите номер телефона");
  }
  if (digits.length !== 11 || (digits[0] !== "7" && digits[0] !== "8")) {
    return setError(input, "phoneError", "Формат: +7 700 123 45 67");
  }
  return clearError(input, "phoneError");
}

function validateEmail() {
  const input = document.getElementById("email");
  const value = input.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  if (value === "") {
    return setError(input, "emailError", "Введите e-mail");
  }
  if (!emailPattern.test(value)) {
    return setError(input, "emailError", "Проверьте адрес: например, you@mail.kz");
  }
  return clearError(input, "emailError");
}

function validateCity() {
  const input = document.getElementById("city");
  if (input.value === "") {
    return setError(input, "cityError", "Выберите город");
  }
  return clearError(input, "cityError");
}

function validateAddress() {
  const input = document.getElementById("address");
  const deliveryType = document.querySelector('input[name="delivery"]:checked').value;

  if (deliveryType === "pickup") {
    return clearError(input, "addressError");
  }
  if (input.value.trim().length < 5) {
    return setError(input, "addressError", "Укажите улицу, дом и квартиру");
  }
  return clearError(input, "addressError");
}

function validateAgreement() {
  const input = document.getElementById("agree");
  if (!input.checked) {
    return setError(input, "agreeError", "Нужно согласие, чтобы оформить заказ");
  }
  return clearError(input, "agreeError");
}

// события
document.addEventListener("DOMContentLoaded", function () {
  renderCart();

  document.getElementById("cartList").addEventListener("click", function (event) {
    const button = event.target.closest("[data-action]");
    if (button) {
      changeCartItem(button.dataset.action, Number(button.dataset.index));
    }
  });

  document.getElementById("clearCartBtn").addEventListener("click", function () {
    if (confirm("Удалить все товары из корзины?")) {
      saveCart([]);
      renderCart();
    }
  });

  document.getElementById("promoForm").addEventListener("submit", function (event) {
    event.preventDefault();
    const code = document.getElementById("promoInput").value.trim().toUpperCase();
    const message = document.getElementById("promoMessage");

    if (code === PROMO_CODE) {
      promoApplied = true;
      message.textContent = "Промокод применён: −10%";
      message.style.color = "#d7ff3a";
    } else {
      promoApplied = false;
      message.textContent = "Такого промокода нет";
      message.style.color = "#ff8a75";
    }
    renderSummary();
  });

  const deliveryRadios = document.querySelectorAll('input[name="delivery"]');
  deliveryRadios.forEach(function (radio) {
    radio.addEventListener("change", function () {
      const addressGroup = document.getElementById("addressGroup");
      if (radio.value === "pickup") {
        addressGroup.classList.add("d-none");
      } else {
        addressGroup.classList.remove("d-none");
      }
      validateAddress();
      renderSummary();
    });
  });

  document.getElementById("city").addEventListener("change", function () {
    validateCity();
    renderDeliveryDate();
  });

  document.getElementById("name").addEventListener("blur", validateName);
  document.getElementById("phone").addEventListener("blur", validatePhone);
  document.getElementById("email").addEventListener("blur", validateEmail);
  document.getElementById("address").addEventListener("blur", validateAddress);
  document.getElementById("agree").addEventListener("change", validateAgreement);

  const form = document.getElementById("orderForm");
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const checks = [
      validateName(),
      validatePhone(),
      validateEmail(),
      validateCity(),
      validateAddress(),
      validateAgreement()
    ];

    const isValid = checks.every(function (result) {
      return result === true;
    });

    if (!isValid) {
      const firstError = form.querySelector(".is-invalid");
      if (firstError) {
        firstError.focus();
      }
      return;
    }

    const formData = new FormData(form);
    const totals = calculateTotals();
    const deliveryDate = renderDeliveryDate();
    const orderNumber = "KL-" + String(Date.now()).slice(-6);

    document.getElementById("orderNumber").textContent = orderNumber;
    document.getElementById("orderText").textContent =
      formData.get("name").trim() + ", спасибо! Сумма заказа — " + formatPrice(totals.total) +
      ". " + (totals.deliveryType === "pickup" ? "Забрать можно с " : "Курьер привезёт заказ ") + deliveryDate +
      ". Подтверждение отправим на " + formData.get("email").trim() + ".";

    const modal = new bootstrap.Modal(document.getElementById("orderModal"));
    modal.show();

    saveCart([]);
    form.reset();
    document.getElementById("addressGroup").classList.remove("d-none");
    promoApplied = false;
  });

  document.getElementById("orderModal").addEventListener("hidden.bs.modal", function () {
    renderCart();
  });
});
