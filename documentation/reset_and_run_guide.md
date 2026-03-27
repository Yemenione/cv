# 🏁 Foolproof Startup & Reset Guide
# دليل التشغيل وإعادة الضبط الشامل للمنصة (دون أخطاء)

Follow these steps in order to ensure the application starts correctly from zero.
اتبع هذه الخطوات بالترتيب لضمان تشغيل التطبيق بشكل صحيح من البداية.

---

### Step 1: Dependencies / الخطوة 1: تنصيب المكتبات
Run these commands to install all necessary packages.
قم بتشغيل هذه الأوامر لتثبيت كافة المكتبات اللازمة.
```bash
# Backend (PHP)
composer install

# Frontend (JS)
npm install
```

---

### Step 2: Environment Config / الخطوة 2: إعدادات البيئة
Copy `.env.example` to `.env` and fill in your credentials.
قم بنسخ ملف الإعدادات واملأ البيانات الخاصة بك.
```bash
cp .env.example .env
php artisan key:generate
```
Ensure these are set:
- **`DB_DATABASE`**: Your database name.
- **`STRIPE_SECRET`**: From Stripe Dashboard.
- **`MAIL_MAILER`**: Set to `log` for testing, `postmark` for live.

---

### Step 3: Database Preparation / الخطوة 3: تجهيز قاعدة البيانات
Run migrations and the essential plan seeder.
تشغيل التهجير وإضافة باقات الأسعار الأساسية.
```bash
# Run migrations / إنشاء الجداول
php artisan migrate

# Seed Plans (CRITICAL for Stripe) / إضافة الخطط (مهم جداً لنظام الدفع)
php artisan db:seed --class=PlanSeeder
```

---

### Step 4: Asset Building / الخطوة 4: بناء ملفات الواجهة
Compile the frontend code.
بناء وترجمة كود الواجهة الأمامية.
```bash
# For Development (Real-time updates) / للتطوير
npm run dev

# For Production (Optimized build) / للإطلاق الفعلي
npm run build
```

---

### Step 5: Stripe Webhook (Dev Mode Only) / الخطوة 5: رابط سترايب (للتطوير فقط)
If testing locally, you MUST run this in a separate terminal:
إذا كنت تختبر محلياً، يجب تشغيل هذا الأمر في نافذة منفصلة:
```bash
stripe listen --forward-to localhost:8000/api/payments/webhook
```
Then copy the `whsec_...` secret to your `.env` as `STRIPE_WEBHOOK_SECRET`.

---

### ✅ Checklist / قائمة التحقق النهائية:
1. [ ] Database connected? / هل قاعدة البيانات متصلة؟
2. [ ] `php artisan db:seed --class=PlanSeeder` ran? / هل تمت إضافة باقة الأسعار؟
3. [ ] Stripe keys in `.env`? / هل مفاتيح سترايب موجودة؟
4. [ ] CSRF exempted for `/api/payments/webhook`? (Done in bootstrap/app.php).

---
بالتوفيق! المنصة الآن جاهزة للانطلاق.
Good luck! Your platform is now ready to soar.
