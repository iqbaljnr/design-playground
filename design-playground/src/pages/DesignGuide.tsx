import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Grid as GridIcon,
  Layers,
  Palette,
  Sliders,
  Sparkles,
  Type,
} from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { HighlightText } from '../components/ui/HighlightText';
import {
  CraftSlide07CorePrinciples,
  CraftSlide08GridDemo,
  CraftSlide09AnatomyDemo,
  CraftSlide09ColorDistributionDemo,
  CraftSlide13TypographySwitchboard,
  CraftSlide14ColorWheelDemo,
  CraftSlide16ContrastSwitchboard,
  CraftSlideTypographyDefinitionDemo,
} from '../components/mentor/CraftSlideDemos';

type GuideTab = 'all' | 'color' | 'typography' | 'grid';

const PRINCIPLE_TABS: Array<{
  id: GuideTab;
  number: string;
  title: string;
  subtitle: string;
  icon: typeof Palette;
}> = [
  {
    id: 'all',
    number: '00',
    title: 'Ringkasan 3 Pilar',
    subtitle: 'Ikhtisar fondasi visual antarmuka',
    icon: Sparkles,
  },
  {
    id: 'color',
    number: '01',
    title: 'Teori Warna',
    subtitle: 'Roda warna, aturan 60-30-10 & kontras WCAG',
    icon: Palette,
  },
  {
    id: 'typography',
    number: '02',
    title: 'Tipografi',
    subtitle: 'Hierarki modular, keterbacaan & font pairing',
    icon: Type,
  },
  {
    id: 'grid',
    number: '03',
    title: 'Grid & Komposisi',
    subtitle: 'Sistem 8pt, anatomi ruang margin & padding',
    icon: GridIcon,
  },
];

