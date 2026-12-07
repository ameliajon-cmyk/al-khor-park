# منتزه الخور وحديقة الحيوانات

موقع ثنائي اللغة للتعرّف على المنتزه وتجهيز طلبات الزيارة. الصفحة الرئيسية العربية في `/` وصفحة الحجز في `/booking/`. تتوفر الصفحتان بالإنجليزية في `/en/` و`/en/booking/`.

## التشغيل

يتطلب Node.js 22 أو أحدث. يبني الأمر `npm run build` الموقع الثابت في مجلد `dist` دون تثبيت أي حزم. يشغّل `npm run dev` معاينة محلية على المنفذ 3000، ويمكن ضبط المنفذ عبر `PORT`. أعد تشغيل المعاينة بعد تعديل الملفات المصدرية.

## الربط مع Netlify

1. استورد المستودع من GitHub إلى Netlify واختر الفرع `main`.
2. يضبط `netlify.toml` أمر البناء `npm run build` ومجلد النشر `dist`.
3. أضف مفتاح بوابة الدفع باسم `CHECKOUT_API_KEY` في إعدادات متغيرات البيئة للمشروع، ضمن نطاق **Functions** وسياق **Production**، ثم أعد النشر.

يتحقق النموذج من الحقول محلياً. ترسل دالة `create-payment` الاسم والبريد وتاريخ الزيارة وعددي التذاكر إلى بوابة الدفع، وتستخدم مرجع الطلب نفسه لمنع تكرار العملية. يبقى رقم الجوال في المتصفح. بعد إنشاء الطلب ينتقل الزائر إلى بوابة الدفع بلغة الحجز.

تحسب الدالة المبلغ بالريال القطري وفق الأسعار التي يعرضها النموذج، 15 ريالاً للكبار و10 ريالات للصغار دون العاشرة. [مصدر الأسعار](https://visitqatar.com/qa-ar/things-to-do/family-break/parks/al-khor-family-park-and-zoo)

## الملفات

- `src/pages.mjs` لنصوص الصفحات العربية والإنجليزية وتخطيطها.
- `public/app.js` لتفاعل النموذج والعدّادات وتاريخ الزيارة بتوقيت قطر.
- `public/styles.css` للخطوط والتصميم المتجاوب وحركة الأغصان.
- `public/assets/logo.svg` لشعار القبة الزجاجية والأوراق النباتية.

## الصور والخطوط

صورة القبة الزجاجية من [Visit Qatar](https://visitqatar.com/adobe/dynamicmedia/deliver/dm-aid--2f893e81-7ec4-4233-bb18-4ac9be8df2e5/-dsc2316.jpg). صور الحيوانات من الروابط المرفقة للمشروع [الحمار الوحشي](https://pbs.twimg.com/media/FgLNiA4XEAIszDz?format=jpg&name=large)، [الزرافة](https://pbs.twimg.com/media/FgLNiA3XgAUjN87?format=jpg&name=large)، [الأيائل](https://pbs.twimg.com/media/FgLNiAwX0AAYvWl?format=jpg&name=large). صورة الممشى من [منشور حمد لحدان](https://x.com/hamadlahdan/status/1872955692568748289/photo/1). الخط العربي Noto Sans Arabic مضمّن محلياً، وترخيصه في `public/assets/fonts/LICENSE.txt`.
