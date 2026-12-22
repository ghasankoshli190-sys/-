// قاعدة بيانات الأسعار لشركة أميال
const deliveryData = {
    // 1. أسعار التوصيل من مخزن طرابلس (من ملف الإكسل)
    tripoli: [
        {
            category: "طرابلس الوسط",
            eta: "خلال 24 ساعة",
            items: [
                { name: "النوفليين", price: 10 },
                { name: "بن عاشور", price: 10 },
                { name: "شارع الظل", price: 10 },
                { name: "شارع الزاوية", price: 10 },
                { name: "شارع السيدي", price: 10 },
                { name: "شارع النصر", price: 10 },
                { name: "شارع الجمهورية", price: 10 },
                { name: "الصريم", price: 10 },
                { name: "المنصورة", price: 10 },
                { name: "زاوية الدهماني", price: 10 },
                { name: "الظهرة", price: 10 },
                { name: "ابوسته", price: 10 },
                { name: "باب تاجوراء", price: 10 },
                { name: "جامع الصقع", price: 10 },
                { name: "راس حسن", price: 10 },
                { name: "سيدي المصري", price: 10 },
                { name: "حي دمشق", price: 10 },
                { name: "باب بن غشير", price: 10 },
                { name: "حي الاندلس", price: 10 },
                { name: "قرجي", price: 10 }
            ]
        },
        {
            category: "ضواحي طرابلس",
            eta: "خلال 24 ساعة",
            items: [
                { name: "زناتة", price: 15 },
                { name: "الهاني", price: 15 },
                { name: "سوق الجمعة", price: 15 },
                { name: "11 يونيو", price: 15 },
                { name: "عرادة", price: 15 },
                { name: "الفرناج", price: 15 },
                { name: "السبعة", price: 15 },
                { name: "تاجوراء", price: 15 },
                { name: "عين زارة", price: 15 },
                { name: "طريق المستل", price: 15 },
                { name: "السدرة", price: 15 },
                { name: "طريق الشوك", price: 15 },
                { name: "الهضبة الخضراء", price: 15 },
                { name: "الهضبة البدري", price: 15 },
                { name: "الهضبة القاسي", price: 15 },
                { name: "الهضبة الشرقية", price: 15 },
                { name: "صلاح الدين", price: 15 },
                { name: "ابوسليم", price: 15 },
                { name: "المشروع", price: 15 },
                { name: "غرغور", price: 15 },
                { name: "قدح", price: 15 },
                { name: "الدريبي", price: 15 },
                { name: "الرياضية", price: 15 },
                { name: "الحي الإسلامي", price: 15 },
                { name: "غوط الشعال", price: 15 },
                { name: "السياحية", price: 15 },
                { name: "ابونواس", price: 15 },
                { name: "قرقارش", price: 15 },
                { name: "جنزور", price: 15 },
                { name: "السراج", price: 15 },
                { name: "طريق المطار", price: 15 },
                { name: "ولي العهد", price: 15 },
                { name: "حي الزهور", price: 15 },
                { name: "حي الانتصار", price: 15 }
            ]
        },
        {
            category: "المناطق التي تحد في طرابلس",
            eta: "1 - 2 يوم عمل",
            items: [
                { name: "وادي الربيع", price: 20 },
                { name: "النشيع", price: 20 },
                { name: "الباعيش", price: 20 },
                { name: "الخلة", price: 20 },
                { name: "الجدادعة", price: 20 },
                { name: "الكحيلي", price: 20 },
                { name: "الكريمية", price: 20 },
                { name: "الدعوة الإسلامية", price: 20 },
                { name: "النجيلة", price: 20 },
                { name: "صياد", price: 20 },
                { name: "ورشفانة", price: 20 },
                { name: "الماية", price: 20 },
                { name: "الزهراء", price: 20 },
                { name: "العزيزية", price: 20 },
                { name: "الساعدية", price: 20 },
                { name: "قصر بن غشير", price: 20 },
                { name: "السبيعة", price: 20 },
                { name: "سوق الخميس امسيحل", price: 20 },
                { name: "سوق السبت", price: 20 },
                { name: "الاحياء البرية", price: 20 }
            ]
        },
        {
            category: "المنطقة الغربية",
            eta: "1 - 2 يوم عمل",
            items: [
                { name: "الزاوية", price: 20 },
                { name: "صرمان", price: 20 },
                { name: "العجيلات", price: 25 },
                { name: "صبراتة", price: 25 },
                { name: "زوارة", price: 30 },
                { name: "الجميل", price: 30 },
                { name: "رقدالين", price: 35 },
                { name: "زلطن", price: 35 }
            ]
        },
        {
            category: "مناطق شرق طرابلس",
            eta: "1 - 2 يوم عمل",
            items: [
                { name: "القربوللي", price: 20 },
                { name: "قصر خيار", price: 20 },
                { name: "العلوص", price: 20 },
                { name: "الخمس", price: 20 },
                { name: "زليتن", price: 20 },
                { name: "مصراتة", price: 20 },
                { name: "سرت", price: 30 },
                { name: "تاورغاء", price: 30 }
            ]
        },
        {
            category: "مناطق جنوب طرابلس",
            eta: "1 - 2 يوم عمل",
            items: [
                { name: "مسلاتة", price: 25 },
                { name: "ترهونة", price: 30 },
                { name: "بني وليد", price: 30 }
            ]
        },
        {
            category: "المنطقة الشرقية",
            eta: "2 - 4 أيام عمل",
            items: [
                { name: "بنغازي", price: 30 },
                { name: "اجدابيا", price: 30 },
                { name: "المرج", price: 30 },
                { name: "توكره", price: 30 },
                { name: "قمّينس", price: 30 },
                { name: "سلوق", price: 30 },
                { name: "شحات", price: 35 },
                { name: "البيضاء", price: 35 },
                { name: "سوسة", price: 35 },
                { name: "رأس لانوف", price: 35 },
                { name: "البريقة", price: 35 },
                { name: "بن جواد", price: 35 },
                { name: "طبرق", price: 40 },
                { name: "درنة", price: 40 },
                { name: "القبة", price: 40 },
                { name: "الأبرق", price: 40 },
                { name: "الأبيار", price: 40 },
                { name: "جالو", price: 40 },
                { name: "أوجلة", price: 40 },
                { name: "تازربو", price: 40 },
                { name: "الكفرة", price: 40 },
                { name: "مساعد", price: 50 }
            ]
        },
        {
            category: "المنطقة الجنوبية",
            eta: "2 - 4 أيام عمل",
            items: [
                { name: "سبها", price: 30 },
                { name: "براك الشاطي", price: 35 },
                { name: "أوباري", price: 40 },
                { name: "مرزق", price: 40 },
                { name: "أم الأرانب", price: 40 },
                { name: "القطرون", price: 40 },
                { name: "وادي عتبة", price: 40 },
                { name: "تراغن", price: 40 },
                { name: "غات", price: 50 }
            ]
        },
        {
            category: "الجبل الغربي",
            eta: "1 - 3 أيام عمل",
            items: [
                { name: "غريان", price: 25 },
                { name: "الاصابعة", price: 25 },
                { name: "الزنتان", price: 35 },
                { name: "الرجبان", price: 35 },
                { name: "نالوت", price: 35 },
                { name: "مزدة", price: 35 },
                { name: "العربان", price: 35 },
                { name: "يفرن", price: 35 },
                { name: "الريانية", price: 35 },
                { name: "تيجي", price: 35 },
                { name: "ككلة", price: 35 },
                { name: "الرحيبات", price: 35 },
                { name: "جادو", price: 35 },
                { name: "بدر", price: 35 },
                { name: "كاباو", price: 35 },
                { name: "الحوامد", price: 35 },
                { name: "الجوش", price: 35 },
                { name: "الشقيقة", price: 35 },
                { name: "الشويرف", price: 35 }
            ]
        },
        {
            category: "منطقة الجفرة",
            eta: "2 - 4 أيام عمل",
            items: [
                { name: "هون", price: 30 },
                { name: "ودان", price: 30 },
                { name: "سوكنة", price: 30 },
                { name: "زلة", price: 40 }
            ]
        },
        {
            category: "المنطقة الحدودية",
            eta: "2 - 4 أيام عمل",
            items: [
                { name: "درج", price: 45 },
                { name: "سيناون", price: 45 },
                { name: "وازن", price: 45 },
                { name: "غدامس", price: 50 }
            ]
        }
    ],

    // 2. أسعار التوصيل من مخزن بنغازي (من الصورة المرفقة)
    benghazi: [
        {
            category: "بنغازي وضواحيها والمنطقة الشرقية",
            eta: "خلال 24 - 48 ساعة",
            items: [
                { name: "بنغازي", price: 15 },
                { name: "أجدابيا", price: 20 },
                { name: "المرج", price: 20 },
                { name: "توكرة", price: 20 },
                { name: "قمينس", price: 25 },
                { name: "سلوق", price: 25 },
                { name: "البيضاء", price: 25 },
                { name: "شحات", price: 25 },
                { name: "طبرق", price: 30 },
                { name: "درنة", price: 30 },
                { name: "القبة", price: 30 },
                { name: "الأبرق", price: 30 },
                { name: "البريقة", price: 30 },
                { name: "مساعد", price: 35 },
                { name: "تازربو", price: 35 },
                { name: "جالو", price: 35 },
                { name: "أوجلة", price: 35 },
                { name: "الكفرة", price: 35 }
            ]
        },
        {
            category: "المنطقة الوسطى وطرابلس والمنطقة الغربية",
            eta: "2 - 4 أيام عمل",
            items: [
                { name: "راس لانوف", price: 30 },
                { name: "بن جواد", price: 30 },
                { name: "سرت", price: 35 },
                { name: "مصراتة", price: 30 },
                { name: "زليتن", price: 30 },
                { name: "الخمس", price: 30 },
                { name: "قصر الأخيار", price: 30 },
                { name: "القره بوللي", price: 30 },
                { name: "طرابلس", price: 30 },
                { name: "الزاوية", price: 30 },
                { name: "صرمان", price: 30 },
                { name: "العجيلات", price: 35 },
                { name: "صبراتة", price: 35 },
                { name: "زوارة", price: 40 },
                { name: "الجميل", price: 40 },
                { name: "رقدالين", price: 45 },
                { name: "زلطن", price: 45 },
                { name: "الجبل الغربي", price: 45 }
            ]
        },
        {
            category: "الجفرة والمنطقة الجنوبية",
            eta: "2 - 4 أيام عمل",
            items: [
                { name: "هون", price: 30 },
                { name: "ودان", price: 30 },
                { name: "سوكنة", price: 30 },
                { name: "زلة", price: 40 },
                { name: "سبها", price: 35 }
            ]
        }
    ]
};

