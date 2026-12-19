---
title: 'EA Pertama: Order Management yang Aman di MQL5'
description: 'Pola dasar membuka posisi di MetaTrader 5 dengan pengecekan margin, stop level, dan retcode — bukan sekadar OrderSend.'
pubDate: 2026-12-10
category: 'mt5-mql5'
tags: ['mql5', 'expert advisor', 'ctrade']
draft: false
---

Banyak EA pemula gagal bukan karena logikanya salah, tapi karena tidak memeriksa hasil eksekusi order. Di MQL5, `CTrade` mengembalikan `retcode` yang wajib diperiksa.

## Struktur minimal

```mql5
#include <Trade\Trade.mqh>

CTrade trade;
input double InpLots      = 0.10;
input int    InpStopPips  = 200;   // 20.0 poin pada 5-digit
input int    InpTakePips  = 400;
input ulong  InpMagic     = 20261210;

//--- konversi pip ke harga
double PipsToPrice(const string symbol, int pips)
{
   double point = SymbolInfoDouble(symbol, SYMBOL_POINT);
   int    digits = (int)SymbolInfoInteger(symbol, SYMBOL_DIGITS);
   double pip = (digits == 3 || digits == 5) ? point * 10 : point;
   return pips * pip;
}

bool OpenLong(const string symbol)
{
   MqlTick tick;
   if(!SymbolInfoTick(symbol, tick))
      return false;

   double sl = tick.ask - PipsToPrice(symbol, InpStopPips);
   double tp = tick.ask + PipsToPrice(symbol, InpTakePips);

   trade.SetExpertMagicNumber(InpMagic);
   trade.SetDeviationInPoints(20);

   if(!trade.Buy(InpLots, symbol, 0.0, sl, tp, "entry-long"))
   {
      PrintFormat("Order gagal: retcode=%d (%s)",
                  trade.ResultRetcode(),
                  trade.ResultRetcodeDescription());
      return false;
   }

   return true;
}
```

## Yang sering terlewat

- **Stop level broker**: jarak SL/TP minimum bisa berbeda per simbol. Baca `SYMBOL_TRADE_STOPS_LEVEL` dan sesuaikan sebelum mengirim order.
- **Normalisasi harga**: `NormalizeDouble(price, digits)` mencegah `retcode 10015` (invalid price).
- **Freeze level** saat pasar cepat: hindari modifikasi posisi terlalu dekat dengan harga.
- **Margin check**: panggil `OrderCalcMargin()` sebelum entry agar tidak kena `10019` (no money).

```mql5
double margin = 0.0;
if(!OrderCalcMargin(ORDER_TYPE_BUY, _Symbol, InpLots, tick.ask, margin))
   return false;

if(margin > AccountInfoDouble(ACCOUNT_MARGIN_FREE) * 0.5)
{
   Print("Margin terlalu tipis, entry dibatalkan.");
   return false;
}
```

Aturan praktisnya: setiap pemanggilan trade harus punya jalur kegagalan yang jelas dan tercatat di log.
