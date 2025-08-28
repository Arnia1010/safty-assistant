import { Rule, Voltage, NetworkType, AnswerState, BuildingType, Question } from '../types';

export const RULES: Rule[] = [
  // Medium Voltage Rules
  {
    id: 'mv1',
    voltage: Voltage.MV,
    networkType: NetworkType.WIRE,
    buildingType: BuildingType.AGRICULTURAL,
    description: 'انشعابات کشاورزی با شبکه سیمی فشار متوسط',
    fullText: '۱- متقاضیان واگذاری انشعابات کشاورزی واقع در حریم شبکه فشار متوسط سیمی که از وسط ملک، بر فراز فنس و گوشه زمین متقاضی عبور کرده است به شرطی که چاه آب در حریم شبکه فشار متوسط نباشد، ملک دارای درختان با ارتفاع بلند نباشد و همچنین مستحدثه ای در زیر خط و حریم شبکه فشار متوسط وجود نداشته باشد و نیز حریم ارتفاعی 6 متر رعایت شده باشد، واگذاری انشعاب بلامانع است.',
    questions: [
      { id: 'mv1_q1', text: 'آیا چاه آب خارج از حریم شبکه فشار متوسط قرار دارد؟', passingAnswer: AnswerState.YES },
      { id: 'mv1_q2', text: 'آیا ملک فاقد درختان با ارتفاع بلند است؟', passingAnswer: AnswerState.YES },
      { id: 'mv1_q3', text: 'آیا هیچ مستحدثه‌ای در زیر خط و حریم شبکه وجود ندارد؟', passingAnswer: AnswerState.YES },
      { id: 'mv1_q4', text: 'آیا حریم ارتفاعی (حداقل ۶ متر) رعایت شده است؟', passingAnswer: AnswerState.YES },
    ],
  },
  {
    id: 'mv2',
    voltage: Voltage.MV,
    networkType: NetworkType.SELF_SUPPORTING,
    // No buildingType, applies to all as per new text "برای هر نوع بنا"
    description: 'حریم کابل خودنگهدار فشار متوسط (برای انواع بنا)',
    fullText: '۲- حریم کابل خودنگهدار فشار متوسط برای هر نوع بنا که امکان دسترسی به کابل وجود نداشته باشد (جلوی بالکن و پنجره نباشد) ۹۰ سانتیمتر در نظر گرفته شود. (به غیر از نقاط انتهایی که جامپر و سرکابلها وجود دارند در اینصورت باید فاصله‌ی 2.10 متری رعایت گردد).',
    questions: [
      {
        id: 'mv2_q_main',
        text: 'آیا کابل از جلوی بالکن و پنجره عبور نمی‌کند (غیر قابل دسترس است)؟',
        passingAnswer: AnswerState.YES,
      },
      {
        id: 'mv2_q_type',
        text: 'آیا نقطه مورد بررسی، یک نقطه انتهایی (با جامپر و سرکابل) است؟',
        passingAnswer: AnswerState.YES, // Passing answer here is arbitrary as it only directs logic
        subQuestions: {
          [AnswerState.YES]: [
            { id: 'mv2_q_endpoint', text: 'آیا فاصله حداقل ۲.۱۰ متر رعایت شده است؟', passingAnswer: AnswerState.YES },
          ],
          [AnswerState.NO]: [
            { id: 'mv2_q_normal', text: 'آیا فاصله حداقل ۹۰ سانتی‌متر رعایت شده است؟', passingAnswer: AnswerState.YES },
          ],
        }
      }
    ],
  },
  {
    id: 'mv3',
    voltage: Voltage.MV,
    networkType: NetworkType.SELF_SUPPORTING,
    description: 'حریم کابل خودنگهدار فشار متوسط (تجاری/مسکونی)',
    fullText: '۳- شرط1:اگر کابل خودنگهدار فشار متوسط که با ساختمان تجاری مسکونی متقاضی فاصله ۹۰ سانتیمتری داشته باشد، شرط2: ولی نسبت به ابتدای ملک (دیوار حیاط و یا پیش‌آمدگی سایبان مغازه‌ها) فاصله قانونی رعایت نشده باشد، شرط3: و در صورتی که حریم ارتفاعی آن رعایت شده باشد، شرط4:و در آن نقطه، سرکابل و جامپری وجود نداشته باشد، واگذاری انشعاب با اخذ تعهد محضری بلامانع است.',
    questions: [
      { id: 'mv3_q1', text: 'آیا فاصله کابل تا ساختمان تجاری/مسکونی حداقل ۹۰ سانتی‌متر است؟', passingAnswer: AnswerState.YES },
      { id: 'mv3_q2', text: 'آیا فاصله قانونی تا ابتدای ملک (دیوار حیاط/سایبان) رعایت نشده است؟', passingAnswer: AnswerState.YES },
      { id: 'mv3_q3', text: 'آیا حریم ارتفاعی (حداقل ۶ متر) رعایت شده است؟', passingAnswer: AnswerState.YES },
      { id: 'mv3_q4', text: 'آیا در نقطه مورد نظر، سرکابل یا جامپر وجود ندارد؟', passingAnswer: AnswerState.YES },
    ],
  },
  {
    id: 'mv5',
    voltage: Voltage.MV,
    networkType: NetworkType.WIRE,
    buildingType: BuildingType.VILLA,
    description: 'حریم شبکه فشار متوسط سیمی (ساختمان ویلایی)',
    fullText: '۵- اگرشبکه‌های فشار متوسط سیمی که دارای فاصله قانونی نسبت به ابتدا ساختمان متقاضی (ساختمان‌های ویلایی دارای حیاط) باشد ولی نسبت به ابتدای ملک و دیوار حیاط، موضوع حریم رعایت شده نباشد، مشروط به اینکه بر روی دیوار حیاط، دزدگیر نرده‌ای با ارتفاع زیاد نصب نشده باشد و به عنوان کانون خطر تلقی نگردد و فاصله حداقلی ۱ متری نسبت به دیوار ابتدای ملک رعایت شده باشد و در حریم ارتفاعی شبکه نباشد. واگذاری انشعاب بلامانع است.',
    questions: [
      { id: 'mv5_q1', text: 'آیا فاصله قانونی شبکه تا ساختمان اصلی ویلا رعایت شده است؟', passingAnswer: AnswerState.YES },
      { id: 'mv5_q2', text: 'آیا حریم قانونی افقی شبکه نسبت به دیوار حیاط رعایت نشده است؟', passingAnswer: AnswerState.YES },
      { id: 'mv5_q3', text: 'با وجود عدم رعایت حریم کامل، آیا حداقل فاصله ۱ متری تا دیوار حیاط رعایت شده است؟', passingAnswer: AnswerState.YES },
      { id: 'mv5_q4', text: 'آیا روی دیوار حیاط، دزدگیر نرده‌ای با ارتفاع زیاد که کانون خطر باشد، نصب نشده است؟', passingAnswer: AnswerState.YES },
      { id: 'mv5_q5', text: 'آیا ملک در حریم ارتفاعی شبکه (کمتر از ۶ متر) قرار ندارد؟', passingAnswer: AnswerState.YES },
    ],
  },
  {
    id: 'mv6',
    voltage: Voltage.MV,
    // No networkType, applies to both wire and self-supporting for MV
    buildingType: BuildingType.GUARD_ROOM,
    description: 'اتاقک سرایداری که زمین آن در حریم است',
    fullText: '۶- در خصوص متقاضیان انشعاب اتاقک سرایداری (استعلام ساخت و ساز) که زمین آن ها در حریم قرار دارد ولی اتاقک در حریم شبکه قرار ندارد با شرط(جداسازی محوطه اتاقک از حریم شبکه‌ی فشار متوسط موجود) تامین برق و یا پاسخ به استعلام بنا با اخذ تعهدنامه محضری از متقاضی، بلامانع می‌باشد.',
    questions: [
        { id: 'mv6_q1', text: 'آیا زمین ملک در حریم شبکه فشار متوسط قرار دارد؟', passingAnswer: AnswerState.YES },
        { id: 'mv6_q2', text: 'آیا با وجود قرار داشتن زمین در حریم، خود اتاقک سرایداری خارج از حریم شبکه ساخته شده است؟', passingAnswer: AnswerState.YES },
        { id: 'mv6_q3', text: 'آیا محوطه اتاقک به طور کامل و ایمن از حریم شبکه جداسازی شده است؟', passingAnswer: AnswerState.YES },
    ],
  },
  {
    id: 'mv7',
    voltage: Voltage.MV,
    networkType: NetworkType.WIRE,
    buildingType: BuildingType.COMMERCIAL,
    description: 'شبکه فشار متوسط سیمی بر فراز سایه‌بان املاک تجاری',
    fullText: '۷- حریم شبکه فشار متوسط سیمی که از فراز سایه‌بان و یا پیش آمدگی جلوی املاک تجاری متقاضیان انشعاب برق عبور کرده به شرطی که فاصله ارتفاعی 6 متر آن رعایت شده باشد و فاصله افقی حداقلی ۱ متری نسبت به دیوار ملک وجود داشته باشد واگذاری انشعاب بلامانع است.',
    questions: [
      { id: 'mv7_q1', text: 'آیا شبکه از بالای سایه‌بان یا پیش‌آمدگی ملک تجاری عبور می‌کند؟', passingAnswer: AnswerState.YES },
      { id: 'mv7_q2', text: 'آیا فاصله ارتفاعی (حداقل ۶ متر) رعایت شده است؟', passingAnswer: AnswerState.YES },
      { id: 'mv7_q3', text: 'آیا حداقل فاصله ۱ متری افقی نسبت به دیوار ملک وجود دارد؟', passingAnswer: AnswerState.YES },
    ],
  },

  // Low Voltage Rules
  {
    id: 'lv1',
    voltage: Voltage.LV,
    networkType: NetworkType.WIRE,
    buildingType: BuildingType.NO_YARD,
    description: 'شبکه فشار ضعیف سیمی (ساختمان‌های بدون حیاط)',
    fullText: '۱- اگر شبکه‌های فشار ضعیف سیمی برای ساختمان‌هایی که بدون حیاط بوده به شرطی دسترسی به شبکه وجود نداشته باشد (جلوی بالکن و پنجره نباشد)، و بر اساس آخرین مصوبه حریم فشار ضعیف شرکت توانیر (فاصله‌ افقی به جای 1.3 متر، ۷۰ سانتیمتر) در نظر گرفته شده و واگذاری انشعاب بلامانع است.',
    questions: [
      { id: 'lv1_q1', text: 'آیا ساختمان بدون حیاط است؟', passingAnswer: AnswerState.YES },
      { id: 'lv1_q2', text: 'آیا شبکه در دسترس نیست (جلوی بالکن و پنجره قرار ندارد)؟', passingAnswer: AnswerState.YES },
      { id: 'lv1_q3', text: 'آیا فاصله افقی حداقل ۷۰ سانتی‌متر رعایت شده است؟', passingAnswer: AnswerState.YES },
    ],
  },
  {
    id: 'lv2',
    voltage: Voltage.LV,
    networkType: NetworkType.SELF_SUPPORTING,
    buildingType: BuildingType.VILLA,
    description: 'کابل خودنگهدار فشار ضعیف (فاصله تا دیوار حیاط)',
    fullText: '۲- اگرحریم  کابل خودنگهدار فشار ضعیف که فاصله‌ی قانونی ان با ساختمان مسکونی (ویلایی) متقاضی رعایت شده ولی نسبت به دیوار حیاط ابتدای ملک فاصله‌ی قانونی رعایت نشده باشد (کمتر از ۵۰ سانتیمتر باشد) به شرطی که حریم ارتفاعی 3 متر رعایت شده باشد واگذاری انشعاب بلامانع است.',
    questions: [
      { id: 'lv2_q1', text: 'آیا فاصله قانونی کابل تا ساختمان اصلی رعایت شده است؟', passingAnswer: AnswerState.YES },
      { id: 'lv2_q2', text: 'آیا فاصله تا دیوار حیاط ابتدای ملک کمتر از ۵۰ سانتی‌متر است؟', passingAnswer: AnswerState.YES },
      { id: 'lv2_q3', text: 'آیا حریم ارتفاعی (حداقل ۳ متر) رعایت شده است؟', passingAnswer: AnswerState.YES },
    ],
  },
  {
    id: 'lv3',
    voltage: Voltage.LV,
    networkType: NetworkType.SELF_SUPPORTING,
    buildingType: BuildingType.COMMERCIAL,
    description: 'کابل خودنگهدار فشار ضعیف (فاصله تا سایه‌بان مغازه)',
    fullText: '۳- اگر کابل خودنگهدار فشار ضعیف که فاصله‌ی قانونی نسبت به ابتدای ملک رعایت شده ولی نسبت به سایه‌بان قسمت جلویی مغازه‌ها رعایت نشده باشد (کمتر از ۵۰ سانتیمتر باشد) و به شرطی که حریم ارتفاعی 3 متر آن رعایت شده باشد واگذاری انشعاب بلامانع است.',
    questions: [
      { id: 'lv3_q1', text: 'آیا فاصله قانونی کابل تا ابتدای ملک رعایت شده است؟', passingAnswer: AnswerState.YES },
      { id: 'lv3_q2', text: 'آیا فاصله تا سایه‌بان مغازه کمتر از ۵۰ سانتی‌متر است؟', passingAnswer: AnswerState.YES },
      { id: 'lv3_q3', text: 'آیا حریم ارتفاعی (حداقل ۳ متر) رعایت شده است؟', passingAnswer: AnswerState.YES },
    ],
  },
  {
    id: 'lv4',
    voltage: Voltage.LV,
    networkType: NetworkType.WIRE,
    buildingType: BuildingType.VILLA,
    description: 'شبکه فشار ضعیف سیمی (ساختمان‌های ویلایی)',
    fullText: '۴- اگر حریم شبکه‌ی فشار ضعیف سیمی که فاصله‌ی قانونی آن نسبت به ساختمان مسکونی (ساختمان‌های ویلایی که حیاط داشته باشند) رعایت شده ولی نسبت به ابتدای ملک و یا دیوار حیاط، رعایت نشده باشد به شرطی که شبکه سیمی داخل ملک و یا بالای دیوار و حصار ابتدای ملک نباشد و حریم ارتفاعی 3 مترآن نیز رعایت گردد، واگذاری انشعاب بلامانع است.',
    questions: [
      { id: 'lv4_q1', text: 'آیا فاصله قانونی شبکه تا ساختمان اصلی رعایت شده است؟', passingAnswer: AnswerState.YES },
      { id: 'lv4_q2', text: 'آیا فاصله قانونی شبکه تا دیوار حیاط رعایت نشده است؟', passingAnswer: AnswerState.YES },
      { id: 'lv4_q3', text: 'آیا شبکه داخل ملک یا بالای دیوار/حصار قرار ندارد؟', passingAnswer: AnswerState.YES },
      { id: 'lv4_q4', text: 'آیا حریم ارتفاعی (حداقل ۳ متر) رعایت شده است؟', passingAnswer: AnswerState.YES },
    ],
  },
];