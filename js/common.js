const CART_KEY = "krossLabCart";

// корзина в localStorage

function getCart() {
  const saved = localStorage.getItem(CART_KEY);
  if (saved === null) {
    return [];
  }
  return JSON.parse(saved);
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCounter();
}

function addToCart(id, size, qty) {
  const cart = getCart();
  const existing = cart.find(function (item) {
    return item.id === id && item.size === size;
  });

  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: id, size: size, qty: qty });
  }

  saveCart(cart);
}

function getCartCount() {
  let count = 0;
  getCart().forEach(function (item) {
    count += item.qty;
  });
  return count;
}

function updateCartCounter() {
  const counter = document.getElementById("cartCounter");
  if (!counter) {
    return;
  }
  const count = getCartCount();
  counter.textContent = count;

  if (count > 0) {
    counter.classList.remove("d-none");
  } else {
    counter.classList.add("d-none");
  }
}

// уведомление
function showToast(message) {
  const toastElement = document.getElementById("cartToast");
  if (!toastElement) {
    return;
  }
  document.getElementById("toastText").textContent = message;
  const toast = bootstrap.Toast.getOrCreateInstance(toastElement, { delay: 2500 });
  toast.show();
}

// анимация при прокрутке
function initReveal() {
  const elements = document.querySelectorAll(".reveal:not(.is-visible)");

  if (!("IntersectionObserver" in window)) {
    elements.forEach(function (el) {
      el.classList.add("is-visible");
    });
    return;
  }

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  elements.forEach(function (el) {
    observer.observe(el);
  });
}

// подписка
function initSubscribeForm() {
  const form = document.getElementById("subscribeForm");
  if (!form) {
    return;
  }
  const input = document.getElementById("subscribeEmail");
  const message = document.getElementById("subscribeMessage");

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const email = input.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (email === "") {
      message.textContent = "Введите e-mail";
      message.className = "subscribe__message is-error";
      input.classList.add("is-invalid");
    } else if (!emailPattern.test(email)) {
      message.textContent = "Проверьте адрес, например you@mail.kz";
      message.className = "subscribe__message is-error";
      input.classList.add("is-invalid");
    } else {
      message.textContent = "Вы подписаны. Промокод придёт на " + email;
      message.className = "subscribe__message is-success";
      input.classList.remove("is-invalid");
      form.reset();
    }
  });

  input.addEventListener("input", function () {
    input.classList.remove("is-invalid");
    message.textContent = "";
  });
}

document.addEventListener("DOMContentLoaded", function () {
  updateCartCounter();
  initReveal();
  initSubscribeForm();

  const yearElement = document.getElementById("currentYear");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
});
