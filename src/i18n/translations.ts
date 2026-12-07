import type { DietaryTag, DishCategory, HallZone, Locale } from '../types/restaurant';

export interface Translations {
  skipToContent: string;
  brandTagline: string;
  meta: {
    title: string;
    description: string;
  };
  common: {
    close: string;
    dismiss: string;
    copy: string;
    copied: string;
    copyFailed: string;
  };
  nav: {
    menu: string;
    booking: string;
    about: string;
    gallery: string;
    contacts: string;
    myBookings: string;
    bookBtn: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaBook: string;
    ctaMenu: string;
    hoursLabel: string;
    hoursValue: string;
    addressLabel: string;
    addressValue: string;
    openKitchenNote: string;
    ratingText: string;
    ratingAria: string;
  };
  menu: {
    eyebrow: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allCategories: string;
    categories: Record<DishCategory, string>;
    tags: Record<DietaryTag, string>;
    addToOrder: string;
    added: string;
    details: string;
    emptyTitle: string;
    emptySubtitle: string;
    resetFilters: string;
    modalIngredients: string;
    modalPairing: string;
    modalNutrition: string;
    close: string;
    resultsCount: (count: number) => string;
    sortLabel: string;
    sortRecommended: string;
    sortPriceAsc: string;
    sortPriceDesc: string;
    clearSearch: string;
    increaseQuantity: string;
    decreaseQuantity: string;
    removeFromOrder: string;
    prevPage: string;
    nextPage: string;
    paginationLabel: string;
    paginationShowing: (from: number, to: number, total: number) => string;
    pageNumber: (page: number) => string;
  };
  booking: {
    eyebrow: string;
    title: string;
    subtitle: string;
    dateLabel: string;
    timeLabel: string;
    guestsLabel: string;
    guestsSuffix: string;
    decreaseGuests: string;
    increaseGuests: string;
    floorTitle: string;
    zones: Record<HallZone, string>;
    openKitchenLabel: string;
    barLabel: string;
    windowsLabel: string;
    terraceLabel: string;
    entranceLabel: string;
    legendAvailable: string;
    legendSelected: string;
    legendOccupied: string;
    legendTooSmall: string;
    seatsShort: string;
    selectedTableTitle: string;
    noTableSelected: string;
    selectTablePrompt: string;
    guestNameLabel: string;
    guestNamePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    attachCartLabel: string;
    submitBooking: string;
    validationError: string;
    conflictError: string;
    successTitle: string;
    successSubtitle: string;
    bookingCodeLabel: string;
    newBookingBtn: string;
    myBookingsTitle: string;
    noBookingsYet: string;
    cancelBooking: string;
    attachedPreOrder: string;
    slotPast: string;
    slotFull: string;
    noSlotsTitle: string;
    noSlotsSubtitle: string;
    nextDayBtn: string;
    viewPlan: string;
    viewList: string;
    swipeHint: string;
    tableListTitle: string;
    groupInquiry: string;
    groupInquiryLink: string;
    validationName: string;
    validationPhone: string;
    validationEmail: string;
    validationTable: string;
    validationConsent: string;
    consentLabel: string;
    consentLink: string;
    cancelConfirmTitle: string;
    cancelConfirmYes: string;
    cancelConfirmNo: string;
    copyCode: string;
    myTakeawayTitle: string;
    noTakeawayYet: string;
    cancelTakeaway: string;
    preOrderCount: (count: number) => string;
  };
  cart: {
    title: string;
    emptyTitle: string;
    emptySubtitle: string;
    browseMenu: string;
    total: string;
    modeTable: string;
    modeTakeaway: string;
    tableModeHint: string;
    goToBookingWithOrder: string;
    pickupTimeLabel: string;
    nameLabel: string;
    phoneLabel: string;
    submitTakeaway: string;
    takeawaySuccessTitle: string;
    takeawaySuccessCode: string;
    clearCart: string;
    increaseQuantity: string;
    decreaseQuantity: string;
    removeItem: string;
    pickupDateLabel: string;
    invalidPickupTime: string;
    invalidContact: string;
    takeawayOrderSaved: string;
    copyCode: string;
  };
  about: {
    eyebrow: string;
    title: string;
    p1: string;
    p2: string;
    chefRole: string;
    chefName: string;
    chefQuote: string;
    pillars: { title: string; desc: string }[];
  };
  gallery: {
    eyebrow: string;
    title: string;
    reviewsEyebrow: string;
    reviewsTitle: string;
    openPhoto: string;
    closePhoto: string;
    nextPhoto: string;
    prevPhoto: string;
    photoCounter: (current: number, total: number) => string;
    reviewsCount: (count: number) => string;
    reviewsSummary: string;
    reviewsSource: string;
    ratingAria: string;
  };
  footer: {
    eyebrow: string;
    title: string;
    addressTitle: string;
    address: string;
    hoursTitle: string;
    hours: string;
    phoneTitle: string;
    phone: string;
    emailTitle: string;
    email: string;
    mapTitle: string;
    mapMetro: string;
    mapParking: string;
    copyright: string;
    openMap: string;
    bookCta: string;
    privacy: string;
    telegram: string;
    whatsapp: string;
  };
  mobileBar: {
    cart: string;
    menu: string;
  };
  toast: {
    addedToCartTitle: string;
    addedToCartDescription: (dish: string) => string;
    bookingCreatedTitle: string;
    bookingCreatedDescription: string;
    bookingCancelledTitle: string;
    bookingCancelledDescription: string;
    takeawayCreatedTitle: string;
    takeawayCreatedDescription: string;
    orderCancelledTitle: string;
    copiedTitle: string;
    copyFailedTitle: string;
  };
}