export function DesignGuide() {
  const [activeTab, setActiveTab] = useState<GuideTab>('all');

  return (
    <PageContainer>
      {/* 1. HERO HEADER */}
      <section className="border-b border-border-subtle bg-canvas">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2">
              <Badge tone="cobalt">Design Guide &amp; Playbook</Badge>
              <span className="font-mono text-xs text-muted">03 Core Principles</span>
            </div>

            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-5xl">
              Pondasi Desain Antarmuka: Warna, Tipografi &amp; Tata Letak
            </h1>

            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              <HighlightText
                variant="soft"
                text="Tiga pilar utama yang membedakan **tampilan amatir** dari **produk digital profesional**. Bukan sekadar menghias kanvas, melainkan membangun **sistem komunikasi visual** yang jelas, nyaman, dan terarah bagi pengguna."
              />
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
              <Button to="/lab" variant="cobalt">
                <Sliders size={15} aria-hidden="true" />
                <span>Buka Interactive Lab</span>
              </Button>
              <Button to="/figma" variant="secondary">
                <Layers size={15} aria-hidden="true" />
                <span>Pelajari Tools Figma</span>
              </Button>
            </div>
          </div>

          {/* Principle Navigation Tabs */}
          <div className="mt-10 grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
            {PRINCIPLE_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-col items-start justify-between rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                    isActive
                      ? 'border-brand-magenta bg-elevated shadow-xs ring-2 ring-brand-magenta/15'
                      : 'border-border-subtle bg-elevated hover:border-border-strong hover:bg-surface'
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span className="font-mono text-[11px] font-bold text-brand-magenta">
                      {tab.number}
                    </span>
                    <span
                      className={`inline-flex h-7 w-7 items-center justify-center rounded-lg border ${
                        isActive
                          ? 'border-brand-magenta/30 bg-[#FCECF1] text-brand-magenta'
                          : 'border-border-subtle bg-canvas text-muted'
                      }`}
                    >
                      <Icon size={14} aria-hidden="true" />
                    </span>
                  </div>
                  <div className="mt-3">
                    <strong className="block font-display text-sm font-bold text-ink">
                      {tab.title}
                    </strong>
                    <span className="mt-0.5 line-clamp-1 block text-xs text-muted">
                      {tab.subtitle}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. TAB: ALL PRINCIPLES (OVERVIEW) */}
      {(activeTab === 'all') && (
        <section className="border-b border-border-subtle bg-surface">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 space-y-12">
            <div>
              <div className="flex items-center gap-2">
                <Badge tone="dark">Ringkasan Eksekutif</Badge>
                <span className="font-mono text-xs text-muted">3 Pilar Saling Melengkapi</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                Tiga Pilar Utama Sistem Visual Antarmuka
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base max-w-3xl">
                Desain antarmuka bukan kumpulan hiasan terpisah. Warna menetapkan emosi dan fokus aksi; tipografi menyusun urutan pesan; dan grid merajut keteraturan ruang.
              </p>
            </div>

            {/* Embed 3 Core Principles Switchboard */}
            <div className="rounded-2xl border border-border-subtle bg-elevated p-5 sm:p-7">
              <CraftSlide07CorePrinciples
                lang="id"
                onNavigateSlide={(slideIdx) => {
                  if (slideIdx === 7) setActiveTab('color');
                  else if (slideIdx === 9) setActiveTab('typography');
                  else if (slideIdx === 11) setActiveTab('grid');
                }}
              />
            </div>

            {/* Quick Summary Grid */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-elevated p-6">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#FCECF1] font-mono text-xs font-bold text-brand-magenta">
                      01
                    </span>
                    <h3 className="font-display text-lg font-bold text-ink">Teori Warna (Color)</h3>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-muted sm:text-sm">
                    Gunakan aturan rasio <strong>60-30-10</strong>. Simpan warna aksen kontras tinggi khusus untuk tombol CTA utama agar pengguna tidak bingung.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('color')}
                  className="mt-4 inline-flex items-center gap-1.5 font-display text-xs font-semibold text-brand-magenta hover:underline cursor-pointer"
                >
                  <span>Pelajari Teori Warna Lengkap</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </button>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-elevated p-6">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#FCECF1] font-mono text-xs font-bold text-brand-magenta">
                      02
                    </span>
                    <h3 className="font-display text-lg font-bold text-ink">Tipografi (Type)</h3>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-muted sm:text-sm">
                    Bangun skala modular dengan <strong>lompatan kontras yang tegas</strong> (misal H1 32px vs Body 16px). Jangan gunakan lebih dari 2 font family pada 1 tampilan.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('typography')}
                  className="mt-4 inline-flex items-center gap-1.5 font-display text-xs font-semibold text-brand-magenta hover:underline cursor-pointer"
                >
                  <span>Pelajari Tipografi Lengkap</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </button>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-elevated p-6">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#FCECF1] font-mono text-xs font-bold text-brand-magenta">
                      03
                    </span>
                    <h3 className="font-display text-lg font-bold text-ink">Grid &amp; Komposisi</h3>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-muted sm:text-sm">
                    Kunci semua padding, margin, dan jarak antar elemen dalam kelipatan <strong>sistem 8pt</strong>. Beri ruang napas yang cukup agar visual tidak menumpuk padat.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('grid')}
                  className="mt-4 inline-flex items-center gap-1.5 font-display text-xs font-semibold text-brand-magenta hover:underline cursor-pointer"
                >
                  <span>Pelajari Grid &amp; Ruang Lengkap</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 3. TAB: COLOR THEORY */}
      {(activeTab === 'all' || activeTab === 'color') && (
        <section className="border-b border-border-subtle bg-canvas">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 space-y-12">
            <div className="border-b border-border-subtle pb-6">
              <div className="flex items-center gap-2">
                <Badge tone="orange">Prinsip 01 · Teori Warna</Badge>
                <span className="font-mono text-xs text-muted">Harmoni, Distribusi &amp; Kontras</span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl lg:text-4xl">
                Teori Warna: Hue, Harmoni &amp; Aturan 60-30-10
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base max-w-3xl">
                Dalam antarmuka digital, warna memiliki tugas fungsional: menghemat beban berpikir pengguna, menunjukkan elemen interaktif (tombol CTA), dan memberikan status informasi (sukses, error, netral).
              </p>
            </div>

            {/* Specimen A: Interactive 12-Segment Color Wheel */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <span className="font-mono text-xs font-semibold text-brand-magenta">Spesimen Interaktif A</span>
                  <h3 className="font-display text-xl font-bold text-ink">
                    Roda Warna 12 Segmen &amp; Mode Harmoni
                  </h3>
                  <p className="text-xs text-muted sm:text-sm">
                    Gunakan timer rotasi atau klik segmen rona warna untuk mengeksplorasi pasangan komplementer dan rona analog.
                  </p>
                </div>
              </div>
              <div className="rounded-2xl border border-border-subtle bg-elevated p-5 sm:p-7">
                <CraftSlide14ColorWheelDemo lang="id" />
              </div>
            </div>

            {/* Specimen B: Aturan Distribusi 60-30-10 */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <span className="font-mono text-xs font-semibold text-brand-magenta">Spesimen Interaktif B</span>
                  <h3 className="font-display text-xl font-bold text-ink">
                    Aturan Distribusi 60-30-10 dalam UI
                  </h3>
                  <p className="text-xs text-muted sm:text-sm">
                    Lihat bagaimana pembagian persentase warna diterapkan langsung pada komponen antarmuka nyata.
                  </p>
                </div>
              </div>
              <div className="rounded-2xl border border-border-subtle bg-elevated p-5 sm:p-7">
                <CraftSlide09ColorDistributionDemo lang="id" />
              </div>
            </div>

            {/* Specimen C: Evaluasi Kontras WCAG 4.5:1 */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <span className="font-mono text-xs font-semibold text-brand-magenta">Spesimen Interaktif C</span>
                  <h3 className="font-display text-xl font-bold text-ink">
                    Uji Rasio Kontras Teks &amp; Tombol CTA (WCAG 4.5:1)
                  </h3>
                  <p className="text-xs text-muted sm:text-sm">
                    Geser saklar untuk melihat perbedaan keterbacaan teks saat kontras warna ditingkatkan ke standar aman.
                  </p>
                </div>
              </div>
              <div className="rounded-2xl border border-border-subtle bg-elevated p-5 sm:p-7">
                <CraftSlide16ContrastSwitchboard lang="id" />
              </div>
            </div>

            {/* Key Takeaways Box */}
            <div className="rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8">
              <h4 className="font-display text-base font-bold text-ink sm:text-lg">
                Aturan Praktis Desainer: Teori Warna UI
              </h4>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs sm:text-sm text-ink/80">
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Jangan gunakan rasio 50:50</strong> untuk dua warna cerah karena akan membuat mata pengguna cepat lelah.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Batasi warna aksen interaktif maksimal 10%</strong> dari keseluruhan luas layar agar tombol CTA tetap menonjol.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Gunakan warna netral (off-white, abu, dark slate)</strong> untuk 60% kanvas latar belakang.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Selalu validasi kontras minimal 4.5:1</strong> agar pesan tetap terbaca di monitor redup atau layar ponsel di luar ruangan.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* 4. TAB: TYPOGRAPHY */}
      {(activeTab === 'all' || activeTab === 'typography') && (
        <section className="border-b border-border-subtle bg-surface">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 space-y-12">
            <div className="border-b border-border-subtle pb-6">
              <div className="flex items-center gap-2">
                <Badge tone="dark">Prinsip 02 · Tipografi Antarmuka</Badge>
                <span className="font-mono text-xs text-muted">Hierarki, Readability &amp; Skala Modular</span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl lg:text-4xl">
                Tipografi: Seni Menyusun Huruf &amp; Hierarki Pesan
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base max-w-3xl">
                Lebih dari 90% informasi di antarmuka web disajikan dalam bentuk teks. Tipografi yang baik mengarahkan pandangan pembaca secara natural dari pesan terpenting hingga rincian pendukung tanpa hambatan.
              </p>
            </div>

            {/* Specimen A: Typography Definition & Specimen */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <span className="font-mono text-xs font-semibold text-brand-magenta">Spesimen Interaktif A</span>
                  <h3 className="font-display text-xl font-bold text-ink">
                    Anatomi &amp; Hierarki Tipografi Antarmuka
                  </h3>
                  <p className="text-xs text-muted sm:text-sm">
                    Perbandingan visual teks terstruktur rapi dengan modular scale vs teks tanpa hierarki.
                  </p>
                </div>
              </div>
              <div className="rounded-2xl border border-border-subtle bg-elevated p-5 sm:p-7">
                <CraftSlideTypographyDefinitionDemo lang="id" />
              </div>
            </div>

            {/* Specimen B: Typography Switchboard */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <span className="font-mono text-xs font-semibold text-brand-magenta">Spesimen Interaktif B</span>
                  <h3 className="font-display text-xl font-bold text-ink">
                    Uji Saklar Hierarki Teks: Ukuran, Bobot &amp; Spasi Baris
                  </h3>
                  <p className="text-xs text-muted sm:text-sm">
                    Aktifkan masing-masing saklar untuk melihat bagaimana lompatan ukuran dan spasi baris mengubah kecepatan baca.
                  </p>
                </div>
              </div>
              <div className="rounded-2xl border border-border-subtle bg-elevated p-5 sm:p-7">
                <CraftSlide13TypographySwitchboard lang="id" />
              </div>
            </div>

            {/* Key Takeaways Box */}
            <div className="rounded-2xl border border-border-subtle bg-canvas p-6 sm:p-8">
              <h4 className="font-display text-base font-bold text-ink sm:text-lg">
                Aturan Praktis Desainer: Tipografi UI
              </h4>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs sm:text-sm text-ink/80">
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Buat lompatan ukuran yang jelas:</strong> Jangan buat judul 18px dan teks isi 16px karena terlihat ragu-ragu. Gunakan lompatan 24px ke 15px.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Atur line-height proporsional:</strong> Judul besar membutuhkan line-height rapat (110%–120%), sedangkan teks isi membutuhkan ruang bernapas (140%–160%).</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Batasi panjang baris (measure):</strong> Idealnya antara 45 hingga 75 karakter per baris agar mata tidak lelah mencari baris baru.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Maksimal 2 font family:</strong> Gunakan 1 font display/serif untuk judul dan 1 sans-serif geometris bersih untuk seluruh antarmuka.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* 5. TAB: GRID & COMPOSITION */}
      {(activeTab === 'all' || activeTab === 'grid') && (
        <section className="border-b border-border-subtle bg-canvas">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 space-y-12">
            <div className="border-b border-border-subtle pb-6">
              <div className="flex items-center gap-2">
                <Badge tone="cobalt">Prinsip 03 · Grid &amp; Komposisi Ruang</Badge>
                <span className="font-mono text-xs text-muted">Sistem Spasial 8pt, Margin &amp; Padding</span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl lg:text-4xl">
                Grid &amp; Komposisi: Struktur Tata Letak &amp; Anatomi Ruang
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base max-w-3xl">
                Grid bukan sangkar yang membatasi ide kreatif, melainkan fondasi keteraturan yang membuat desain konsisten antar halaman dan mudah diimplementasikan oleh tim developer ke dalam kode.
              </p>
            </div>

            {/* Specimen A: Margin, Padding, and Gutter Anatomy */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <span className="font-mono text-xs font-semibold text-brand-magenta">Spesimen Interaktif A</span>
                  <h3 className="font-display text-xl font-bold text-ink">
                    Anatomi Ruang Antarmuka: Margin, Padding &amp; Gutter
                  </h3>
                  <p className="text-xs text-muted sm:text-sm">
                    Pahami batas ruang antarmuka agar elemen tidak saling bertabrakan atau menempel kaku.
                  </p>
                </div>
              </div>
              <div className="rounded-2xl border border-border-subtle bg-elevated p-5 sm:p-7">
                <CraftSlide09AnatomyDemo lang="id" />
              </div>
            </div>

            {/* Specimen B: 12-Column Responsive Grid */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <span className="font-mono text-xs font-semibold text-brand-magenta">Spesimen Interaktif B</span>
                  <h3 className="font-display text-xl font-bold text-ink">
                    Sistem Grid Kolom &amp; Rata Kiri Konsisten
                  </h3>
                  <p className="text-xs text-muted sm:text-sm">
                    Eksplorasi garis panduan kolom vertikal yang menjaga ritme visual dari header sampai footer.
                  </p>
                </div>
              </div>
              <div className="rounded-2xl border border-border-subtle bg-elevated p-5 sm:p-7">
                <CraftSlide08GridDemo />
              </div>
            </div>

            {/* Key Takeaways Box */}
            <div className="rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8">
              <h4 className="font-display text-base font-bold text-ink sm:text-lg">
                Aturan Praktis Desainer: Grid &amp; Komposisi
              </h4>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs sm:text-sm text-ink/80">
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Kunci jarak dalam kelipatan 8px:</strong> Gunakan 8, 16, 24, 32, 48, 64px untuk padding dan margin agar ritme visual konsisten.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Beri ruang napas (white space):</strong> Ruang kosong bukan ruang terbuang, melainkan jeda visual agar mata pengguna bisa fokus.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Gunakan 12-kolom grid pada desktop:</strong> Memudahkan pembagian layout simetris (6-6), asimetris (8-4), maupun tiga kolom (4-4-4).</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Konsistensi alignment:</strong> Selalu pilih satu garis acuan dominan (biasanya rata kiri) untuk mengarahkan alur pandangan mata.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* 6. NEXT STEPS & ACTION STRIP */}
      <section className="bg-surface py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-border-subtle bg-elevated p-8 sm:flex-row sm:items-center">
            <div className="max-w-2xl">
              <span className="font-display text-xs font-semibold text-brand-magenta">Langkah Selanjutnya</span>
              <h2 className="mt-1 font-display text-2xl font-bold text-ink">
                Siap Menerapkan 3 Prinsip Ini ke Kanvas Figma?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Lanjutkan eksplorasi dengan mencoba tools Figma (Frame, Auto Layout, Properties) atau eksperimen langsung di interactive sandbox.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button to="/figma" variant="cobalt">
                <Layers size={16} aria-hidden="true" />
                <span>Buka Figma Guide</span>
              </Button>
              <Link
                to="/lab"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border-strong bg-surface px-5 py-2.5 font-display text-sm font-semibold text-ink no-underline transition-colors hover:border-brand-magenta hover:text-brand-magenta"
              >
                <Compass size={16} aria-hidden="true" />
                <span>Buka Design Lab</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageContainer>
  );
}
