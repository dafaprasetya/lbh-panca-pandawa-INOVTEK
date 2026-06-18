export interface CompanyInfo {
  name: string;          // nama perusahaan (variabel)
  tagline: string;       // slogan singkat
  shortProfile: string;  // profil singkat perusahaan
  logoUrl: string;       // path logo (variabel, mis. "/images/logo.png")
  heroImageUrl?: string; // path foto background hero (opsional, variabel)
  foundedYear?: number;
}

export interface Service {
  id: string;
  name: string;          // nama layanan
  description: string;   // deskripsi layanan
  icon?: string;         // nama ikon / path (opsional)
}

export interface TeamMember {
  id: string;
  name: string;          // nama anggota tim
  role: string;          // peran, contoh: "Direktur", "Manager"
  photoUrl: string;      // path foto (variabel)
}

export interface ContactItem {
  type: string;          // "whatsapp" | "email" | bebas ditambah
  label: string;         // teks tampil, mis. "WhatsApp"
  value: string;         // nomor/email/teks
  href: string;          // link aksi (wa.me / mailto / dll)
  icon?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role?: string;         // jabatan / asal perusahaan
  message: string;
  avatarUrl?: string;
  rating?: number;       // jumlah bintang (1-5), opsional
}

export type SectionKey =
  | "hero"
  | "about"
  | "services"
  | "team"
  | "testimonials"
  | "contact";

export interface SiteConfig {
  company: CompanyInfo;
  servicesTitle: string;        // judul section layanan (variabel)
  services: Service[];          // list layanan
  team: TeamMember[];           // list tim
  testimonials: Testimonial[];
  contacts: ContactItem[];      // bisa ditambah-tambah
  whatsappNumber: string;       // nomor untuk tombol floating (format internasional tanpa "+", mis. "628xxxx")
  sectionOrder: SectionKey[];   // urutan section, bisa diatur ulang
}
