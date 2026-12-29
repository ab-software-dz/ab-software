# دليل نشر موقع AB SOFTWARE مجاناً بالكامل (0 دج)

هذا الموقع (`f:\AB_SOFTWARE_WEBSITE`) مبني بـ **HTML / CSS / JavaScript فقط** بدون أي قاعدة بيانات أو خادم مدفوع. يمكنك تشغيله فوراً على جهازك أو نشره على الإنترنت **مجاناً** خلال دقائق.

## 1. التجربة المحلية الفورية
افتح الملف `index.html` مباشرة في المتصفح (Chrome أو Edge) — يعمل كاملاً حتى دون إنترنت.

## 2. رفع ملفات التثبيت (`.exe`) مجاناً للحصول على روابط تحميل مباشرة
استخدم **GitHub Releases** (مجاني، ويدعم ملفات حتى **2 GB** للملف الواحد):
1. أنشئ مستودعاً عاماً (Public Repository) على GitHub باسم مثلاً `ab-software-downloads`.
2. اذهب إلى **Releases → Draft a new release**.
3. ارفع ملف `ORTHOCARE_DZ_Server_Setup.exe` و`ORTHOCARE_DZ_Client_Setup.exe`.
4. انسخ رابط التحميل المباشر لكل ملف.

## 3. استضافة الموقع مجاناً على الإنترنت (خياران ممتازان)

### الخيار أ: Cloudflare Pages (مجاني ويسمح بالاستعمال التجاري)
1. سجّل مجاناً على `dash.cloudflare.com`.
2. اختر **Workers & Pages → Create → Pages → Upload assets**.
3. ارفع مجلد `f:\AB_SOFTWARE_WEBSITE` كاملاً.
4. ستحصل فوراً على رابط `https://ab-software.pages.dev` مجاني وسريع مع شهادة HTTPS.

### الخيار ب: GitHub Pages (مجاني تماماً)
1. ارفع محتويات مجلد `f:\AB_SOFTWARE_WEBSITE` إلى مستودع GitHub.
2. افتح **Settings → Pages → Source: Deploy from a branch (`main` / `/root`)**.
3. سيظهر موقعك على `https://USERNAME.github.io/REPO/`.

## 4. كيف تضيف برنامجاً جديداً أو تحدّث رابط التحميل لاحقاً؟
1. افتح صفحة **`admin.html`** في المتصفح.
2. عدّل بيانات البرنامج أو أضف برنامجاً جديداً مع رابط التحميل الجديد من GitHub Releases.
3. اضغط **`تصدير programs.json`** و**`تصدير programs.js`**.
4. استبدل الملفين داخل مجلد **`data/`** في استضافتك (Cloudflare Pages أو GitHub Pages).
5. سيظهر التحديث فوراً لجميع الزوار.
