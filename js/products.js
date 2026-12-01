const products = [
  {
    id: 1,
    name: "Cloud High",
    category: "basketball",
    price: 54990,
    oldPrice: null,
    badge: "Хит",
    color: "Белый",
    image: "images/products/sneaker-01.jpg",
    detail: "images/products/sneaker-01-detail.jpg",
    rating: 4.9,
    sizes: [39, 40, 41, 42, 43, 44, 45],
    description: "Высокие баскетбольные кроссовки из гладкой кожи. Ремешок на щиколотке фиксирует стопу, мягкая подошва смягчает приземление после прыжка.",
    features: ["Верх: натуральная кожа", "Подошва: резина", "Фиксирующий ремешок", "Вес пары: 980 г"]
  },
  {
    id: 2,
    name: "Neon Skate",
    category: "skate",
    price: 32990,
    oldPrice: null,
    badge: "Новинка",
    color: "Чёрный / мятный",
    image: "images/products/sneaker-02.jpg",
    detail: "images/products/sneaker-02-detail.jpg",
    rating: 4.7,
    sizes: [36, 37, 38, 39, 40, 41, 42],
    description: "Низкие кеды для скейтбординга с плоской вафельной подошвой. На носке замшевые вставки: они дольше выдерживают трение о шкурку деки.",
    features: ["Верх: замша и текстиль", "Подошва: вафельная резина", "Усиленный носок", "Вес пары: 760 г"]
  },
  {
    id: 3,
    name: "Dune Runner",
    category: "casual",
    price: 45990,
    oldPrice: null,
    badge: null,
    color: "Серый",
    image: "images/products/sneaker-03.jpg",
    detail: "images/products/sneaker-03-detail.jpg",
    rating: 4.6,
    sizes: [38, 39, 40, 41, 42, 43, 44],
    description: "Повседневные кроссовки в ретро-стиле из замши и сетки. Пара лёгкая, нога в ней не перегревается, поэтому в ней удобно долго гулять по городу.",
    features: ["Верх: замша и сетка", "Подошва: EVA + резина", "Мягкая стелька", "Вес пары: 820 г"]
  },
  {
    id: 4,
    name: "Canvas Classic Hi",
    category: "casual",
    price: 24990,
    oldPrice: 29990,
    badge: "−17%",
    color: "Тёмно-синий",
    image: "images/products/sneaker-04.jpg",
    detail: "images/products/sneaker-04-detail.jpg",
    rating: 4.8,
    sizes: [36, 37, 38, 39, 40, 41, 42, 43],
    description: "Классические высокие кеды из плотного хлопкового канваса с резиновым мыском и вулканизированной подошвой.",
    features: ["Верх: хлопковый канвас", "Подошва: вулканизированная резина", "Металлические люверсы", "Вес пары: 700 г"]
  },
  {
    id: 5,
    name: "Shadow Low",
    category: "casual",
    price: 39990,
    oldPrice: null,
    badge: null,
    color: "Чёрный",
    image: "images/products/sneaker-05.jpg",
    detail: "images/products/sneaker-05-detail.jpg",
    rating: 4.5,
    sizes: [39, 40, 41, 42, 43, 44],
    description: "Низкие кеды из чёрной кожи на белой подошве. Подходят и к джинсам, и к брюкам.",
    features: ["Верх: натуральная кожа", "Подошва: резина", "Перфорация для вентиляции", "Вес пары: 850 г"]
  },
  {
    id: 6,
    name: "Orbit Wave",
    category: "casual",
    price: 69990,
    oldPrice: null,
    badge: "Новинка",
    color: "Серый / оранжевый",
    image: "images/products/sneaker-06.jpg",
    detail: "images/products/sneaker-06-detail.jpg",
    rating: 4.9,
    sizes: [40, 41, 42, 43, 44, 45],
    description: "Массивные кроссовки с многослойным верхом и яркими вставками. Толстая подошва смягчает шаг, и к вечеру ноги устают меньше.",
    features: ["Верх: кожа, замша, сетка", "Подошва: двойная пена", "Светоотражающие детали", "Вес пары: 1050 г"]
  },
  {
    id: 7,
    name: "Flame Pair",
    category: "running",
    price: 49990,
    oldPrice: 59990,
    badge: "−17%",
    color: "Белый / коралловый",
    image: "images/products/sneaker-07.jpg",
    detail: "images/products/sneaker-07-detail.jpg",
    rating: 4.7,
    sizes: [36, 37, 38, 39, 40, 41],
    description: "Беговые кроссовки для темповых тренировок. Вязаная сетка плотно облегает стопу, пружинящая пена в подошве помогает отталкиваться.",
    features: ["Верх: вязаная сетка", "Подошва: пена с отскоком", "Дроп: 8 мм", "Вес пары: 520 г"]
  },
  {
    id: 8,
    name: "Swift Run",
    category: "running",
    price: 42990,
    oldPrice: null,
    badge: null,
    color: "Графит",
    image: "images/products/sneaker-08.jpg",
    detail: "images/products/sneaker-08-detail.jpg",
    rating: 4.6,
    sizes: [39, 40, 41, 42, 43, 44, 45],
    description: "Беговая модель на каждый день. Подходит для пробежек по асфальту и для зала, долго держит форму.",
    features: ["Верх: сетка", "Подошва: EVA", "Дроп: 10 мм", "Вес пары: 560 г"]
  },
  {
    id: 9,
    name: "Urban Hi",
    category: "skate",
    price: 34990,
    oldPrice: null,
    badge: "Хит",
    color: "Чёрный / белый",
    image: "images/products/sneaker-09.jpg",
    detail: "images/products/sneaker-09-detail.jpg",
    rating: 4.8,
    sizes: [37, 38, 39, 40, 41, 42, 43, 44],
    description: "Высокие скейтерские кеды с мягким воротником вокруг щиколотки. Сбоку полоса, подошва хорошо держит доску.",
    features: ["Верх: замша и канвас", "Подошва: вафельная резина", "Мягкий воротник", "Вес пары: 900 г"]
  },
  {
    id: 10,
    name: "Red Hoop",
    category: "basketball",
    price: 58990,
    oldPrice: null,
    badge: null,
    color: "Красный",
    image: "images/products/sneaker-10.jpg",
    detail: "images/products/sneaker-10-detail.jpg",
    rating: 4.7,
    sizes: [40, 41, 42, 43, 44, 45],
    description: "Баскетбольные кроссовки из красной замши. Устойчивая платформа и высокий борт защищают голеностоп при резких поворотах.",
    features: ["Верх: замша", "Подошва: резина с протектором", "Высокий борт", "Вес пары: 1000 г"]
  },
  {
    id: 11,
    name: "Night Pace",
    category: "running",
    price: 39990,
    oldPrice: 47990,
    badge: "−17%",
    color: "Чёрный",
    image: "images/products/sneaker-11.jpg",
    detail: "images/products/sneaker-11-detail.jpg",
    rating: 4.5,
    sizes: [38, 39, 40, 41, 42, 43, 44],
    description: "Чёрные беговые кроссовки для плохой погоды. Плотная сетка не пропускает пыль, протектор держит сцепление на мокром асфальте.",
    features: ["Верх: плотная сетка", "Подошва: резина с протектором", "Дроп: 10 мм", "Вес пары: 600 г"]
  },
  {
    id: 12,
    name: "Sand Trail",
    category: "running",
    price: 52990,
    oldPrice: null,
    badge: null,
    color: "Хаки",
    image: "images/products/sneaker-12.jpg",
    detail: "images/products/sneaker-12-detail.jpg",
    rating: 4.8,
    sizes: [39, 40, 41, 42, 43, 44],
    description: "Кроссовки для трейлраннинга и походов выходного дня. Защитный мысок и рельефная подошва рассчитаны на камни и песок.",
    features: ["Верх: сетка и синтетика", "Подошва: рельефная резина", "Защитный мысок", "Вес пары: 680 г"]
  }
];

const categoryNames = {
  running: "Бег",
  basketball: "Баскетбол",
  casual: "На каждый день",
  skate: "Скейт"
};

function getProductById(id) {
  return products.find(function (product) {
    return product.id === id;
  });
}

function formatPrice(value) {
  return value.toLocaleString("ru-RU") + "\u00A0₸";
}
