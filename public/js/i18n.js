(function () {
  const translations = {
    en: {
      metaTitle: 'Nur Abdullah Kholiq — Clinical Pharmacy & Digital Creative Portfolio',
      metaDescription: 'Portfolio of Nur Abdullah Kholiq — Clinical Pharmacy undergraduate (STIKes WDH), Digital Content Creator, Property Live Host, and Health Web App Builder.',
      'nav.about': 'Profile',
      'nav.skills': 'Capabilities',
      'nav.works': 'Works',
      'nav.timeline': 'Experience',
      'nav.contact': 'Contact',
      'nav.cta': 'Get in touch →',
      'hero.avail': 'Open for Pharmacy, Live Host & Web Roles',
      'hero.kicker': 'Clinical Pharmacy · Digital Creative · Web Apps',
      'hero.title': 'Clinical precision <span class="serif-accent">meets</span><br />digital craft.',
      'hero.lead': 'Clinical & Community Pharmacy undergraduate at STIKes WDH with hands-on dispensary experience (ATTK), digital creative production at Apotek LakuFarma, property live hosting, and interactive health web applications.',
      'hero.ctaWorks': 'Explore Works →',
      'hero.ctaCv': 'Download CV (PDF) ↓',
      'hero.ctaReel': 'Motion Showreel',
      'hero.ctaQr': 'Quick QR',
      'm.1.label': 'IG Educational Posts',
      'm.2.label': 'Health Web Apps',
      'm.3.label': 'Visual Literature Works',
      'm.4.label': 'B.Pharm Clinical Pharmacy',
      'about.kicker': 'Profile & Positioning',
      'about.headline': 'Pharmacist. <span class="serif-accent">Visual Creator.</span> Web Builder.',
      'about.sub': 'Bridging pharmaceutical rigor with warm, accessible digital storytelling and interactive patient education tools.',
      'about.body': 'Final-year Clinical & Community Pharmacy undergraduate at STIKes Widya Dharma Husada (Class President) and SMK Letris 2 Pharmacy alumnus. Experienced as a Pharmacy Technical Assistant (ATTK) and Content Creator at Apotek LakuFarma, Property Live Streaming Host at Winfield BSD, and builder of health education web platforms.',
      'about.captionRole': 'B.Pharm · STIKes WDH (2023—2027)',
      'about.cta': 'View Experience Timeline →',
      'about.ctaCert': 'Pharmacy Licenses ↓',
      'hrd.1.k': 'Target Roles',
      'hrd.1.v': 'Pharmacy ATTK · Health Educator · Live Host · Web Builder',
      'hrd.2.k': 'Verified Core Skills',
      'hrd.2.v': 'Dispensing & PIO · Canva & CapCut · Marketplace · Web UI',
      'hrd.3.k': 'Location & Readiness',
      'hrd.3.v': 'South Tangerang · B.Pharm (2027) · Ready to Contribute',
      'cap.1.t': 'Pharmaceutical Care',
      'cap.1.d': 'Prescription dispensing, compounding accuracy, patient PIO counseling, and stock administration (LakuFarma & Granada).',
      'cap.1.b1': 'Dispensing',
      'cap.1.b2': 'PIO Counseling',
      'cap.1.b3': 'FIFO / FEFO',
      'cap.1.f': 'Clinical · PIO',
      'cap.2.t': 'Health Web Apps',
      'cap.2.d': 'Designed and built Ruang Obat, TENSI CARE hypertension care, and Kalarma Village interactive web game.',
      'cap.2.f': '3 Active Apps',
      'cap.3.t': 'Visual & E-Commerce',
      'cap.3.d': 'Canva & CapCut short-form production for @lakufarma (99+ posts) alongside 3-marketplace storefronts.',
      'cap.3.b3': '3 Marketplaces',
      'cap.3.f': 'Canva · CapCut',
      'cap.4.t': 'Live Host & Leadership',
      'cap.4.d': 'Property Live Streaming Host at Winfield BSD, B.Pharm Class President & 31 works at @breatodox_.',
      'cap.4.b2': 'Class President',
      'cap.4.f': 'Public Speaking',
      'dark.kicker': 'Behind the Works',
      'dark.title': 'From Dispensary <span class="serif-accent">to Digital Screen</span>',
      'dark.lead': 'Every project stems from hands-on pharmacy practice, expressive visual storytelling, and empathetic patient education.',
      'dark.pt1': 'Accuracy in prescription preparation and clear Medication Information Services (PIO).',
      'dark.pt2': 'Turning complex clinical topics into visual stories and interactive web tools.',
      'dark.pt3': 'Confident on-camera communication for live property broadcasts and health campaigns.',
      'dark.cta': 'Inspect Live Works →',
      'dark.ctaReel': 'Watch Motion Showreel',
      'dark.stageTag': 'CLINICAL PRACTICE · HEALTH DESIGN',
      'fc.flipBtn': 'View Details ↻',
      'fc.backBtn': 'Back ↺',
      'fc.1.meta': '01 · Clinical Pharmacy',
      'fc.1.title': 'Pharmacy Practice & PIO',
      'fc.1.front': 'Prescription dispensing, compounding accuracy, and structured patient guidance.',
      'fc.1.p1': 'ATTK at Apotek LakuFarma (6 months): prescription fulfillment, compounding, and stock control.',
      'fc.1.p2': 'Pharmacy Assistant Intern at Apotek Granada under direct pharmacist supervision.',
      'fc.1.p3': 'Medicine Information Services (PIO) guiding safe daily patient medication use.',
      'fc.1.foot': 'ATTK · Dispensing · PIO',
      'fc.2.meta': '02 · Creative & Broadcast',
      'fc.2.title': 'Digital Content & Live Host',
      'fc.2.front': 'Educational Canva/CapCut campaigns, e-commerce ops, and live property broadcasts.',
      'fc.2.p1': 'Content Creator at Apotek LakuFarma (9 months): 99+ IG posts & educational TikTok videos.',
      'fc.2.p2': 'Operated pharmacy online storefronts across TikTok Shop, Shopee, and Tokopedia.',
      'fc.2.p3': 'Property Live Streaming Host for PT Analis Properti Indonesia (Winfield BSD).',
      'fc.2.foot': 'Canva · CapCut · Live Host',
      'fc.3.meta': '03 · Health Web Apps',
      'fc.3.title': 'Web Apps & Educational Game',
      'fc.3.front': 'Designed and shipped Ruang Obat, TENSI CARE, and Kalarma Village.',
      'fc.3.p1': 'Ruang Obat: 6-point official medication label checker, 3D studio & DAGUSIBU quiz.',
      'fc.3.p2': 'TENSI CARE: 6 hypertension modules, 6+ drug classes & Kemenkes/PERHI/WHO guides.',
      'fc.3.p3': 'Kalarma Village: cozy apothecary web adventure with XP progression and ambient audio.',
      'fc.3.foot': '3 Interactive Prototypes',
      'proj.kicker': 'Selected Portfolio',
      'proj.title': 'Latest Projects <span class="serif-accent">&amp; Live Proofs</span>',
      'proj.lead': 'Click any card to inspect full UI screenshots, role details, and live interactive links.',
      'proj.note': 'Educational prototypes — Ruang Obat, TENSI CARE, and Kalarma Village are interactive patient-literacy web applications grounded in BPOM, Kemenkes RI, PERHI, and WHO references.',
      'filter.featured': 'Featured Works (4)',
      'filter.web': 'Web Apps (3)',
      'filter.proofs': 'Social & Archive Proofs (5)',
      'proj.1.meta': 'Web App · Clinical Pharmacy',
      'proj.1.desc': '6-point medication label checker, 3D packaging studio, digital medicine cabinet, and DAGUSIBU quizzes.',
      'proj.2.meta': 'Web App · Hypertension Care',
      'proj.2.desc': '6 hypertension modules, guides to 6+ antihypertensive drug classes, and blood pressure monitoring.',
      'proj.3.meta': 'Web Game · Cozy Fantasy',
      'proj.3.desc': 'Cozy fantasy apothecary village adventure web game with character selection and XP progression.',
      'proj.4.meta': 'Social Media · Medical Literature',
      'proj.4.desc': 'Apotek LakuFarma visual campaigns (IG & TikTok) alongside medical storytelling at @breatodox_.',
      'proof.1.meta': 'Instagram Proof · @lakufarma',
      'proof.1.desc': '99+ pharmacy education posts and health campaign visuals managed at Apotek LakuFarma.',
      'proof.2.meta': 'Short Video Proof · TikTok',
      'proof.2.desc': '5.2K+ likes across short-form pharmacy education videos and TikTok Shop.',
      'proof.3.meta': 'Creative Archive · @breatodox_',
      'proof.3.desc': '31 medical-literature & editorial typography works.',
      'proof.4.meta': 'Photography · @nurabdullahkholiq_',
      'proof.4.desc': 'Nature photography journal and verified Shutterstock contributor portfolio.',
      'proof.5.meta': 'Design Archive · Collage',
      'proof.5.desc': 'Original design and photography collage preserved from the portfolio repository.',
      'card.view': 'Inspect →',
      'tl.kicker': 'Education & Career',
      'tl.title': 'Experience Timeline',
      'tl.lead': 'Select any milestone to expand responsibilities and supporting visual documentation.',
      'tl.1.tag': 'Higher Education · South Tangerang',
      'tl.1.title': 'STIKes Widya Dharma Husada — B.Pharm & Class President',
      'tl.1.sub': 'Building pharmacy web apps alongside academic leadership.',
      'tl.1.b1': 'Serving as Class President in S1 Clinical & Community Pharmacy (expected graduation 2027).',
      'tl.1.b2': 'Designed and built web-based patient education prototypes Ruang Obat and TENSI CARE.',
      'tl.2.tag': 'Property Broadcasting · Winfield',
      'tl.2.title': 'Live Streaming Host — PT Analis Properti Indonesia',
      'tl.2.sub': 'Interactive live property marketing across BSD City & Park Serpong.',
      'tl.2.b1': 'Scripted and hosted live broadcasts presenting strategic residential properties.',
      'tl.2.b2': 'Handled real-time buyer Q&A to drive qualified leads.',
      'tl.3.tag': 'Digital & E-Commerce · 9 Months',
      'tl.3.title': 'Content Creator & Social Media Manager — Apotek LakuFarma',
      'tl.3.sub': 'Canva/CapCut production and 3-marketplace storefront management.',
      'tl.3.b1': 'Managed Instagram @lakufarma (99+ posts) and TikTok @lakufarmaa reaching tens of thousands of views.',
      'tl.3.b2': 'Operated pharmacy storefronts on TikTok Shop, Shopee, and Tokopedia.',
      'tl.4.tag': 'Pharmacy Operations · 6 Months',
      'tl.4.title': 'Pharmacy Technical Assistant (ATTK) — Apotek LakuFarma',
      'tl.4.sub': 'Prescription dispensing, compounding, PIO counseling & inventory.',
      'tl.4.b1': 'Prepared prescriptions accurately and delivered Medicine Information Services (PIO).',
      'tl.4.b2': 'Handled inventory receiving, stock tracking, and daily sales administration.',
      'tl.5.tag': 'Foundation & Hospitality',
      'tl.5.title': 'SMK Letris 2 Pharmacy · Apotek Granada Intern · Orbit Brasserie',
      'tl.5.sub': 'Vocational pharmacy training and fast-paced hospitality service.',
      'tl.5.b1': 'Graduated SMK Letris 2 Pharmacy (2020—2023) with Apotek Granada internship (2022).',
      'tl.5.b2': 'Food & Beverage Server at Orbit Brasserie (2023), sharpening agile customer service.',
      'cert.kicker': 'Pharmacy Certifications & Licenses',
      'cert.title': 'Diplomas, Certificates <span class="serif-accent">&amp; Official Credentials</span>',
      'cert.sub': 'Verified pharmaceutical qualifications spanning vocational pharmacy graduation, pharmacist-supervised dispensary practice, and active Clinical Pharmacy undergraduate study.',
      'cert.1.issuer': 'SMK Letris 2 Indonesia · Pharmacy Dept',
      'cert.1.title': 'Vocational Pharmacy Diploma & ATTK Competency',
      'cert.1.status': 'Certified',
      'cert.1.desc': 'Vocational pharmaceutical qualification covering foundational compounding techniques, prescription reading, pharmacology basics, and dispensary stock administration.',
      'cert.1.scope': 'ATTK Core Competency',
      'cert.2.issuer': 'Apotek Granada · Pharmacist Supervised',
      'cert.2.title': 'Community Pharmacy Industrial Internship Certificate',
      'cert.2.desc': 'Completed supervised community dispensary internship covering prescription fulfillment, drug class storage organization, and pharmacy documentation.',
      'cert.2.status': 'Verified',
      'cert.2.scope': 'Dispensary Internship',
      'cert.3.issuer': 'Apotek LakuFarma · South Tangerang',
      'cert.3.title': 'Verified Clinical ATTK Service Record',
      'cert.3.status': 'Field Verified',
      'cert.3.desc': '6 months of hands-on pharmacy assistant service handling prescription dispensing, compounding, Medicine Information Services (PIO), and FIFO/FEFO stock control.',
      'cert.3.scope': 'Dispensing · PIO · FIFO/FEFO',
      'cert.3.year': '6 Months Practice',
      'cert.4.issuer': 'STIKes Widya Dharma Husada · B.Pharm',
      'cert.4.title': 'Clinical & Community Pharmacy Undergraduate Track',
      'cert.4.status': 'Active Study',
      'cert.4.desc': 'Active B.Pharm Clinical & Community Pharmacy student (Class President) aligned with Kemenkes RI, BPOM labeling, and DAGUSIBU standards toward Pharmacist licensure.',
      'cert.4.scope': 'B.Pharm · Pre-Pharmacist Track',
      'cert.stdLabel': 'Clinical Compliance Standards',
      'cert.stdList': 'Kemenkes RI Guidelines · BPOM Labeling · DAGUSIBU Protocol · FIFO / FEFO Control · Pharmacist Supervision',
      'cert.note': 'HRD Scope Note: All prescription dispensing and Medication Information Services (PIO) are performed strictly within Vocational Pharmacy Technical Assistant (ATTK) authority under the direct supervision of the Responsible Pharmacist (APJ), while advancing toward B.Pharm & Pharmacist licensure.',
      'contact.kicker': 'Connect & Collaborate',
      'contact.title': 'Have a project or <span class="serif-accent">collaboration?</span>',
      'contact.lead': 'Available for clinical pharmacy roles, digital health education, live hosting, and web prototyping.',
      'contact.directKicker': 'Direct Channels & CV',
      'contact.copy': 'Copy',
      'contact.share': 'Share Link',
      'contact.previewCv': 'Preview CV',
      'contact.qrBtn': 'Quick QR',
      'contact.printCv': 'Print Page',
      'cv.modalTitle': 'Curriculum Vitae — A4 Executive',
      'cv.modalPrint': 'Print / Save PDF',
      'qr.modalTitle': 'Quick QR Shortcuts',
      'qr.genLead': 'Choose a shortcut destination for visitors to scan with their phone camera or download as PNG.',
      'qr.p.portfolio': 'Main Portfolio',
      'qr.p.cv': 'Download CV (PDF)',
      'qr.p.wa': 'WhatsApp Chat',
      'qr.p.reel': 'Motion Showreel',
      'qr.p.ruangObat': 'Ruang Obat App',
      'qr.p.linkedin': 'LinkedIn Profile',
      'qr.downloadPng': 'Download QR (PNG) ↓',
      'qr.copyUrl': 'Copy Link',
      'qr.openTarget': 'Open Target ↗',
      'qr.scanCaption': 'Point your phone camera at the QR code for instant access',
      'contact.formKicker': 'Quick Inquiry Composer',
      'contact.formName': 'Your Name / Organization',
      'contact.formNamePh': 'e.g. Pharmacy HR / Creative Studio',
      'contact.formTopic': 'Collaboration Topic',
      'contact.topic.pharmacy': 'Clinical Pharmacy / ATTK',
      'contact.topic.content': 'Health Content & Social Media',
      'contact.topic.host': 'Live Streaming Host',
      'contact.topic.web': 'Health Web App Prototype',
      'contact.formMsg': 'Brief Message',
      'contact.formMsgPh': 'Share the role, project scope, or timeline...',
      'contact.sendWa': 'Send via WhatsApp →',
      'contact.sendEmail': 'Send via Email →',
      'cred.1.tag': 'University',
      'cred.1.sub': 'S1 Clinical Pharmacy (2023—2027) · Class President',
      'cred.2.tag': 'Apotek LakuFarma',
      'cred.3.tag': 'Creative Studio',
      'cred.4.tag': 'Core Stack',
      'cred.4.sub': 'Health Education & AI Prototyping',
      'closing.title': 'Ready to Build <span class="serif-accent">Meaningful Collaboration?</span>',
      'closing.sub': 'From pharmacy dispensary precision to expressive digital health storytelling.',
      'closing.cta': 'Start a Conversation →',
      'modal.open': 'Open Project',
      'modal.artMode': 'UI / Showcase',
      'modal.proofMode': 'Social Proof',
      'showreel.kicker': 'Remotion Motion Showreel · 48kHz SFX',
      'showreel.title': 'Minimalist Upgrades &amp; QR Outro Showcase (26s)',
      'showreel.desc': 'Authentic lab-coat portrait &amp; Celestial particles, rotating Greek Hygieia Chalice, micro-animations &amp; formal CV photo, Obsidian↔Alabaster switch, motion SFX &amp; final QR barcode.',
      'showreel.download': 'Download MP4 ↓',
      'showreel.room': 'Screening Room ↗',
    },
  };

  window.PortfolioI18n = {
    current: 'id',
    origHTML: new Map(),
    origPlaceholder: new Map(),
    defaultMetaTitle: document.title,
    defaultMetaDesc: document.querySelector('meta[name="description"]')?.getAttribute('content') || '',

    init(onLangChange) {
      document.querySelectorAll('[data-i18n]').forEach((el) => {
        this.origHTML.set(el, el.innerHTML);
      });
      document.querySelectorAll('[data-i18n-ph]').forEach((el) => {
        this.origPlaceholder.set(el, el.getAttribute('placeholder') || '');
      });

      const langBtns = document.querySelectorAll('.lang-toggle button');
      langBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          this.setLanguage(btn.dataset.lang || 'id', onLangChange);
        });
      });

      let saved = 'id';
      try {
        saved = localStorage.getItem('portfolio-language') || 'id';
      } catch (_) {}

      this.setLanguage(saved === 'en' ? 'en' : 'id', onLangChange);
    },

    setLanguage(lang, onLangChange) {
      const isEn = lang === 'en';
      this.current = isEn ? 'en' : 'id';

      document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.dataset.i18n;
        if (isEn && translations.en[key]) {
          el.innerHTML = translations.en[key];
        } else if (this.origHTML.has(el)) {
          el.innerHTML = this.origHTML.get(el);
        }
      });

      document.querySelectorAll('[data-i18n-ph]').forEach((el) => {
        const key = el.dataset.i18nPh;
        if (isEn && translations.en[key]) {
          el.setAttribute('placeholder', translations.en[key]);
        } else if (this.origPlaceholder.has(el)) {
          el.setAttribute('placeholder', this.origPlaceholder.get(el));
        }
      });

      document.documentElement.lang = this.current;
      document.title = isEn ? translations.en.metaTitle : this.defaultMetaTitle;

      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', isEn ? translations.en.metaDescription : this.defaultMetaDesc);
      }

      document.querySelectorAll('.lang-toggle button').forEach((btn) => {
        const active = btn.dataset.lang === this.current;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      try {
        localStorage.setItem('portfolio-language', this.current);
      } catch (_) {}

      if (typeof onLangChange === 'function') {
        onLangChange(this.current);
      }
    },
  };
})();
