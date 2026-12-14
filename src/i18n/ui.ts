export const languages = { en: "English", fa: "فارسی" } as const;
export const defaultLang = "en" as const;

export const ui = {
  en: {
    brandName: "Hossein Hassannejad",
    navCapabilities: "How I Help",
    navBlog: "Blog",
    navResume: "Resume",
    navContact: "Contact",
    headerCta: "Book Call",
    railName: "Hossein Hassannejad",
    railRole: "Flutter & Backend Engineer",
    availabilityBadge: "Open for Founder Projects",
    railBio:
      "5+ years shipping production mobile, web, and POS-integrated apps. Based in Urmia — partnering remotely with founders worldwide.",
    primaryCta: "Book a Discovery Call",
    emailCta: "husen.hn@proton.me",
    heroEyebrow: "For Entrepreneurs, Business Owners & Idea Owners",
    heroHeadline: "From napkin sketch to App Store & POS terminal.",
    heroSub:
      "You bring the vision and business model; I architect and ship the software. I build fast, maintainable mobile apps, web platforms, and hardware-integrated systems so you can launch, validate, and scale without agency overhead.",
    metric1Val: "5+ Years",
    metric1Label: "Shipping production Flutter & backend apps",
    metric2Val: "pub.dev",
    metric2Label: "Published open-source Flutter package author",
    metric3Val: "POS & Web",
    metric3Label: "End-to-end client, kiosk & Django APIs",
    metric4Val: 'AI Agents',
    metric4Label: 'LangGraph agents, RAG pipelines & prompt engineering',
    capTitle: "How I Turn Ideas into Reliable Products",
    capSubtitle:
      "Built on Clean Architecture, BLoC state management, AI agent orchestration, and battle-tested backend APIs.",
    cap1Title: "Mobile & Web MVPs",
    cap1Desc:
      "Launch on iOS, Android, and Web from one clean Flutter codebase — cutting time-to-market without sacrificing native speed.",
    cap2Title: "POS, Kiosks & Backends",
    cap2Desc:
      "Connect payment terminals and interactive kiosks to secure Python & Django servers with offline-first Hive/SQLite resilience.",
    cap3Title: "Real-Time & Live Features",
    cap3Desc:
      "Video calling with Jitsi, live chat via WebSockets, and instant push notifications engineered for smooth user retention.",
    cap4Title: "Legacy Modernization",
    cap4Desc:
      "Rescue slow or fragile apps with multi-layer caching, standardized Dio/Freezed APIs, and scalable Clean Architecture.",
    cap5Title: "AI Agents & LangGraph",
    cap5Desc:
      "Design and ship autonomous AI agents with LangGraph — multi-step reasoning, tool calling, skill and role definitions, and reliable context management across long conversations.",
    cap6Title: "RAG & Prompt Engineering",
    cap6Desc:
      "Retrieval-augmented generation pipelines that ground answers in your own data, backed by carefully engineered prompts and well-scoped context windows.",
    workTitle: "Selected Shipped Work",
    workSubtitle:
      "Real systems running in retail stores, trading communities, and open-source packages.",
    blogTitle: "Founder Notes & Blog",
    blogSubtitle:
      "Practical writing on product architecture, Flutter, and shipping software.",
    readMore: "Read article",
    ctaTitle: "Have an idea or product bottleneck?",
    ctaSubtitle:
      "Let’s spend 20 minutes mapping your scope, timeline, and the cleanest path to launch.",
    ctaButton: "Book a Discovery Call",
    ctaEmail: "Email Directly",
    footerCopy: "© 2026 Hossein Hassannejad · Urmia, Iran · Remote Worldwide",
    // How I Help page
    hiEyebrow: "Services & Engagement Models",
    hiTitle: "Engineering built for founder speed and long-term reliability.",
    hiSub:
      "Whether you are validating a first MVP, connecting retail POS hardware to the cloud, or rescuing an existing Flutter codebase, I work as a direct technical partner.",

    pkg1Tag: "4–8 Weeks",
    pkg1Title: "MVP Launch (Mobile & Web)",
    pkg1Desc:
      "Ship to iOS, Android, and Web from one Clean Architecture Flutter codebase — ready for real users and investor demos.",
    pkg1L1: "BLoC / Riverpod state management",
    pkg1L2: "Bilingual EN / فارسی (RTL) ready",
    pkg1L3: "Play Store & Web deployment",
    pkg1Cta: "Scope Your MVP",

    pkg2Tag: "Hardware + Cloud",
    pkg2Title: "POS, Kiosks & Django APIs",
    pkg2Desc:
      "End-to-end software for retail terminals, self-service kiosks, and secure Python/Django backends with offline-first sync.",
    pkg2L1: "Offline Hive & SQLite transaction queues",
    pkg2L2: "Hardware-software payment flows",
    pkg2L3: "Idempotent Django REST endpoints",
    pkg2Cta: "Discuss Hardware Build",

    pkg3Tag: "Audit & Rescue",
    pkg3Title: "Performance & Architecture Rescue",
    pkg3Desc:
      "Fix sluggish UI, crashes, and messy legacy code so your team can ship new features with confidence.",
    pkg3L1: "Multi-layer caching & media optimization",
    pkg3L2: "Dio + Freezed typed API contracts",
    pkg3L3: "Real-time WebSockets & Jitsi video",
    pkg3Cta: "Request Code Audit",

    pkg4Tag: "AI & Automation",
    pkg4Title: "AI Agents & RAG",
    pkg4Desc:
      "Autonomous LangGraph agents, RAG pipelines, and prompt engineering to automate workflows and ground answers in your own data.",
    pkg4L1: "LangGraph autonomous agents",
    pkg4L2: "RAG + vector database retrieval",
    pkg4L3: "Prompt engineering & evaluation",
    pkg4Cta: "Start AI Project",

    processTitle: "How We Work Together",
    stepLabel1: "Step 1",
    stepLabel2: "Step 2",
    stepLabel3: "Step 3",
    step1Title: "20-Min Discovery Call",
    step1Desc:
      "We align on your business goals, target users, and the fastest realistic scope to launch.",
    step2Title: "Weekly Shipped Milestones",
    step2Desc:
      "You get testable builds every week via GitHub & TestFlight/APK — never months of silence.",
    step3Title: "Launch & Clean Handoff",
    step3Desc:
      "Production deployment, documented Clean Architecture, and optional ongoing retainer support.",
    blogEyebrow: "Specialized Articles",
    blogFeatured: "Featured",
    backToBlog: "Back to all articles",
    copyLink: "Copy article link",
    tocLabel: "In This Article",
    railCtaTitle: "Building a POS, Kiosk, or Mobile Product?",
    railCtaDesc:
      "Let’s review your architecture and make sure your app stays fast even when networks fail.",
    railCtaBtn: "Book a Discovery Call",
    continueReading: "Continue Reading",
    // Resume page
    resumeBack: "Back to portfolio",
    resumeCopySummary: "Copy plain-text summary",
    resumeCopied: "Summary copied!",
    resumeAvailability: "Open to Remote / On-Site",
    resumeLocation: "Urmia, Iran · 5+ Years Experience",
    resumeSubtitle: "Flutter Developer (Mid-level) & Backend Engineer",
    resumeFilterPrompt: "Filter experience by focus:",
    resumeFilterAll: "All Roles (5)",
    resumeFilterFlutter: "Flutter & Web",
    resumeFilterBackend: "POS & Django",
    resumeFilterRealtime: "Real-Time & Offline",
    resumeContact: "Direct Contact",
    resumeSkills: "Technical Stack",
    resumeLanguages: "Languages",
    resumeEducation: "Education",
    resumeEduDegree: "B.S. in Software Engineering",
    resumeEduSchool: "Azad University, Iran · 2016 – 2021",
    resumeSummary: "Executive Summary",
    resumeSummaryBody:
      "Software Engineer with 5+ years of experience building production-ready mobile, web, and hardware-integrated applications. Specialized in Flutter development with strong knowledge of Clean Architecture, BLoC, REST APIs, and performance optimization. Experienced in Python & Django backend development, POS terminals, interactive kiosks, real-time communication, and offline-first application design.",
    resumeExperience: "Experience",
    resumeProjects: "Key Projects",
    // Contact page
    contactEyebrow: "Direct Inquiry",
    contactTitle: "Tell me about what you’re building.",
    contactSub:
      "Share your product idea, timeline, or technical challenge. I reply within 24 hours — or you can book a 20-minute call directly.",
    contactFName: "Your Name",
    contactFEmail: "Email Address",
    contactFType: "Project Focus",
    contactFLang: "Preferred Language",
    contactFMsg: "Project Brief",
    contactFSubmit: "Send Project Inquiry",
    contactFSuccess:
      "Inquiry received! I’ll reply within 24 hours. You can also reach me at husen.hn@proton.me.",
    contactPlaceholderName: "Ali Rezaei",
    contactPlaceholderEmail: "founder@company.com",
    contactPlaceholderMsg:
      "Briefly describe your product, target users, and ideal launch window...",
    contactOpt1: "Mobile & Web MVP (Flutter)",
    contactOpt2: "POS / Kiosk + Django Backend",
    contactOpt3: "Existing App Rescue / Optimization",
    contactOpt4: "Full-time / Long-term Role",
    contactLangEn: "English",
    contactLangFa: "Persian (فارسی)",
    contactDirectTitle: "Direct Channels",
    contactLocation: "Urmia, Iran · Remote Worldwide (UTC+3:30)",
    contactCallTitle: "Prefer a live conversation?",
    contactCallDesc:
      "Pick a 20-minute discovery slot to talk through your idea.",
    contactCallBtn: "Book a Discovery Call",
    contactFail:
      "Submission failed — please email husen.hn@proton.me directly.",
    // Book call page
    bookDur: "20-Min Free Consultation",
    bookTitle: "Discovery Call with Hossein",
    bookDesc:
      "A focused, no-pressure conversation for entrepreneurs, business owners, and idea owners.",
    bookAgendaTitle: "What we’ll cover",
    bookA1: "Your core product goal & target users",
    bookA2: "Recommended tech stack (Flutter, POS, Django)",
    bookA3: "Realistic timeline & next steps",
    bookA4: "AI agents & automation opportunities",
    bookPickDay: "1. Select a Day",
    bookPickTime: "2. Select a Time Slot",
    bookTimezone: "UTC+3:30 (Tehran)",
    bookName: "Your Name",
    bookEmail: "Email for Calendar Invite",
    bookConfirm: "Confirm 20-Min Discovery Call",
    bookSuccess:
      "Slot reserved! A calendar invite will arrive from husen.hn@proton.me.",
    bookNamePlaceholder: "Sara Karimi",
    bookEmailPlaceholder: "sara@startup.io",
    bookSelectError: "Please select both a day and a time slot.",
    bookFail: "Booking failed — please email husen.hn@proton.me directly.",
    footerLicenseLabel: "License:",
    footerLicenseContentName: "CC BY-NC-SA 4.0",
  },
  fa: {
    brandName: "حسین حسن‌نژاد",
    navCapabilities: "خدمات من",
    navBlog: "وبلاگ",
    navResume: "رزومه",
    navContact: "تماس",
    headerCta: "رزرو جلسه",
    railName: "حسین حسن‌نژاد",
    railRole: "توسعه‌دهنده فلاتر و بک‌اند",
    availabilityBadge: "آماده همکاری در پروژه‌های جدید",
    railBio:
      "بیش از ۵ سال تجربه ساخت اپلیکیشن‌های موبایل، وب و سیستم‌های یکپارچه با سخت‌افزار فروش (POS). همکاری ریموت با کارآفرینان و صاحبان کسب‌وکار.",
    primaryCta: "رزرو جلسه مشاوره رایگان",
    emailCta: "husen.hn@proton.me",
    heroEyebrow: "ویژه کارآفرینان، صاحبان کسب‌وکار و ایده‌پردازان",
    heroHeadline: "از ایده خام تا محصول واقعی در موبایل، وب و پایانه‌های فروش.",
    heroSub:
      "شما ایده و مدل کسب‌وکار را می‌آورید؛ من معماری و پیاده‌سازی نرم‌افزار را بر عهده می‌گیرم. اپلیکیشن‌های سریع، پایدار و قابل توسعه می‌سازم تا بدون هزینه‌های سنگین آژانس‌ها وارد بازار شوید.",
    metric1Val: "+۵ سال",
    metric1Label: "تجربه ساخت و انتشار محصولات فلاتر و بک‌اند",
    metric2Val: "pub.dev",
    metric2Label: "نویسنده پکیج متن‌باز منتشرشده در فلاتر",
    metric3Val: "POS و وب",
    metric3Label: "توسعه یکپارچه کلاینت، کیوسک و سرور جنگو",
    metric4Val: 'ایجنت‌های AI',
    metric4Label: 'ایجنت‌های LangGraph، خطوط RAG و مهندسی پرامپت',
    capTitle: "چطور ایده شما را به محصولی قابل اتکا تبدیل می‌کنم",
    capSubtitle:
      "بر پایه معماری تمیز (Clean Architecture)، مدیریت وضعیت BLoC، ساخت ایجنت‌های هوش مصنوعی و سرویس‌های پایدار بک‌اند.",
    cap1Title: "ساخت MVP موبایل و وب",
    cap1Desc:
      "انتشار همزمان روی iOS، اندروید و وب با یک کدبیس تمیز فلاتر — کاهش چشمگیر زمان و هزینه ورود به بازار.",
    cap2Title: "سیستم‌های فروش، کیوسک و بک‌اند",
    cap2Desc:
      "اتصال پایانه‌های پرداخت و کیوسک‌های تعاملی به سرورهای امن پایتون و جنگو با ذخیره‌سازی آفلاین Hive و SQLite.",
    cap3Title: "امکانات زنده و بلادرنگ",
    cap3Desc:
      "تماس ویدیویی با Jitsi، چت آنلاین با WebSockets و ارسال نوتیفیکیشن برای افزایش تعامل کاربران.",
    cap4Title: "بازسازی و بهینه‌سازی پروژه‌ها",
    cap4Desc:
      "افزایش سرعت اپلیکیشن‌های کند با کش چندلایه، استانداردسازی APIها و بازطراحی ساختار کد.",
    cap5Title: "ایجنت‌های هوش مصنوعی و LangGraph",
    cap5Desc:
      "طراحی و پیاده‌سازی ایجنت‌های خودمختار هوش مصنوعی با LangGraph — استدلال چندمرحله‌ای، فراخوانی ابزار، تعریف نقش و مهارت، و مدیریت پایدار کانتکست در گفتگوهای طولانی.",
    cap6Title: "RAG و مهندسی پرامپت",
    cap6Desc:
      "خطوط پردازش RAG که پاسخ‌ها را بر داده‌های اختصاصی شما استوار می‌کنند — همراه با پرامپت‌های دقیقاً طراحی‌شده و پنجره‌های کانتکست بهینه.",
    workTitle: "پروژه‌های منتخب",
    workSubtitle:
      "سیستم‌های واقعی در حال اجرا در فروشگاه‌ها، پلتفرم‌های آموزشی و پکیج‌های متن‌باز.",
    blogTitle: "یادداشت‌ها و وبلاگ تخصصی",
    blogSubtitle:
      "مقالات کاربردی درباره معماری محصول، فلاتر و ساخت نرم‌افزار.",
    readMore: "خواندن مقاله",
    ctaTitle: "ایده‌ای در سر دارید یا چالش فنی پیش رویتان است؟",
    ctaSubtitle:
      "در یک جلسه ۲۰ دقیقه‌ای محدوده پروژه، زمان‌بندی و بهترین مسیر فنی برای شروع را بررسی می‌کنیم.",
    ctaButton: "رزرو جلسه مشاوره",
    ctaEmail: "ارسال پیام",
    footerCopy: "© ۲۰۲۶ حسین حسن‌نژاد · ارومیه · همکاری ریموت با سراسر دنیا",
    // How I Help page
    hiEyebrow: "خدمات و مدل‌های همکاری",
    hiTitle: "مهندسی نرم‌افزار با سرعت استارتاپی و پایداری بلندمدت.",
    hiSub:
      "چه در حال ساخت اولین MVP باشید، چه اتصال سخت‌افزار فروش (POS) به سرور ابری یا بازسازی یک اپلیکیشن قدیمی، به عنوان شریک فنی مستقیم در کنار شما هستم.",

    pkg1Tag: "۴ تا ۸ هفته",
    pkg1Title: "ساخت MVP (موبایل و وب)",
    pkg1Desc:
      "انتشار همزمان روی iOS، اندروید و وب با یک کدبیس تمیز فلاتر — آماده ارائه به کاربران و سرمایه‌گذاران.",
    pkg1L1: "مدیریت وضعیت با BLoC و Riverpod",
    pkg1L2: "پشتیبانی کامل دوزبانه فارسی و انگلیسی",
    pkg1L3: "انتشار در گوگل‌پلی و نسخه وب",
    pkg1Cta: "برآورد پروژه MVP",

    pkg2Tag: "سخت‌افزار + کلود",
    pkg2Title: "سیستم‌های POS، کیوسک و جنگو",
    pkg2Desc:
      "توسعه یکپارچه نرم‌افزار پایانه‌های فروش، کیوسک‌های تعاملی و سرورهای امن پایتون و جنگو با پشتیبانی آفلاین.",
    pkg2L1: "صف تراکنش آفلاین با Hive و SQLite",
    pkg2L2: "ارتباط سریع سخت‌افزار و پرداخت",
    pkg2L3: "سرویس‌های امن Django REST",
    pkg2Cta: "مشاوره سیستم فروش",

    pkg3Tag: "بهینه‌سازی و بازسازی",
    pkg3Title: "بهبود سرعت و معماری کد",
    pkg3Desc:
      "رفع کندی رابط کاربری، خطاهای مکرر و کدهای درهم‌ریخته برای توسعه سریع‌تر امکانات جدید.",
    pkg3L1: "کش چندلایه و بهینه‌سازی رسانه",
    pkg3L2: "استانداردسازی API با Dio و Freezed",
    pkg3L3: "امکانات زنده WebSockets و Jitsi",
    pkg3Cta: "درخواست بررسی کد",

    pkg4Tag: "هوش مصنوعی و اتوماسیون",
    pkg4Title: "ایجنت‌های AI و RAG",
    pkg4Desc:
      "ایجنت‌های خودمختار LangGraph، خطوط RAG و مهندسی پرامپت برای اتوماسیون ورک‌فلوها و استوار کردن پاسخ‌ها بر داده‌های خودتان.",
    pkg4L1: "ایجنت‌های خودمختار LangGraph",
    pkg4L2: "دریافت اطلاعات RAG و پایگاه داده برداری",
    pkg4L3: "مهندسی پرامپت و ارزیابی",
    pkg4Cta: "شروع پروژه AI",

    processTitle: "روند همکاری ما",
    stepLabel1: "گام ۱",
    stepLabel2: "گام ۲",
    stepLabel3: "گام ۳",
    step1Title: "جلسه آشنایی ۲۰ دقیقه‌ای",
    step1Desc:
      "اهداف کسب‌وکار، کاربران هدف و سریع‌ترین مسیر واقع‌بینانه برای شروع را مشخص می‌کنیم.",
    step2Title: "خروجی هفتگی قابل تست",
    step2Desc:
      "هر هفته نسخه قابل نصب و تست دریافت می‌کنید — بدون هفته‌ها بی‌خبری.",
    step3Title: "انتشار و تحویل تمیز",
    step3Desc:
      "استقرار نهایی، مستندات Clean Architecture و پشتیبانی مستمر در صورت نیاز.",
    blogEyebrow: "مقالات تخصصی",
    blogFeatured: "مقاله ویژه",
    backToBlog: "بازگشت به همه مقالات",
    copyLink: "کپی لینک مقاله",
    tocLabel: "در این مقاله می‌خوانید",
    railCtaTitle: "در حال ساخت سیستم POS، کیوسک یا اپلیکیشن موبایل هستید؟",
    railCtaDesc:
      "بیایید معماری محصول شما را بررسی کنیم تا در زمان قطعی شبکه هم بدون وقفه کار کند.",
    railCtaBtn: "رزرو جلسه مشاوره",
    continueReading: "مطالعه بیشتر",
    // Resume page
    resumeBack: "بازگشت به صفحه اصلی",
    resumeCopySummary: "کپی خلاصه رزومه",
    resumeCopied: "خلاصه کپی شد!",
    resumeAvailability: "آماده همکاری ریموت و حضوری",
    resumeLocation: "ارومیه، ایران · بیش از ۵ سال تجربه",
    resumeSubtitle: "توسعه‌دهنده فلاتر (Mid-level) و مهندس بک‌اند",
    resumeFilterPrompt: "فیلتر سوابق بر اساس تخصص:",
    resumeFilterAll: "همه نقش‌ها (۵)",
    resumeFilterFlutter: "فلاتر و وب",
    resumeFilterBackend: "POS و جنگو",
    resumeFilterRealtime: "بلادرنگ و آفلاین",
    resumeContact: "اطلاعات تماس",
    resumeSkills: "مهارت‌های فنی",
    resumeLanguages: "زبان‌ها",
    resumeEducation: "تحصیلات",
    resumeEduDegree: "کارشناسی مهندسی نرم‌افزار",
    resumeEduSchool: "دانشگاه آزاد اسلامی · ۱۳۹۵ – ۱۴۰۰",
    resumeSummary: "خلاصه حرفه‌ای",
    resumeSummaryBody:
      "مهندس نرم‌افزار با بیش از ۵ سال تجربه در ساخت اپلیکیشن‌های موبایل، وب و سیستم‌های یکپارچه با سخت‌افزار. متخصص فلاتر با تسلط بر Clean Architecture، BLoC، ارتباط با REST API و بهینه‌سازی عملکرد. دارای تجربه عملی در توسعه بک‌اند با پایتون و جنگو، پایانه‌های فروش (POS)، کیوسک‌های تعاملی و طراحی آفلاین‌فرست.",
    resumeExperience: "سوابق شغلی",
    resumeProjects: "پروژه‌های شاخص",
    // Contact page
    contactEyebrow: "ارتباط مستقیم",
    contactTitle: "درباره محصولی که می‌سازید بگویید.",
    contactSub:
      "ایده، زمان‌بندی یا چالش فنی خود را بنویسید. ظرف ۲۴ ساعت پاسخ می‌دهم — یا می‌توانید مستقیماً یک جلسه ۲۰ دقیقه‌ای رزرو کنید.",
    contactFName: "نام شما",
    contactFEmail: "ایمیل",
    contactFType: "موضوع پروژه",
    contactFLang: "زبان گفتگو",
    contactFMsg: "توضیحات پروژه",
    contactFSubmit: "ارسال پیام",
    contactFSuccess:
      "پیام شما ثبت شد! ظرف ۲۴ ساعت پاسخگو خواهم بود. همچنین می‌توانید به husen.hn@proton.me ایمیل بزنید.",
    contactPlaceholderName: "علی رضایی",
    contactPlaceholderEmail: "founder@company.com",
    contactPlaceholderMsg:
      "به‌طور خلاصه درباره محصول، کاربران هدف و زمان‌بندی مدنظرتان بنویسید...",
    contactOpt1: "ساخت نسخه اولیه موبایل و وب (فلاتر)",
    contactOpt2: "پروژه POS / کیوسک + بک‌اند جنگو",
    contactOpt3: "بهبود و بازسازی اپلیکیشن موجود",
    contactOpt4: "همکاری تمام‌وقت یا بلندمدت",
    contactLangEn: "انگلیسی (English)",
    contactLangFa: "فارسی",
    contactDirectTitle: "راه‌های ارتباطی مستقیم",
    contactLocation: "ارومیه، ایران · همکاری ریموت با سراسر دنیا (UTC+3:30)",
    contactCallTitle: "گفتگوی زنده را ترجیح می‌دهید؟",
    contactCallDesc:
      "یک زمان ۲۰ دقیقه‌ای برای بررسی ایده یا پروژه خود انتخاب کنید.",
    contactCallBtn: "رزرو جلسه مشاوره",
    contactFail:
      "ارسال پیام ناموفق بود — لطفاً مستقیماً به husen.hn@proton.me ایمیل بزنید.",
    // Book call page
    bookDur: "مشاوره رایگان ۲۰ دقیقه‌ای",
    bookTitle: "جلسه آشنایی با حسین حسن‌نژاد",
    bookDesc:
      "یک گفتگوی متمرکز و بدون تعارف برای کارآفرینان، صاحبان کسب‌وکار و ایده‌پردازان.",
    bookAgendaTitle: "موضوعات جلسه",
    bookA1: "هدف اصلی محصول و کاربران شما",
    bookA2: "پیشنهاد بهترین معماری فنی (فلاتر، POS، جنگو)",
    bookA3: "زمان‌بندی واقع‌بینانه و قدم‌های بعدی",
    bookA4: "فُرصت‌های ایجنت‌های AI و اتوماسیون",
    bookPickDay: "۱. انتخاب روز",
    bookPickTime: "۲. انتخاب ساعت",
    bookTimezone: "به وقت تهران (UTC+3:30)",
    bookName: "نام شما",
    bookEmail: "ایمیل جهت ارسال دعوت‌نامه",
    bookConfirm: "تایید رزرو جلسه ۲۰ دقیقه‌ای",
    bookSuccess:
      "زمان جلسه ثبت شد! دعوت‌نامه تقویم از husen.hn@proton.me ارسال می‌شود.",
    bookNamePlaceholder: "سارا کریمی",
    bookEmailPlaceholder: "sara@startup.io",
    bookSelectError: "لطفاً یک روز و یک ساعت انتخاب کنید.",
    bookFail:
      "رزرو ناموفق بود — لطفاً مستقیماً به husen.hn@proton.me ایمیل بزنید.",
    footerLicenseLabel: "مجوز:",
    footerLicenseContentName: "CC BY-NC-SA 4.0",
  },
} as const;

export type Lang = keyof typeof ui;
export type UIKey = keyof (typeof ui)[typeof defaultLang];
