// =====================================================================
// PENGALAMAN KERJA & PENDIDIKAN
// Untuk menambah pengalaman baru, salin satu blok { ... } lalu ubah isinya.
// "earlier: true" = masuk bagian "Pengalaman sebelumnya".
// =====================================================================
import type { L } from '../i18n/ui';

export type Experience = {
  org: string;
  role: L;
  period: L;
  earlier?: boolean;
  points: L[];
};

export const experience: Experience[] = [
  {
    org: 'PT Bank Central Asia Tbk (BCA)',
    role: { id: 'CSR & Sustainability Officer', en: 'CSR & Sustainability Officer' },
    period: { id: '2023 – sekarang', en: '2023 – present' },
    points: [
      {
        id: 'Memimpin tim penyusun kerangka Creating Shared Value (CSV) BCA yang menghubungkan tujuan sosial dan lingkungan dengan nilai bisnis.',
        en: "Lead a team developing BCA's corporate Creating Shared Value (CSV) framework, connecting social and environmental objectives with business value.",
      },
      {
        id: 'Mengelola 8–10 proyek lingkungan per tahun di bawah Bakti Lingkungan BCA, serta mengoordinasikan jadwal dan pelaksanaan bersama mitra proyek.',
        en: 'Manage 8–10 environmental projects annually under Bakti Lingkungan BCA; coordinate schedules and delivery across project partners.',
      },
      {
        id: 'Menurunkan biaya proyek 10–15% melalui prioritisasi anggaran.',
        en: 'Reduced project costs by 10–15% through budget prioritization.',
      },
      {
        id: 'Merestrukturisasi program konservasi penyu dengan Theory of Change serta model profit- dan cost-center untuk keberlanjutan finansial. Lebih dari 20.000 tukik dilepasliarkan pada 2024–2025.',
        en: 'Restructured the sea turtle conservation program using Theory of Change and profit- and cost-center models to support financial sustainability. More than 20,000 hatchlings were released in 2024–2025.',
      },
      {
        id: 'Menganalisis kinerja dan tren program Reverse Vending Machine (RVM) untuk meningkatkan pengumpulan dan daur ulang botol plastik.',
        en: 'Analyze Reverse Vending Machine (RVM) program performance and trends to improve plastic-bottle collection and recycling.',
      },
      {
        id: 'Memantau lingkup kerja lebih dari 10 mitra LSM di program keanekaragaman hayati darat, serta berkoordinasi dengan instansi pemerintah, peneliti, dan masyarakat lokal.',
        en: 'Monitor scopes of work for more than 10 NGO partners in terrestrial biodiversity programs; coordinate with government agencies, researchers, and local communities.',
      },
      {
        id: 'Mengestimasi Social Return on Investment (SROI) program konservasi sebagai dasar alokasi anggaran dalam Rencana Aksi Keuangan Berkelanjutan (RAKB).',
        en: 'Estimate Social Return on Investment (SROI) for conservation programs to inform budget allocation in the Sustainable Finance Action Plan (RAKB).',
      },
      {
        id: 'Merancang inisiatif CSR dengan acuan POJK 51 dan GRI Standards; mereview data emisi GRK Scope 1 dan 2 terhadap GHG Protocol dan ISO 14064-1.',
        en: 'Design CSR initiatives with reference to POJK 51 and GRI Standards; review Scope 1 and 2 greenhouse gas emissions data against the GHG Protocol and ISO 14064-1.',
      },
    ],
  },
  {
    org: 'Collective for Climate, Environment, and Sustainability (CEST)',
    role: { id: 'Business Development Intern', en: 'Business Development Intern' },
    period: { id: 'Sedang berjalan', en: 'Current' },
    points: [
      {
        id: 'Mendukung penyusunan proposal riset dan konsultansi lingkungan, termasuk rumusan masalah, tujuan, ruang lingkup, rencana kerja, dan deliverable.',
        en: 'Support the preparation of environmental research and consulting proposals, including problem statements, objectives, scope, work plans, and deliverables.',
      },
      {
        id: 'Melakukan desk research dan analisis data sebagai dasar pengembangan proposal dan desain proyek.',
        en: 'Conduct desk research and analyze data to inform proposal development and project design.',
      },
      {
        id: 'Berkontribusi pada proposal evaluasi dan perancangan ulang alat penilaian risiko air korporat, termasuk paket kerja dan kebutuhan data.',
        en: 'Contribute to a proposal for evaluating and redesigning a corporate water risk assessment tool, including work packages and data requirements.',
      },
    ],
  },
  {
    org: 'Institut Teknologi Bandung (ITB)',
    role: { id: 'Asisten Peneliti', en: 'Research Assistant' },
    period: { id: '2020 – 2022', en: '2020 – 2022' },
    earlier: true,
    points: [
      {
        id: 'Mengambil dan menganalisis sampel air permukaan Sungai Citarum; menilai resistansi antibiotik bakteri dengan metode difusi cakram Kirby-Bauer.',
        en: 'Collected and analyzed Citarum River surface-water samples; assessed bacterial antibiotic resistance using the Kirby-Bauer disk diffusion method.',
      },
      {
        id: 'Membimbing kegiatan laboratorium 50 mahasiswa S1 dan menyusun laporan teknis kualitas air untuk profesor pembimbing.',
        en: 'Supervised laboratory activities for 50 undergraduate students and prepared technical water-quality reports for the supervising professor.',
      },
    ],
  },
  {
    org: 'U.S. Embassy',
    role: {
      id: 'Foreign National Student Internship Program (FNSIP)',
      en: 'Foreign National Student Internship Program (FNSIP)',
    },
    period: { id: '2019', en: '2019' },
    earlier: true,
    points: [
      {
        id: 'Mendukung evaluasi instalasi pengolahan air limbah dan mereview standar keselamatan konstruksi pada pembangunan kompleks kedutaan baru; menjadi liaison pada acara Hari Kemerdekaan AS.',
        en: 'Supported wastewater treatment plant evaluation and reviewed construction safety standards during development of the new embassy compound; served as a liaison at the U.S. Independence Day event.',
      },
    ],
  },
  {
    org: 'PT Pertamina',
    role: { id: 'HSE Intern', en: 'HSE Intern' },
    period: { id: '2018', en: '2018' },
    earlier: true,
    points: [
      {
        id: 'Mereview praktik K3 pada konstruksi tangki minyak serta mengukur suhu dan kebisingan tempat kerja untuk penilaian keselamatan.',
        en: 'Reviewed occupational health and safety practices for oil tank construction and measured workplace temperature and noise to support safety assessments.',
      },
    ],
  },
];

