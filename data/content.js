/* Sitenin tüm içeriği bu dosyada. Metinleri değiştirmek için yalnızca burayı düzenle.
   Her metin iki dilde yazılır: { tr: "...", en: "..." }
   Tam yayın listesi data/publications.js dosyasından gelir (Scholar dışa aktarımı); ana sayfadaki seçilmiş yayınları "selected" listesinden sen belirlersin. */
window.SITE = {
  orcid: "0000-0002-3595-8783",
  name: "Enis Karaarslan",
  photo: "assets/foto.jpg", // Fotoğraf eklemek için: dosyayı assets/ klasörüne koy ve "assets/foto.jpg" yaz
  email: "enis.karaarslan@mu.edu.tr",

  // Arama motorlarında ve paylaşım kartlarında görünen sayfa açıklamaları (150-160 karakter)
  seo: {
    home: { tr: "Doç. Dr. Enis Karaarslan, Muğla Sıtkı Koçman Üniversitesi: siber güvenlik, yapay zekâ ajanlarının güvenliği, sıfır bilgi ispatları, blokzincir ve post-kuantum geçiş araştırmaları.", en: "Enis Karaarslan, Assoc. Prof. at Muğla Sıtkı Koçman University: research on cybersecurity, AI agent security, zero-knowledge proofs, blockchain and post-quantum migration." },
    publications: { tr: "Enis Karaarslan'ın yayınları: siber güvenlik, blokzincir, yapay zekâ ve metaverse üzerine dergi makaleleri, bildiriler, kitap bölümleri, kitaplar ve patent.", en: "Publications of Enis Karaarslan: journal articles, conference papers, book chapters, books and a patent on cybersecurity, blockchain, AI and the metaverse." },
    projects: { tr: "Enis Karaarslan'ın araştırma ve sanayi projeleri: siber güvenlik, blokzincir ve yapay zekâ üzerine TÜBİTAK, COST ve öğrenci projeleri.", en: "Research and industry projects of Enis Karaarslan: TÜBİTAK, COST and student projects on cybersecurity, blockchain and artificial intelligence." },
    teaching: { tr: "Enis Karaarslan'ın Muğla Sıtkı Koçman Üniversitesi'nde verdiği dersler: bilgisayar ağları, güvenlik, merkeziyetsiz sistemler ve veri analizi.", en: "Courses taught by Enis Karaarslan at Muğla Sıtkı Koçman University: computer networks, security, decentralized systems and data analysis." },
    hobbies: { tr: "Laboratuvarın dışında: Enis Karaarslan'ın hobileri ve ilgi alanları.", en: "Outside the lab: the hobbies and interests of Enis Karaarslan." },
  },

  title: { tr: "Doç. Dr.", en: "Assoc. Prof." },
  affiliation: {
    tr: "Muğla Sıtkı Koçman Üniversitesi · Bilgisayar Mühendisliği Bölümü",
    en: "Muğla Sıtkı Koçman University · Department of Computer Engineering"
  },
  tagline: {
    tr: "Siber güvenlik, merkeziyetsiz sistemler ve yapay zekâ güvenliği",
    en: "Cybersecurity, decentralized systems and AI security"
  },

  links: [
    { label: "ORCID", url: "https://orcid.org/0000-0002-3595-8783" },
    { label: "Google Scholar", url: "https://scholar.google.com/citations?user=D3dqZ5UAAAAJ" },
    { label: "DBLP", url: "https://dblp.org/pid/135/1833.html" },
    { label: "GitHub", url: "https://github.com/eniskaraarslan" },
    { label: "MSKÜ DTCS Lab", url: "https://eniskaraarslan.github.io/dtcslab/" }
  ],

  bio: {
    tr: [
      "Muğla Sıtkı Koçman Üniversitesi (MSKÜ) Bilgisayar Mühendisliği Bölümü'nde öğretim üyesiyim; 2018'den beri Siber Güvenlik Anabilim Dalı Başkanlığını yürütüyorum. Lisans (1998), yüksek lisans (2001) ve doktora (2008) derecelerimi Ege Üniversitesi'nden aldım.",
      "Çalışmalarım güvenliğin merkeziyetsiz sistemler ve yapay zekâ ile kesiştiği yerde: yapay zekâ ajanlarının kimliği ve yetkilendirilmesi, sıfır bilgi ispatları, post-kuantum geçiş ve dijital ikizler. Journal of Metaverse dergisinin baş editörüyüm ve MSKÜ DTCS Lab'da öğrenciler ve araştırmacılarla birlikte çalışıyorum."
    ],
    en: [
      "I am a faculty member at the Department of Computer Engineering, Muğla Sıtkı Koçman University (MSKÜ), where I have led the Cybersecurity Division since 2018. I received my BSc (1998), MSc (2001) and PhD (2008) from Ege University.",
      "My work sits where security meets decentralized systems and AI: identity and authorization for AI agents, zero-knowledge proofs, post-quantum migration, and digital twins. I am the Chief Editor of the Journal of Metaverse and work with students and researchers at the MSKÜ DTCS Lab."
    ]
  },

  interests: [
    { tr: "Yapay zekâ ajanlarının güvenliği ve kimliği", en: "Security and identity of AI agents" },
    { tr: "Sıfır bilgi ispatları ve mahremiyet", en: "Zero-knowledge proofs and privacy" },
    { tr: "Post-kuantum geçiş", en: "Post-quantum migration" },
    { tr: "Blokzincir ve merkeziyetsiz sistemler", en: "Blockchain and decentralized systems" },
    { tr: "Ağ ve web güvenliği", en: "Network and web security" },
    { tr: "Dijital ikiz ve kestirimci bakım", en: "Digital twins and predictive maintenance" },
    { tr: "Üretken yapay zekâ", en: "Generative AI" },
    { tr: "Metaverse", en: "Metaverse" }
  ],

  positions: [
    { years: "2026 –", tr: "Doçent, MSKÜ Bilgisayar Mühendisliği Bölümü, Siber Güvenlik Anabilim Dalı", en: "Associate Professor, MSKÜ Department of Computer Engineering, Cybersecurity Division" },
    { years: "2021 –", tr: "Baş Editör, Journal of Metaverse", en: "Chief Editor, Journal of Metaverse" },
    { years: "2018 –", tr: "Siber Güvenlik Anabilim Dalı Başkanı, MSKÜ", en: "Head of the Cybersecurity Division, MSKÜ" },
    { years: "2009 – 2026", tr: "Yardımcı Doçent / Dr. Öğretim Üyesi, MSKÜ Bilgisayar Mühendisliği Bölümü", en: "Assistant Professor, MSKÜ Department of Computer Engineering" },
    { years: "1998 – 2009", tr: "Araştırma Görevlisi, Ege Üniversitesi Uluslararası Bilgisayar Enstitüsü", en: "Research Assistant, Ege University International Computer Institute" }
  ],

  education: [
    { years: "2008", tr: "Doktora, Bilgisayar Mühendisliği, Ege Üniversitesi. Tez: web saldırı saptama sistemlerinde sistem farkındalığı ve çok katmanlı güvenlik", en: "PhD, Computer Engineering, Ege University. Thesis: system awareness and multi-layer security for web intrusion detection" },
    { years: "2001", tr: "Yüksek Lisans, Uluslararası Bilgisayar, Ege Üniversitesi. Tez: büyük ölçekli rastsal ve asal sayı üretimi", en: "MSc, International Computer Institute, Ege University. Thesis: large-scale random and prime number generation" },
    { years: "1998", tr: "Lisans, Bilgisayar Mühendisliği, Ege Üniversitesi", en: "BSc, Computer Engineering, Ege University" }
  ],

  /* Ana sayfadaki "Seçilmiş Yayınlar" listesi. Elle düzenle: satır ekle, sil ya da sırasını değiştir.
     Yayınlar sayfasındaki tam liste data/publications.js dosyasından gelir. */
  selected: [
    { authors: "Karaboğa D., Karaarslan E.", year: 2026, title: "Secure Cross-Cloud Federated Learning: A Layered Defense Architecture", venue: "Computer, 59(5), 45–54", doi: "10.1109/MC.2025.3649076" },
    { authors: "Aydın Ö., Karaarslan E.", year: 2026, title: "Generative AI in Academic Writing: A Comparison of DeepSeek, Qwen, ChatGPT, Gemini, Llama, Mistral, and Gemma", venue: "Turkish Journal of Engineering, 10(2), 592–607", doi: "10.31127/tuje.1838765" },
    { authors: "Karaarslan E., Akdik B.", year: 2025, title: "Toward Reliable Disaster Data Sharing With Blockchain and Zero-Knowledge Proofs", venue: "Computer, 58(8), 30–40", doi: "10.1109/MC.2025.3561929" },
    { authors: "Aydın Ö., Karaarslan E.", year: 2023, title: "Is ChatGPT Leading Generative AI? What is Beyond Expectations?", venue: "Academic Platform Journal of Engineering and Smart Systems, 11(3), 118–134", doi: "10.21541/apjess.1293702" },
    { authors: "Karaarslan E., Birim M., Arı H. E.", year: 2022, title: "Forming a Decentralized Research Network: DS4H", venue: "Turkish Journal of Electrical Engineering and Computer Sciences, 30(2), 436–450", doi: "10.3906/elk-2105-167" },
    { authors: "Karaarslan E., Adiguzel E.", year: 2018, title: "Blockchain Based DNS and PKI Solutions", venue: "IEEE Communications Standards Magazine, 2(3), 52–57", doi: "10.1109/MCOMSTD.2018.1800023" }
  ],

  projects: {
    intro: {
      tr: "Sanayi ile yürütülen Ar-Ge projeleri, üniversite destekli araştırmalar, açık girişimler ve danışmanlığını yaptığım öğrenci projeleri.",
      en: "R&D projects with industry, university-funded research, open initiatives and student projects I have advised."
    },
    groups: [
      {
        title: { tr: "TÜBİTAK destekli projeler (danışman)", en: "TÜBİTAK-funded projects (advisor)" },
        items: [
          { years: "2024 – 2026", title: { tr: "Blokzinciri üzerinde MPC ile finans sektöründe veri paylaşımında güven ve gizlilik", en: "Trust and privacy in financial data sharing with MPC on blockchain" } },
          { years: "2023 – 2024", title: { tr: "Endüstriyel uç nokta ekipmanları için düşük güçlü, uzun menzilli akıllı LoRaWAN kablosuz modülü", en: "Low-power, long-range smart LoRaWAN wireless module for industrial edge equipment" } },
          { years: "2020 – 2022", title: { tr: "I-DELTA: Birlikte çalışabilir dağıtık defter / blokzincir altyapısı ve uygulamaları", en: "I-DELTA: Interoperable distributed ledger / blockchain infrastructure and applications" } },
          { years: "2021 – 2022", title: { tr: "Meyvelerin dalından tüketiciye blokzinciri ile izlenebilirliği", en: "Farm-to-consumer fruit traceability with blockchain" } }
        ]
      },
      {
        title: { tr: "Üniversite destekli araştırma projeleri (yürütücü)", en: "University-funded research projects (principal investigator)" },
        items: [
          { years: "2016 – 2018", title: { tr: "Muğla bölgesinden atılan Twitter mesajlarının toplanması, analizi ve erişim web portalı", en: "Collection and analysis of tweets from the Muğla region, with a web portal" } },
          { years: "2013 – 2015", title: { tr: "Mühendislik öğretimi ve araştırmalarında bilişim teknolojileri ve akıllı cihazların kullanımı", en: "Use of information technologies and smart devices in engineering education and research" } }
        ]
      },
      {
        title: { tr: "Patent", en: "Patent" },
        items: [
          { years: "2022", title: { tr: "Mahremiyet korumalı blokzincir tabanlı akıllı ölçüm ve veri kayıt sistemi (Patent No: 2018/21180)", en: "Privacy-preserving blockchain-based smart metering and data recording system (Patent No: 2018/21180)" } }
        ]
      },
      {
        title: { tr: "Açık girişimler", en: "Open initiatives" },
        items: [
          { years: "2026", url: "https://eniskaraarslan.github.io/SokratikYZ/", title: { tr: "Soru Soran Makine: yapay zekâ ile Sokratik öğrenme", en: "The Questioning Machine: Socratic learning with AI" }, desc: { tr: "Ortaokul ve lise öğrencileri için etkileşimli eğitim sitesi.", en: "An interactive learning site for secondary and high school students." } },
          { years: "2021 –", title: { tr: "Journal of Metaverse", en: "Journal of Metaverse" }, desc: { tr: "Kurucusu ve baş editörü olduğum hakemli dergi.", en: "A peer-reviewed journal I founded and edit." } },
          { years: "2021 – 2022", title: { tr: "DS4H: merkeziyetsiz araştırma ağı", en: "DS4H: a decentralized research network" } }
        ]
      },
      {
        title: { tr: "Danışmanlığını yaptığım öğrenci projelerinden seçki (Teknofest / TÜBİTAK 2242)", en: "Student projects I advised (Teknofest / TÜBİTAK 2242)" },
        items: [
          { years: "2024 – 2025", title: { tr: "Oto-konsensüs katılım blokzinciri oy sistemi", en: "Auto-consensus participation blockchain voting system" } },
          { years: "2024", title: { tr: "DepoZinciri (finalist)", en: "DepoZinciri (finalist)" } },
          { years: "2023", title: { tr: "LunaJo: merkeziyetsiz tasarım ve tedarik sistemi (Türkiye birincisi)", en: "LunaJo: decentralized design and supply system (1st place in Türkiye)" } },
          { years: "2020", title: { tr: "STK-AKYS: afetler için kaynak yönetim sistemi (Türkiye ikincisi)", en: "NGO-RMSD: resource management system for disasters (2nd place in Türkiye)" } },
          { years: "2019", title: { tr: "Blokzincir tabanlı akıllı ölçüm (Türkiye üçüncüsü)", en: "Blockchain-based smart metering (3rd place in Türkiye)" } }
        ]
      }
    ]
  },

  teaching: {
    intro: {
      tr: "Lisans derslerim İngilizce yürütülür. Ders materyalleri için e-posta ile ulaşabilirsiniz.",
      en: "My undergraduate courses are taught in English. Please e-mail me for course materials."
    },
    terms: [
      {
        title: { tr: "Güz dönemi", en: "Fall term" },
        items: [
          { code: "CENG 3007", name: { tr: "Computer Networks (Bilgisayar Ağları)", en: "Computer Networks" }, level: "ug" },
          { code: "CENG 3550", name: { tr: "Decentralized Systems and Applications (Merkeziyetsiz Sistemler ve Uygulamaları)", en: "Decentralized Systems and Applications" }, level: "ug" },
          { code: "CENG 4011", name: { tr: "Senior Design Project I (Bitirme Projesi I)", en: "Senior Design Project I" }, level: "ug" },
          { code: "YZ 5521", name: { tr: "Veri Analitiğine Giriş", en: "Introduction to Data Analytics" }, level: "gr" },
          { code: "CENG5517", name: { tr: "Communication Networks (Haberleşme Ağları)", en: "Communication Networks" }, level: "gr" }
        ]
      },
      {
        title: { tr: "Bahar dönemi", en: "Spring term" },
        items: [
          { code: "CENG 2034", name: { tr: "Operating Systems (İşletim Sistemleri)", en: "Operating Systems" }, level: "ug" },
          { code: "CENG 3544", name: { tr: "Computer and Network Security (Bilgisayar ve Ağ Güvenliği)", en: "Computer and Network Security" }, level: "ug" },
          { code: "CENG 4012", name: { tr: "Senior Design Project II (Bitirme Projesi II)", en: "Senior Design Project II" }, level: "ug" },
          { code: "CENG 5504", name: { tr: "Security Engineering (Güvenlik Mühendisliği)", en: "Security Engineering" }, level: "gr" },
          { code: "YZ5518", name: { tr: "Veri Mahremiyeti ve Güvenliği", en: "Data Privacy and Security" }, level: "gr" }
        ]
      }
    ]
  },

  hobbies: {
    intro: {
      tr: "Akademi dışında vakit ayırdığım şeyler.",
      en: "Things I spend time on outside academia."
    },
    items: [
      { title: { tr: "Trekking", en: "Trekking" }, desc: { tr: "Doğada uzun yürüyüşler.", en: "Long walks in nature." } },
      { title: { tr: "Edebiyat", en: "Literature" }, desc: { tr: "Okumak ve kitaplar üzerine konuşmak.", en: "Reading, and talking about books." } },
      { title: { tr: "Lego", en: "Lego" }, desc: { tr: "Set kurmak ve yeni tasarımlar denemek.", en: "Building sets and trying new designs." } }
    ]
  }
};
