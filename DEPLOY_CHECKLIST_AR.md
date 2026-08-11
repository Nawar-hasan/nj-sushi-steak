# قائمة رفع موقع N&J على Vercel

1. عدّل `.env.example` بالقيم الحقيقية ثم احفظ القيم نفسها داخل Vercel Environment Variables.
2. أهم قيمة: `NEXT_PUBLIC_SITE_URL` يجب أن تكون رابط الدومين الحقيقي النهائي.
3. ضع رقم واتساب بصيغة دولية أرقام فقط في `NEXT_PUBLIC_WHATSAPP_NUMBER`.
4. راجع الأسعار في `lib/menu.ts` قبل فتح الموقع للعامة.
5. ارفع المشروع إلى GitHub ثم Import إلى Vercel.
6. بعد النشر افتح: `/ar` و`/en` و`/menu` و`/robots.txt` و`/sitemap.xml` و`/api/knowledge`.
7. اربط الدومين النهائي ثم أعد النشر بعد تعديل `NEXT_PUBLIC_SITE_URL`.
8. أرسل `sitemap.xml` إلى Google Search Console.
9. أنشئ ملفات Google/Maps/Instagram/Facebook للمطعم بنفس الاسم والعنوان وساعات العمل.
10. لاحقًا استبدل صور الموقع قبل التجهيز بصور احترافية حقيقية للمطعم والأطباق.

## ملاحظة مهمة
لا يوجد أي نظام يستطيع ضمان أن كل سؤال في Google أو ChatGPT سيضع N&J في المرتبة الأولى. الموقع مجهز تقنيًا ليسهل فهمه وفهرسته: صفحات نصية حقيقية، FAQ، structured data، sitemap، canonical/hreflang، وOAI-SearchBot مسموح له بالزحف.
