# DeepRoot — First Principles Problem-Solving Engine

**Live:** https://deeproot.vercel.app · **Repo:** https://github.com/passionaku/deeproot

DeepRoot memandu membongkar masalah sampai ke prinsip paling dasar lewat kanvas
bertahap 11 tahap (Stage 0–10): Problem Intake → Assumption Extraction →
Requirement Interrogation → Fundamental Truths → Deletion → Simplification →
Rebuild From Zero → Acceleration & Automation → MVP Distillation → Validation
Experiments → Final Blueprint.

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
2. Klik **Buat Project Baru**, tulis masalahnya (hanya kolom masalah yang wajib).
3. Pilih mode:
   - **Deep Mode** — 11 tahap penuh, termasuk audit requirement dan evaluasi
     percepatan/otomasi. Untuk masalah mahal atau kompleks.
   - **Quick Mode** — jalur ringkas Problem → Asumsi → Fakta Dasar → Hapus →
     Bangun Ulang → MVP → Eksperimen → Blueprint. Mode bisa diganti di tengah
     jalan tanpa kehilangan data.
4. Di tiap tahap, output AI tampil sebagai kartu yang bisa **diterima, diedit,
   ditolak**, atau ditambah manual. Kartu yang ditolak tidak masuk blueprint dan
   tidak dipakai prompt tahap berikutnya. Tiap tahap bisa dibuat ulang (regenerate).
5. Tahap terakhir adalah **Final Blueprint** lengkap dengan First Principles
   Quality Score (7 kriteria), bisa diunduh sebagai Markdown atau dicetak jadi PDF.

Project tersimpan otomatis (autosave) di `localStorage` browser: daftar project,
duplikat, arsip, dan hapus permanen tersedia dari halaman utama. Tidak ada login
dan tidak ada server — data tidak meninggalkan browser kecuali dikirim ke endpoint
AI pilihan pengguna.

## Pengaturan API key (BYOK)

DeepRoot memakai API key milik pengguna sendiri. Klik **⚙ Pengaturan AI**, isi:

| Field | Contoh |
|---|---|
| Endpoint (OpenAI-compatible) | `https://api.openai.com/v1` · `https://api.groq.com/openai/v1` · `https://openrouter.ai/api/v1` |
| API Key | key dari penyedia endpoint tersebut (ditampilkan apa adanya, tersimpan hanya di browser ini) |
| Nama Model | `gpt-4o-mini` · `llama-3.3-70b-versatile` (Groq) · sesuaikan penyedia |

Lalu klik **Tes Koneksi** untuk memastikan key diterima penyedia, dan **Simpan
Pengaturan**. Tanpa API key, aplikasi tetap bisa dipakai manual dan contoh demo
tetap bisa dibuka penuh.

## Arsitektur

Single-file `index.html` (HTML + CSS + JS inline, tanpa build step, tanpa
dependensi eksternal). Push ke branch `main` otomatis ter-deploy ke Vercel
(project `deeproot`, domain `deeproot.vercel.app`; `deciq.vercel.app` masih
terpasang sebagai alias).

## Status: MVP Fase 1

Sesuai PRD §15, MVP mencakup F1 (Problem Intake + klarifikasi), F2 (Assumption
Extractor & Classifier, taksonomi 7 tipe + Assumption Risk Score), F4 (Fundamental
Truths + 5 Whys + confidence), F5 (Delete Mode + Deletion Score), F6
(Simplification before → after), F7 (Rebuild-From-Zero), F9 (MVP Distiller),
F10 (Validation Experiments), F11 (Final Blueprint + ekspor Markdown/PDF +
Quality Score), F12 (accept/edit/reject di semua tahap), F13 (toggle Quick/Deep),
dan F14 (manajemen project: autosave, duplikat, arsip, hapus permanen).

Stage 2 (Requirement Interrogation) dan Stage 7 (Acceleration & Automation)
tampil sebagai bagian alur Deep Mode; ekspor audit requirement terpisah adalah V2.

### Roadmap (belum dikerjakan)

- **Fase 2:** Requirement Interrogator penuh + ekspor audit (F3), Acceleration &
  Automation Advisor lanjutan (F8), Template Library per use case (F15),
  Scoring Engine dengan rationale terstruktur (F16 — rationale singkat per skor
  sudah ada di MVP).
- **Fase 3:** kolaborasi tim/multi-user, integrasi (Notion/Slack), API,
  dashboard tim, login & sinkronisasi cloud.

## Catatan metodologi

Kerangka first-principles dan “The Algorithm” (Question Requirement → Delete →
Simplify → Accelerate → Automate) diadaptasi dari rangkuman publik yang beredar
luas. Ini **bukan** metodologi resmi atau proprietary milik Tesla, SpaceX, atau
perusahaan mana pun, dan DeepRoot tidak berafiliasi dengan mereka. Catatan yang
sama tampil di dalam produk lewat menu **Tentang Metodologi**.