// عناصر DOM
const warehouseBtns = document.querySelectorAll('.warehouse-btn');
const searchInput = document.getElementById('search-input');
const clearSearchBtn = document.getElementById('clear-search');
const destinationSelect = document.getElementById('destination-select');
const selectedRegionBadge = document.getElementById('selected-region-badge');
const orderAmountInput = document.getElementById('order-amount');
const parcelsCountInput = document.getElementById('parcels-count');

// عناصر النتائج
const summaryFrom = document.getElementById('summary-from');
const summaryTo = document.getElementById('summary-to');
const unitDeliveryPriceEl = document.getElementById('unit-delivery-price');
const estimatedDeliveryTimeEl = document.getElementById('estimated-delivery-time');
const totalDeliveryRow = document.getElementById('total-delivery-row');
const countLabel = document.getElementById('count-label');
const totalDeliveryPriceEl = document.getElementById('total-delivery-price');
const orderValueRow = document.getElementById('order-value-row');
const displayOrderAmountEl = document.getElementById('display-order-amount');
const grandTotalEl = document.getElementById('grand-total');
const copyBtn = document.getElementById('copy-btn');

let currentWarehouse = 'tripoli';

// دالة توحيد الحروف العربية لتسهيل البحث (أ، إ، آ -> ا / ة -> ه / ى -> ي)
function normalizeArabic(text) {
    return text
        .trim()
        .replace(/[أإآ]/g, 'ا')
        .replace(/ة/g, 'ه')
        .replace(/ى/g, 'ي')
        .replace(/[\u064B-\u065F]/g, ''); // إزالة التشكيل
}

