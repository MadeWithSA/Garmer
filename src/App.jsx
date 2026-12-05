import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import MobileBottomNav from './components/MobileBottomNav.jsx';
import HomePage from './pages/HomePage.jsx';
import CatalogPage from './pages/CatalogPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import FavoritesPage from './pages/FavoritesPage.jsx';
import AdminPage from './pages/AdminPage.jsx';

/* ============================================================
   1. КОНСТАНТЫ
   ============================================================ */
const PAGES = ['home', 'catalog', 'about', 'favorites', 'admin'];
const CATEGORIES = ['cakes', 'pastries', 'macarons', 'bakery', 'chocolate'];
// Чтобы добавить 4-й язык (TR, KZ): допишите код сюда и по одному значению в конец каждого массива словаря D.
const LANGS = ['uz', 'ru', 'en'];
const ADMIN_LOGIN = 'AdminSA';
const ADMIN_PASS = '1216';

/* ============================================================
   2. СЛОВАРЬ ПЕРЕВОДОВ  (ключ: [uz, ru, en])
   ============================================================ */
const D = {
  brand_tagline: ['Qandolatchilik san’ati', 'Искусство кондитерской', 'The Art of Patisserie'],
  nav_home: ['Bosh sahifa', 'Главная', 'Home'],
  nav_catalog: ['Katalog', 'Каталог', 'Catalog'],
  nav_about: ['Biz haqimizda', 'О нас', 'About'],
  nav_favorites: ['Sevimlilar', 'Избранное', 'Favorites'],
  nav_admin: ['Admin panel', 'Админ-панель', 'Admin panel'],
  login: ['Kirish', 'Войти', 'Sign in'],
  logout: ['Chiqish', 'Выйти', 'Log out'],
  cart: ['Savat', 'Корзина', 'Cart'],
  theme: ['Mavzu', 'Тема', 'Theme'],
  language: ['Til', 'Язык', 'Language'],
  menu: ['Menyu', 'Меню', 'Menu'],
  close: ['Yopish', 'Закрыть', 'Close'],
  cancel: ['Bekor qilish', 'Отмена', 'Cancel'],
  save: ['Saqlash', 'Сохранить', 'Save'],
  edit: ['Tahrirlash', 'Редактировать', 'Edit'],
  delete: ['O‘chirish', 'Удалить', 'Delete'],
  add_to_cart: ['Savatga', 'В корзину', 'Add to cart'],
  added_to_cart: ['savatga qo‘shildi', 'добавлено в корзину', 'added to cart'],
  add_fav: ['Sevimlilarga qo‘shish', 'В избранное', 'Add to favorites'],
  remove_fav: ['Sevimlilardan olib tashlash', 'Убрать из избранного', 'Remove from favorites'],
  added_fav: ['sevimlilarga qo‘shildi', 'добавлено в избранное', 'added to favorites'],
  removed_fav: ['sevimlilardan olib tashlandi', 'убрано из избранного', 'removed from favorites'],
  quick_view: ['Tez ko‘rish', 'Быстрый просмотр', 'Quick view'],
  quantity: ['Miqdori', 'Количество', 'Quantity'],
  total: ['Jami', 'Итого', 'Total'],
  badge_bestseller: ['Xit', 'Хит', 'Bestseller'],
  badge_new: ['Yangi', 'Новинка', 'New'],
  view_all: ['Barchasini ko‘rish', 'Смотреть все', 'View all'],
  search: ['Qidirish', 'Поиск', 'Search'],
  no_results: ['Hech narsa topilmadi', 'Ничего не найдено', 'Nothing found'],
  sort_default: ['Odatiy tartib', 'По умолчанию', 'Default order'],
  sort_price_asc: ['Arzonroq avval', 'Сначала дешевле', 'Price: low to high'],
  sort_price_desc: ['Qimmatroq avval', 'Сначала дороже', 'Price: high to low'],
  sort_name: ['Nomi bo‘yicha', 'По названию', 'By name'],

  hero_eyebrow: ['Avtorlik qandolatxonasi', 'Авторская кондитерская', 'Artisan patisserie'],
  hero_title: ['Shirinlik — bu san’at', 'Десерт — это искусство', 'Dessert is an art form'],
  hero_subtitle: [
    'Garmer — har bir tort va pirojnoe qo‘lda, sabr va muhabbat bilan yaratiladi.',
    'Garmer — каждый торт и пирожное создаются вручную, с терпением и любовью.',
    'Garmer — every cake and pastry is crafted by hand, with patience and love.',
  ],
  hero_cta: ['Katalogni ochish', 'Открыть каталог', 'Explore the catalog'],
  hero_cta2: ['Hikoyamiz', 'Наша история', 'Our story'],
  marquee_1: ['Qo‘lda tayyorlangan', 'Ручная работа', 'Handmade'],
  marquee_2: ['Tabiiy ingredientlar', 'Натуральные ингредиенты', 'Natural ingredients'],
  marquee_3: ['Fransuz texnikasi', 'Французская техника', 'French technique'],
  marquee_4: ['Har kuni yangi', 'Свежее каждый день', 'Fresh every day'],
  marquee_5: ['Premium shokolad', 'Премиальный шоколад', 'Premium chocolate'],
  marquee_6: ['Buyurtma asosida', 'На заказ', 'Made to order'],

  home_bestsellers: ['Eng ko‘p sotilganlar', 'Хиты продаж', 'Bestsellers'],
  home_bestsellers_sub: ['Mijozlarimizning sevimli shedevrlari', 'Любимые шедевры наших гостей', 'Our guests’ favorite masterpieces'],
  philosophy_title: ['Garmer falsafasi', 'Философия Garmer', 'The Garmer philosophy'],
  philosophy_text: [
    'Biz oddiy mahsulotni emas, lazzat tajribasini yaratamiz: eng sara ingredientlar, aniq texnika va mukammal ko‘rinish.',
    'Мы создаём не просто десерты, а гастрономический опыт: лучшие ингредиенты, точная техника и безупречная подача.',
    'We create more than desserts — we craft an experience: finest ingredients, precise technique and flawless presentation.',
  ],
  phil_1_t: ['Sara ingredientlar', 'Лучшие ингредиенты', 'Finest ingredients'],
  phil_1_d: ['Madagaskar vanili, Belgiya shokoladi va mavsumiy mevalar.', 'Мадагаскарская ваниль, бельгийский шоколад и сезонные фрукты.', 'Madagascar vanilla, Belgian chocolate and seasonal fruit.'],
  phil_2_t: ['Sabr va aniqlik', 'Терпение и точность', 'Patience and precision'],
  phil_2_d: ['Har bir retsept o‘nlab sinovlardan o‘tadi.', 'Каждый рецепт проходит десятки проб.', 'Every recipe goes through dozens of trials.'],
  phil_3_t: ['Go‘zallik tafsilotlarda', 'Красота в деталях', 'Beauty in detail'],
  phil_3_d: ['Har bir desert — kichik san’at asari.', 'Каждый десерт — маленькое произведение искусства.', 'Every dessert is a small work of art.'],
  reviews_title: ['Mijozlar fikri', 'Отзывы гостей', 'Guest reviews'],
  review_1_text: ['Velours Noir — umrimda yegan eng yaxshi tort. Mukammal muvozanat!', 'Velours Noir — лучший торт, что я пробовала. Идеальный баланс!', 'Velours Noir is the best cake I have ever had. Perfect balance!'],
  review_1_name: ['Madina K.', 'Мадина К.', 'Madina K.'],
  review_2_text: ['Makaronslar Parijdagidan qolishmaydi. Sovg‘a uchun ideal.', 'Макаронс не уступают парижским. Идеально в подарок.', 'The macarons rival the ones in Paris. Perfect as a gift.'],
  review_2_name: ['Aziz R.', 'Азиз Р.', 'Aziz R.'],
  review_3_text: ['Kruassanlar har ertalab yangi va qatlamli. Xizmat ham a’lo.', 'Круассаны каждое утро свежие и слоистые. Сервис тоже на высоте.', 'Croissants are fresh and flaky every morning. Service is superb too.'],
  review_3_name: ['Dilnoza S.', 'Дилноза С.', 'Dilnoza S.'],

  catalog_title: ['Bizning katalog', 'Наш каталог', 'Our catalog'],
  catalog_sub: ['Qo‘lda yaratilgan shirinliklar to‘plami', 'Коллекция десертов ручной работы', 'A collection of handcrafted desserts'],
  cat_all: ['Barchasi', 'Все', 'All'],
  cat_cakes: ['Tortlar', 'Торты', 'Cakes'],
  cat_pastries: ['Pirojnoyelar', 'Пирожные', 'Pastries'],
  cat_macarons: ['Makaronslar', 'Макаронс', 'Macarons'],
  cat_bakery: ['Pishiriqlar', 'Выпечка', 'Bakery'],
  cat_chocolate: ['Shokolad', 'Шоколад', 'Chocolate'],
  search_placeholder: ['Desert qidirish...', 'Найти десерт...', 'Search desserts...'],
  results_count: ['{n} ta topildi', 'Найдено: {n}', '{n} found'],

  about_title: ['Garmer haqida', 'О Garmer', 'About Garmer'],
  about_sub: ['Oilaviy oshxonadan butun dunyo ta’mlarigacha', 'От семейной кухни до вкусов со всего мира', 'From a family kitchen to flavors of the world'],
  about_story_title: ['Bizning hikoya', 'Наша история', 'Our story'],
  about_story_p1: [
    'Garmer 2014-yilda kichik oilaviy pekarnya sifatida boshlangan. Maqsadimiz oddiy edi — haqiqiy fransuz qandolatchiligini Toshkentga olib kelish.',
    'Garmer начался в 2014 году как небольшая семейная пекарня. Наша цель была проста — привнести настоящую французскую кондитерскую школу в Ташкент.',
    'Garmer began in 2014 as a small family bakery. Our goal was simple — to bring true French patisserie to Tashkent.',
  ],
  about_story_p2: [
    'Bugun jamoamizda o‘nlab kondiyterlar ishlaydi, lekin har bir desert hamon qo‘lda tayyorlanadi.',
    'Сегодня в нашей команде десятки кондитеров, но каждый десерт по-прежнему делается вручную.',
    'Today our team counts dozens of pastry chefs, yet every dessert is still made by hand.',
  ],
  about_chefs_title: ['Bosh kondiyterlar', 'Шеф-кондитеры', 'Our pastry chefs'],
  chef_1_name: ['Amir Garmer', 'Амир Гармер', 'Amir Garmer'],
  chef_1_role: ['Asoschi va bosh kondiyter', 'Основатель и шеф-кондитер', 'Founder & head pastry chef'],
  chef_2_name: ['Sofia Laurent', 'София Лоран', 'Sofia Laurent'],
  chef_2_role: ['Tortlar ustasi', 'Мастер тортов', 'Cake master'],
  chef_3_name: ['Jasur Karimov', 'Жасур Каримов', 'Jasur Karimov'],
  chef_3_role: ['Shokolad va makaronslar', 'Шоколад и макаронс', 'Chocolate & macarons'],
  about_process_title: ['Tayyorlash bosqichlari', 'Этапы приготовления', 'How we make it'],
  step_1_t: ['Tanlov', 'Отбор', 'Selection'],
  step_1_d: ['Ingredientlar qo‘lda tanlanadi.', 'Ингредиенты отбираются вручную.', 'Ingredients are selected by hand.'],
  step_2_t: ['Retsept', 'Рецептура', 'Recipe'],
  step_2_d: ['Aniq o‘lchov va vaqt.', 'Точные пропорции и время.', 'Exact proportions and timing.'],
  step_3_t: ['Pishirish', 'Выпечка', 'Baking'],
  step_3_d: ['Sekin va ehtiyotkorlik bilan.', 'Медленно и бережно.', 'Slow and gentle.'],
  step_4_t: ['Bezatish', 'Декор', 'Finishing'],
  step_4_d: ['Har bir detal qo‘lda.', 'Каждая деталь вручную.', 'Every detail by hand.'],
  stat_years: ['Yillik tajriba', 'Лет опыта', 'Years of craft'],
  stat_desserts: ['Mualliflik desertlari', 'Авторских десертов', 'Signature desserts'],
  stat_clients: ['Mamnun mijoz', 'Довольных гостей', 'Happy guests'],
  stat_awards: ['Mukofotlar', 'Наград', 'Awards'],
  about_gallery_title: ['Qandolatxonamiz', 'Наша кондитерская', 'Inside our patisserie'],

  fav_title: ['Sevimlilar', 'Избранное', 'Favorites'],
  fav_sub: ['Siz yoqtirgan desertlar', 'Десерты, которые вам понравились', 'Desserts you love'],
  fav_empty: ['Hozircha bo‘sh', 'Пока здесь пусто', 'Nothing here yet'],
  fav_empty_text: ['Yurakcha belgisini bosib desertni saqlang.', 'Нажмите на сердечко, чтобы сохранить десерт.', 'Tap the heart to save a dessert.'],
  fav_to_catalog: ['Katalogga o‘tish', 'Перейти в каталог', 'Go to catalog'],
  fav_move_all: ['Hammasini savatga', 'Всё в корзину', 'Add all to cart'],
  fav_clear: ['Tozalash', 'Очистить', 'Clear all'],
  fav_checkout: ['Buyurtma berish', 'Оформить заказ', 'Checkout'],

  cart_title: ['Savat', 'Корзина', 'Your cart'],
  cart_empty: ['Savat bo‘sh', 'Корзина пуста', 'Your cart is empty'],
  cart_clear: ['Savatni tozalash', 'Очистить корзину', 'Clear cart'],
  cart_checkout: ['Buyurtmani rasmiylashtirish', 'Оформить заказ', 'Place order'],
  checkout_name: ['Ismingiz', 'Ваше имя', 'Your name'],
  checkout_phone: ['Telefon', 'Телефон', 'Phone'],
  checkout_address: ['Yetkazib berish manzili', 'Адрес доставки', 'Delivery address'],
  order_fill: ['Ism va telefonni to‘ldiring', 'Заполните имя и телефон', 'Please enter your name and phone'],
  order_success: ['Buyurtma qabul qilindi! Tez orada bog‘lanamiz.', 'Заказ принят! Мы скоро свяжемся с вами.', 'Order received! We will contact you shortly.'],

  login_title: ['Administrator kirishi', 'Вход для администратора', 'Administrator sign in'],
  login_sub: ['Boshqaruv paneliga kirish uchun ma’lumotlarni kiriting', 'Введите данные для доступа к панели управления', 'Enter your credentials to open the dashboard'],
  login_label: ['Login', 'Логин', 'Login'],
  password_label: ['Parol', 'Пароль', 'Password'],
  login_submit: ['Kirish', 'Войти', 'Sign in'],
  login_error: ['Login yoki parol noto‘g‘ri', 'Неверный логин или пароль', 'Incorrect login or password'],
  login_welcome: ['Xush kelibsiz, AdminSA!', 'Добро пожаловать, AdminSA!', 'Welcome back, AdminSA!'],
  logout_done: ['Siz tizimdan chiqdingiz', 'Вы вышли из системы', 'You have been signed out'],
  access_denied: ['Kirish taqiqlangan', 'Доступ запрещён', 'Access denied'],
  access_denied_text: ['Bu sahifa faqat administratorlar uchun.', 'Эта страница доступна только администраторам.', 'This page is for administrators only.'],

  admin_title: ['Boshqaruv paneli', 'Панель управления', 'Admin dashboard'],
  kpi_total: ['Katalogdagi desertlar', 'Десертов в каталоге', 'Desserts in catalog'],
  kpi_avg: ['O‘rtacha narx', 'Средняя цена', 'Average price'],
  kpi_categories: ['Kategoriyalar', 'Категорий', 'Categories'],
  kpi_favs: ['Sevimlilardagi mahsulotlar', 'Товаров в избранном', 'Items in favorites'],
  admin_add_title: ['Yangi desert qo‘shish', 'Добавить десерт', 'Add a dessert'],
  admin_edit_title: ['Desertni tahrirlash', 'Редактирование десерта', 'Edit dessert'],
  field_image: ['Rasm', 'Изображение', 'Image'],
  field_image_url: ['Rasm havolasi (URL)', 'Ссылка на изображение (URL)', 'Image URL'],
  field_upload: ['Kompyuterdan yuklash', 'Загрузить с компьютера', 'Upload from computer'],
  field_name: ['Nomi', 'Название', 'Name'],
  field_category: ['Kategoriya', 'Категория', 'Category'],
  field_price: ['Narxi (UZS)', 'Цена (UZS)', 'Price (UZS)'],
  field_desc: ['Tarkibi va ta’mi', 'Состав и вкусовой профиль', 'Ingredients & taste'],
  admin_add_btn: ['Desert qo‘shish', 'Добавить десерт', 'Add dessert'],
  admin_save_btn: ['O‘zgarishlarni saqlash', 'Сохранить изменения', 'Save changes'],
  admin_search: ['Mahsulotlar bo‘yicha qidirish...', 'Поиск по товарам...', 'Search products...'],
  admin_list_title: ['Barcha mahsulotlar', 'Все товары', 'All products'],
  admin_confirm_delete: ['Bu desertni o‘chirasizmi?', 'Удалить этот десерт?', 'Delete this dessert?'],
  admin_reset: ['Katalogni standartga qaytarish', 'Сбросить каталог по умолчанию', 'Reset catalog to default'],
  admin_reset_confirm: ['Barcha o‘zgarishlar o‘chadi. Davom etamizmi?', 'Все изменения будут потеряны. Продолжить?', 'All changes will be lost. Continue?'],
  admin_added: ['Desert qo‘shildi', 'Десерт добавлен', 'Dessert added'],
  admin_updated: ['O‘zgarishlar saqlandi', 'Изменения сохранены', 'Changes saved'],
  admin_deleted: ['Desert o‘chirildi', 'Десерт удалён', 'Dessert deleted'],
  admin_reset_done: ['Katalog tiklandi', 'Каталог восстановлен', 'Catalog restored'],
  admin_fill_all: ['Barcha maydonlarni to‘ldiring (rasm, nom, narx, tavsif)', 'Заполните все поля (фото, название, цена, описание)', 'Fill in every field (image, name, price, description)'],
  col_photo: ['Rasm', 'Фото', 'Photo'],
  col_name: ['Nomi', 'Название', 'Name'],
  col_category: ['Kategoriya', 'Категория', 'Category'],
  col_price: ['Narx', 'Цена', 'Price'],
  col_actions: ['Amallar', 'Действия', 'Actions'],

  footer_about: ['Garmer — elita qandolatxona va avtorlik pekarnyasi.', 'Garmer — элитная кондитерская и авторская пекарня.', 'Garmer — an elite patisserie and artisan bakery.'],
  footer_contacts: ['Aloqa', 'Контакты', 'Contact'],
  footer_address: ['Toshkent, Amir Temur ko‘chasi 12', 'Ташкент, ул. Амира Темура, 12', '12 Amir Temur St, Tashkent'],
  footer_hours: ['Ish vaqti', 'Часы работы', 'Opening hours'],
  footer_hours_value: ['Har kuni 08:00 – 22:00', 'Ежедневно 08:00 – 22:00', 'Daily 08:00 – 22:00'],
  footer_nav: ['Sahifalar', 'Навигация', 'Navigate'],
  footer_subscribe: ['Yangiliklarga obuna', 'Подписка на новости', 'Newsletter'],
  footer_subscribe_ph: ['Email manzilingiz', 'Ваш email', 'Your email'],
  footer_subscribe_btn: ['Obuna bo‘lish', 'Подписаться', 'Subscribe'],
  footer_subscribed: ['Obuna uchun rahmat!', 'Спасибо за подписку!', 'Thank you for subscribing!'],
  footer_rights: ['Barcha huquqlar himoyalangan.', 'Все права защищены.', 'All rights reserved.'],
};

