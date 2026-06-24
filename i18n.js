/* =============================================
   BO SHELBY XIX — i18n.js
   Arabic / English Translation System
   Default: English
   ============================================= */

const translations = {
  en: {
    nav_home: 'Home', nav_shop: 'Shop', nav_story: 'Our Story', nav_contact: 'Contact',
    hero_eyebrow: 'New Season — 2025',
    hero_title_line1: 'Dressed in Silence.',
    hero_title_line2: 'Defined by Detail.',
    hero_subtitle: 'Premium linen suits for the man who believes that true elegance whispers.',
    hero_cta_shop: 'Explore Collection', hero_cta_story: 'Our Story',
    featured_eyebrow: 'Selected Pieces', featured_title: 'The', featured_title_em: 'Curated Collection',
    featured_subtitle: 'Each piece is a quiet conversation between craftsmanship and restraint.',
    product_add_bag: 'Add to Bag', product_quick_view: 'Quick View', product_view_details: 'View Details',
    values_eyebrow: 'Why Bo Shelby', values_title_em: 'The Philosophy',
    val1_title: 'Simplicity', val1_desc: 'Every line chosen with intention. No excess.',
    val2_title: 'Comfort', val2_desc: 'Linen breathes. Engineered for ease in every climate.',
    val3_title: 'Quality', val3_desc: 'Master tailors. Certified European linen. Hand-finished.',
    val4_title: 'Timelessness', val4_desc: 'Not trend, but legacy. Relevant season after season.',
    looks_eyebrow: 'Styled for Every Horizon', looks_title: '', looks_title_em: 'The Look Book',
    contact_eyebrow: 'Get in Touch', contact_title: 'Speak to', contact_title_em: 'Our Atelier',
    contact_subtitle: 'For private appointments, custom orders, or simply a conversation about cloth.',
    contact_name: 'Full Name', contact_email: 'Email Address', contact_phone: 'Phone Number',
    contact_msg: 'Your message...', contact_send: 'Send Message',
    footer_tagline: 'Dressed in silence. Defined by detail.',
    footer_col_collection: 'Collection', footer_col_brand: 'The Brand',
    footer_classic: 'Classic Series', footer_coastal: 'Coastal Series', footer_travel: 'Travel Series',
    footer_story: 'Our Story', footer_contact: 'Contact',
    footer_newsletter_title: 'Stay in the Know', footer_newsletter_desc: 'Quiet updates. New arrivals. Private events.',
    footer_newsletter_placeholder: 'Your email address', footer_newsletter_btn: 'Subscribe',
    footer_rights: '© 2025 Bo Shelby XIX. All rights reserved.',
    shop_eyebrow: 'Atelier', shop_title: 'The', shop_title_em: 'Full Collection',
    breadcrumb_home: 'Home', breadcrumb_shop: 'Shop', breadcrumb_product: 'Product',
    filter_collection: 'Collection', filter_all_collections: 'All Collections',
    filter_classic: 'Classic Series', filter_coastal: 'Coastal Series', filter_travel: 'Travel Series',
    filter_color: 'Color', filter_size: 'Size', filter_all: 'All',
    sort_default: 'Default sorting', sort_low_high: 'Price: low to high', sort_high_low: 'Price: high to low',
    products_found: 'products found',
    detail_color: 'Color', detail_select_size: 'Select Size', detail_quantity: 'Quantity',
    detail_add_bag: 'Add to Bag',
    detail_material_title: 'The Material',
    detail_material_desc: '100% certified European linen. Exceptionally breathable and naturally textured.',
    detail_care_title: 'Care & Handling',
    detail_care_desc: 'Dry clean recommended. Cold water, gentle cycle. Hang dry. Press warm on reverse side.',
    detail_delivery_title: 'Delivery & Returns',
    detail_delivery_desc: 'Free standard shipping. Free returns within 14 days — unworn with tags attached.',
    cart_eyebrow: 'Your Selection', cart_title: 'Shopping', cart_title_em: 'Bag',
    cart_empty: 'Your bag is empty.', cart_empty_cta: 'Start Shopping',
    cart_item_size: 'Size', cart_item_color: 'Color', cart_item_remove: 'Remove',
    cart_head_product: 'Product', cart_head_quantity: 'Quantity', cart_head_subtotal: 'Subtotal',
    cart_order_summary: 'Order Summary', cart_subtotal: 'Subtotal',
    cart_shipping: 'Shipping', cart_shipping_free: 'Free', cart_total: 'Total',
    cart_checkout: 'Proceed to Checkout', cart_continue: 'Continue Shopping',
    checkout_eyebrow: 'Final Step', checkout_title: 'Complete Your', checkout_title_em: 'Order',
    checkout_your_info: 'Your Information', checkout_first_name: 'First Name',
    checkout_last_name: 'Last Name', checkout_email: 'Email Address', checkout_phone: 'Phone Number',
    checkout_delivery: 'Delivery Address', checkout_address: 'Street Address',
    checkout_city: 'City', checkout_country: 'Country', checkout_country_egypt: 'Egypt',
    checkout_payment: 'Payment Method', checkout_cash: 'Cash on Delivery',
    checkout_card: 'Visa / Mastercard', checkout_confirm: 'Confirm Order',
    checkout_back_cart: 'Back to Cart', checkout_order_summary: 'Order Summary',
    checkout_total: 'Order Total',
    about_eyebrow: 'Our Heritage', about_title: '', about_title_em: 'The Story',
    about_p1: 'Bo Shelby XIX was born from a single conviction: that a suit should feel as effortless as it looks.',
    about_p2: 'Each piece is conceived on the shores of the Mediterranean — where the light is honest, the air is salt-touched.',
    about_val1_title: 'Simplicity', about_val1_desc: 'No noise. No excess. Only what belongs.',
    about_val2_title: 'Comfort', about_val2_desc: 'Worn from morning coffee to evening shore.',
    about_val3_title: 'Quality', about_val3_desc: 'Hand-finished by master artisans.',
    about_val4_title: 'Timelessness', about_val4_desc: 'Not a season — a signature.',
    about_cta: 'Shop the Collection',
    p1_name: 'The Ivory Classic', p1_collection: 'Classic Series',
    p1_desc: 'A timeless two-piece in pure ivory linen. Understated luxury at its finest.',
    p1_color: 'Ivory',
    p2_name: 'The Coastal Sand', p2_collection: 'Coastal Series',
    p2_desc: 'Born from Mediterranean shores. Warm sand tones that carry the spirit of the sea.',
    p2_color: 'Sand',
    p3_name: 'The Midnight Traveller', p3_collection: 'Travel Series',
    p3_desc: 'Elegance that transcends time zones. Crafted for the man always on the move.',
    p3_color: 'Black',
    p4_name: 'The Stone Gentleman', p4_collection: 'Classic Series',
    p4_desc: 'Refined stone grey linen — a quiet statement of impeccable taste.',
    p4_color: 'Stone',
    p5_name: 'The Olive Reserve', p5_collection: 'Coastal Series',
    p5_desc: 'Limited edition olive linen. Where nature meets refined masculine style.',
    p5_color: 'Olive',
    p6_name: 'The Wanderer', p6_collection: 'Travel Series',
    p6_desc: 'Wrinkle-resistant linen blend. Zero compromises across twelve countries.',
    p6_color: 'Stone',
    p7_name: 'The Royal Charcoal', p7_collection: 'Classic Series',
    p7_desc: 'Deep charcoal grey linen suit. Symmetrical tailoring, sharp double-vent cut.',
    p7_color: 'Charcoal',
    p8_name: 'The Azure Breeze', p8_collection: 'Coastal Series',
    p8_desc: 'Light sky-blue breathable linen. Inspired by Aegean harbor breezes.',
    p8_color: 'Azure',
    p9_name: 'The Sahara Dusk', p9_collection: 'Travel Series',
    p9_desc: 'Warm terracotta-tinted copper linen. Packable, crease-recovery technology.',
    p9_color: 'Terracotta',
    badge_new: 'New', badge_signature: 'Signature', badge_limited: 'Limited',
    size_selector_title: 'Select Size', select_size_prompt: 'Please select a size first',
    coupon_title: 'Discount Code',
    coupon_placeholder: 'Enter code (e.g., SHELBY10)',
    coupon_apply_btn: 'Apply',
    cart_discount: 'Discount',
    coupon_invalid: 'Invalid coupon code.',
    coupon_applied: 'Coupon applied successfully!',
    detail_hl_1: '100% European Flax Certificate',
    detail_hl_2: 'Hand-Tailored in Egypt',
    detail_hl_3: 'Free Premium Express Shipping',
    explore_series_title: 'Explore by',
    explore_series_title_em: 'Series',
    explore_series_subtitle: 'Browse our signature designs tailored to fit your environment.',
  },
  ar: {
    nav_home: 'الرئيسية', nav_shop: 'المتجر', nav_story: 'قصتنا', nav_contact: 'تواصل معنا',
    hero_eyebrow: 'الموسم الجديد — ٢٠٢٥',
    hero_title_line1: 'يُرتدى بصمت.',
    hero_title_line2: 'يُعرَّف بالتفاصيل.',
    hero_subtitle: 'بدلات كتان فاخرة للرجل الذي يؤمن بأن الأناقة الحقيقية تتحدث بصوت خافت.',
    hero_cta_shop: 'استكشف المجموعة', hero_cta_story: 'قصتنا',
    featured_eyebrow: 'قطع مختارة', featured_title: '', featured_title_em: 'المجموعة المنتقاة',
    featured_subtitle: 'كل قطعة حوار هادئ بين الحرفية والرقي.',
    product_add_bag: 'أضف للحقيبة', product_quick_view: 'عرض سريع', product_view_details: 'عرض التفاصيل',
    values_eyebrow: 'لماذا بو شيلبي', values_title_em: 'فلسفتنا',
    val1_title: 'البساطة', val1_desc: 'كل خط مختار بعناية. لا مبالغة.',
    val2_title: 'الراحة', val2_desc: 'الكتان يتنفس. مُصمَّم للارتياح في كل المناخات.',
    val3_title: 'الجودة', val3_desc: 'خياطة يدوية. كتان أوروبي معتمد.',
    val4_title: 'الخلود', val4_desc: 'ليس موضة — بل إرث. راقٍ عبر الفصول.',
    looks_eyebrow: 'مُصمَّم لكل أفق', looks_title: '', looks_title_em: 'كتاب الإطلالات',
    contact_eyebrow: 'تواصل معنا', contact_title: 'تحدّث إلى', contact_title_em: 'أتيليهات',
    contact_subtitle: 'لمواعيد خاصة أو طلبات مخصصة.',
    contact_name: 'الاسم الكامل', contact_email: 'البريد الإلكتروني', contact_phone: 'رقم الهاتف',
    contact_msg: 'رسالتك...', contact_send: 'إرسال الرسالة',
    footer_tagline: 'يُرتدى بصمت. يُعرَّف بالتفاصيل.',
    footer_col_collection: 'المجموعة', footer_col_brand: 'البراند',
    footer_classic: 'السلسلة الكلاسيكية', footer_coastal: 'سلسلة الساحل', footer_travel: 'سلسلة السفر',
    footer_story: 'قصتنا', footer_contact: 'تواصل معنا',
    footer_newsletter_title: 'ابقَ على اطلاع', footer_newsletter_desc: 'تحديثات هادئة. وصولات جديدة. فعاليات خاصة.',
    footer_newsletter_placeholder: 'بريدك الإلكتروني', footer_newsletter_btn: 'اشترك',
    footer_rights: '© ٢٠٢٥ بو شيلبي التاسع عشر. جميع الحقوق محفوظة.',
    shop_eyebrow: 'الأتيليه', shop_title: '', shop_title_em: 'المجموعة الكاملة',
    breadcrumb_home: 'الرئيسية', breadcrumb_shop: 'المتجر', breadcrumb_product: 'المنتج',
    filter_collection: 'المجموعة', filter_all_collections: 'كل المجموعات',
    filter_classic: 'السلسلة الكلاسيكية', filter_coastal: 'سلسلة الساحل', filter_travel: 'سلسلة السفر',
    filter_color: 'اللون', filter_size: 'المقاس', filter_all: 'الكل',
    sort_default: 'الترتيب الافتراضي', sort_low_high: 'السعر: من الأقل للأعلى', sort_high_low: 'السعر: من الأعلى للأقل',
    products_found: 'منتجات متاحة',
    detail_color: 'اللون', detail_select_size: 'اختر المقاس', detail_quantity: 'الكمية',
    detail_add_bag: 'أضف للحقيبة',
    detail_material_title: 'الخامة', detail_material_desc: 'كتان أوروبي معتمد ١٠٠٪. خفيف وقابل للتنفس.',
    detail_care_title: 'العناية', detail_care_desc: 'يُنصح بالتنظيف الجاف. غسيل بارد ناعم. تجفيف معلقاً.',
    detail_delivery_title: 'الشحن والإرجاع', detail_delivery_desc: 'شحن مجاني. إرجاع مجاني خلال ١٤ يوماً.',
    cart_eyebrow: 'اختياراتك', cart_title: 'حقيبة', cart_title_em: 'التسوق',
    cart_empty: 'حقيبتك فارغة.', cart_empty_cta: 'ابدأ التسوق',
    cart_item_size: 'المقاس', cart_item_color: 'اللون', cart_item_remove: 'إزالة',
    cart_head_product: 'المنتج', cart_head_quantity: 'الكمية', cart_head_subtotal: 'المجموع الفرعي',
    cart_order_summary: 'ملخص الطلب', cart_subtotal: 'المجموع الفرعي',
    cart_shipping: 'الشحن', cart_shipping_free: 'مجاني', cart_total: 'الإجمالي',
    cart_checkout: 'إتمام الشراء', cart_continue: 'مواصلة التسوق',
    checkout_eyebrow: 'الخطوة الأخيرة', checkout_title: 'أكمل', checkout_title_em: 'طلبك',
    checkout_your_info: 'بياناتك', checkout_first_name: 'الاسم الأول',
    checkout_last_name: 'اسم العائلة', checkout_email: 'البريد الإلكتروني', checkout_phone: 'رقم الهاتف',
    checkout_delivery: 'عنوان التوصيل', checkout_address: 'العنوان',
    checkout_city: 'المدينة', checkout_country: 'الدولة', checkout_country_egypt: 'مصر',
    checkout_payment: 'طريقة الدفع', checkout_cash: 'الدفع عند الاستلام',
    checkout_card: 'فيزا / ماستركارد', checkout_confirm: 'تأكيد الطلب',
    checkout_back_cart: 'العودة للحقيبة', checkout_order_summary: 'ملخص الطلب',
    checkout_total: 'إجمالي الطلب',
    about_eyebrow: 'إرثنا', about_title: '', about_title_em: 'القصة',
    about_p1: 'وُلد بو شيلبي التاسع عشر من قناعة واحدة: أن البدلة يجب أن تُحسّ بعدم التكلف.',
    about_p2: 'كل قطعة تُتصوَّر على شواطئ البحر المتوسط — حيث الضوء صادق والهواء ملوح.',
    about_val1_title: 'البساطة', about_val1_desc: 'لا ضجيج. لا مبالغة. فقط ما ينتمي.',
    about_val2_title: 'الراحة', about_val2_desc: 'يُرتدى من قهوة الصباح حتى شاطئ المساء.',
    about_val3_title: 'الجودة', about_val3_desc: 'مُنجَّز يدوياً بأيدي حرفيين متمرسين.',
    about_val4_title: 'الخلود', about_val4_desc: 'ليس موسماً — بصمة.',
    about_cta: 'تسوق المجموعة',
    p1_name: 'الكلاسيك العاجي', p1_collection: 'السلسلة الكلاسيكية',
    p1_desc: 'قطعة خالدة من قطعتين بالكتان العاجي الخالص. فخامة بلا تكلف.',
    p1_color: 'عاجي',
    p2_name: 'رمال الساحل', p2_collection: 'سلسلة الساحل',
    p2_desc: 'وُلدت من شواطئ البحر المتوسط. درجات رملية دافئة تحمل روح البحر.',
    p2_color: 'رملي',
    p3_name: 'المسافر في منتصف الليل', p3_collection: 'سلسلة السفر',
    p3_desc: 'أناقة تتجاوز المناطق الزمنية. مُصممة للرجل الذي لا يتوقف.',
    p3_color: 'أسود',
    p4_name: 'الجنتلمان الحجري', p4_collection: 'السلسلة الكلاسيكية',
    p4_desc: 'كتان رمادي حجري راقٍ — تصريح هادئ بذوق لا تشوبه شائبة.',
    p4_color: 'حجري',
    p5_name: 'الاحتياطي الزيتوني', p5_collection: 'سلسلة الساحل',
    p5_desc: 'إصدار محدود من الكتان الزيتوني. حيث تلتقي الطبيعة بالأناقة.',
    p5_color: 'زيتوني',
    p6_name: 'المتجوّل', p6_collection: 'سلسلة السفر',
    p6_desc: 'خليط كتان مقاوم للتجاعيد. صفر تنازلات عبر اثنتي عشرة دولة.',
    p6_color: 'حجري',
    p7_name: 'الفحم الملكي', p7_collection: 'السلسلة الكلاسيكية',
    p7_desc: 'بدلة كتان رمادي داكن فاخر. قصّة متماثلة تمنحك حضوراً ملكياً.',
    p7_color: 'فحمي',
    p8_name: 'نسيم لاجوردي', p8_collection: 'سلسلة الساحل',
    p8_desc: 'كتان أزرق سماوي خفيف الوزن. مستوحى من أنسام موانئ جزر بحر إيجة.',
    p8_color: 'لاجوردي',
    p9_name: 'غسق الصحراء', p9_collection: 'سلسلة السفر',
    p9_desc: 'كتان نحاسي بلون غسق الصحراء الدافئ. مقاوم للتجعد وسهل التوضيب.',
    p9_color: 'نحاسي',
    badge_new: 'جديد', badge_signature: 'توقيعي', badge_limited: 'محدود',
    size_selector_title: 'اختر المقاس', select_size_prompt: 'يرجى اختيار المقاس أولاً',
    coupon_title: 'كود الخصم',
    coupon_placeholder: 'أدخل كود الخصم (مثال: SHELBY10)',
    coupon_apply_btn: 'تطبيق',
    cart_discount: 'الخصم',
    coupon_invalid: 'كود الخصم غير صحيح.',
    coupon_applied: 'تم تطبيق كود الخصم بنجاح!',
    detail_hl_1: 'كتان أوروبي معتمد ١٠٠٪',
    detail_hl_2: 'مُفصّل يدوياً في مصر',
    detail_hl_3: 'شحن سريع ومجاني للمنزل',
    explore_series_title: 'استكشف حسب',
    explore_series_title_em: 'السلسلة',
    explore_series_subtitle: 'تصفح تصاميمنا المميزة والمصممة لتناسب أسلوب حياتك.',
  }
};

