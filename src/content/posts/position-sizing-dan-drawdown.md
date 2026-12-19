---
title: 'Position Sizing dan Drawdown: Angka yang Sering Diabaikan'
description: 'Menghitung ukuran posisi berbasis risiko tetap dan memeriksa drawdown dari kurva ekuitas hasil backtest.'
pubDate: 2026-12-17
category: 'risk-backtest'
tags: ['risk', 'backtest', 'drawdown']
draft: false
---

Rumus position sizing sederhana sering cukup, asalkan konsisten diterapkan.

## Ukuran posisi berbasis risiko tetap

```python
def lot_size(equity: float, risk_pct: float, stop_pips: float,
             pip_value_per_lot: float = 10.0) -> float:
    """Risiko tetap per trade, dibatasi 0.01 lot."""
    risk_amount = equity * (risk_pct / 100)
    raw_lots = risk_amount / (stop_pips * pip_value_per_lot)
    return max(0.01, round(raw_lots, 2))
```

## Drawdown dari kurva ekuitas

```python
import pandas as pd

def max_drawdown(equity_curve: pd.Series) -> tuple[float, float]:
    peak = equity_curve.cummax()
    dd = (equity_curve - peak) / peak
    return dd.min() * 100, dd.idxmin()
```

## Checklist sebelum percaya hasil backtest

- **Model tick**: gunakan "Every tick based on real ticks" untuk strategi intraday.
- **Spread & komisi** dimasukkan, bukan nol.
- **Jumlah trade** minimal beberapa ratus agar statistiknya berarti.
- **Max drawdown** dicek terhadap toleransi Anda, bukan hanya profit factor.
- **Uji out-of-sample**: parameter dipilih di satu periode, divalidasi di periode lain.

Kalau salah satu poin di atas dilewati, angka profit factor sebaiknya dianggap belum valid.
