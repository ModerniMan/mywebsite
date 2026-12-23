const translations = {
  he: {
    nav: {
      home: 'בית',
      experience: 'ניסיון',
      skills: 'מיומנויות',
      projects: 'פרויקטים',
      contact: 'יצירת קשר',
      printPdf: 'PDF',
    },
    hero: {
      greeting: 'קורות חיים',
      name: 'ליפז נוסן',
      title: 'איש אופרציה, טכנולוגיה וניהול',
      subtitle: 'בונה כלים דיגיטליים, מנהל מערכות, ומוביל תהליכים טכנולוגיים ותפעוליים מקצה לקצה.',
      location: 'חיפה והקריות',
      printPdf: 'הדפסה / שמירה כ-PDF',
      contactCta: 'יצירת קשר',
      experienceCta: 'ניסיון תעסוקתי',
    },
    experience: {
      title: 'ניסיון תעסוקתי',
      subtitle: 'מסלול קריירה ותחומי אחריות',
      items: [
        { year: '2025–הווה', role: 'תומך טכני ומוביל תהליכים', company: 'סלקום', desc: 'תמיכה טכנית מורכבת, פיתוח כלי עבודה פנימיים, אסקלציות הנדסיות' },
        { year: '2024–2025', role: 'אחראי תפעול קופות עצמאיות', company: 'יוחננוף', desc: 'אחריות טכנית ותפעולית על מתחם SCO, Troubleshooting חומרה ותוכנה' },
        { year: '2023–2024', role: 'מנהל משמרת ובקרה תפעולית', company: 'דלק מנטה', desc: 'ניהול משמרות עצמאי, בקרת מלאי ותזרים מזומנים' },
        { year: '2023–2024', role: 'ניהול פרויקטים דיגיטליים', company: 'עצמאי', desc: 'מיקור חוץ, בניית נכסים דיגיטליים, ניהול קהילות' },
        { year: '2019', role: 'מנהל קופות ומזכיר הנהלה', company: 'דוגל (לונא גל)', desc: 'הטמעת מערכת קופות חדשה, הדרכת צוותים, Back Office' },
      ],
    },
    skills: {
      title: 'מיומנויות וכלים',
      subtitle: 'טכנולוגיות, תשתיות ויכולות ניהול',
      categories: [
        {
          name: 'פיתוח',
          items: ['JavaScript', 'Node.js', 'Next.js', 'React', 'HTML/CSS', 'Python', 'REST APIs'],
        },
        {
          name: 'תשתיות',
          items: ['Linux', 'Railway', 'Git/GitHub', 'Redis', 'Nginx', 'Docker'],
        },
        {
          name: 'כלים',
          items: ['VS Code', 'WordPress', 'Telegram Bots', 'Excel מתקדם'],
        },
        {
          name: 'ניהול',
          items: ['ניהול צוותים', 'ניהול רכש B2B', 'הטמעת מערכות', 'Troubleshooting'],
        },
      ],
    },
    projects: {
      title: 'פרויקטים נבחרים',
      subtitle: 'מערכות וכלים שפיתחתי והטמעתי',
      githubTitle: 'ריפוזיטוריז ציבוריים ב-GitHub',
      githubSubtitle: 'מתעדכן אוטומטית מהפרופיל שלי ב-GitHub',
      noDescription: 'פרויקט ציבורי ב-GitHub',
      viewCode: 'קוד מקור',
      viewLive: 'צפה באתר',
      items: [
        {
          title: 'מערכת ניהול מתנדבים',
          description: 'מערכת Full-Stack לניהול סניפי מתנדבים — דשבורד ניהול, ניהול משתמשים, עיצוב באנרים דינמי לכל סניף, ואינטגרציה עם Redis.',
          tags: ['Next.js', 'Redis', 'Railway', 'REST API'],
          color: '#3b82f6',
        },
        {
          title: 'בוט טלגרם אוטומטי',
          description: 'בוט מתקדם ליצירת גרפיקות אוטומטיות — דוחות שבועיים, כרטיסי קבלת פנים, ניהול סניפים, עם ממשק ניהול וחיבור למערכת הראשית.',
          tags: ['Node.js', 'Telegram API', 'OG Images', 'Redis'],
          color: '#8b5cf6',
        },
        {
          title: 'מחולל גרפי סטטי',
          description: 'אפליקציית Single-Page ליצירת באנרים ודוחות שבועיים עם ייצוא ל-PNG, מערכת auto-save, dark mode, ושיתוף תבניות.',
          tags: ['HTML', 'CSS', 'JavaScript', 'html2canvas'],
          color: '#10b981',
        },
        {
          title: 'מנהל פידים לצוות תוכן',
          description: 'מערכת ניהול פידים מבוססת Next.js עם מסד נתונים בענן, ניהול מקורות תוכן מרובים, הטמעת embed חכמה, ופאנל ניהול — פרויקט צוותי עם 5 תורמים.',
          tags: ['Next.js', 'SQL', 'Cloud DB', 'Team Project'],
          color: '#f59e0b',
        },
        {
          title: 'ContentPilot — כלי תוכן חכם',
          description: 'פלטפורמת AI לניהול תוכן — מחולל כתבות, סורק טרנדים עם אלגוריתם ניקוד, ספירת מילות מפתח, והצעות תוכן אוטומטיות מבוססות Gemini AI.',
          tags: ['Python', 'Flask', 'Gemini AI', 'Web Scraping'],
          color: '#ef4444',
        },
        {
          title: 'ResumeKit — מחולל קורות חיים',
          description: 'כלי ליצירת כרטיס ביקור דיגיטלי וקורות חיים — מילוי טופס, הורדת ZIP עם שני דפי HTML מעוצבים, שליפת אווטאר מ-GitHub, ותמיכה בהדפסה.',
          tags: ['Next.js 15', 'React 19', 'Tailwind 4', 'JSZip'],
          color: '#06b6d4',
        },
        {
          title: 'AlertGen — מחולל התראות חירום',
          description: 'אפליקציה ליצירת הודעות חירום מעוצבות לארגוני מתנדבים — בחירת סוג אירוע, כתובת, קישור Waze ושיתוף ישיר ל-WhatsApp.',
          tags: ['React 19', 'Material UI', 'GeoJSON', 'WhatsApp API'],
          color: '#22c55e',
        },
      ],
    },
    contact: {
      title: 'יצירת קשר',
      subtitle: 'זמין להזדמנויות חדשות ולשיחת היכרות',
      email: 'אימייל',
      phone: 'טלפון',
      location: 'אזור מגורים',
      locationValue: 'חיפה והקריות',
    },
    footer: {
      built: 'קורות חיים דיגיטליים',
      by: 'ליפז נוסן',
      rights: 'כל הזכויות שמורות',
    },
  },
  en: {
    nav: {
      home: 'Home',
      experience: 'Experience',
      skills: 'Skills',
      projects: 'Projects',
      contact: 'Contact',
      printPdf: 'PDF',
    },
    hero: {
      greeting: 'Curriculum Vitae',
      name: 'Lipaz Nussen',
      title: 'Operations, Technology & Management',
      subtitle: 'Building digital tools, managing systems, and driving technical and operational processes end to end.',
      location: 'Haifa & Krayot, Israel',
      printPdf: 'Print / Save PDF',
      contactCta: 'Contact',
      experienceCta: 'Experience',
    },
    experience: {
      title: 'Work Experience',
      subtitle: 'Career history and responsibilities',
      items: [
        { year: '2025–Present', role: 'Technical Support & Process Lead', company: 'Cellcom', desc: 'Complex technical support, internal tool development, engineering escalations' },
        { year: '2024–2025', role: 'Self-Checkout Operations Manager', company: 'Yochananof', desc: 'Full technical & operational responsibility for SCO area, HW/SW troubleshooting' },
        { year: '2023–2024', role: 'Shift Manager & Operations Control', company: 'Delek Menta', desc: 'Independent shift management, inventory control and cash flow management' },
        { year: '2023–2024', role: 'Digital Project Manager', company: 'Freelance', desc: 'Outsourcing services, digital asset creation, community management' },
        { year: '2019', role: 'POS Manager & Executive Assistant', company: 'Dogal (Luna Gal)', desc: 'POS system implementation, team training, Back Office management' },
      ],
    },
    skills: {
      title: 'Skills & Tools',
      subtitle: 'Technologies, infrastructure, and leadership',
      categories: [
        {
          name: 'Development',
          items: ['JavaScript', 'Node.js', 'Next.js', 'React', 'HTML/CSS', 'Python', 'REST APIs'],
        },
        {
          name: 'Infrastructure',
          items: ['Linux', 'Railway', 'Git/GitHub', 'Redis', 'Nginx', 'Docker'],
        },
        {
          name: 'Tools',
          items: ['VS Code', 'WordPress', 'Telegram Bots', 'Advanced Excel'],
        },
        {
          name: 'Management',
          items: ['Team Leadership', 'B2B Procurement', 'System Integration', 'Troubleshooting'],
        },
      ],
    },
    projects: {
      title: 'Featured Projects',
      subtitle: 'Systems and internal tools I built and deployed',
      githubTitle: 'Public GitHub Repositories',
      githubSubtitle: 'Synced automatically from my GitHub profile',
      noDescription: 'Public repository on GitHub',
      viewCode: 'Source Code',
      viewLive: 'Live Demo',
      items: [
        {
          title: 'Volunteer Management System',
          description: 'Full-Stack system for managing volunteer branches — admin dashboard, user management, dynamic banner design per branch, Redis integration.',
          tags: ['Next.js', 'Redis', 'Railway', 'REST API'],
          color: '#3b82f6',
        },
        {
          title: 'Automated Telegram Bot',
          description: 'Advanced bot for auto-generating graphics — weekly reports, welcome cards, branch management, with admin interface and main system integration.',
          tags: ['Node.js', 'Telegram API', 'OG Images', 'Redis'],
          color: '#8b5cf6',
        },
        {
          title: 'Static Graphics Generator',
          description: 'Single-Page app for creating banners & weekly reports with PNG export, auto-save, dark mode, and template sharing.',
          tags: ['HTML', 'CSS', 'JavaScript', 'html2canvas'],
          color: '#10b981',
        },
        {
          title: 'Content Feed Manager',
          description: 'Next.js-based feed management system with cloud database, multi-source content management, smart embed integration, and admin panel — team project with 5 contributors.',
          tags: ['Next.js', 'SQL', 'Cloud DB', 'Team Project'],
          color: '#f59e0b',
        },
        {
          title: 'ContentPilot — Smart Content Tool',
          description: 'AI-powered content platform — article generator, trend scraper with scoring algorithm, keyword counter, and automated content suggestions powered by Gemini AI.',
          tags: ['Python', 'Flask', 'Gemini AI', 'Web Scraping'],
          color: '#ef4444',
        },
        {
          title: 'ResumeKit — Resume Generator',
          description: 'Tool for creating digital business cards & resumes — fill a form, download a ZIP with two styled HTML pages, GitHub avatar fetching, and print support.',
          tags: ['Next.js 15', 'React 19', 'Tailwind 4', 'JSZip'],
          color: '#06b6d4',
        },
        {
          title: 'AlertGen — Emergency Alert Generator',
          description: 'App for generating formatted emergency messages for volunteer organizations — event type selection, address, Waze link, and direct WhatsApp sharing.',
          tags: ['React 19', 'Material UI', 'GeoJSON', 'WhatsApp API'],
          color: '#22c55e',
        },
      ],
    },
    contact: {
      title: 'Contact',
      subtitle: 'Open to new opportunities — feel free to reach out',
      email: 'Email',
      phone: 'Phone',
      location: 'Location',
      locationValue: 'Haifa & Krayot, Israel',
    },
    footer: {
      built: 'Digital Resume',
      by: 'Lipaz Nussen',
      rights: 'All rights reserved',
    },
  },
};

export default translations;