/* =====================
   LANGUAGE MANAGER
   ===================== */
const I18n = {
  currentLang: localStorage.getItem('bs_lang') || 'en',

  t(key) {
    const t = translations[this.currentLang];
    return (t && t[key] !== undefined) ? t[key] : (translations['en'][key] || key);
  },

  setLang(lang) {
    if (!translations[lang]) return;
    this.currentLang = lang;
    localStorage.setItem('bs_lang', lang);
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    this.applyAll();
    this.updateToggle();
    // Re-render dynamic product content if available
    if (typeof window.__rerenderProducts === 'function') window.__rerenderProducts();
    if (typeof window.__rerenderCart === 'function') window.__rerenderCart();
    if (typeof window.__rerenderCheckout === 'function') window.__rerenderCheckout();
    if (typeof window.__rerenderDetail === 'function') window.__rerenderDetail();
    if (typeof window.__rerenderTabs === 'function') window.__rerenderTabs();
  },

  applyAll() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const val = this.t(key);
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = val;
      } else {
        el.textContent = val;
      }
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      el.placeholder = this.t(el.getAttribute('data-i18n-placeholder'));
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      el.innerHTML = this.t(el.getAttribute('data-i18n-html'));
    });
  },

  updateToggle() {
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === this.currentLang);
    });
  },

  init() {
    // Apply saved language on load
    const html = document.documentElement;
    html.lang = this.currentLang;
    html.dir = this.currentLang === 'ar' ? 'rtl' : 'ltr';

    // Bind toggle buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => this.setLang(btn.dataset.lang));
    });

    this.applyAll();
    this.updateToggle();
  }
};
