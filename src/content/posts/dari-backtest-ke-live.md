---
title: 'Dari Backtest ke Live: Spread, Slippage, dan Jam Eksekusi'
description: 'Tiga faktor yang tidak pernah muncul penuh di laporan Strategy Tester — dan cara mengukurnya supaya ekspektasi live lebih realistis.'
pubDate: 2026-12-20
category: 'risk-backtest'
tags: ['backtest', 'spread', 'slippage', 'eksekusi']
draft: false
---

Backtest dengan hasil bagus lalu gagal di live bukan keajaiban — itu gabungan tiga biaya yang jarang dimodelkan dengan jujur: spread, slippage, dan jam eksekusi. Ketiganya menentukan apakah sebuah sistem yang "cukup baik di tester" tetap cukup baik di akun sungguhan.

## 1. Spread bukan angka tunggal

Banyak backtest memakai spread tetap, misalnya 20 poin XAUUSD. Kenyataannya, spread adalah fungsi jam:

- **Sesi Asia** — spread melebar, likuiditas tipis.
- **Eropa buka** — spread menyempit, tapi volatilitas melonjak.
- **Jelang berita besar** — spread bisa melebar 3–10x normal selama hitungan detik.

Cara paling sederhana mengukurnya: jalankan EA kosong yang hanya mencatat `SymbolInfoInteger(_Symbol, SYMBOL_SPREAD)` setiap tick selama seminggu, lalu lihat distribusinya per jam.

```mql5
// Kumpulkan spread per jam (dipanggil di OnTick)
int spr = (int)SymbolInfoInteger(_Symbol, SYMBOL_SPREAD);
int idx = TimeHour(TimeCurrent());
spread_hist[idx] = MathMax(spread_hist[idx], 0) + spr; // akumulasi
spread_cnt[idx]++;                                     // hitung sampel
```

Setelah seminggu, bandingkan rata-rata spread jam entry strategi Anda dengan angka yang dipakai di backtest. Kalau backtest memakai 20 poin tapi jam entry Anda rata-rata 45 poin, ekspektasi hasil sudah salah sejak awal.

## 2. Slippage: bukan hanya karena "internet lambat"

Slippage muncul saat harga bergerak di antara momen keputusan dan eksekusi. Pada sistem tren yang jarang entry, slippage per trade kecil dampaknya. Pada sistem yang entry di sekitar berita atau candle pembuka sesi, slippage bisa memakan separuh ekspektasi profit per trade.

Dua mitigasi yang terbukti:

1. **Stop limit alih-alih stop market** untuk entry breakout — memberi kontrol harga, dengan konsekuensi entry terlewat bila harga lompat. Itu biaya yang lebih murah dibanding slippage buruk.
2. **Requote policy yang eksplisit** — tentukan dari awal: terima requote maksimal berapa poin, dan tolak sisanya. Jangan biarkan default broker yang menentukan.

## 3. Jam eksekusi vs jam backtest

Broker berbeda jam server, dan data backtest (terutama M1 dari penyedia pihak ketiga) sering punya lubang saat rollover. Sistem yang menyentuh market di jam 23:55–00:15 server time menghadapi kondisi yang tidak terwakili di data historis: spread rollover, likuiditas kosong, dan kadang swap triple.

Aturan praktis yang saya pakai: **entry di luar 30 menit sebelum dan sesudah rollover** — kecuali strateginya memang dirancang khusus untuk window itu.

## Menguji ulang dengan ekspektasi yang jujur

Setelah tiga faktor di atas terukur, jalankan ulang backtest dengan:

- spread per-jam hasil pengukuran (bukan angka tetap),
- slippage konservatif di sisi merugikan,
- filter jam eksekusi yang sama dengan versi live.

Hasilnya biasanya turun — dan itu kabar baik. Angka yang lebih kecil tapi jujur jauh lebih berguna daripada angka besar yang tidak akan pernah tercapai di akun sungguhan.

Ukur dulu, baru simpulkan.
