let galleryImages = [];
let galleryIndex = 0;
let quantity = 1;

function getProductIdFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return Number(params.get("id"));
}

// галерея

function showImage(index, instant) {
  if (index < 0) {
    index = galleryImages.length - 1;
  }
  if (index >= galleryImages.length) {
    index = 0;
  }
  galleryIndex = index;

  const mainImage = document.getElementById("galleryImage");

  if (instant) {
    mainImage.src = galleryImages[index].src;
    mainImage.alt = galleryImages[index].alt;
  } else {
    mainImage.classList.add("is-fading");
    setTimeout(function () {
      mainImage.src = galleryImages[index].src;
      mainImage.alt = galleryImages[index].alt;
      mainImage.classList.remove("is-fading");
    }, 200);
  }

  const thumbs = document.querySelectorAll(".gallery__thumb");
  thumbs.forEach(function (thumb, i) {
    thumb.classList.toggle("active", i === index);
  });
}

function renderThumbs() {
  const container = document.getElementById("galleryThumbs");
  container.innerHTML = "";

  galleryImages.forEach(function (image, index) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "gallery__thumb";
    button.setAttribute("aria-label", "Показать фото " + (index + 1));
    button.innerHTML = '<img src="' + image.src + '" alt="" width="88" height="88">';

    button.addEventListener("click", function () {
      showImage(index);
    });

    container.appendChild(button);
  });
}

// данные товара
function renderProduct(product) {
  document.title = product.name + " — купить кроссовки в KROSS LAB";
  document.querySelector('meta[name="description"]').setAttribute(
    "content",
    "Кроссовки " + product.name + " (" + product.color.toLowerCase() + ") за " + formatPrice(product.price) + ". " + product.description
  );

  document.getElementById("crumbCategory").textContent = categoryNames[product.category];
  document.getElementById("crumbCategory").href = "index.html?category=" + product.category + "#catalog";
  document.getElementById("crumbName").textContent = product.name;

  document.getElementById("productCategory").textContent = categoryNames[product.category];
  document.getElementById("productName").textContent = product.name;
  document.getElementById("productRating").textContent = product.rating;
  document.getElementById("productColor").textContent = product.color;
  document.getElementById("productPrice").textContent = formatPrice(product.price);
  document.getElementById("productOldPrice").textContent = product.oldPrice ? formatPrice(product.oldPrice) : "";
  document.getElementById("productDescription").textContent = product.description;

  const featureList = document.getElementById("productFeatures");
  product.features.forEach(function (feature) {
    const li = document.createElement("li");
    li.textContent = feature;
    featureList.appendChild(li);
  });

  const sizeList = document.getElementById("sizeList");
  for (let size = 36; size <= 45; size++) {
    const available = product.sizes.includes(size);
    const wrapper = document.createElement("div");
    wrapper.innerHTML =
      '<input type="radio" name="size" id="size' + size + '" value="' + size + '"' + (available ? "" : " disabled") + ">" +
      '<label for="size' + size + '"' + (available ? "" : ' class="opacity-25 text-decoration-line-through"') + ">" + size + "</label>";
    sizeList.appendChild(wrapper);
  }

  galleryImages = [
    { src: product.image, alt: "Кроссовки " + product.name + " — общий вид" },
    { src: product.detail, alt: "Кроссовки " + product.name + " — крупный план" },
    { src: "images/products/lifestyle.jpg", alt: "Кроссовки на ногах на улице" }
  ];
  renderThumbs();
  showImage(0, true);
}

// похожие модели
function renderRelated(product) {
  const sameCategory = products.filter(function (item) {
    return item.category === product.category && item.id !== product.id;
  });
  const others = products.filter(function (item) {
    return item.category !== product.category;
  });
  const related = sameCategory.concat(others).slice(0, 8);

  const track = document.getElementById("relatedTrack");
  related.forEach(function (item) {
    const card = createRelatedCard(item);
    track.appendChild(card);
  });
}

function createRelatedCard(product) {
  const article = document.createElement("article");
  article.className = "product-card";
  article.innerHTML =
    '<div class="product-card__image">' +
      (product.badge ? '<span class="badge-kross' + (product.oldPrice ? " badge-kross--sale" : "") + '">' + product.badge + "</span>" : "") +
      '<img src="' + product.image + '" alt="Кроссовки ' + product.name + '" width="900" height="900" loading="lazy">' +
    "</div>" +
    '<div class="product-card__body">' +
      '<span class="product-card__category">' + categoryNames[product.category] + "</span>" +
      '<h3 class="product-card__title"><a href="product.html?id=' + product.id + '">' + product.name + "</a></h3>" +
      '<div class="product-card__footer"><span class="price">' + formatPrice(product.price) + "</span>" +
      '<span class="rating"><span class="rating__star" aria-hidden="true">★</span> ' + product.rating + "</span></div>" +
    "</div>";
  return article;
}

// события
document.addEventListener("DOMContentLoaded", function () {
  const product = getProductById(getProductIdFromUrl());

  if (!product) {
    document.getElementById("productSection").classList.add("d-none");
    document.getElementById("notFound").classList.remove("d-none");
    document.getElementById("crumbName").textContent = "Не найдено";
    renderRelated(products[0]);
    return;
  }

  renderProduct(product);
  renderRelated(product);

  document.getElementById("galleryPrev").addEventListener("click", function () {
    showImage(galleryIndex - 1);
  });
  document.getElementById("galleryNext").addEventListener("click", function () {
    showImage(galleryIndex + 1);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "ArrowLeft") showImage(galleryIndex - 1);
    if (event.key === "ArrowRight") showImage(galleryIndex + 1);
  });

  const qtyValue = document.getElementById("qtyValue");
  document.getElementById("qtyMinus").addEventListener("click", function () {
    if (quantity > 1) {
      quantity--;
      qtyValue.textContent = quantity;
    }
  });
  document.getElementById("qtyPlus").addEventListener("click", function () {
    if (quantity < 10) {
      quantity++;
      qtyValue.textContent = quantity;
    }
  });

  const sizeList = document.getElementById("sizeList");
  const sizeError = document.getElementById("sizeError");
  sizeList.addEventListener("change", function () {
    sizeList.classList.remove("is-invalid");
    sizeError.textContent = "";
  });

  document.getElementById("addToCartBtn").addEventListener("click", function () {
    const checked = document.querySelector('input[name="size"]:checked');

    if (!checked) {
      sizeList.classList.add("is-invalid");
      sizeError.textContent = "Выберите размер, чтобы добавить в корзину";
      return;
    }

    const size = Number(checked.value);
    addToCart(product.id, size, quantity);
    showToast(product.name + ", размер " + size + " — в корзине!");

    const counter = document.getElementById("cartCounter");
    counter.classList.remove("bump");
    void counter.offsetWidth;
    counter.classList.add("bump");
  });

  const track = document.getElementById("relatedTrack");
  document.getElementById("relatedPrev").addEventListener("click", function () {
    track.scrollBy({ left: -track.clientWidth * 0.8 });
  });
  document.getElementById("relatedNext").addEventListener("click", function () {
    track.scrollBy({ left: track.clientWidth * 0.8 });
  });
});
