---
title: 'Membaca Struktur Pasar per Sesi: London vs New York'
description: 'Cara mengukur volatilitas dan range sesi dari data historis sebelum menyimpulkan sebuah strategi layak diuji.'
pubDate: 2026-12-14
category: 'market-research'
tags: ['riset', 'sesi', 'volatilitas']
draft: false
---

Sebelum menulis EA, ada baiknya tahu jam berapa pasar benar-benar bergerak. Contoh di bawah memakai data OHLC harian untuk membandingkan range per sesi.

## Mengukur range sesi

```python
import pandas as pd

def session_range(df: pd.DataFrame, start: str, end: str) -> pd.Series:
    """Range (high-low) dalam pip untuk jendela jam tertentu, per hari."""
    window = df.between_time(start, end)
    grouped = window.groupby(window.index.date)
    high = grouped["high"].max()
    low = grouped["low"].min()
    return (high - low) / 0.0001  # pip untuk pair 4-digit

london = session_range(m15, "08:00", "12:00")
newyork = session_range(m15, "13:00", "17:00")

summary = pd.DataFrame({
    "london": london.describe(),
    "newyork": newyork.describe(),
})
print(summary)
```

## Cara membaca hasilnya

- **Median** lebih berguna daripada rata-rata, karena beberapa hari berita bisa menarik rata-rata jauh ke atas.
- Bandingkan **kuartil 3** untuk melihat potensi hari yang benar-benar trending.
- Jika range sesi London konsisten lebih besar, strategi breakout lebih masuk akal diuji di sesi itu.

## Catatan metodologi

1. Gunakan data yang sama panjangnya untuk kedua sesi.
2. Buang hari libur dan hari dengan gap tidak wajar.
3. Simpan hasilnya sebagai baseline — angka ini yang nanti dipakai untuk menilai apakah backtest realistis.
