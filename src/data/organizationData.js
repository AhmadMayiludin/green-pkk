export const organizationHierarchy = {
  ketua: {
    id: "ketua",
    title: "Ketua KKN",
    name: "Muhammad Rian",
    role: "Pimpinan Umum & Pengawas Kebijakan",
    iconName: "ShieldAlert",
  },
  koordinators: [
    {
      id: "pengumpulan",
      title: "Koordinator Pengumpulan",
      name: "Andi Wijaya",
      role: "Logistik Sampah & Hubungan Warga",
      iconName: "Truck",
    },
    {
      id: "produksi",
      title: "Koordinator Produksi",
      name: "Siti Aminah",
      role: "Standarisasi & Kontrol Kualitas Botol",
      iconName: "Settings",
    },
    {
      id: "kreatif",
      title: "Koordinator Kreatif",
      name: "Fajar Nugraha",
      role: "Desain Susunan & Modifikasi Produk",
      iconName: "Paintbrush",
    },
  ],
  administrasi: {
    id: "administrasi",
    title: "Administrasi & Sekertariat",
    name: "Lilis Karlina",
    role: "Pencatatan Bobot & Keuangan Kelompok",
    iconName: "ClipboardList",
  },
};

export const jobDescriptionsData = [
  {
    id: "ketua",
    title: "Ketua KKN",
    description: "Bertanggung jawab atas koordinasi makro program Green PKK, menjaga hubungan kemitraan dengan Pemerintah Desa Setiajaya, dan memastikan integrasi seluruh divisi berjalan menuju target utama kelestarian desa.",
    duties: [
      "Menyusun perencanaan kerja program dan mengawasi timeline pelaksanaan.",
      "Mengadakan rapat koordinasi mingguan bersama seluruh koordinator divisi.",
      "Melakukan audiensi berkala dengan Kepala Desa dan jajaran staf RT/RW.",
      "Menandatangani laporan pertanggungjawaban akhir ke pihak kampus UBP Karawang."
    ],
    target: "100% integrasi program terlaksana tepat waktu tanpa konflik internal, dan kemitraan legal desa ditandatangani.",
  },
  {
    id: "pengumpulan",
    title: "Koordinator Pengumpulan",
    description: "Memimpin rantai pasokan bahan baku plastik kering dari rumah tangga warga. Bertanggung jawab atas sosialisasi langsung sistem pemilahan sampah di lapangan dan mengelola posko penampungan botol plastik.",
    duties: [
      "Memetakan kantong-kantong sampah plastik potensial di RT/RW target.",
      "Melakukan koordinasi dengan bank sampah desa (jika ada) dan karang taruna lokal.",
      "Membagikan pamflet panduan pemilahan plastik kepada warga sekitar.",
      "Mengatur jadwal transportasi jemput bola plastik bersih dari rumah warga."
    ],
    target: "Pengumpulan minimal 100 kg sampah plastik bersih dan kering dalam waktu kurang dari 3 bulan.",
  },
  {
    id: "produksi",
    title: "Koordinator Produksi",
    description: "Bertanggung jawab atas proses manufaktur ecobrick secara fisik. Divisi ini mengawasi kebersihan bahan pengisi, memastikan tingkat kepadatan tinggi, dan menimbang kelayakan setiap botol sebelum siap dirakit.",
    duties: [
      "Menguji standar kebersihan dan kekeringan plastik pengisi agar tidak berjamur.",
      "Mengajar warga dan anak-anak tentang metode memasukkan plastik pakai stik kayu pendorong.",
      "Melakukan penimbangan berat botol (minimal 200 gram untuk botol PET 600ml).",
      "Mengelompokkan botol ecobrick yang lolos uji kelayakan ke dalam rak penyimpanan."
    ],
    target: "Memastikan minimal 150+ botol ecobrick lolos standarisasi kelayakan dengan berat rata-rata >200 gram.",
  },
  {
    id: "kreatif",
    title: "Koordinator Kreatif",
    description: "Merekayasa botol ecobrick yang telah terkumpul dan teruji kelayakannya menjadi barang modular bernilai dekoratif dan ergonomis, seperti kursi santai, meja modular, dan ornamen pot tanaman desa.",
    duties: [
      "Membuat sketsa desain produk modular yang ergonomis dan aman diduduki.",
      "Menentukan pola penyusunan botol (misalnya susunan melingkar atau persegi berkaki).",
      "Merekatkan botol-botol ecobrick memakai sealent silikon kekuatan tinggi.",
      "Melapisi permukaan susunan ecobrick dengan busa peneduh atau alas kayu estetik."
    ],
    target: "Menghasilkan minimal 5 unit produk modular (meja & kursi) siap pasang di balai warga atau taman desa.",
  },
  {
    id: "administrasi",
    title: "Administrasi & Sekertariat",
    description: "Mengelola pendataan administratif, mencatat kas keuangan program, mencatat timbangan ecobrick yang berhasil dikumpulkan warga, dan menyusun arsip dokumentasi digital website.",
    duties: [
      "Mencatat data keluar-masuk dana bantuan kelompok dan donasi.",
      "Mengarsipkan data kontribusi ecobrick warga untuk program penukaran reward.",
      "Menulis notulensi tertulis setiap rapat koordinasi pengurus.",
      "Mendokumentasikan foto/video seluruh tahapan kegiatan secara rapi."
    ],
    target: "100% data keuangan dan logistik tercatat rapi secara digital, serta tersedianya draf laporan pertanggungjawaban fisik.",
  },
];

export const coordinationFlowData = [
  {
    id: 1,
    title: "Instruksi Pelaksanaan (Ketua)",
    description: "Ketua merumuskan kesepakatan umum program bersinergi dengan visi KKN dan menyalurkan instruksi pengerjaan.",
    iconName: "ArrowDown",
  },
  {
    id: 2,
    title: "Eksekusi Teknis (Koordinator)",
    description: "Para Koordinator membagi pembagian tugas harian secara koordinatif di lapangan (pengumpulan, uji, rangkai).",
    iconName: "Shuffle",
  },
  {
    id: 3,
    title: "Pelaksanaan Bersama (Anggota KKN & Warga/PKK)",
    description: "Anggota KKN mendampingi Ibu-ibu PKK memadatkan botol ecobrick secara berkesinambungan.",
    iconName: "Users",
  },
  {
    id: 4,
    title: "Pencatatan & Pelaporan Administrasi",
    description: "Administrasi memvalidasi berat/mutu botol, mencatat logistik, dan melaporkan kemajuan berkala pada ketua.",
    iconName: "FileCheck",
  },
];
