// =====================================================================
// PROFIL: nama, jabatan, ringkasan, kontak, angka dampak.
// Setiap teks punya versi Indonesia (id) dan Inggris (en).
// Foto profil: simpan file bernama "profile.jpg" (atau .png/.webp)
// di folder src/assets/. Kalau belum ada, tampil inisial "SS".
// =====================================================================
import type { L } from '../i18n/ui';

export const profile = {
  name: 'Sando Alexander Simbolon',
  initials: 'SS',
  title: {
    id: 'Profesional Program Keberlanjutan & Lingkungan',
    en: 'Sustainability & Environmental Program Professional',
  } satisfies L,
  tagline: {
    id: 'Menghubungkan konservasi, riset, dan nilai bisnis agar program lingkungan berdampak nyata dan berkelanjutan.',
    en: 'Connecting conservation, research, and business value so environmental programs make a lasting difference.',
  } satisfies L,
  email: 'sandosimbolon88@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sandoas',
  linkedinLabel: 'linkedin.com/in/sandoas',

  about: [
    {
      id: 'Saya bekerja di bidang lingkungan dan keberlanjutan dengan pengalaman di program lingkungan korporat, pelibatan pemangku kepentingan, dan riset terapan.',
      en: 'I work in environment and sustainability, with experience in corporate environmental programs, stakeholder engagement, and applied research.',
    },
    {
      id: 'Saat ini saya mengelola inisiatif Bakti Lingkungan BCA, mulai dari konservasi penyu, perlindungan satwa liar, penanaman pohon, hingga daur ulang botol plastik. Saya juga memimpin tim yang menyusun kerangka Creating Shared Value (CSV) perusahaan.',
      en: "I currently manage Bakti Lingkungan BCA initiatives, from sea turtle conservation and wildlife protection to tree planting and plastic-bottle recycling. I also lead the team developing the company's Creating Shared Value (CSV) framework.",
    },
    {
      id: 'Latar belakang riset teknik lingkungan dari ITB membuat saya terbiasa bekerja dengan data: mengevaluasi program, mengelola anggaran, menyusun proposal, dan mengukur dampak sosial (SROI).',
      en: 'My environmental engineering research background at ITB means I work comfortably with data: evaluating programs, managing budgets, writing proposals, and measuring social impact (SROI).',
    },
  ] satisfies L[],

  // Angka dampak di halaman utama. Hanya angka yang aman dipublikasikan.
  stats: [
    {
      value: '20.000+',
      valueEn: '20,000+',
      label: { id: 'tukik dilepasliarkan (2024–2025)', en: 'hatchlings released (2024–2025)' },
    },
    {
      value: '8–10',
      valueEn: '8–10',
      label: { id: 'proyek lingkungan dikelola per tahun', en: 'environmental projects managed each year' },
    },
    {
      value: '10+',
      valueEn: '10+',
      label: { id: 'mitra LSM keanekaragaman hayati', en: 'biodiversity NGO partners' },
    },
    {
      value: '10–15%',
      valueEn: '10–15%',
      label: { id: 'efisiensi biaya proyek', en: 'project cost savings' },
    },
  ],

  skills: [
    {
      group: { id: 'Keberlanjutan & program', en: 'Sustainability & programs' },
      items: [
        { id: 'Penyusunan kerangka CSV', en: 'CSV framework development' },
        { id: 'Desain program CSR', en: 'CSR program design' },
        { id: 'Theory of Change', en: 'Theory of Change' },
        { id: 'Logical Framework Analysis', en: 'Logical Framework Analysis' },
        { id: 'SROI', en: 'SROI' },
        { id: 'Pelibatan pemangku kepentingan', en: 'Stakeholder engagement' },
        { id: 'Manajemen anggaran', en: 'Budget management' },
      ],
    },
    {
      group: { id: 'Riset & analisis', en: 'Research & analysis' },
      items: [
        { id: 'Penyusunan proposal', en: 'Proposal development' },
        { id: 'Desk research', en: 'Desk research' },
        { id: 'Analisis data', en: 'Data analysis' },
        { id: 'Penilaian kualitas air', en: 'Water-quality assessment' },
        { id: 'Uji resistansi antimikroba', en: 'Antimicrobial resistance testing' },
        { id: 'QMRA', en: 'QMRA' },
        { id: 'Desain pengolahan air', en: 'Water treatment design' },
      ],
    },
    {
      group: { id: 'Kinerja lingkungan', en: 'Environmental performance' },
      items: [
        { id: 'Monitoring & evaluasi program', en: 'Program monitoring & evaluation' },
        { id: 'Review data emisi GRK', en: 'Greenhouse gas data review' },
        { id: 'GRI Standards', en: 'GRI Standards' },
        { id: 'GHG Protocol', en: 'GHG Protocol' },
        { id: 'ISO 14064-1', en: 'ISO 14064-1' },
        { id: 'POJK 51', en: 'POJK 51' },
      ],
    },
    {
      group: { id: 'Perangkat', en: 'Tools' },
      items: [
        { id: 'Microsoft Excel', en: 'Microsoft Excel' },
        { id: 'Microsoft Word', en: 'Microsoft Word' },
        { id: 'Microsoft PowerPoint', en: 'Microsoft PowerPoint' },
      ],
    },
  ],

  certifications: [
    { name: 'ESG Manager Training', issuer: 'BSI', year: '2026' },
    { name: 'Ahli Teknik Lingkungan Muda', issuer: 'LPJK', year: '2019' },
    {
      name: 'Ahli Muda K3 Konstruksi',
      issuer: { id: 'Kementerian PUPR', en: 'Ministry of Public Works' },
      year: '2019',
    },
    {
      name: { id: 'Juara – TMLEnergy Green Challenge', en: 'Winner – TMLEnergy Green Challenge' },
      issuer: 'TMLEnergy',
      year: '2018',
    },
    { name: 'ISO 14001 & ISO 45001 Awareness Training', issuer: '', year: '' },
  ] as { name: string | L; issuer: string | L; year: string }[],
};
