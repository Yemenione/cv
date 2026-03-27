# Civio Technical Architecture & File Structure Guide
# دليل الهيكلية التقنية ونظام الملفات لمنصة سيفيو

This document provides a complete map of the Civio application architecture, from backend logic to frontend components.
يوفر هذا المستند خريطة كاملة لهيكلية تطبيق سيفيو، من منطق الخلفية (Backend) إلى مكونات الواجهة الأمامية (Frontend).

---

## 🏗️ 1. Project Global Structure / الهيكل العام للمشروع

- **`app/`**: Backend Logic (PHP/Laravel). / منطق العمل البرمجي (الخلفية).
- **`resources/js/`**: Frontend React Application. / تطبيق ريأكت (الواجهة الأمامية).
- **`routes/`**: API and Web Route definitions. / تعريف مسارات الروابط والـ API.
- **`database/`**: Migrations, Seeders, and Factories. / قواعد البيانات والبيانات الأولية.
- **`documentation/`**: Comprehensive guides (The folder we just created). / مجلد التوثيق الشامل.

---

## ⚙️ 2. Core Configuration Files / ملفات الإعدادات الأساسية

- **`.env`**: Environment variables (Stripe keys, DB, Mail). / متغيرات البيئة (مفاتيح سترايب، قاعدة البيانات، البريد).
- **`vite.config.js`**: Frontend build configuration. / إعدادات بناء الواجهة الأمامية.
- **`tailwind.config.js`**: Styling and Design System tokens. / إعدادات نظام التصميم والألوان.
- **`composer.json`**: Backend dependencies (Laravel, Stripe SDK, etc.). / مكتبات الخلفية (PHP).
- **`package.json`**: Frontend dependencies (React, Framer Motion, i18next). / مكتبات الواجهة (JS).

---

## 🔙 3. Backend Architecture (Laravel) / هيكلية الخلفية

### Controllers / المتحكمات (`app/Http/Controllers/`)
- **`PaymentController.php`**: Handles Stripe Checkout and Webhooks. / يدير عمليات الدفع والربط مع سترايب.
- **`ResumeController.php`**: Manages CV creation, saving, and PDF exporting. / يدير إنشاء السير الذاتية وحفظها وتصديرها.
- **`ProfileController.php`**: User account settings and preferences. / إعدادات حساب المستخدم وتفضيلاته.

### Models / النماذج (`app/Models/`)
- **`User.php`**: User data, subscription status (`plan_id`, `days_premium`). / بيانات المستخدم وحالة اشتراكه.
- **`Resume.php`**: Stores CV data, templates, and content. / يخزن بيانات السيرة الذاتية والقوالب.
- **`Plan.php`**: Subscription tiers and Stripe Price IDs. / خطط الاشتراك ومعرفات الأسعار.

---

## 🎨 4. Frontend Architecture (React + Inertia) / هيكلية الواجهة الأمامية

### Core Engine / المحرك الأساسي (`resources/js/`)
- **`app.jsx`**: Global entry point and Inertia setup. / نقطة الانطلاق الرئيسية وإعدادات إينيرشيا.
- **`i18n.js`**: Internationalization engine (EN/AR). / محرك الترجمة واللغات (عربي/إنجليزي).

### Pages / الصفحات (`resources/js/Pages/`)
- **`Home.jsx`**: High-performance landing page. / صفحة الهبوط والتعريف بالمنصة.
- **`Dashboard.jsx`**: User CV management center. / مركز إدارة السير الذاتية للمستخدم.
- **`Editor.jsx`**: The main CV building workspace. / مساحة العمل الرئيسية لبناء السير الذاتية.
- **`Subscription.jsx`**: Billing and upgrade interface. / واجهة الفوترة والترقية.

### Components / المكونات (`resources/js/Components/`)
- Modular UI elements like `Navbar`, `Button`, `Sidebar`, and `Footer`.
- مكونات الواجهة القابلة لإعادة الاستخدام مثل شريط التنقل والأزرار.

---

## 🗄️ 5. Database Schema / مخطط قاعدة البيانات

1. **`users`**: name, email, password, plan_id, days_premium.
2. **`resumes`**: user_id, name, content, template_id, status.
3. **`plans`**: name, stripe_price_id, price, currency, days_duration.
4. **`payments`**: user_id, transaction_id, amount, status.

---

## 🚀 6. Flow of Operation / آلية عمل النظام

1. **Auth**: User logs in via Laravel Sanctum/Fortify. / يسجل المستخدم الدخول.
2. **Creation**: User creates a CV in the Editor (React). / ينشئ المستخدم سيرة ذاتية في المحرر.
3. **Storage**: Data is sent via Inertia to `ResumeController@store`. / يتم إرسال البيانات للخلفية للحفظ.
4. **Subscription**: User upgrades via `PaymentController` -> Stripe Checkout. / يقوم المستخدم بالترقية والدفع عبر سترايب.
5. **Execution**: Stripe Webhook notifies the app to grant Premium access. / يرسل سترايب تنبيهاً للمنصة لتفعيل الخصائص المميزة.
6. **Delivery**: User exports PDF -> App generates it -> Sends email to user. / يصدر المستخدم ملف PDF -> ينشئه النظام -> يرسله للبريد.

---
الآن لديك نظرة شاملة وكاملة لكل برغي ومسمار في منصتك. بالتوفيق في إطلاق مشروعك!
You now have a complete, birds-eye view of every component in your platform. Good luck with the launch!
