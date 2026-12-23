# iPhone va iPad uchun O‘zbek alifbosi Shortcut | Uzbek alphabet iOS Shortcuts & Scriptable

iOS Shortcuts, Share Sheet va Clipboard yordamida eski va yangi o‘zbek lotin yozuvi o‘rtasida matn almashtirish uchun JavaScript moduli va harf qoidalari JSON. **Uzbek alphabet converter for iPhone/iPad** — Oʻ/Gʻ/Sh/Ch ↔ Ö/Ğ/Ş/Ç.

[JavaScript](uz-alifbo.js) · [Qoidalar JSON](rules.json) · [Source ZIP](https://github.com/ja7eg/uz-alifbo-ios-shortcut/archive/refs/heads/main.zip)

## O‘rnatish: Scriptable + Shortcuts

1. iPhone/iPad’da Scriptable ilovasini App Store’dan o‘rnating.
2. Yangi script yaratib, `uz-alifbo.js` mazmunini joylang va `UzAlifbo` deb nomlang.
3. Shortcuts ilovasida Share Sheet orqali Text qabul qiladigan shortcut yarating.
4. Scriptable → Run Script → UzAlifbo, parameter: Shortcut Input.
5. Show Result orqali natijani ko‘ring. Skript clipboard’ga ham natijani yozadi; bo‘sh inputda clipboard matnidan foydalanadi.

## Ilovasiz Shortcuts varianti

`rules.json` qoidalarini Replace Text (Regex) amallariga qo‘lda ko‘chirish mumkin. `[apostrophe]` belgisi haqiqiy apostrof variantlari bilan almashtiriladi, `Sh / SH` va `Ch / CH` esa kontekstga qarab qo‘lda ajratiladi. Bu tayyor .shortcut import fayli emas.

## Misol / Example

`Oʻzbekiston SHAHAR Chiroyli` → `Özbekiston ŞAHAR Çiroyli`

## FAQ

**iPhone’da yangi o‘zbek alifbosiga o‘girish uchun Shortcut bormi?** Bu repo Scriptable JavaScript moduli va qo‘lda Shortcut tuzish yo‘riqnomasini beradi.

**Avtomatik yo‘nalish qanday ishlaydi?** Ö/Ğ/Ş/Ç harflaridan biri uchrasa yangi→eski, aks holda eski→yangi. Aralash matn uchun yo‘nalishni aniqlab, natijani tekshiring. Eski→yangi matn funksiyasi URL/emailni himoyalaydi, teskari yo‘nalishda to‘liq himoya yo‘q.

**Sinov:** JavaScript sintaksisi va 3 sof matn namunasi Node.js’da tekshirildi. iOS Shortcuts yoki Scriptable’da haqiqiy qurilmada ishlashi tekshirilmagan.

O‘RQ–1184 uchun [Lex.uz rasmiy hujjati](https://lex.uz/uz/docs/8548754), kuchga kirish sanasi [2027-yil 22-aprel](https://my.gov.uz/uz/news/772fd9f1-3bfc-4be3-9b1b-049445379b87).

[Office to‘plami](https://github.com/ja7eg/uz-alifbo-office) · [Web konverter](https://ja7eg.github.io/uz-alifbo-web/) · [Chrome kengaytmasi](https://github.com/ja7eg/uz-alifbo-chrome)
