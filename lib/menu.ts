import type { Locale } from './site';

export type MenuCategory = 'sushi' | 'steak' | 'shrimp' | 'starters' | 'sides' | 'desserts' | 'coffee' | 'drinks';
export type MenuItem = {
  id: string;
  category: MenuCategory;
  name: Record<Locale, string>;
  description: Record<Locale, string>;
  price?: number;
  signature?: boolean;
  cooked?: boolean;
  weight?: string;
  allergens?: string[];
};

export const categoryNames: Record<MenuCategory, Record<Locale, string>> = {
  sushi: { ar: 'السوشي', en: 'Sushi' },
  steak: { ar: 'الستيك والمشاوي', en: 'Steak & Grill' },
  shrimp: { ar: 'القريدس', en: 'Signature Shrimp' },
  starters: { ar: 'المقبلات', en: 'Starters' },
  sides: { ar: 'الإضافات', en: 'Sides' },
  desserts: { ar: 'الحلويات', en: 'Desserts' },
  coffee: { ar: 'القهوة', en: 'Coffee' },
  drinks: { ar: 'المشروبات', en: 'Drinks' }
};

export const menu: MenuItem[] = [
  { id:'su-001', category:'sushi', signature:true, name:{ar:'N&J Signature Roll',en:'N&J Signature Roll'}, description:{ar:'قريدس تمبورا، أفوكادو، كريم تشيز، سلمون، صوص N&J الحار ولمسة مقرمشة.',en:'Tempura shrimp, avocado, cream cheese, salmon, N&J spicy sauce and a crisp finish.'}, price:7.5, allergens:['fish','shellfish','dairy','soy','sesame','gluten'] },
  { id:'su-002', category:'sushi', name:{ar:'Philadelphia Salmon',en:'Philadelphia Salmon'}, description:{ar:'سلمون، كريم تشيز، خيار وسمسم — نكهة نظيفة وكلاسيكية.',en:'Salmon, cream cheese, cucumber and sesame — clean and classic.'}, price:6.5, allergens:['fish','dairy','sesame'] },
  { id:'su-003', category:'sushi', cooked:true, name:{ar:'Crispy Shrimp Roll',en:'Crispy Shrimp Roll'}, description:{ar:'قريدس تمبورا، أفوكادو، خيار، سبايسي مايو وقرمشة خفيفة.',en:'Tempura shrimp, avocado, cucumber, spicy mayo and a light crunch.'}, price:5.5, allergens:['shellfish','egg','gluten'] },
  { id:'su-004', category:'sushi', name:{ar:'Spicy Salmon Roll',en:'Spicy Salmon Roll'}, description:{ar:'سلمون، أفوكادو، خيار، صوص حار متوازن وسمسم.',en:'Salmon, avocado, cucumber, balanced heat and sesame.'}, price:6.5, allergens:['fish','soy','sesame'] },
  { id:'su-005', category:'sushi', cooked:true, name:{ar:'Tempura Shrimp Roll',en:'Tempura Shrimp Roll'}, description:{ar:'قريدس تمبورا مع خضار وصوص كريمي خفيف.',en:'Tempura shrimp with vegetables and a light creamy sauce.'}, price:6, allergens:['shellfish','egg','gluten'] },
  { id:'su-006', category:'sushi', name:{ar:'Dragon Roll',en:'Dragon Roll'}, description:{ar:'رول غني بالأفوكادو والسلمون بطبقات دقيقة ونكهة متوازنة.',en:'A layered avocado-and-salmon roll with a balanced finish.'}, price:7, allergens:['fish','soy','sesame'] },
  { id:'su-007', category:'sushi', cooked:true, name:{ar:'California Roll',en:'California Roll'}, description:{ar:'رول مريح وسهل كبداية لمن يريد تجربة السوشي.',en:'An approachable roll for guests starting their sushi journey.'}, price:4.5 },
  { id:'su-008', category:'sushi', cooked:true, name:{ar:'Vegetable Roll',en:'Vegetable Roll'}, description:{ar:'خضار طازجة، أفوكادو وخيار بقوام خفيف.',en:'Fresh vegetables, avocado and cucumber in a light roll.'}, price:3.5, allergens:['sesame'] },
  { id:'su-009', category:'sushi', name:{ar:'Salmon Nigiri',en:'Salmon Nigiri'}, description:{ar:'قطعتان من أرز السوشي والسلمون.',en:'Two pieces of sushi rice topped with salmon.'}, price:4, allergens:['fish'] },
  { id:'su-010', category:'sushi', name:{ar:'Salmon Sashimi',en:'Salmon Sashimi'}, description:{ar:'خمس شرائح سلمون؛ تُقدّم فقط عند توفر مصدر نيء موثق وآمن.',en:'Five slices of salmon; offered only when a documented raw-service supply is available.'}, price:7, allergens:['fish'] },

  { id:'st-001', category:'steak', signature:true, weight:'250g', name:{ar:'N&J Beef Tenderloin',en:'N&J Beef Tenderloin'}, description:{ar:'تندرلوين عجل محلي ممتاز، Side واحد وصوص واحد.',en:'Premium local beef tenderloin with one side and one sauce.'}, price:13.5 },
  { id:'st-002', category:'steak', signature:true, weight:'300g', name:{ar:'N&J Ribeye',en:'N&J Ribeye'}, description:{ar:'Ribeye غني بالنكهة، مشوي على النار ويُترك ليستريح قبل التقديم.',en:'Flavor-led ribeye grilled over fire and rested before service.'}, price:15 },
  { id:'st-003', category:'steak', weight:'250g', name:{ar:'Striploin',en:'Striploin'}, description:{ar:'توازن بين الطراوة والنكهة بوزن متوسط.',en:'A balanced cut combining tenderness and beef flavor.'}, price:12.5 },
  { id:'st-004', category:'steak', weight:'300g', name:{ar:'Lamb Chops',en:'Lamb Chops'}, description:{ar:'ريش خروف محلية مع أعشاب وثوم بدون إخفاء نكهة اللحم.',en:'Local lamb chops with herbs and garlic, keeping the meat flavor forward.'}, price:13 },
  { id:'st-005', category:'steak', weight:'250g', name:{ar:'Pork Tenderloin',en:'Pork Tenderloin'}, description:{ar:'يُحضّر ويُخزّن بأدوات ومحطة منفصلة بوضوح.',en:'Prepared and stored with clearly separated tools and handling.'}, price:10.5 },

  { id:'sh-001', category:'shrimp', signature:true, weight:'220g net', name:{ar:'N&J Fire Shrimp',en:'N&J Fire Shrimp'}, description:{ar:'قريدس كبير، زبدة بالثوم، ليمون، أعشاب وصوص Fire الخاص بـN&J.',en:'Large shrimp, garlic butter, lemon, herbs and the signature N&J Fire sauce.'}, price:10.5, allergens:['shellfish','dairy'] },
  { id:'sh-002', category:'shrimp', weight:'220g net', name:{ar:'Grilled Shrimp',en:'Grilled Shrimp'}, description:{ar:'قريدس مشوي بلمسة ليمون وأعشاب.',en:'Grilled shrimp with lemon and herbs.'}, price:9.5, allergens:['shellfish'] },
  { id:'sh-003', category:'shrimp', weight:'220g net', name:{ar:'Crispy Shrimp',en:'Crispy Shrimp'}, description:{ar:'قريدس مقرمش بطبقة خفيفة، لا عجينة ثقيلة.',en:'Crisp shrimp with a light coating, never heavy batter.'}, price:8.5, allergens:['shellfish','gluten'] },
  { id:'sh-004', category:'shrimp', weight:'220g net', name:{ar:'Lemon & Herb Shrimp',en:'Lemon & Herb Shrimp'}, description:{ar:'نسخة أخف بنكهة الليمون والأعشاب.',en:'A lighter shrimp plate led by lemon and herbs.'}, price:8, allergens:['shellfish'] },

  { id:'ap-001', category:'starters', signature:true, name:{ar:'Dynamite Shrimp',en:'Dynamite Shrimp'}, description:{ar:'قريدس مقرمش وصوص دينامايت متوازن.',en:'Crisp shrimp with balanced dynamite sauce.'}, price:5.5, allergens:['shellfish','egg','gluten'] },
  { id:'ap-002', category:'starters', name:{ar:'Shrimp Tempura',en:'Shrimp Tempura'}, description:{ar:'تمبورا خفيفة ومقرمشة.',en:'Light, crisp shrimp tempura.'}, price:5, allergens:['shellfish','gluten'] },
  { id:'ap-003', category:'starters', name:{ar:'Parmesan Fries',en:'Parmesan Fries'}, description:{ar:'بطاطا مقلية مع بارميزان وتتبيل N&J.',en:'Fries with parmesan and N&J seasoning.'}, price:3.5, allergens:['dairy'] },
  { id:'ap-004', category:'starters', name:{ar:'Edamame',en:'Edamame'}, description:{ar:'تُدرج عند ضمان توفرها بسعر وجودة ثابتين.',en:'Listed when stable quality and supply can be guaranteed.'}, price:3, allergens:['soy'] },
  { id:'ap-005', category:'starters', name:{ar:'Seasonal Premium Salad',en:'Seasonal Premium Salad'}, description:{ar:'سلطة موسمية تتغير حسب جودة المواد المتاحة.',en:'A seasonal salad that follows the strongest available produce.'}, price:4 },

  { id:'sd-001', category:'sides', name:{ar:'French Fries',en:'French Fries'}, description:{ar:'بطاطا مقرمشة.',en:'Crisp fries.'}, price:2 },
  { id:'sd-002', category:'sides', name:{ar:'Mashed Potato',en:'Mashed Potato'}, description:{ar:'بطاطا مهروسة ناعمة.',en:'Smooth mashed potato.'}, price:2.5, allergens:['dairy'] },
  { id:'sd-003', category:'sides', name:{ar:'Grilled Vegetables',en:'Grilled Vegetables'}, description:{ar:'خضار مشوية على النار.',en:'Fire-grilled vegetables.'}, price:3 },
  { id:'sd-004', category:'sides', name:{ar:'Rice',en:'Rice'}, description:{ar:'أرز جانبي بسيط.',en:'Simple side rice.'}, price:2 },

  { id:'ds-001', category:'desserts', name:{ar:'Chocolate Fondant',en:'Chocolate Fondant'}, description:{ar:'قلب شوكولا دافئ وقوام غني.',en:'Warm chocolate center with a rich texture.'}, price:4.5, allergens:['dairy','egg','gluten'] },
  { id:'ds-002', category:'desserts', name:{ar:'Cheesecake',en:'Cheesecake'}, description:{ar:'تشيزكيك متوازن وغير شديد الحلاوة.',en:'Balanced cheesecake with restrained sweetness.'}, price:4, allergens:['dairy','egg','gluten'] },
  { id:'ds-003', category:'desserts', signature:true, name:{ar:'N&J Signature Dessert',en:'N&J Signature Dessert'}, description:{ar:'طبق حلو مخصص للعلامة يُثبت بعد جلسات التذوق النهائية.',en:'A brand-specific dessert finalized during pre-opening tastings.'}, price:5 },

  { id:'cf-001', category:'coffee', name:{ar:'Espresso',en:'Espresso'}, description:{ar:'شوت مركز ومتوازن.',en:'A focused, balanced shot.'}, price:1.5 },
  { id:'cf-002', category:'coffee', name:{ar:'Americano',en:'Americano'}, description:{ar:'إسبريسو وماء ساخن.',en:'Espresso and hot water.'}, price:1.75 },
  { id:'cf-003', category:'coffee', name:{ar:'Cappuccino',en:'Cappuccino'}, description:{ar:'إسبريسو وحليب مبخر بقوام متزن.',en:'Espresso with textured steamed milk.'}, price:2.25, allergens:['dairy'] },
  { id:'cf-004', category:'coffee', name:{ar:'Latte',en:'Latte'}, description:{ar:'حليب أكثر ونكهة قهوة ناعمة.',en:'More milk with a softer coffee profile.'}, price:2.5, allergens:['dairy'] },
  { id:'cf-005', category:'coffee', name:{ar:'Iced Latte',en:'Iced Latte'}, description:{ar:'لاتيه بارد سريع للوجيبة الخارجية.',en:'A cold latte built for quick outside service.'}, price:2.75, allergens:['dairy'] },
  { id:'cf-006', category:'coffee', signature:true, name:{ar:'N&J Coffee',en:'N&J Coffee'}, description:{ar:'مشروب توقيع يتحدد بعد اختبار الوصفة النهائية.',en:'A signature coffee finalized during recipe testing.'}, price:3 },

  { id:'bv-001', category:'drinks', name:{ar:'Still Water',en:'Still Water'}, description:{ar:'مياه.',en:'Still water.'} },
  { id:'bv-002', category:'drinks', name:{ar:'Sparkling Water',en:'Sparkling Water'}, description:{ar:'مياه غازية.',en:'Sparkling water.'} },
  { id:'bv-003', category:'drinks', name:{ar:'Soft Drinks',en:'Soft Drinks'}, description:{ar:'مشروبات غازية مختارة.',en:'Selected soft drinks.'} },
  { id:'bv-004', category:'drinks', name:{ar:'Fresh Juices',en:'Fresh Juices'}, description:{ar:'عصائر مختارة حسب الموسم.',en:'Selected juices according to season.'} }
];
