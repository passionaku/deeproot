# DeepRoot — First Principles Problem-Solving Engine

**Live:** https://deeproot.vercel.app · **Repo:** https://github.com/passionaku/deeproot

DeepRoot punya **tiga mode berpikir** per project, dipilih saat membuat project
dan bisa diganti kapan pun di dalam project tanpa kehilangan data (posisi tahap
tiap mode diingat terpisah, rumusan masalah dipakai bersama):

- **First Principles** — membongkar masalah sampai ke prinsip paling dasar
  lewat kanvas bertahap 11 tahap (Stage 0–10), **satu tahap satu halaman**:
  Problem Intake →
Assumption Extraction → Interogasi Syarat → Fundamental Truths →
Deletion → Simplification → Rebuild From Zero → Acceleration & Automation →
MVP Distillation → Validation Experiments → Final Blueprint. Struktur ini
menyimpang dari pengelompokan P1–P7 di PRD (yang memasangkan tahap 2–3, 4–5,
6–7, 8–9 dalam satu halaman) atas keputusan pemilik pada 31 Des 2026, supaya
tiap tahap punya halaman, judul, dan penjelasannya sendiri.

Alih-alih chatbot yang langsung melompat ke jawaban, DeepRoot memaksa urutan
berpikir: audit asumsi dan fakta dasar dulu, hapus yang tidak perlu, sederhanakan,
baru bangun solusi — diakhiri MVP scope dan rencana eksperimen validasi yang siap
dijalankan dan diekspor (Markdown/PDF).

> Nama tampil produk adalah **DeepRoot** (diambil dari nama file PRD). PRD memakai
> working title **RootLogic**; nama mudah diganti lewat konstanta `APP_NAME` di
> `index.html`.

## Cara pakai

1. Buka https://deeproot.vercel.app — ada satu **project contoh terisi penuh**
   (studi kasus kreator konten affiliate) yang bisa langsung dibuka, diedit,
   dan diekspor tanpa API key.
2. Klik tombol **+**, pilih mode (**First Principles**, **Invert**, atau **Sun Tzu**), lalu
   tulis masalahnya — popup hanya berisi **satu kolom** itu. Klik **Jalankan**,
   AI mengajukan **10 pertanyaan pilihan ganda** yang spesifik untuk masalahmu
   (boleh dilewati, ada kolom jawaban lain bila jawabanmu tidak ada di opsi)
   untuk memahami konteksnya lebih dalam. Selesai menjawab, klik **Hasilkan
   Analisis**: analisis awal mode terpilih berjalan memakai masalah + jawaban
   konteksmu, dan ringkasan pertanyaan-jawabannya tampil di Tahap 0 (bisa
   diubah kapan pun lewat tombol **Ubah Jawaban Konteks**). Jawaban tersimpan
   otomatis; menutup wizard di tengah tidak menghilangkan jawaban. Bila AI
   gagal menyusun pertanyaan, ada pilihan **Coba Lagi** atau **Lanjut Tanpa
   Pertanyaan**.
3. Mode **First Principles**: ikuti 11 tahap penuh, satu tahap satu halaman,
   termasuk audit syarat dan evaluasi percepatan/otomasi, diakhiri
   **Final Blueprint** yang bisa diunduh sebagai Markdown atau dicetak jadi PDF.
4. Mode **Invert** (terinspirasi metode *inversion* Charlie Munger): 5 tahap
   satu tahap satu halaman — Tujuan & Masalah → Cara Pasti Gagal → Akar
   Penyebab → Pagar Pengaman → **Rencana Anti-Gagal** yang juga bisa diunduh
   sebagai Markdown atau dicetak jadi PDF.
5. Mode **Sun Tzu** (terinspirasi *The Art of War*): 8 tahap satu tahap satu
   halaman — Tujuan & Masalah → Perhitungan Awal (lima faktor: tujuan, waktu,
   medan, pemimpin, metode) → Kenali Lawan & Medan → Posisi Tak Terkalahkan →
   Titik Lemah Lawan → Menang Tanpa Bertarung → Manuver & Momentum →
   **Rencana Kemenangan** lengkap dengan biaya dan batas berhenti, bisa
   diunduh sebagai Markdown atau dicetak jadi PDF. “Lawan” bisa kompetitor,
   kebiasaan pasar, aturan platform, atau hambatan lain.
6. Di tiap tahap, output AI tampil sebagai kartu yang **otomatis diterima**
   dan langsung dipakai prompt tahap berikutnya serta dokumen akhir. Kartu
   bisa diedit atau dihapus permanen — yang tidak
   diinginkan cukup dihapus. Tiap tahap bisa dibuat
   ulang lewat ikon putar ulang di header (regenerate). Pengalih mode ada di header saat membuka project; kartu
   project di halaman utama menampilkan label mode terakhir yang aktif.

