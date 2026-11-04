// =====================================================================
// PROGRAM & PROYEK
// - slug       : nama folder foto & alamat halaman (huruf kecil, pakai tanda -)
// - category   : 'program' (program lingkungan) atau 'research' (riset/desain)
// - icon       : gambar ikon kalau belum ada foto
//                (turtle | tree | paw | recycle | network | flask | droplet | leaf)
// - tone       : warna kartu kalau belum ada foto (forest | ocean | leaf | earth)
//
// FOTO: taruh foto di folder src/assets/photos/<slug>/ (contoh:
// src/assets/photos/konservasi-penyu/01.jpg). Foto otomatis tampil,
// diurutkan berdasarkan nama file. File pertama dipakai sebagai sampul.
// Keterangan foto (opsional) bisa ditulis di "captions" pakai nama file.
// =====================================================================
import type { L } from '../i18n/ui';

export type Program = {
  slug: string;
  category: 'program' | 'research';
  icon: 'turtle' | 'tree' | 'paw' | 'recycle' | 'network' | 'flask' | 'droplet' | 'leaf';
  tone: 'forest' | 'ocean' | 'leaf' | 'earth';
  title: L;
  context: L;
  period: L;
  summary: L;
  body: L[];
  highlights: L[];
  captions?: Record<string, L>;
  photoCredit?: L;
};

