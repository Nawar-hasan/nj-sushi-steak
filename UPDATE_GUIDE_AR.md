# تحديث N&J Website V2 — طريقة الرفع إلى GitHub وVercel

هذه النسخة هي تحديث بصري احترافي للموقع الحالي، وتشمل:

- استبدال صور كتاب الهوية والصور الخام للمحل من الصفحات العامة بصور طعام وضيافة احترافية.
- Hero أكثر سينمائية يجمع صور النار/السوشي مع طبقة 3D الحالية.
- تحسين Navigation والـLoader والخلفيات والإضاءة والـgrain والـambient effects.
- تحويل Signature cards إلى بطاقات تصويرية Premium.
- إعادة بناء صفحة القصة بصريًا بدون استخدام screenshots من الكتاب.
- إعادة بناء صفحة N&J Coffee بصورة مستقلة وهوية أكثر قوة.
- إضافة Hero مصور للقائمة وCategory visual banner متغير.
- الحفاظ على العربية RTL والإنجليزية LTR والـSEO والـstructured data.

## إذا لديك المشروع القديم على الكمبيوتر

1. فك ضغط ملف التحديث فوق مجلد المشروع القديم ووافق على Replace للملفات الموجودة.
2. افتح PowerShell داخل مجلد المشروع.
3. نفذ:

```powershell
git status
git add .
git commit -m "Upgrade N&J website to cinematic V2"
git push
```

إذا كان Vercel مربوطًا مع GitHub، يبدأ Deploy تلقائيًا بعد `git push`.

## إذا لم يبدأ Vercel تلقائيًا

افتح Vercel > المشروع > Deployments، وستجد Commit الجديد. أو اختر Redeploy لأحدث Commit.

## اختبار محلي اختياري

```powershell
npm install
npm run dev
```

ثم افتح:

```text
http://localhost:3000/ar
```

## مهم قبل الإطلاق الرسمي

ضع القيم الحقيقية في Vercel Environment Variables:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_WHATSAPP_NUMBER`
- `NEXT_PUBLIC_PHONE`
- `NEXT_PUBLIC_EMAIL`
- `NEXT_PUBLIC_INSTAGRAM_URL`
- `NEXT_PUBLIC_FACEBOOK_URL`
- `NEXT_PUBLIC_TIKTOK_URL`

الصور الحالية صور Editorial/Mood للاستخدام في مرحلة ما قبل الافتتاح. بعد جلسة تصوير حقيقية لـN&J، استبدل الروابط في `lib/media.ts` بصور المطعم والأطباق الحقيقية مع الحفاظ على نفس التصميم.
