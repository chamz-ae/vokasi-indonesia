/**
 * VOKASI INDONESIA - LOCAL STORAGE DATA ENGINE & SEED DATA
 * Platform Ekosistem Digital SMK Nasional
 * Mendukung simulasi CRUD, status publikasi, moderasi admin, dan multi-role session.
 */

const STORAGE_KEY = 'vokasi_digital_ecosystem_v1';
const AUTH_KEY = 'vokasi_current_user';

// Initial realistic seed data
const INITIAL_DATA = {
  schools: [
    {
      id: 'smkn1-semarang',
      npsn: '20328901',
      name: 'SMK Negeri 1 Semarang',
      city: 'Kota Semarang',
      province: 'Jawa Tengah',
      accreditation: 'A (Unggul)',
      established: 1952,
      principal: 'Drs. Hendro Wibowo, M.Pd.',
      principalQuote: 'Mencetak teknisi masa depan yang berdaya saing global, berintegritas tinggi, dan mampu menjawab revolusi industri 4.0.',
      officialWebsite: 'https://smkn1semarang.sch.id',
      websiteStatus: 'Tersedia & Terverifikasi',
      phone: '(024) 8311534',
      email: 'info@smkn1semarang.sch.id',
      address: 'Jl. Dr. Cipto No. 93, Sarirejo, Kec. Semarang Timur, Kota Semarang, Jawa Tengah 50124',
      bio: 'SMK Negeri 1 Semarang merupakan SMK Pusat Keunggulan (Center of Excellence) di bidang Rekayasa Teknologi dan Manufaktur yang memiliki rekam jejak kemitraan dengan lebih dari 85 industri skala nasional dan multinasional.',
      vision: 'Menjadi pusat pendidikan vokasi teknologi rekayasa terdepan di Asia Tenggara yang menghasilkan lulusan berkarakter, berdaya saing internasional, dan berjiwa wirausaha.',
      mission: [
        'Menyelenggarakan pembelajaran berbasis teaching factory yang selaras dengan standar industri terkini.',
        'Mengembangkan riset terapan dan inovasi teknologi tepat guna bagi masyarakat dan industri.',
        'Menumbuhkan ekosistem kewirausahaan teknologi (technopreneurship) di kalangan siswa.',
        'Membangun jejaring kemitraan strategis dengan DUDI dalam negeri dan luar negeri.'
      ],
      history: 'Berdiri sejak tahun 1952 sebagai Sekolah Teknik Menengah (STM) Negeri Semarang, institusi ini telah meluluskan lebih dari 35.000 teknisi andal yang berkiprah di sektor manufaktur, otomotif, elektronika daya, dan rekayasa perangkat lunak.',
      verified: true,
      featured: true,
      logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=200&auto=format&fit=crop&q=80',
      cover: 'https://images.unsplash.com/photo-1562774053-701939374585?w=1600&auto=format&fit=crop&q=80',
      stats: {
        students: 2450,
        teachers: 142,
        projectsCount: 18,
        achievementsCount: 34,
        industryPartners: 85
      },
      programs: [
        {
          code: 'TR-01',
          name: 'Teknik Mekatronika & Otomasi Industri',
          description: 'Fokus pada integrasi mekanik, elektronika sensorik, kontrol PLC, dan sistem robotika manufaktur.',
          duration: '3 Tahun',
          quota: 72,
          facilities: ['Lab PLC Omron & Siemens', 'Cell Robotik Edukasi', 'Simulator Pneumatik']
        },
        {
          code: 'TIK-02',
          name: 'Rekayasa Perangkat Lunak & IoT',
          description: 'Pengembangan aplikasi modern, arsitektur cloud, komputasi edge, dan integrasi perangkat cerdas.',
          duration: '3 Tahun',
          quota: 72,
          facilities: ['iMac Design & Code Studio', 'IoT Hardware Lab', 'Server Data Center']
        },
        {
          code: 'TM-03',
          name: 'Teknik Pemesinan & CNC Precision',
          description: 'Pengoperasian mesin perkakas modern berstandar DIN/ISO untuk industri dirgantara dan otomotif.',
          duration: '3 Tahun',
          quota: 108,
          facilities: ['5-Axis CNC Milling Center', 'CNC Lathe Studio', 'Metrology Testing Room']
        },
        {
          code: 'TE-04',
          name: 'Teknik Ketenagalistrikan & Energi Baru Terbarukan',
          description: 'Instalasi daya cerdas, microgrid tenaga surya, dan audit efisiensi energi industri.',
          duration: '3 Tahun',
          quota: 72,
          facilities: ['Rooftop Solar PV Testbed', 'Smart Grid Simulator', 'Instalasi Motor Industri']
        }
      ],
      facilities: [
        { name: 'Pusat Teaching Factory Manufaktur Presisi', icon: 'cpu', description: 'Fasilitas produksi riil berstandar ISO 9001 untuk pesanan suku cadang industri' },
        { name: 'Laboratorium Smart IoT & Sensorik Terapan', icon: 'wifi', description: 'Ruang riset prototipe mikrokontroler dan telemetri data real-time' },
        { name: 'Studio Kolaborasi & Creative Incubator', icon: 'laptop', description: 'Co-working space modern untuk inkubasi bisnis rintisan siswa' },
        { name: 'Auditorium Vokasi & Aula Presentasi Inovasi', icon: 'tv', description: 'Kapasitas 800 orang dengan sistem multimedia proyektor terpadu' }
      ]
    },
    {
      id: 'smkn2-bandung',
      npsn: '20219154',
      name: 'SMK Negeri 2 Bandung',
      city: 'Kota Bandung',
      province: 'Jawa Barat',
      accreditation: 'A (Unggul)',
      established: 1951,
      principal: 'Hj. Ratna Kusuma, S.Pd., M.M.',
      principalQuote: 'Inovasi adalah DNA vokasi. Siswa kami diajarkan untuk memecahkan masalah nyata masyarakat Jawa Barat dan Indonesia.',
      officialWebsite: 'https://smkn2bandung.sch.id',
      websiteStatus: 'Tersedia & Terverifikasi',
      phone: '(022) 4231872',
      email: 'kontak@smkn2bandung.sch.id',
      address: 'Jl. Ciliwung No. 4, Cihapit, Kec. Bandung Wetan, Kota Bandung, Jawa Barat 40114',
      bio: 'Pionir sekolah vokasi teknologi di Jawa Barat yang unggul dalam robotika penanggulangan bencana, rekayasa otomotif kendaraan ramah lingkungan, dan multimedia kreatif.',
      vision: 'Menjadi lembaga pendidikan dan pelatihan kejuruan bertaraf internasional yang menghasilkan insan berakhlak mulia dan profesional.',
      mission: [
        'Membangun budaya riset rekayasa terapan pada jenjang pendidikan menengah.',
        'Menciptakan lingkungan belajar digital yang adaptif dan inklusif.',
        'Mendorong hilirisasi karya cipta siswa menuju pasar komersial.'
      ],
      history: 'Berakar dari lembaga kejuruan bersejarah di jantung Kota Kembang, SMKN 2 Bandung telah memenangkan puluhan trofi LKS tingkat nasional dan mewakili Indonesia di ajang WorldSkills.',
      verified: true,
      featured: true,
      logo: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=200&auto=format&fit=crop&q=80',
      cover: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1600&auto=format&fit=crop&q=80',
      stats: {
        students: 2180,
        teachers: 128,
        projectsCount: 22,
        achievementsCount: 41,
        industryPartners: 72
      },
      programs: [
        { code: 'TO-01', name: 'Teknik Otomotif & Kendaraan Listrik', description: 'Konversi dan rekayasa powertrain baterai kendaraan ringan.', duration: '3 Tahun', quota: 72, facilities: ['EV Dyno Test Bench', 'Diagnostic Scan Lab'] },
        { code: 'TE-02', name: 'Teknik Elektronika Industri & Robotika', description: 'Rancang bangun sistem sensor robot penyelamat dan automasi.', duration: '3 Tahun', quota: 72, facilities: ['Robotic Arena', 'SMD Soldering Station'] },
        { code: 'DKV-03', name: 'Desain Komunikasi Visual & Animasi', description: 'Penceritaan visual, UI/UX interface design, dan motion graphics komersial.', duration: '3 Tahun', quota: 72, facilities: ['Wacom Cintiq Lab', 'Green Screen Studio'] }
      ],
      facilities: [
        { name: 'Bengkel Konversi Kendaraan Listrik', icon: 'zap', description: 'Tempat siswa memodifikasi dan merakit mini EV dan motor listrik' },
        { name: 'Arena Simulasi Robotika SAR & Pemadam', icon: 'shield', description: 'Lintasan uji rintangan berstandar LKS Nasional' },
        { name: 'Laboratorium Kalibrasi Elektronika', icon: 'activity', description: 'Pengukuran gelombang osiloskop presisi tinggi' }
      ]
    },
    {
      id: 'smkn1-bawen',
      npsn: '20320145',
      name: 'SMK Negeri 1 Bawen',
      city: 'Kabupaten Semarang',
      province: 'Jawa Tengah',
      accreditation: 'A (Unggul)',
      established: 1968,
      principal: 'Ir. Sukamto, M.P.',
      principalQuote: 'Masa depan kedaulatan pangan bangsa ada di tangan petani muda cerdas berbasis smart farming dan bioteknologi.',
      officialWebsite: 'https://smkn1bawen.sch.id',
      websiteStatus: 'Tersedia & Terverifikasi',
      phone: '(0298) 591244',
      email: 'smkn1bawen@gmail.com',
      address: 'Jl. Raya Semarang-Surakarta Km. 36.5, Harjosari, Bawen, Kab. Semarang 50661',
      bio: 'Sekolah Pusat Keunggulan Agribisnis dan Agroteknologi terluas di Jawa Tengah dengan lahan praktik 20 hektar, greenhouse berteknologi presisi, dan pengolahan pangan modern.',
      vision: 'Menjadi role model pendidikan vokasi pertanian modern, tangguh, dan berdaya saing global.',
      mission: ['Menerapkan presisi pertanian berbasis Internet of Things.', 'Mengembangkan rantai pasok agroindustri terpadu dari benih hingga kemasan retail.'],
      history: 'Awalnya didirikan sebagai Sekolah Pertanian Menengah Atas (SPMA), kini menjadi sentra agritech rujukan nasional.',
      verified: true,
      featured: true,
      logo: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=200&auto=format&fit=crop&q=80',
      cover: 'https://images.unsplash.com/photo-1592417817098-8f3d69104a47?w=1600&auto=format&fit=crop&q=80',
      stats: {
        students: 1950,
        teachers: 110,
        projectsCount: 15,
        achievementsCount: 28,
        industryPartners: 45
      },
      programs: [
        { code: 'AT-01', name: 'Agribisnis Tanaman Pangan & Hortikultura', description: 'Smart greenhouse, sistem hidroponik/aeroponik otomatis, dan nutrisi presisi.', duration: '3 Tahun', quota: 72, facilities: ['Greenhouse IoT 1000m²', 'Lab Kultur Jaringan'] },
        { code: 'TP-02', name: 'Teknologi Pengolahan Hasil Pertanian', description: 'Food processing, pasteurisasi, pengemasan vakum, dan sertifikasi halal.', duration: '3 Tahun', quota: 72, facilities: ['Pabrik Mini Pengolahan Susu & Jus', 'Lab Uji Sensori'] }
      ],
      facilities: [
        { name: 'Smart IoT Greenhouse Terkoneksi Cuaca', icon: 'sun', description: 'Pengaturan kelembapan, suhu, dan nutrisi otomatis via aplikasi ponsel' },
        { name: 'Laboratorium Bioteknologi & Kultur Jaringan', icon: 'filter', description: 'Penggandaan bibit unggul bebas virus' }
      ]
    },
    {
      id: 'smkn1-cimahi',
      npsn: '20224132',
      name: 'SMK Negeri 1 Cimahi',
      city: 'Kota Cimahi',
      province: 'Jawa Barat',
      accreditation: 'A (Unggul)',
      established: 1969,
      principal: 'Drs. Agus Rahardjo, M.T.',
      principalQuote: 'Melahirkan talenta digital dan software engineer muda berkarakter luhur yang siap memperkuat kedaulatan digital Indonesia.',
      officialWebsite: 'https://smkn1-cmi.sch.id',
      websiteStatus: 'Tersedia & Terverifikasi',
      phone: '(022) 6629683',
      email: 'surat@smkn1-cmi.sch.id',
      address: 'Jl. Mahar Martanegara No. 48, Leuwigajah, Kec. Cimahi Selatan, Kota Cimahi 40532',
      bio: 'Institusi kejuruan teknologi komputasi dan elektronika papan atas di Jawa Barat dengan reputasi lulusan yang diakui perusahaan teknologi multinasional.',
      vision: 'Menjadi rujukan nasional dalam pendidikan teknologi informasi dan elektronika komunikasi.',
      mission: ['Menghubungkan kurikulum langsung dengan standar industri teknologi tier-1.', 'Mengedepankan etika rekayasa perangkat lunak dan keamanan siber.'],
      history: 'Dikenal luas dengan nama STM Pembangunan Bandung Raya, memiliki tradisi teknik kuat lebih dari 5 dekade.',
      verified: true,
      featured: true,
      logo: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=200&auto=format&fit=crop&q=80',
      cover: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1600&auto=format&fit=crop&q=80',
      stats: {
        students: 2300,
        teachers: 135,
        projectsCount: 25,
        achievementsCount: 48,
        industryPartners: 95
      },
      programs: [
        { code: 'SIJA-01', name: 'Sistem Informasi, Jaringan & Aplikasi (SIJA)', description: 'Cloud computing, keamanan siber, dan DevOps 4 tahun masa studi.', duration: '4 Tahun', quota: 72, facilities: ['Cisco Networking Academy Lab', 'Cloud Server Rack'] },
        { code: 'RPL-02', name: 'Rekayasa Perangkat Lunak', description: 'Full-stack web & mobile app engineering dengan metodologi agile.', duration: '3 Tahun', quota: 72, facilities: ['Software Engineering Studio', 'Code Review Pods'] }
      ],
      facilities: [
        { name: 'Pusat Keamanan Siber & Data Center Edukasi', icon: 'lock', description: 'Simulasi cyber defense dan penetrasi jaringan aman' },
        { name: 'Apple & Android Mobile App Testing Lab', icon: 'smartphone', description: 'Pengujian kompatibilitas perangkat multi-resolusi' }
      ]
    },
    {
      id: 'smkn2-surabaya',
      npsn: '20532688',
      name: 'SMK Negeri 2 Surabaya',
      city: 'Kota Surabaya',
      province: 'Jawa Timur',
      accreditation: 'A (Unggul)',
      established: 1950,
      principal: 'Drs. Bambang Sulistyo, M.M.',
      principalQuote: 'Membina generasi tangguh arek-arek Suroboyo yang menguasai teknologi kecerdasan buatan dan manufaktur presisi.',
      officialWebsite: 'https://smkn2sby.sch.id',
      websiteStatus: 'Tersedia & Terverifikasi',
      phone: '(031) 5032541',
      email: 'smkn2_sby@yahoo.com',
      address: 'Jl. Tentara Genie Pelajar No. 26, Sawahan, Kec. Sawahan, Kota Surabaya 60252',
      bio: 'SMK Negeri legendaris di pusat industri Jawa Timur yang fokus pada otomatisasi cerdas, kecerdasan buatan terapan, dan elektronika daya berat.',
      vision: 'Menjadi pusat keunggulan pendidikan vokasi rekayasa yang adaptif terhadap disrupsi teknologi dunia.',
      mission: ['Menerapkan pembelajaran riset terapan berkelanjutan.', 'Membangun sinergi tripartit antara sekolah, asosiasi industri, dan pemerintah daerah.'],
      history: 'Salah satu sekolah teknik tertua di Surabaya yang telah berkontribusi besar dalam pembangunan industrialisasi Jawa Timur pasca kemerdekaan.',
      verified: true,
      featured: true,
      logo: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=200&auto=format&fit=crop&q=80',
      cover: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1600&auto=format&fit=crop&q=80',
      stats: {
        students: 2100,
        teachers: 120,
        projectsCount: 19,
        achievementsCount: 32,
        industryPartners: 68
      },
      programs: [
        { code: 'AI-01', name: 'Otomasi Industri & Artificial Intelligence', description: 'Penerapan computer vision dan deep learning pada lini sortir pabrik.', duration: '3 Tahun', quota: 72, facilities: ['AI Vision Test Station', 'Conveyor Automation Rig'] },
        { code: 'TM-02', name: 'Teknik Fabrikasi Logam & Manufaktur', description: 'Pengelasan presisi tig/mig dan desain struktur rekayasa baja.', duration: '3 Tahun', quota: 108, facilities: ['Welding Simulator Room', 'Plate Roller Machine'] }
      ],
      facilities: [
        { name: 'Lab Komputasi AI & Pengolahan Citra', icon: 'eye', description: 'Workstation komputasi GPU untuk pelatihan model machine learning' },
        { name: 'Workshop Pengelasan Bersertifikasi BNSP', icon: 'tool', description: 'Bilik pengelasan individual dengan exhaust filter standar industri' }
      ]
    },
    {
      id: 'smkn2-yogyakarta',
      npsn: '20403378',
      name: 'SMK Negeri 2 Yogyakarta',
      city: 'Kota Yogyakarta',
      province: 'DI Yogyakarta',
      accreditation: 'A (Unggul)',
      established: 1952,
      principal: 'Drs. Tri Sasongko, M.Pd.',
      principalQuote: 'Memadukan kearifan lokal budaya Nusantara dengan teknologi desain visual modern kelas dunia.',
      officialWebsite: 'https://smk2depok-jogja.sch.id',
      websiteStatus: 'Tersedia & Terverifikasi',
      phone: '(0274) 513490',
      email: 'humas@smkn2jogja.sch.id',
      address: 'Jl. AM. Sangaji No. 47, Cokrodiningratan, Kec. Jetis, Kota Yogyakarta 55233',
      bio: 'Sekolah kejuruan kreatif dan teknik di Kota Pendidikan yang terkenal menghasilkan desainer grafis, perancang kemasan UMKM, dan arsitektur bangunan ramah lingkungan.',
      vision: 'Menghasilkan tamatan berkarakter budaya luhur, adaptif, kreatif, dan kompeten secara global.',
      mission: ['Mengembangkan produk kreatif berbasis potensi lokal Yogyakarta.', 'Menyelenggarakan uji sertifikasi kompetensi berstandar LSP Internasional.'],
      history: 'Dikenal sebagai STM Jetis Yogyakarta, merupakan cagar budaya pendidikan teknik bersejarah di Yogyakarta.',
      verified: true,
      featured: false,
      logo: 'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=200&auto=format&fit=crop&q=80',
      cover: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1600&auto=format&fit=crop&q=80',
      stats: {
        students: 1890,
        teachers: 115,
        projectsCount: 14,
        achievementsCount: 26,
        industryPartners: 54
      },
      programs: [
        { code: 'DKV-01', name: 'Desain Komunikasi Visual & Packaging', description: 'Rebranding produk UMKM, desain kemasan ramah lingkungan, dan strategi visual.', duration: '3 Tahun', quota: 72, facilities: ['Digital Printing Press', 'Package Prototyping Cutter'] },
        { code: 'DPIB-02', name: 'Desain Pemodelan & Informasi Bangunan', description: 'Pemanfaatan Building Information Modeling (BIM) dan perancangan 3D arsitektur.', duration: '3 Tahun', quota: 72, facilities: ['BIM Workstation Studio', '3D Architectural Printer'] }
      ],
      facilities: [
        { name: 'Studio Cetak Digital & Prototyping Kemasan', icon: 'box', description: 'Mesin digital offset dan plot cutter kemasan retail' },
        { name: 'Laboratorium BIM Architecture', icon: 'home', description: 'Software lisensi resmi Autodesk Revit untuk desain konstruksi' }
      ]
    },
    {
      id: 'smkn4-malang',
      npsn: '20533816',
      name: 'SMK Negeri 4 Malang',
      city: 'Kota Malang',
      province: 'Jawa Timur',
      accreditation: 'A (Unggul)',
      established: 1953,
      principal: 'Drs. Gunawan Santoso, M.Si.',
      principalQuote: 'Industri animasi dan grafika membutuhkan talenta yang berani bercerita dari perspektif budaya Nusantara dengan teknik standar Hollywood.',
      officialWebsite: 'https://smkn4malang.sch.id',
      websiteStatus: 'Tersedia & Terverifikasi',
      phone: '(0341) 366227',
      email: 'mail@smkn4malang.sch.id',
      address: 'Jl. Tanimbar No. 22, Kasin, Kec. Klojen, Kota Malang, Jawa Timur 65117',
      bio: 'Pusat Keunggulan Seni dan Ekonomi Kreatif dengan fasilitas render farm animasi 3D, percetakan digital, dan laboratorium motion capture terlengkap di Jawa Timur.',
      vision: 'Menjadi pelopor pendidikan vokasi industri kreatif digital terpercaya di Indonesia.',
      mission: ['Memproduksi konten kreatif berstandar broadcast komersial.', 'Mendidik animator dan kreator visual yang berintegritas.'],
      history: 'Dikenal sebagai Grafika Malang, kini berevolusi menjadi raksasa pendidikan animasi, game, dan media interaktif Indonesia.',
      verified: true,
      featured: true,
      logo: 'https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=200&auto=format&fit=crop&q=80',
      cover: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1600&auto=format&fit=crop&q=80',
      stats: {
        students: 2600,
        teachers: 150,
        projectsCount: 31,
        achievementsCount: 52,
        industryPartners: 110
      },
      programs: [
        { code: 'ANI-01', name: 'Animasi 3D & Visual Effects', description: '3D modelling, rigging, animation, lighting, texturing, dan compositing film.', duration: '3 Tahun', quota: 72, facilities: ['Motion Capture Studio', 'High-end Render Farm'] },
        { code: 'PPLG-02', name: 'Pengembangan Gim & Media Interaktif', description: 'Game engine Unity & Unreal, level design, dan interaktivitas VR/AR.', duration: '3 Tahun', quota: 72, facilities: ['VR Testing Pod', 'Audio Foley Recording Room'] }
      ],
      facilities: [
        { name: 'Studio Motion Capture 12 Kamera', icon: 'video', description: 'Perekaman gerak aktor real-time untuk animasi karakter 3D' },
        { name: 'Studio Rekaman Audio & Dubbing Dolby', icon: 'mic', description: 'Ruang kedap suara untuk pengisian suara dan sound effect film' }
      ]
    },
    {
      id: 'smkn2-surakarta',
      npsn: '20327982',
      name: 'SMK Negeri 2 Surakarta',
      city: 'Kota Surakarta',
      province: 'Jawa Tengah',
      accreditation: 'A (Unggul)',
      established: 1952,
      principal: 'Drs. Sugiyarto, M.Pd.',
      principalQuote: 'Kami membuktikan bahwa karya rancang bangun anak bangsa di bidang otomotif dan energi terbarukan dapat bersaing secara riil.',
      officialWebsite: 'https://smkn2solo.sch.id',
      websiteStatus: 'Tersedia & Terverifikasi',
      phone: '(0271) 714901',
      email: 'smkn2surakarta@gmail.com',
      address: 'Jl. Adi Sucipto No. 33, Manahan, Kec. Banjarsari, Kota Surakarta 57139',
      bio: 'Sekolah vokasi pelopor rekayasa otomotif perakitan kendaraan di Surakarta yang terus berinovasi dalam riset kendaraan listrik mini dan baterai lithium lokal.',
      vision: 'Menjadi lembaga pendidikan teknik yang menghasilkan tamatan unggul, inovatif, dan berdaya saing di industri otomotif global.',
      mission: ['Mengembangkan teknologi otomotif ramah lingkungan.', 'Memperluas kemitraan manufaktur otomotif tier-1 dan tier-2.'],
      history: 'Dikenal luas dengan sejarah panjang perakitan kendaraan prototipe karya siswa di Surakarta.',
      verified: true,
      featured: false,
      logo: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=200&auto=format&fit=crop&q=80',
      cover: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?w=1600&auto=format&fit=crop&q=80',
      stats: {
        students: 2240,
        teachers: 130,
        projectsCount: 16,
        achievementsCount: 29,
        industryPartners: 62
      },
      programs: [
        { code: 'OTO-01', name: 'Teknik Kendaraan Ringan & Elektrifikasi', description: 'Sistem manajemen mesin, diagnosis CAN-Bus, dan perakitan mobil listrik perkotaan.', duration: '3 Tahun', quota: 108, facilities: ['EV Assembly Line', 'Chassis Dynamometer'] },
        { code: 'TKR-02', name: 'Teknik Bodi Otomotif & Cat Presisi', description: 'Body repair, pengecatan oven berstandar OEM, dan perancangan sasis tubular.', duration: '3 Tahun', quota: 72, facilities: ['Spray Booth Oven', 'Frame Alignment Bench'] }
      ],
      facilities: [
        { name: 'Lini Perakitan Prototipe Kendaraan', icon: 'truck', description: 'Jalur perakitan modular untuk kendaraan utilitas kampus dan pedesaan' },
        { name: 'Pusat Riset Pengujian Battery Pack', icon: 'battery-charging', description: 'Pengujian cell balance dan proteksi BMS baterai lithium' }
      ]
    }
  ],

  projects: [
    {
      id: 'proj-smart-irrigation',
      title: 'Smart Irrigation & Aeroponics IoT System',
      schoolId: 'smkn1-bawen',
      schoolName: 'SMK Negeri 1 Bawen',
      team: 'Tim Agrikultur Cerdas (Rian Saputra, Siti Nurhaliza, Bayu Prasetya)',
      mentor: 'Ir. Sukamto, M.P. & Tri Wibowo, S.T.',
      category: 'Pertanian & Agroteknologi',
      year: 2026,
      status: 'published', // 'published', 'review', 'draft', 'archived'
      featured: true,
      views: 3420,
      trlLevel: 'TRL 7 - Demonstrasi Prototipe Operasional di Lingkungan Riil',
      coverImage: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?w=1200&auto=format&fit=crop&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?w=1000&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1592417817098-8f3d69104a47?w=1000&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=1000&auto=format&fit=crop&q=80'
      ],
      shortDesc: 'Sistem otomatisasi nutrisi kabut bertekanan tinggi berbasis sensor tanah dan cuaca untuk menghemat air hingga 82% pada pertanian lahan kering.',
      problem: 'Krisis air musiman dan tingginya biaya pupuk cair konvensional yang sering terbuang di lahan pertanian tanah terbuka sering kali menyebabkan gagal panen bagi petani sayur hortikultura.',
      solution: 'Mengembangkan aeroponics closed-loop dengan sensor kelembapan ultrasonik, flow rate meter, dan modul ESP32 yang terhubung ke dashboard telemetri cloud, menyemprotkan larutan nutrisi mikro tepat sasaran pada akar tanaman.',
      process: '1. Pemodelan sistem fluida tekanan tinggi dan uji nosel 50 mikron.\n2. Kalibrasi sensor pH, EC (Electrical Conductivity), dan temperatur air secara presisi.\n3. Pemrograman microcontroller ESP32 dan integrasi protokol MQTT.\n4. Uji tanam komparatif selada romaine selama 45 hari di greenhouse sekolah.',
      techStack: ['ESP32 Microcontroller', 'MQTT Protocol', 'Node-RED Cloud Dashboard', 'Precision Ultrasonic Sensors', 'High-Pressure Misting Nozzle', 'Solar Powered Battery Backup'],
      results: 'Meningkatkan laju pertumbuhan biomassa tanaman sebesar 35% lebih cepat dibanding metode konvensional, menghemat konsumsi air bersih hingga 82%, serta mengeliminasi ketergantungan pestisida tanah.',
      impact: 'Telah diujicobakan pada 3 kelompok tani hortikultura di lereng Gunung Ungaran dengan efisiensi biaya operasional mencapai Rp 4,5 juta per siklus panen.'
    },
    {
      id: 'proj-waste-sorter',
      title: 'Mesin Pemilah Sampah Otomatis Berbasis Computer Vision & AI',
      schoolId: 'smkn2-surabaya',
      schoolName: 'SMK Negeri 2 Surabaya',
      team: 'Inovasi AI Suroboyo (Aditya Pratama, Dewi Lestari, Fajar Ramadhan)',
      mentor: 'Drs. Bambang Sulistyo, M.M. & Ir. Kusworo',
      category: 'Teknologi Informasi & AI',
      year: 2026,
      status: 'published',
      featured: true,
      views: 4890,
      trlLevel: 'TRL 6 - Uji Coba Prototipe di Skala TPS 3R',
      coverImage: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=1200&auto=format&fit=crop&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=1000&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1000&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1000&auto=format&fit=crop&q=80'
      ],
      shortDesc: 'Konveyor pemilah pintar yang mendeteksi dan memisahkan botol plastik PET, kaleng aluminium, kertas, dan residu organik menggunakan kamera pintar bersumber daya AI tepi.',
      problem: 'Pemilahan sampah manual di Tempat Pembuangan Sampah Terpadu (TPS) lambat, berisiko tinggi terhadap kesehatan pekerja, dan efektivitas daur ulang nasional masih di bawah 15%.',
      solution: 'Mesin berkecepatan 60 item/menit yang dilengkapi kamera industri berresolusi tinggi dan model deep learning YOLOv8-Nano yang ditanamkan pada edge computer NVIDIA Jetson Nano untuk menggerakkan aktuator pneumatik pemilah.',
      process: '1. Pengumpulan dan pelabelan dataset 12.000 citra sampah domestik Indonesia.\n2. Pelatihan arsitektur neural network dengan akurasi pengenalan 96.4%.\n3. Perancangan konstruksi konveyor baja stainless dan manifold solenoid valve pneumatik.\n4. Integrasi safety switch darurat dan sistem monitoring via web.',
      techStack: ['NVIDIA Jetson Nano', 'YOLOv8 Object Detection', 'Pneumatic Actuators', 'Python OpenCV', 'PLC Mitsubishi FX5U', 'Industrial Camera 120 FPS'],
      results: 'Mampu memilah hingga 3.600 objek sampah per jam secara kontinu tanpa kelelahan dengan akurasi pemilahan mencapai 94.8% pada kondisi pencahayaan dinamis.',
      impact: 'Mendapat dukungan dari Dinas Lingkungan Hidup Kota Surabaya untuk diujicobakan pada fasilitas Bank Sampah Induk Surabaya Timur.'
    },
    {
      id: 'proj-nusantara-umkm',
      title: 'NusantaraUMKM - POS & Platform Kasir Digital Pedesaan',
      schoolId: 'smkn1-cimahi',
      schoolName: 'SMK Negeri 1 Cimahi',
      team: 'DevTeam Cimahi (Rizky Fauzan, Annisa Safitri, Kevin Sanjaya)',
      mentor: 'Agus Santoso, S.Kom., M.T.',
      category: 'Teknologi Informasi & RPL',
      year: 2025,
      status: 'published',
      featured: true,
      views: 2950,
      trlLevel: 'TRL 8 - Sistem Siap Pakai & Diuji Komersial',
      coverImage: 'https://images.unsplash.com/photo-1556742049-0a67e5572293?w=1200&auto=format&fit=crop&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1556742049-0a67e5572293?w=1000&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1000&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000&auto=format&fit=crop&q=80'
      ],
      shortDesc: 'Aplikasi kasir dan manajemen inventaris ringan yang dapat berjalan tanpa koneksi internet (offline-first) dan otomatis tersinkronisasi saat sinyal tersedia, ditujukan bagi warung pelosok.',
      problem: 'Banyak pelaku UMKM mikro di wilayah rural kesulitan mengadopsi software POS komersial karena biaya langganan mahal dan keterbatasan stabilitas jaringan seluler.',
      solution: 'Membangun aplikasi Progressive Web App (PWA) berbasis IndexedDB lokal dengan sinkronisasi terenkripsi ke database terpusat, dilengkapi fitur cetak struk Bluetooth termal dan laporan laba-rugi otomatis.',
      process: '1. Riset lapangan terhadap 40 pemilik warung kelontong tradisional di Cimahi Selatan.\n2. Desain UI/UX dengan tombol kontras tinggi dan alur transaksi 2-ketukan (two-tap checkout).\n3. Implementasi service worker untuk caching offline mutlak.\n4. Integrasi standar QRIS statis dan dinamis Bank Indonesia.',
      techStack: ['Progressive Web App (PWA)', 'IndexedDB & Service Worker', 'Node.js REST API', 'SQLite & PostgreSQL', 'ESC/POS Thermal Printer Protocol', 'Tailwind CSS'],
      results: 'Aplikasi berukuran sangat ringan (<3MB), berjalan mulus pada smartphone berspesifikasi 2GB RAM, dan mencatat lebih dari 150.000 transaksi selama masa piloting.',
      impact: 'Digunakan secara gratis oleh 120 UMKM dampingan Dekranasda Kota Cimahi, meningkatkan transparansi pembukuan dan memangkas waktu tutup buku harian dari 1 jam menjadi 5 menit.'
    },
    {
      id: 'proj-packaging-merapi',
      title: 'Desain Identitas & Kemasan Kopi Robusta Lereng Merapi',
      schoolId: 'smkn2-yogyakarta',
      schoolName: 'SMK Negeri 2 Yogyakarta',
      team: 'Studio Kreatif Karta (Nadia Putri, Bagas Wicaksono)',
      mentor: 'Dra. Endang Purwaningsih',
      category: 'Desain Komunikasi Visual',
      year: 2025,
      status: 'published',
      featured: true,
      views: 2180,
      trlLevel: 'TRL 9 - Produk Telah Beredar Luas di Pasar',
      coverImage: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=1200&auto=format&fit=crop&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=1000&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=1000&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1000&auto=format&fit=crop&q=80'
      ],
      shortDesc: 'Rebranding visual komprehensif dan kemasan biodegradable berbahan dasar serat jagung dan kertas kraft daur ulang dengan narasi kultural lokal.',
      problem: 'Kopi petani binaan di lereng Gunung Merapi memiliki kualitas cupping score tinggi (83.5), namun harga jualnya tertekan karena hanya dikemas dalam plastik bening polos tanpa identitas merk.',
      solution: 'Merancang identitas visual bernuansa visual batik kontemporer, kemasan pouch berkatup satu arah (one-way valve) yang dapat terurai secara alami, serta kode QR traceability rantai pasok kebun.',
      process: '1. Riset etnografi kultur pemetik kopi di Cangkringan Sleman.\n2. Eksplorasi tipografi vernakular aksara Jawa modifikasi modern.\n3. Uji ketahanan oxygen barrier kemasan biokomposit selama 90 hari.\n4. Produksi prototipe kemasan menggunakan digital printing mesin sekolah.',
      techStack: ['Adobe Illustrator', 'Biodegradable PLA Laminate', 'FSC Certified Kraft Paper', 'Digital Die-Cutting', 'Dynamic QR Code Supply Chain Tracking'],
      results: 'Harga jual kopi di tingkat kelompok tani berhasil naik 160% dari Rp 35.000 menjadi Rp 90.000 per 250 gram dengan respon pasar premium di kafe-kafe Yogyakarta dan Jakarta.',
      impact: 'Memenangkan Juara 1 Desain Kemasan Kreatif FIKSI Tingkat Nasional dan telah diadopsi resmi oleh Koperasi Tani Merapi Sejahtera.'
    },
    {
      id: 'proj-fire-robot',
      title: 'Robot Pemadam Api Autonomous "Gatotkaca 01"',
      schoolId: 'smkn2-bandung',
      schoolName: 'SMK Negeri 2 Bandung',
      team: 'RoboTech Bandung (Farhan Maulana, Dimas Anggara, Aulia Rahman)',
      mentor: 'Hj. Ratna Kusuma, S.Pd. & Dudi Hermawan, S.T.',
      category: 'Teknologi & Rekayasa',
      year: 2026,
      status: 'published',
      featured: true,
      views: 5120,
      trlLevel: 'TRL 7 - Uji Coba Lapangan Bersama Dinas Pemadam Kebakaran',
      coverImage: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1200&auto=format&fit=crop&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1000&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=1000&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1563770660941-20978e870e26?w=1000&auto=format&fit=crop&q=80'
      ],
      shortDesc: 'Robot beroda crawler tahan panas bersenjatakan sensor termal inframerah dan kanon kabut air bertekanan tinggi untuk menembus lorong sempit gedung yang terbakar.',
      problem: 'Petugas damkar sering menghadapi risiko maut saat memasuki lorong sempit atau pabrik dengan gas beracun dan ancaman ledakan struktur bangunan yang runtuh.',
      solution: 'Robot taktis tanpa awak dengan sasis paduan aluminium kedap panas hingga 450°C, pemetaan LiDAR 2D real-time, kamera transmisi low-latency FPV, dan sistem semprotan busa cair berdaya sembur 15 meter.',
      process: '1. Simulasi analisis tegangan statis struktur menggunakan CAD solid modeling.\n2. Fabrikasi sasis CNC dan perakitan motor DC torsi tinggi bergigi planetary.\n3. Uji isolasi termal bodi menggunakan material pelindung keramik aerogel.\n4. Uji navigasi semi-otonom melalui rintangan puing runtuhan simulasi.',
      techStack: ['2D LiDAR Scanner', 'FLIR Thermal Camera', 'STM32 ARM Cortex-M4', 'Crawler Track System', 'Wireless Long-Range Telemetry (2.4 GHz)', 'High Pressure Water Nozzle'],
      results: 'Robot mampu beroperasi sejauh 300 meter di dalam gedung bertembok beton dan berhasil memadamkan titik api bahan bakar cair dalam waktu rata-rata 38 detik.',
      impact: 'Diundang dalam demonstrasi kesiapsiagaan darurat bencana Dinas Kebakaran dan Penanggulangan Bencana (Diskar PB) Kota Bandung.'
    },
    {
      id: 'proj-nutrisnack-sorgum',
      title: 'NutriSnack - Energy Bar Fungsional Berbasis Sorgum Nusantara',
      schoolId: 'smkn1-bawen',
      schoolName: 'SMK Negeri 1 Bawen',
      team: 'AgroFood Innovation (Melati Anggraini, Dinda Kirana)',
      mentor: 'Dra. Sri Wahyuni, M.Si.',
      category: 'Kuliner & Food Technology',
      year: 2025,
      status: 'published',
      featured: true,
      views: 1870,
      trlLevel: 'TRL 8 - Izin Edar P-IRT & Sertifikasi Halal Resmi',
      coverImage: 'https://images.unsplash.com/photo-1622484216850-c6517a0225d3?w=1200&auto=format&fit=crop&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1622484216850-c6517a0225d3?w=1000&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1592417817098-8f3d69104a47?w=1000&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1000&auto=format&fit=crop&q=80'
      ],
      shortDesc: 'Camilan sehat padat nutrisi tinggi serat pangan dan bebas gluten berbahan dasar sorgum lokal, kacang koro pedang, dan pemanis alami madu hutan.',
      problem: 'Ketergantungan impor gandum nasional yang sangat tinggi pada industri snack dan tingginya angka intoleransi gluten pada anak-anak Indonesia.',
      solution: 'Memformulasikan camilan bar siap santap dengan teknik puffing sorgum suhu terkontrol, mengombinasikan protein nabati koro pedang untuk menciptakan profil asam amino lengkap.',
      process: '1. Uji proksimat kandungan makronutrisi dan serat kasar di laboratorium pangan.\n2. Panel uji organoleptik hedonik rasa dan tekstur dengan 100 responden.\n3. Perhitungan umur simpan metode Accelerated Shelf Life Testing (ASLT).\n4. Desain kemasan foil food-grade dengan nitrogen flushing.',
      techStack: ['Grain Popping Machine', 'Vacuum Food Dehydrator', 'Spectrophotometer Nutrient Analyzer', 'Nitrogen Flushing Sealer'],
      results: 'Kandungan serat pangan 3x lebih tinggi daripada oat bar komersial, indeks glikemik rendah (IG 42), serta umur simpan teruji stabil hingga 12 bulan.',
      impact: 'Menjadi mitra pasokan camilan sehat untuk atlet Pelatda Jawa Tengah dan membuka pasar penjualan retail di 18 toko oleh-oleh.'
    },
    {
      id: 'proj-air-quality-monitor',
      title: 'Sensor Jaringan Monitoring Kualitas Udara Real-Time Berbiaya Rendah',
      schoolId: 'smkn1-semarang',
      schoolName: 'SMK Negeri 1 Semarang',
      team: 'IoT Sensor Lab (Ahmad Zaky, Ilham Pratama, Citra Dewi)',
      mentor: 'Drs. Hendro Wibowo, M.Pd. & Budi Santosa, S.T.',
      category: 'Teknologi Informasi & IoT',
      year: 2026,
      status: 'published',
      featured: true,
      views: 3780,
      trlLevel: 'TRL 7 - Tersebar di 15 Titik Simpang Jalan Kota Semarang',
      coverImage: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=1200&auto=format&fit=crop&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=1000&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1000&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1562774053-701939374585?w=1000&auto=format&fit=crop&q=80'
      ],
      shortDesc: 'Stasiun pantau polusi udara modular pemantau partikulat PM2.5, PM10, CO, dan NO2 bertenaga panel surya mandiri dengan visualisasi heatmap publik.',
      problem: 'Stasiun Pemantau Kualitas Udara (SPKU) resmi pemerintah harganya mencapai miliaran rupiah per unit, sehingga jumlah titik pantau sangat terbatas dan tidak mampu memetakan polusi hiperlokal.',
      solution: 'Stasiun pemantau kompak berbiaya di bawah Rp 2,5 juta per node menggunakan sensor partikel laser terkalibrasi dan transmisi data LoRaWAN berdaya sangat hemat.',
      process: '1. Kalibrasi silang sensor laser PMS5003 terhadap alat referensi BMKG.\n2. Perancangan enclosure tahan hujan cuaca tropis bersirkulasi aktif.\n3. Pemasangan gateway penerima LoRa di atap gedung sekolah dengan jangkauan 7 km.\n4. Pembuatan portal web open-data indeks standar pencemar udara (ISPU).',
      techStack: ['Laser Particle Counter (PMS5003)', 'LoRaWAN 915 MHz', 'Solar Cell & LiFePO4 Battery', 'Grafana Open Dashboard', 'Node.js & InfluxDB Time-Series'],
      results: 'Akurasi pembacaan mencapai korelasi R² = 0.91 terhadap alat ukur standar referensi stasiun meteorologi dengan downtime operasional kurang dari 0.5% per bulan.',
      impact: 'Data real-time kini diakses secara bebas oleh warga dan dijadikan bahan rujukan riset rekayasa lalu lintas oleh akademisi universitas lokal.'
    },
    {
      id: 'proj-mini-ev-bravo',
      title: 'E-Bravo: Mini Electric Utility Vehicle untuk Logistik Kampus',
      schoolId: 'smkn2-surakarta',
      schoolName: 'SMK Negeri 2 Surakarta',
      team: 'EV Mobility Division (Wahyu Hidayat, Teguh Nugroho, Slamet Riyadi)',
      mentor: 'Drs. Sugiyarto, M.Pd. & Tri Haryono, S.T.',
      category: 'Otomotif & Mobilitas Listrik',
      year: 2026,
      status: 'published',
      featured: true,
      views: 6240,
      trlLevel: 'TRL 8 - Telah Diuji Jalan Sejauh 2.500 Km Tanpa Kendala',
      coverImage: 'https://images.unsplash.com/photo-1558441719-864c3997c667?w=1200&auto=format&fit=crop&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1558441719-864c3997c667?w=1000&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1486006920555-c77dce18193b?w=1000&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1000&auto=format&fit=crop&q=80'
      ],
      shortDesc: 'Mobil utilitas listrik mini berkapasitas angkut 450 kg dengan baterai LiFePO4 rakitan siswa, berdaya jelajah 85 km per pengisian daya untuk operasional tertutup.',
      problem: 'Tingginya emisi dan biaya bahan bakar kendaraan operasional internal di lingkungan kawasan industri, rumah sakit, dan kampus luas.',
      solution: 'Rancang bangun mobil listrik kompak berdimensi ramping dengan sasis tubular ringan, motor listrik BLDC 5 kW, serta sistem pengereman regeneratif cerdas.',
      process: '1. Perhitungan aerodinamika bodi dan simulasi distribusi bobot beban 50:50.\n2. Perakitan 16 cell baterai Lithium Iron Phosphate 72V 100Ah dengan Smart BMS.\n3. Pembuatan bodi fiberglass hand-laid dengan finishing cat oven poliester.\n4. Uji kelayakan jalan meliputi uji tanjakan 18 derajat dan pengereman basah.',
      techStack: ['BLDC Motor 5kW 72V', 'LiFePO4 Battery Pack 7.2 kWh', 'Smart BMS with Bluetooth CAN', 'Custom Tubular Steel Chassis', 'Regenerative Braking Controller'],
      results: 'Biaya konsumsi energi hanya Rp 320 per kilometer (setara 80% lebih hemat daripada bensin), dengan kecepatan maksimum dibatasi 45 km/jam demi keselamatan.',
      impact: 'Dipesan oleh 2 universitas negeri di Jawa Tengah sebagai armada operasional pengangkut logistik dan pemeliharaan taman kampus.'
    },
    {
      id: 'proj-animasi-lembayung',
      title: 'Film Animasi Pendek 3D "Lembayung Khatulistiwa"',
      schoolId: 'smkn4-malang',
      schoolName: 'SMK Negeri 4 Malang',
      team: 'Studio Animasi Grafika (Maya Anggraini, Daffa Ilham, Jessica Tan)',
      mentor: 'Drs. Gunawan Santoso, M.Si. & Vicky Herdian',
      category: 'Animasi & Multimedia',
      year: 2025,
      status: 'published',
      featured: true,
      views: 4120,
      trlLevel: 'TRL 9 - Tayang di Festival Film Animasi Internasional',
      coverImage: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1200&auto=format&fit=crop&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1000&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=1000&auto=format&fit=crop&q=80'
      ],
      shortDesc: 'Film animasi 3D berdurasi 9 menit mengangkat tema pelestarian satwa langka badak bercula satu di Taman Nasional Ujung Kulon dengan visual rendering fotorealistis.',
      problem: 'Kurangnya konten edukasi lingkungan hidup karya kreator muda Indonesia yang mampu menyentuh audiens global melalui visual animasi berkualitas bioskop.',
      solution: 'Memproduksi film animasi 3D dengan pipeline standar industri menggunakan motion capture, texturing berbasis procedural shader, dan tata suara surround 5.1.',
      process: '1. Penulisan naskah dan perancangan konsep seni 2D selama 2 bulan.\n2. Pemodelan karakter 3D berbasis topologi rigging fleksibel untuk ekspresi emosi detail.\n3. Motion capture aktor siswa dan penyelarasan animasi wajah.\n4. Rendering batch menggunakan render farm sekolah dan colour grading.',
      techStack: ['Autodesk Maya', 'Blender 3D Cycles', 'ZBrush Sculpting', 'Substance Painter', 'DaVinci Resolve Studio', 'Reaper Digital Audio Workstation'],
      results: 'Memenangkan Official Selection di ajang Festival Animasi Anak Internasional di Tokyo dan meraih Piala Juara Umum LKS Nasional Bidang Animasi 3D.',
      impact: 'Ditonton lebih dari 450.000 kali di platform publik dan digunakan oleh Kementerian LHK sebagai materi edukasi konservasi satwa dilindungi di sekolah dasar.'
    },
    {
      id: 'proj-telemedicine-kit',
      title: 'Telemedicine Portable Kit untuk Posyandu Pelosok 3T',
      schoolId: 'smkn1-semarang',
      schoolName: 'SMK Negeri 1 Semarang',
      team: 'HealthTech Vokasi (Nurul Fatihah, Aris Munandar, Gilang Ramadhan)',
      mentor: 'Budi Santosa, S.T. & dr. Alamsyah Sp.A (Mitra Industri Medis)',
      category: 'Kesehatan & Rekayasa Medis',
      year: 2026,
      status: 'published',
      featured: false,
      views: 2890,
      trlLevel: 'TRL 7 - Pengujian Integrasi Klinik Pratama',
      coverImage: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&auto=format&fit=crop&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1000&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=1000&auto=format&fit=crop&q=80'
      ],
      shortDesc: 'Koper medis portabel terintegrasi elektrokardiogram (EKG), stetoskop digital, spirometri, dan tensimeter bluetooth yang dapat berkonsultasi langsung dengan dokter spesialis di RSUD.',
      problem: 'Keterbatasan akses dokter spesialis di daerah 3T (Tertinggal, Terdepan, dan Terluar) sering memperlambat deteksi dini penyakit kardiovaskular dan komplikasi kehamilan.',
      solution: 'Koper diagnostik all-in-one tahan benturan dan debu IP67 dengan transmisi sinyal data tanda vital terenkripsi via jaringan satelit berdaya baterai 24 jam.',
      process: '1. Riset standarisasi sinyal biomedis ISO 13485 bersama dokter spesialis RSUD.\n2. Perancangan PCB filter noise biopotensial frekuensi rendah untuk EKG 3-lead.\n3. Pemrograman modul Bluetooth Low Energy (BLE) untuk streaming data audio stetoskop.\n4. Uji validasi perbandingan dengan alat diagnostik standar rumah sakit tipe B.',
      techStack: ['Analog Front-End ADS1293 (EKG)', 'Digital Stethoscope Microphone', 'Raspberry Pi Compute Module 4', 'Secure WebRTC Teleconsultation', 'IP67 Rugged Case'],
      results: 'Mampu merekam dan mentransmisikan sinyal detak jantung dan suara paru secara jernih dengan latensi di bawah 300 milidetik bahkan pada koneksi satelit pita sempit.',
      impact: 'Diujicobakan pada 5 posyandu desa terpencil di wilayah pedalaman dengan respon sangat positif dari bidan desa.'
    }
  ],

  achievements: [
    {
      id: 'ach-01',
      title: 'Medallion for Excellence - WorldSkills Competition',
      recipient: 'Rian Saputra & Tim Mekatronika',
      schoolId: 'smkn1-semarang',
      schoolName: 'SMK Negeri 1 Semarang',
      level: 'Internasional',
      year: 2025,
      category: 'Mekatronika & Otomasi Industri',
      medal: 'Medallion of Excellence',
      description: 'Mewakili Indonesia dan berhasil meraih penghargaan Medallion for Excellence bersaing dengan 34 negara peserta dalam perakitan lini produksi pabrik otomatis.',
      image: 'https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=800&auto=format&fit=crop&q=80'
    },
    {
      id: 'ach-02',
      title: 'Juara 1 Lomba Kompetensi Siswa (LKS) Tingkat Nasional',
      recipient: 'Aditya Pratama',
      schoolId: 'smkn2-surabaya',
      schoolName: 'SMK Negeri 2 Surabaya',
      level: 'Nasional',
      year: 2025,
      category: 'Artificial Intelligence & Robotics',
      medal: 'Emas',
      description: 'Meraih medali emas LKS Nasional ke-33 bidang Artificial Intelligence dengan proyek otomasi pengenalan pola sampah terpadu.',
      image: 'https://images.unsplash.com/photo-1578269174936-2709b6aeb913?w=800&auto=format&fit=crop&q=80'
    },
    {
      id: 'ach-03',
      title: 'Juara 1 Festival Inovasi & Kewirausahaan Siswa (FIKSI)',
      recipient: 'Melati Anggraini & Dinda Kirana',
      schoolId: 'smkn1-bawen',
      schoolName: 'SMK Negeri 1 Bawen',
      level: 'Nasional',
      year: 2025,
      category: 'Agribisnis, Agroteknologi & Kemaritiman',
      medal: 'Emas',
      description: 'Dianugerahi Medali Emas FIKSI Kemendikbudristek berkat inovasi hilirisasi pangan lokal sorgum bernilai ekonomis tinggi bagi petani.',
      image: 'https://images.unsplash.com/photo-1531545514256-b1400bc00f31?w=800&auto=format&fit=crop&q=80'
    },
    {
      id: 'ach-04',
      title: 'Best Animation Short Film - Tokyo Youth Media Showcase',
      recipient: 'Maya Anggraini & Studio Grafika',
      schoolId: 'smkn4-malang',
      schoolName: 'SMK Negeri 4 Malang',
      level: 'Internasional',
      year: 2025,
      category: 'Animasi & Media Kreatif',
      medal: 'Penghargaan Khusus Juri',
      description: 'Penghargaan internasional atas pencapaian teknis pencahayaan fotorealistis dan kekuatan narasi ekologis satwa endemik Indonesia.',
      image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&auto=format&fit=crop&q=80'
    },
    {
      id: 'ach-05',
      title: 'Juara 1 Cyber Security Defense Challenge Nasional',
      recipient: 'Rizky Fauzan & Tim SIJA',
      schoolId: 'smkn1-cimahi',
      schoolName: 'SMK Negeri 1 Cimahi',
      level: 'Nasional',
      year: 2025,
      category: 'Keamanan Siber & Jaringan',
      medal: 'Emas',
      description: 'Berhasil mempertahankan server simulasi infrastruktur kritis negara dari simulasi serangan siber brute force dan zero-day exploit.',
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&auto=format&fit=crop&q=80'
    },
    {
      id: 'ach-06',
      title: 'Juara 2 National Electric Vehicle Innovation Rally',
      recipient: 'Tim Otomotif E-Bravo',
      schoolId: 'smkn2-surakarta',
      schoolName: 'SMK Negeri 2 Surakarta',
      level: 'Nasional',
      year: 2024,
      category: 'Rancang Bangun Kendaraan Listrik',
      medal: 'Perak',
      description: 'Meraih peringkat kedua dalam efisiensi konsumsi daya kilowatt-hour pada kompetisi mobil listrik antar lembaga vokasi nasional.',
      image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&auto=format&fit=crop&q=80'
    }
  ],

  news: [
    {
      id: 'news-01',
      title: 'SMKN 1 Semarang Resmikan Teaching Factory Manufaktur Presisi Bersama Konsorsium Industri Jerman',
      date: '12 November 2026',
      author: 'Humas SMKN 1 Semarang',
      schoolId: 'smkn1-semarang',
      summary: 'Fasilitas baru senilai Rp 8,5 Miliar ini siap menerima pengerjaan suku cadang mesin perkakas dengan standar toleransi mikron.',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&auto=format&fit=crop&q=80'
    },
    {
      id: 'news-02',
      title: 'Pameran Karya Inovasi Vokasi 2026: 40 Prototipe Siswa Siap Diuji Hilirisasi Komersial',
      date: '05 November 2026',
      author: 'Redaksi Vokasi Nasional',
      schoolId: 'all',
      summary: 'Karya siswa SMK dari 38 provinsi dipamerkan dalam ekosistem digital nasional untuk menarik kemitraan investor dan dunia industri.',
      image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&auto=format&fit=crop&q=80'
    },
    {
      id: 'news-03',
      title: 'Kunjungan Kerja Tim Pengawasan Pelayanan Publik Ombudsman RI ke Sekolah Vokasi Percontohan',
      date: '28 Oktober 2026',
      author: 'Biro Komunikasi Publik',
      schoolId: 'all',
      summary: 'Ombudsman RI meninjau kesiapan tata kelola platform digital nasional dalam menjamin transparansi, kesetaraan akses, dan perlindungan karya siswa.',
      image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&auto=format&fit=crop&q=80'
    }
  ],

  categories: [
    { id: 'all', name: 'Semua Bidang Keahlian', count: 48900 },
    { id: 'Teknologi & Rekayasa', name: 'Teknologi & Rekayasa', count: 12450, icon: 'cpu' },
    { id: 'Teknologi Informasi & AI', name: 'Teknologi Informasi & AI', count: 9820, icon: 'terminal' },
    { id: 'Otomotif & Mobilitas Listrik', name: 'Otomotif & Kendaraan Listrik', count: 6410, icon: 'truck' },
    { id: 'Pertanian & Agroteknologi', name: 'Pertanian & Agroteknologi', count: 5200, icon: 'sprout' },
    { id: 'Desain Komunikasi Visual', name: 'Desain & Industri Kreatif', count: 4890, icon: 'palette' },
    { id: 'Animasi & Multimedia', name: 'Animasi & Multimedia', count: 3750, icon: 'film' },
    { id: 'Kuliner & Food Technology', name: 'Kuliner & Tata Boga Modern', count: 3200, icon: 'coffee' },
    { id: 'Kesehatan & Rekayasa Medis', name: 'Kesehatan & Farmasi Terapan', count: 1880, icon: 'heart-pulse' },
    { id: 'Bisnis & Manajemen Digital', name: 'Bisnis & Manajemen Digital', count: 1300, icon: 'briefcase' }
  ],

  provinces: [
    { name: 'Semua Provinsi', count: 14320 },
    { name: 'Jawa Barat', count: 2840 },
    { name: 'Jawa Tengah', count: 2410 },
    { name: 'Jawa Timur', count: 2650 },
    { name: 'DKI Jakarta', count: 780 },
    { name: 'DI Yogyakarta', count: 420 },
    { name: 'Banten', count: 890 },
    { name: 'Sumatera Utara', count: 950 },
    { name: 'Sumatera Barat', count: 540 },
    { name: 'Sulawesi Selatan', count: 680 },
    { name: 'Bali', count: 390 },
    { name: 'Kalimantan Timur', count: 420 },
    { name: 'Papua & Maluku', count: 360 }
  ],

  users: [
    {
      id: 'user-owner-01',
      email: 'owner@smkn1semarang.sch.id',
      password: 'smk123',
      name: 'Drs. Hendro Wibowo, M.Pd.',
      role: 'owner',
      title: 'Kepala Sekolah & Operator Resmi',
      schoolId: 'smkn1-semarang',
      schoolName: 'SMK Negeri 1 Semarang',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&auto=format&fit=crop&q=80'
    },
    {
      id: 'user-admin-01',
      email: 'admin@vokasi.kemdikbud.go.id',
      password: 'admin123',
      name: 'Dr. Pratama Yudha, S.T., M.T.',
      role: 'admin',
      title: 'Administrator Ekosistem Vokasi Nasional & Penjamin Tata Kelola Ombudsman',
      schoolId: null,
      schoolName: 'Direktorat Kemitraan & Penyelarasan DUDI / Perwakilan Ombudsman RI',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80'
    }
  ],

  auditLogs: [
    {
      id: 'log-01',
      timestamp: '17 Nov 2026, 09:30 WIB',
      user: 'Dr. Pratama Yudha, S.T., M.T. (Admin Nasional)',
      action: 'Verifikasi Identitas Institusi',
      target: 'SMK Negeri 1 Semarang (NPSN: 20328901)',
      status: 'Disetujui',
      details: 'Dokumen SK Pendirian dan izin operasional dinyatakan valid.'
    },
    {
      id: 'log-02',
      timestamp: '16 Nov 2026, 16:45 WIB',
      user: 'Drs. Hendro Wibowo, M.Pd. (Owner Sekolah)',
      action: 'Pengajuan Publikasi Karya',
      target: 'Sensor Jaringan Monitoring Kualitas Udara Real-time',
      status: 'Diajukan',
      details: 'Karya diajukan untuk tayang di Showcase Nasional.'
    },
    {
      id: 'log-03',
      timestamp: '16 Nov 2026, 17:10 WIB',
      user: 'Dr. Pratama Yudha, S.T., M.T. (Admin Nasional)',
      action: 'Persetujuan Publikasi Karya',
      target: 'Sensor Jaringan Monitoring Kualitas Udara Real-time',
      status: 'Disetujui',
      details: 'Lolos uji orisinalitas dan standar dokumentasi proyek.'
    },
    {
      id: 'log-04',
      timestamp: '15 Nov 2026, 11:15 WIB',
      user: 'Drs. Hendro Wibowo, M.Pd. (Owner Sekolah)',
      action: 'Pembaruan Data Website Sekolah',
      target: 'https://smkn1semarang.sch.id',
      status: 'Berhasil',
      details: 'Pembaruan tautan resmi portal sekolah dan nomor hotline pengaduan.'
    }
  ],

  pendingSubmissions: [
    {
      id: 'sub-01',
      projectId: 'proj-smart-welding',
      title: 'Sistem Deteksi Cacat Pengelasan Logam Berbasis Akustik AI',
      schoolId: 'smkn1-semarang',
      schoolName: 'SMK Negeri 1 Semarang',
      studentName: 'Bagas Aditya (Kelas XII Pemesinan)',
      category: 'Teknologi & Rekayasa',
      submittedDate: '17 Nov 2026',
      status: 'pending',
      summary: 'Perangkat portabel untuk mendeteksi retak mikro las di dalam pipa gas tanpa merusak struktur (Non-Destructive Testing).',
      coverImage: 'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?w=800&auto=format&fit=crop&q=80'
    },
    {
      id: 'sub-02',
      projectId: 'proj-hydroponic-melon',
      title: 'Melon Golden Hidroponik Rasa Madu Brik 15 dengan Kontrol Nutrisi Otomatis',
      schoolId: 'smkn1-bawen',
      schoolName: 'SMK Negeri 1 Bawen',
      studentName: 'Siti Rahmawati (Kelas XI Agribisnis)',
      category: 'Pertanian & Agroteknologi',
      submittedDate: '16 Nov 2026',
      status: 'pending',
      summary: 'Teknik budidaya presisi dalam greenhouse menghasilkan melon premium brix tinggi siap pasok supermarket.',
      coverImage: 'https://images.unsplash.com/photo-1592417817098-8f3d69104a47?w=800&auto=format&fit=crop&q=80'
    }
  ],

  // --- OMBUDSMAN PUBLIC SERVICE SUPERVISION & COMPLAINTS ---
  complaints: [
    {
      id: 'aduan-01',
      ticketNo: 'OMBUD-VOK-2026-081',
      date: '16 Nov 2026',
      complainant: 'Wali Murid Kelas X (Anonim)',
      contact: '0813-****-9921',
      schoolId: 'smkn1-semarang',
      schoolName: 'SMK Negeri 1 Semarang',
      category: 'Pungutan Liar (Pungli)',
      status: 'investigasi', // 'baru', 'investigasi', 'selesai', 'ditolak'
      priority: 'Tinggi',
      title: 'Dugaan Pungutan Biaya Uji Kompetensi Kejuruan Mandiri',
      description: 'Laporan adanya penarikan biaya sertifikasi kompetensi LSP-P1 sebesar Rp 450.000,- per siswa yang seharusnya telah ditanggung alokasi dana BOS Kinerja / BPOPP.',
      evidenceUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&auto=format&fit=crop&q=80',
      findings: 'Tim Ombudsman Perwakilan Jateng telah meminta keterangan Kepala Cabang Dinas Pendidikan Wilayah I. Pihak sekolah mengonfirmasi biaya tersebut inisiatif komite yang belum disahkan.',
      recommendation: 'Instruksikan penghentian pungutan dan pengembalian dana kepada wali murid dalam waktu 14 hari kerja.'
    },
    {
      id: 'aduan-02',
      ticketNo: 'OMBUD-VOK-2026-079',
      date: '14 Nov 2026',
      complainant: 'Alumni Angkatan 2025',
      contact: 'alumni_vokasi@gmail.com',
      schoolId: 'smkn2-surakarta',
      schoolName: 'SMK Negeri 2 Surakarta',
      category: 'Penahanan Ijazah',
      status: 'selesai',
      priority: 'Kritis',
      title: 'Ijazah Ditahan Akibat Tunggakan Iuran Pembangunan Bengkel',
      description: 'Siswa yang telah dinyatakan lulus 6 bulan lalu belum menerima blangko ijazah asli karena masih memiliki tunggakan uang sumbangan sukarela komite.',
      evidenceUrl: '',
      findings: 'Berdasarkan surat edaran pencegahan maladministrasi Ombudsman, penahanan hak dokumen kelulusan melanggar hak asasi siswa atas kesempatan kerja.',
      recommendation: 'Ijazah telah diserahkan tanpa syarat pada tanggal 15 Nov 2026 disaksikan Tim Pengawas Ombudsman.'
    },
    {
      id: 'aduan-03',
      ticketNo: 'OMBUD-VOK-2026-075',
      date: '12 Nov 2026',
      complainant: 'Forum Guru Produktif Kejuruan',
      contact: 'fgpk_jateng@gmail.com',
      schoolId: 'smkn1-kudus',
      schoolName: 'SMK Negeri 1 Kudus',
      category: 'Sarana Praktik Rusak / Mangkrak',
      status: 'baru',
      priority: 'Sedang',
      title: 'Bantuan Mesin CNC Bantuan Pusat Tidak Terpasang Daya Listrik',
      description: 'Mesin CNC bubut 3-Axis bantuan revitalisasi vokasi sejak 8 bulan lalu belum dapat difungsikan siswa karena gardu trafo daya sekolah belum ditingkatkan PLN.',
      evidenceUrl: '',
      findings: 'Perlu klarifikasi ke Dinas ESDM dan Dinas Pendidikan Provinsi untuk pembiayaan instalasi gardu listrik khusus bengkel.',
      recommendation: 'Jadwalkan mediasi tripartit antara Sekolah, Dinas Pendidikan, dan PLN ULP.'
    }
  ],

  // --- KEPATUHAN STANDAR PELAYANAN PUBLIK (UU 25/2009 & UU 37/2008) ---
  complianceEvaluations: [
    {
      id: 'comp-01',
      schoolId: 'smkn1-semarang',
      schoolName: 'SMK Negeri 1 Semarang',
      npsn: '20328901',
      province: 'Jawa Tengah',
      score: 92,
      zone: 'Hijau', // Hijau (88-100), Kuning (54-87.9), Merah (0-53.9)
      lastEvaluated: '10 Nov 2026',
      evaluator: 'Tim Ombudsman RI Perwakilan Jawa Tengah',
      criteria: {
        maklumatPelayanan: true,
        transparansiBiayaBOS: true,
        saranaAduanSP4N: true,
        domainMandiriAktif: true,
        fasilitasDisabilitas: true,
        transparansiPPDB: true,
        kompensasiKeterlambatan: false,
        ketersediaanSOP: true
      },
      notes: 'Kepatuhan Tinggi. Memiliki kanal hotline pengaduan mandiri dan publikasi RKAS terbuka di portal sekolah.'
    },
    {
      id: 'comp-02',
      schoolId: 'smkn1-bawen',
      schoolName: 'SMK Negeri 1 Bawen',
      npsn: '20320293',
      province: 'Jawa Tengah',
      score: 86,
      zone: 'Kuning',
      lastEvaluated: '08 Nov 2026',
      evaluator: 'Tim Verifikator Wilayah Jateng',
      criteria: {
        maklumatPelayanan: true,
        transparansiBiayaBOS: true,
        saranaAduanSP4N: false,
        domainMandiriAktif: true,
        fasilitasDisabilitas: false,
        transparansiPPDB: true,
        kompensasiKeterlambatan: false,
        ketersediaanSOP: true
      },
      notes: 'Zona Kuning (Kepatuhan Sedang). Perlu pengadaan jalur landai (ramp) disabilitas di gedung bengkel pertanian dan banner alur pengaduan SP4N-Lapor.'
    },
    {
      id: 'comp-03',
      schoolId: 'smkn2-surakarta',
      schoolName: 'SMK Negeri 2 Surakarta',
      npsn: '20327988',
      province: 'Jawa Tengah',
      score: 94,
      zone: 'Hijau',
      lastEvaluated: '15 Nov 2026',
      evaluator: 'Tim Pengawasan Pendidikan Ombudsman RI',
      criteria: {
        maklumatPelayanan: true,
        transparansiBiayaBOS: true,
        saranaAduanSP4N: true,
        domainMandiriAktif: true,
        fasilitasDisabilitas: true,
        transparansiPPDB: true,
        kompensasiKeterlambatan: true,
        ketersediaanSOP: true
      },
      notes: 'Kepatuhan Sangat Baik. Seluruh standar pelayanan publik UU No. 25/2009 terpenuhi dengan sistem antrean digital terintegrasi.'
    }
  ],

  // --- REKOMENDASI KEBIJAKAN STRATEGIS OMBUDSMAN ---
  recommendations: [
    {
      id: 'rec-01',
      refNumber: 'REK-OMBUD/VOK/XI/2026/04',
      date: '15 Nov 2026',
      title: 'Standarisasi Larangan Penahanan Ijazah dan Penghapusan Pungli Sertifikasi LSP SMK',
      targetAuthority: 'Kementerian Pendidikan Dasar & Menengah RI / Dinas Pendidikan Provinsi se-Indonesia',
      status: 'Dalam Pembahasan', // 'Menunggu Respons', 'Dalam Pembahasan', 'Telah Diterapkan'
      deadline: '15 Des 2026',
      summary: 'Mendesak penerbitan Surat Edaran Bersama pencegahan penahanan ijazah lulusan SMK serta penjaminan pembiayaan uji sertifikasi LSP-P1 melalui BOS Afirmasi tanpa beban biaya wali murid.',
      legalBasis: 'Pasal 8 UU No. 37 Tahun 2008 tentang Ombudsman RI & UU No. 25 Tahun 2009 tentang Pelayanan Publik'
    },
    {
      id: 'rec-02',
      refNumber: 'REK-OMBUD/VOK/X/2026/02',
      date: '28 Okt 2026',
      title: 'Perlindungan Hak Cipta, Paten & Royalti Siswa SMK atas Hilirisasi Produk TEFA',
      targetAuthority: 'Direktorat Jenderal Pendidikan Vokasi & Kemenkumham RI (DJKI)',
      status: 'Telah Diterapkan',
      deadline: '28 Nov 2026',
      summary: 'Regulasi wajib bagi setiap SMK penyelenggara Teaching Factory (TEFA) untuk mencantumkan nama siswa pencipta dalam sertifikat HKI dan skema bagi hasil penjualan produk inovasi ke pasar industri.',
      legalBasis: 'UU No. 28 Tahun 2014 tentang Hak Cipta & Prinsip Non-Diskriminasi Pelayanan Publik'
    }
  ],

  // --- TIM PENGAWAS & VERIFIKATOR NASIONAL ---
  verifiers: [
    {
      id: 'ver-01',
      name: 'Dr. Pratama Yudha, S.T., M.T.',
      nip: '197805122003121002',
      email: 'admin@vokasi.kemdikbud.go.id',
      office: 'Ombudsman RI Pusat (Keahlian Vokasi & DUDI)',
      role: 'Super Administrator / Lead Ombudsman',
      status: 'Aktif',
      phone: '0811-2233-4455'
    },
    {
      id: 'ver-02',
      name: 'Nur Azizah, S.H., M.H.',
      nip: '198402192008012004',
      email: 'azizah.ombudsman@gmail.com',
      office: 'Ombudsman RI Perwakilan Jawa Tengah',
      role: 'Verifikator Kepatuhan & Aduan',
      status: 'Aktif',
      phone: '0812-3456-7890'
    },
    {
      id: 'ver-03',
      name: 'Ir. Hendrawan Tri Saputra',
      nip: '198109042006041001',
      email: 'hendrawan.kurasi@vokasi.or.id',
      office: 'Ombudsman RI Perwakilan Jawa Barat',
      role: 'Kurator Inovasi & Rekayasa Teknik',
      status: 'Aktif',
      phone: '0813-9876-5432'
    }
  ],

  // --- EDUCOMMERCE & TEFA MARKET DATA (BERDASARKAN PROPOSAL EDUCOMMERCE) ---
  products: [
    {
      id: 'prod-01',
      name: 'Melon Golden Hidroponik Madu Brik 15 (Grade A)',
      storeCategory: 'Toko Boga',
      schoolId: 'smkn1-bawen',
      schoolName: 'SMK Negeri 1 Bawen',
      studentName: 'Siti Rahmawati & Tim TEFA Agribisnis',
      studentClass: 'Kelas XII Agribisnis Tanaman',
      price: 35000,
      stock: 24,
      unit: 'Buah (~1.8 kg)',
      weight: 1800,
      rating: 4.9,
      soldCount: 86,
      image: 'https://images.unsplash.com/photo-1592417817098-8f3d69104a47?w=800&auto=format&fit=crop&q=80',
      description: 'Melon golden hidroponik hasil budidaya presisi smart greenhouse SMK Negeri 1 Bawen. Daging buah renyah, beraroma madu harum, dan memiliki indeks kemanisan alami brix 15-16. Dipanen langsung dari kebun sekolah bebas pestisida.',
      deliveryOptions: ['pickup', 'courier'],
      status: 'active'
    },
    {
      id: 'prod-02',
      name: 'NutriSnack - Energy Bar Fungsional Sorgum & Koro Pedang (Box Isi 10)',
      storeCategory: 'Toko Boga',
      schoolId: 'smkn1-bawen',
      schoolName: 'SMK Negeri 1 Bawen',
      studentName: 'Melati Anggraini & Dinda Kirana',
      studentClass: 'Kelas XII Pengolahan Hasil Pertanian',
      price: 48000,
      stock: 45,
      unit: 'Box',
      weight: 350,
      rating: 4.8,
      soldCount: 142,
      image: 'https://images.unsplash.com/photo-1622484216850-c6517a0225d3?w=800&auto=format&fit=crop&q=80',
      description: 'Camilan sehat padat nutrisi tinggi serat pangan, bebas gluten (gluten-free) berbasis sorgum lokal dan koro pedang nusantara dengan madu hutan alami. Bersertifikasi izin edar P-IRT dan Halal resmi.',
      deliveryOptions: ['pickup', 'courier'],
      status: 'active'
    },
    {
      id: 'prod-03',
      name: 'Kemeja Ecoprint Pewarna Alami Daun Jati & Kenikir',
      storeCategory: 'Toko Busana',
      schoolId: 'smkn2-yogyakarta',
      schoolName: 'SMK Negeri 2 Yogyakarta',
      studentName: 'Nadia Putri & Tim Busana Kreatif',
      studentClass: 'Kelas XII Tata Busana',
      price: 185000,
      stock: 12,
      unit: 'Pcs (All Size M/L)',
      weight: 300,
      rating: 5.0,
      soldCount: 38,
      image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&auto=format&fit=crop&q=80',
      description: 'Kemeja katun premium motif ecoprint teknik pounding & steaming daun jati dan kenikir kebun sekolah. Setiap helai memiliki motif unik alami yang ramah lingkungan, sejuk di kulit, dan bernilai seni tinggi.',
      deliveryOptions: ['pickup', 'courier'],
      status: 'active'
    },
    {
      id: 'prod-04',
      name: 'Tote Bag Kanvas Kombinasi Batik Shibori Tradisional',
      storeCategory: 'Toko Busana',
      schoolId: 'smkn2-yogyakarta',
      schoolName: 'SMK Negeri 2 Yogyakarta',
      studentName: 'Bagas Wicaksono',
      studentClass: 'Kelas XI Desain Komunikasi & Kriya',
      price: 65000,
      stock: 28,
      unit: 'Pcs',
      weight: 200,
      rating: 4.9,
      soldCount: 75,
      image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=800&auto=format&fit=crop&q=80',
      description: 'Tas jinjing serbaguna berbahan kanvas tebal 14oz berpadu dengan motif celup shibori biru indigo alami. Dilengkapi ritsleting YKK kuat dan saku dalam untuk laptop 14 inci.',
      deliveryOptions: ['pickup', 'courier'],
      status: 'active'
    },
    {
      id: 'prod-05',
      name: 'Lampu Hias Meja Kayu Jati Akrilik Grafir 3D Laser',
      storeCategory: 'Toko Kriya',
      schoolId: 'smkn1-semarang',
      schoolName: 'SMK Negeri 1 Semarang',
      studentName: 'Bagas Aditya (TEFA Pemesinan & CNC)',
      studentClass: 'Kelas XII Teknik Pemesinan',
      price: 125000,
      stock: 15,
      unit: 'Unit',
      weight: 500,
      rating: 4.9,
      soldCount: 54,
      image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&auto=format&fit=crop&q=80',
      description: 'Lampu meja ambient bernuansa hangat dibuat dari kayu jati daur ulang bengkel furniture dipadu akrilik tebal 4mm grafir laser CNC 3D presisi tinggi. Menggunakan lampu LED warm white hemat energi USB 5V.',
      deliveryOptions: ['pickup', 'courier'],
      status: 'active'
    },
    {
      id: 'prod-06',
      name: 'Modul Pengendali Pompa Air Otomatis Cerdas ESP32 IoT',
      storeCategory: 'Toko Rekayasa & IoT',
      schoolId: 'smkn1-semarang',
      schoolName: 'SMK Negeri 1 Semarang',
      studentName: 'Ahmad Zaky & Tim IoT Vokasi',
      studentClass: 'Kelas XII Mekatronika',
      price: 165000,
      stock: 18,
      unit: 'Set Box Komplit',
      weight: 400,
      rating: 5.0,
      soldCount: 41,
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80',
      description: 'Perangkat otomatisasi pengisian tandon dan kontrol irigasi taman pintar terhubung ke aplikasi smartphone via Wi-Fi/Bluetooth. Dilengkapi sensor ketinggian air ultrasonik kedap air dan modul relay 10A.',
      deliveryOptions: ['pickup', 'courier'],
      status: 'active'
    },
    {
      id: 'prod-07',
      name: 'Kopi Robusta Merapi Biji Sangrai Medium Dark (Kemasan 250gr)',
      storeCategory: 'Toko Boga',
      schoolId: 'smkn2-yogyakarta',
      schoolName: 'SMK Negeri 2 Yogyakarta',
      studentName: 'Kelompok Wirausaha Siswa Karta',
      studentClass: 'Kelas XI Desain Kemasan & Barista',
      price: 65000,
      stock: 30,
      unit: 'Pouch 250gr',
      weight: 260,
      rating: 4.9,
      soldCount: 115,
      image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&auto=format&fit=crop&q=80',
      description: 'Kopi robusta lereng Gunung Merapi hasil binaan petani lokal, disangrai presisi di Teaching Factory roastery sekolah. Dikemas dalam pouch biodegradable ramah lingkungan berkatup satu arah.',
      deliveryOptions: ['pickup', 'courier'],
      status: 'active'
    }
  ],

  orders: [
    {
      id: 'ord-01',
      orderNumber: 'ORD-TEFA-2026-081',
      date: '16 Nov 2026',
      buyerName: 'Dra. Nurul Hidayah',
      buyerPhone: '0812-3344-5566',
      buyerRole: 'Guru / Tenaga Pendidik',
      schoolId: 'smkn1-semarang',
      schoolName: 'SMK Negeri 1 Semarang',
      items: [
        { productId: 'prod-05', name: 'Lampu Hias Meja Kayu Jati Akrilik Grafir 3D Laser', qty: 2, price: 125000 }
      ],
      subtotal: 250000,
      shippingCost: 0,
      totalAmount: 250000,
      shippingMethod: 'Ambil di Sekolah (Pick-up Bengkel TEFA)',
      shippingAddress: 'Bengkel Pemesinan & CNC SMKN 1 Semarang',
      paymentMethod: 'QRIS Nasional Terintegrasi',
      paymentStatus: 'Lunas',
      orderStatus: 'Siap Diambil di Sekolah',
      notes: 'Mohon dibungkus kotak kado untuk cenderamata tamu dinas.'
    },
    {
      id: 'ord-02',
      orderNumber: 'ORD-TEFA-2026-079',
      date: '15 Nov 2026',
      buyerName: 'Budi Santosa, S.T.',
      buyerPhone: '0813-8877-6655',
      buyerRole: 'Masyarakat Umum / Praktisi',
      schoolId: 'smkn1-semarang',
      schoolName: 'SMK Negeri 1 Semarang',
      items: [
        { productId: 'prod-06', name: 'Modul Pengendali Pompa Air Otomatis Cerdas ESP32 IoT', qty: 1, price: 165000 }
      ],
      subtotal: 165000,
      shippingCost: 15000,
      totalAmount: 180000,
      shippingMethod: 'Kurir Lokal / Ekspedisi (JNE/J&T)',
      shippingAddress: 'Jl. Gajah Mada No. 102, Semarang Tengah, Kota Semarang 50133',
      paymentMethod: 'E-Wallet (OVO / GoPay)',
      paymentStatus: 'Lunas',
      orderStatus: 'Dikirim via Kurir',
      notes: 'Resi kurir: JNE-SMG-9988271. Pengiriman aman dengan bubble wrap.'
    },
    {
      id: 'ord-03',
      orderNumber: 'ORD-TEFA-2026-072',
      date: '14 Nov 2026',
      buyerName: 'Hj. Siti Mariam',
      buyerPhone: '0811-2299-4411',
      buyerRole: 'Wali Murid',
      schoolId: 'smkn1-bawen',
      schoolName: 'SMK Negeri 1 Bawen',
      items: [
        { productId: 'prod-01', name: 'Melon Golden Hidroponik Madu Brik 15 (Grade A)', qty: 3, price: 35000 }
      ],
      subtotal: 105000,
      shippingCost: 0,
      totalAmount: 105000,
      shippingMethod: 'Ambil di Sekolah (Pick-up Bengkel TEFA)',
      shippingAddress: 'Greenhouse TEFA Agribisnis SMKN 1 Bawen',
      paymentMethod: 'Transfer Bank Virtual Account',
      paymentStatus: 'Lunas',
      orderStatus: 'Selesai',
      notes: 'Pesanan telah diambil langsung oleh pembeli dalam kondisi segar prima.'
    }
  ],

  entrepreneurshipEvaluations: [
    {
      id: 'eval-01',
      schoolId: 'smkn1-semarang',
      studentName: 'Bagas Aditya',
      class: 'Kelas XII Pemesinan 1',
      storeCategory: 'Toko Kriya & Manufaktur',
      productName: 'Lampu Hias Meja Kayu Jati Akrilik Grafir 3D Laser',
      itemsSold: 54,
      totalRevenue: 6750000,
      storeVisits: 890,
      conversionRate: '6.1%',
      score: 95,
      teacherGrade: 'A (Sangat Kompeten)',
      teacherNotes: 'Kemampuan pemasaran digital dan penyusunan deskripsi produk katalog sangat profesional. Layanan konsumen responsif dan stok selalu diperbarui tepat waktu.',
      evaluator: 'Tri Wibowo, S.T. (Guru Mapel Kewirausahaan & TEFA)',
      evaluationDate: '15 Nov 2026'
    },
    {
      id: 'eval-02',
      schoolId: 'smkn1-bawen',
      studentName: 'Siti Rahmawati',
      class: 'Kelas XII Agribisnis 2',
      storeCategory: 'Toko Boga & Agribisnis',
      productName: 'Melon Golden Hidroponik Madu Brik 15 (Grade A)',
      itemsSold: 86,
      totalRevenue: 3010000,
      storeVisits: 1240,
      conversionRate: '6.9%',
      score: 96,
      teacherGrade: 'A (Sangat Kompeten)',
      teacherNotes: 'Sangat teliti dalam manajemen mutu buah sebelum pengiriman. Rating kepuasan pelanggan mencapai 4.9 dari 5 bintang.',
      evaluator: 'Dra. Sri Wahyuni, M.Si. (Guru Pembimbing PjBL)',
      evaluationDate: '16 Nov 2026'
    },
    {
      id: 'eval-03',
      schoolId: 'smkn1-semarang',
      studentName: 'Ahmad Zaky',
      class: 'Kelas XII Mekatronika',
      storeCategory: 'Toko Rekayasa & IoT',
      productName: 'Modul Pengendali Pompa Air Otomatis Cerdas ESP32 IoT',
      itemsSold: 41,
      totalRevenue: 6765000,
      storeVisits: 750,
      conversionRate: '5.5%',
      score: 92,
      teacherGrade: 'A (Sangat Kompeten)',
      teacherNotes: 'Mampu memberikan petunjuk perakitan dan garansi produk yang jelas sehingga menumbuhkan kepercayaan pembeli.',
      evaluator: 'Budi Santosa, S.T.',
      evaluationDate: '12 Nov 2026'
    }
  ],

  partnershipInquiries: [
    {
      id: 'inq-01',
      date: '16 Nov 2026',
      contactName: 'Drs. H. Mulyadi, M.Pd.',
      schoolName: 'SMK Negeri 3 Surakarta',
      whatsapp: '0812-2938-4411',
      email: 'smkn3surakarta@sch.id',
      model: 'Sistem Bagi Hasil (Revenue Share)',
      departments: ['Tata Boga', 'Tata Busana', 'Kriya Kayu'],
      status: 'Dijadwalkan Demo',
      notes: 'Tertarik menerapkan EduCommerce untuk etalase boga dan butik busana siswa.'
    }
  ],

  // --- BURSA KERJA KHUSUS (BKK) & PORTAL KARIER ALUMNI SMK MITRA ---
  partnerCompanies: [
    {
      id: 'comp-astra',
      name: 'PT Astra Komponen Manufaktur Indonesia',
      sector: 'Otomotif & Manufaktur Presisi',
      city: 'Bekasi / Karawang',
      province: 'Jawa Barat',
      verifiedPartner: true,
      mouNumber: 'MOU-DUDI/2026/001',
      logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200&auto=format&fit=crop&q=80',
      description: 'Perusahaan manufaktur komponen kendaraan bermotor roda dua dan kendaraan listrik yang bermitra resmi dengan SMK Pusat Keunggulan.'
    },
    {
      id: 'comp-telkom',
      name: 'PT Telkom Infrastruktur & Jaringan Nusantara',
      sector: 'Telekomunikasi, TIK & Cloud',
      city: 'Jakarta Selatan & Semarang',
      province: 'DKI Jakarta',
      verifiedPartner: true,
      mouNumber: 'MOU-DUDI/2026/014',
      logo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=200&auto=format&fit=crop&q=80',
      description: 'Penyedia layanan jaringan fiber optik, IoT industri, dan pemeliharaan infrastruktur digital nasional.'
    },
    {
      id: 'comp-polytron',
      name: 'PT Hartono Elektronika Cerdas (Polytron Partner)',
      sector: 'Elektronika & Otomasi Industri',
      city: 'Kudus / Semarang',
      province: 'Jawa Tengah',
      verifiedPartner: true,
      mouNumber: 'MOU-DUDI/2026/022',
      logo: 'https://images.unsplash.com/photo-1554469384-e58fac16e23a?w=200&auto=format&fit=crop&q=80',
      description: 'Produsen perangkat elektronik rumah tangga pintar dan kendaraan listrik roda dua dengan fasilitas perakitan berstandar global.'
    },
    {
      id: 'comp-agrotech',
      name: 'PT Agri Pangan Lestari Nusantara',
      sector: 'Agribisnis & Teknologi Pangan',
      city: 'Kab. Semarang / Yogyakarta',
      province: 'Jawa Tengah',
      verifiedPartner: true,
      mouNumber: 'MOU-DUDI/2026/031',
      logo: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=200&auto=format&fit=crop&q=80',
      description: 'Perusahaan agribisnis modern berbasis smart greenhouse hidroponik dan hilirisasi produk pangan ekspor.'
    },
    {
      id: 'comp-kreatif',
      name: 'PT Karya Visual & Media Digital',
      sector: 'Industri Kreatif, DKV & Multimedia',
      city: 'Kota Bandung',
      province: 'Jawa Barat',
      verifiedPartner: true,
      mouNumber: 'MOU-DUDI/2026/045',
      logo: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=200&auto=format&fit=crop&q=80',
      description: 'Studio produksi animasi 3D, desain kemasan UMKM, dan pengembangan antarmuka digital berskala Asia Tenggara.'
    },
    {
      id: 'comp-hospitality',
      name: 'PT Boga Rasa & Hospitality Indonesia',
      sector: 'Kuliner, Pastry & Perhotelan',
      city: 'Kota Surabaya / Malang',
      province: 'Jawa Timur',
      verifiedPartner: true,
      mouNumber: 'MOU-DUDI/2026/053',
      logo: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=200&auto=format&fit=crop&q=80',
      description: 'Jaringan central kitchen, katering maskapai penerbangan, dan artisan bakery bersertifikasi HACCP & Halal.'
    }
  ],

  jobs: [
    {
      id: 'job-01',
      title: 'Operator Mesin CNC & Quality Control Presisi',
      companyId: 'comp-astra',
      companyName: 'PT Astra Komponen Manufaktur Indonesia',
      companyLogo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200&auto=format&fit=crop&q=80',
      industrySector: 'Otomotif & Manufaktur',
      location: 'Kawasan Industri KIIC Karawang',
      province: 'Jawa Barat',
      jobType: 'Full-Time (Karyawan Tetap/PKWT)',
      salaryRange: 'Rp 5.400.000 - Rp 6.800.000 / bln',
      quota: 45,
      appliedCount: 18,
      minGraduationYear: 'Lulusan 2024 - 2026 / Kelas XII Siap Lulus',
      targetMajors: ['Teknik Pemesinan', 'Teknik Mekatronika', 'Teknik Otomotif'],
      exclusiveForPartnerSMK: true,
      partnerSchoolsScope: 'Khusus Siswa & Alumni SMK Mitra Vokasi Indonesia',
      requirements: [
        'Lulusan atau siswa tingkat akhir (Kelas XII) dari SMK yang telah bekerja sama dengan Vokasi Indonesia.',
        'Memahami pembacaan gambar teknik (AutoCAD / SolidWorks) dan alat ukur mikrometer/jangka sorong.',
        'Nilai praktik bengkel / sertifikat kompetensi BNSP di bidang pemesinan atau mekatronika menjadi nilai tambah.',
        'Bersedia ditempatkan di pabrik manufaktur Kawasan Industri Karawang.'
      ],
      benefits: [
        'Gaji pokok sesuai UMK industri manufaktur + tunjangan shift & makan',
        'BPJS Kesehatan, BPJS Ketenagakerjaan & Jaminan Kecelakaan Kerja',
        'Program pelatihan sertifikasi teknis lanjutan & jenjang karier supervisor',
        'Gratis biaya seleksi 100% (Bebas Pungli, Diawasi BKK & Ombudsman)'
      ],
      description: 'Dibutuhkan segera lulusan SMK mitra berkompetensi Teknik Pemesinan dan Mekatronika untuk mengoperasikan mesin CNC Milling/Lathe 3-5 axis serta melakukan inspeksi dimensi presisi komponen otomotif.',
      deadline: '30 Des 2026',
      status: 'active',
      bkkFreeOfCharge: true
    },
    {
      id: 'job-02',
      title: 'Junior Teknisi Otomasi PLC & Robotika Industri',
      companyId: 'comp-polytron',
      companyName: 'PT Hartono Elektronika Cerdas (Polytron Partner)',
      companyLogo: 'https://images.unsplash.com/photo-1554469384-e58fac16e23a?w=200&auto=format&fit=crop&q=80',
      industrySector: 'Elektronika & Otomasi',
      location: 'Semarang & Kudus',
      province: 'Jawa Tengah',
      jobType: 'Full-Time (Ikatan Kerja SMK)',
      salaryRange: 'Rp 4.500.000 - Rp 6.000.000 / bln',
      quota: 30,
      appliedCount: 14,
      minGraduationYear: 'Lulusan 2024 - 2026 / Kelas XII',
      targetMajors: ['Teknik Mekatronika', 'Teknik Elektronika Industri', 'Teknik Ketenagalistrikan'],
      exclusiveForPartnerSMK: true,
      partnerSchoolsScope: 'Khusus Siswa & Alumni SMK Mitra Vokasi Indonesia',
      requirements: [
        'Alumni/siswa Kelas XII dari SMK Mitra terverifikasi NPSN.',
        'Menguasai dasar pemrograman PLC (Omron/Siemens), wiring panel kontrol, dan troubleshooting sensor.',
        'Memiliki portofolio proyek karya IoT/robotika di platform Vokasi Indonesia sangat diprioritaskan.'
      ],
      benefits: [
        'Asrama / tunjangan tempat tinggal untuk penempatan luar kota',
        'Tunjangan sertifikasi kompetensi industri & bonus kinerja produksi',
        'Beasiswa kuliah D3/S1 Teknik Elektro bagi karyawan berprestasi'
      ],
      description: 'Bergabung bersama tim engineering lini perakitan otomatis perangkat elektronik cerdas dan motor listrik. Fokus pada pemeliharaan sistem kontrol PLC, pneumatik, dan sensorik jalur produksi.',
      deadline: '25 Des 2026',
      status: 'active',
      bkkFreeOfCharge: true
    },
    {
      id: 'job-03',
      title: 'Junior Network Engineer & IoT Field Technician',
      companyId: 'comp-telkom',
      companyName: 'PT Telkom Infrastruktur & Jaringan Nusantara',
      companyLogo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=200&auto=format&fit=crop&q=80',
      industrySector: 'Telekomunikasi & TIK',
      location: 'Semarang, Bandung, & Jabodetabek',
      province: 'DKI Jakarta',
      jobType: 'Full-Time (Kontrak Industri 2 Tahun -> Tetap)',
      salaryRange: 'Rp 4.800.000 - Rp 6.500.000 / bln',
      quota: 50,
      appliedCount: 22,
      minGraduationYear: 'Lulusan 2024 - 2026',
      targetMajors: ['RPL & TKJ', 'Teknologi Informasi & AI', 'Teknik Elektronika'],
      exclusiveForPartnerSMK: true,
      partnerSchoolsScope: 'Khusus Siswa & Alumni SMK Mitra Vokasi Indonesia',
      requirements: [
        'Lulusan SMK Mitra program keahlian TKJ, RPL, atau Elektronika Komunikasi.',
        'Memahami konfigurasi router Mikrotik/Cisco dasar, splicing fiber optik, atau instalasi modul IoT.',
        'Jujur, teliti, dan mampu bekerja sama dalam tim lapangan.'
      ],
      benefits: [
        'Peralatan kerja & sertifikasi K3 Telekomunikasi ditanggung perusahaan',
        'Insentif proyek instalasi bulanan & BPJS lengkap',
        'Jalur rekrutmen prioritas khusus alumni SMK mitra tanpa biaya admin'
      ],
      description: 'Mengawal instalasi, pemeliharaan jaringan fiber optik FTTH, konfigurasi perangkat akses pelanggan korporat, serta integrasi sensor IoT smart city di wilayah Jawa.',
      deadline: '15 Jan 2027',
      status: 'active',
      bkkFreeOfCharge: true
    },
    {
      id: 'job-04',
      title: 'Teknisi Konversi & Perakitan Baterai Kendaraan Listrik (EV)',
      companyId: 'comp-astra',
      companyName: 'PT Astra Komponen Manufaktur Indonesia',
      companyLogo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200&auto=format&fit=crop&q=80',
      industrySector: 'Otomotif & Mobilitas Listrik',
      location: 'Cikarang Pusat, Bekasi',
      province: 'Jawa Barat',
      jobType: 'Full-Time & Pelatihan Bersertifikat',
      salaryRange: 'Rp 5.500.000 - Rp 7.000.000 / bln',
      quota: 25,
      appliedCount: 11,
      minGraduationYear: 'Lulusan 2025 - 2026',
      targetMajors: ['Teknik Otomotif & EV', 'Teknik Ketenagalistrikan', 'Teknik Mekatronika'],
      exclusiveForPartnerSMK: true,
      partnerSchoolsScope: 'Khusus Siswa & Alumni SMK Mitra Vokasi Indonesia',
      requirements: [
        'Alumni SMK Mitra jurusan Teknik Kendaraan Ringan, Teknik Sepeda Motor, atau Listrik.',
        'Memahami sistem kelistrikan DC tegangan aman, Battery Management System (BMS), dan keselamatan kerja kelistrikan.',
        'Diutamakan memiliki pengalaman proyek bengkel EV atau LKS Otomotif.'
      ],
      benefits: [
        'Pelatihan intensif perakitan Lithium-Ion Battery Pack 1 bulan (dibayar penuh)',
        'Tunjangan risiko kerja, makan siang, dan transportasi antar-jemput',
        'Kontrak kerja transparan dan bebas pungutan calo tenaga kerja'
      ],
      description: 'Menangani perakitan paket baterai motor listrik, kalibrasi BMS, pengujian performa dinamo BLDC, serta inspeksi kelistrikan kendaraan listrik generasi terbaru.',
      deadline: '10 Jan 2027',
      status: 'active',
      bkkFreeOfCharge: true
    },
    {
      id: 'job-05',
      title: 'Supervisor Greenhouse Smart Farming & Quality Control Pangan',
      companyId: 'comp-agrotech',
      companyName: 'PT Agri Pangan Lestari Nusantara',
      companyLogo: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=200&auto=format&fit=crop&q=80',
      industrySector: 'Pertanian & Agroteknologi',
      location: 'Bawen & Yogyakarta',
      province: 'Jawa Tengah',
      jobType: 'Full-Time',
      salaryRange: 'Rp 3.800.000 - Rp 5.200.000 / bln',
      quota: 20,
      appliedCount: 9,
      minGraduationYear: 'Lulusan 2024 - 2026',
      targetMajors: ['Agribisnis Tanaman', 'Agroteknologi Pangan', 'EduCommerce TEFA'],
      exclusiveForPartnerSMK: true,
      partnerSchoolsScope: 'Khusus Siswa & Alumni SMK Mitra Vokasi Indonesia',
      requirements: [
        'Lulusan SMK Mitra bidang Agribisnis Tanaman Pangan & Hortikultura atau Pengolahan Hasil Pertanian.',
        'Memahami budidaya hidroponik NFT/fertigasi tetes, pengecekan pH/TDS nutrisi, dan pascapanen standar ritel modern.'
      ],
      benefits: [
        'Bonus hasil panen & bagi hasil produksi kualitas Grade A',
        'Mess nyaman di area agrowisata modern & fasilitas makan',
        'Pelatihan sertifikasi GAP (Good Agricultural Practices)'
      ],
      description: 'Mengelola operasional greenhouse hidroponik berteknologi sensorik, pemantauan nutrisi tanaman otomatis, pengendalian mutu hasil panen (sorting & grading), serta kemitraan pasokan ke supermarket.',
      deadline: '20 Des 2026',
      status: 'active',
      bkkFreeOfCharge: true
    },
    {
      id: 'job-06',
      title: 'Junior 3D Artist, Motion Designer & Packaging Specialist',
      companyId: 'comp-kreatif',
      companyName: 'PT Karya Visual & Media Digital',
      companyLogo: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=200&auto=format&fit=crop&q=80',
      industrySector: 'Desain Komunikasi Visual & Animasi',
      location: 'Kota Bandung (Hybrid)',
      province: 'Jawa Barat',
      jobType: 'Full-Time / Project-Based Tetap',
      salaryRange: 'Rp 4.200.000 - Rp 6.000.000 / bln',
      quota: 15,
      appliedCount: 12,
      minGraduationYear: 'Lulusan 2024 - 2026 / Kelas XII',
      targetMajors: ['Desain Komunikasi Visual', 'Animasi & Multimedia', 'RPL'],
      exclusiveForPartnerSMK: true,
      partnerSchoolsScope: 'Khusus Siswa & Alumni SMK Mitra Vokasi Indonesia',
      requirements: [
        'Lulusan SMK Mitra jurusan DKV, Animasi, atau Multimedia.',
        'Menguasai Adobe Illustrator/Photoshop, Blender 3D, atau Figma.',
        'Menyertakan link portofolio karya siswa (dapat langsung menautkan karya dari Vokasi Indonesia).'
      ],
      benefits: [
        'Workstation spesifikasi tinggi & jam kerja fleksibel (Hybrid)',
        'Royalti hak cipta proyek komersial & tunjangan kesehatan',
        'Mentoring langsung oleh Senior Art Director studio internasional'
      ],
      description: 'Memproduksi aset visual 3D, animasi iklan komersial, serta desain kemasan produk untuk merek nasional dan produk UMKM binaan.',
      deadline: '05 Jan 2027',
      status: 'active',
      bkkFreeOfCharge: true
    },
    {
      id: 'job-07',
      title: 'Commis Chef, Pastry Baker & Food Quality Staff',
      companyId: 'comp-hospitality',
      companyName: 'PT Boga Rasa & Hospitality Indonesia',
      companyLogo: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=200&auto=format&fit=crop&q=80',
      industrySector: 'Kuliner & Food Technology',
      location: 'Surabaya & Bali',
      province: 'Jawa Timur',
      jobType: 'Full-Time',
      salaryRange: 'Rp 4.300.000 - Rp 5.800.000 / bln',
      quota: 35,
      appliedCount: 16,
      minGraduationYear: 'Lulusan 2024 - 2026',
      targetMajors: ['Tata Boga & Kuliner', 'Food Technology', 'Perhotelan'],
      exclusiveForPartnerSMK: true,
      partnerSchoolsScope: 'Khusus Siswa & Alumni SMK Mitra Vokasi Indonesia',
      requirements: [
        'Alumni SMK Mitra jurusan Tata Boga / Jasa Boga / Kuliner.',
        'Memahami standar kebersihan dapur (Hygiene & Sanitation), teknik pastry/bakery, atau pengolahan makanan skala katering industri.'
      ],
      benefits: [
        'Service charge bulanan, uang makan di tempat kerja, dan seragam lengkap',
        'Sertifikasi Keamanan Pangan & Peluang penempatan hotel bintang 4-5',
        'Jaminan proses rekrutmen langsung bersama BKK sekolah mitra tanpa biaya'
      ],
      description: 'Bertanggung jawab dalam penyiapan bahan baku (mise en place), produksi pastry/bakery, pengemasan higienis sesuai standar HACCP, serta inovasi menu sehat.',
      deadline: '28 Des 2026',
      status: 'active',
      bkkFreeOfCharge: true
    }
  ],

  jobApplications: [
    {
      id: 'japp-01',
      ticketCode: 'BKK-2026-841',
      jobId: 'job-01',
      jobTitle: 'Operator Mesin CNC & Quality Control Presisi',
      companyName: 'PT Astra Komponen Manufaktur Indonesia',
      studentName: 'Bagas Aditya Pratama',
      nisn: '0074512891',
      schoolId: 'smkn1-semarang',
      schoolName: 'SMK Negeri 1 Semarang',
      major: 'Teknik Pemesinan & CNC Precision',
      graduationYear: '2026 (Kelas XII Siap Lulus)',
      phone: '0812-8834-1122',
      email: 'bagas.aditya@smkn1smg.sch.id',
      portfolioLink: 'proj-05 (Lampu Hias Kayu Jati CNC Laser & TEFA Pemesinan)',
      experience: 'PKL 6 Bulan di Bengkel Manufaktur Presisi Semarang, nilai kompetensi CNC 95.',
      motivation: 'Siap berkontribusi mengoperasikan mesin CNC presisi dan menjaga standar QC nol cacat setelah lulus.',
      appliedDate: '29 Nov 2026',
      status: 'Panggilan Tes / Wawancara',
      schoolVerifiedNote: 'Direkomendasikan oleh Kepala BKK SMKN 1 Semarang (Lulusan terbaik TEFA Pemesinan).'
    },
    {
      id: 'japp-02',
      ticketCode: 'BKK-2026-849',
      jobId: 'job-02',
      jobTitle: 'Junior Teknisi Otomasi PLC & Robotika Industri',
      companyName: 'PT Hartono Elektronika Cerdas (Polytron Partner)',
      studentName: 'Ahmad Zaky Maulana',
      nisn: '0079123402',
      schoolId: 'smkn1-semarang',
      schoolName: 'SMK Negeri 1 Semarang',
      major: 'Teknik Mekatronika & Otomasi Industri',
      graduationYear: '2026 (Kelas XII Siap Lulus)',
      phone: '0857-4421-9988',
      email: 'zaky.meka@smkn1smg.sch.id',
      portfolioLink: 'proj-01 (Smart Energy Microgrid Controller & ESP32 IoT)',
      experience: 'Juara 1 LKS Mekatronika Jawa Tengah & aktif di TEFA IoT Sekolah.',
      motivation: 'Ingin mengaplikasikan keahlian PLC Omron/Siemens dan sistem otomasi pada lini manufaktur Polytron.',
      appliedDate: '30 Nov 2026',
      status: 'Direkomendasikan BKK Sekolah',
      schoolVerifiedNote: 'Berkas portofolio dan nilai praktik mekatronika tervalidasi.'
    },
    {
      id: 'japp-03',
      ticketCode: 'BKK-2026-855',
      jobId: 'job-05',
      jobTitle: 'Supervisor Greenhouse Smart Farming & Quality Control Pangan',
      companyName: 'PT Agri Pangan Lestari Nusantara',
      studentName: 'Siti Rahmawati',
      nisn: '0068234190',
      schoolId: 'smkn1-bawen',
      schoolName: 'SMK Negeri 1 Bawen',
      major: 'Agribisnis Tanaman Pangan & Hortikultura',
      graduationYear: '2025 (Alumni)',
      phone: '0821-7765-3321',
      email: 'siti.rahma@alumni.smkn1bawen.sch.id',
      portfolioLink: 'proj-03 (Smart Greenhouse IoT Hydroponics & TEFA Melon Golden)',
      experience: 'Pengelola unit EduCommerce Melon Golden Hidroponik SMKN 1 Bawen dengan penjualan 86+ unit.',
      motivation: 'Berpengalaman mengelola greenhouse pintar dan menjaga kualitas buah ekspor.',
      appliedDate: '01 Des 2026',
      status: 'Diterima Kerja',
      schoolVerifiedNote: 'Sudah menandatangani kontrak kerja awal melalui BKK SMKN 1 Bawen.'
    }
  ],

  companyPartnershipRequests: [
    {
      id: 'creq-01',
      companyName: 'PT Nusantara Energi Baterai',
      industrySector: 'Energi Terbarukan & Baterai EV',
      picName: 'Ir. Bagus Prabowo',
      picPosition: 'HR Talent Acquisition Manager',
      email: 'rekrutmen@nusantara-baterai.co.id',
      phone: '0811-9090-3344',
      location: 'Batang, Jawa Tengah',
      neededMajors: 'Teknik Ketenagalistrikan, Mekatronika, Teknik Pemesinan',
      estimatedQuota: 40,
      notes: 'Membutuhkan 40 lulusan SMK Mitra di Jawa Tengah untuk lini perakitan sel baterai industri Batang.',
      submittedDate: '01 Des 2026',
      status: 'Menunggu Verifikasi Admin'
    }
  ]
};