/* ============================================================
   3. ДЕМО-КАТАЛОГ (10 десертов)
   ============================================================ */
const L = (uz, ru, en) => ({ uz, ru, en });
const img = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=80`;

const DEFAULT_PRODUCTS = [
  { id: 'p1', category: 'cakes', price: 285000, badge: 'bestseller', img: img('1578985545062-69928b1d9587'),
    name: L('Velours Noir', 'Velours Noir', 'Velours Noir'),
    desc: L('Belgiya shokoladi mussi, kakao bisküviti va tuzli karamel yadrosi.', 'Мусс из бельгийского шоколада, какао-бисквит и сердцевина из солёной карамели.', 'Belgian chocolate mousse, cocoa sponge and a salted caramel core.') },
  { id: 'p2', category: 'cakes', price: 310000, badge: 'new', img: img('1464305795204-6f5bbfc7fb81'),
    name: L('Rose Pistache', 'Rose Pistache', 'Rose Pistache'),
    desc: L('Pista kremi, atirgul suvi va malina konfityuri.', 'Фисташковый крем, розовая вода и малиновый конфитюр.', 'Pistachio cream, rose water and raspberry confit.') },
  { id: 'p3', category: 'pastries', price: 38000, badge: null, img: img('1603532648955-039310d9ed75'),
    name: L('Éclair Vanille', 'Эклер Ваниль', 'Vanilla Éclair'),
    desc: L('Madagaskar vanilidagi krem va yupqa shokolad glazuri.', 'Крем на мадагаскарской ванили и тонкая шоколадная глазурь.', 'Madagascar vanilla cream under a thin chocolate glaze.') },
  { id: 'p4', category: 'pastries', price: 45000, badge: null, img: img('1612203985729-70726954388c'),
    name: L('Tarte Citron', 'Тарт Цитрон', 'Lemon Tart'),
    desc: L('Qumli xamir, limon kremi va yengil beze.', 'Песочное тесто, лимонный курд и лёгкая меренга.', 'Shortcrust pastry, lemon curd and a light meringue.') },
  { id: 'p5', category: 'macarons', price: 120000, badge: 'bestseller', img: img('1558961363-fa8fdf82db35'),
    name: L('Makaronslar Champagne ×6', 'Макаронс Champagne ×6', 'Champagne Macarons ×6'),
    desc: L('Shampan ganashi va oltin changli bodom qobig‘i.', 'Ганаш с шампанским и миндальные корпуса с золотой пудрой.', 'Champagne ganache in almond shells dusted with gold.') },
  { id: 'p6', category: 'macarons', price: 220000, badge: null, img: img('1587314168485-3236d6710814'),
    name: L('Makaronslar Framboise ×12', 'Макаронс Framboise ×12', 'Raspberry Macarons ×12'),
    desc: L('Malina va oq shokolad ganashi, 12 dona sovg‘a qutisida.', 'Малина и белый шоколад, 12 штук в подарочной коробке.', 'Raspberry and white chocolate, 12 pieces in a gift box.') },
  { id: 'p7', category: 'bakery', price: 28000, badge: 'bestseller', img: img('1555507036-ab1f4038808a'),
    name: L('Kruassan sariyog‘li', 'Круассан на масле', 'Butter Croissant'),
    desc: L('Fransuz sariyog‘ida 27 qatlamli xamir.', 'Тесто в 27 слоёв на французском масле.', '27 layers of dough made with French butter.') },
  { id: 'p8', category: 'bakery', price: 34000, badge: 'new', img: img('1509440159596-0249088772ff'),
    name: L('Brioche Dorée', 'Бриошь Дорée', 'Brioche Dorée'),
    desc: L('Yumshoq, tuxumli, asal va apelsin po‘sti bilan.', 'Нежная, на яйцах, с мёдом и цедрой апельсина.', 'Soft, egg-rich, with honey and orange zest.') },
  { id: 'p9', category: 'chocolate', price: 95000, badge: null, img: img('1549007994-cb92caebd54b'),
    name: L('Truffes Cacao', 'Трюфели Какао', 'Cocoa Truffles'),
    desc: L('Qo‘lda o‘ralgan 70% shokolad trüfellari, 12 dona.', 'Трюфели из шоколада 70% ручной раскатки, 12 штук.', 'Hand-rolled 70% dark chocolate truffles, 12 pieces.') },
  { id: 'p10', category: 'chocolate', price: 78000, badge: null, img: img('1511381939415-e44015466834'),
    name: L('Grand Cru plitka', 'Плитка Grand Cru', 'Grand Cru Bar'),
    desc: L('Bir xil hosildan olingan kakao, fındıq va dengiz tuzi bilan.', 'Какао одного урожая с фундуком и морской солью.', 'Single-harvest cocoa with hazelnut and sea salt.') },
];

/* ============================================================
   4. УТИЛИТЫ
   ============================================================ */
function useStored(key, initial) {
  const [value, setValue] = useState(() => {
    const fallback = typeof initial === 'function' ? initial() : initial;
    try {
      const raw = localStorage.getItem(key);
      return raw !== null ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  });
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage full / blocked */ }
  }, [key, value]);
  return [value, setValue];
}

const formatPrice = (n) =>
  `${String(Math.round(Number(n) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0')}\u00A0UZS`;

const pageFromHash = () => {
  const h = window.location.hash.replace(/^#\/?/, '');
  return PAGES.includes(h) ? h : 'home';
};

const svg = (d) => ({ size = 18 } = {}) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);
const IconClose = svg('M6 6l12 12M18 6L6 18');
const IconPlus = svg('M12 5v14M5 12h14');
const IconMinus = svg('M5 12h14');
const IconTrash = svg('M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3');
const IconLock = svg('M6 11h12v9H6zM8 11V8a4 4 0 018 0v3');
const IconHeart = svg('M12 20s-7-4.6-9-9.2C1.6 7.4 4 4 7.4 4c2 0 3.5 1 4.6 2.6C13.1 5 14.6 4 16.6 4 20 4 22.4 7.4 21 10.8 19 15.4 12 20 12 20z');
const IconBag = svg('M5 8h14l-1 12H6zM9 8V6a3 3 0 016 0v2');

/* ============================================================
   5. ГЛАВНЫЙ КОМПОНЕНТ
   ============================================================ */

function WinterSnowfall() {
  const flakes = Array.from({ length: 34 }, (_, i) => ({
    left: `${(i * 37.7) % 100}%`,
    delay: `${-((i * 0.83) % 18)}s`,
    duration: `${12 + ((i * 7) % 13)}s`,
    size: `${8 + ((i * 5) % 10)}px`,
    drift: `${((i * 17) % 90) - 45}px`,
    opacity: 0.28 + ((i * 11) % 55) / 100,
  }));
  return (
    <div className="winter-snow" aria-hidden="true">
      <style>{`
        .winter-snow{position:fixed;inset:0;z-index:180;overflow:hidden;pointer-events:none}
        .winter-flake{position:absolute;top:-28px;color:var(--snow-color,rgba(255,255,255,.9));font-family:serif;
          text-shadow:0 1px 8px rgba(120,160,190,.24);animation:winterFall var(--fall,18s) linear var(--delay,0s) infinite;
          will-change:transform;user-select:none}
        @keyframes winterFall{0%{transform:translate3d(0,-5vh,0) rotate(0deg)}
          50%{transform:translate3d(var(--drift),52vh,0) rotate(180deg)}
          100%{transform:translate3d(calc(var(--drift)*-.55),110vh,0) rotate(360deg)}}
        @media(prefers-reduced-motion:reduce){.winter-flake{animation:none;display:none}}
      `}</style>
      {flakes.map((f, i) => (
        <span key={i} className="winter-flake" style={{
          left:f.left, opacity:f.opacity, fontSize:f.size,
          '--delay':f.delay, '--fall':f.duration, '--drift':f.drift,
        }}>{i % 4 === 0 ? '❄' : i % 3 === 0 ? '✧' : '❅'}</span>
      ))}
    </div>
  );
}

export default function App() {
  /* ---- состояние ---- */
  const [lang, setLang] = useStored('garmer_lang', 'ru');
  const [theme, setTheme] = useStored('garmer_theme', 'light');
  const [festive, setFestive] = useStored('garmer_festive', true);
  const [products, setProducts] = useStored('garmer_products', () => DEFAULT_PRODUCTS);
  const [favorites, setFavorites] = useStored('garmer_favorites', []);
  const [cart, setCart] = useStored('garmer_cart', []);
  const [isAdmin, setIsAdmin] = useStored('garmer_is_admin', false);

  const [page, setPage] = useState(pageFromHash);
  const [loginOpen, setLoginOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [quick, setQuick] = useState(null);
  const [qvQty, setQvQty] = useState(1);
  const [toasts, setToasts] = useState([]);
  const [bump, setBump] = useState({ fav: 0, cart: 0 });
  const [loginForm, setLoginForm] = useState({ login: '', password: '' });
  const [loginError, setLoginError] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);
  const [order, setOrder] = useState({ name: '', phone: '', address: '' });
  const rootRef = useRef(null);

  const safeProducts = Array.isArray(products) ? products : DEFAULT_PRODUCTS;
  const safeLang = LANGS.includes(lang) ? lang : 'ru';

  /* ---- переводы ---- */
  const t = useCallback((key, vars) => {
    const entry = D[key];
    let s = entry ? entry[LANGS.indexOf(safeLang)] ?? entry[0] : key;
    if (vars) Object.keys(vars).forEach((k) => { s = s.replace(`{${k}}`, vars[k]); });
    return s;
  }, [safeLang]);

  const loc = useCallback((v) => {
    if (v && typeof v === 'object') return v[safeLang] || v.en || v.ru || Object.values(v)[0] || '';
    return v ?? '';
  }, [safeLang]);

  /* ---- побочные эффекты: тема, язык, роутинг, скролл-блокировка ---- */
  useEffect(() => { document.documentElement.setAttribute('data-theme', theme); }, [theme]);
  useEffect(() => { document.documentElement.lang = safeLang; document.title = 'Garmer — ' + t('brand_tagline'); }, [safeLang, t]);

  useEffect(() => {
    const onHash = () => { setPage(pageFromHash()); window.scrollTo({ top: 0 }); };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    document.body.style.overflow = loginOpen || cartOpen || quick ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [loginOpen, cartOpen, quick]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setLoginOpen(false); setCartOpen(false); setQuick(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Плавное появление блоков со скроллом: достаточно повесить className="reveal"
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !('IntersectionObserver' in window)) {
      root && root.querySelectorAll('.reveal').forEach((el) => el.classList.add('in'));
      return undefined;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    const scan = () => root.querySelectorAll('.reveal:not(.in)').forEach((el) => io.observe(el));
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(root, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, []);

  /* ---- навигация ---- */
  const navigate = useCallback((p) => {
    if (!PAGES.includes(p)) return;
    if (window.location.hash === `#/${p}`) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    window.location.hash = `#/${p}`;
  }, []);

  /* ---- тосты ---- */
  const showToast = useCallback((msg, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((a) => [...a.slice(-2), { id, msg, type }]);
    setTimeout(() => setToasts((a) => a.filter((x) => x.id !== id)), 3200);
  }, []);

  /* ---- тема / язык ---- */
  const toggleTheme = useCallback(() => setTheme((v) => (v === 'light' ? 'dark' : 'light')), [setTheme]);
  const toggleFestive = useCallback(() => setFestive((v) => !v), [setFestive]);

  /* ---- избранное ---- */
  const favoriteIds = useMemo(() => favorites.filter((id) => safeProducts.some((p) => p.id === id)), [favorites, safeProducts]);
  const isFav = useCallback((id) => favorites.includes(id), [favorites]);

  const toggleFav = useCallback((id) => {
    const p = safeProducts.find((x) => x.id === id);
    const was = favorites.includes(id);
    setFavorites((f) => (was ? f.filter((x) => x !== id) : [...f, id]));
    if (!was) setBump((b) => ({ ...b, fav: b.fav + 1 }));
    if (p) showToast(`${loc(p.name)} — ${t(was ? 'removed_fav' : 'added_fav')}`);
  }, [favorites, safeProducts, loc, t, showToast, setFavorites]);

  const clearFavs = useCallback(() => setFavorites([]), [setFavorites]);

  /* ---- корзина ---- */
  const addToCart = useCallback((id, qty = 1) => {
    const p = safeProducts.find((x) => x.id === id);
    if (!p) return;
    setCart((c) => {
      const found = c.find((i) => i.id === id);
      return found ? c.map((i) => (i.id === id ? { ...i, qty: i.qty + qty } : i)) : [...c, { id, qty }];
    });
    setBump((b) => ({ ...b, cart: b.cart + 1 }));
    showToast(`${loc(p.name)} — ${t('added_to_cart')}`);
  }, [safeProducts, loc, t, showToast, setCart]);

  const addAllFavsToCart = useCallback(() => {
    favoriteIds.forEach((id) => addToCart(id, 1));
  }, [favoriteIds, addToCart]);

  const changeQty = useCallback((id, delta) => {
    setCart((c) => c.map((i) => (i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i)));
  }, [setCart]);
  const removeFromCart = useCallback((id) => setCart((c) => c.filter((i) => i.id !== id)), [setCart]);
  const clearCart = useCallback(() => setCart([]), [setCart]);

  const cartItems = useMemo(
    () => cart.map((i) => ({ ...i, product: safeProducts.find((p) => p.id === i.id) })).filter((i) => i.product),
    [cart, safeProducts]
  );
  const cartCount = cartItems.reduce((s, i) => s + i.qty, 0);
  const cartTotal = cartItems.reduce((s, i) => s + i.qty * Number(i.product.price), 0);

  const submitOrder = (e) => {
    e.preventDefault();
    if (!order.name.trim() || !order.phone.trim()) { showToast(t('order_fill'), 'error'); return; }
    clearCart();
    setOrder({ name: '', phone: '', address: '' });
    setCartOpen(false);
    showToast(t('order_success'));
  };

  /* ---- CRUD товаров (для админки) ---- */
  const addProduct = useCallback((data) => {
    const item = { ...data, id: 'p' + Date.now(), price: Number(data.price), badge: 'new' };
    setProducts((p) => [item, ...(Array.isArray(p) ? p : [])]);
    showToast(t('admin_added'));
  }, [setProducts, showToast, t]);

  const updateProduct = useCallback((id, data) => {
    setProducts((p) => p.map((x) => (x.id === id ? { ...x, ...data, price: Number(data.price) } : x)));
    showToast(t('admin_updated'));
  }, [setProducts, showToast, t]);

  const deleteProduct = useCallback((id) => {
    setProducts((p) => p.filter((x) => x.id !== id));
    setFavorites((f) => f.filter((x) => x !== id));
    setCart((c) => c.filter((x) => x.id !== id));
    showToast(t('admin_deleted'));
  }, [setProducts, setFavorites, setCart, showToast, t]);

  const resetProducts = useCallback(() => {
    setProducts(DEFAULT_PRODUCTS);
    showToast(t('admin_reset_done'));
  }, [setProducts, showToast, t]);

  /* ---- авторизация ---- */
  const openLogin = useCallback(() => { setLoginError(false); setLoginOpen(true); }, []);

  const submitLogin = (e) => {
    e.preventDefault();
    if (loginForm.login.trim() === ADMIN_LOGIN && loginForm.password === ADMIN_PASS) {
      setIsAdmin(true);
      setLoginOpen(false);
      setLoginForm({ login: '', password: '' });
      setLoginError(false);
      showToast(t('login_welcome'));
      navigate('admin');
    } else {
      setLoginError(true);
      setShakeKey((k) => k + 1);
    }
  };

  const logout = useCallback(() => {
    setIsAdmin(false);
    showToast(t('logout_done'));
    if (pageFromHash() === 'admin') navigate('home');
  }, [setIsAdmin, showToast, t, navigate]);

  /* ---- быстрый просмотр ---- */
  const openQuickView = useCallback((p) => { setQvQty(1); setQuick(p); }, []);

  /* ---- общие пропсы для страниц ---- */
  const shared = {
    t, lang: safeLang, loc, fmt: formatPrice,
    products: safeProducts, categories: CATEGORIES,
    favorites: favoriteIds, isFav, toggleFav, clearFavs,
    cart: cartItems, addToCart, addAllFavsToCart,
    openQuickView, openCart: () => setCartOpen(true),
    navigate, showToast, festive,
  };
  const adminProps = {
    isAdmin, openLogin, addProduct, updateProduct, deleteProduct, resetProducts,
    favCount: favoriteIds.length,
  };

  let pageEl;
  if (page === 'catalog') pageEl = <CatalogPage {...shared} />;
  else if (page === 'about') pageEl = <AboutPage {...shared} />;
  else if (page === 'favorites') pageEl = <FavoritesPage {...shared} />;
  else if (page === 'admin') pageEl = <AdminPage {...shared} {...adminProps} />;
  else pageEl = <HomePage {...shared} />;

  /* ============================================================
     РЕНДЕР
     ============================================================ */
  return (
    <div className="gm-app" ref={rootRef}>
      <style>{CSS}</style>

      <Header
        t={t} lang={safeLang} setLang={setLang} langs={LANGS}
        theme={theme} toggleTheme={toggleTheme}
        page={page} navigate={navigate}
        favCount={favoriteIds.length} cartCount={cartCount} bump={bump}
        isAdmin={isAdmin} openLogin={openLogin} logout={logout}
        openCart={() => setCartOpen(true)}
        festive={festive} toggleFestive={toggleFestive}
      />
      {festive && <WinterSnowfall />}

      <main key={page} className="gm-page">{pageEl}</main>

      <Footer t={t} navigate={navigate} showToast={showToast} />

      <MobileBottomNav
        t={t}
        page={page}
        navigate={(p) => { setCartOpen(false); navigate(p); }}
        openCart={() => setCartOpen(true)}
        cartOpen={cartOpen}
        favCount={favoriteIds.length}
        cartCount={cartCount}
      />

      {/* ---------- Быстрый просмотр ---------- */}
      {quick && (
        <div className="gm-backdrop" onClick={() => setQuick(null)}>
          <div className="gm-modal gm-qv" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            <button className="gm-x" onClick={() => setQuick(null)} aria-label={t('close')}><IconClose /></button>
            <div className="gm-qv-img"><img src={quick.img} alt={loc(quick.name)} /></div>
            <div className="gm-qv-body">
              <span className="gm-chip">{t('cat_' + quick.category)}</span>
              <h3 className="gm-display">{loc(quick.name)}</h3>
              <p className="gm-muted">{loc(quick.desc)}</p>
              <div className="gm-qv-price">{formatPrice(quick.price)}</div>
              <div className="gm-qv-row">
                <div className="gm-qty">
                  <button onClick={() => setQvQty((q) => Math.max(1, q - 1))} aria-label="−"><IconMinus size={14} /></button>
                  <span>{qvQty}</span>
                  <button onClick={() => setQvQty((q) => q + 1)} aria-label="+"><IconPlus size={14} /></button>
                </div>
                <button className="gm-btn gm-btn-primary" onClick={() => { addToCart(quick.id, qvQty); setQuick(null); }}>
                  <IconBag size={16} /> {t('add_to_cart')}
                </button>
                <button className={'gm-icon-btn' + (isFav(quick.id) ? ' is-on' : '')} onClick={() => toggleFav(quick.id)}
                  aria-label={t(isFav(quick.id) ? 'remove_fav' : 'add_fav')}>
                  <IconHeart />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ---------- Корзина (выезжающая панель) ---------- */}
      <div className={'gm-overlay' + (cartOpen ? ' open' : '')} onClick={() => setCartOpen(false)} />
      <aside className={'gm-drawer' + (cartOpen ? ' open' : '')} aria-hidden={!cartOpen} aria-label={t('cart_title')}>
        <div className="gm-drawer-head">
          <h3 className="gm-display">{t('cart_title')}</h3>
          <button className="gm-x static" onClick={() => setCartOpen(false)} aria-label={t('close')}><IconClose /></button>
        </div>

        {cartItems.length === 0 ? (
          <div className="gm-empty small">
            <IconBag size={34} />
            <p>{t('cart_empty')}</p>
            <button className="gm-btn gm-btn-ghost" onClick={() => { setCartOpen(false); navigate('catalog'); }}>{t('nav_catalog')}</button>
          </div>
        ) : (
          <>
            <ul className="gm-cart-list">
              {cartItems.map(({ id, qty, product }) => (
                <li key={id}>
                  <img src={product.img} alt="" />
                  <div className="gm-cart-info">
                    <strong>{loc(product.name)}</strong>
                    <span className="gm-muted">{formatPrice(product.price)}</span>
                    <div className="gm-qty sm">
                      <button onClick={() => changeQty(id, -1)} aria-label="−"><IconMinus size={12} /></button>
                      <span>{qty}</span>
                      <button onClick={() => changeQty(id, 1)} aria-label="+"><IconPlus size={12} /></button>
                    </div>
                  </div>
                  <button className="gm-icon-btn sm" onClick={() => removeFromCart(id)} aria-label={t('delete')}><IconTrash size={15} /></button>
                </li>
              ))}
            </ul>

            <form className="gm-drawer-foot" onSubmit={submitOrder}>
              <div className="gm-total"><span>{t('total')}</span><strong>{formatPrice(cartTotal)}</strong></div>
              <input className="gm-input" placeholder={t('checkout_name')} value={order.name} onChange={(e) => setOrder({ ...order, name: e.target.value })} />
              <input className="gm-input" placeholder={t('checkout_phone')} inputMode="tel" value={order.phone} onChange={(e) => setOrder({ ...order, phone: e.target.value })} />
              <input className="gm-input" placeholder={t('checkout_address')} value={order.address} onChange={(e) => setOrder({ ...order, address: e.target.value })} />
              <button type="submit" className="gm-btn gm-btn-primary block">{t('cart_checkout')}</button>
              <button type="button" className="gm-link" onClick={clearCart}>{t('cart_clear')}</button>
            </form>
          </>
        )}
      </aside>

      {/* ---------- Вход администратора ---------- */}
      {loginOpen && (
        <div className="gm-backdrop" onClick={() => setLoginOpen(false)}>
          <form key={shakeKey} className={'gm-modal gm-login' + (loginError ? ' shake' : '')} onSubmit={submitLogin}
            role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="gm-x" onClick={() => setLoginOpen(false)} aria-label={t('close')}><IconClose /></button>
            <div className="gm-login-badge"><IconLock size={22} /></div>
            <h3 className="gm-display">{t('login_title')}</h3>
            <p className="gm-muted">{t('login_sub')}</p>

            <label className="gm-field">
              <span>{t('login_label')}</span>
              <input className="gm-input" autoFocus autoComplete="username" value={loginForm.login}
                onChange={(e) => { setLoginForm({ ...loginForm, login: e.target.value }); setLoginError(false); }} />
            </label>
            <label className="gm-field">
              <span>{t('password_label')}</span>
              <input className="gm-input" type="password" autoComplete="current-password" value={loginForm.password}
                onChange={(e) => { setLoginForm({ ...loginForm, password: e.target.value }); setLoginError(false); }} />
            </label>

            {loginError && <div className="gm-error" role="alert">{t('login_error')}</div>}
            <button type="submit" className="gm-btn gm-btn-primary block">{t('login_submit')}</button>
          </form>
        </div>
      )}

      {/* ---------- Toast ---------- */}
      <div className="gm-toasts" aria-live="polite">
        {toasts.map((x) => (
          <div key={x.id} className={'gm-toast ' + x.type}>{x.msg}</div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   6. ГЛОБАЛЬНЫЕ СТИЛИ (дизайн-система, темы, анимации)
   ============================================================ */
const CSS = `
:root{
  --font-display:'Cormorant Garamond','Playfair Display',Georgia,serif;
  --font-body:'Plus Jakarta Sans','Montserrat',system-ui,-apple-system,'Segoe UI',sans-serif;
  --accent-gold:#D4A373; --accent-rose:#C59B6D; --accent-champagne:#E6CCB2;
  --r-sm:10px; --r-md:16px; --r-lg:26px; --r-pill:999px;
  --ease:cubic-bezier(.22,.8,.24,1);
  --header-h:76px;
}
html[data-theme="light"]{
  --bg-primary:#F5EDE0; --bg-secondary:#EBDFCC; --card-bg:#FCF7EE;
  --text-primary:#1E1916; --text-muted:#6F6259; --accent:#B88655; --on-accent:#FFF9F0;
  --border:rgba(30,25,22,.11); --glass-bg:rgba(245,237,224,.78);
  --shadow:0 10px 30px rgba(60,40,20,.08); --glow:0 20px 44px rgba(184,134,85,.28);
  --overlay:rgba(24,18,14,.52); color-scheme:light;
}
html[data-theme="dark"]{
  --bg-primary:#120F0D; --bg-secondary:#181310; --card-bg:#1C1714;
  --text-primary:#F5EFE6; --text-muted:#B3A596; --accent:#E0B07B; --on-accent:#1E1916;
  --border:rgba(245,239,230,.11); --glass-bg:rgba(18,15,13,.7);
  --shadow:0 10px 30px rgba(0,0,0,.45); --glow:0 20px 44px rgba(224,176,123,.2);
  --overlay:rgba(0,0,0,.66); color-scheme:dark;
}
*,*::before,*::after{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg-primary);color:var(--text-primary);font-family:var(--font-body);
  font-size:16px;line-height:1.6;-webkit-font-smoothing:antialiased;transition:background-color .45s var(--ease),color .45s var(--ease)}
img{max-width:100%;display:block}
button{font:inherit;color:inherit;cursor:pointer;background:none;border:0;padding:0}
a{color:inherit}
::selection{background:var(--accent);color:var(--on-accent)}
:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
h1,h2,h3,h4{margin:0}
p{margin:0}

.gm-app{min-height:100vh;display:flex;flex-direction:column;overflow-x:clip}
.gm-page{flex:1;animation:fadeInUp .6s var(--ease) both}

.gm-display{font-family:var(--font-display);font-weight:600;letter-spacing:-.01em;line-height:1.1}
.gm-muted{color:var(--text-muted)}
.gm-container{width:100%;max-width:1240px;margin:0 auto;padding:0 clamp(16px,4vw,40px)}
.gm-section{padding:clamp(56px,9vw,110px) 0}
.gm-section.alt{background:var(--bg-secondary)}
.gm-eyebrow{display:inline-block;font-size:.8rem;letter-spacing:.14em;text-transform:uppercase;color:var(--accent);font-weight:600;margin-bottom:14px}
.gm-title{font-family:var(--font-display);font-weight:600;font-size:clamp(2.2rem,5vw,3.8rem);line-height:1.05;letter-spacing:-.015em}
.gm-sub{color:var(--text-muted);max-width:56ch;margin-top:14px}
.gm-chip{display:inline-block;padding:4px 12px;border-radius:var(--r-pill);font-size:.78rem;font-weight:600;
  background:color-mix(in srgb,var(--accent) 14%,transparent);color:var(--accent)}

/* кнопки */
.gm-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:13px 26px;border-radius:var(--r-pill);
  font-weight:600;font-size:.94rem;border:1px solid transparent;transition:transform .3s var(--ease),box-shadow .3s var(--ease),background-color .3s,color .3s,border-color .3s}
.gm-btn:hover{transform:translateY(-2px)}
.gm-btn:active{transform:translateY(0) scale(.98)}
.gm-btn-primary{background:var(--accent);color:var(--on-accent)}
.gm-btn-primary:hover{box-shadow:var(--glow)}
.gm-btn-ghost{border-color:var(--border);color:var(--text-primary)}
.gm-btn-ghost:hover{border-color:var(--accent);color:var(--accent)}
.gm-btn.block{width:100%}
.gm-btn.sm{padding:8px 16px;font-size:.84rem}
.gm-link{color:var(--text-muted);font-size:.86rem;text-decoration:underline;text-underline-offset:3px;align-self:center}
.gm-link:hover{color:var(--accent)}
.gm-icon-btn{width:44px;height:44px;border-radius:50%;display:inline-grid;place-items:center;border:1px solid var(--border);
  color:var(--text-primary);transition:transform .3s var(--ease),color .3s,border-color .3s,background-color .3s}
.gm-icon-btn:hover{border-color:var(--accent);color:var(--accent);transform:translateY(-2px)}
.gm-icon-btn.is-on{color:var(--on-accent);background:var(--accent);border-color:var(--accent)}
.gm-icon-btn.is-on svg{fill:currentColor}
.gm-icon-btn.sm{width:34px;height:34px}

/* формы */
.gm-field{display:flex;flex-direction:column;gap:6px;font-size:.86rem;font-weight:600;text-align:left}
.gm-input,.gm-select,.gm-textarea{width:100%;padding:13px 16px;border-radius:var(--r-sm);border:1px solid var(--border);
  background:var(--bg-primary);color:var(--text-primary);font:inherit;font-weight:400;transition:border-color .25s,box-shadow .25s}
.gm-input:focus,.gm-select:focus,.gm-textarea:focus{outline:none;border-color:var(--accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--accent) 22%,transparent)}
.gm-textarea{min-height:110px;resize:vertical}
.gm-error{color:#D6453D;font-size:.88rem;font-weight:600;animation:fadeInUp .3s var(--ease) both}

/* появление при скролле */
.reveal{opacity:0;transform:translateY(26px);transition:opacity .8s var(--ease),transform .8s var(--ease)}
.reveal.in{opacity:1;transform:none}

/* модальные окна */
.gm-backdrop{position:fixed;inset:0;z-index:300;display:grid;place-items:center;padding:20px;
  background:var(--overlay);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);animation:fadeIn .25s ease both}
.gm-modal{position:relative;width:100%;background:var(--glass-bg);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);
  background-color:var(--card-bg);border:1px solid var(--border);border-radius:var(--r-lg);box-shadow:var(--shadow);
  animation:scaleIn .4s var(--ease) both;max-height:92vh;overflow:auto}
.gm-x{position:absolute;top:14px;right:14px;z-index:2;width:38px;height:38px;border-radius:50%;display:grid;place-items:center;
  background:var(--bg-secondary);transition:transform .3s var(--ease),color .3s}
.gm-x:hover{transform:rotate(90deg);color:var(--accent)}
.gm-x.static{position:static}

.gm-login{max-width:420px;padding:38px 32px 32px;display:flex;flex-direction:column;gap:16px;text-align:center}
.gm-login h3{font-size:2rem}
.gm-login-badge{width:56px;height:56px;border-radius:50%;margin:0 auto;display:grid;place-items:center;
  background:color-mix(in srgb,var(--accent) 16%,transparent);color:var(--accent)}
.gm-login.shake{animation:shake .5s cubic-bezier(.36,.07,.19,.97) both}

.gm-qv{max-width:880px;display:grid;grid-template-columns:1fr 1fr;overflow:hidden}
.gm-qv-img{min-height:360px}
.gm-qv-img img{width:100%;height:100%;object-fit:cover}
.gm-qv-body{padding:40px 34px;display:flex;flex-direction:column;gap:14px;justify-content:center;align-items:flex-start}
.gm-qv-body h3{font-size:2.3rem}
.gm-qv-price{font-family:var(--font-display);font-size:1.9rem;font-weight:600;color:var(--accent)}
.gm-qv-row{display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-top:6px}

.gm-qty{display:inline-flex;align-items:center;border:1px solid var(--border);border-radius:var(--r-pill);overflow:hidden}
.gm-qty button{width:38px;height:42px;display:grid;place-items:center;transition:background-color .2s,color .2s}
.gm-qty button:hover{background:var(--bg-secondary);color:var(--accent)}
.gm-qty span{min-width:30px;text-align:center;font-weight:600}
.gm-qty.sm button{width:28px;height:30px}
.gm-qty.sm{margin-top:6px;align-self:flex-start}

/* корзина-drawer */
.gm-overlay{position:fixed;inset:0;z-index:250;background:var(--overlay);backdrop-filter:blur(4px);opacity:0;pointer-events:none;transition:opacity .35s}
.gm-overlay.open{opacity:1;pointer-events:auto}
.gm-drawer{position:fixed;top:0;right:0;bottom:0;z-index:260;width:min(430px,100%);display:flex;flex-direction:column;
  background:var(--card-bg);border-left:1px solid var(--border);box-shadow:var(--shadow);
  transform:translateX(104%);transition:transform .5s var(--ease)}
.gm-drawer.open{transform:none}
.gm-drawer-head{display:flex;justify-content:space-between;align-items:center;padding:22px 24px;border-bottom:1px solid var(--border)}
.gm-drawer-head h3{font-size:1.8rem}
.gm-cart-list{list-style:none;margin:0;padding:8px 24px;overflow:auto;flex:1}
.gm-cart-list li{display:flex;gap:14px;align-items:center;padding:14px 0;border-bottom:1px solid var(--border)}
.gm-cart-list img{width:68px;height:68px;border-radius:var(--r-sm);object-fit:cover;flex:none}
.gm-cart-info{flex:1;display:flex;flex-direction:column;font-size:.92rem;min-width:0}
.gm-drawer-foot{padding:18px 24px 24px;display:flex;flex-direction:column;gap:10px;border-top:1px solid var(--border)}
.gm-total{display:flex;justify-content:space-between;align-items:baseline;font-size:1.02rem}
.gm-total strong{font-family:var(--font-display);font-size:1.6rem;color:var(--accent)}
.gm-empty{display:flex;flex-direction:column;align-items:center;gap:14px;text-align:center;color:var(--text-muted)}
.gm-empty.small{padding:60px 24px}

/* toasts */
.gm-toasts{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:400;display:flex;flex-direction:column;gap:10px;align-items:center;pointer-events:none;width:calc(100% - 32px)}
.gm-toast{max-width:460px;padding:13px 22px;border-radius:var(--r-pill);font-size:.9rem;font-weight:600;
  background:var(--text-primary);color:var(--bg-primary);box-shadow:var(--shadow);animation:toastIn .45s var(--ease) both}
.gm-toast.error{background:#D6453D;color:#FFF9F0}

/* ключевые кадры */
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes fadeInUp{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}
@keyframes scaleIn{from{opacity:0;transform:scale(.94) translateY(10px)}to{opacity:1;transform:none}}
@keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
@keyframes shake{10%,90%{transform:translateX(-2px)}20%,80%{transform:translateX(4px)}30%,50%,70%{transform:translateX(-8px)}40%,60%{transform:translateX(8px)}}
@keyframes toastIn{from{opacity:0;transform:translateY(18px) scale(.96)}to{opacity:1;transform:none}}
@keyframes pulseBadge{0%{transform:scale(1)}35%{transform:scale(1.45)}100%{transform:scale(1)}}
@keyframes marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
@keyframes spinSlow{to{transform:rotate(360deg)}}
@keyframes twinkle{0%,100%{opacity:.65;filter:brightness(.9)}50%{opacity:1;filter:brightness(1.5)}}
@keyframes twinkleStar{0%,100%{opacity:.55;transform:scale(.85) rotate(0)}50%{opacity:1;transform:scale(1.15) rotate(18deg)}}
@keyframes swing{0%,100%{transform:rotate(-7deg)}50%{transform:rotate(7deg)}}
@keyframes glowPulse{0%,100%{box-shadow:0 0 0 rgba(184,134,85,0)}50%{box-shadow:0 0 22px color-mix(in srgb,var(--accent) 25%,transparent)}}
@keyframes wordIn{from{opacity:0;transform:translateY(24px) rotate(2deg)}to{opacity:1;transform:none}}

@media (max-width:820px){
  .gm-qv{grid-template-columns:1fr}
  .gm-qv-img{min-height:240px;max-height:280px}
  .gm-qv-body{padding:26px 22px}
}

/* ---------- Мобильная нижняя панель навигации (Glassmorphism + Safe Area) ---------- */
.gm-mobile-nav{display:none}
@media (max-width:820px){
  .gm-app{padding-bottom:calc(74px + env(safe-area-inset-bottom,0px))}
  .gm-toasts{bottom:calc(84px + env(safe-area-inset-bottom,0px))}
  .gm-mobile-nav{
    display:block;position:fixed;left:0;right:0;bottom:0;z-index:240;
    background:color-mix(in srgb,var(--card-bg) 78%,transparent);
    backdrop-filter:blur(20px) saturate(180%);
    -webkit-backdrop-filter:blur(20px) saturate(180%);
    border-top:1px solid var(--border);
    box-shadow:0 -8px 28px rgba(0,0,0,.08);
    padding-bottom:env(safe-area-inset-bottom,0px);
    transition:background-color .35s var(--ease),border-color .35s var(--ease);
  }
}
.gm-mobile-nav__inner{
  display:grid;grid-template-columns:repeat(4,1fr);align-items:center;
  max-width:540px;height:64px;margin:0 auto;padding:4px 8px;
}
.gm-mobile-nav__item{
  position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;
  gap:3px;height:54px;border:none;background:transparent;color:var(--text-muted);
  cursor:pointer;border-radius:14px;-webkit-tap-highlight-color:transparent;
  transition:color .25s var(--ease),transform .18s var(--ease);
}
.gm-mobile-nav__item:active{transform:scale(.92)}
.gm-mobile-nav__glow{
  position:absolute;inset:2px 6px;border-radius:14px;
  background:color-mix(in srgb,var(--accent) 15%,transparent);
  opacity:0;transform:scale(.85);
  transition:opacity .25s var(--ease),transform .25s var(--ease);
  pointer-events:none;
}
.gm-mobile-nav__item.is-active{color:var(--accent);font-weight:600}
.gm-mobile-nav__item.is-active .gm-mobile-nav__glow{opacity:1;transform:scale(1)}
.gm-mobile-nav__icon{
  position:relative;display:flex;align-items:center;justify-content:center;
  width:26px;height:24px;transition:transform .25s var(--ease);
}
.gm-mobile-nav__item.is-active .gm-mobile-nav__icon{transform:translateY(-1px)}
.gm-mobile-nav__badge{
  position:absolute;top:-5px;right:-11px;min-width:17px;height:17px;padding:0 4px;
  border-radius:999px;background:var(--accent);color:var(--on-accent);
  font-size:10px;font-weight:700;line-height:17px;text-align:center;
  box-shadow:0 2px 6px color-mix(in srgb,var(--accent) 45%,transparent);
  border:1.5px solid var(--card-bg);animation:pulseBadge .35s var(--ease);
}
.gm-mobile-nav__label{
  font-size:11px;line-height:1.1;letter-spacing:.01em;white-space:nowrap;
}
@media (max-width:350px){
  .gm-mobile-nav__inner{padding:4px 2px}
  .gm-mobile-nav__label{font-size:10px}
}

@media (prefers-reduced-motion:reduce){
  *,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}
  .reveal{opacity:1;transform:none}
}
`;
