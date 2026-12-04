export const SUPPORTED_LANGS = ['en', 'ar', 'fr'];
const LANG_STORAGE_KEY = 'wardenclyffe_lang';

export function getSavedLang() {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (SUPPORTED_LANGS.includes(saved)) return saved;
  } catch {
    // ignore
  }
  return 'en';
}

export function setSavedLang(lang) {
  const safe = SUPPORTED_LANGS.includes(lang) ? lang : 'en';
  try {
    localStorage.setItem(LANG_STORAGE_KEY, safe);
  } catch {
    // ignore
  }
  document.documentElement.lang = safe;
  document.documentElement.dir = safe === 'ar' ? 'rtl' : 'ltr';
  return safe;
}

export const DOMAIN_LOCALIZED = {
  en: {
    Electronics: {
      name: 'Electronics',
      summary: 'Analog & digital circuits, PCB design, power electronics, signal testing, and hardware diagnostics.',
      details:
        'Members design circuits and PCBs, solder SMD and through-hole components, inspect waveforms, and transform concepts into working electronic hardware.',
      tools: ['KiCad', 'Oscilloscopes', 'Microcontrollers', 'Power Regulation', 'Soldering Bench'],
    },
    Arduino: {
      name: 'Arduino',
      summary: 'Rapid embedded prototyping with sensors, actuators, wireless telemetry, and smart automation.',
      details:
        'From foundational sensor circuits to real-time IoT nodes, our Arduino track bridges code and physical hardware through hands-on experimentation.',
      tools: ['Arduino C++', 'I2C / SPI / UART', 'Wireless Telemetry', 'Sensor Integration', 'Motor Control'],
    },
    Programming: {
      name: 'Programming',
      summary: 'Software engineering, algorithms, web platforms, APIs, and simulation tooling.',
      details:
        'We build real software systems, embedded firmware, web interfaces, and technical utilities using modern engineering practices.',
      tools: ['Python', 'C / C++', 'JavaScript / Web', 'Git', 'APIs & Databases'],
    },
    Linux: {
      name: 'Linux',
      summary: 'System administration, open-source infrastructure, containers, networking, and security.',
      details:
        'Inside the Linux bay, members master the command line, manage open-source environments, automate workflows, and explore system architecture.',
      tools: ['Linux CLI', 'Bash Scripting', 'Docker', 'Networking', 'Open Source'],
    },
    AI: {
      name: 'AI',
      summary: 'Machine learning, computer vision, edge inference, and intelligent data systems.',
      details:
        'Our AI track explores applied machine learning, vision pipelines for robotics, and intelligent tools built by club researchers.',
      tools: ['Python', 'PyTorch', 'OpenCV', 'Edge AI', 'Data Modeling'],
    },
    Robotics: {
      name: 'Robotics',
      summary: 'Autonomous systems, mechatronics, kinematics, navigation, and robotics challenges.',
      details:
        'Combining mechanical design, motor control, embedded processing, and perception sensors to engineer autonomous machines.',
      tools: ['ROS2', 'CAD / 3D Printing', 'PID Control', 'Embedded Firmware', 'Sensors'],
    },
    Innovation: {
      name: 'Innovation',
      summary: 'Cross-disciplinary R&D, hackathons, science outreach, and turning ideas into real demos.',
      details:
        'Innovation unites all six technical domains—taking student ideas from initial sketches to functional prototypes and live demonstrations.',
      tools: ['Prototyping', 'Hardware-Software Integration', 'Technical Collaboration', 'Live Demos'],
    },
  },
  ar: {
    Electronics: {
      name: 'الإلكترونيات',
      summary: 'تصميم الدوائر التناظرية والرقمية، اللوحات المطبوعة PCB، إلكترونيات القدرة والقياس.',
      details:
        'يصمم الأعضاء الدوائر واللوحات المطبوعة، وينفذون اللحام الإلكتروني، ويفحصون الإشارات لتحويل الأفكار إلى أجهزة حقيقية.',
      tools: ['KiCad', 'راسم الإشارة (Oscilloscope)', 'المتحكمات الدقيقة', 'تنظيم الطاقة', 'مختبر اللحام'],
    },
    Arduino: {
      name: 'أردوينو (Arduino)',
      summary: 'النماذج السريعة بالمتحكمات والحساسات والمحركات والأنظمة الذكية والاتصال اللاسلكي.',
      details:
        'من دوائر الحساسات الأساسية إلى عقد إنترنت الأشياء، يربط مسار Arduino بين البرمجة والعتاد عبر التجارب العملية.',
      tools: ['Arduino C++', 'I2C / SPI / UART', 'القياس اللاسلكي', 'دمج الحساسات', 'التحكم بالمحركات'],
    },
    Programming: {
      name: 'البرمجة',
      summary: 'هندسة البرمجيات، الخوارزميات، منصات الويب، الواجهات البرمجية وأدوات المحاكاة.',
      details:
        'نبني أنظمة برمجية حقيقية، برمجيات مدمجة، واجهات ويب متقدمة، وأدوات تقنية وفق ممارسات الهندسة الحديثة.',
      tools: ['Python', 'C / C++', 'JavaScript / Web', 'Git', 'واجهات API وقواعد البيانات'],
    },
    Linux: {
      name: 'لينكس (Linux)',
      summary: 'إدارة الأنظمة، البنية المفتوحة المصدر، الحاويات، الشبكات والأمن السيبراني.',
      details:
        'في قسم لينكس يتقن الأعضاء سطر الأوامر، ويديرون الخوادم المفتوحة المصدر، ويؤتمتون المهام ويستكشفون بنية الأنظمة.',
      tools: ['Linux CLI', 'برمجة Bash', 'Docker', 'الشبكات', 'المصادر المفتوحة'],
    },
    AI: {
      name: 'الذكاء الاصطناعي',
      summary: 'تعلم الآلة، الرؤية الحاسوبية، الذكاء الاصطناعي الطرفي وتحليل البيانات.',
      details:
        'يستكشف مسار الذكاء الاصطناعي تطبيقات تعلم الآلة، معالجة الصور للروبوتات، وبناء أدوات ذكية بأيدي باحثي النادي.',
      tools: ['Python', 'PyTorch', 'OpenCV', 'Edge AI', 'نمذجة البيانات'],
    },
    Robotics: {
      name: 'الروبوتيك',
      summary: 'الأنظمة ذاتية القيادة، الميكاترونيك، التحكم والحركة، ومنافسات الروبوتات.',
      details:
        'نجمع بين التصميم الميكانيكي، التحكم بالمحركات، المعالجة المدمجة، والحساسات لهندسة روبوتات قادرة على العمل في الواقع.',
      tools: ['ROS2', 'CAD والطباعة ثلاثية الأبعاد', 'تحكم PID', 'الأنظمة المدمجة', 'الحساسات'],
    },
    Innovation: {
      name: 'الابتكار',
      summary: 'البحث والتطوير متعدد التخصصات، الهاكاثونات، وتحويل الأفكار إلى نماذج واقعية.',
      details:
        'يربط الابتكار المجالات الستة معاً لتحويل أفكار الطلبة من رسومات أولية إلى نماذج أولية وعروض حية.',
      tools: ['النمذجة السريعة', 'تكامل العتاد والبرمجيات', 'العمل الجماعي', 'العروض الحية'],
    },
  },
  fr: {
    Electronics: {
      name: 'Électronique',
      summary: 'Circuits analogiques & numériques, conception PCB, électronique de puissance et diagnostics.',
      details:
        'Les membres conçoivent des circuits et PCB, soudent des composants et analysent les signaux pour transformer les idées en matériel fonctionnel.',
      tools: ['KiCad', 'Oscilloscopes', 'Microcontrôleurs', 'Gestion d’énergie', 'Banc de soudure'],
    },
    Arduino: {
      name: 'Arduino',
      summary: 'Prototypage embarqué rapide avec capteurs, actionneurs, télémétrie sans fil et automatisation.',
      details:
        'Des circuits de capteurs aux nœuds IoT temps réel, notre parcours Arduino relie le code et le matériel par la pratique.',
      tools: ['Arduino C++', 'I2C / SPI / UART', 'Télémétrie sans fil', 'Capteurs', 'Contrôle moteur'],
    },
    Programming: {
      name: 'Programmation',
      summary: 'Génie logiciel, algorithmes, plateformes web, APIs et outils de simulation.',
      details:
        'Nous développons des systèmes logiciels réels, des firmwares embarqués, des interfaces web et des utilitaires techniques.',
      tools: ['Python', 'C / C++', 'JavaScript / Web', 'Git', 'APIs & Bases de données'],
    },
    Linux: {
      name: 'Linux',
      summary: 'Administration système, infrastructure open-source, conteneurs, réseaux et sécurité.',
      details:
        'Dans l’espace Linux, les membres maîtrisent le terminal, administrent des environnements open-source et explorent l’architecture système.',
      tools: ['Linux CLI', 'Scripts Bash', 'Docker', 'Réseaux', 'Open Source'],
    },
    AI: {
      name: 'Intelligence Artificielle',
      summary: 'Machine learning, vision par ordinateur, IA embarquée et systèmes intelligents.',
      details:
        'Notre pôle IA explore le machine learning appliqué, la vision pour la robotique et des outils intelligents conçus au club.',
      tools: ['Python', 'PyTorch', 'OpenCV', 'Edge AI', 'Modélisation de données'],
    },
    Robotics: {
      name: 'Robotique',
      summary: 'Systèmes autonomes, mécatronique, cinématique, navigation et défis robotiques.',
      details:
        'Association de conception mécanique, contrôle moteur, informatique embarquée et capteurs pour créer des machines autonomes.',
      tools: ['ROS2', 'CAO / Impression 3D', 'Contrôle PID', 'Firmware embarqué', 'Capteurs'],
    },
    Innovation: {
      name: 'Innovation',
      summary: 'R&D pluridisciplinaire, hackathons, vulgarisation scientifique et prototypes réels.',
      details:
        'L’innovation réunit les six pôles techniques pour transformer les idées étudiantes en prototypes fonctionnels et démonstrations.',
      tools: ['Prototypage', 'Intégration Matériel-Logiciel', 'Collaboration', 'Démos en direct'],
    },
  },
};

