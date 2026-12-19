export type Language = 'fr' | 'en' | 'ar'

export interface Translation {
  nav: {
    home: string
    about: string
    projects: string
    skills: string
    certifications: string
    contact: string
  }
  hero: {
    description: string
    viewProjects: string
    viewCv: string
    availableFor: string
    availableText: string
  }
  about: {
    title: string
    subtitle: string
    seeMore: string
    role: string
    text: string
    location: string
    cta: string
  }
  skills: {
    title: string
    subtitle: string
    seeAll: string
    categories: {
      backend: string
      frontend: string
      database: string
      dataAi: string
      devops: string
      dataEng: string
    }
  }
  projects: {
    title: string
    subtitle: string
    seeAll: string
    viewProject: string
    sourceCode: string
    viewAllProjects: string
    items: {
      title: string
      description: string
    }[]
  }
  certifications: {
    title: string
    subtitle: string
    seeAll: string
    viewCert: string
    viewAllCerts: string
    items: {
      title: string
      description: string
    }[]
  }
  contact: {
    title: string
    subtitle: string
    heading: string
    description: string
    emailLabel: string
    phoneLabel: string
    locationLabel: string
    locationValue: string
    form: {
      nameLabel: string
      namePlaceholder: string
      emailLabel: string
      emailPlaceholder: string
      subjectLabel: string
      subjectPlaceholder: string
      messageLabel: string
      messagePlaceholder: string
      submit: string
      sending: string
      success: string
      error: string
    }
  }
  footer: {
    tagline: string
    navigation: string
    followMe: string
    rights: string
    madeWith: string
  }
}

