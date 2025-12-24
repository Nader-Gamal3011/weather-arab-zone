<<<<<<< HEAD
# 🌦️ Weather-arab-zone App

 (react)تطبيق طقس حديث مبني باستخدام
 يعرض حالة الطقس الحالية لعدد كبير من المدن العربية، مع دعم 
 تعدد اللغات (عربي / إنجليزي)
  وتجربة مستخدم سلسة مع 
 **أنيميشن تحميل** عند ضعف الاتصال.

---

## ✨ المميزات

- 🌍 عرض الطقس الحالي لمدن عربية متعددة  
- 🌡️ درجة الحرارة الحالية + الصغرى والكبرى  
- 🕒 عرض التاريخ والوقت مع دعم اللغة  
- 🌐 دعم لغتين:
  - العربية 🇸🇦
  - الإنجليزية 🇺🇸
- 🎨 تصميم أنيق باستخدام **Material UI**
- 🔄 تحميل البيانات من **OpenWeather API**
- ⏳ Loader أنيميشن باستخدام **react-spinners**
- 📱 تصميم متجاوب (Responsive)
- ❌ إلغاء طلبات API عند تغيير المدينة (Axios Cancel Token)

---

## 🛠️ التقنيات المستخدمة

- React
- Material UI (MUI)
- Axios
- Moment.js
- i18next
- react-spinners
- OpenWeather API

---

## 📦 التثبيت والتشغيل

تثبيت الحزم

npm install

تشغيل المشروع

npm run dev

سيعمل التطبيق على: http://localhost:3000 ---for example----


🌐 إعداد OpenWeather API

أنشئ حساب على
https://openweathermap.org

احصل على API Key

استبدل المفتاح في الكود: private-api-key


🌍 المدن المدعومة

القاهرة

الرياض

أبو ظبي

الدوحة

الكويت

المنامة

مسقط

بغداد

دمشق

بيروت

عمّان

القدس

طرابلس

تونس

الجزائر

الرباط

نواكشوط

الخرطوم

مقديشو

جيبوتي

موروني

🌐 الترجمة

أسماء المدن

أوصاف الطقس (clear sky, rain, mist, …)

النصوص العامة داخل التطبيق

باستخدام مكتبة i18next

🎬 Loader

يظهر Loader أنيميشن في منتصف الصفحة عند:

بطء الاتصال

تحميل بيانات جديدة

مع الحفاظ على ظهور الكارت الأساسي للمستخدم.

📁 هيكلة المشروع
src/
 ├─ App.jsx
 ├─ index.css
 ├─ locales/
 │   ├─ ar.json
 │   └─ en.json
 └─ i18n.js


=======
# weather-arab-zone
 A modern weather app built with React that displays real-time weather for Arab cities with Arabic &amp; English support.
>>>>>>> b978a469c07eff523ae5be0cbb57c7a929096c38


