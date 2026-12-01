let currentCategory = "all";
let currentSearch = "";
let currentSort = "default";

// карточка товара
function createProductCard(product) {
  const column = document.createElement("div");
  column.className = "col-6 col-md-4 col-lg-3 reveal";

  let badgeHtml = "";
  if (product.badge) {
    const saleClass = product.oldPrice ? " badge-kross--sale" : "";
    badgeHtml = '<span class="badge-kross' + saleClass + '">' + product.badge + "</span>";
  }

  let oldPriceHtml = "";
  if (product.oldPrice) {
    oldPriceHtml = '<span class="price-old">' + formatPrice(product.oldPrice) + "</span>";
  }

  column.innerHTML =
    '<article class="product-card">' +
      '<div class="product-card__image">' +
        badgeHtml +
        '<img src="' + product.image + '" alt="Кроссовки ' + product.name + ", цвет " + product.color.toLowerCase() + '" width="900" height="900" loading="lazy">' +
      "</div>" +
      '<div class="product-card__body">' +
        '<span class="product-card__category">' + categoryNames[product.category] + "</span>" +
        '<h3 class="product-card__title"><a href="product.html?id=' + product.id + '">' + product.name + "</a></h3>" +
        '<div class="product-card__footer">' +
          '<div><span class="price">' + formatPrice(product.price) + "</span>" + oldPriceHtml + "</div>" +
          '<span class="rating"><span class="rating__star" aria-hidden="true">★</span> ' + product.rating + "</span>" +
        "</div>" +
      "</div>" +
    "</article>";

  return column;
}

// фильтр, поиск, сортировка
function getFilteredProducts() {
  let result = products.filter(function (product) {
    if (currentCategory === "all") {
      return true;
    }
    if (currentCategory === "sale") {
      return product.oldPrice !== null;
    }
    return product.category === currentCategory;
  });

  if (currentSearch !== "") {
    result = result.filter(function (product) {
      return product.name.toLowerCase().includes(currentSearch);
    });
  }

  result = result.slice();
  if (currentSort === "price-asc") {
    result.sort(function (a, b) { return a.price - b.price; });
  } else if (currentSort === "price-desc") {
    result.sort(function (a, b) { return b.price - a.price; });
  } else if (currentSort === "rating") {
    result.sort(function (a, b) { return b.rating - a.rating; });
  } else if (currentSort === "name") {
    result.sort(function (a, b) { return a.name.localeCompare(b.name); });
  }

  return result;
}

function pluralModels(count) {
  const lastTwo = count % 100;
  const last = count % 10;
  if (lastTwo >= 11 && lastTwo <= 14) return "моделей";
  if (last === 1) return "модель";
  if (last >= 2 && last <= 4) return "модели";
  return "моделей";
}

// вывод каталога
function renderCatalog() {
  const grid = document.getElementById("productGrid");
  const countText = document.getElementById("catalogCount");
  const list = getFilteredProducts();

  grid.innerHTML = "";

  if (list.length === 0) {
    grid.innerHTML =
      '<div class="col-12"><div class="empty-state">' +
        '<div class="empty-state__emoji" aria-hidden="true">🔍</div>' +
        "<h3>Ничего не нашлось</h3>" +
        '<p class="text-secondary">Попробуйте другое название или категорию</p>' +
      "</div></div>";
    countText.textContent = "";
    return;
  }

  list.forEach(function (product) {
    grid.appendChild(createProductCard(product));
  });

  countText.textContent = "Найдено: " + list.length + " " + pluralModels(list.length);

  initReveal();
}

function setActiveFilter(category) {
  currentCategory = category;
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach(function (button) {
    if (button.dataset.category === category) {
      button.classList.add("active");
    } else {
      button.classList.remove("active");
    }
  });
  renderCatalog();
}

// события
document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("filters").addEventListener("click", function (event) {
    const button = event.target.closest(".filter-btn");
    if (button) {
      setActiveFilter(button.dataset.category);
    }
  });

  document.getElementById("searchInput").addEventListener("input", function (event) {
    currentSearch = event.target.value.trim().toLowerCase();
    renderCatalog();
  });

  document.getElementById("sortSelect").addEventListener("change", function (event) {
    currentSort = event.target.value;
    renderCatalog();
  });

  const saleButtons = document.querySelectorAll("[data-filter-link]");
  saleButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      setActiveFilter(button.dataset.filterLink);
      document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
    });
  });

  const params = new URLSearchParams(window.location.search);
  const categoryFromUrl = params.get("category");
  if (categoryFromUrl && (categoryNames[categoryFromUrl] || categoryFromUrl === "sale")) {
    setActiveFilter(categoryFromUrl);
  } else {
    renderCatalog();
  }
});