export const translations: Record<Locale, Translations> = {
  ru: {
    skipToContent: 'Перейти к основному содержимому',
    brandTagline: 'Авторское городское бистро',
    meta: {
      title: 'TERRÀ — современное авторское бистро в Москве',
      description:
        'TERRÀ — камерное бистро с открытой дровяной кухней, сезонным меню, натуральным вином и бронированием столиков по интерактивной схеме зала.',
    },
    common: {
      close: 'Закрыть',
      dismiss: 'Закрыть уведомление',
      copy: 'Скопировать',
      copied: 'Скопировано',
      copyFailed: 'Не удалось скопировать',
    },
    nav: {
      menu: 'Меню',
      booking: 'Столики',
      about: 'О нас',
      gallery: 'Галерея',
      contacts: 'Контакты',
      myBookings: 'Мои брони',
      bookBtn: 'Забронировать',
      openMenu: 'Открыть меню',
      closeMenu: 'Закрыть меню',
    },
    hero: {
      eyebrow: 'Сезонная кухня и дровяная печь',
      title: 'Вкус земли, огня и неспешных вечеров',
      subtitle:
        'TERRÀ — камерное бистро в центре города, где фермерские продукты встречаются с открытым огнём, ремесленной керамикой и винной картой от небольших хозяйств.',
      ctaBook: 'Выбрать столик',
      ctaMenu: 'Смотреть меню',
      hoursLabel: 'Ежедневно',
      hoursValue: '12:00 — 23:30',
      addressLabel: 'Локация',
      addressValue: 'ул. Покровская, 18',
      openKitchenNote: 'Открытая дровяная кухня и летняя терраса',
      ratingText: '5,0 · по отзывам гостей',
      ratingAria: 'Рейтинг 5 из 5 по отзывам гостей',
    },
    menu: {
      eyebrow: 'Гастрономия',
      title: 'Сезонное меню',
      subtitle:
        'Блюда готовятся из утренних поставок локальных ферм. Добавьте позиции в предзаказ, чтобы они ждали вас к приходу или на вынос.',
      searchPlaceholder: 'Поиск по названию или ингредиенту…',
      allCategories: 'Все разделы',
      categories: {
        starters: 'Закуски и тапас',
        mains: 'Основные блюда',
        woodfire: 'Из дровяной печи',
        desserts: 'Десерты',
        drinks: 'Напитки и вино',
      },
      tags: {
        'chef-choice': 'Выбор шефа',
        vegan: 'Веган',
        'gluten-free': 'Без глютена',
        spicy: 'Острое',
      },
      addToOrder: 'В заказ',
      added: 'Добавлено',
      details: 'Состав',
      emptyTitle: 'Ничего не найдено',
      emptySubtitle: 'Попробуйте изменить поисковый запрос или сбросить фильтры.',
      resetFilters: 'Сбросить фильтры',
      modalIngredients: 'Ключевые ингредиенты',
      modalPairing: 'Рекомендация к блюду',
      modalNutrition: 'Порция и энергия',
      close: 'Закрыть',
      resultsCount: (count) => `${count} ${count === 1 ? 'блюдо' : count < 5 ? 'блюда' : 'блюд'}`,
      sortLabel: 'Сортировка',
      sortRecommended: 'Рекомендуемые',
      sortPriceAsc: 'Сначала дешевле',
      sortPriceDesc: 'Сначала дороже',
      clearSearch: 'Очистить поиск',
      increaseQuantity: 'Увеличить количество',
      decreaseQuantity: 'Уменьшить количество',
      removeFromOrder: 'Убрать из заказа',
      prevPage: 'Назад',
      nextPage: 'Вперёд',
      paginationLabel: 'Страницы меню',
      paginationShowing: (from, to, total) => `Показано ${from}–${to} из ${total}`,
      pageNumber: (page) => `Страница ${page}`,
    },
    booking: {
      eyebrow: 'Карта зала',
      title: 'Бронирование столика',
      subtitle:
        'Выберите дату, время и количество гостей, затем кликните по свободному столику на интерактивной схеме зала.',
      dateLabel: 'Дата визита',
      timeLabel: 'Время',
      guestsLabel: 'Гостей',
      guestsSuffix: 'перс.',
      decreaseGuests: 'Уменьшить количество гостей',
      increaseGuests: 'Увеличить количество гостей',
      floorTitle: 'Схема зала TERRÀ',
      zones: {
        main: 'Основной зал у кухни',
        window: 'У панорамных окон',
        terrace: 'Летняя терраса',
      },
      openKitchenLabel: 'ОТКРЫТАЯ КУХНЯ И ПЕЧЬ',
      barLabel: 'ВИННЫЙ БАР',
      windowsLabel: 'ПАНОРАМНЫЕ ОКНА',
      terraceLabel: 'ТЕРРАСА / ЛАУНЖ',
      entranceLabel: 'ВХОД',
      legendAvailable: 'Свободен',
      legendSelected: 'Выбран',
      legendOccupied: 'Занят',
      legendTooSmall: 'Мало мест',
      seatsShort: 'мест',
      selectedTableTitle: 'Выбранный стол',
      noTableSelected: 'Столик ещё не выбран',
      selectTablePrompt: 'Нажмите на свободный столик на схеме слева.',
      guestNameLabel: 'Ваше имя',
      guestNamePlaceholder: 'Например, Анна Соколова',
      phoneLabel: 'Телефон',
      phonePlaceholder: '+7 (999) 123-45-67',
      emailLabel: 'Email',
      emailPlaceholder: 'anna@example.com',
      notesLabel: 'Пожелания к визиту',
      notesPlaceholder: 'Аллергии, детский стул, повод для ужина…',
      attachCartLabel: 'Прикрепить предзаказ из корзины',
      submitBooking: 'Подтвердить бронь',
      validationError: 'Пожалуйста, выберите свободный столик и заполните имя и телефон.',
      conflictError: 'Этот столик только что заняли на выбранное время. Выберите другой.',
      successTitle: 'Столик забронирован!',
      successSubtitle: 'Мы ждём вас в TERRÀ. Детали сохранены в разделе «Мои брони».',
      bookingCodeLabel: 'Код бронирования',
      newBookingBtn: 'Создать ещё бронь',
      myBookingsTitle: 'Ваши активные брони',
      noBookingsYet: 'У вас пока нет сохранённых броней.',
      cancelBooking: 'Отменить бронь',
      attachedPreOrder: 'Предзаказ к столу',
      slotPast: 'Время уже прошло',
      slotFull: 'На это время нет свободных столов',
      noSlotsTitle: 'На выбранное время всё занято',
      noSlotsSubtitle: 'Попробуйте соседний день или измените количество гостей.',
      nextDayBtn: 'Попробовать следующий день',
      viewPlan: 'Схема',
      viewList: 'Список',
      swipeHint: 'Схему можно листать влево-вправо',
      tableListTitle: 'Свободные столы',
      groupInquiry: 'Больше 8 гостей?',
      groupInquiryLink: 'Напишите нам',
      validationName: 'Укажите имя — минимум 2 символа.',
      validationPhone: 'Укажите телефон — минимум 10 цифр.',
      validationEmail: 'Проверьте формат email.',
      validationTable: 'Выберите свободный столик на схеме.',
      validationConsent: 'Подтвердите согласие на обработку данных.',
      consentLabel: 'Согласен на обработку персональных данных в соответствии с',
      consentLink: 'политикой конфиденциальности',
      cancelConfirmTitle: 'Точно отменить бронь?',
      cancelConfirmYes: 'Да, отменить',
      cancelConfirmNo: 'Оставить',
      copyCode: 'Скопировать код',
      myTakeawayTitle: 'Заказы на самовывоз',
      noTakeawayYet: 'Сохранённых заказов на самовывоз пока нет.',
      cancelTakeaway: 'Отменить заказ',
      preOrderCount: (count) => `${count} ${count === 1 ? 'блюдо' : count < 5 ? 'блюда' : 'блюд'} в предзаказе`,
    },
    cart: {
      title: 'Ваш предзаказ',
      emptyTitle: 'Корзина пока пуста',
      emptySubtitle: 'Выберите блюда из меню, чтобы подготовить предзаказ к столику или самовывоз.',
      browseMenu: 'Перейти к меню',
      total: 'Итого',
      modeTable: 'К столику',
      modeTakeaway: 'Самовывоз',
      tableModeHint:
        'Перейдите к выбору столика — предзаказ автоматически прикрепится к вашей новой брони.',
      goToBookingWithOrder: 'Выбрать столик для предзаказа',
      pickupTimeLabel: 'Удобное время готовности',
      nameLabel: 'Имя',
      phoneLabel: 'Телефон',
      submitTakeaway: 'Оформить самовывоз',
      takeawaySuccessTitle: 'Заказ на самовывоз принят!',
      takeawaySuccessCode: 'Номер заказа',
      clearCart: 'Очистить',
      increaseQuantity: 'Увеличить количество',
      decreaseQuantity: 'Уменьшить количество',
      removeItem: 'Удалить блюдо',
      pickupDateLabel: 'Дата самовывоза',
      invalidPickupTime: 'Выберите время в часы работы и не раньше чем через 30 минут.',
      invalidContact: 'Укажите имя и телефон — минимум 10 цифр.',
      takeawayOrderSaved: 'Заказ сохранён в разделе «Заказы на самовывоз».',
      copyCode: 'Скопировать номер заказа',
    },
    about: {
      eyebrow: 'Философия',
      title: 'Ремесленная кухня на живом огне',
      p1: 'Мы строим меню вокруг короткой цепочки: овощи из подмосковных и южных хозяйств, ремесленная закваска, ферментированные соусы собственного приготовления и дровяная печь в сердце зала.',
      p2: 'Открытая кухня позволяет гостям наблюдать за каждым движением поваров, а тёплое дерево, известковая штукатурка и живая зелень создают ощущение домашнего уюта без лишней формальности.',
      chefRole: 'Бренд-шеф TERRÀ',
      chefName: 'Артём Воронцов',
      chefQuote:
        '«Когда продукт выращен с уважением, задача повара — лишь бережно подчеркнуть его характер дымом, солью и временем».',
      pillars: [
        {
          title: 'Локальный урожай',
          desc: 'Обновляем акценты меню каждые 6 недель по мере созревания сезонных продуктов.',
        },
        {
          title: 'Живая дровяная печь',
          desc: 'Выпекаем тартин и готовим горячие блюда на берёзовых и фруктовых дровах.',
        },
        {
          title: 'Натуральное вино',
          desc: 'Более 45 позиций от семейных виноделен и безалкогольные ботанические миксы.',
        },
      ],
    },
    gallery: {
      eyebrow: 'Атмосфера',
      title: 'Пространство и подача',
      reviewsEyebrow: 'Отзывы гостей',
      reviewsTitle: 'О нас говорят',
      openPhoto: 'Открыть фото',
      closePhoto: 'Закрыть галерею',
      nextPhoto: 'Следующее фото',
      prevPhoto: 'Предыдущее фото',
      photoCounter: (current, total) => `${current} из ${total}`,
      reviewsCount: (count) => `${count} ${count === 1 ? 'отзыв' : count < 5 ? 'отзыва' : 'отзывов'}`,
      reviewsSummary: 'Средняя оценка гостей',
      reviewsSource: 'По отзывам в Яндекс Картах и Google',
      ratingAria: 'Средняя оценка 5 из 5',
    },
    footer: {
      eyebrow: 'Контакты',
      title: 'Ждём вас в гостях',
      addressTitle: 'Адрес',
      address: 'ул. Покровская, 18, Москва',
      hoursTitle: 'Часы работы',
      hours: 'Пн–Вс: 12:00 — 23:30 (кухня до 23:00)',
      phoneTitle: 'Телефон',
      phone: '+7 (495) 842-19-30',
      emailTitle: 'Почта и события',
      email: 'hello@terra-bistro.ru',
      mapTitle: 'Как нас найти',
      mapMetro: '5 мин пешком от м. Чистые пруды / Китай-город',
      mapParking: 'Городская парковка вдоль бульвара, велопарковка у входа',
      copyright: '© 2026 TERRÀ Bistro. Все права защищены.',
      openMap: 'Открыть адрес на карте',
      bookCta: 'Забронировать столик',
      privacy: 'Политика конфиденциальности',
      telegram: 'Написать в Telegram',
      whatsapp: 'Написать в WhatsApp',
    },
    mobileBar: {
      cart: 'Предзаказ',
      menu: 'Меню',
    },
    toast: {
      addedToCartTitle: 'Добавлено в предзаказ',
      addedToCartDescription: (dish) => dish,
      bookingCreatedTitle: 'Бронь создана',
      bookingCreatedDescription: 'Столик закреплён за вами. Детали — в разделе «Мои брони».',
      bookingCancelledTitle: 'Бронь отменена',
      bookingCancelledDescription: 'Столик снова доступен для других гостей.',
      takeawayCreatedTitle: 'Заказ на самовывоз принят',
      takeawayCreatedDescription: 'Мы сохранили заказ в разделе «Заказы на самовывоз».',
      orderCancelledTitle: 'Заказ отменён',
      copiedTitle: 'Скопировано в буфер обмена',
      copyFailedTitle: 'Не удалось скопировать',
    },
  },
  en: {
    skipToContent: 'Skip to main content',
    brandTagline: 'Modern Author’s Urban Bistro',
    meta: {
      title: 'TERRÀ — modern author’s bistro in Moscow',
      description:
        'TERRÀ is an intimate bistro with an open wood-fired kitchen, seasonal menu, low-intervention wine, and interactive floor-plan table reservations.',
    },
    common: {
      close: 'Close',
      dismiss: 'Dismiss notification',
      copy: 'Copy',
      copied: 'Copied',
      copyFailed: 'Could not copy',
    },
    nav: {
      menu: 'Menu',
      booking: 'Tables',
      about: 'Story',
      gallery: 'Gallery',
      contacts: 'Contact',
      myBookings: 'My Bookings',
      bookBtn: 'Book a Table',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    hero: {
      eyebrow: 'Seasonal Kitchen & Wood-Fired Hearth',
      title: 'Flavors of earth, fire, and unhurried evenings',
      subtitle:
        'TERRÀ is an intimate city bistro where farm-fresh ingredients meet open hearth cooking, handmade stoneware, and small-producer wines.',
      ctaBook: 'Choose a Table',
      ctaMenu: 'Explore Menu',
      hoursLabel: 'Open Daily',
      hoursValue: '12:00 — 23:30',
      addressLabel: 'Location',
      addressValue: '18 Pokrovskaya St.',
      openKitchenNote: 'Open wood-fired kitchen and garden terrace',
      ratingText: '5.0 · from guest reviews',
      ratingAria: 'Rated 5 out of 5 by guests',
    },
    menu: {
      eyebrow: 'Gastronomy',
      title: 'Seasonal Menu',
      subtitle:
        'Prepared daily from morning farm deliveries. Add dishes to your pre-order for table service or takeaway.',
      searchPlaceholder: 'Search by dish or ingredient…',
      allCategories: 'All Courses',
      categories: {
        starters: 'Starters & Tapas',
        mains: 'Main Courses',
        woodfire: 'Wood-Fired Hearth',
        desserts: 'Desserts',
        drinks: 'Drinks & Wine',
      },
      tags: {
        'chef-choice': 'Chef’s Choice',
        vegan: 'Vegan',
        'gluten-free': 'Gluten-Free',
        spicy: 'Spicy',
      },
      addToOrder: 'Add',
      added: 'Added',
      details: 'Details',
      emptyTitle: 'No dishes found',
      emptySubtitle: 'Try adjusting your search query or clearing active filters.',
      resetFilters: 'Reset Filters',
      modalIngredients: 'Key Ingredients',
      modalPairing: 'Sommelier Pairing',
      modalNutrition: 'Portion & Energy',
      close: 'Close',
      resultsCount: (count) => `${count} ${count === 1 ? 'dish' : 'dishes'}`,
      sortLabel: 'Sort',
      sortRecommended: 'Recommended',
      sortPriceAsc: 'Price: low to high',
      sortPriceDesc: 'Price: high to low',
      clearSearch: 'Clear search',
      increaseQuantity: 'Increase quantity',
      decreaseQuantity: 'Decrease quantity',
      removeFromOrder: 'Remove from order',
      prevPage: 'Previous',
      nextPage: 'Next',
      paginationLabel: 'Menu pages',
      paginationShowing: (from, to, total) => `Showing ${from}–${to} of ${total}`,
      pageNumber: (page) => `Page ${page}`,
    },
    booking: {
      eyebrow: 'Floor Plan',
      title: 'Table Reservation',
      subtitle:
        'Select your date, time slot, and party size, then pick an available table directly on our interactive floor map.',
      dateLabel: 'Date',
      timeLabel: 'Time Slot',
      guestsLabel: 'Guests',
      guestsSuffix: 'guests',
      decreaseGuests: 'Decrease number of guests',
      increaseGuests: 'Increase number of guests',
      floorTitle: 'TERRÀ Dining Room Map',
      zones: {
        main: 'Main Hall by Open Kitchen',
        window: 'Panoramic Window Seats',
        terrace: 'Garden Terrace',
      },
      openKitchenLabel: 'OPEN KITCHEN & HEARTH',
      barLabel: 'WINE BAR',
      windowsLabel: 'PANORAMIC WINDOWS',
      terraceLabel: 'GARDEN TERRACE',
      entranceLabel: 'ENTRANCE',
      legendAvailable: 'Available',
      legendSelected: 'Selected',
      legendOccupied: 'Occupied',
      legendTooSmall: 'Too small',
      seatsShort: 'seats',
      selectedTableTitle: 'Selected Table',
      noTableSelected: 'No table selected yet',
      selectTablePrompt: 'Click an available table on the floor plan.',
      guestNameLabel: 'Full Name',
      guestNamePlaceholder: 'e.g., Anna Sokolova',
      phoneLabel: 'Phone',
      phonePlaceholder: '+7 (999) 123-45-67',
      emailLabel: 'Email',
      emailPlaceholder: 'anna@example.com',
      notesLabel: 'Special Requests',
      notesPlaceholder: 'Allergies, high chair, celebration notes…',
      attachCartLabel: 'Attach pre-order from cart',
      submitBooking: 'Confirm Reservation',
      validationError: 'Please choose an available table and enter your name and phone.',
      conflictError: 'This table was just reserved for the selected slot. Please pick another.',
      successTitle: 'Table Reserved!',
      successSubtitle: 'We look forward to welcoming you. Saved under "My Bookings".',
      bookingCodeLabel: 'Booking Code',
      newBookingBtn: 'Book Another Table',
      myBookingsTitle: 'Your Active Reservations',
      noBookingsYet: 'You have no saved reservations yet.',
      cancelBooking: 'Cancel',
      attachedPreOrder: 'Table Pre-order',
      slotPast: 'This time has already passed',
      slotFull: 'No tables available for this slot',
      noSlotsTitle: 'Fully booked for this time',
      noSlotsSubtitle: 'Try the next day or adjust your party size.',
      nextDayBtn: 'Try the next day',
      viewPlan: 'Floor plan',
      viewList: 'List',
      swipeHint: 'Swipe the floor plan left and right',
      tableListTitle: 'Available tables',
      groupInquiry: 'More than 8 guests?',
      groupInquiryLink: 'Contact us',
      validationName: 'Please enter your name (at least 2 characters).',
      validationPhone: 'Please enter a valid phone number (at least 10 digits).',
      validationEmail: 'Please check the email format.',
      validationTable: 'Choose an available table on the floor plan.',
      validationConsent: 'Please confirm consent to data processing.',
      consentLabel: 'I consent to personal data processing in accordance with the',
      consentLink: 'privacy policy',
      cancelConfirmTitle: 'Cancel this reservation?',
      cancelConfirmYes: 'Yes, cancel',
      cancelConfirmNo: 'Keep it',
      copyCode: 'Copy code',
      myTakeawayTitle: 'Takeaway orders',
      noTakeawayYet: 'No saved takeaway orders yet.',
      cancelTakeaway: 'Cancel order',
      preOrderCount: (count) => `${count} ${count === 1 ? 'dish' : 'dishes'} in the pre-order`,
    },
    cart: {
      title: 'Your Pre-Order',
      emptyTitle: 'Your cart is empty',
      emptySubtitle: 'Browse our seasonal menu to pre-order dishes for your table or pickup.',
      browseMenu: 'Browse Menu',
      total: 'Total',
      modeTable: 'To Table',
      modeTakeaway: 'Takeaway',
      tableModeHint:
        'Continue to table booking — your selected dishes will automatically attach to your reservation.',
      goToBookingWithOrder: 'Select Table for Pre-Order',
      pickupTimeLabel: 'Preferred Pickup Time',
      nameLabel: 'Your Name',
      phoneLabel: 'Phone',
      submitTakeaway: 'Place Takeaway Order',
      takeawaySuccessTitle: 'Takeaway Order Confirmed!',
      takeawaySuccessCode: 'Order Number',
      clearCart: 'Clear',
      increaseQuantity: 'Increase quantity',
      decreaseQuantity: 'Decrease quantity',
      removeItem: 'Remove dish',
      pickupDateLabel: 'Pickup date',
      invalidPickupTime: 'Choose a time within opening hours and at least 30 minutes ahead.',
      invalidContact: 'Enter your name and a phone number with at least 10 digits.',
      takeawayOrderSaved: 'Saved under "Takeaway orders".',
      copyCode: 'Copy order number',
    },
    about: {
      eyebrow: 'Philosophy',
      title: 'Craft cooking over live wood fire',
      p1: 'Our menu revolves around short supply chains: organic regional produce, wild-fermented sourdough, house-cured glazes, and a birch-fired hearth at the heart of the dining room.',
      p2: 'The open kitchen lets guests watch every plate come together, while warm oak, limewash walls, and botanical accents set an effortless, welcoming mood.',
      chefRole: 'Executive Chef, TERRÀ',
      chefName: 'Artem Vorontsov',
      chefQuote:
        '"When ingredients are grown with care, a chef’s only job is to highlight their character with smoke, salt, and patience."',
      pillars: [
        {
          title: 'Local Harvest',
          desc: 'Menu highlights evolve every 6 weeks following peak seasonal harvests.',
        },
        {
          title: 'Live Wood Hearth',
          desc: 'Country sourdough and signature mains roasted over birch and fruitwood.',
        },
        {
          title: 'Low-Intervention Wine',
          desc: '45+ labels from family estates alongside house botanical zero-proof infusions.',
        },
      ],
    },
    gallery: {
      eyebrow: 'Atmosphere',
      title: 'Space & Plating',
      reviewsEyebrow: 'Guest Stories',
      reviewsTitle: 'Loved by our guests',
      openPhoto: 'Open photo',
      closePhoto: 'Close gallery',
      nextPhoto: 'Next photo',
      prevPhoto: 'Previous photo',
      photoCounter: (current, total) => `${current} of ${total}`,
      reviewsCount: (count) => `${count} ${count === 1 ? 'review' : 'reviews'}`,
      reviewsSummary: 'Average guest rating',
      reviewsSource: 'Based on reviews on Yandex Maps and Google',
      ratingAria: 'Average rating 5 out of 5',
    },
    footer: {
      eyebrow: 'Visit Us',
      title: 'Come share a table',
      addressTitle: 'Address',
      address: '18 Pokrovskaya St., Moscow',
      hoursTitle: 'Opening Hours',
      hours: 'Mon–Sun: 12:00 — 23:30 (kitchen until 23:00)',
      phoneTitle: 'Phone',
      phone: '+7 (495) 842-19-30',
      emailTitle: 'Email & Private Events',
      email: 'hello@terra-bistro.ru',
      mapTitle: 'Directions',
      mapMetro: '5 min walk from Chistye Prudy / Kitay-Gorod stations',
      mapParking: 'Street boulevard parking & bicycle rack by the entrance',
      copyright: '© 2026 TERRÀ Bistro. All rights reserved.',
      openMap: 'Open the address on the map',
      bookCta: 'Book a table',
      privacy: 'Privacy policy',
      telegram: 'Message us on Telegram',
      whatsapp: 'Message us on WhatsApp',
    },
    mobileBar: {
      cart: 'Pre-order',
      menu: 'Menu',
    },
    toast: {
      addedToCartTitle: 'Added to pre-order',
      addedToCartDescription: (dish) => dish,
      bookingCreatedTitle: 'Reservation created',
      bookingCreatedDescription: 'Your table is reserved. Details are under "My Bookings".',
      bookingCancelledTitle: 'Reservation cancelled',
      bookingCancelledDescription: 'The table is available for other guests again.',
      takeawayCreatedTitle: 'Takeaway order confirmed',
      takeawayCreatedDescription: 'Saved under "Takeaway orders".',
      orderCancelledTitle: 'Order cancelled',
      copiedTitle: 'Copied to clipboard',
      copyFailedTitle: 'Could not copy',
    },
  },
  kk: {
    skipToContent: 'Негізгі мазмұнға өту',
    brandTagline: 'Заманауи авторлық қалалық бистро',
    meta: {
      title: 'TERRÀ — Мәскеудегі заманауи авторлық бистро',
      description:
        'TERRÀ — ашық ағаш оттығы бар ас үйі, маусымдық мәзірі, табиғи шарабы және залдың интерактивті схемасы бойынша үстел брондауы бар шағын бистро.',
    },
    common: {
      close: 'Жабу',
      dismiss: 'Хабарламаны жабу',
      copy: 'Көшіру',
      copied: 'Көшірілді',
      copyFailed: 'Көшіру мүмкін болмады',
    },
    nav: {
      menu: 'Мәзір',
      booking: 'Үстелдер',
      about: 'Біз туралы',
      gallery: 'Галерея',
      contacts: 'Байланыс',
      myBookings: 'Менің брондарым',
      bookBtn: 'Брондау',
      openMenu: 'Мәзірді ашу',
      closeMenu: 'Мәзірді жабу',
    },
    hero: {
      eyebrow: 'Маусымдық ас үй және ағаш оттығы',
      title: 'Жер, от және асықпай өткен кештердің дәмі',
      subtitle:
        'TERRÀ — фермерлік өнімдер ашық отпен, қолмен жасалған керамикамен және шағын шаруашылықтардың шарап картасымен кездесетін орталықтағы шағын бистро.',
      ctaBook: 'Үстел таңдау',
      ctaMenu: 'Мәзірді қарау',
      hoursLabel: 'Күн сайын',
      hoursValue: '12:00 — 23:30',
      addressLabel: 'Орналасуы',
      addressValue: 'Покровская көшесі, 18',
      openKitchenNote: 'Ашық ағаш оттығы ас үйі және жазғы терраса',
      ratingText: '5,0 · қонақтар пікірлері бойынша',
      ratingAria: 'Қонақтар пікірлері бойынша 5-тен 5 баға',
    },
    menu: {
      eyebrow: 'Гастрономия',
      title: 'Маусымдық мәзір',
      subtitle:
        'Тағамдар жергілікті фермалардың таңғы жеткізілімдерінен дайындалады. Келуіңізге немесе өзіңізбен алып кетуге дайын болуы үшін тағамдарды алдын ала тапсырысқа қосыңыз.',
      searchPlaceholder: 'Атауы немесе құрамы бойынша іздеу…',
      allCategories: 'Барлық бөлімдер',
      categories: {
        starters: 'Басытқылар мен тапас',
        mains: 'Негізгі тағамдар',
        woodfire: 'Ағаш оттығынан',
        desserts: 'Десерттер',
        drinks: 'Сусындар мен шарап',
      },
      tags: {
        'chef-choice': 'Шеф таңдауы',
        vegan: 'Веган',
        'gluten-free': 'Глютенсіз',
        spicy: 'Ащы',
      },
      addToOrder: 'Тапсырысқа',
      added: 'Қосылды',
      details: 'Құрамы',
      emptyTitle: 'Ештеңе табылмады',
      emptySubtitle: 'Іздеу сұранысын өзгертіп көріңіз немесе сүзгілерді тазалаңыз.',
      resetFilters: 'Сүзгілерді тазалау',
      modalIngredients: 'Негізгі ингредиенттер',
      modalPairing: 'Тағамға ұсыныс',
      modalNutrition: 'Порция және энергия',
      close: 'Жабу',
      resultsCount: (count) => `${count} тағам`,
      sortLabel: 'Сұрыптау',
      sortRecommended: 'Ұсынылатын',
      sortPriceAsc: 'Алдымен арзаны',
      sortPriceDesc: 'Алдымен қымбаты',
      clearSearch: 'Іздеуді тазалау',
      increaseQuantity: 'Санын көбейту',
      decreaseQuantity: 'Санын азайту',
      removeFromOrder: 'Тапсырыстан алып тастау',
      prevPage: 'Артқа',
      nextPage: 'Алға',
      paginationLabel: 'Мәзір беттері',
      paginationShowing: (from, to, total) =>
        `Көрсетілгені: ${from}–${to}, барлығы ${total}`,
      pageNumber: (page) => `${page}-бет`,
    },
    booking: {
      eyebrow: 'Зал картасы',
      title: 'Үстел брондау',
      subtitle:
        'Күнін, уақытын және қонақтар санын таңдаңыз, содан кейін залдың интерактивті схемасындағы бос үстелді басыңыз.',
      dateLabel: 'Келу күні',
      timeLabel: 'Уақыт',
      guestsLabel: 'Қонақтар',
      guestsSuffix: 'адам',
      decreaseGuests: 'Қонақтар санын азайту',
      increaseGuests: 'Қонақтар санын көбейту',
      floorTitle: 'TERRÀ залының схемасы',
      zones: {
        main: 'Ас үй жанындағы негізгі зал',
        window: 'Панорамалық терезелер жанында',
        terrace: 'Жазғы терраса',
      },
      openKitchenLabel: 'АШЫҚ АС ҮЙ ЖӘНЕ ОТТЫҚ',
      barLabel: 'ШАРАП БАРЫ',
      windowsLabel: 'ПАНОРАМАЛЫҚ ТЕРЕЗЕЛЕР',
      terraceLabel: 'ТЕРРАСА / ЛАУНЖ',
      entranceLabel: 'КІРЕ БЕРІС',
      legendAvailable: 'Бос',
      legendSelected: 'Таңдалды',
      legendOccupied: 'Бос емес',
      legendTooSmall: 'Орын аз',
      seatsShort: 'орын',
      selectedTableTitle: 'Таңдалған үстел',
      noTableSelected: 'Үстел әлі таңдалмаған',
      selectTablePrompt: 'Сол жақтағы схемадан бос үстелді басыңыз.',
      guestNameLabel: 'Атыңыз',
      guestNamePlaceholder: 'Мысалы, Анна Соколова',
      phoneLabel: 'Телефон',
      phonePlaceholder: '+7 (999) 123-45-67',
      emailLabel: 'Email',
      emailPlaceholder: 'anna@example.com',
      notesLabel: 'Келуге қатысты тілектер',
      notesPlaceholder: 'Аллергия, балалар орындығы, кештің себебі…',
      attachCartLabel: 'Себеттегі алдын ала тапсырысты қосу',
      submitBooking: 'Брондауды растау',
      validationError: 'Бос үстелді таңдап, атыңыз бен телефоныңызды толтырыңыз.',
      conflictError:
        'Бұл үстел таңдалған уақытқа жаңа ғана брондалды. Басқа үстелді таңдаңыз.',
      successTitle: 'Үстел брондалды!',
      successSubtitle:
        'TERRÀ-да күтеміз. Толық ақпарат «Менің брондарым» бөлімінде сақталды.',
      bookingCodeLabel: 'Брондау коды',
      newBookingBtn: 'Тағы брондау',
      myBookingsTitle: 'Белсенді брондарыңыз',
      noBookingsYet: 'Сізде әзірге сақталған брондау жоқ.',
      cancelBooking: 'Брондауды жою',
      attachedPreOrder: 'Үстелге алдын ала тапсырыс',
      slotPast: 'Уақыт өтіп кетті',
      slotFull: 'Бұл уақытқа бос үстел жоқ',
      noSlotsTitle: 'Таңдалған уақытқа бәрі брондалған',
      noSlotsSubtitle: 'Көрші күнді көріңіз немесе қонақтар санын өзгертіңіз.',
      nextDayBtn: 'Келесі күнді көру',
      viewPlan: 'Схема',
      viewList: 'Тізім',
      swipeHint: 'Схеманы солға-оңға жылжытуға болады',
      tableListTitle: 'Бос үстелдер',
      groupInquiry: '8 қонақтан көп пе?',
      groupInquiryLink: 'Бізге жазыңыз',
      validationName: 'Атыңызды жазыңыз — кемінде 2 таңба.',
      validationPhone: 'Телефон нөмірін жазыңыз — кемінде 10 цифр.',
      validationEmail: 'Email форматын тексеріңіз.',
      validationTable: 'Схемадан бос үстелді таңдаңыз.',
      validationConsent: 'Деректерді өңдеуге келісімді растаңыз.',
      consentLabel: 'Жеке деректерді өңдеуге келісемін:',
      consentLink: 'құпиялылық саясаты',
      cancelConfirmTitle: 'Брондауды шынымен жою керек пе?',
      cancelConfirmYes: 'Иә, жою',
      cancelConfirmNo: 'Қалдыру',
      copyCode: 'Кодты көшіру',
      myTakeawayTitle: 'Өзі алып кететін тапсырыстар',
      noTakeawayYet: 'Сақталған өзі алып кету тапсырысы әзірге жоқ.',
      cancelTakeaway: 'Тапсырысты жою',
      preOrderCount: (count) => `Алдын ала тапсырыста ${count} тағам`,
    },
    cart: {
      title: 'Алдын ала тапсырысыңыз',
      emptyTitle: 'Себет әзірге бос',
      emptySubtitle:
        'Үстелге немесе өзі алып кетуге алдын ала тапсырыс дайындау үшін мәзірден тағам таңдаңыз.',
      browseMenu: 'Мәзірге өту',
      total: 'Барлығы',
      modeTable: 'Үстелге',
      modeTakeaway: 'Өзі алып кету',
      tableModeHint:
        'Үстел таңдауға өтіңіз — алдын ала тапсырыс жаңа брондауыңызға автоматты түрде қосылады.',
      goToBookingWithOrder: 'Алдын ала тапсырысқа үстел таңдау',
      pickupTimeLabel: 'Дайын болуына қолайлы уақыт',
      nameLabel: 'Аты',
      phoneLabel: 'Телефон',
      submitTakeaway: 'Өзі алып кетуге тапсырыс беру',
      takeawaySuccessTitle: 'Өзі алып кету тапсырысы қабылданды!',
      takeawaySuccessCode: 'Тапсырыс нөмірі',
      clearCart: 'Тазалау',
      increaseQuantity: 'Санын көбейту',
      decreaseQuantity: 'Санын азайту',
      removeItem: 'Тағамды жою',
      pickupDateLabel: 'Алып кету күні',
      invalidPickupTime:
        'Жұмыс уақытындағы және кемінде 30 минуттан кейінгі уақытты таңдаңыз.',
      invalidContact: 'Атыңызды және кемінде 10 цифрдан тұратын телефон нөмірін жазыңыз.',
      takeawayOrderSaved: 'Тапсырыс «Өзі алып кететін тапсырыстар» бөлімінде сақталды.',
      copyCode: 'Тапсырыс нөмірін көшіру',
    },
    about: {
      eyebrow: 'Философия',
      title: 'Тірі оттағы қолөнер ас үйі',
      p1: 'Мәзірді қысқа тізбекке негіздейміз: Мәскеу маңы мен оңтүстік шаруашылықтарының көкөністері, қолөнер ашытқысы, өз дайындаған ферменттелген тұздықтар және залдың ортасындағы ағаш оттығы.',
      p2: 'Ашық ас үй қонақтарға аспаздардың әр қимылын бақылауға мүмкіндік береді, ал жылы ағаш, әктасты сылақ және тірі жасыл өсімдіктер артық ресмиліксіз үй жайлылығын сезіндіреді.',
      chefRole: 'TERRÀ бренд-шефі',
      chefName: 'Артём Воронцов',
      chefQuote:
        '«Өнім құрметпен өсірілсе, аспаздың міндеті — оның мінезін түтінмен, тұзбен және уақытпен ғана нәзік атап өту».',
      pillars: [
        {
          title: 'Жергілікті өнім',
          desc: 'Маусымдық өнімдер піскен сайын мәзірдің екпіндерін әр 6 аптада жаңартамыз.',
        },
        {
          title: 'Тірі ағаш оттығы',
          desc: 'Тартин мен ыстық тағамдарды қайың және жеміс ағашының отында пісіреміз.',
        },
        {
          title: 'Табиғи шарап',
          desc: 'Отбасылық шарапханалардан 45-тен астам позиция және алкогольсіз ботаникалық микс.',
        },
      ],
    },
    gallery: {
      eyebrow: 'Атмосфера',
      title: 'Кеңістік және берілім',
      reviewsEyebrow: 'Қонақ пікірлері',
      reviewsTitle: 'Біз туралы айтады',
      openPhoto: 'Фотоны ашу',
      closePhoto: 'Галереяны жабу',
      nextPhoto: 'Келесі фото',
      prevPhoto: 'Алдыңғы фото',
      photoCounter: (current, total) => `${current} / ${total}`,
      reviewsCount: (count) => `${count} пікір`,
      reviewsSummary: 'Қонақтардың орташа бағасы',
      reviewsSource: 'Яндекс Карталар мен Google-дағы пікірлер бойынша',
      ratingAria: '5-тен 5 орташа баға',
    },
    footer: {
      eyebrow: 'Байланыс',
      title: 'Қонаққа күтеміз',
      addressTitle: 'Мекенжай',
      address: 'Покровская көшесі, 18, Мәскеу',
      hoursTitle: 'Жұмыс уақыты',
      hours: 'Күн сайын: 12:00 — 23:30 (ас үй 23:00-ге дейін)',
      phoneTitle: 'Телефон',
      phone: '+7 (495) 842-19-30',
      emailTitle: 'Пошта және іс-шаралар',
      email: 'hello@terra-bistro.ru',
      mapTitle: 'Бізді қалай табуға болады',
      mapMetro: 'Чистые пруды / Китай-город метросынан 5 минут жаяу',
      mapParking: 'Бульвар бойындағы қалалық тұрақ, кіреберісте велотұрақ',
      copyright: '© 2026 TERRÀ Bistro. Барлық құқықтар қорғалған.',
      openMap: 'Мекенжайды картадан ашу',
      bookCta: 'Үстел брондау',
      privacy: 'Құпиялылық саясаты',
      telegram: 'Telegram-да жазу',
      whatsapp: 'WhatsApp-та жазу',
    },
    mobileBar: {
      cart: 'Алдын ала тапсырыс',
      menu: 'Мәзір',
    },
    toast: {
      addedToCartTitle: 'Алдын ала тапсырысқа қосылды',
      addedToCartDescription: (dish) => dish,
      bookingCreatedTitle: 'Брондау жасалды',
      bookingCreatedDescription:
        'Үстел сізге бекітілді. Толығырақ «Менің брондарым» бөлімінде.',
      bookingCancelledTitle: 'Брондау жойылды',
      bookingCancelledDescription: 'Үстел басқа қонақтар үшін қайта бос.',
      takeawayCreatedTitle: 'Өзі алып кету тапсырысы қабылданды',
      takeawayCreatedDescription:
        'Тапсырыс «Өзі алып кететін тапсырыстар» бөлімінде сақталды.',
      orderCancelledTitle: 'Тапсырыс жойылды',
      copiedTitle: 'Алмасу буферіне көшірілді',
      copyFailedTitle: 'Көшіру мүмкін болмады',
    },
  },
};