export const translations: Record<Language, Translation> = {
  fr: {
    nav: {
      home: 'Accueil',
      about: 'À propos',
      projects: 'Projets',
      skills: 'Compétences',
      certifications: 'Certifications',
      contact: 'Contact',
    },
    hero: {
      description:
        'Ingénieur Data & Software spécialisé dans la conception de pipelines de données scalables et fiables. Je combine Data Engineering, systèmes distribués et développement logiciel pour construire des solutions data performantes.',
      viewProjects: 'Voir mes projets',
      viewCv: 'Voir mon CV',
      availableFor: 'Disponible pour',
      availableText: 'PFE / Freelance',
    },
    about: {
      title: 'À propos de moi',
      subtitle: 'Découvrez qui je suis et mon parcours',
      seeMore: 'Voir plus',
      role: 'Ingénieur Data & Software',
      text: "Je suis un Ingénieur Data & Software focalisé sur la création d'applications intelligentes, scalables et orientées données. Mon travail combine le génie logiciel, les systèmes de données et l'apprentissage automatique pour résoudre des problèmes concrets. J'ai de l'expérience dans le développement de plateformes full-stack, de pipelines ETL et de modèles d'IA.",
      location: 'Rabat, Maroc',
      cta: 'En savoir plus sur moi',
    },
    skills: {
      title: 'Mes Compétences',
      subtitle: "Mes compétences techniques et mon niveau d'expertise",
      seeAll: 'Voir tout',
      categories: {
        backend: 'Développement Backend',
        frontend: 'Développement Frontend',
        database: 'Base de données',
        dataAi: 'Data & IA',
        devops: 'DevOps & Cloud',
        dataEng: 'Data Engineering',
      },
    },
    projects: {
      title: 'Mes Projets',
      subtitle: 'Découvrez mes projets et réalisations récentes',
      seeAll: 'Voir tout',
      viewProject: 'Voir le projet',
      sourceCode: 'Code source',
      viewAllProjects: 'Voir tous les projets',
      items: [
        {
          title: 'Pipeline de streaming temps réel pour l’analyse des transports publics',
          description:
            "Conception et déploiement d'un pipeline de données streaming de bout en bout pour traiter les flux de transport public avec une diffusion d'événements ordonnés via Apache Kafka.",
        },
        {
          title: 'AI Tools Sentiment Analysis',
          description:
            "Pipeline complet d'analyse de sentiments comparant les réponses de plusieurs outils d'IA à l'aide de techniques de web scraping, de traitement de données et de visualisation des résultats.",
        },
        {
          title: 'QCM Test Platform',
          description:
            'Plateforme web de gestion de QCM permettant de créer, administrer et passer des examens interactifs avec un suivi automatisé des résultats.',
        },
        {
          title: 'RETEX-Based Crisis Management Recommendation System',
          description:
            "Système intelligent de recommandation basé sur les retours d'expérience (RETEX) permettant d'analyser une nouvelle crise, d'identifier les cas similaires grâce aux embeddings et à FAISS, puis de proposer des actions et recommandations pertinentes.",
        },
        {
          title: 'Smart Recruitment Platform',
          description:
            "Plateforme de recrutement intelligent permettant d'analyser les CV des candidats, d'identifier leurs compétences, expériences et formations, puis de leur recommander les offres d'emploi les plus pertinentes.",
        },
        {
          title: 'Shell Scripting Projects',
          description:
            "Collection de scripts Shell automatisant des tâches système telles que la gestion de fichiers, l'administration Linux et l'exécution de processus.",
        },
        {
          title: 'Mini Shell in C Building a Command Line Interpreter',
          description:
            "Développement d'un mini interpréteur de commandes en langage C capable d'exécuter des commandes Unix, gérer les processus et manipuler les entrées/sorties.",
        },
      ],
    },
    certifications: {
      title: 'Mes Certifications',
      subtitle: 'Mes certifications professionnelles et formations validées',
      seeAll: 'Voir tout',
      viewCert: 'Voir le certificat',
      viewAllCerts: 'Voir toutes les certifications',
      items: [
        {
          title: 'Data Engineer Associate',
          description:
            "Certification validant les compétences en ingénierie des données : extraction (Python, SQL), nettoyage, transformation et traitement de données.",
        },
        {
          title: 'Learn React Course',
          description:
            'Formation pratique sur React couvrant la création de composants, les Hooks et le développement des interfaces utilisateur modernes et interactives.',
        },
        {
          title: 'JavaScript And PHP Programming Complete Course',
          description:
            'Formation complète en JavaScript et PHP permettant de développer des applications web dynamiques côté client et côté serveur.',
        },
        {
          title: 'Fundamentals of Deep Learning',
          description:
            "Certification portant sur les bases du Deep Learning, les réseaux de neurones et les principales techniques d'entraînement des modèles d'intelligence artificielle.",
        },
      ],
    },
    contact: {
      title: 'Me Contacter',
      subtitle: "N'hésitez pas à me contacter pour toute collaboration",
      heading: 'Discutons ensemble',
      description:
        'Je suis disponible pour des opportunités de collaboration, des projets freelance ou des postes à temps plein.',
      emailLabel: 'Email',
      phoneLabel: 'Téléphone',
      locationLabel: 'Localisation',
      locationValue: 'Rabat, Maroc',
      form: {
        nameLabel: 'Nom complet',
        namePlaceholder: 'Votre nom',
        emailLabel: 'Email',
        emailPlaceholder: 'votre@email.com',
        subjectLabel: 'Sujet',
        subjectPlaceholder: 'Sujet de votre message',
        messageLabel: 'Message',
        messagePlaceholder: 'Votre message...',
        submit: 'Envoyer le message',
        sending: 'Envoi en cours...',
        success: 'Message envoyé avec succès !',
        error: "Une erreur est survenue. Veuillez réessayer.",
      },
    },
    footer: {
      tagline:
        "Ingénieur Data & Software passionné par la création d'applications intelligentes et innovantes.",
      navigation: 'Navigation',
      followMe: 'Suivez-moi',
      rights: 'Tous droits réservés.',
      madeWith: 'Conçu et développé avec Khouyée',
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      projects: 'Projects',
      skills: 'Skills',
      certifications: 'Certifications',
      contact: 'Contact',
    },
    hero: {
      description:
        'Data & Software Engineer specialized in designing scalable and reliable data pipelines. I combine Data Engineering, distributed systems, and software development to build high-performance data solutions.',
      viewProjects: 'View my projects',
      viewCv: 'View my CV',
      availableFor: 'Available for',
      availableText: 'Internship / Freelance',
    },
    about: {
      title: 'About Me',
      subtitle: 'Discover who I am and my background',
      seeMore: 'See more',
      role: 'Data & Software Engineer',
      text: 'I am a Data & Software Engineer focused on building intelligent, scalable, and data-driven applications. My work combines software engineering, data systems, and machine learning to solve real-world problems. I have experience developing full-stack platforms, ETL pipelines, and AI models.',
      location: 'Rabat, Morocco',
      cta: 'Learn more about me',
    },
    skills: {
      title: 'My Skills',
      subtitle: 'My technical skills and areas of expertise',
      seeAll: 'See all',
      categories: {
        backend: 'Backend Development',
        frontend: 'Frontend Development',
        database: 'Databases',
        dataAi: 'Data & AI',
        devops: 'DevOps & Cloud',   
        dataEng: 'Data Engineering',
      },
    },
    projects: {
      title: 'My Projects',
      subtitle: 'Discover my recent projects and achievements',
      seeAll: 'See all',
      viewProject: 'View project',
      sourceCode: 'Source code',
      viewAllProjects: 'View all projects',
      items: [
        {
          title: 'Real-Time Streaming Pipeline for Public Transit Analytics',
          description:
            'Design and deployment of an end-to-end streaming data pipeline to process public transit feeds with ordered event delivery via Apache Kafka.',
        },
        {
          title: 'AI Tools Sentiment Analysis',
          description:
            'Complete sentiment analysis pipeline comparing responses from multiple AI tools using web scraping, data processing, and result visualization.',
        },
        {
          title: 'QCM Test Platform',
          description:
            'Web-based MCQ management platform to create, administer, and take interactive exams with automated result tracking.',
        },
        {
          title: 'RETEX-Based Crisis Management Recommendation System',
          description:
            'Intelligent recommendation system based on lessons learned (RETEX) to analyze a new crisis, identify similar cases using embeddings and FAISS, and suggest relevant actions.',
        },
        {
          title: 'Smart Recruitment Platform',
          description:
            'Intelligent recruitment platform that analyzes candidate CVs, identifies skills, experience, and education, and recommends the most relevant job offers.',
        },
        {
          title: 'Shell Scripting Projects',
          description:
            'Collection of Shell scripts automating system tasks such as file management, Linux administration, and process execution.',
        },
        {
          title: 'Mini Shell in C Building a Command Line Interpreter',
          description:
            'Development of a mini command-line interpreter in C capable of executing Unix commands, managing processes, and handling I/O redirection.',
        },
      ],
    },
    certifications: {
      title: 'My Certifications',
      subtitle: 'My professional certifications and completed trainings',
      seeAll: 'See all',
      viewCert: 'View certificate',
      viewAllCerts: 'View all certifications',
      items: [
        {
          title: 'Data Engineer Associate',
          description:
            'Certification validating data engineering skills: data extraction (Python, SQL), cleaning, transformation, and data processing.',
        },
        {
          title: 'Learn React Course',
          description:
            'Hands-on React training covering component creation, Hooks, and building modern interactive user interfaces.',
        },
        {
          title: 'JavaScript And PHP Programming Complete Course',
          description:
            'Comprehensive JavaScript and PHP course for building dynamic client-side and server-side web applications.',
        },
        {
          title: 'Fundamentals of Deep Learning',
          description:
            'Certification covering Deep Learning fundamentals, neural networks, and core techniques for training AI models.',
        },
      ],
    },
    contact: {
      title: 'Contact Me',
      subtitle: 'Feel free to reach out for any collaboration',
      heading: "Let's talk together",
      description:
        'I am available for collaboration opportunities, freelance projects, or full-time positions.',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      locationLabel: 'Location',
      locationValue: 'Rabat, Morocco',
      form: {
        nameLabel: 'Full Name',
        namePlaceholder: 'Your name',
        emailLabel: 'Email',
        emailPlaceholder: 'your@email.com',
        subjectLabel: 'Subject',
        subjectPlaceholder: 'Subject of your message',
        messageLabel: 'Message',
        messagePlaceholder: 'Your message...',
        submit: 'Send message',
        sending: 'Sending...',
        success: 'Message sent successfully!',
        error: 'An error occurred. Please try again.',
      },
    },
    footer: {
      tagline:
        'Data & Software Engineer passionate about building intelligent and innovative applications.',
      navigation: 'Navigation',
      followMe: 'Follow me',
      rights: 'All rights reserved.',
      madeWith: 'Designed and developed by Khouyée',
    },
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      about: 'نبذة عني',
      projects: 'المشاريع',
      skills: 'المهارات',
      certifications: 'الشهادات',
      contact: 'تواصل معي',
    },
    hero: {
      description:
        'مهندس بيانات وبرمجيات متخصص في تصميم مسارات بيانات قابلة للتوسع وموثوقة. أجمع بين هندسة البيانات والأنظمة الموزعة وتطوير البرمجيات لبناء حلول بيانات عالية الأداء.',
      viewProjects: 'عرض مشاريعي',
      viewCv: 'عرض السيرة الذاتية',
      availableFor: 'متاح لـ',
      availableText: 'مشروع تخرج / عمل حر',
    },
    about: {
      title: 'نبذة عني',
      subtitle: 'تعرّف عليّ وعلى مسيرتي المهنية',
      seeMore: 'عرض المزيد',
      role: 'مهندس بيانات وبرمجيات',
      text: 'أنا مهندس بيانات وبرمجيات أركز على بناء تطبيقات ذكية وقابلة للتوسع ومعتمدة على البيانات. يجمع عملي بين هندسة البرمجيات وأنظمة البيانات وتعلم الآلة لحل مشكلات واقعية. لدي خبرة في تطوير المنصات المتكاملة ومسارات ETL ونماذج الذكاء الاصطناعي.',
      location: 'الرباط، المغرب',
      cta: 'اعرف المزيد عني',
    },
    skills: {
      title: 'مهاراتي',
      subtitle: 'مهاراتي التقنية ومجالات خبرتي',
      seeAll: 'عرض الكل',
      categories: {
        backend: 'تطوير الواجهة الخلفية',
        frontend: 'تطوير الواجهة الأمامية',
        database: 'قواعد البيانات',
        dataAi: 'البيانات والذكاء الاصطناعي',
        devops: 'DevOps والحوسبة السحابية',
        dataEng: 'هندسة البيانات',
      },
    },
    projects: {
      title: 'مشاريعي',
      subtitle: 'اكتشف أحدث مشاريعي وإنجازاتي',
      seeAll: 'عرض الكل',
      viewProject: 'عرض المشروع',
      sourceCode: 'الكود المصدري',
      viewAllProjects: 'عرض جميع المشاريع',
      items: [
        {
          title: 'مسار بث فوري لتحليل بيانات النقل العام',
          description:
            'تصميم ونشر مسار بيانات بث متكامل لمعالجة تدفقات النقل العام مع تسليم مرتب للأحداث عبر Apache Kafka.',
        },
        {
          title: 'تحليل المشاعر لأدوات الذكاء الاصطناعي',
          description:
            'مسار متكامل لتحليل المشاعر يقارن استجابات عدة أدوات ذكاء اصطناعي باستخدام استخراج البيانات ومعالجتها وتصور النتائج.',
        },
        {
          title: 'منصة اختبارات QCM',
          description:
            'منصة ويب لإدارة اختبارات الاختيار من متعدد تتيح إنشاء وإدارة واجتياز الامتحانات التفاعلية مع تتبع تلقائي للنتائج.',
        },
        {
          title: 'نظام توصية لإدارة الأزمات قائم على RETEX',
          description:
            'نظام توصية ذكي يعتمد على الدروس المستفادة (RETEX) لتحليل الأزمات الجديدة وتحديد الحالات المشابهة باستخدام Embeddings وFAISS واقتراح الإجراءات المناسبة.',
        },
        {
          title: 'منصة توظيف ذكية',
          description:
            'منصة توظيف ذكية تحلل السير الذاتية للمرشحين وتحدد مهاراتهم وخبراتهم ومؤهلاتهم ثم توصي بأفضل عروض العمل المناسبة لهم.',
        },
        {
          title: 'مشاريع برمجة Shell',
          description:
            'مجموعة من نصوص Shell البرمجية لأتمتة مهام النظام مثل إدارة الملفات وإدارة لينكس وتنفيذ العمليات.',
        },
        {
          title: 'مفسر أوامر مصغر بلغة C',
          description:
            'تطوير مفسر أوامر مصغر بلغة C قادر على تنفيذ أوامر Unix وإدارة العمليات والتعامل مع الإدخال والإخراج.',
        },
      ],
    },
    certifications: {
      title: 'شهاداتي',
      subtitle: 'شهاداتي المهنية والدورات التدريبية المعتمدة',
      seeAll: 'عرض الكل',
      viewCert: 'عرض الشهادة',
      viewAllCerts: 'عرض جميع الشهادات',
      items: [
        {
          title: 'Data Engineer Associate',
          description:
            'شهادة تثبت مهارات هندسة البيانات: استخراج البيانات (Python وSQL)، تنظيفها، تحويلها ومعالجتها.',
        },
        {
          title: 'دورة تعلم React',
          description:
            'تدريب عملي على React يغطي إنشاء المكونات وHooks وتطوير واجهات مستخدم حديثة وتفاعلية.',
        },
        {
          title: 'الدورة الشاملة لبرمجة JavaScript و PHP',
          description:
            'دورة شاملة في JavaScript وPHP لتطوير تطبيقات ويب ديناميكية من جانب العميل والخادم.',
        },
        {
          title: 'أساسيات التعلم العميق',
          description:
            'شهادة تغطي أساسيات التعلم العميق والشبكات العصبية والتقنيات الأساسية لتدريب نماذج الذكاء الاصطناعي.',
        },
      ],
    },
    contact: {
      title: 'تواصل معي',
      subtitle: 'لا تتردد في التواصل معي لأي تعاون',
      heading: 'لنتحدث معاً',
      description: 'أنا متاح لفرص التعاون ومشاريع العمل الحر أو الوظائف بدوام كامل.',
      emailLabel: 'البريد الإلكتروني',
      phoneLabel: 'الهاتف',
      locationLabel: 'الموقع',
      locationValue: 'الرباط، المغرب',
      form: {
        nameLabel: 'الاسم الكامل',
        namePlaceholder: 'اسمك',
        emailLabel: 'البريد الإلكتروني',
        emailPlaceholder: 'your@email.com',
        subjectLabel: 'الموضوع',
        subjectPlaceholder: 'موضوع رسالتك',
        messageLabel: 'الرسالة',
        messagePlaceholder: 'رسالتك...',
        submit: 'إرسال الرسالة',
        sending: 'جاري الإرسال...',
        success: 'تم إرسال الرسالة بنجاح!',
        error: 'حدث خطأ. يرجى المحاولة مرة أخرى.',
      },
    },
    footer: {
      tagline: 'مهندس بيانات وبرمجيات شغوف ببناء تطبيقات ذكية ومبتكرة.',
      navigation: 'التنقل',
      followMe: 'تابعني',
      rights: 'جميع الحقوق محفوظة.',
      madeWith: 'صُمم وطُوّر بـ خويي',
    },
  },
}
