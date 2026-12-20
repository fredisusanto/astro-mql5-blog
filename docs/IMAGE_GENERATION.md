# Membuat ilustrasi hero

Generator memakai Cloudflare Workers AI model `@cf/black-forest-labs/flux-1-schnell`. Gambar ditulis ke `public/images/trading-systems-hero.png`; jika file tersedia saat build, komponen hero akan menggunakannya. Tanpa file itu, komponen memakai ilustrasi SVG bawaan.

## Prasyarat

- Node.js 20 atau lebih baru.
- Cloudflare Account ID.
- API token dengan izin Workers AI yang diperlukan untuk menjalankan model.

Jalankan dari root repository dan masukkan kredensial melalui environment variable. Jangan menaruh token ke file repository:

```bash
export CLOUDFLARE_ACCOUNT_ID="account-id-anda"
export CLOUDFLARE_API_TOKEN="token-anda"
node scripts/generate-images.mjs
```

Setelah file gambar dihasilkan, verifikasi hasilnya, lalu commit `public/images/trading-systems-hero.png` bersama perubahan situs. Token tidak disimpan atau dicetak oleh skrip.
