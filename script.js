/* ==========================================================================
   SASA Baku Restaurant — Interactive Logic
   Menu tabs, EN/AZ bilingual toggle, live Baku hours status, clipboard copy
   ========================================================================== */

(function () {
  "use strict";

  var ADDRESS_TEXT = "118A Akim Abbasov St, Baku 1141, Azerbaijan";

  var TRANSLATIONS = {
    en: {
      skip: "Skip to main content",
      nav_about: "About",
      nav_menu: "Menu",
      nav_lounge: "Evening Lounge",
      nav_team: "Team",
      nav_reviews: "Reviews",
      nav_visit: "Visit",
      hero_eyebrow: "Yasamal · Baku",
      hero_subtitle:
        "A calm botanical-industrial dining room and evening lounge on Akim Abbasov Street — known for comforting plates, honest prices, and unhurried conversation.",
      hero_cta_menu: "Explore Menu",
      hero_cta_directions: "Google Maps Directions",
      meta_rating_label: "Google Rating",
      meta_rating_count: "(14 reviews)",
      meta_hours_label: "Opening Hours",
      meta_hours_value: "Daily, 10:00 – 23:00",
      meta_location_label: "Address",
      about_eyebrow: "The Atmosphere",
      about_title: "Warm timber, hanging greenery, and room to talk.",
      about_p1:
        "Tucked along Akim Abbasov Street in Yasamal near Ahmad Jamil and Shafayat Mehdiyev streets, SASA Baku pairs exposed brickwork and vertical walnut wood slats with lush ceiling greenery and warm Edison filament glow.",
      about_p2:
        "Guests come during the day for set lunches starting at 9.90 ₼ and return in the evening for artisanal burgers, wood-baked pizza, fresh mocktails, and smooth qəlyan sets in tufted lounge banquettes.",
      about_quote:
        "“A very stylish place with clean, quiet, delicious food and affordable prices.”",
      about_photo_caption:
        "From midday lunch sets to burgers, pasta, pizza, and chilled citrus drinks.",
      fact1_title: "Quiet & Unhurried",
      fact1_body:
        "Rated quiet and easy to talk with zero wait time reported by local guests.",
      fact2_title: "Honest Everyday Value",
      fact2_body:
        "Mains and sandwiches range from 6.90 ₼ to 13.90 ₼, with full lunch menus at 9.90 ₼.",
      fact3_title: "All-Day Yasamal Hub",
      fact3_body:
        "Open seven days a week from 10:00 until 23:00 for lunch, dinner, and lounge tea or hookah.",
      menu_eyebrow: "Kitchen & Bar",
      menu_title: "The Menu",
      menu_lead:
        "Complete selection and pricing photographed on SASA Baku’s house menu boards.",
      menu_currency_note: "All prices in Azerbaijani Manat (AZN / ₼)",
      tab_lunch: "Lunch Sets",
      tab_burgers: "Burgers & Sandwiches",
      tab_pizza: "Pizza",
      tab_pasta: "Pasta",
      tab_drinks: "Cold Drinks",
      tab_hookah: "Hookah (Qəlyan)",
      lunch_tier1_title: "Lunch Menyu I",
      lunch_tier1_desc: "Soup or Salad + Main Course + Cold Drink",
      lunch_tier2_title: "Lunch Menyu II",
      lunch_tier2_desc: "Soup + Salad + Main Course + Cold Drink",
      lunch_soups_h: "Soups",
      lunch_salads_h: "Salads",
      lunch_mains_h: "Main Courses",
      lunch_drinks_h: "Included Drinks",
      soup_lentil: "(Lentil Soup)",
      soup_chicken: "(Chicken Soup)",
      soup_okroshka: "(Chilled Yogurt Herb Soup)",
      salad_greek: "(Greek Salad)",
      salad_green: "(Fresh Green Salad)",
      salad_capital: "(Classic Capital Salad)",
      main_chicken: "(Creamy Chicken & Potato)",
      main_beef: "(Tender Beef with Rice)",
      tag_signature: "House Signature",
      tag_chef: "Chef’s Choice",
      tag_popular: "Popular",
      tag_refreshing: "House Mocktail",
      tag_lounge: "Evening Reserve",
      desc_sasa_burger: "Signature house beef burger on toasted bun",
      desc_club: "Triple-decker toasted sandwich",
      desc_beef_burger: "Classic grilled beef patty with melted cheese & greens",
      desc_caesar_roll: "Chicken Caesar wrap in soft tortilla",
      desc_crispy_burger: "Golden breaded chicken fillet burger",
      desc_ciabatta: "Warm pressed Italian ciabatta sandwich",
      desc_crispy_sandwich: "Crisp chicken fillet in fresh bread",
      desc_mix_beef: "Loaded house pizza with seasoned beef",
      desc_mix_chicken: "Mixed vegetable and tender chicken pizza",
      desc_pepperoni: "Classic tomato sauce, mozzarella & pepperoni",
      desc_caesar_pizza: "Grilled chicken, crisp lettuce & Caesar finish",
      desc_pollo_funghi: "Chicken, mushrooms & melted mozzarella",
      desc_bbq: "Smoky barbecue glaze over mozzarella",
      desc_margarita: "San Marzano style tomato, mozzarella & basil",
      desc_penne_beef: "Penne pasta sautéed with tender beef",
      desc_pesto: "Ribbon pasta tossed in fragrant basil pesto",
      desc_mac: "Creamy baked cheddar macaroni",
      item_smoothies: "Smoothies (Strawberry, Berry, Peach)",
      item_orange_juice: "Fresh Orange Juice",
      item_soft_drinks: "Soft Drinks, Fuse Tea, Hell & Ayran",
      desc_mojito_energy: "Chilled lime, fresh mint & energy lift",
      desc_smoothies: "Blended chilled fruit smoothies",
      desc_mojito: "Crushed ice, fresh mint leaves & lime",
      desc_orange: "Freshly pressed to order",
      desc_soft_drinks:
        "Coca-Cola, Fanta, Sprite, packaged juices, iced tea & ayran",
      desc_qelyan_chashka: "Classic single-bowl session",
      desc_qelyan_set: "Standard evening lounge hookah pairing",
      desc_qelyan_plus: "Extended lounge pairing set",
      desc_qelyan_special: "Complete signature lounge experience",
      lounge_eyebrow: "After Dusk",
      lounge_title: "Evening Lounge & Qəlyan",
      lounge_lead:
        "As evening settles over Yasamal, warm filament pendants and moss-framed booths turn SASA into a calm retreat for smooth hookah sets, fruit smoothies, and unhurried talks until 23:00.",
      lounge_sub_chashka: "Classic bowl prepared in the main or back lounge",
      lounge_sub_set: "Curated lounge set for relaxed evenings",
      lounge_sub_plus: "Upgraded session for small groups",
      lounge_sub_special: "Signature full-table evening reserve",
      team_eyebrow: "Team",
      team_title: "Meet the Founder",
      founder_role: "Founder · SASA Baku Restaurant",
      founder_bio:
        "Born on June 2, 1999 in Donetsk, Russia and raised in Ujar, Azerbaijan where he completed secondary school, Sadiq Rəhimov graduated from Azerbaijan Cooperation University in Commodity Science (2017–2021). After five years at Kolorit Restaurant (2021–2026) rising from waiter to restaurant administrator, he brought that hands-on hospitality experience to SASA Baku in Yasamal.",
      tl_born_period: "June 2, 1999",
      tl_born_place: "Donetsk, Russia",
      tl_born_role: "Born",
      tl_school_period: "Secondary School",
      tl_school_place: "Ujar, Azerbaijan",
      tl_school_role: "Secondary Education",
      tl_edu_place: "Azerbaijan Cooperation University",
      tl_edu_role: "Commodity Science (Əmtəəşünaslıq)",
      tl_waiter_place: "Kolorit Restaurant",
      tl_waiter_role: "Waiter",
      tl_admin_place: "Kolorit Restaurant",
      tl_admin_role: "Administrator",
      reviews_eyebrow: "Google Maps Analysis",
      reviews_title: "Guest Voices — 5.0 out of 5",
      reviews_total: "Based on 14 Google Maps ratings (unanimous 5★)",
      metric_food: "Food",
      metric_service: "Service",
      metric_atmosphere: "Atmosphere",
      reviews_source_note:
        "Highlights from the 5 publicly accessible written reviews on Google Maps. Local Guide notes: quiet noise level, easy to talk, no wait, ₼1–10 reported spend.",
      rev1_quote:
        "“It’s a very stylish place with clean, quiet, delicious food and affordable prices. I recommend it to everyone.”",
      rev2_quote:
        "“The food and price were great... One of those rare and wonderful restaurants.”",
      rev3_quote:
        "“I was sitting here today, it was a very beautiful place.”",
      rev4_quote: "“Qəşəng məkandır.” (“A lovely place.”)",
      rev5_quote:
        "“Very good.” — Quiet, easy to talk · No wait · ₼1–10 per person",
      local_guide: "(Local Guide)",
      visit_eyebrow: "Plan Your Visit",
      visit_title: "Location, Hours & Contact",
      visit_address_label: "Street Address",
      visit_neighborhood:
        "Yasamal district, near Ahmad Jamil St & Shafayat Mehdiyev St · Plus Code: 9RP7+89",
      copy_address: "Copy Address",
      copied_address: "Copied!",
      visit_social_label: "Social",
      visit_hours_label: "Weekly Hours",
      day_mon: "Monday",
      day_tue: "Tuesday",
      day_wed: "Wednesday",
      day_thu: "Thursday",
      day_fri: "Friday",
      day_sat: "Saturday",
      day_sun: "Sunday",
      open_maps: "Open in Google Maps ↗",
      footer_hours: "Open daily 10:00 – 23:00",
      footer_source:
        "Listing, menu pricing & review data verified from Google Maps",
      status_open: "Open now in Baku · until 23:00",
      status_closed: "Closed now in Baku · Opens at 10:00",
    },
    az: {
      skip: "Əsas məzmuna keç",
      nav_about: "Haqqında",
      nav_menu: "Menyu",
      nav_lounge: "Axşam Lounge",
      nav_team: "Komanda",
      nav_reviews: "Rəylər",
      nav_visit: "Ünvan",
      hero_eyebrow: "Yasamal · Bakı",
      hero_subtitle:
        "Akim Abbasov küçəsində səmimi atmosfer, ləzzətli yeməklər, münasib qiymətlər və rahat söhbət üçün sakit botanik-industrial üslublu restoran və lounge.",
      hero_cta_menu: "Menyuya bax",
      hero_cta_directions: "Google Xəritədə aç",
      meta_rating_label: "Google Reytinqi",
      meta_rating_count: "(14 rəy)",
      meta_hours_label: "İş saatları",
      meta_hours_value: "Hər gün, 10:00 – 23:00",
      meta_location_label: "Ünvan",
      about_eyebrow: "Atmosfer",
      about_title: "İsti ağac teksturası, yaşıllıq və rahat mühit.",
      about_p1:
        "Yasamalda, Akim Abbasov küçəsində (Əhməd Cəmil və Şəfayət Mehdiyev küçələrinin yaxınlığında) yerləşən SASA Baku kərpic divarları, tünd taxta panelləri, asma yaşıllığı və isti Edison işıqlarını birləşdirir.",
      about_p2:
        "Qonaqlar günorta 9.90 ₼-dan başlayan Lunch Menyu üçün gəlir, axşam isə burger, pizza, sərinləşdirici içkilər və qəlyan setləri ilə vaxt keçirirlər.",
      about_quote:
        "“Çox səliqəli, sakit, ləzzətli yeməkləri və münasib qiymətləri olan zövqlü məkandır. Hər kəsə tövsiyə edirəm.”",
      about_photo_caption:
        "Günorta biznes-lançlarından burger, pasta, pizza və təravətli moxitolara qədər.",
      fact1_title: "Sakit və Rahat",
      fact1_body:
        "Qonaqların rəyinə görə sakit səs səviyyəsi, rahat ünsiyyət mühiti və gözləmə müddətinin olmaması ilə seçilir.",
      fact2_title: "Münasib Qiymətlər",
      fact2_body:
        "Əsas yeməklər və sendviçlər 6.90 ₼ – 13.90 ₼ arasıdır, tam lanç menyuları isə 9.90 ₼-dan başlayır.",
      fact3_title: "Hər Gün Açıqdır",
      fact3_body:
        "Həftənin bütün günləri saat 10:00-dan 23:00-a qədər nahar, şam yeməyi və axşam istirahəti üçün xidmət göstərir.",
      menu_eyebrow: "Mətbəx və Bar",
      menu_title: "Menyu",
      menu_lead:
        "SASA Baku-nun Google Xəritədə paylaşılan rəsmi menyu lövhələrindən əsas seçimlər və qiymətlər.",
      menu_currency_note: "Bütün qiymətlər Azərbaycan Manatı (AZN / ₼) ilədir",
      tab_lunch: "Lunch Menyu",
      tab_burgers: "Burger və Sendviçlər",
      tab_pizza: "Pizza",
      tab_pasta: "Pasta",
      tab_drinks: "Sərin İçkilər",
      tab_hookah: "Qəlyan",
      lunch_tier1_title: "Lunch Menyu I",
      lunch_tier1_desc: "Şorba və ya Salat + Əsas Yemək + İçki",
      lunch_tier2_title: "Lunch Menyu II",
      lunch_tier2_desc: "Şorba + Salat + Əsas Yemək + İçki",
      lunch_soups_h: "Şorbalar",
      lunch_salads_h: "Salatlar",
      lunch_mains_h: "Əsas Yeməklər",
      lunch_drinks_h: "Daxil olan içkilər",
      soup_lentil: "(Mərci)",
      soup_chicken: "(Toyuq)",
      soup_okroshka: "(Soyuq qatıq şorbası)",
      salad_greek: "(Yunan üsulu)",
      salad_green: "(Təzə göyərti salatı)",
      salad_capital: "(Klassik Paytaxt)",
      main_chicken: "(Qaymaqlı toyuq və kartof)",
      main_beef: "(Düyü ilə dana əti)",
      tag_signature: "Məkanın özəli",
      tag_chef: "Şef seçimi",
      tag_popular: "Populyar",
      tag_refreshing: "Sərin içki",
      tag_lounge: "Axşam seçimi",
      desc_sasa_burger: "Xüsusi reseptli mal əti burgeri",
      desc_club: "Üçqat qızardılmış klassik klub sendviç",
      desc_beef_burger: "Klassik mal əti kotleti, pendir və göyərti ilə",
      desc_caesar_roll: "Sezar souslu toyuqlu lavaş roll",
      desc_crispy_burger: "Xırtıldayan toyuq filesi burgeri",
      desc_ciabatta: "İsti çiabatta çörəyində sendviç",
      desc_crispy_sandwich: "Təzə çörəkdə xırtıldayan toyuqlu sendviç",
      desc_mix_beef: "Ədviyyatlı mal əti və tərəvəzlərlə qarışıq pizza",
      desc_mix_chicken: "Toyuq və tərəvəzlərlə qarışıq pizza",
      desc_pepperoni: "Klassik pomidor sousu, mozzarella və pepperoni",
      desc_caesar_pizza: "Toyuq, təzə kahı və Sezar souslu pizza",
      desc_pollo_funghi: "Toyuq, göbələk və əridilmiş mozzarella",
      desc_bbq: "Barbekü souslu pizza",
      desc_margarita: "Pomidor sousu, mozzarella və reyhan",
      desc_penne_beef: "Dana əti ilə hazırlanmış penne pasta",
      desc_pesto: "Ətirli reyhan pesto souslu fettuccine",
      desc_mac: "Qaymaqlı çeddar pendirli makaron",
      item_smoothies: "Smuzi (Çiyələk, Giləmeyvə, Şaftalı)",
      item_orange_juice: "Təzə sıxılmış portağal şirəsi",
      item_soft_drinks: "Qazlı içkilər, Fuse Tea, Hell və Ayran",
      desc_mojito_energy: "Laym, təzə nanə və enerji içkisi",
      desc_smoothies: "Soyuq meyvəli smuzilər",
      desc_mojito: "Buz, təzə nanə yarpaqları və laym",
      desc_orange: "Sifarişlə təzə sıxılır",
      desc_soft_drinks: "Coca-Cola, Fanta, Sprite, şirələr, soyuq çay və ayran",
      desc_qelyan_chashka: "Klassik tək çaşka qəlyan",
      desc_qelyan_set: "Axşam istirahəti üçün standart qəlyan seti",
      desc_qelyan_plus: "Genişləndirilmiş lounge qəlyan seti",
      desc_qelyan_special: "Məkanın xüsusi tam qəlyan dəsti",
      lounge_eyebrow: "Axşam saatları",
      lounge_title: "Axşam Lounge və Qəlyan",
      lounge_lead:
        "Axşam düşdükcə isti lampalar və yaşıl divar panelləri SASA-nı saat 23:00-a qədər qəlyan setləri, meyvə smuziləri və səmimi görüşlər üçün sakit məkana çevirir.",
      lounge_sub_chashka: "Əsas zalda və ya arxa hissədə hazırlanan klassik çaşka",
      lounge_sub_set: "Axşam istirahəti üçün seçilmiş set",
      lounge_sub_plus: "Kiçik qruplar üçün geniş set",
      lounge_sub_special: "Tam axşam süfrəsi üçün xüsusi təklif",
      team_eyebrow: "Komanda",
      team_title: "Təsisçimiz",
      founder_role: "Təsisçi · SASA Baku Restaurant",
      founder_bio:
        "2 iyun 1999-cu ildə Rusiyanın Donetsk şəhərində anadan olan və orta təhsilini Azərbaycanda, Ucar rayonunda alan Sadiq Rəhimov Azərbaycan Kooperasiya Universitetinin Əmtəəşünaslıq ixtisasının məzunudur. 2021–2026-cı illərdə Kolorit restoranında ofisiantlıqdan administratorluğa qədər yüksələrək qonaqpərvərlik sahəsində dərin təcrübə qazanıb və bu yolu Yasamalda səliqəli, sakit, münasib qiymətli SASA Baku məkanına daşıyıb.",
      tl_born_period: "2 iyun 1999",
      tl_born_place: "Donetsk, Rusiya",
      tl_born_role: "Doğum tarixi və yeri",
      tl_school_period: "Orta məktəb",
      tl_school_place: "Ucar, Azərbaycan",
      tl_school_role: "Orta təhsil",
      tl_edu_place: "Azərbaycan Kooperasiya Universiteti",
      tl_edu_role: "Əmtəəşünaslıq",
      tl_waiter_place: "Kolorit Restaurant",
      tl_waiter_role: "Ofisiant",
      tl_admin_place: "Kolorit Restaurant",
      tl_admin_role: "Administrator",
      reviews_eyebrow: "Google Xəritə Təhlili",
      reviews_title: "Qonaq Rəyləri — 5 üzərindən 5.0",
      reviews_total: "Google Xəritədə 14 rəy əsasında (hamısı 5★)",
      metric_food: "Yemək",
      metric_service: "Xidmət",
      metric_atmosphere: "Atmosfer",
      reviews_source_note:
        "Google Xəritədə açıq görünən 5 yazılı rəydən seçmələr. Local Guide qeydi: sakit mühit, söhbət etmək rahatdır, növbə yoxdur, adambaşı ₼1–10.",
      rev1_quote:
        "“Çox səliqəli, sakit, ləzzətli yeməkləri və münasib qiymətləri olan zövqlü məkandır. Hər kəsə tövsiyə edirəm.”",
      rev2_quote:
        "“Yemək və qiymət əla idi... Nadir və gözəl restoranlardan biridir.”",
      rev3_quote: "“Bu gün burada oturmuşdum, çox gözəl məkan idi.”",
      rev4_quote: "“Qəşəng məkandır.”",
      rev5_quote:
        "“Çox yaxşı.” — Sakit mühit · Gözləmə yoxdur · Adambaşı ₼1–10",
      local_guide: "(Yerli Bələdçi)",
      visit_eyebrow: "Ziyarət",
      visit_title: "Ünvan, İş Saatları və Əlaqə",
      visit_address_label: "Küçə ünvanı",
      visit_neighborhood:
        "Yasamal rayonu, Əhməd Cəmil və Şəfayət Mehdiyev küçələrinin yaxınlığı · Plus Kod: 9RP7+89",
      copy_address: "Ünvanı kopyala",
      copied_address: "Kopyalandı!",
      visit_social_label: "Sosial şəbəkələr",
      visit_hours_label: "Həftəlik iş saatları",
      day_mon: "Bazar ertəsi",
      day_tue: "Çərşənbə axşamı",
      day_wed: "Çərşənbə",
      day_thu: "Cümə axşamı",
      day_fri: "Cümə",
      day_sat: "Şənbə",
      day_sun: "Bazar",
      open_maps: "Google Xəritədə aç ↗",
      footer_hours: "Hər gün 10:00 – 23:00 açıqdır",
      footer_source:
        "Ünvan, menyu qiymətləri və rəylər Google Xəritədən dəqiqləşdirilib",
      status_open: "Bakıda hazırda açıqdır · 23:00-a qədər",
      status_closed: "Bakıda hazırda bağlıdır · 10:00-da açılır",
    },
  };

  var currentLang = "az";

  var PAGE_TITLES = {
    az: "SASA Baku Restaurant — Yasamal, Bakı | Menyu, Rəylər və İş Saatları",
    en: "SASA Baku Restaurant — Yasamal, Baku | Menu, Reviews & Hours",
  };

  function applyLanguage(lang, persist) {
    if (!TRANSLATIONS[lang]) {
      return;
    }
    currentLang = lang;
    document.documentElement.lang = lang;
    if (PAGE_TITLES[lang]) {
      document.title = PAGE_TITLES[lang];
    }

    var dict = TRANSLATIONS[lang];
    var nodes = document.querySelectorAll("[data-i18n]");
    nodes.forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    var langButtons = document.querySelectorAll(".lang-btn");
    langButtons.forEach(function (btn) {
      var isMatch = btn.getAttribute("data-lang") === lang;
      btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
    });

    if (persist) {
      try {
        window.localStorage.setItem("sasa-baku-lang-v2", lang);
      } catch (e) {
        // Ignore storage errors in restricted environments
      }
    }

    updateBakuStatus();
  }

  function updateBakuStatus() {
    var statusText = document.getElementById("baku-status-text");
    var statusDot = document.getElementById("baku-status-dot");
    var hoursList = document.getElementById("hours-list");
    if (!statusText || !statusDot || !hoursList) {
      return;
    }

    try {
      var now = new Date();
      var parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Baku",
        weekday: "short",
        hour: "numeric",
        hour12: false,
      }).formatToParts(now);

      var weekday = "";
      var hour = 12;
      parts.forEach(function (p) {
        if (p.type === "weekday") weekday = p.value;
        if (p.type === "hour") hour = parseInt(p.value, 10);
      });

      // Open 10:00 to 23:00 daily
      var isOpen = hour >= 10 && hour < 23;
      var dict = TRANSLATIONS[currentLang] || TRANSLATIONS.az;
      statusText.textContent = isOpen ? dict.status_open : dict.status_closed;
      if (isOpen) {
        statusDot.classList.remove("status-dot--closed");
      } else {
        statusDot.classList.add("status-dot--closed");
      }

      var rows = hoursList.querySelectorAll(".hours-row");
      rows.forEach(function (row) {
        if (row.getAttribute("data-day") === weekday) {
          row.classList.add("hours-row--today");
        } else {
          row.classList.remove("hours-row--today");
        }
      });
    } catch (e) {
      // Fallback gracefully if Intl timezone lookup is unsupported
    }
  }

  function initMenuTabs() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll(".menu-tab"));
    var panels = Array.prototype.slice.call(document.querySelectorAll(".menu-panel"));
    if (!tabs.length) {
      return;
    }

    function activateTab(tab) {
      var targetId = tab.getAttribute("aria-controls");
      tabs.forEach(function (t) {
        t.setAttribute("aria-selected", t === tab ? "true" : "false");
      });
      panels.forEach(function (panel) {
        if (panel.id === targetId) {
          panel.hidden = false;
        } else {
          panel.hidden = true;
        }
      });
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () {
        activateTab(tab);
      });

      tab.addEventListener("keydown", function (event) {
        var nextIndex = null;
        if (event.key === "ArrowRight") {
          nextIndex = (index + 1) % tabs.length;
        } else if (event.key === "ArrowLeft") {
          nextIndex = (index - 1 + tabs.length) % tabs.length;
        } else if (event.key === "Home") {
          nextIndex = 0;
        } else if (event.key === "End") {
          nextIndex = tabs.length - 1;
        }

        if (nextIndex !== null) {
          event.preventDefault();
          tabs[nextIndex].focus();
          activateTab(tabs[nextIndex]);
        }
      });
    });
  }

  function initCopyAddress() {
    var copyBtn = document.getElementById("copy-address-btn");
    if (!copyBtn) {
      return;
    }

    var resetTimer = null;

    function showCopiedFeedback() {
      var dict = TRANSLATIONS[currentLang] || TRANSLATIONS.az;
      copyBtn.textContent = dict.copied_address;
      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(function () {
        var latestDict = TRANSLATIONS[currentLang] || TRANSLATIONS.az;
        copyBtn.textContent = latestDict.copy_address;
      }, 2000);
    }

    copyBtn.addEventListener("click", function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(ADDRESS_TEXT)
          .then(showCopiedFeedback)
          .catch(fallbackCopy);
      } else {
        fallbackCopy();
      }
    });

    function fallbackCopy() {
      var temp = document.createElement("textarea");
      temp.value = ADDRESS_TEXT;
      temp.setAttribute("readonly", "");
      temp.style.position = "fixed";
      temp.style.opacity = "0";
      document.body.appendChild(temp);
      temp.select();
      try {
        document.execCommand("copy");
        showCopiedFeedback();
      } catch (e) {
        // Ignore clipboard denial
      }
      document.body.removeChild(temp);
    }
  }

  function initMobileNav() {
    var toggle = document.getElementById("nav-toggle");
    var drawer = document.getElementById("nav-mobile");
    if (!toggle || !drawer) {
      return;
    }

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      drawer.hidden = !open;
    }

    toggle.addEventListener("click", function () {
      var isExpanded = toggle.getAttribute("aria-expanded") === "true";
      setOpen(!isExpanded);
    });

    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });
  }

  function initScrollReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!items.length) {
      return;
    }

    var prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      items.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    items.forEach(function (el) {
      observer.observe(el);
    });
  }

  function initLangSwitcher() {
    var saved = "az";
    try {
      var stored = window.localStorage.getItem("sasa-baku-lang-v2");
      if (stored && TRANSLATIONS[stored]) {
        saved = stored;
      }
    } catch (e) {
      // Ignore storage access errors
    }

    applyLanguage(saved, false);

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var lang = btn.getAttribute("data-lang");
        applyLanguage(lang, true);
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initLangSwitcher();
    initMenuTabs();
    initCopyAddress();
    initMobileNav();
    initScrollReveal();
    updateBakuStatus();
  });
})();