export const programs: Program[] = [
  {
    slug: 'konservasi-penyu',
    category: 'program',
    icon: 'turtle',
    tone: 'ocean',
    title: { id: 'Konservasi Penyu', en: 'Sea Turtle Conservation' },
    context: { id: 'Bakti Lingkungan BCA', en: 'Bakti Lingkungan BCA' },
    period: { id: '2023 – sekarang', en: '2023 – present' },
    summary: {
      id: 'Restrukturisasi program konservasi penyu agar berkelanjutan secara finansial. Lebih dari 20.000 tukik dilepasliarkan pada 2024–2025.',
      en: 'Restructuring the sea turtle conservation program for financial sustainability. More than 20,000 hatchlings released in 2024–2025.',
    },
    body: [
      {
        id: 'Program konservasi penyu adalah salah satu program utama Bakti Lingkungan BCA. Saya merestrukturisasi program ini menggunakan Theory of Change serta model profit- dan cost-center, supaya kegiatan konservasi tidak hanya bergantung pada dana CSR tetapi juga bisa menopang dirinya sendiri.',
        en: 'The sea turtle conservation program is one of the flagship programs of Bakti Lingkungan BCA. I restructured it using Theory of Change and profit- and cost-center models, so conservation work does not depend solely on CSR funding but can also help sustain itself.',
      },
      {
        id: 'Program ini juga menjadi ruang edukasi publik. Kegiatan pelepasan tukik melibatkan berbagai pihak, mulai dari mitra instansi, nasabah muda, hingga anak-anak melalui kolaborasi dengan Majalah Bobo.',
        en: 'The program is also a space for public education. Hatchling releases involve many groups, from partner institutions and young customers to children through a collaboration with Bobo magazine.',
      },
    ],
    highlights: [
      { id: '20.000+ tukik dilepasliarkan pada 2024–2025', en: '20,000+ hatchlings released in 2024–2025' },
      { id: 'Kerangka Theory of Change dan model profit/cost-center', en: 'Theory of Change framework and profit/cost-center model' },
      { id: 'Estimasi SROI sebagai dasar alokasi anggaran (RAKB)', en: 'SROI estimates to inform budget allocation (RAKB)' },
      { id: 'Pelepasan tukik bersama PPATK (2026)', en: 'Hatchling release with PPATK (2026)' },
      { id: 'Kegiatan bersama nasabah muda Young Solitaire (2026)', en: 'Activity with Young Solitaire young customers (2026)' },
      { id: 'Edukasi penyu untuk anak bersama Majalah Bobo', en: 'Turtle education for children with Bobo magazine' },
    ],
  },
  {
    slug: 'konservasi-orangutan',
    category: 'program',
    icon: 'leaf',
    tone: 'forest',
    title: { id: 'Konservasi Orangutan', en: 'Orangutan Conservation' },
    context: { id: 'Bakti Lingkungan BCA · Keanekaragaman hayati darat', en: 'Bakti Lingkungan BCA · Terrestrial biodiversity' },
    period: { id: '2023 – sekarang', en: '2023 – present' },
    summary: {
      id: 'Pelestarian orangutan bersama BOSF, termasuk edukasi pelajar lewat Student Goes to Nature 2025 di Samboja Lestari, Kalimantan Timur.',
      en: 'Orangutan conservation with BOSF, including student education through Student Goes to Nature 2025 at Samboja Lestari, East Kalimantan.',
    },
    body: [
      {
        id: 'Konservasi orangutan merupakan bagian dari portofolio keanekaragaman hayati darat Bakti Lingkungan BCA. Peran saya adalah memantau lingkup kerja mitra LSM dan mengoordinasikan pelaksanaan program dengan instansi pemerintah, peneliti, dan masyarakat lokal.',
        en: "Orangutan conservation is part of Bakti Lingkungan BCA's terrestrial biodiversity portfolio. My role is to monitor NGO partners' scopes of work and coordinate delivery with government agencies, researchers, and local communities.",
      },
      {
        id: 'Bakti BCA bermitra dengan Borneo Orangutan Survival Foundation (BOSF) sejak 2012. Salah satu kegiatannya adalah Student Goes to Nature (SGTN) 2025, yang mengajak 200 pelajar SMP dan SMA dari Samboja belajar langsung tentang orangutan dan habitatnya di Samboja Lestari, Kalimantan Timur.',
        en: 'Bakti BCA has partnered with the Borneo Orangutan Survival Foundation (BOSF) since 2012. One of its activities is Student Goes to Nature (SGTN) 2025, which brought 200 junior and senior high school students from Samboja to learn about orangutans and their habitat at Samboja Lestari, East Kalimantan.',
      },
    ],
    highlights: [
      { id: 'Pemantauan lingkup kerja mitra LSM', en: 'Monitoring NGO partner scopes of work' },
      { id: 'Koordinasi dengan pemerintah, peneliti, dan masyarakat', en: 'Coordination with government, researchers, and communities' },
      { id: 'Mitra: Borneo Orangutan Survival Foundation (BOSF)', en: 'Partner: Borneo Orangutan Survival Foundation (BOSF)' },
      { id: 'Student Goes to Nature 2025: 200 pelajar di Samboja Lestari', en: 'Student Goes to Nature 2025: 200 students at Samboja Lestari' },
    ],
  },
  {
    slug: 'survei-macan-tutul-jawa',
    category: 'program',
    icon: 'paw',
    tone: 'earth',
    title: { id: 'Survei Macan Tutul Jawa', en: 'Javan Leopard Survey' },
    context: { id: 'Bakti Lingkungan BCA · Java-wide Leopard Survey', en: 'Bakti Lingkungan BCA · Java-wide Leopard Survey' },
    period: { id: '2024', en: '2024' },
    summary: {
      id: 'Dukungan untuk survei populasi macan tutul jawa bersama Kementerian Kehutanan dan Yayasan SINTAS Indonesia, dimulai di Taman Nasional Bromo Tengger Semeru.',
      en: 'Supporting a Javan leopard population survey with the Ministry of Forestry and SINTAS Indonesia Foundation, starting in Bromo Tengger Semeru National Park.',
    },
    body: [
      {
        id: 'Macan tutul jawa adalah predator puncak terakhir yang tersisa di Pulau Jawa. Melalui program keanekaragaman hayati darat, Bakti Lingkungan BCA mendukung Java-wide Leopard Survey untuk memetakan keberadaan satwa ini.',
        en: 'The Javan leopard is the last remaining apex predator on Java. Through its terrestrial biodiversity program, Bakti Lingkungan BCA supports the Java-wide Leopard Survey to map where the species still lives.',
      },
      {
        id: 'Sejak 2024, Bakti BCA menjalankan survei ini bersama Kementerian Kehutanan, Balai Besar Taman Nasional Bromo Tengger Semeru, dan Yayasan SINTAS Indonesia. Pendataan dilakukan dengan kamera jebak untuk mendukung perencanaan konservasi jangka panjang. Hingga Juli 2025, tahap pertama di TN Bromo Tengger Semeru mengidentifikasi sedikitnya 8 individu macan tutul jawa.',
        en: 'Since 2024, Bakti BCA has run the survey with the Ministry of Forestry, Bromo Tengger Semeru National Park Authority, and SINTAS Indonesia Foundation. Camera traps collect data to support long-term conservation planning. By July 2025, the first phase in Bromo Tengger Semeru National Park had identified at least 8 individual Javan leopards.',
      },
    ],
    highlights: [
      { id: 'Dokumentasi kamera jebak macan tutul dan macan kumbang', en: 'Camera-trap records of spotted and black leopards' },
      { id: 'Mitra: Kementerian Kehutanan, BBTN Bromo Tengger Semeru, Yayasan SINTAS Indonesia', en: 'Partners: Ministry of Forestry, Bromo Tengger Semeru National Park Authority, SINTAS Indonesia Foundation' },
      { id: 'Minimal 8 individu teridentifikasi di TN Bromo Tengger Semeru (hingga Juli 2025)', en: 'At least 8 individuals identified in Bromo Tengger Semeru National Park (through July 2025)' },
    ],
  },
  {
    slug: 'penanaman-pohon-ngantang',
    category: 'program',
    icon: 'tree',
    tone: 'leaf',
    title: { id: 'Penanaman Pohon di Ngantang', en: 'Tree Planting in Ngantang' },
    context: { id: 'Bakti Lingkungan BCA · Ngantang, Malang', en: 'Bakti Lingkungan BCA · Ngantang, Malang' },
    period: { id: 'November 2025', en: 'November 2025' },
    summary: {
      id: 'Penanaman 21.000 pohon dan restorasi mata air di Desa Sekar Sidodadi, Ngantang, Kabupaten Malang, bersama masyarakat dan Jejakin.',
      en: 'Planting 21,000 trees and restoring springs in Sekar Sidodadi Village, Ngantang, Malang Regency, with local communities and Jejakin.',
    },
    body: [
      {
        id: 'Pada 8–10 November 2025, Bakti Lingkungan BCA menanam 21.000 pohon di Desa Sekar Sidodadi, Kecamatan Ngantang, Kabupaten Malang, Jawa Timur. Kegiatan ini sekaligus merestorasi mata air untuk memperkuat ketahanan lingkungan dan ekonomi warga.',
        en: 'On 8–10 November 2025, Bakti Lingkungan BCA planted 21,000 trees in Sekar Sidodadi Village, Ngantang District, Malang Regency, East Java. The activity also restored local springs to strengthen the environmental and economic resilience of the community.',
      },
      {
        id: 'Program ini tidak berhenti di penanaman. Ada pendampingan masyarakat, pemantauan pemulihan, dan pengelolaan sumber daya alam bersama warga. Program ini merupakan kelanjutan kolaborasi BCA dengan Jejakin sejak 2023, dan pertumbuhan pohon dipantau secara digital.',
        en: 'The program goes beyond planting. It includes community mentoring, recovery monitoring, and shared natural-resource management with residents. It continues a collaboration between BCA and Jejakin that began in 2023, and tree growth is monitored digitally.',
      },
    ],
    highlights: [
      { id: '21.000 pohon ditanam (8–10 November 2025)', en: '21,000 trees planted (8–10 November 2025)' },
      { id: 'Restorasi mata air berbasis masyarakat', en: 'Community-based spring restoration' },
      { id: 'Lokasi: Desa Sekar Sidodadi, Ngantang, Kabupaten Malang', en: 'Location: Sekar Sidodadi Village, Ngantang, Malang Regency' },
      { id: 'Mitra: Jejakin, dengan pemantauan pohon secara digital', en: 'Partner: Jejakin, with digital tree monitoring' },
    ],
  },
  {
    slug: 'reverse-vending-machine',
    category: 'program',
    icon: 'recycle',
    tone: 'ocean',
    title: { id: 'Reverse Vending Machine (RVM)', en: 'Reverse Vending Machines (RVM)' },
    context: { id: 'Bakti Lingkungan BCA · Daur ulang plastik', en: 'Bakti Lingkungan BCA · Plastic recycling' },
    period: { id: '2023 – sekarang', en: '2023 – present' },
    summary: {
      id: 'Analisis kinerja dan tren mesin RVM untuk meningkatkan pengumpulan dan daur ulang botol plastik.',
      en: 'Analyzing RVM performance and trends to improve plastic-bottle collection and recycling.',
    },
    body: [
      {
        id: 'Reverse Vending Machine (RVM) adalah mesin yang menerima botol plastik bekas untuk didaur ulang. Saya menganalisis data kinerja dan tren mesin-mesin ini untuk menemukan peluang perbaikan, baik dari sisi jumlah botol yang terkumpul maupun proses daur ulangnya.',
        en: 'Reverse Vending Machines (RVMs) collect used plastic bottles for recycling. I analyze performance and trend data from these machines to find improvements, both in how many bottles are collected and in the recycling process.',
      },
      {
        id: 'Mesin RVM ini hasil kolaborasi Bakti BCA dengan Plasticpay dan juga hadir di acara BCA Expo. Programnya terhubung dengan konservasi penyu lewat kampanye "10 Bottles for 1 Egg": setiap 10 botol plastik yang terkumpul mendukung pelepasan satu tukik.',
        en: 'The RVMs are a collaboration between Bakti BCA and Plasticpay, and are also set up at BCA Expo. The program links to turtle conservation through the "10 Bottles for 1 Egg" campaign: every 10 plastic bottles collected support the release of one hatchling.',
      },
    ],
    highlights: [
      { id: 'Analisis data kinerja dan tren RVM', en: 'RVM performance and trend analysis' },
      { id: 'Rekomendasi perbaikan pengumpulan botol plastik', en: 'Recommendations to improve plastic-bottle collection' },
      { id: 'Mitra: Plasticpay', en: 'Partner: Plasticpay' },
      { id: 'Kampanye "10 Bottles for 1 Egg": 10 botol = 1 tukik', en: '"10 Bottles for 1 Egg" campaign: 10 bottles = 1 hatchling' },
    ],
  },
  {
    slug: 'kerangka-csv',
    category: 'program',
    icon: 'network',
    tone: 'forest',
    title: { id: 'Kerangka Creating Shared Value (CSV)', en: 'Creating Shared Value (CSV) Framework' },
    context: { id: 'BCA · Strategi keberlanjutan', en: 'BCA · Sustainability strategy' },
    period: { id: '2023 – sekarang', en: '2023 – present' },
    summary: {
      id: 'Memimpin tim penyusun kerangka CSV perusahaan yang menghubungkan tujuan sosial dan lingkungan dengan nilai bisnis.',
      en: 'Leading the team developing the corporate CSV framework that links social and environmental goals with business value.',
    },
    body: [
      {
        id: 'Creating Shared Value (CSV) adalah pendekatan yang memandang program sosial dan lingkungan sebagai bagian dari strategi bisnis, bukan sekadar donasi. Saya memimpin tim yang menyusun kerangka CSV BCA, dengan acuan POJK 51 dan GRI Standards.',
        en: "Creating Shared Value (CSV) treats social and environmental programs as part of business strategy rather than charity. I lead the team developing BCA's CSV framework, with reference to POJK 51 and GRI Standards.",
      },
    ],
    highlights: [
      { id: 'Memimpin tim penyusun kerangka CSV', en: 'Leading the CSV framework team' },
      { id: 'Acuan POJK 51 dan GRI Standards', en: 'Aligned with POJK 51 and GRI Standards' },
      { id: 'Estimasi SROI untuk program konservasi', en: 'SROI estimates for conservation programs' },
    ],
  },
  {
    slug: 'riset-mikroplastik-citarum',
    category: 'research',
    icon: 'flask',
    tone: 'earth',
    title: {
      id: 'Bakteri Resisten Antibiotik pada Mikroplastik di Sungai Citarum',
      en: 'Antibiotic-Resistant Bacteria on Microplastics in the Citarum River',
    },
    context: { id: 'Tesis Magister · ITB', en: "Master's thesis · ITB" },
    period: { id: '2019 – 2022', en: '2019 – 2022' },
    summary: {
      id: 'Riset bakteri resisten antibiotik yang menempel pada mikroplastik dan penilaian risiko infeksinya bagi manusia.',
      en: 'Research on antibiotic-resistant bacteria attached to microplastics and the infection risk they pose to people.',
    },
    body: [
      {
        id: 'Sungai Citarum menerima beban limbah yang tinggi. Dalam tesis magister, saya meneliti bakteri resisten antibiotik yang berasosiasi dengan mikroplastik di sungai ini.',
        en: 'The Citarum River carries a heavy pollution load. For my master’s thesis, I studied antibiotic-resistant bacteria associated with microplastics in the river.',
      },
      {
        id: 'Saya mengisolasi dan mengidentifikasi bakteri lingkungan seperti E. coli dan K. pneumoniae, menguji resistansinya dengan metode Kirby-Bauer, lalu menerapkan Quantitative Microbial Risk Assessment (QMRA) untuk mengestimasi peluang infeksi pada berbagai skenario paparan.',
        en: 'I isolated and identified environmental bacteria such as E. coli and K. pneumoniae, tested their resistance with the Kirby-Bauer method, and applied Quantitative Microbial Risk Assessment (QMRA) to estimate infection probabilities under different exposure scenarios.',
      },
    ],
    highlights: [
      { id: 'Isolasi E. coli dan K. pneumoniae', en: 'Isolation of E. coli and K. pneumoniae' },
      { id: 'Uji resistansi antibiotik Kirby-Bauer', en: 'Kirby-Bauer antibiotic resistance testing' },
      { id: 'Quantitative Microbial Risk Assessment (QMRA)', en: 'Quantitative Microbial Risk Assessment (QMRA)' },
    ],
  },
  {
    slug: 'desain-ipa-tangerang',
    category: 'research',
    icon: 'droplet',
    tone: 'ocean',
    title: {
      id: 'Desain Instalasi Pengolahan Air Minum, Kabupaten Tangerang',
      en: 'Water Treatment Plant Design, Tangerang Regency',
    },
    context: { id: 'Tugas Akhir Sarjana · ITB', en: "Bachelor's final project · ITB" },
    period: { id: '2019', en: '2019' },
    summary: {
      id: 'Desain lengkap instalasi pengolahan air minum, dari uji kualitas air hingga analisis kelayakan ekonomi.',
      en: 'A complete water treatment plant design, from water-quality testing to economic feasibility.',
    },
    body: [
      {
        id: 'Untuk tugas akhir sarjana, saya merancang instalasi pengolahan air minum bagi Kabupaten Tangerang. Pekerjaan ini mencakup sampling dan uji air, proyeksi curah hujan dan kebutuhan air, desain teknik, estimasi biaya, serta analisis kelayakan ekonomi.',
        en: 'For my bachelor’s final project, I designed a water treatment plant for Tangerang Regency. The work covered water sampling and testing, rainfall and demand projections, engineering design, cost estimates, and economic feasibility analysis.',
      },
    ],
    highlights: [
      { id: 'Sampling dan uji kualitas air', en: 'Water sampling and quality testing' },
      { id: 'Proyeksi curah hujan dan kebutuhan air', en: 'Rainfall and demand projections' },
      { id: 'Desain teknik, estimasi biaya, kelayakan ekonomi', en: 'Engineering design, cost estimate, economic feasibility' },
    ],
  },
];
