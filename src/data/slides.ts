export type SessionId = 'pembuka' | 'sesi1' | 'sesi2' | 'sesi3' | 'penutup';

export type VisualType =
  | 'title'
  | 'agenda'
  | 'glossary'
  | 'private-key'
  | 'key-roles'
  | 'symmetric-flow'
  | 'aes-history'
  | 'state-matrix'
  | 'round-operations'
  | 'key-sizes'
  | 'pros-cons'
  | 'applications'
  | 'closing';

export interface SlideBullet {
  lead: string;
  detail: string;
}

export interface SlideData {
  id: number;
  session: SessionId;
  sessionLabel: string;
  pointLabel: string;
  durationLabel: string;
  title: string;
  subtitle?: string;
  bullets: SlideBullet[];
  laymanBox?: {
    label: string;
    text: string;
  };
  visualType: VisualType;
  speakerNotes: string;
}

export const SESSION_META: Record<
  SessionId,
  { name: string; accentText: string; accentBorder: string; accentBg: string }
> = {
  pembuka: {
    name: 'Pembuka',
    accentText: 'text-slate-300',
    accentBorder: 'border-slate-400/25',
    accentBg: 'bg-slate-400/10',
  },
  sesi1: {
    name: 'Sesi 1 · Fondasi Kunci Privat',
    accentText: 'text-sky-300',
    accentBorder: 'border-sky-300/25',
    accentBg: 'bg-sky-300/10',
  },
  sesi2: {
    name: 'Sesi 2 · Algoritma AES',
    accentText: 'text-indigo-200',
    accentBorder: 'border-indigo-300/25',
    accentBg: 'bg-indigo-300/10',
  },
  sesi3: {
    name: 'Sesi 3 · Evaluasi & Penerapan',
    accentText: 'text-amber-200',
    accentBorder: 'border-amber-300/25',
    accentBg: 'bg-amber-300/10',
  },
  penutup: {
    name: 'Penutup',
    accentText: 'text-slate-300',
    accentBorder: 'border-slate-400/25',
    accentBg: 'bg-slate-400/10',
  },
};

