# AGENTS.md

Dokumen ini adalah **sumber kebenaran tunggal** untuk membangun proyek. AI/agent **WAJIB** mengikuti dokumen ini secara harfiah. Jika ada hal yang tidak tercantum di sini, **JANGAN diasumsikan, JANGAN ditambahkan** — tanyakan dulu atau biarkan kosong.

---

## 1. TUJUAN

Membuat **Company Profile** (website profil perusahaan) berbasis **Next.js fullstack** yang **100% statis**. Seluruh konten berasal dari **variabel/konfigurasi di dalam kode**, bukan dari database atau API eksternal.

---

## 2. TECH STACK (TERKUNCI — JANGAN DIUBAH)

| Item | Ketentuan |
|------|-----------|
| Framework | Next.js (App Router) |
| Bahasa | TypeScript |
| Linting | ESLint |
| Styling | Tailwind CSS |
| React Compiler | **TIDAK** dipakai |
| Direktori `src/` | **TIDAK** dipakai (file langsung di root, mis. `app/`) |
| Database | **TIDAK ADA** |


## 3. ATURAN MUTLAK (ANTI-HALUSINASI)

1. **DILARANG** menyentuh database, ORM (Prisma/Drizzle), atau API eksternal. Semua data = variabel.
2. **DILARANG** menambah library di luar yang tertulis di dokumen ini tanpa izin (tidak boleh diam-diam pasang framer-motion, shadcn, dll). Boleh pakai `lucide-react` untuk ikon **jika** dibutuhkan, selain itu konfirmasi dulu.
3. **DILARANG** mengarang konten (nama perusahaan, nama tim, testimoni). Gunakan placeholder yang jelas (mis. `"Nama Perusahaan"`, `"/images/team/placeholder.jpg"`).
4. **DILARANG** menambah section/fitur yang tidak diminta (tanpa blog, tanpa pricing, tanpa login, dll).
5. **SEMUA** teks, warna, logo, urutan section, dan data **WAJIB** berasal dari satu file konfigurasi terpusat (lihat bagian 5). Tidak boleh ada teks/warna yang di-hardcode langsung di dalam komponen.
6. Jika ragu → **berhenti dan tanya**, bukan mengasumsikan.

---

## 4. STRUKTUR FOLDER (PATUHI PERSIS)

```
.
├── app/
│   ├── layout.tsx          # root layout, panggil <FloatingWhatsApp />
│   ├── page.tsx            # halaman utama: render section sesuai sectionOrder
│   └── globals.css
├── components/
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Services.tsx
│   │   ├── Team.tsx
│   │   ├── Testimonials.tsx
│   │   └── Contact.tsx
│   └── ui/
│       ├── Navbar.tsx
│       ├── Footer.tsx
│       └── FloatingWhatsApp.tsx
├── config/
│   ├── site.config.ts      # SEMUA data & konten di sini
│   └── theme.config.ts     # SEMUA warna di sini
├── types/
│   └── index.ts            # semua interface TypeScript
└── public/
    └── images/             # logo, foto tim, dll
```

---

## 5. KONFIGURASI DATA (WAJIB SESUAI TIPE INI)

Definisikan tipe di `types/index.ts`:

```typescript
export interface CompanyInfo {
  name: string;          // nama perusahaan (variabel)
  tagline: string;       // slogan singkat
  shortProfile: string;  // profil singkat perusahaan
  logoUrl: string;       // path logo (variabel, mis. "/images/logo.png")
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
```

Isi datanya di `config/site.config.ts` sebagai objek `siteConfig: SiteConfig` dengan **data placeholder** (bukan data karangan yang seolah nyata).

---

## 6. WARNA / TEMA (VARIABEL)

Semua warna di `config/theme.config.ts`, contoh struktur:

```typescript
export const theme = {
  primary: "#0EA5E9",
  secondary: "#1E293B",
  accent: "#F59E0B",
  background: "#FFFFFF",
  text: "#0F172A",
  muted: "#64748B",
};
```

Aturan: warna ini di-expose ke Tailwind (via `tailwind.config.ts` extend / CSS variables di `globals.css`). Komponen **hanya** memakai nama token (`bg-primary`, `text-text`, dll), **tidak boleh** menulis hex langsung di komponen.

---

## 7. URUTAN SECTION (DEFAULT — BISA DIATUR)

`page.tsx` me-render section berdasarkan array `sectionOrder`, **bukan** hardcode urutan. Default mengikuti pola company profile umum:

```
hero → about → services → team → testimonials → contact
```

Mengubah urutan = cukup mengubah isi `sectionOrder` di config. Tidak boleh ada section yang di-render kalau tidak ada di array.

---

## 8. KOMPONEN KHUSUS

- **FloatingWhatsApp**: tombol mengambang, posisi **kiri bawah** (`fixed bottom-x left-x`), `z-index` tinggi, link ke `https://wa.me/{whatsappNumber}`. Logo ikon WA = variabel (boleh path gambar dari config atau ikon lucide), jangan hardcode di komponen.
- **Navbar**: menampilkan `company.logoUrl` + `company.name`, link anchor ke tiap section.
- **Footer**: info kontak ringkas + copyright dari `company.name`.

---

## 9. RESPONSIVE (WAJIB)

- Mobile-first. Wajib enak dilihat di breakpoint Tailwind: `base` (mobile), `md` (tablet), `lg` (desktop).
- Grid layanan/tim/testimoni: 1 kolom di mobile, 2 di tablet, 3+ di desktop.
- Navbar punya menu hamburger di mobile.
- Tidak boleh ada overflow horizontal.

---

## 10. DEFINITION OF DONE (CEKLIS SEBELUM SELESAI)

- [ ] `npm run build` sukses tanpa error TypeScript/ESLint.
- [ ] Semua section render sesuai `sectionOrder`.
- [ ] Tidak ada teks/warna/data yang di-hardcode di komponen — semua dari `config/`.
- [ ] Mengganti satu nilai di `site.config.ts` / `theme.config.ts` langsung mengubah tampilan.
- [ ] Tombol WhatsApp floating muncul di kiri bawah & link benar.
- [ ] Responsive di mobile, tablet, desktop.
- [ ] Tidak ada library, section, atau fitur tambahan di luar dokumen ini.