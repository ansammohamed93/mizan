// مجالات العمل. كل مجال له صفحة، ومسار متوقع، ومستندات مطلوبة.
export const AREAS = [
  {
    id: "corporate",
    slug: "corporate",
    photo: "img/meeting.jpg",
    ar: {
      name: "شركات واستثمار",
      blurb: "تأسيس، عقود شركاء، ونزاعات مساهمين.",
      tags: ["تأسيس وهيكلة", "عقود تجارية", "نزاعات مساهمين"],
      route: "تسوية أولاً، والدعوى مجهزة",
      time: "2 – 8 أسابيع",
      text: [
        "بنقرا الشركة قبل أي ورقة: السجل، عقد الشركاء، وطريقة اتخاذ القرار. أغلب نزاعات المساهمين بتبدأ من بند غامض في العقد، مش من سوء نية.",
        "بنكتب رأي قانوني مختصر بالمسار والتكلفة، وبنعدّل الصياغة اللي بتفتح باب النزاع، ولو النزاع قايم بنجهّز الدعوى وإحنا بنتفاوض.",
      ],
      docs: ["عقد الشركة أو مسودة الاتفاق", "المراسلات مع الطرف الآخر", "السجل التجاري أو البطاقة الضريبية"],
    },
    en: {
      name: "Corporate",
      blurb: "Formation, shareholder agreements, shareholder disputes.",
      tags: ["Formation", "Commercial contracts", "Shareholder disputes"],
      route: "Settlement first, claim prepared",
      time: "2 – 8 weeks",
      text: [
        "We read the company before the paperwork: the register, the shareholders' agreement, and how decisions actually get made. Most shareholder disputes start in an ambiguous clause, not in bad faith.",
        "You get a short written opinion with the route and the cost, the clause gets rewritten, and if the dispute is live we prepare the claim while negotiating.",
      ],
      docs: ["Company contract or draft agreement", "Correspondence with the other side", "Commercial register or tax card"],
    },
  },
  {
    id: "realestate",
    slug: "realestate",
    photo: "img/desk.jpg",
    ar: {
      name: "عقارات وتسجيل",
      blurb: "بيع وإيجار، شهر عقاري، ونزاعات ملكية.",
      tags: ["عقود بيع وإيجار", "شهر عقاري", "نزاعات ملكية"],
      route: "مسار قضائي أو تسجيل مباشر",
      time: "3 – 9 أشهر",
      text: [
        "العقار بيتحدد بالورق: سلسلة الملكية، الرسم المساحي، وإيصالات السداد. بنراجع السلسلة قبل التوقيع، لأن بعد التوقيع التصحيح بيبقى أغلى.",
        "بنمشي إجراءات الشهر العقاري، وبنكتب عقد بيع أو إيجار بيحمي الطرفين، ولو الملكية متنازع عليها بنحدد موقفك قبل ما تدفع.",
      ],
      docs: ["عقد البيع أو الإيجار", "إيصالات السداد", "صورة مساحية أو كروكي"],
    },
    en: {
      name: "Real estate",
      blurb: "Sale and lease contracts, registration, title disputes.",
      tags: ["Sale and lease", "Registration", "Title disputes"],
      route: "Court route or direct registration",
      time: "3 – 9 months",
      text: [
        "Property is settled by paper: the chain of title, the survey, the payment receipts. We check the chain before you sign, because fixing it afterwards costs more.",
        "We run the registration, draft a sale or lease that protects both sides, and if title is disputed we tell you where you stand before you pay.",
      ],
      docs: ["Sale or lease contract", "Payment receipts", "Survey or sketch"],
    },
  },
  {
    id: "family",
    slug: "family",
    photo: "img/consult.jpg",
    ar: {
      name: "أحوال شخصية",
      blurb: "طلاق، نفقة، حضانة، وقسمة تركة.",
      tags: ["طلاق ونفقة", "حضانة ورؤية", "تركات وقسمة"],
      route: "تسوية، ومحكمة لو لزم",
      time: "2 – 6 أشهر",
      text: [
        "ملفات حساسة، وبتتعامل بهدوء: بنسمع الأول، وبنقولك الحقوق والالتزامات قبل أي إجراء، وبنشرح أثر كل خطوة على الأولاد والوقت.",
        "بنمشي التسوية لو فيها أرضية، وبنمشي المحكمة لو مفيش، وبنحضّر الأوراق اللي بتحسم النفقة أو الحضانة من أول جلسة.",
      ],
      docs: ["قسيمة الزواج أو الطلاق", "إثبات دخل الطرفين", "أي اتفاق سابق مكتوب"],
    },
    en: {
      name: "Family",
      blurb: "Divorce, maintenance, custody, inheritance.",
      tags: ["Divorce", "Custody", "Inheritance"],
      route: "Settlement, court if needed",
      time: "2 – 6 months",
      text: [
        "Sensitive files, handled quietly: we listen first, set out the rights and the obligations before any step, and explain what each step does to the children and the timeline.",
        "We settle where there is room, litigate where there is not, and prepare the documents that decide maintenance or custody from the first hearing.",
      ],
      docs: ["Marriage or divorce certificate", "Proof of both incomes", "Any earlier written agreement"],
    },
  },
  {
    id: "criminal",
    slug: "criminal",
    photo: "img/court2.jpg",
    ar: {
      name: "دفاع جنائي",
      blurb: "محاضر، تحقيقات، جنح وجنايات.",
      tags: ["محاضر وتحقيقات", "جنح", "جنايات واستئناف"],
      route: "مسار قضائي",
      time: "من أيام لأسابيع",
      text: [
        "أول 24 ساعة هي اللي بتحدد الملف: بنقرا المحضر، وبنشوف الإجراءات اتاخدت إزاي، وبنحدد الدفاع قبل أي كلام في التحقيق.",
        "محامي موجود في التحقيق، ومراجعة لكل إجراء، ودفاع من أول درجة لآخر استئناف.",
      ],
      docs: ["رقم المحضر والقسم", "أي إخطار أو استدعاء", "أسماء الشهود لو موجودين"],
    },
    en: {
      name: "Criminal defence",
      blurb: "Police reports, investigations, misdemeanours, felonies.",
      tags: ["Reports", "Investigations", "Appeals"],
      route: "Court route",
      time: "Days to weeks",
      text: [
        "The first 24 hours decide the file: we read the report, check how the procedure was carried out, and settle the defence before anything is said in the investigation.",
        "A lawyer present at the investigation, every step reviewed, and defence from first instance to the last appeal.",
      ],
      docs: ["Report number and station", "Any notice or summons", "Witness names if any"],
    },
  },
  {
    id: "employment",
    slug: "employment",
    photo: "img/signing2.jpg",
    ar: {
      name: "قضايا عمالية",
      blurb: "فصل تعسفي، مستحقات، وعقود عمل.",
      tags: ["فصل تعسفي", "مستحقات ومكافآت", "لوائح عمل"],
      route: "تسوية أو مسار قضائي",
      time: "1 – 4 أشهر",
      text: [
        "بنحسب المستحقات بالأرقام قبل أي مطالبة: مدة الخدمة، الراتب الفعلي، والبدلات. المطالبة المكتوبة بترتيب بتقفل ملفات كتير قبل المحكمة.",
        "بنشتغل للفرد وللشركة: عقود عمل، لوائح، ومكافآت نهاية الخدمة.",
      ],
      docs: ["عقد العمل", "كشف الراتب أو التحويلات", "خطاب إنهاء الخدمة لو موجود"],
    },
    en: {
      name: "Employment",
      blurb: "Dismissal, unpaid dues, employment contracts.",
      tags: ["Dismissal", "Dues", "Work rules"],
      route: "Settlement or court",
      time: "1 – 4 months",
      text: [
        "We calculate the dues in numbers before any claim: length of service, actual pay, allowances. An ordered written claim closes many files before court.",
        "We work for individuals and companies: contracts, internal rules, end-of-service pay.",
      ],
      docs: ["Employment contract", "Payslips or transfers", "Termination letter if any"],
    },
  },
  {
    id: "arbitration",
    slug: "arbitration",
    photo: "img/gavel.jpg",
    ar: {
      name: "تحكيم وتسوية",
      blurb: "بدائل المحاكم، وصلح، وتنفيذ أحكام.",
      tags: ["شروط تحكيم", "صلح وتسوية", "تنفيذ أحكام"],
      route: "تسوية تحت مظلة تحكيم",
      time: "4 – 10 أشهر",
      text: [
        "التحكيم أسرع من المحكمة لو البند مكتوب صح. بنراجع شرط التحكيم، وبنحدد الجهة والمكان واللغة قبل ما النزاع يبدأ.",
        "بنمشي التسوية، وبننفذ أحكام محلية أو أجنبية، وبنكتب اتفاق الصلح اللي يقفل الملف نهائي.",
      ],
      docs: ["بند التحكيم في العقد", "مذكرة المطالبة", "قرارات أو مراسلات سابقة"],
    },
    en: {
      name: "Arbitration",
      blurb: "Alternatives to court, settlement, enforcement.",
      tags: ["Arbitration clauses", "Settlement", "Enforcement"],
      route: "Settlement under arbitration",
      time: "4 – 10 months",
      text: [
        "Arbitration is faster than court when the clause is written well. We review the clause and fix the seat, the language and the institution before the dispute starts.",
        "We settle, enforce domestic or foreign awards, and draft the settlement agreement that closes the file.",
      ],
      docs: ["The arbitration clause", "Statement of claim", "Earlier decisions or letters"],
    },
  },
];

export const areaBySlug = (slug) => AREAS.find((a) => a.slug === slug);