// Storage Engine
const VokasiStorage = {
  // Initialize storage if not present
  init() {
    try {
      const existing = localStorage.getItem(STORAGE_KEY);
      if (!existing) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_DATA));
        console.log('[VokasiStorage] Initialized database with demo seed data.');
      }
    } catch (e) {
      console.error('[VokasiStorage] Error initializing storage:', e);
    }
  },

  // Reset database back to default seed data
  reset() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_DATA));
      console.log('[VokasiStorage] Database reset to default seed data.');
      return true;
    } catch (e) {
      console.error('[VokasiStorage] Reset failed:', e);
      return false;
    }
  },

  // Read full raw database
  getDB() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (!data) {
        this.init();
        return INITIAL_DATA;
      }
      const parsed = JSON.parse(data);
      let needsSave = false;
      if (!parsed.complaints) { parsed.complaints = INITIAL_DATA.complaints || []; needsSave = true; }
      if (!parsed.complianceEvaluations) { parsed.complianceEvaluations = INITIAL_DATA.complianceEvaluations || []; needsSave = true; }
      if (!parsed.recommendations) { parsed.recommendations = INITIAL_DATA.recommendations || []; needsSave = true; }
      if (!parsed.verifiers) { parsed.verifiers = INITIAL_DATA.verifiers || []; needsSave = true; }
      if (!parsed.products || parsed.products.length === 0) { parsed.products = INITIAL_DATA.products || []; needsSave = true; }
      if (!parsed.orders || parsed.orders.length === 0) { parsed.orders = INITIAL_DATA.orders || []; needsSave = true; }
      if (!parsed.entrepreneurshipEvaluations || parsed.entrepreneurshipEvaluations.length === 0) { parsed.entrepreneurshipEvaluations = INITIAL_DATA.entrepreneurshipEvaluations || []; needsSave = true; }
      if (!parsed.partnershipInquiries) { parsed.partnershipInquiries = INITIAL_DATA.partnershipInquiries || []; needsSave = true; }
      if (!parsed.partnerCompanies || parsed.partnerCompanies.length === 0) { parsed.partnerCompanies = INITIAL_DATA.partnerCompanies || []; needsSave = true; }
      if (!parsed.jobs || parsed.jobs.length === 0) { parsed.jobs = INITIAL_DATA.jobs || []; needsSave = true; }
      if (!parsed.jobApplications) { parsed.jobApplications = INITIAL_DATA.jobApplications || []; needsSave = true; }
      if (!parsed.companyPartnershipRequests) { parsed.companyPartnershipRequests = INITIAL_DATA.companyPartnershipRequests || []; needsSave = true; }
      if (needsSave) this.saveDB(parsed);
      return parsed;
    } catch (e) {
      console.error('[VokasiStorage] Corrupt DB, falling back to seed:', e);
      return INITIAL_DATA;
    }
  },

  // Write full raw database
  saveDB(db) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
      return true;
    } catch (e) {
      console.error('[VokasiStorage] Failed to save DB:', e);
      return false;
    }
  },

  // --- SCHOOLS CRUD ---
  getSchools() {
    return this.getDB().schools || [];
  },

  getSchoolById(id) {
    const schools = this.getSchools();
    return schools.find(s => s.id === id) || null;
  },

  saveSchool(schoolData) {
    const db = this.getDB();
    const index = db.schools.findIndex(s => s.id === schoolData.id);
    if (index >= 0) {
      db.schools[index] = { ...db.schools[index], ...schoolData };
    } else {
      db.schools.unshift(schoolData);
    }
    this.saveDB(db);
    this.addAuditLog('Pembaruan Profil Sekolah', schoolData.name, 'Berhasil', 'Data profil sekolah berhasil disimpan.');
    return schoolData;
  },

  // --- PROJECTS CRUD ---
  getProjects() {
    return this.getDB().projects || [];
  },

  getProjectById(id) {
    const projects = this.getProjects();
    return projects.find(p => p.id === id) || null;
  },

  getProjectsBySchool(schoolId) {
    return this.getProjects().filter(p => p.schoolId === schoolId);
  },

  saveProject(projectData) {
    const db = this.getDB();
    if (!projectData.id) {
      projectData.id = 'proj-' + Date.now();
    }
    const index = db.projects.findIndex(p => p.id === projectData.id);
    if (index >= 0) {
      db.projects[index] = { ...db.projects[index], ...projectData };
    } else {
      db.projects.unshift(projectData);
    }
    this.saveDB(db);
    this.addAuditLog('Simpan Karya Siswa', projectData.title, 'Berhasil', `Karya siswa status: ${projectData.status}`);
    return projectData;
  },

  deleteProject(id) {
    const db = this.getDB();
    const proj = db.projects.find(p => p.id === id);
    const title = proj ? proj.title : id;
    db.projects = db.projects.filter(p => p.id !== id);
    this.saveDB(db);
    this.addAuditLog('Penghapusan Karya Siswa', title, 'Berhasil', 'Karya dihapus dari repositori sekolah.');
    return true;
  },

  // --- ACHIEVEMENTS CRUD ---
  getAchievements() {
    return this.getDB().achievements || [];
  },

  saveAchievement(achData) {
    const db = this.getDB();
    if (!achData.id) {
      achData.id = 'ach-' + Date.now();
    }
    const index = db.achievements.findIndex(a => a.id === achData.id);
    if (index >= 0) {
      db.achievements[index] = { ...db.achievements[index], ...achData };
    } else {
      db.achievements.unshift(achData);
    }
    this.saveDB(db);
    this.addAuditLog('Pembaruan Prestasi', achData.title, 'Berhasil', `Prestasi tingkat ${achData.level}`);
    return achData;
  },

  deleteAchievement(id) {
    const db = this.getDB();
    db.achievements = db.achievements.filter(a => a.id !== id);
    this.saveDB(db);
    return true;
  },

  // --- NEWS CRUD ---
  getNews() {
    return this.getDB().news || [];
  },

  saveNews(newsData) {
    const db = this.getDB();
    if (!newsData.id) {
      newsData.id = 'news-' + Date.now();
    }
    const index = db.news.findIndex(n => n.id === newsData.id);
    if (index >= 0) {
      db.news[index] = { ...db.news[index], ...newsData };
    } else {
      db.news.unshift(newsData);
    }
    this.saveDB(db);
    return newsData;
  },

  deleteNews(id) {
    const db = this.getDB();
    db.news = db.news.filter(n => n.id !== id);
    this.saveDB(db);
    return true;
  },

  // --- CATEGORIES & PROVINCES ---
  getCategories() {
    return this.getDB().categories || [];
  },

  getProvinces() {
    return this.getDB().provinces || [];
  },

  // --- ADMIN MODERATION & PENDING SUBMISSIONS ---
  getPendingSubmissions() {
    return this.getDB().pendingSubmissions || [];
  },

  approveSubmission(submissionId, feedbackNotes = 'Memenuhi standar publikasi nasional.') {
    const db = this.getDB();
    const sub = db.pendingSubmissions.find(s => s.id === submissionId);
    if (!sub) return false;

    // Convert to published project if not already
    const existing = db.projects.find(p => p.id === sub.projectId);
    if (existing) {
      existing.status = 'published';
    } else {
      db.projects.unshift({
        id: sub.projectId,
        title: sub.title,
        schoolId: sub.schoolId,
        schoolName: sub.schoolName,
        team: sub.studentName,
        mentor: 'Guru Pembimbing Kejuruan',
        category: sub.category,
        year: 2026,
        status: 'published',
        featured: false,
        views: 120,
        trlLevel: 'TRL 6 - Terverifikasi Standar Nasional',
        coverImage: sub.coverImage,
        gallery: [sub.coverImage],
        shortDesc: sub.summary,
        problem: 'Tantangan spesifik efisiensi di industri mitra.',
        solution: sub.summary,
        process: 'Tahapan riset terapan dan prototipe di teaching factory sekolah.',
        techStack: ['Standard Industry Tools', 'Precision Metrology', 'IoT/Microcontroller'],
        results: 'Telah teruji berfungsi baik sesuai kriteria kelulusan kompetensi.',
        impact: 'Meningkatkan kesiapan kerja siswa dan efisiensi industri lokal.'
      });
    }

    db.pendingSubmissions = db.pendingSubmissions.filter(s => s.id !== submissionId);
    this.saveDB(db);
    this.addAuditLog('Persetujuan Moderasi Publikasi', sub.title, 'Disetujui', `Catatan verifikator: ${feedbackNotes}`);
    return true;
  },

  rejectSubmission(submissionId, reason = 'Dokumentasi pengujian teknis perlu dilengkapi.') {
    const db = this.getDB();
    const sub = db.pendingSubmissions.find(s => s.id === submissionId);
    if (!sub) return false;

    db.pendingSubmissions = db.pendingSubmissions.filter(s => s.id !== submissionId);
    this.saveDB(db);
    this.addAuditLog('Penolakan Moderasi Publikasi', sub.title, 'Ditolak', `Alasan penolakan: ${reason}`);
    return true;
  },

  // --- OMBUDSMAN COMPLAINTS & MALADMINISTRATION ---
  getComplaints() {
    return this.getDB().complaints || [];
  },

  getComplaintById(id) {
    return this.getComplaints().find(c => c.id === id) || null;
  },

  saveComplaint(complaint) {
    const db = this.getDB();
    if (!db.complaints) db.complaints = [];
    const idx = db.complaints.findIndex(c => c.id === complaint.id);
    if (idx !== -1) {
      db.complaints[idx] = complaint;
      this.addAuditLog('Pembaruan Laporan Pengaduan', complaint.ticketNo, 'Diperbarui', `Status: ${complaint.status} • Kategori: ${complaint.category}`);
    } else {
      db.complaints.unshift(complaint);
      this.addAuditLog('Registrasi Pengaduan Baru', complaint.ticketNo, 'Dicatat', `Terlapor: ${complaint.schoolName}`);
    }
    this.saveDB(db);
    return complaint;
  },

  deleteComplaint(id) {
    const db = this.getDB();
    const c = (db.complaints || []).find(item => item.id === id);
    if (!c) return false;
    db.complaints = db.complaints.filter(item => item.id !== id);
    this.saveDB(db);
    this.addAuditLog('Penghapusan Laporan Pengaduan', c.ticketNo, 'Dihapus', `Entitas: ${c.schoolName}`);
    return true;
  },

  // --- KEPATUHAN STANDAR PELAYANAN PUBLIK ---
  getComplianceEvaluations() {
    return this.getDB().complianceEvaluations || [];
  },

  getComplianceById(id) {
    return this.getComplianceEvaluations().find(comp => comp.id === id) || null;
  },

  saveComplianceEvaluation(evalData) {
    const db = this.getDB();
    if (!db.complianceEvaluations) db.complianceEvaluations = [];
    const idx = db.complianceEvaluations.findIndex(c => c.id === evalData.id);
    if (idx !== -1) {
      db.complianceEvaluations[idx] = evalData;
      this.addAuditLog('Pembaruan Kepatuhan Sekolah', evalData.schoolName, 'Evaluasi', `Skor: ${evalData.score} (Zona ${evalData.zone})`);
    } else {
      db.complianceEvaluations.unshift(evalData);
      this.addAuditLog('Penilaian Kepatuhan Baru', evalData.schoolName, 'Tercatat', `Skor: ${evalData.score} (Zona ${evalData.zone})`);
    }
    this.saveDB(db);
    return evalData;
  },

  // --- REKOMENDASI STRATEGIS OMBUDSMAN ---
  getRecommendations() {
    return this.getDB().recommendations || [];
  },

  getRecommendationById(id) {
    return this.getRecommendations().find(r => r.id === id) || null;
  },

  saveRecommendation(rec) {
    const db = this.getDB();
    if (!db.recommendations) db.recommendations = [];
    const idx = db.recommendations.findIndex(r => r.id === rec.id);
    if (idx !== -1) {
      db.recommendations[idx] = rec;
      this.addAuditLog('Pembaruan Rekomendasi Ombudsman', rec.refNumber, 'Diperbarui', `Status: ${rec.status}`);
    } else {
      db.recommendations.unshift(rec);
      this.addAuditLog('Penerbitan Rekomendasi Baru', rec.refNumber, 'Diterbitkan', `Instansi: ${rec.targetAuthority}`);
    }
    this.saveDB(db);
    return rec;
  },

  deleteRecommendation(id) {
    const db = this.getDB();
    const r = (db.recommendations || []).find(item => item.id === id);
    if (!r) return false;
    db.recommendations = db.recommendations.filter(item => item.id !== id);
    this.saveDB(db);
    this.addAuditLog('Penghapusan Rekomendasi', r.refNumber, 'Dihapus', `Perihal: ${r.title}`);
    return true;
  },

  // --- TIM PENGAWAS & VERIFIKATOR ---
  getVerifiers() {
    return this.getDB().verifiers || [];
  },

  saveVerifier(verifier) {
    const db = this.getDB();
    if (!db.verifiers) db.verifiers = [];
    const idx = db.verifiers.findIndex(v => v.id === verifier.id);
    if (idx !== -1) {
      db.verifiers[idx] = verifier;
      this.addAuditLog('Pembaruan Akun Pengawas', verifier.name, 'Diperbarui', `Wilayah: ${verifier.office}`);
    } else {
      db.verifiers.unshift(verifier);
      this.addAuditLog('Penambahan Pengawas Baru', verifier.name, 'Terdaftar', `NIP: ${verifier.nip}`);
    }
    this.saveDB(db);
    return verifier;
  },

  deleteVerifier(id) {
    const db = this.getDB();
    const v = (db.verifiers || []).find(item => item.id === id);
    if (!v) return false;
    db.verifiers = db.verifiers.filter(item => item.id !== id);
    this.saveDB(db);
    this.addAuditLog('Penonaktifan Akun Pengawas', v.name, 'Dinonaktifkan', `NIP: ${v.nip}`);
    return true;
  },

  // --- EDUCOMMERCE & TEFA MARKET CRUD (PROPOSAL IMPLEMENTASI) ---
  getProducts() {
    return this.getDB().products || [];
  },

  getProductById(id) {
    return this.getProducts().find(p => p.id === id) || null;
  },

  getProductsBySchool(schoolId) {
    return this.getProducts().filter(p => p.schoolId === schoolId);
  },

  saveProduct(prodData) {
    const db = this.getDB();
    if (!db.products) db.products = [];
    if (!prodData.id) {
      prodData.id = 'prod-' + Date.now();
    }
    const idx = db.products.findIndex(p => p.id === prodData.id);
    if (idx !== -1) {
      db.products[idx] = { ...db.products[idx], ...prodData };
      this.addAuditLog('Pembaruan Produk TEFA', prodData.name, 'Diperbarui', `Harga: Rp ${Number(prodData.price).toLocaleString('id-ID')} • Stok: ${prodData.stock}`);
    } else {
      db.products.unshift(prodData);
      this.addAuditLog('Pendaftaran Produk TEFA Baru', prodData.name, 'Ditambahkan', `Toko: ${prodData.storeCategory} • Siswa: ${prodData.studentName}`);
    }
    this.saveDB(db);
    return prodData;
  },

  deleteProduct(id) {
    const db = this.getDB();
    const p = (db.products || []).find(item => item.id === id);
    if (!p) return false;
    db.products = db.products.filter(item => item.id !== id);
    this.saveDB(db);
    this.addAuditLog('Penghapusan Produk TEFA', p.name, 'Dihapus', `Kategori: ${p.storeCategory}`);
    return true;
  },

  // --- ORDERS & TRANSACTION ENGINE ---
  getOrders() {
    return this.getDB().orders || [];
  },

  getOrderById(id) {
    return this.getOrders().find(o => o.id === id || o.orderNumber === id) || null;
  },

  getOrdersBySchool(schoolId) {
    return this.getOrders().filter(o => o.schoolId === schoolId);
  },

  saveOrder(orderData) {
    const db = this.getDB();
    if (!db.orders) db.orders = [];
    if (!orderData.id) {
      orderData.id = 'ord-' + Date.now();
    }
    if (!orderData.orderNumber) {
      orderData.orderNumber = `ORD-TEFA-${new Date().getFullYear()}-${String(Math.floor(100 + Math.random() * 900))}`;
    }
    if (!orderData.date) {
      orderData.date = new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
    }

    const idx = db.orders.findIndex(o => o.id === orderData.id);
    if (idx !== -1) {
      db.orders[idx] = { ...db.orders[idx], ...orderData };
    } else {
      db.orders.unshift(orderData);
      // Reduce product stock accordingly
      if (orderData.items && Array.isArray(orderData.items)) {
        orderData.items.forEach(item => {
          const prod = (db.products || []).find(p => p.id === item.productId);
          if (prod && typeof prod.stock === 'number') {
            prod.stock = Math.max(0, prod.stock - (item.qty || 1));
            prod.soldCount = (prod.soldCount || 0) + (item.qty || 1);
          }
        });
      }
      this.addAuditLog('Transaksi Baru EduCommerce', orderData.orderNumber, 'Berhasil', `Total: Rp ${Number(orderData.totalAmount).toLocaleString('id-ID')} • Pembeli: ${orderData.buyerName}`);
    }
    this.saveDB(db);
    return orderData;
  },

  updateOrderStatus(id, newStatus, notes = '') {
    const db = this.getDB();
    const order = (db.orders || []).find(o => o.id === id);
    if (!order) return false;
    order.orderStatus = newStatus;
    if (notes) order.notes = notes;
    this.saveDB(db);
    this.addAuditLog('Pembaruan Status Pengiriman', order.orderNumber, 'Diperbarui', `Status: ${newStatus}`);
    return order;
  },

  // --- DASHBOARD LAPORAN GURU & PENILAIAN PRAKTIK KEWIRAUSAHAAN (TEFA / PjBL) ---
  getEntrepreneurshipEvaluations() {
    return this.getDB().entrepreneurshipEvaluations || [];
  },

  getEvaluationsBySchool(schoolId) {
    return this.getEntrepreneurshipEvaluations().filter(e => e.schoolId === schoolId);
  },

  saveEntrepreneurshipEvaluation(evalData) {
    const db = this.getDB();
    if (!db.entrepreneurshipEvaluations) db.entrepreneurshipEvaluations = [];
    if (!evalData.id) {
      evalData.id = 'eval-' + Date.now();
    }
    evalData.evaluationDate = new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });

    const idx = db.entrepreneurshipEvaluations.findIndex(e => e.id === evalData.id);
    if (idx !== -1) {
      db.entrepreneurshipEvaluations[idx] = { ...db.entrepreneurshipEvaluations[idx], ...evalData };
      this.addAuditLog('Pembaruan Nilai Praktik TEFA', evalData.studentName, 'Dinilai', `Predikat: ${evalData.teacherGrade} (Skor: ${evalData.score})`);
    } else {
      db.entrepreneurshipEvaluations.unshift(evalData);
      this.addAuditLog('Input Nilai Kewirausahaan Siswa', evalData.studentName, 'Tercatat', `Predikat: ${evalData.teacherGrade} (Skor: ${evalData.score})`);
    }
    this.saveDB(db);
    return evalData;
  },

  // --- FORMULIR KEMITRAAN EDUCOMMERCE ---
  getPartnershipInquiries() {
    return this.getDB().partnershipInquiries || [];
  },

  savePartnershipInquiry(inquiryData) {
    const db = this.getDB();
    if (!db.partnershipInquiries) db.partnershipInquiries = [];
    if (!inquiryData.id) {
      inquiryData.id = 'inq-' + Date.now();
    }
    inquiryData.date = new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
    inquiryData.status = 'Menunggu Demo';
    db.partnershipInquiries.unshift(inquiryData);
    this.saveDB(db);
    this.addAuditLog('Pengajuan Kemitraan EduCommerce', inquiryData.schoolName, 'Diajukan', `Model: ${inquiryData.model}`);
    return inquiryData;
  },

  // Agregasi Statistik EduCommerce
  getEduCommerceStats() {
    const products = this.getProducts();
    const orders = this.getOrders();
    const evaluations = this.getEntrepreneurshipEvaluations();

    const totalRevenue = orders.reduce((sum, o) => sum + (o.paymentStatus === 'Lunas' ? (o.totalAmount || 0) : 0), 0);
    const totalSold = products.reduce((sum, p) => sum + (p.soldCount || 0), 0);

    return {
      totalProducts: products.length,
      activeProducts: products.filter(p => p.status === 'active').length,
      totalOrders: orders.length,
      completedOrders: orders.filter(o => o.orderStatus === 'Selesai').length,
      totalRevenue,
      totalSold,
      studentsAssessed: evaluations.length
    };
  },

  // --- BURSA KERJA KHUSUS (BKK) & PORTAL KARIER ALUMNI SMK MITRA ---
  getPartnerCompanies() {
    return this.getDB().partnerCompanies || [];
  },

  savePartnerCompany(companyData) {
    const db = this.getDB();
    if (!db.partnerCompanies) db.partnerCompanies = [];
    if (!companyData.id) {
      companyData.id = 'comp-' + Date.now();
    }
    const idx = db.partnerCompanies.findIndex(c => c.id === companyData.id);
    if (idx !== -1) {
      db.partnerCompanies[idx] = { ...db.partnerCompanies[idx], ...companyData };
      this.addAuditLog('Pembaruan Mitra DUDI', companyData.name, 'Diperbarui', `Sektor: ${companyData.sector}`);
    } else {
      db.partnerCompanies.unshift(companyData);
      this.addAuditLog('Registrasi Mitra Perusahaan DUDI', companyData.name, 'Terverifikasi', `MoU: ${companyData.mouNumber || 'Baru'}`);
    }
    this.saveDB(db);
    return companyData;
  },

  getJobs() {
    return this.getDB().jobs || [];
  },

  getJobById(id) {
    return this.getJobs().find(j => j.id === id) || null;
  },

  saveJob(jobData) {
    const db = this.getDB();
    if (!db.jobs) db.jobs = [];
    if (!jobData.id) {
      jobData.id = 'job-' + Date.now();
    }
    const idx = db.jobs.findIndex(j => j.id === jobData.id);
    if (idx !== -1) {
      db.jobs[idx] = { ...db.jobs[idx], ...jobData };
      this.addAuditLog('Pembaruan Lowongan BKK', jobData.title, 'Diperbarui', `${jobData.companyName} • Kuota: ${jobData.quota}`);
    } else {
      jobData.appliedCount = jobData.appliedCount || 0;
      jobData.exclusiveForPartnerSMK = true;
      jobData.bkkFreeOfCharge = true;
      db.jobs.unshift(jobData);
      this.addAuditLog('Publikasi Lowongan Alumni SMK Baru', jobData.title, 'Aktif', `${jobData.companyName} • Kuota: ${jobData.quota} orang`);
    }
    this.saveDB(db);
    return jobData;
  },

  deleteJob(id) {
    const db = this.getDB();
    const job = (db.jobs || []).find(j => j.id === id);
    if (!job) return false;
    db.jobs = db.jobs.filter(j => j.id !== id);
    this.saveDB(db);
    this.addAuditLog('Penghapusan Lowongan BKK', job.title, 'Dihapus', `Perusahaan: ${job.companyName}`);
    return true;
  },

  getJobApplications() {
    return this.getDB().jobApplications || [];
  },

  getJobApplicationsBySchool(schoolId) {
    return this.getJobApplications().filter(app => app.schoolId === schoolId);
  },

  getJobApplicationByTicket(queryStr) {
    const q = (queryStr || '').toLowerCase().trim();
    if (!q) return [];
    return this.getJobApplications().filter(app =>
      (app.ticketCode && app.ticketCode.toLowerCase() === q) ||
      (app.nisn && app.nisn.toLowerCase() === q) ||
      (app.studentName && app.studentName.toLowerCase().includes(q))
    );
  },

  saveJobApplication(appData) {
    const db = this.getDB();
    if (!db.jobApplications) db.jobApplications = [];
    if (!appData.id) {
      appData.id = 'japp-' + Date.now();
    }
    if (!appData.ticketCode) {
      appData.ticketCode = `BKK-${new Date().getFullYear()}-${String(Math.floor(100 + Math.random() * 899))}`;
    }
    if (!appData.appliedDate) {
      appData.appliedDate = new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
    }
    if (!appData.status) {
      appData.status = 'Menunggu Seleksi BKK';
    }

    const idx = db.jobApplications.findIndex(a => a.id === appData.id);
    if (idx !== -1) {
      db.jobApplications[idx] = { ...db.jobApplications[idx], ...appData };
    } else {
      db.jobApplications.unshift(appData);
      const job = (db.jobs || []).find(j => j.id === appData.jobId);
      if (job) {
        job.appliedCount = (job.appliedCount || 0) + 1;
      }
      this.addAuditLog('Lamaran Alumni SMK Mitra', `${appData.studentName} (${appData.schoolName})`, 'Terkirim', `Posisi: ${appData.jobTitle} • Tiket: ${appData.ticketCode}`);
    }
    this.saveDB(db);
    return appData;
  },

  updateJobApplicationStatus(id, newStatus, schoolVerifiedNote = '') {
    const db = this.getDB();
    const app = (db.jobApplications || []).find(a => a.id === id);
    if (!app) return null;
    app.status = newStatus;
    if (schoolVerifiedNote) {
      app.schoolVerifiedNote = schoolVerifiedNote;
    }
    this.saveDB(db);
    this.addAuditLog('Pembaruan Status Rekrutmen BKK', app.studentName, newStatus, `${app.jobTitle} • ${app.schoolName}`);
    return app;
  },

  getCompanyPartnershipRequests() {
    return this.getDB().companyPartnershipRequests || [];
  },

  saveCompanyPartnershipRequest(reqData) {
    const db = this.getDB();
    if (!db.companyPartnershipRequests) db.companyPartnershipRequests = [];
    if (!reqData.id) {
      reqData.id = 'creq-' + Date.now();
    }
    reqData.submittedDate = new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
    reqData.status = reqData.status || 'Menunggu Verifikasi Admin';
    db.companyPartnershipRequests.unshift(reqData);
    this.saveDB(db);
    this.addAuditLog('Pengajuan Mitra Perusahaan Rekrutmen', reqData.companyName, 'Diajukan', `Estimasi Kuota: ${reqData.estimatedQuota} Lulusan SMK`);
    return reqData;
  },

  updateCompanyRequestStatus(id, newStatus) {
    const db = this.getDB();
    const req = (db.companyPartnershipRequests || []).find(r => r.id === id);
    if (!req) return null;
    req.status = newStatus;
    this.saveDB(db);
    this.addAuditLog('Verifikasi Mitra Perusahaan', req.companyName, newStatus, `PIC: ${req.picName}`);
    return req;
  },

  getCareerStats() {
    const jobs = this.getJobs();
    const companies = this.getPartnerCompanies();
    const apps = this.getJobApplications();
    const activeJobs = jobs.filter(j => j.status === 'active');
    const totalQuota = activeJobs.reduce((sum, j) => sum + (Number(j.quota) || 0), 0);
    const hiredCount = apps.filter(a => a.status === 'Diterima Kerja').length;

    return {
      totalJobs: jobs.length,
      activeJobs: activeJobs.length,
      totalCompanies: companies.length,
      totalQuota,
      totalApplications: apps.length,
      hiredCount
    };
  },

  // --- AUDIT LOGS ---
  getAuditLogs() {
    return this.getDB().auditLogs || [];
  },

  addAuditLog(action, target, status, details) {
    const db = this.getDB();
    const currentUser = this.getCurrentUser();
    const userName = currentUser ? `${currentUser.name} (${currentUser.role === 'admin' ? 'Admin Nasional' : 'Owner Sekolah'})` : 'Sistem Otomatis';
    
    const now = new Date();
    const dateStr = now.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }) + ', ' +
                    now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB';

    const newLog = {
      id: 'log-' + Date.now(),
      timestamp: dateStr,
      user: userName,
      action,
      target,
      status,
      details
    };

    if (!db.auditLogs) db.auditLogs = [];
    db.auditLogs.unshift(newLog);
    if (db.auditLogs.length > 50) db.auditLogs.pop(); // keep last 50 logs
    this.saveDB(db);
    return newLog;
  },

  // --- AUTHENTICATION & SESSION ---
  login(email, password) {
    const db = this.getDB();
    const user = db.users.find(u => u.email.toLowerCase() === email.toLowerCase().trim() && u.password === password);
    if (user) {
      const sessionUser = { ...user };
      delete sessionUser.password;
      localStorage.setItem(AUTH_KEY, JSON.stringify(sessionUser));
      this.addAuditLog('Login Pengguna', user.email, 'Berhasil', `Akses peran: ${user.role}`);
      return { success: true, user: sessionUser };
    }
    return { success: false, message: 'Email atau kata sandi tidak valid. Gunakan akun simulasi demo.' };
  },

  logout() {
    const currentUser = this.getCurrentUser();
    if (currentUser) {
      this.addAuditLog('Logout Pengguna', currentUser.email, 'Berhasil', 'Sesi diakhiri secara normal.');
    }
    localStorage.removeItem(AUTH_KEY);
    return true;
  },

  getCurrentUser() {
    try {
      const data = localStorage.getItem(AUTH_KEY);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      return null;
    }
  },

  // Helper for quick switch in demo simulation
  setDemoSession(role = 'owner') {
    const db = this.getDB();
    const user = db.users.find(u => u.role === role);
    if (user) {
      const sessionUser = { ...user };
      delete sessionUser.password;
      localStorage.setItem(AUTH_KEY, JSON.stringify(sessionUser));
      return sessionUser;
    }
    return null;
  }
};

// Auto-run init
VokasiStorage.init();

// Export to window for global browser usage
window.VokasiStorage = VokasiStorage;