7. **Salin Prompt & Impor JSON** (ikon clipboard di header saat membuka
   project): untuk memakai AI eksternal seperti ChatGPT. Langkah 1 menyalin
   prompt lengkap mode aktif — masalah, jawaban 10 pertanyaan konteks, dan
   skema JSON semua tahap — untuk ditempel ke AI lain. Langkah 2 menempel
   JSON jawabannya (toleran code fence/teks pengantar) dan menerapkannya ke
   semua tahap mode itu sekaligus, dengan konfirmasi sebelum menimpa isi yang
   sudah ada. JSON mode lain atau JSON rusak ditolak dengan pesan jelas tanpa
   mengubah data lama.

Project tersimpan otomatis (autosave) di `localStorage` browser sebagai cache
offline, dan tersinkron ke **satu database bersama** di Supabase **tanpa
login**: semua perangkat yang membuka DeepRoot melihat project yang sama, dan
perubahan di satu perangkat muncul di perangkat lain setelah sinkron. Project
non-contoh yang sudah ada di browser ikut naik saat pertama dibuka; project
Contoh tidak disinkron. Status sinkron terlihat di halaman utama
(**Tersinkron** / **Gagal sinkron**) dan bisa dipicu manual dari chip itu atau
**Pengaturan → Database Cloud → Sinkron Sekarang**.

Datanya tersimpan rapi per field dalam 22 tabel relasional, bukan satu kolom
JSON: `deeproot_projects` (judul, mode, posisi tahap, intake, rumusan ulang,
klarifikasi, konteks), `deeproot_context_questions`,
`deeproot_assumptions`, `deeproot_requirements`, `deeproot_truths`,
`deeproot_deletions`, `deeproot_simplifications`, `deeproot_accelerate`,
`deeproot_experiments`, `deeproot_failure_modes`, `deeproot_rebuild`,
`deeproot_mvp`, `deeproot_blueprint`, `deeproot_invert_plan`,
`deeproot_suntzu_factors`, `deeproot_suntzu_rivals`,
`deeproot_suntzu_defenses`, `deeproot_suntzu_weak_points`,
`deeproot_suntzu_stratagems`, `deeproot_suntzu_maneuvers`,
`deeproot_suntzu_plan`, dan `deeproot_settings`. Tabel anak terhubung ke
project-nya dan ikut terhapus otomatis bila project dihapus. Hanya UI state
(posisi halaman terakhir) yang tetap di browser masing-masing.

Setting AI — sumber, endpoint, **API key**, dan model — ikut tersimpan di
`deeproot_settings` (satu baris bersama) atas keputusan pemilik setelah
diperingatkan risikonya, supaya semua perangkat memakai setting yang sama
tanpa mengisi ulang. Bila setting lokal dan cloud berbeda, yang paling baru
diubah yang menang.

Catatan: database ini terbuka. Siapa pun yang membuka situs DeepRoot bisa
melihat, mengubah, dan menghapus project yang sama — termasuk membaca setting
AI dan API key yang tersimpan di sana. Tidak ada pemisah per pengguna. Isi
tahap yang sedang dibuat AI juga dikirim ke sumber AI pilihan pengguna
(endpoint DeepRoot atau endpoint API key sendiri).

## Sumber AI: Endpoint DeepRoot atau API key sendiri

Klik **⚙ Pengaturan AI**, pilih salah satu:

1. **Endpoint DeepRoot (tanpa key)** — pilihan bawaan. Aplikasi memanggil
   `POST /api/chat` di server DeepRoot; pengguna tidak perlu API key sendiri.
2. **API key sendiri (BYOK)** — memakai endpoint, API key, dan model milik
   pengguna. Key ditampilkan apa adanya, tersimpan di browser ini dan ikut
   tersinkron ke `deeproot_settings` di database bersama (lihat catatan
   database terbuka di atas).

Tombol **Tes Koneksi** memeriksa pilihan yang aktif: untuk endpoint DeepRoot ia
melaporkan apakah endpoint sudah aktif di server; untuk BYOK ia memastikan key
diterima penyedia. Tanpa sumber AI yang aktif, aplikasi tetap bisa dipakai
manual dan contoh demo tetap bisa dibuka penuh.

Jalur AI dibuat tahan banting terhadap jawaban model yang tidak rapi: aplikasi
meminta mode JSON (`response_format`) dan `max_tokens` yang cukup, dengan
fallback otomatis bila provider/model menolak parameter itu; parser-nya
toleran terhadap code fence, teks pengantar/penutup, koma menggantung, dan
kutip melengkung; dan bila jawaban tetap bukan JSON valid atau belum sesuai
skema, panggilan diulang otomatis sampai 3 kali dengan instruksi perbaikan
sebelum error ditampilkan.

| Field BYOK | Contoh |
|---|---|
| Endpoint (OpenAI-compatible) | `https://api.openai.com/v1` · `https://api.groq.com/openai/v1` · `https://openrouter.ai/api/v1` |
| API Key | key dari penyedia endpoint tersebut (tersimpan hanya di browser ini) |
| Nama Model | `gpt-4o-mini` · `llama-3.3-70b-versatile` (Groq) · sesuaikan penyedia |

## Endpoint server `/api/chat` (untuk pemilik)

