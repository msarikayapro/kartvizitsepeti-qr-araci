# Kartvizit Sepeti QR Kod Aracı

Tarayıcıda çalışan, sunucuya hiçbir veri göndermeyen basit bir QR kod oluşturucu. [Kartvizit Sepeti](https://www.kartvizitsepeti.com.tr/qr-kod-olusturucu) için geliştirildi, MIT lisansıyla herkes kullanabilir.

## Özellikler

- **7 tür:** web sitesi, WhatsApp (hazır mesajlı), telefon, e-posta, Wi-Fi, kartvizit (vCard, rehbere kaydet) ve düz metin
- Türkçe karakter desteği (UTF-8)
- Türkiye telefon numaraları otomatik `+90` biçimine çevrilir (`0555…`, `555…`, `+90…`)
- Renk seçimi, açık renklerde okunabilirlik uyarısı (kontrast kontrolü)
- Beyaz ya da şeffaf zemin
- Hata dayanımı: L / M / Q / H
- **PNG** (1200 px) ve **SVG** (vektör, baskı için) indirme
- Son girilen bilgiler tarayıcıda (`localStorage`) saklanır; Wi-Fi şifresi saklanmaz
- Bağımlılık yok, tek dosya (~35 KB)

## Kullanım

```html
<p class="stil-ks-qr-yer"></p>
<script>
  window.KQR_AYAR = { whatsapp: '905xxxxxxxxx', firma: 'Firmanız' }; // isteğe bağlı
</script>
<script src="https://cdn.jsdelivr.net/gh/msarikayapro/kartvizitsepeti-qr-araci@1.0.0/dist/kqr.min.js"></script>
```

Araç, `.stil-ks-qr-yer` ya da `[data-qr-araci]` öğesinin yerine yerleşir. Farklı bir seçici için `KQR_AYAR.secici` kullanın.

| Ayar | Açıklama |
|---|---|
| `whatsapp` | "Bu QR kodu kartvizitime ekleyin" düğmesinin gideceği WhatsApp numarası |
| `firma` | Alt bilgide görünen firma adı |
| `secici` | Aracın yerleşeceği öğenin CSS seçicisi |

## Geliştirme

`src/` altındaki dosyalar düzenlenir, `node build.js` ile `dist/kqr.min.js` üretilir (terser ve csso gerekir).

## Lisans

MIT. İçerdiği [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) kütüphanesi (c) Kazuhiko Arase, MIT lisanslıdır. "QR Code", DENSO WAVE INCORPORATED'in tescilli markasıdır.
