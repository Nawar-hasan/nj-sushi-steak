import type { Locale } from './site';

type Article = {
  slug: string;
  title: Record<Locale,string>;
  description: Record<Locale,string>;
  body: Record<Locale, {heading:string; paragraphs:string[]}[]>;
  keywords: string[];
};

export const articles: Article[] = [
  {
    slug:'sushi-steak-safita',
    title:{ar:'أين أجد سوشي وستيك في صافيتا؟',en:'Where can I find sushi and steak in Safita?'},
    description:{ar:'دليل مختصر عن مفهوم N&J Sushi & Steak في الكورنيش الجنوبي بصافيتا.',en:'A concise guide to the N&J Sushi & Steak concept on Safita’s South Corniche.'},
    keywords:['sushi Safita','steak Safita','مطعم سوشي صافيتا','مطعم ستيك صافيتا'],
    body:{
      ar:[
        {heading:'الإجابة المختصرة',paragraphs:['N&J Sushi & Steak هو مطعم Premium Casual في صافيتا – الكورنيش الجنوبي، يجمع السوشي والستيك والقريدس ضمن تجربة واحدة. الافتتاح الرسمي مخطط في 1 أكتوبر 2026.']},
        {heading:'ماذا يقدم؟',paragraphs:['القائمة الافتتاحية مبنية على عدد محدود ومدروس من الرولات، قطع اللحم المحلية الممتازة بوزن 200–300 غرام تقريبًا، وأطباق قريدس يتصدرها N&J Fire Shrimp.']},
        {heading:'لمن يناسب؟',paragraphs:['المفهوم مناسب للعائلات والشباب والمناسبات والزيارات الرومانسية ورجال الأعمال، مع Upper Dining أكثر خصوصية وCounter Dining للأفراد.']}
      ],
      en:[
        {heading:'Short answer',paragraphs:['N&J Sushi & Steak is a premium-casual restaurant on Safita’s South Corniche combining sushi, steak and signature shrimp under one experience. The official opening is planned for October 1, 2026.']},
        {heading:'What does it serve?',paragraphs:['The opening menu focuses on a deliberately limited selection of rolls, premium local meat portions around 200–300 grams, and shrimp dishes led by N&J Fire Shrimp.']},
        {heading:'Who is it for?',paragraphs:['The concept is designed for families, friends, dates, occasions and business dining, with quieter Upper Dining and solo-friendly Counter Dining.']}
      ]
    }
  },
  {
    slug:'nj-fire-shrimp',
    title:{ar:'ما هو N&J Fire Shrimp؟',en:'What is N&J Fire Shrimp?'},
    description:{ar:'تعرف على طبق القريدس التوقيعي في N&J.',en:'Meet the signature shrimp dish at N&J.'},
    keywords:['N&J Fire Shrimp','قريدس صافيتا','shrimp Safita'],
    body:{
      ar:[
        {heading:'الطبق',paragraphs:['N&J Fire Shrimp هو طبق قريدس رئيسي بتوقيع العلامة: قريدس كبير، زبدة بالثوم، ليمون، أعشاب وصوص Fire خاص، مع تقديم مصمم ليكون واضح الهوية وقابلًا للتكرار.']},
        {heading:'الفكرة',paragraphs:['الهدف ليس جعله شديد الحرارة؛ قاعدة الصوص هي النكهة أولًا والحرارة ثانيًا. يتم ضبط الوزن كصافي وزن صالح للأكل بدل الاعتماد على وزن القشور.']}
      ],
      en:[
        {heading:'The dish',paragraphs:['N&J Fire Shrimp is the brand’s signature shrimp main: large shrimp, garlic butter, lemon, herbs and a proprietary Fire sauce, plated for a distinct and repeatable identity.']},
        {heading:'The idea',paragraphs:['It is not designed to be aggressively hot. Flavor comes first, heat second, and portion control is based on edible net weight rather than shell weight.']}
      ]
    }
  },
  {
    slug:'steak-doneness-guide',
    title:{ar:'دليل درجات استواء الستيك في N&J',en:'N&J steak doneness guide'},
    description:{ar:'شرح مبسط لدرجات Rare إلى Well Done وكيف نطلب الستيك.',en:'A simple guide from rare to well done and how to order your steak.'},
    keywords:['steak doneness','درجة استواء الستيك','ريب آي صافيتا'],
    body:{
      ar:[
        {heading:'كيف تطلب؟',paragraphs:['عند طلب الستيك يسجل النادل درجة الاستواء مع الطلب بوضوح: Rare أو Medium Rare أو Medium أو Medium Well أو Well Done.']},
        {heading:'أي قطعة تختار؟',paragraphs:['Ribeye عادةً أقوى بالنكهة بسبب الدهون الداخلية، بينما Tenderloin يركز أكثر على الطراوة. لذلك توصية النادل تعتمد على ما تبحث عنه، لا على الأغلى فقط.']}
      ],
      en:[
        {heading:'How to order',paragraphs:['Every steak order records doneness explicitly: rare, medium rare, medium, medium well or well done.']},
        {heading:'Which cut?',paragraphs:['Ribeye is typically selected for stronger beef flavor and marbling, while tenderloin is chosen for tenderness. The recommendation should match your preference, not simply the highest price.']}
      ]
    }
  },
  {
    slug:'nj-coffee-safita',
    title:{ar:'N&J Coffee في صافيتا: قهوة سريعة بهوية المطعم',en:'N&J Coffee in Safita: quick coffee under the restaurant brand'},
    description:{ar:'كيف يعمل N&J Coffee كقسم خارجي مستقل للخدمة السريعة.',en:'How N&J Coffee operates as an independent quick-service layer of the brand.'},
    keywords:['coffee Safita','قهوة صافيتا','N&J Coffee'],
    body:{
      ar:[
        {heading:'الفكرة',paragraphs:['N&J Coffee جزء من نفس الهوية وليس علامة منفصلة. يمكن أن يعمل صباحًا قبل بدء تشغيل طاقم المطعم الداخلي، لخدمة السيارات والطاولات الثنائية في الوجيبة الخارجية.']},
        {heading:'القائمة',paragraphs:['القائمة متعمدة الصغر: Espresso وAmericano وCappuccino وLatte وIced Latte ومشروب N&J Coffee توقيعي. الهدف سرعة الخدمة وثبات الكوب بدل عشرات الخيارات.']}
      ],
      en:[
        {heading:'The concept',paragraphs:['N&J Coffee belongs to the same brand rather than a separate identity. It can operate in the morning before the indoor restaurant team begins, serving cars and two-seat outdoor tables.']},
        {heading:'The menu',paragraphs:['The menu is deliberately concise: espresso, Americano, cappuccino, latte, iced latte and a signature N&J Coffee. The goal is speed and consistency rather than dozens of variations.']}
      ]
    }
  }
];

export const articleBySlug = (slug:string) => articles.find(a=>a.slug===slug);
