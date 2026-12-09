/*
  Ixtiyoriy: ro‘yxatdan o‘tish tugmalarini haqiqiy forma, Telegram bot
  yoki CRM havolasiga yo‘naltirish uchun quyidagi manzilni kiriting.
  Masalan: const REGISTRATION_URL = "https://t.me/your_bot";
*/
const REGISTRATION_URL = "";
const registerLinks = document.querySelectorAll('.cta');
if (REGISTRATION_URL) {
  registerLinks.forEach((link) => {
    link.href = REGISTRATION_URL;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  });
}