`api/chat.js` adalah Vercel serverless function yang meneruskan permintaan
chat-completions ke provider AI memakai API key server-side. Key tidak pernah
dikirim ke browser dan tidak boleh ditulis di kode/repo.

Atur environment variable berikut di **Vercel → project `deeproot` → Settings →
Environment Variables** (lalu redeploy):

| Env var | Wajib | Keterangan |
|---|---|---|
| `AI_API_KEY` | Ya | API key provider, mis. key Groq. Tanpa ini endpoint menjawab "Endpoint belum aktif: pemilik perlu mengatur AI_API_KEY di Vercel". |
| `AI_BASE_URL` | Tidak | Base URL OpenAI-compatible. Default `https://api.groq.com/openai/v1`. |
| `AI_MODEL` | Tidak | Model yang dipakai server. Default `llama-3.3-70b-versatile`. Model dari client diabaikan. |

Catatan keamanan & kuota: endpoint hanya menerima POST dari origin
`deeproot.vercel.app` / `deciq.vercel.app` (plus localhost untuk dev), ukuran
body dan `max_tokens` dibatasi, dan ada rate limit sederhana per IP. Meski
begitu, siapa pun yang membuka situs bisa memakai kuota key pemilik — pantau
pemakaian di dashboard provider, pakai key khusus untuk DeepRoot, dan cabut/
ganti key itu bila kuota terasa disalahgunakan.

## Arsitektur

Single-file `index.html` (HTML + CSS + JS inline, tanpa build step, tanpa
dependensi eksternal) plus satu serverless function `api/chat.js` untuk
endpoint AI. Push ke branch `main` otomatis ter-deploy ke Vercel
(project `deeproot`, domain `deeproot.vercel.app`; `deciq.vercel.app` masih
terpasang sebagai alias).

## Status: MVP Fase 1

Sesuai PRD §15, MVP mencakup F1 (Problem Intake + klarifikasi), F2 (Assumption
Extractor & Classifier, taksonomi 7 tipe + Assumption Risk Score), F4 (Fundamental
Truths + 5 Whys + confidence), F5 (Delete Mode + Deletion Score), F6
(Simplification before → after), F7 (Rebuild-From-Zero), F9 (MVP Distiller),
F10 (Validation Experiments), F11 (Final Blueprint + ekspor Markdown/PDF),
F12 (kartu otomatis diterima; edit/hapus di semua tahap),
dan F14 (manajemen project: autosave, hapus permanen).

Stage 2 (Interogasi Syarat) dan Stage 7 (Acceleration & Automation)
termasuk dalam 11 tahap penuh; ekspor audit syarat terpisah adalah V2.

### Roadmap (belum dikerjakan)

- **Fase 2:** Interogator Syarat penuh + ekspor audit (F3), Acceleration &
  Automation Advisor lanjutan (F8), Template Library per use case (F15),
  Scoring Engine dengan rationale terstruktur (F16 — rationale singkat per skor
  sudah ada di MVP).
- **Fase 3:** kolaborasi tim/multi-user, integrasi (Notion/Slack), API,
  dashboard tim. (Sinkronisasi satu database bersama via Supabase, tanpa
  login, sudah ada.)

## Catatan metodologi

Kerangka first-principles dan “The Algorithm” (Question Syarat → Delete →
Simplify → Accelerate → Automate) diadaptasi dari rangkuman publik yang beredar
luas. Ini **bukan** metodologi resmi atau proprietary milik Tesla, SpaceX, atau
perusahaan mana pun, dan DeepRoot tidak berafiliasi dengan mereka. Mode Invert
terinspirasi metode *inversion* Charlie Munger ("invert, always invert") dan
disebut apa adanya di dalam produk. Mode Sun Tzu terinspirasi *The Art of War*
karya Sun Tzu — adaptasi kerangka strategi (hitung lima faktor, kenali lawan
dan medan, amankan posisi, serang titik lemah, menang tanpa bertarung), bukan
terjemahan resmi, dan bukan ajakan menjatuhkan pihak lain. Catatan yang sama tampil di dalam produk
lewat menu **Tentang Metodologi**.

## PWA & mobile

DeepRoot adalah Progressive Web App: ada `manifest.webmanifest`, ikon
(`icon.svg` + ikon PNG 192/512/maskable tertanam di manifest), dan service
worker `sw.js` yang meng-cache app shell (index, manifest, ikon) supaya
aplikasi tetap terbuka offline. Panggilan AI (`/api/chat` dan endpoint BYOK)
selalu lewat network dan tidak pernah di-cache; analisis AI tetap butuh
koneksi. Project tersimpan di localStorage sebagai cache dan tersinkron ke
satu database Supabase bersama tanpa login.

Cara instal: buka https://deeproot.vercel.app di Chrome/Edge lalu pilih
"Instal aplikasi" / "Tambahkan ke layar utama" (Android: menu ⋮ → Instal
aplikasi; iPhone Safari: Bagikan → Tambahkan ke Layar Utama).