export type Education = {
  school: string;
  degree: L;
  period: L;
  points: L[];
};

export const education: Education[] = [
  {
    school: 'Universitas Indonesia',
    degree: { id: 'Program Doktor Teknik Lingkungan', en: 'Doctoral Program in Environmental Engineering' },
    period: { id: 'Diterima · mulai Januari 2027', en: 'Admitted · starting January 2027' },
    points: [
      {
        id: 'Telah menerima Letter of Acceptance (LoA).',
        en: 'Letter of Acceptance (LoA) received.',
      },
    ],
  },
  {
    school: 'Institut Teknologi Bandung',
    degree: { id: 'Magister Teknik Lingkungan', en: "Master's Degree in Environmental Engineering" },
    period: { id: '2019 – 2022', en: '2019 – 2022' },
    points: [
      {
        id: 'Tesis: bakteri resisten antibiotik yang berasosiasi dengan mikroplastik di Sungai Citarum dan penilaian risiko mikroba.',
        en: 'Thesis: antibiotic-resistant bacteria associated with microplastics in the Citarum River and microbial risk assessment.',
      },
      {
        id: 'Mengisolasi dan mengidentifikasi bakteri lingkungan, termasuk E. coli dan K. pneumoniae, serta menerapkan QMRA untuk mengestimasi peluang infeksi pada skenario paparan.',
        en: 'Isolated and identified environmental bacteria, including E. coli and K. pneumoniae, and applied QMRA to estimate infection probabilities under modeled exposure scenarios.',
      },
    ],
  },
  {
    school: 'Institut Teknologi Bandung',
    degree: { id: 'Sarjana Teknik Lingkungan', en: "Bachelor's Degree in Environmental Engineering" },
    period: { id: '2015 – 2019', en: '2015 – 2019' },
    points: [
      {
        id: 'Tugas akhir: desain instalasi pengolahan air minum untuk Kabupaten Tangerang, mencakup sampling dan uji air, proyeksi curah hujan dan kebutuhan, desain teknik, estimasi biaya, dan analisis kelayakan ekonomi.',
        en: 'Final project: water treatment plant design for Tangerang Regency, including water sampling and testing, rainfall and demand projections, engineering design, cost estimates, and economic feasibility analysis.',
      },
    ],
  },
];