// تعبئة القائمة المنسدلة بناءً على المخزن والبحث
function populateDestinations(filterText = '') {
    const categories = deliveryData[currentWarehouse];
    const normalizedFilter = normalizeArabic(filterText);
    destinationSelect.innerHTML = '';

    let hasResults = false;
    let exactMatchIndex = -1;
    let currentIndex = 0;

    categories.forEach(group => {
        const filteredItems = group.items.filter(item =>
            !normalizedFilter || normalizeArabic(item.name).includes(normalizedFilter)
        );

        if (filteredItems.length > 0) {
            hasResults = true;
            const optgroup = document.createElement('optgroup');
            optgroup.label = group.category;

            filteredItems.forEach(item => {
                const etaText = item.eta || group.eta || '1 - 3 أيام عمل';
                const option = document.createElement('option');
                option.value = item.price;
                option.textContent = item.name; // بدون السعر
                option.dataset.name = item.name;
                option.dataset.category = group.category;
                option.dataset.eta = etaText;
                optgroup.appendChild(option);

                if (normalizedFilter && normalizeArabic(item.name) === normalizedFilter && exactMatchIndex === -1) {
                    exactMatchIndex = currentIndex;
                }
                currentIndex++;
            });

            destinationSelect.appendChild(optgroup);
        }
    });

    if (!hasResults) {
        const emptyOpt = document.createElement('option');
        emptyOpt.value = 0;
        emptyOpt.textContent = 'لا توجد نتائج مطابقة لبحثك...';
        emptyOpt.dataset.name = 'غير محدد';
        emptyOpt.dataset.category = '—';
        emptyOpt.dataset.eta = '—';
        destinationSelect.appendChild(emptyOpt);
    } else if (exactMatchIndex !== -1) {
        destinationSelect.selectedIndex = exactMatchIndex;
    }

    calculateTotal();
}