export const TRANSLATIONS = {
  en: {
    page_title: 'WARDENCLYFFE — THE DIGITAL UNIVERSE',
    default_tagline: 'THE DIGITAL UNIVERSE',
    default_slogan_1: 'Explore. Learn. Innovate.',
    default_slogan_2: 'Think Beyond. Build Beyond.',
    default_about_title: 'A Universe of Science, Technology & Innovation',
    default_about_desc:
      'WARDENCLYFFE CLUB is a scientific and technology club uniting students passionate about electronics, Arduino, programming, Linux, artificial intelligence, robotics, and innovation. Our laboratory serves as a real collaborative space to learn, experiment, and build functional projects.',
    default_mission:
      'Empower students to explore science and engineering through practical workshops, peer collaboration, and hands-on technical projects.',
    default_vision:
      'Cultivate a leading innovation community where curiosity turns into real hardware, software, and scientific impact.',
    default_values: ['Explore', 'Learn', 'Innovate', 'Scientific Curiosity', 'Collaborative Engineering'],
    default_location: 'WARDENCLYFFE Club Headquarters',
    sync_supabase: 'SUPABASE LIVE SYNC',
    sync_local: 'LOCAL SYNC ACTIVE',
    nav_0: '01 Entrance',
    nav_1: '02 About Lab',
    nav_2: '03 Universe',
    nav_3: '04 Members',
    nav_4: '05 Innovation',
    nav_5: '06 Events',
    nav_6: '07 Join',
    rail_0: '01 — Portal Entrance',
    rail_1: '02 — Core Atrium',
    rail_2: '03 — 7 Domains Matrix',
    rail_3: '04 — Members Chamber',
    rail_4: '05 — Innovation Lab',
    rail_5: '06 — Events Hall',
    rail_6: '07 — Join Uplink',
    chamber_0: 'CHAMBER 01 // PORTAL GATEWAY',
    chamber_1: 'CHAMBER 02 // CORE ATRIUM & LAB UNIT',
    chamber_2: 'CHAMBER 03 // 7-DOMAIN MATRIX',
    chamber_3: 'CHAMBER 04 // MEMBERS CHAMBER (3D AVATARS)',
    chamber_4: 'CHAMBER 05 // INNOVATION LAB & TESLA TOWER',
    chamber_5: 'CHAMBER 06 // EVENTS & DEMO ARENA',
    chamber_6: 'CHAMBER 07 // QUANTUM JOIN UPLINK',
    sound_on: 'Sound On',
    sound_off: 'Sound Off',
    event_mode: 'Event Mode',
    hero_badge: 'WARDENCLYFFE DIGITAL LABORATORY // SECTOR 01',
    enter_btn: 'ENTER THE EXPERIENCE',
    launch_event_btn: 'LAUNCH EVENT MODE',
    about_kicker: '02 — CORE ATRIUM // ABOUT WARDENCLYFFE',
    about_subtitle:
      'Inside our futuristic lab atrium, our digital researcher tracks live telemetry across every experiment, workshop, and hardware prototype built by our club members.',
    mission_title: 'Our Mission',
    vision_title: 'Our Vision',
    values_title: 'CORE LAB VALUES',
    avatar_online: 'LAB AVATAR ONLINE',
    atrium_unit: '3D ATRIUM UNIT',
    avatar_desc:
      'Move your cursor across the viewport — our articulated 3D laboratory specialist tracks your spatial position in real time while monitoring active hardware nodes.',
    stat_members: 'Active Members',
    stat_projects: 'Lab Projects',
    stat_events: 'Events & Workshops',
    stat_domains: 'Tech Domains',
    universe_kicker: '03 — DOMAIN MATRIX // OUR UNIVERSE',
    universe_title: 'Seven Pillars of Wardenclyffe',
    universe_subtitle:
      'Select any laboratory sector below to inspect its 3D hologram node, core tools, and hands-on research tracks.',
    active_node: 'ACTIVE NODE',
    lab_stack: 'LAB STACK & INSTRUMENTS',
    members_kicker: '04 — MEMBERS CHAMBER // THE CREW',
    members_title: 'Engineers, Builders & Researchers',
    members_subtitle:
      'Real club members driving our electronics benches, Linux servers, robotics rigs, and AI research sprints. Core members appear as 3D avatars in the lab.',
    members_empty_title: 'Members Roster Ready for Real Profiles',
    members_empty_desc:
      'No placeholder members are shown. Club administrators publish real member profiles, gender-matched 3D core avatars, roles, and skills from the standalone Admin site.',
    core_badge: 'Core 3D Avatar',
    gender_male: 'Male',
    gender_female: 'Female',
    filter_all: 'All',
    innovation_kicker: '05 — INNOVATION LAB // EXPERIMENTS & BUILDS',
    innovation_title: 'Prototypes & Technical Experiments',
    innovation_subtitle:
      'Open any prototype dossier to inspect technical schematics, stack specifications, lead builders, and live media.',
    projects_empty_title: 'Innovation Lab Awaiting Real Projects',
    projects_empty_desc:
      'Real prototypes, electronics builds, robotics rigs, and experiments published by the club admin will appear here.',
    inspect_btn: 'Inspect Experiment',
    modal_lead: 'Lead:',
    modal_stack: 'TECH STACK & HARDWARE',
    modal_open_link: 'Open Project Link',
    events_kicker: '06 — EVENTS HALL // WORKSHOPS & COMPETITIONS',
    events_title: 'Workshops, Hackathons & Lab Moments',
    events_subtitle:
      'From hands-on Arduino bootcamps and Linux install fests to robotics competitions and live demo days.',
    events_empty_title: 'Events Hall Ready for Real Activities',
    events_empty_desc:
      'Upcoming workshops, trainings, competitions, photos, and videos published by the club admin will appear here and inside Event Mode.',
    join_kicker: '07 — COMMAND UPLINK // JOIN THE UNIVERSE',
    join_title: 'Step Inside the Laboratory',
    join_subtitle:
      'Submit your application directly to the Wardenclyffe leadership team or connect with our lab coordinators.',
    uplink_open: 'UPLINK CHANNEL OPEN',
    join_card_title: 'Build Real Hardware & Software With Us',
    join_card_desc:
      'Whether you are soldering your first microcontroller circuit, training neural networks, automating Linux nodes, or designing autonomous rovers — there is a workbench waiting for you.',
    email_label: 'EMAIL:',
    location_label: 'LAB LOCATION:',
    form_name: 'Full Name *',
    form_email: 'Email Address *',
    form_level: 'Academic Level / Major',
    form_domain: 'Primary Domain Interest *',
    form_skills: 'Skills or Tools You Know (optional)',
    form_motivation: 'Why do you want to join Wardenclyffe? *',
    ph_name: 'Your full name',
    ph_email: 'you@university.edu',
    ph_level: 'e.g. Computer Science / Electronics',
    ph_skills: 'e.g. C++, Python, KiCad, Linux, Soldering',
    ph_motivation: 'Tell us what you want to learn, build, or experiment with in the lab...',
    form_submit: 'Transmit Join Request',
    form_synced: 'Synced to Wardenclyffe Admin Console',
    form_sending: 'Transmitting application to Wardenclyffe Command...',
    form_sent: 'Request received! Your application is now visible in the Wardenclyffe Admin Console.',
    form_error: 'Transmission failed:',
    event_live_display: 'WARDENCLYFFE // LIVE AUDIENCE DISPLAY',
    event_mode_title: 'EVENT PRESENTATION MODE',
    event_overview_kicker: 'WARDENCLYFFE // LIVE CLUB OVERVIEW',
    event_lab_kicker: 'INNOVATION LAB',
    event_act_kicker: 'EVENT & ACTIVITY',
    event_slide_label: 'SLIDE',
    event_stats_line: '{m} Members • {p} Projects • {e} Events • 7 Tech Domains',
    event_status_prefix: 'Status:',
    pause_cycle: 'Pause Auto-Cycle',
    resume_cycle: 'Resume Auto-Cycle',
    fullscreen_btn: 'Fullscreen',
    exit_event_btn: 'Exit Event Mode',
    prev_slide: 'Previous',
    next_slide: 'Next Slide',
    cat_Workshop: 'Workshop',
    cat_Competition: 'Competition',
    cat_Training: 'Training',
    cat_Event: 'Event',
    status_Active: 'Active',
    status_Prototype: 'Prototype',
    status_Deployed: 'Deployed',
    status_Research: 'Research',
  },
  ar: {
    page_title: 'WARDENCLYFFE — الكون الرقمي',
    default_tagline: 'الكون الرقمي',
    default_slogan_1: 'استكشف. تعلّم. ابتكر.',
    default_slogan_2: 'فكّر أبعد. ابنِ أبعد.',
    default_about_title: 'عالم من العلوم والتكنولوجيا والابتكار',
    default_about_desc:
      'نادي WARDENCLYFFE هو نادٍ علمي وتقني يجمع الطلبة الشغوفين بالإلكترونيات، الأردوينو، البرمجة، لينكس، الذكاء الاصطناعي، الروبوتيك، والابتكار. يوفّر مختبرنا مساحة تعاونية حقيقية للتعلّم والتجريب وبناء مشاريع عملية.',
    default_mission:
      'تمكين الطلبة من استكشاف العلوم والهندسة عبر الورشات التطبيقية، التعاون الجماعي، والمشاريع التقنية الحقيقية.',
    default_vision:
      'بناء مجتمع ابتكار رائد تتحول فيه الأفكار والفضول العلمي إلى عتاد وبرمجيات وأثر ملموس.',
    default_values: ['استكشف', 'تعلّم', 'ابتكر', 'الفضول العلمي', 'الهندسة التعاونية'],
    default_location: 'المقر الرئيسي لنادي WARDENCLYFFE',
    sync_supabase: 'تزامن سحابي عبر Supabase',
    sync_local: 'التزامن المحلي نشط',
    nav_0: '01 البوابة',
    nav_1: '02 عن النادي',
    nav_2: '03 المجالات',
    nav_3: '04 الأعضاء',
    nav_4: '05 الابتكار',
    nav_5: '06 الفعاليات',
    nav_6: '07 انضم إلينا',
    rail_0: '01 — بوابة الدخول',
    rail_1: '02 — الردهة المركزية',
    rail_2: '03 — المجالات السبعة',
    rail_3: '04 — غرفة الأعضاء',
    rail_4: '05 — مختبر الابتكار',
    rail_5: '06 — قاعة الفعاليات',
    rail_6: '07 — طلب الانضمام',
    chamber_0: 'الغرفة 01 // بوابة الدخول الرقمية',
    chamber_1: 'الغرفة 02 // الردهة المركزية والباحث الرقمي',
    chamber_2: 'الغرفة 03 // مصفوفة المجالات السبعة',
    chamber_3: 'الغرفة 04 // غرفة الأعضاء (شخصيات 3D)',
    chamber_4: 'الغرفة 05 // مختبر الابتكار وبرج تسلا',
    chamber_5: 'الغرفة 06 // قاعة الفعاليات والعروض',
    chamber_6: 'الغرفة 07 // بوابة الانضمام والتواصل',
    sound_on: 'الصوت مفعّل',
    sound_off: 'الصوت مكتوم',
    event_mode: 'وضع العرض',
    hero_badge: 'مختبر WARDENCLYFFE الرقمي // القطاع 01',
    enter_btn: 'ادخل إلى التجربة',
    launch_event_btn: 'تشغيل وضع العرض',
    about_kicker: '02 — الردهة المركزية // عن WARDENCLYFFE',
    about_subtitle:
      'داخل ردهة المختبر المستقبلي، يتابع الباحث الرقمي القياسات الحية لكل تجربة وورشة ونموذج أولي يبنيه أعضاء النادي.',
    mission_title: 'رسالتنا',
    vision_title: 'رؤيتنا',
    values_title: 'قيم المختبر الأساسية',
    avatar_online: 'الباحث الرقمي متصل',
    atrium_unit: 'وحدة الردهة 3D',
    avatar_desc:
      'حرّك مؤشر الماوس داخل الشاشة — يتتبع المتخصص الثلاثي الأبعاد موقعك لحظياً أثناء مراقبة وحدات المختبر.',
    stat_members: 'الأعضاء النشطون',
    stat_projects: 'مشاريع المختبر',
    stat_events: 'الفعاليات والورشات',
    stat_domains: 'المجالات التقنية',
    universe_kicker: '03 — مصفوفة المجالات // عالمنا',
    universe_title: 'الأركان السبعة لنادي Wardenclyffe',
    universe_subtitle:
      'اختر أي قطاع تقني أدناه لاستكشاف مجسّمه ثلاثي الأبعاد وأدواته ومسارات البحث والتطبيق.',
    active_node: 'القطاع النشط',
    lab_stack: 'الأدوات والتقنيات',
    members_kicker: '04 — غرفة الأعضاء // الفريق',
    members_title: 'المهندسون والمبتكرون والباحثون',
    members_subtitle:
      'أعضاء النادي الحقيقيون الذين يقودون مشاريع الإلكترونيات والروبوتيك والذكاء الاصطناعي ولينكس. الأعضاء الأساسيون يظهرون كشخصيات 3D واقعية داخل المختبر.',
    members_empty_title: 'قائمة الأعضاء جاهزة للبيانات الحقيقية',
    members_empty_desc:
      'لا توجد أي بيانات مزيفة. يقوم مسؤولو النادي بإضافة الأعضاء الحقيقيين واختيار الجنس وتفعيل الشخصية ثلاثية الأبعاد من موقع الإدارة المستقل.',
    core_badge: 'عضو أساسي 3D',
    gender_male: 'ذكر',
    gender_female: 'أنثى',
    filter_all: 'الكل',
    innovation_kicker: '05 — مختبر الابتكار // المشاريع والتجارب',
    innovation_title: 'النماذج الأولية والتجارب التقنية',
    innovation_subtitle:
      'افتح أي مشروع لاستعراض تفاصيله الهندسية والتقنيات المستخدمة وقائد الفريق والوسائط.',
    projects_empty_title: 'مختبر الابتكار بانتظار المشاريع الحقيقية',
    projects_empty_desc:
      'ستظهر هنا المشاريع والتجارب التقنية الحقيقية فور نشرها من موقع الإدارة.',
    inspect_btn: 'استعراض التفاصيل',
    modal_lead: 'قائد المشروع:',
    modal_stack: 'التقنيات والعتاد المستخدم',
    modal_open_link: 'فتح رابط المشروع',
    events_kicker: '06 — قاعة الفعاليات // الورشات والمسابقات',
    events_title: 'الورشات، المسابقات ولحظات النادي',
    events_subtitle:
      'من تدريبات Arduino وLinux العملية إلى تحديات الروبوتيك وأيام العرض الحية.',
    events_empty_title: 'قاعة الفعاليات جاهزة للأنشطة الحقيقية',
    events_empty_desc:
      'ستظهر هنا الورشات والتدريبات والصور والفيديوهات الحقيقية فور نشرها من موقع الإدارة.',
    join_kicker: '07 — بوابة الاتصال // انضم إلى العالم الرقمي',
    join_title: 'ادخل إلى مختبر Wardenclyffe',
    join_subtitle:
      'أرسل طلب انضمامك مباشرة إلى فريق قيادة النادي أو تواصل مع منسقي المختبر.',
    uplink_open: 'قناة الانضمام مفتوحة',
    join_card_title: 'اصنع مشاريع حقيقية في العتاد والبرمجيات معنا',
    join_card_desc:
      'سواء كنت تبرمج أول متحكم دقيق، تدرّب نماذج ذكاء اصطناعي، تدير خوادم لينكس، أو تبني روبوتات ذاتية القيادة — مكانك في المختبر بانتظارك.',
    email_label: 'البريد الإلكتروني:',
    location_label: 'مقر المختبر:',
    form_name: 'الاسم الكامل *',
    form_email: 'البريد الإلكتروني *',
    form_level: 'المستوى الدراسي / التخصص',
    form_domain: 'المجال الأساسي المفضل *',
    form_skills: 'المهارات أو الأدوات التي تتقنها (اختياري)',
    form_motivation: 'لماذا تريد الانضمام إلى نادي Wardenclyffe؟ *',
    ph_name: 'أدخل اسمك الكامل',
    ph_email: 'example@university.edu',
    ph_level: 'مثال: إعلام آلي / إلكترونيات',
    ph_skills: 'مثال: C++, Python, KiCad, Linux, اللحام',
    ph_motivation: 'أخبرنا بما تريد تعلّمه أو بناؤه أو تجربته داخل المختبر...',
    form_submit: 'إرسال طلب الانضمام',
    form_synced: 'متصل مباشرة بموقع إدارة Wardenclyffe',
    form_sending: 'جاري إرسال طلبك إلى إدارة Wardenclyffe...',
    form_sent: 'تم استلام طلبك بنجاح! سيظهر الآن في لوحة الإدارة.',
    form_error: 'فشل الإرسال:',
    event_live_display: 'WARDENCLYFFE // شاشة العرض للجمهور',
    event_mode_title: 'وضع العرض التقديمي للفعاليات',
    event_overview_kicker: 'WARDENCLYFFE // نظرة عامة حية على النادي',
    event_lab_kicker: 'مختبر الابتكار',
    event_act_kicker: 'فعالية ونشاط',
    event_slide_label: 'الشريحة',
    event_stats_line: '{m} عضو • {p} مشروع • {e} فعالية • 7 مجالات تقنية',
    event_status_prefix: 'الحالة:',
    pause_cycle: 'إيقاف التبديل التلقائي',
    resume_cycle: 'استئناف التبديل',
    fullscreen_btn: 'ملء الشاشة',
    exit_event_btn: 'إغلاق وضع العرض',
    prev_slide: 'السابق',
    next_slide: 'الشريحة التالية',
    cat_Workshop: 'ورشة عمل',
    cat_Competition: 'مسابقة',
    cat_Training: 'تدريب',
    cat_Event: 'فعالية',
    status_Active: 'نشط',
    status_Prototype: 'نموذج أولي',
    status_Deployed: 'منشور',
    status_Research: 'قيد البحث',
  },
  fr: {
    page_title: 'WARDENCLYFFE — L’UNIVERS NUMÉRIQUE',
    default_tagline: 'L’UNIVERS NUMÉRIQUE',
    default_slogan_1: 'Explorer. Apprendre. Innover.',
    default_slogan_2: 'Penser Plus Loin. Construire Plus Loin.',
    default_about_title: 'Un Univers de Science, Technologie & Innovation',
    default_about_desc:
      'WARDENCLYFFE CLUB est un club scientifique et technologique réunissant des étudiants passionnés par l’électronique, Arduino, la programmation, Linux, l’intelligence artificielle, la robotique et l’innovation. Notre laboratoire est un véritable espace collaboratif pour apprendre, expérimenter et concrétiser des projets.',
    default_mission:
      'Donner aux étudiants les moyens d’explorer la science et l’ingénierie à travers des ateliers pratiques, l’entraide et des projets techniques concrets.',
    default_vision:
      'Bâtir une communauté d’innovation où la curiosité devient du matériel, du logiciel et un impact scientifique réel.',
    default_values: ['Explorer', 'Apprendre', 'Innover', 'Curiosité Scientifique', 'Ingénierie Collaborative'],
    default_location: 'Siège du Club WARDENCLYFFE',
    sync_supabase: 'SYNCHRO SUPABASE EN DIRECT',
    sync_local: 'SYNCHRO LOCALE ACTIVE',
    nav_0: '01 Entrée',
    nav_1: '02 À propos',
    nav_2: '03 Univers',
    nav_3: '04 Membres',
    nav_4: '05 Innovation',
    nav_5: '06 Événements',
    nav_6: '07 Rejoindre',
    rail_0: '01 — Portail d’entrée',
    rail_1: '02 — Atrium Central',
    rail_2: '03 — Matrice des 7 Domaines',
    rail_3: '04 — Salle des Membres',
    rail_4: '05 — Labo Innovation',
    rail_5: '06 — Hall Événements',
    rail_6: '07 — Adhésion',
    chamber_0: 'SALLE 01 // PORTAIL D’ENTRÉE',
    chamber_1: 'SALLE 02 // ATRIUM CENTRAL & UNITÉ LABO',
    chamber_2: 'SALLE 03 // MATRICE DES 7 DOMAINES',
    chamber_3: 'SALLE 04 // SALLE DES MEMBRES (AVATARS 3D)',
    chamber_4: 'SALLE 05 // LABO INNOVATION & TOUR TESLA',
    chamber_5: 'SALLE 06 // HALL DES ÉVÉNEMENTS',
    chamber_6: 'SALLE 07 // LIAISON D’ADHÉSION',
    sound_on: 'Son Activé',
    sound_off: 'Son Coupé',
    event_mode: 'Mode Événement',
    hero_badge: 'LABORATOIRE NUMÉRIQUE WARDENCLYFFE // SECTEUR 01',
    enter_btn: "ENTRER DANS L'EXPÉRIENCE",
    launch_event_btn: 'LANCER MODE ÉVÉNEMENT',
    about_kicker: '02 — ATRIUM CENTRAL // À PROPOS DE WARDENCLYFFE',
    about_subtitle:
      'Au cœur de notre laboratoire futuriste, notre chercheur numérique suit en direct chaque expérience, atelier et prototype conçu par les membres du club.',
    mission_title: 'Notre Mission',
    vision_title: 'Notre Vision',
    values_title: 'VALEURS DU LABORATOIRE',
    avatar_online: 'AVATAR LAB EN LIGNE',
    atrium_unit: 'UNITÉ ATRIUM 3D',
    avatar_desc:
      'Déplacez votre curseur sur la scène — notre spécialiste 3D articulé suit votre position en temps réel tout en supervisant les modules du laboratoire.',
    stat_members: 'Membres Actifs',
    stat_projects: 'Projets Lab',
    stat_events: 'Événements & Ateliers',
    stat_domains: 'Domaines Tech',
    universe_kicker: '03 — MATRICE DES DOMAINES // NOTRE UNIVERS',
    universe_title: 'Les Sept Piliers de Wardenclyffe',
    universe_subtitle:
      'Sélectionnez un secteur technologique ci-dessous pour explorer son hologramme 3D, ses outils et ses axes de recherche.',
    active_node: 'NŒUD ACTIF',
    lab_stack: 'OUTILS & INSTRUMENTS',
    members_kicker: '04 — SALLE DES MEMBRES // L’ÉQUIPE',
    members_title: 'Ingénieurs, Créateurs & Chercheurs',
    members_subtitle:
      'Les vrais membres du club qui animent nos bancs électroniques, serveurs Linux, robots et projets IA. Les membres clés apparaissent comme avatars humains 3D dans le labo.',
    members_empty_title: 'Annuaire prêt pour les vrais profils',
    members_empty_desc:
      'Aucun profil fictif n’est affiché. Les administrateurs ajoutent les vrais membres (avec choix du genre et avatar 3D) depuis le site d’administration dédié.',
    core_badge: 'Membre Clé 3D',
    gender_male: 'Homme',
    gender_female: 'Femme',
    filter_all: 'Tous',
    innovation_kicker: '05 — LABO INNOVATION // EXPÉRIENCES & PROJETS',
    innovation_title: 'Prototypes & Expériences Techniques',
    innovation_subtitle:
      'Ouvrez chaque dossier pour consulter les spécifications techniques, les technologies utilisées et les médias.',
    projects_empty_title: 'Labo Innovation en attente de vrais projets',
    projects_empty_desc:
      'Les prototypes réels, circuits, robots et expériences publiés depuis le site d’administration apparaîtront ici.',
    inspect_btn: 'Inspecter le Projet',
    modal_lead: 'Responsable :',
    modal_stack: 'TECHNOLOGIES & MATÉRIEL',
    modal_open_link: 'Ouvrir le Lien du Projet',
    events_kicker: '06 — HALL ÉVÉNEMENTS // ATELIERS & COMPÉTITIONS',
    events_title: 'Ateliers, Compétitions & Moments du Club',
    events_subtitle:
      'Des bootcamps Arduino et install-fests Linux aux défis robotiques et journées de démonstration.',
    events_empty_title: 'Hall Événements prêt pour les vraies activités',
    events_empty_desc:
      'Les ateliers, formations, compétitions, photos et vidéos publiés par l’administrateur apparaîtront ici et dans le Mode Événement.',
    join_kicker: '07 — LIAISON QUANTIQUE // REJOINDRE L’UNIVERS',
    join_title: 'Entrez dans le Laboratoire',
    join_subtitle:
      'Envoyez votre candidature directement à l’équipe dirigeante de Wardenclyffe ou contactez nos coordinateurs.',
    uplink_open: 'CANAL D’ADHÉSION OUVERT',
    join_card_title: 'Construisez du Matériel et du Logiciel Réels avec Nous',
    join_card_desc:
      'Que vous soudiez votre premier microcontrôleur, entraîniez des réseaux neuronaux, administriez Linux ou conceviez des robots autonomes — un poste de travail vous attend.',
    email_label: 'E-MAIL :',
    location_label: 'LIEU DU LABO :',
    form_name: 'Nom Complet *',
    form_email: 'Adresse E-mail *',
    form_level: 'Niveau Académique / Filière',
    form_domain: 'Domaine Principal *',
    form_skills: 'Compétences ou Outils maîtrisés (optionnel)',
    form_motivation: 'Pourquoi souhaitez-vous rejoindre Wardenclyffe ? *',
    ph_name: 'Votre nom complet',
    ph_email: 'vous@universite.edu',
    ph_level: 'ex. Informatique / Électronique',
    ph_skills: 'ex. C++, Python, KiCad, Linux, Soudure',
    ph_motivation: 'Expliquez-nous ce que vous souhaitez apprendre, construire ou expérimenter...',
    form_submit: 'Envoyer la Candidature',
    form_synced: 'Synchronisé avec le site Admin Wardenclyffe',
    form_sending: 'Transmission de la candidature vers la commande Wardenclyffe...',
    form_sent: 'Demande reçue ! Votre candidature est visible dans la console d’administration.',
    form_error: 'Échec de la transmission :',
    event_live_display: 'WARDENCLYFFE // AFFICHAGE PUBLIC EN DIRECT',
    event_mode_title: 'MODE PRÉSENTATION ÉVÉNEMENT',
    event_overview_kicker: 'WARDENCLYFFE // APERÇU EN DIRECT DU CLUB',
    event_lab_kicker: 'LABO INNOVATION',
    event_act_kicker: 'ÉVÉNEMENT & ACTIVITÉ',
    event_slide_label: 'DIAPO',
    event_stats_line: '{m} Membres • {p} Projets • {e} Événements • 7 Domaines Tech',
    event_status_prefix: 'Statut :',
    pause_cycle: 'Pause Défilement',
    resume_cycle: 'Reprendre Défilement',
    fullscreen_btn: 'Plein Écran',
    exit_event_btn: 'Quitter Mode Événement',
    prev_slide: 'Précédent',
    next_slide: 'Diapositive Suivante',
    cat_Workshop: 'Atelier',
    cat_Competition: 'Compétition',
    cat_Training: 'Formation',
    cat_Event: 'Événement',
    status_Active: 'Actif',
    status_Prototype: 'Prototype',
    status_Deployed: 'Déployé',
    status_Research: 'Recherche',
  },
};

export function t(lang, key) {
  return TRANSLATIONS[lang]?.[key] ?? TRANSLATIONS.en[key] ?? key;
}

export function getDomainCopy(lang, domainId) {
  return DOMAIN_LOCALIZED[lang]?.[domainId] || DOMAIN_LOCALIZED.en[domainId];
}
