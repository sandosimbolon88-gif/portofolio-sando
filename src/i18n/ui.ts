// Teks antarmuka (menu, tombol, judul bagian) dalam dua bahasa.
// Isi profil, pengalaman, dan program ada di folder src/data.

export const languages = { id: 'Indonesia', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'id';

/** Teks dua bahasa. Dipakai di semua file data. */
export type L = { id: string; en: string };

export const ui = {
  id: {
    'nav.about': 'Tentang',
    'nav.programs': 'Program',
    'nav.experience': 'Pengalaman',
    'nav.education': 'Pendidikan',
    'nav.blog': 'Artikel',
    'nav.contact': 'Kontak',
    'nav.menu': 'Menu',
    'hero.cta.programs': 'Lihat program',
    'hero.cta.contact': 'Hubungi saya',
    'section.impact': 'Dampak dalam angka',
    'section.about': 'Tentang saya',
    'section.programs': 'Program & proyek',
    'section.programs.lead':
      'Program lingkungan yang saya kelola dan riset yang pernah saya kerjakan.',
    'section.programs.program': 'Program lingkungan',
    'section.programs.research': 'Riset & desain teknik',
    'section.experience': 'Pengalaman kerja',
    'section.experience.earlier': 'Pengalaman sebelumnya',
    'section.education': 'Pendidikan',
    'section.certs': 'Pelatihan, sertifikasi & penghargaan',
    'section.skills': 'Kompetensi',
    'section.blog': 'Artikel terbaru',
    'section.contact': 'Mari terhubung',
    'section.contact.lead':
      'Terbuka untuk diskusi seputar program lingkungan, keberlanjutan, dan kolaborasi riset.',
    'program.readmore': 'Selengkapnya',
    'program.back': 'Kembali ke semua program',
    'program.highlights': 'Sorotan',
    'program.gallery': 'Galeri',
    'program.photocredit': 'Kredit foto',
    'program.nophoto': 'Foto segera ditambahkan',
    'blog.title': 'Artikel',
    'blog.lead': 'Catatan dan tulisan seputar lingkungan, keberlanjutan, dan konservasi.',
    'blog.empty': 'Belum ada artikel. Tulisan pertama segera hadir.',
    'blog.all': 'Semua artikel',
    'blog.back': 'Kembali ke daftar artikel',
    'blog.readtime': 'menit baca',
    'footer.built': 'Dibuat dengan Astro, di-hosting di Vercel.',
    'lang.switch': 'Ganti bahasa',
    'notfound.title': 'Halaman tidak ditemukan',
    'notfound.body': 'Halaman yang Anda cari tidak ada atau sudah dipindahkan.',
    'notfound.home': 'Kembali ke beranda',
  },
  en: {
    'nav.about': 'About',
    'nav.programs': 'Programs',
    'nav.experience': 'Experience',
    'nav.education': 'Education',
    'nav.blog': 'Articles',
    'nav.contact': 'Contact',
    'nav.menu': 'Menu',
    'hero.cta.programs': 'See programs',
    'hero.cta.contact': 'Get in touch',
    'section.impact': 'Impact in numbers',
    'section.about': 'About me',
    'section.programs': 'Programs & projects',
    'section.programs.lead':
      'Environmental programs I manage and research I have carried out.',
    'section.programs.program': 'Environmental programs',
    'section.programs.research': 'Research & engineering design',
    'section.experience': 'Work experience',
    'section.experience.earlier': 'Earlier experience',
    'section.education': 'Education',
    'section.certs': 'Training, certifications & awards',
    'section.skills': 'Competencies',
    'section.blog': 'Latest articles',
    'section.contact': "Let's connect",
    'section.contact.lead':
      'Open to conversations about environmental programs, sustainability, and research collaboration.',
    'program.readmore': 'Read more',
    'program.back': 'Back to all programs',
    'program.highlights': 'Highlights',
    'program.gallery': 'Gallery',
    'program.photocredit': 'Photo credit',
    'program.nophoto': 'Photos coming soon',
    'blog.title': 'Articles',
    'blog.lead': 'Notes and writing on the environment, sustainability, and conservation.',
    'blog.empty': 'No articles yet. The first one is coming soon.',
    'blog.all': 'All articles',
    'blog.back': 'Back to all articles',
    'blog.readtime': 'min read',
    'footer.built': 'Built with Astro, hosted on Vercel.',
    'lang.switch': 'Switch language',
    'notfound.title': 'Page not found',
    'notfound.body': "The page you're looking for doesn't exist or has moved.",
    'notfound.home': 'Back to home',
  },
} as const;

export type UiKey = keyof (typeof ui)['id'];

export function useT(lang: Lang) {
  return (key: UiKey) => ui[lang][key];
}

/** Ambil teks sesuai bahasa dari objek { id, en }. */
export function tr(text: L, lang: Lang) {
  return text[lang];
}

/** Bangun URL untuk bahasa tertentu. Bahasa Indonesia di "/", Inggris di "/en/". */
export function href(lang: Lang, path = '/') {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (lang === defaultLang) return clean;
  return clean === '/' ? '/en/' : `/en${clean}`;
}

export function formatDate(date: Date, lang: Lang) {
  return date.toLocaleDateString(lang === 'id' ? 'id-ID' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}