// حساب وتحديث الأسعار والمدة المتوقعة
function calculateTotal() {
    const selectedOption = destinationSelect.options[destinationSelect.selectedIndex];
    const unitPrice = parseFloat(selectedOption?.value) || 0;
    const cityName = selectedOption?.dataset.name || 'غير محدد';
    const categoryName = selectedOption?.dataset.category || '—';
    const etaText = selectedOption?.dataset.eta || '1 - 3 أيام عمل';

    const parcelsCount = Math.max(1, parseInt(parcelsCountInput.value) || 1);
    const orderAmount = Math.max(0, parseFloat(orderAmountInput.value) || 0);

    const totalDelivery = unitPrice * parcelsCount;
    const grandTotal = totalDelivery + orderAmount;

    // تحديث النصوص
    summaryFrom.textContent = currentWarehouse === 'tripoli' ? 'مخزن طرابلس' : 'مخزن بنغازي';
    summaryTo.textContent = cityName;
    selectedRegionBadge.textContent = `النطاق: ${categoryName}`;
    unitDeliveryPriceEl.textContent = `${unitPrice} د.ل`;
    estimatedDeliveryTimeEl.textContent = etaText;

    // إظهار إجمالي التوصيل إذا كان عدد الطرود أكثر من 1
    if (parcelsCount > 1) {
        totalDeliveryRow.style.display = 'flex';
        countLabel.textContent = parcelsCount;
        totalDeliveryPriceEl.textContent = `${totalDelivery} د.ل`;
    } else {
        totalDeliveryRow.style.display = 'none';
    }

    // إظهار قيمة البضاعة إذا تم إدخالها
    if (orderAmount > 0) {
        orderValueRow.style.display = 'flex';
        displayOrderAmountEl.textContent = `${orderAmount} د.ل`;
    } else {
        orderValueRow.style.display = 'none';
    }

    grandTotalEl.textContent = grandTotal;
}

// التبديل بين مخزن طرابلس وبنغازي
warehouseBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        warehouseBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentWarehouse = btn.dataset.warehouse;
        populateDestinations(searchInput.value);
    });
});

// أحداث البحث
searchInput.addEventListener('input', (e) => {
    const val = e.target.value;
    clearSearchBtn.style.display = val.length > 0 ? 'block' : 'none';
    populateDestinations(val);
});

clearSearchBtn.addEventListener('click', () => {
    searchInput.value = '';
    clearSearchBtn.style.display = 'none';
    populateDestinations('');
    searchInput.focus();
});

// أحداث التغيير في المدخلات
destinationSelect.addEventListener('change', calculateTotal);
orderAmountInput.addEventListener('input', calculateTotal);
parcelsCountInput.addEventListener('input', calculateTotal);

// زر نسخ التفاصيل
copyBtn.addEventListener('click', () => {
    const from = summaryFrom.textContent;
    const to = summaryTo.textContent;
    const delivery = unitDeliveryPriceEl.textContent;
    const eta = estimatedDeliveryTimeEl.textContent;
    const count = parseInt(parcelsCountInput.value) || 1;
    const goods = parseFloat(orderAmountInput.value) || 0;
    const total = grandTotalEl.textContent;

    let receiptText = `🚚 *شركة أميال للتوصيل*\n`;
    receiptText += `📍 المسار: من ${from} إلى ${to}\n`;
    receiptText += `📦 سعر التوصيل: ${delivery}`;
    if (count > 1) receiptText += ` (عدد ${count} طرود)`;
    receiptText += `\n`;
    receiptText += `⏱️ المدة المتوقعة: ${eta}\n`;
    if (goods > 0) receiptText += `🛍️ قيمة البضاعة: ${goods} د.ل\n`;
    receiptText += `💰 *الإجمالي المطلوب: ${total} دينار ليبي*`;

    navigator.clipboard.writeText(receiptText).then(() => {
        const originalText = copyBtn.innerHTML;
        copyBtn.innerHTML = '✅ تم نسخ التفاصيل بنجاح!';
        copyBtn.classList.add('copied');
        setTimeout(() => {
            copyBtn.innerHTML = originalText;
            copyBtn.classList.remove('copied');
        }, 2000);
    });
});

// تشغيل الحاسبة عند التحميل
populateDestinations();
