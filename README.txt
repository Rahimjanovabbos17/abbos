ATTESTATSIYA LANDING PAGE — DEPLOY PAKETI

MUHIM: ZIP arxiv ochilganda index.html to‘g‘ridan-to‘g‘ri asosiy papkada turadi.

FAYLLAR
- index.html — sayt sahifasi
- styles.css — dizayn va telefon/planshet/kompyuter moslashuvi
- config.js — ro‘yxatdan o‘tish havolasi sozlamasi
- assets/expert-classroom.png — ekspert rasmi

NETLIFY
1. ZIP faylni kompyuterda alohida papkaga oching.
2. Netlify’da Add new site → Deploy manually bo‘limiga kiring.
3. ZIP ichidan ochilgan papkaning ichidagi fayllarni (index.html ko‘rinib turgan papkani) yuklang.

VERCEL
1. ZIP faylni oching.
2. Vercel’da New Project orqali Git repozitoriy ulang yoki Vercel CLI ishlating.
3. Root Directory sifatida index.html turgan papkani tanlang.
4. Framework Preset: Other; Build Command: bo‘sh; Output Directory: .

RO‘YXATDAN O‘TISH
Haqiqiy forma yoki Telegram bot havolasi berilmagani sababli tugmalar hozircha sahifaning
ro‘yxatdan o‘tish bo‘limiga olib boradi. Haqiqiy havola bo‘lsa, config.js ichidagi
REGISTRATION_URL qiymatiga kiriting.

ESLATMA
Bu statik HTML sayt. Node.js build yoki npm install talab qilmaydi.