export const SLIDES: SlideData[] = [
  {
    id: 1,
    session: 'pembuka',
    sessionLabel: 'Pembuka',
    pointLabel: 'Pengantar Materi',
    durationLabel: '0,5 menit',
    title: 'Konsep Kunci Privat dan Algoritma AES',
    subtitle: 'Mata Kuliah Jaringan Komputer · Semester 1',
    bullets: [],
    visualType: 'title',
    speakerNotes:
      'Selamat pagi/siang rekan-rekan dan Bapak/Ibu Dosen. Hari ini kami akan membahas dua fondasi penting dalam keamanan jaringan komputer: Konsep Kunci Privat dan Algoritma AES. Materi ini kami rancang ringan tanpa rumus rumit, sehingga mudah diikuti meski baru pertama kali mengenal kriptografi. Presentasi akan berlangsung sekitar 15 menit dan terbagi ke dalam tiga sesi.',
  },
  {
    id: 2,
    session: 'pembuka',
    sessionLabel: 'Pembuka',
    pointLabel: 'Peta Materi',
    durationLabel: '0,5 menit',
    title: 'Agenda: 9 Poin dalam 3 Sesi',
    subtitle: 'Alur pembahasan bertahap dari konsep dasar hingga penerapan nyata di jaringan',
    bullets: [],
    visualType: 'agenda',
    speakerNotes:
      'Agar alurnya jelas, kami membagi sembilan poin materi ke dalam tiga sesi. Sesi pertama membahas kamus istilah dasar, kunci privat, dan kriptografi simetris. Sesi kedua masuk ke inti algoritma AES: sejarah, matriks State 4x4, empat operasi round, dan ukuran kunci. Sesi ketiga menutup dengan kelebihan, kekurangan, serta contoh penerapannya di kehidupan sehari-hari.',
  },
  {
    id: 3,
    session: 'sesi1',
    sessionLabel: 'Sesi 1',
    pointLabel: 'Pengantar Istilah',
    durationLabel: '1 menit',
    title: 'Kamus Mini Kriptografi',
    subtitle: 'Lima kata kunci yang perlu dikenal sebelum masuk ke materi inti',
    bullets: [
      {
        lead: 'Plaintext',
        detail: 'Data atau pesan asli yang masih bisa dibaca secara normal oleh manusia.',
      },
      {
        lead: 'Ciphertext',
        detail: 'Hasil pesan yang sudah diacak sehingga tampak tidak bermakna bagi pihak luar.',
      },
      {
        lead: 'Enkripsi & Dekripsi',
        detail: 'Enkripsi mengubah plaintext menjadi ciphertext; dekripsi mengembalikannya lagi.',
      },
    ],
    laymanBox: {
      label: 'Bahasa awamnya',
      text: 'Bayangkan Anda menulis catatan harian (plaintext), lalu memasukkannya ke dalam brankas yang terkunci (enkripsi). Catatan yang tidak bisa dilihat orang lain itu ibarat ciphertext, dan membukanya kembali dengan anak kunci adalah dekripsi.',
    },
    visualType: 'glossary',
    speakerNotes:
      'Sebelum membahas AES, mari kita samakan lima istilah dasar agar tidak membingungkan. Plaintext adalah pesan asli yang terbaca, seperti tulisan "Halo". Enkripsi adalah proses mengacak pesan itu menjadi ciphertext yang terlihat acak. Untuk membacanya lagi, penerima melakukan dekripsi memakai sebuah kunci rahasia. Cukup pegang lima kata ini, maka seluruh slide berikutnya akan terasa sangat mudah.',
  },
  {
    id: 4,
    session: 'sesi1',
    sessionLabel: 'Sesi 1',
    pointLabel: 'Poin 1 dari 9',
    durationLabel: '1 menit',
    title: 'Pengertian Kunci Privat',
    subtitle: 'Private Key sebagai rahasia tunggal dalam sistem keamanan simetris',
    bullets: [
      {
        lead: 'Kode rahasia bersama',
        detail: 'Deretan bit acak yang hanya dimiliki dan diketahui oleh pihak berwenang.',
      },
      {
        lead: 'Penentu hasil acakan',
        detail: 'Pesan yang sama akan menghasilkan ciphertext berbeda jika kuncinya berbeda.',
      },
      {
        lead: 'Harus dijaga ketat',
        detail: 'Begitu kunci bocor ke pihak ketiga, seluruh data yang dikunci bisa langsung terbuka.',
      },
    ],
    laymanBox: {
      label: 'Bahasa awamnya',
      text: 'Kunci privat mirip dengan PIN ATM atau anak kunci gembok rumah Anda. Mesin ATM dan gemboknya dijual bebas dan cara kerjanya diketahui umum, tetapi hanya orang yang memegang PIN atau anak kunci itulah yang bisa mengakses isinya.',
    },
    visualType: 'private-key',
    speakerNotes:
      'Masuk ke poin pertama: apa itu kunci privat? Secara sederhana, kunci privat dalam konteks kriptografi simetris adalah deretan kode rahasia yang hanya diketahui pengirim dan penerima sah. Analogi paling dekat adalah PIN ATM. Semua orang tahu cara kerja mesin ATM, tetapi tanpa PIN rahasia itu, rekening Anda tetap aman. Jadi yang paling menentukan keamanan bukanlah menyembunyikan aplikasinya, melainkan menjaga kerahasiaan kuncinya.',
  },
  {
    id: 5,
    session: 'sesi1',
    sessionLabel: 'Sesi 1',
    pointLabel: 'Poin 2 dari 9',
    durationLabel: '1 menit',
    title: 'Fungsi dan Peran Kunci Privat',
    subtitle: 'Mengapa kunci jauh lebih menentukan daripada kerahasiaan algoritma',
    bullets: [
      {
        lead: 'Menjaga kerahasiaan (Confidentiality)',
        detail: 'Memastikan data yang melintasi jaringan publik tidak bisa dibaca penyadap.',
      },
      {
        lead: 'Mengendalikan akses data',
        detail: 'Berperan ganda untuk mengunci pesan saat dikirim dan membukanya saat diterima.',
      },
      {
        lead: 'Prinsip Kerckhoffs',
        detail: 'Keamanan sistem bergantung sepenuhnya pada kunci, bukan pada algoritma yang ditutup-tutupi.',
      },
    ],
    laymanBox: {
      label: 'Contoh kasus',
      text: 'Saat Anda mengirim pesan lewat Wi-Fi kafe, paket data tetap bisa ditangkap oleh penyadap di jaringan yang sama. Namun karena pesan dikunci dengan kunci privat, penyadap hanya melihat deretan karakter acak tanpa arti.',
    },
    visualType: 'key-roles',
    speakerNotes:
      'Lalu apa peran kunci privat? Ada tiga peran utama. Pertama, menjaga kerahasiaan data di jaringan terbuka seperti Wi-Fi umum. Kedua, menjadi alat kendali akses—hanya pemilik kunci yang bisa mengunci dan membuka pesan. Ketiga, dalam dunia keamanan ada Prinsip Kerckhoffs: algoritma seperti AES dipublikasikan terbuka untuk diuji pakar sedunia, sehingga kekuatan penuhnya bertumpu pada kerahasiaan kunci privat itu sendiri.',
  },
  {
    id: 6,
    session: 'sesi1',
    sessionLabel: 'Sesi 1',
    pointLabel: 'Poin 3 dari 9',
    durationLabel: '1,5 menit',
    title: 'Prinsip Kerja Kriptografi Simetris',
    subtitle: 'Satu kunci rahasia dipakai bersama untuk mengenkripsi dan mendekripsi',
    bullets: [
      {
        lead: 'Satu kunci untuk dua arah',
        detail: 'Pengirim mengunci plaintext dan penerima membuka ciphertext dengan kunci identik.',
      },
      {
        lead: 'Sangat cepat dan efisien',
        detail: 'Operasi matematika yang ringan membuatnya ideal untuk file besar dan lalu lintas jaringan.',
      },
      {
        lead: 'Tantangan distribusi kunci',
        detail: 'Untuk n pihak yang berkomunikasi terpisah, dibutuhkan n(n−1)/2 kunci rahasia berbeda.',
      },
    ],
    laymanBox: {
      label: 'Bahasa awamnya',
      text: 'Ibarat dua sahabat yang punya duplikat kunci gembok yang sama persis. Tantangannya: bagaimana mengirim salinan kunci pertama kali dengan aman? Di internet modern, kriptografi asimetris membantu mengirim kunci ini di awal koneksi.',
    },
    visualType: 'symmetric-flow',
    speakerNotes:
      'Poin ketiga adalah prinsip kerja kriptografi simetris. Disebut simetris karena kunci untuk mengunci dan membuka sama persis—seperti dua duplikat anak kunci untuk satu gembok. Keunggulannya adalah prosesnya sangat cepat. Namun kelemahan klasiknya ada pada distribusi kunci: jika ada 10 orang ingin saling berkirim pesan pribadi secara terpisah, perlu 45 kunci berbeda. Karena itu di internet modern, kriptografi asimetris dipakai sebentar di awal untuk bertukar kunci privat secara aman.',
  },
  {
    id: 7,
    session: 'sesi2',
    sessionLabel: 'Sesi 2',
    pointLabel: 'Poin 4 dari 9',
    durationLabel: '1,5 menit',
    title: 'Pengertian dan Sejarah Algoritma AES',
    subtitle: 'Advanced Encryption Standard — standar enkripsi simetris dunia sejak 2001',
    bullets: [
      {
        lead: 'Cipher blok simetris 128 bit',
        detail: 'Memproses data dalam potongan blok berukuran tetap 128 bit (16 byte) menggunakan kunci privat.',
      },
      {
        lead: 'Menggantikan DES (56 bit)',
        detail: 'DES yang dipakai sejak 1970-an mulai mudah ditembus komputer modern karena kuncinya terlalu pendek.',
      },
      {
        lead: 'Lahir dari algoritma Rijndael',
        detail: 'Dirancang Joan Daemen & Vincent Rijmen (Belgia), dipilih NIST tahun 2000 dan resmi menjadi standar FIPS 197 pada 2001.',
      },
    ],
    laymanBox: {
      label: 'Bahasa awamnya',
      text: 'Jika DES adalah gembok tua dengan kombinasi angka pendek yang bisa ditebak komputer modern dalam hitungan jam, AES adalah standar brankas modern internasional yang dipercaya bank, pemerintah, hingga aplikasi harian kita.',
    },
    visualType: 'aes-history',
    speakerNotes:
      'Kita masuk ke Sesi 2 tentang algoritma AES, singkatan dari Advanced Encryption Standard. AES adalah algoritma cipher blok simetris yang memproses data per blok 128 bit. Sebelum ada AES, dunia memakai DES dengan kunci 56 bit yang akhirnya terlalu lemah menghadapi kecepatan komputer modern. Pada tahun 2000, lembaga standar Amerika NIST memilih algoritma Rijndael karya dua kriptografer Belgia, Joan Daemen dan Vincent Rijmen, lalu meresmikannya sebagai standar FIPS 197 di tahun 2001.',
  },
  {
    id: 8,
    session: 'sesi2',
    sessionLabel: 'Sesi 2',
    pointLabel: 'Poin 5 dari 9',
    durationLabel: '1,5 menit',
    title: 'Struktur dan Cara Kerja AES',
    subtitle: 'Mengubah potongan data 16 byte menjadi papan matriks State 4×4',
    bullets: [
      {
        lead: 'Pemecahan blok 128 bit',
        detail: 'Data panjang dipecah menjadi blok 16 byte; jika kurang, ditambahkan padding di akhir.',
      },
      {
        lead: 'Susunan matriks State 4×4',
        detail: 'Ke-16 byte ditata ke dalam kotak 4 baris × 4 kolom agar mudah diacak secara sistematis.',
      },
      {
        lead: 'Ekspansi kunci (Key Schedule)',
        detail: 'Kunci privat awal dikembangkan menjadi beberapa kunci turunan (Round Key) untuk tiap putaran.',
      },
    ],
    laymanBox: {
      label: 'Bahasa awamnya',
      text: 'Bayangkan teks sepanjang 16 huruf ditata ke dalam papan teka-teki berisi 4×4 kotak kecil. AES tidak mengacak huruf satu per satu secara acak tanpa pola, melainkan memutar, menukar, dan mencampur isi papan kotak 4×4 ini berulang kali.',
    },
    visualType: 'state-matrix',
    speakerNotes:
      'Bagaimana cara kerja internal AES? Pertama, data yang ingin dikirim dipotong menjadi blok-blok berukuran tetap 16 byte atau 128 bit. Ke-16 byte itu kemudian disusun rapi ke dalam tabel kotak berukuran 4 baris kali 4 kolom yang disebut matriks State. Anda bisa membayangkannya seperti papan teka-teki 4x4 kotak. Sementara itu, kunci privat utama diturunkan menjadi beberapa kunci putaran atau Round Key. Di sinilah papan data tersebut akan diacak berkali-kali.',
  },
  {
    id: 9,
    session: 'sesi2',
    sessionLabel: 'Sesi 2',
    pointLabel: 'Poin 6 dari 9',
    durationLabel: '2 menit',
    title: 'Tahapan Enkripsi & Dekripsi AES',
    subtitle: 'Empat operasi berulang dalam setiap putaran (round) untuk mengacak State',
    bullets: [
      {
        lead: 'SubBytes & ShiftRows',
        detail: 'SubBytes mengganti tiap byte lewat tabel substitusi (S-Box); ShiftRows menggeser posisi baris ke kiri.',
      },
      {
        lead: 'MixColumns & AddRoundKey',
        detail: 'MixColumns mencampur nilai tiap kolom secara matematis; AddRoundKey menggabungkannya dengan Round Key (XOR).',
      },
      {
        lead: 'Aturan Round Terakhir & Dekripsi',
        detail: 'Round terakhir melewati MixColumns. Untuk dekripsi, keempat langkah dibalik dengan urutan round mundur.',
      },
    ],
    laymanBox: {
      label: 'Bahasa awamnya',
      text: 'Proses round mirip mengocok kartu: ganti simbol kartu (SubBytes), geser tumpukan baris (ShiftRows), aduk kolomnya (MixColumns), lalu kunci dengan kode rahasia (AddRoundKey). Untuk membuka lagi, cukup lakukan kebalikannya dari belakang ke depan.',
    },
    visualType: 'round-operations',
    speakerNotes:
      'Inilah inti pengacakan AES yang disebut satu round. Ada empat langkah berurutan—klik tiap tahap di layar untuk melihat ringkasannya. Pertama SubBytes, mengganti setiap kotak dengan nilai lain dari tabel S-Box. Kedua ShiftRows, menggeser tiap baris ke kiri dengan jarak berbeda. Ketiga MixColumns, mencampur isi tiap kolom agar satu perubahan kecil menyebar ke seluruh papan. Keempat AddRoundKey, menggabungkan papan dengan kunci putaran lewat operasi XOR. Catatan penting: pada putaran paling akhir, MixColumns tidak dijalankan, dan saat dekripsi semua proses tinggal dibalik dari belakang ke depan.',
  },
  {
    id: 10,
    session: 'sesi2',
    sessionLabel: 'Sesi 2',
    pointLabel: 'Poin 7 dari 9',
    durationLabel: '1 menit',
    title: 'Jenis Ukuran Kunci AES',
    subtitle: 'Kunci lebih panjang menambah jumlah putaran (round) dan ketahanan keamanan',
    bullets: [
      {
        lead: 'Ukuran blok tetap 128 bit',
        detail: 'Ketiga varian AES memakai ukuran blok yang sama, yang berubah adalah panjang kunci dan jumlah round.',
      },
      {
        lead: 'AES-128 sebagai standar harian',
        detail: 'Dengan 10 round, AES-128 sudah sangat cepat dan aman untuk komunikasi internet sehari-hari.',
      },
      {
        lead: 'AES-256 untuk proteksi jangka panjang',
        detail: 'Menjalankan 14 round untuk data sensitif tinggi seperti arsip perbankan, militer, dan disk terenkripsi.',
      },
    ],
    laymanBox: {
      label: 'Bahasa awamnya',
      text: 'Perbedaan 128, 192, dan 256 bit ibarat memilih berapa kali kita mengocok kartu dan berapa panjang PIN brankasnya. 10 kali kocokan (AES-128) sudah mustahil ditebak komputer saat ini, sedangkan 14 kali (AES-256) memberi ruang ekstra untuk masa depan.',
    },
    visualType: 'key-sizes',
    speakerNotes:
      'Poin ketujuh membahas tiga varian ukuran kunci AES: 128, 192, dan 256 bit. Ukuran blok datanya tetap sama 128 bit, namun panjang kunci menentukan berapa kali putaran pengacakan dilakukan. AES-128 menjalankan 10 round, AES-192 menjalankan 12 round, dan AES-256 menjalankan 14 round. Dalam praktik harian seperti browsing HTTPS, AES-128 sudah sangat kuat dan cepat; sedangkan AES-256 sering dipilih untuk penyimpanan data jangka panjang atau dokumen berisiko tinggi.',
  },
  {
    id: 11,
    session: 'sesi3',
    sessionLabel: 'Sesi 3',
    pointLabel: 'Poin 8 dari 9',
    durationLabel: '1,5 menit',
    title: 'Kelebihan dan Kekurangan AES',
    subtitle: 'Memahami kekuatan AES sekaligus batasan penggunaannya di sistem nyata',
    bullets: [
      {
        lead: 'Cepat & teruji secara terbuka',
        detail: 'Didukung instruksi khusus di prosesor modern (AES-NI) dan tahan serangan brute-force hingga kini.',
      },
      {
        lead: 'Ketergantungan pada distribusi kunci',
        detail: 'Karena bersifat simetris, pengirim dan penerima tetap butuh cara aman untuk menyepakati kunci awal.',
      },
      {
        lead: 'Perlu mode operasi yang tepat',
        detail: 'AES murni hanya mengenkripsi satu blok 16 byte; data besar butuh mode aman seperti GCM atau CBC.',
      },
    ],
    laymanBox: {
      label: 'Contoh kasus',
      text: 'Jika mode sederhana (ECB) dipakai pada gambar polos, pola gambar masih bisa terlihat samar meski terenkripsi. Karena itu di jaringan modern, AES hampir selalu dipasangkan dengan mode GCM agar acakannya benar-benar sempurna sekaligus mengecek keaslian data.',
    },
    visualType: 'pros-cons',
    speakerNotes:
      'Masuk ke Sesi 3, mari kita lihat sisi kuat dan keterbatasan AES. Kelebihannya jelas: sangat cepat karena prosesor laptop maupun ponsel modern sudah punya sirkuit khusus AES, standarnya terbuka dan teruji puluhan tahun, serta tidak bisa dibobol dengan menebak kunci secara paksa. Namun AES juga punya batasan: sebagai algoritma simetris, ia tidak bisa menyelesaikan masalah pengiriman kunci awal sendirian, dan untuk data besar AES harus dikombinasikan dengan mode operasi modern seperti AES-GCM.',
  },
  {
    id: 12,
    session: 'sesi3',
    sessionLabel: 'Sesi 3',
    pointLabel: 'Poin 9 dari 9',
    durationLabel: '1,5 menit',
    title: 'Contoh Penerapan AES di Jaringan',
    subtitle: 'Teknologi sehari-hari yang diam-diam dilindungi oleh enkripsi AES',
    bullets: [
      {
        lead: 'Keamanan jaringan nirkabel & web',
        detail: 'Melindungi lalu lintas Wi-Fi WPA2/WPA3 serta koneksi situs web berikon gembok (HTTPS/TLS).',
      },
      {
        lead: 'Terowongan jaringan pribadi (VPN)',
        detail: 'Protokol seperti IPsec dan OpenVPN membungkus paket data dengan AES saat melewati jaringan publik.',
      },
      {
        lead: 'Penyimpanan & aplikasi pesan',
        detail: 'Dipakai pada enkripsi disk BitLocker/FileVault serta mengenkripsi isi obrolan di aplikasi pesan instan.',
      },
    ],
    laymanBox: {
      label: 'Contoh kasus',
      text: 'Setiap kali Anda membuka situs perbankan (HTTPS) lewat Wi-Fi kampus, data Anda sebenarnya dilindungi berlapis oleh AES: sekali di jalur Wi-Fi (WPA2/WPA3), dan sekali lagi di jalur HTTPS dari browser ke server bank.',
    },
    visualType: 'applications',
    speakerNotes:
      'Pada poin kesembilan, di mana saja AES bekerja di sekitar kita? Jawabannya: hampir di setiap aktivitas digital. Saat Anda terhubung ke Wi-Fi WPA2 atau WPA3, paket udara Anda dienkripsi dengan AES. Saat membuka website HTTPS, lalu lintasnya diamankan AES melalui protokol TLS. Ketika memakai VPN kantor, menyimpan file terenkripsi dengan BitLocker, atau berkirim chat di aplikasi pesan instan, AES bekerja diam-diam di balik layar menjaga privasi data kita.',
  },
  {
    id: 13,
    session: 'penutup',
    sessionLabel: 'Penutup',
    pointLabel: 'Ringkasan & Diskusi',
    durationLabel: '1 menit',
    title: 'Kesimpulan dan Tanya Jawab',
    subtitle: 'Tiga gagasan inti yang dibawa pulang hari ini',
    bullets: [],
    visualType: 'closing',
    speakerNotes:
      'Sebagai penutup, ada tiga hal utama yang bisa kita bawa pulang. Pertama, kunci privat adalah nyawa dari enkripsi—algoritmanya terbuka, tetapi kuncinya wajib dijaga rapat. Kedua, kriptografi simetris memakai satu kunci yang sama sehingga sangat cepat, meski perlu bantuan protokol lain saat pertukaran kunci awal. Ketiga, algoritma AES dengan matriks State 4x4 dan empat operasi round-nya menjadi standar utama yang melindungi Wi-Fi, HTTPS, VPN, hingga data harian kita. Terima kasih atas perhatiannya, kami buka sesi tanya jawab.',
  },
];
