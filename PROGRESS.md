# Gooma — ish jarayoni

Oxirgi yangilanish: **2026-12-06**  
Loyiha: **Gooma portfolio, Round 2**  
Ish papkasi: `/home/asadbek/developer/gooma`

## Umumiy holat

- **Part A, B, C, D** va **E0–E7** bajarildi.
- Round 2 asosiy sahifasi tugallandi: loader, hero, manifesto, tamoyillar, mahsulotlar, yoʻl, aloqa va footer.
- `lint`, `typecheck`, `build` muvaffaqiyatli oʻtadi.
- Brauzer tekshiruvlari 360 / 768 / 1280 / 1920 px, `uz` / `en`, normal va reduced-motion rejimlarida bajarildi.
- Qolgan ishlar: real kontaktlar, Telegram env, product URL’lar va launch checklist.

## Bajarilgan ishlar

### Part A–D — poydevor va kontent

- `src/proxy.ts`: `/` → `/uz` redirect.
- CSP dev muhitida `'unsafe-eval'` bilan; prod uchun qattiqroq.
- Custom cursor olib tashlandi.
- Logo, loop belgisi, icon va OG rasmlari yangilandi.
- Bricolage Grotesque + Geist + Geist Mono fontlari ulandi.
- `team`, `projects` sahifalari va eski sectionlar olib tashlandi.
- Kontakt oqimi `orders` → `contact` ga oʻtkazildi:
  - `src/lib/contact/schema.ts`
  - `src/server/contact/sendContact.ts`
  - `src/server/contact/rateLimit.ts`
  - `src/app/api/contact/route.ts`
- Kontakt sxemasi: `name`, `contact`, `message`, `website` honeypot, `startedAt`.
- Telegram HTML escaping, generic xatolar, PII log qilinmaydi.
- `contacts.ts` hozircha barcha maydonlari `null`; boʻsh qatorlar koʻrsatilmaydi.

### E0 — Intro loader

- Ikki qora panel, orange ∞ chizilishi, `000 → 100` counter, fill va split.
- Umumiy animatsiya 1.8 s; backup unlock 1.9 s.
- `sessionStorage["gooma-intro"]` va `intro-seen` class.
- Reduced-motion’da loader koʻrsatilmaydi.
- `gooma:intro-complete` event yuboriladi.
- Storage xatosi va repeat session holatlari tuzatildi.

### E1 — Hero

- Oq hero, 76 px header ostida sticky sahna.
- Section balandligi `calc(160svh - 76px)`.
- H1 maskadan 80 ms stagger bilan chiqadi; oxirgi soʻz orange, nuqta oʻrnida ∞.
- Scroll’da sarlavha kichrayadi, siljiydi va soʻnadi.
- Pastki mono qator: `PASTGA ↓`, `TOSHKENT · UZ`, jonli Toshkent vaqti.
- `LocalTime` `useSyncExternalStore` + `Asia/Tashkent` asosida.
- `useIntroReady` repeat session’da hero’ni darhol koʻrsatadi.
- Reduced-motion’da scroll transform yoʻq, hero 1 ekran.

### E2 — Biz kimmiz

- `src/components/sections/About.tsx`: qora `#0B0C0E`, sticky manifesto.
- `.about-track` `170svh`; sticky sahna `top: 76px`, `calc(100svh - 76px)`.
- Scroll bilan soʻzlar `0.2 → 1` opacity.
- `about.emphasis` orqali uchta orange soʻz: `Oʻzbekistonda`, `Oʻzimizning`, `C`.
- Oxirida `AboutVideo`; fonda faint `LoopMark`.
- 1280 px: track 1530 px, sticky 824 px, 43 soʻz, 3 accent; overflow yoʻq.

### E3 — Tamoyillar

- `src/components/sections/Principles.tsx`: uchta sticky stacking panel.
- Panellar: oq `#FFFFFF`, `#F5F5F6`, orange; qora matn.
- Katta outline mono raqam `.outline-number`.
- Intro faqat birinchi panelda.
- Reduced-motion’da panel balandligi sticky boʻlmagan holatga tushadi.
- 1280 / 360 px: panel 824 px, toʻgʻri ranglar, overflow yoʻq.

### E4 — Mahsulotlar

- `src/components/sections/Products.tsx`: toʻliq kenglikdagi 4 qator.
- Desktop hover: nom 24 px siljiydi, tavsif va CTA ochiladi, boshqa qatorlar `opacity-40`.
- Hover qator `bg-fg/text-bg`; “Ishlab chiqilmoqda” `.text-outline-accent`.
- Mobile accordion: bitta ochiq panel, `aria-expanded/controls`.
- Mobile panel 313 px; overflow yoʻq.
- Keyboard focus holati hover bilan bir xil rangga oʻtadi: `focus-visible:bg-fg`, matn/desc/CTA koʻrinadi; `group-focus-visible` bilan tavsif ochiladi.
- Hover real Chrome’da `(hover: hover)` yoqilgan holda tekshirildi:
  - qator foni `#0B0C0E`, matn oq
  - nom `24px` siljiydi
  - tavsif va CTA ochiladi
  - boshqa qatorlar `opacity: 0.4`

### E5 — Yoʻl

- `src/components/sections/Roadmap.tsx`: katta `LOOP_PATH` fon SVG.
- Scroll bilan path `strokeDashoffset` orqali toʻladi; orange nuqta `getPointAtLength` bilan harakatlanadi.
- Mobile’da SVG `rotate: 90deg`; tekshirildi.
- Reduced-motion’da path statik toʻliq, nuqta yashirin.
- 1280 / 360 px: overflow yoʻq; dot koordinatalari va dash offset scroll bilan oʻzgaradi.

### E6 — Aloqa

- `src/components/sections/Contact.tsx`: toʻliq orange xona, qora matn.
- `Salom deylik.` sarlavhasi, chapda kontakt qatorlari, oʻngda forma.
- `src/components/sections/ContactForm.tsx`: gap shaklidagi forma.
  - `Mening ismim [____].`
  - `Men bilan [____] orqali bogʻlaning.`
  - `Aytmoqchi boʻlganim: [____].`
- `contact.form.sentence` `uz` / `en` content’ga qoʻshildi.
- Inline inputlar, textarea, `aria-invalid`, `aria-describedby`, `role="alert"`, shake.
- Honeypot, 2 sekundlik time trap, rate-limit xabari.
- Success: katta ∞, `Rahmat. Javob beramiz.`, qayta yozish tugmasi.
- Tekshirildi: boʻsh forma → 3 xato + shake; birinchi xato maydoniga focus; mock 200 → success va success sarlavhasiga focus; 360 / 768 / 1280 px’da maydonlar overflow qilmaydi.
- Formda `aria-busy`, `role="alert"` va `aria-live` holatlari bor.

### E7 — Footer

- `src/components/layout/Footer.tsx`: qora `#0B0C0E` footer.
- Toʻliq kenglikdagi logo; outline versiya scroll bilan chapdan oʻngga toʻladi.
- `Logo` komponentiga `variant="outline"` qoʻshildi.
- Nav, social, yil, `Toshkentda qurilgan.`
- `Yuqoriga ↑` Loop Link `#top`ga qaytaradi.
- Reduced-motion’da faqat solid logo.
- 1280 px: logo 1164×281; 360 px: 320×77.
- Desktop’da scroll oxirida fill ~100%; mobile’da 100%.

## Tekshiruvlar

### Build va sifat

```bash
npm run lint
npm run typecheck
npm run build
```

Natija: barchasi muvaffaqiyatli.

### Route’lar

- `/` → `307` → `/uz`
- `/uz`, `/en` → `200`
- `/uz/products/ico-it-academy`, `gooma-it-team`, `gooma-code` → `200`
- `/uz/dashboard`, `/uz/kit` → `200`
- `/uz/team`, `/uz/projects/foo` → branded `404` (header/footer bilan)
- `/api/contact` → mavjud
- `/robots.txt`, `/sitemap.xml` → `200`

### Responsive

- 360 / 768 / 1280 / 1920 px, `uz` / `en`:
  - gorizontal scroll yoʻq
  - bitta `h1`
  - barcha asosiy sectionlar mavjud
  - contact maydonlari viewport ichida
  - footer logo kengligi viewportga mos
- E6 forma: 360 px’da 320 px, 768 px’da 693 px, 1280 px’da 569 px; overflow yoʻq.

### Motion / reduced motion

- Loader birinchi tashrifda ishlaydi; repeat session’da oʻtkazib yuboriladi.
- E4 desktop qatorlari keyboard focus bilan hover holatiga oʻtadi.
- Hero scroll transform, E2 word opacity, E3 sticky stack, E5 path/dot scroll bilan ishlaydi.
- Reduced-motion:
  - loader yoʻq
  - hero transform yoʻq
  - footer bitta solid logo, clip yoʻq
  - roadmap nuqtasi yoʻq
  - sticky/scroll effektlar soddalashtirilgan
- Contact forma focus boshqaruvi:
  - validation xatosida birinchi notoʻgʻri maydon
  - success’da `Rahmat. Javob beramiz.` sarlavhasi
  - reset’da ism maydoni

### Contact API

- Origin yoʻq → `403`
- `text/plain` → `415`
- Juda tez yuborilgan forma → `400`
- Honeypot toʻldirilgan → `200`
- Toʻgʻri forma → lokal muhitda `500`, sabab: Telegram env yoʻq.

## Muhim qarorlar

- Dizayn tokenlari: `#0B0C0E`, `#FF4A1C`, `#FFFFFF`.
- Asosiy easing: `cubic-bezier(0.65, 0, 0.35, 1)`.
- Navigatsiya: `Biz` · `Mahsulotlar` · `Yoʻl` · `Aloqa` + theme toggle, language switch, `Kirish`.
- Sahifa tartibi:
  1. Loader
  2. Hero
  3. Biz kimmiz
  4. Tamoyillar
  5. Mahsulotlar
  6. Yoʻl
  7. Aloqa
  8. Footer
- Hero matni:
  - `Oʻz texnologiyamizni quramiz.`
  - `Gooma — oʻz mahsulotlari va texnologiyalarini quradigan IT kompaniya.`
  - CTA: `Biz bilan tanishing`
- Mahsulotlar:
  - ICO IT Academy — Faol
  - Gooma IT Team — Faol
  - Gooma Code — Ishlab chiqilmoqda
  - Yechimlar platformasi — Ishlab chiqilmoqda
- Tamoyillar:
  - Chuqur tushunish
  - Oʻz mahsulotimiz
  - Oʻrganamiz va oʻrgatamiz

## Ochiq masalalar

- Telegram bot tokeni/chat ID lokal muhitda yoʻq; valid contact soʻrovi `500` qaytaradi. Bu kutilgan holat.
- `src/content/contacts.ts` hali toʻliq emas; real telefon, Telegram, Instagram, email va manzil kiritilishi kerak.
- `src/content/products.ts` ichida product URL’lar uchun `TODO(gooma)` bor.
- `README.md` yangilandi, lekin launch checklist real biznes ma’lumotlari bilan yakunlanishi kerak.

## Keyingi ishlar — batafsil

Round 2 texnik qismi tugallangan. Quyidagilar tashqi ma’lumot, credential yoki real qurilma talab qiladi.

### 1. Real kontentni kiritish

- `src/content/contacts.ts`:
  - telefon (`tel:` havolasi uchun xalqaro format)
  - Telegram URL
  - Instagram URL
  - email (`mailto:`)
  - manzil (`uz` / `en`)
  - Tekshirish: header/footer/contact’da boʻsh qatorlar chiqmasligi, havolalar toʻgʻri ochilishi.
- `src/content/products.ts`:
  - har bir mahsulot uchun `siteUrl` yoki `null`
  - yakuniy mahsulot nomlarini tasdiqlash
  - Tekshirish: product kartochkalari va `/{locale}/products/{slug}` sahifalari.
- `src/content/uz.ts` / `en.ts`:
  - footer tagline, contact intro va boshqa joylashuv matnlarini biznes bilan tasdiqlash.

### 2. Telegram va production env

- @BotFather orqali bot yaratish.
- `TELEGRAM_BOT_TOKEN` va `TELEGRAM_CHAT_ID`ni `.env.local`ga qoʻyish.
- `NEXT_PUBLIC_SITE_URL`ni real domenga qoʻyish.
- Tekshirish:
  - valid forma → `200`
  - Telegram’ga HTML xabar kelishi
  - rate limit → `429`
  - notoʻgʻri origin → `403`
  - notoʻgʻri content type → `415`
  - juda tez submit → `400`
  - honeypot → `200`, xabar yuborilmasligi

### 3. Real qurilma va accessibility QA

- Desktop E4 hover CSS/real Chrome’da tekshirildi; real qurilmada yakuniy vizual tasdiq qoladi.
- Keyboard:
  - skip link
  - header nav
  - E4 desktop qatorlari (`focus-visible` hover bilan bir xil)
  - E6 maydonlari va xato/success focus’i
  - E7 `Yuqoriga ↑`
- Mobile:
  - E4 accordion bitta ochiq panel
  - E5 path 90° aylanishi
  - E6 sentence formasi va keyboard ochilganda layout
- Screen reader: loader, hero, E2 manifesto, E3 panellar, forma xatolari va success.
- Rang kontrasti: orange ustida qora matn, dark footer, outline logo.

### 4. Production tekshiruvi

- `npm run lint && npm run typecheck && npm run build`.
- `npm audit`.
- Deploy va keyin:
  - `/`, `/uz`, `/en` redirect/status
  - `/robots.txt`, `/sitemap.xml`
  - OG image va favicon
  - security header’lar
  - 404 va product route’lar
- Lighthouse: Performance, Accessibility, Best Practices, SEO.
- Real kontakt formani production’da yuborish.

### 5. Biznes qarorlari

- Dashboard autentifikatsiyasi va real kontent kerakmi?
- `/{locale}/kit` qoladimi yoki olib tashlanadimi?
- Analytics/consent kerakmi?
- Upstash Redis qoʻshilsinmi?
- CAPTCHA faqat spam paydo boʻlsa.

## Asosiy fayllar

- `src/app/[locale]/page.tsx` — section tartibi.
- `src/app/[locale]/layout.tsx` — loader, header, footer, fontlar.
- `src/app/globals.css` — tokenlar, hero/about track, outline va reduced-motion qoidalari.
- `src/components/ui/IntroLoader.tsx` — E0 loader.
- `src/lib/useIntroReady.ts` — hero tayyorligi.
- `src/components/ui/LocalTime.tsx` — Toshkent vaqti.
- `src/components/sections/Hero.tsx` — E1 hero.
- `src/components/sections/About.tsx`, `AboutVideo.tsx` — E2.
- `src/components/sections/Principles.tsx` — E3.
- `src/components/sections/Products.tsx` — E4.
- `src/components/sections/Roadmap.tsx` — E5.
- `src/components/sections/Contact.tsx`, `ContactForm.tsx` — E6.
- `src/components/layout/Header.tsx`, `Footer.tsx` — header va E7.
- `src/components/ui/Logo.tsx` — solid/outline logo.
- `src/components/ui/LoopMark.tsx`, `LoopButton.tsx`, `LoopLink.tsx` — loop primitivlari.
- `src/content/types.ts`, `uz.ts`, `en.ts`, `products.ts`, `contacts.ts` — kontent.
- `src/lib/contact/schema.ts`, `src/server/contact/*`, `src/app/api/contact/route.ts` — xavfsiz contact oqimi.
- `public/boot.js` — theme va intro gate.

## Dizayn tuzatishlari (2026-12-06)

- **Radius shkalasi**: `globals.css` `@theme` ichiga `--radius-xs…3xl` (6–40px) va `--shadow-soft/lift` qoʻshildi. Tugmalar/chip/toggle — `rounded-full`; inputlar — 14px; textarea — 20px; kontakt forma paneli — 28px; Card va mahsulot qatorlari — 24/20px; E3 panellar va footer tepasi — 28/40px yumaloq.
- **Tugmalar**: umumiy `.pill` klassi (min 44px balandlik, loop easing, `active:scale`, `focus-visible`, disabled holat). LoopButton mobilda 48px, desktopda 56px, hover’da yumshoq soya; OrbitIconButton’da focus/active/disabled holatlari; header “Kirish”, mobil menyu CTA, mahsulot “koʻrish” CTA va footer “Yuqoriga ↑” pill shakliga keltirildi, strelka `nudge` animatsiyasi.
- **Shriftlar**: Bricolage/Geist/Geist Mono variable font sifatida (barcha weight’lar, faux-bold yoʻq), `latin-ext` subset qoʻshildi, `fallback` steklari va `@theme` font mapping’lariga zaxira shriftlar berildi, `<body>`ga `font-sans`.
- **Mobil**: `--header-h` (64px mobil / 76px desktop) — header, hero, about va E3 sticky offsetlari shunga bogʻlandi; `scroll-padding-top`; `overflow-x: clip`; body 17px (mobil) / 18px; fluid `display`/`body-text` oʻlchamlari; mobil menyu — chiziqli roʻyxat, 56px+ qatorlar, safe-area; mahsulot akkordeoni yumaloq va 64px tap balandligi; kontakt forma inputlari kengligi mobilda moslashtirildi.
- **Footer**: yumaloq tepa (contact ustiga chiqadi), tagline display shriftda, nav/ijtimoiy tarmoqlar 2 ustun (mobil) / 12-grid (desktop), havolalar 44px tap, hover/focus chiziq animatsiyasi, pastki qator tekislandi.
- Tekshiruv: `npm run lint`, `npm run typecheck`, `npm run build` — oʻtdi. Real qurilmada vizual QA hali qoladi.

## Dizayn tuzatishlari 2 (2026-12-06)

- **Header**: desktopda nav `1fr / auto / 1fr` grid bilan aniq markazda (xl+), barcha boshqaruvlar 40px balandlikda. Mavzu va til — bir xil uslubdagi ikkita segmentli pill (`ThemeToggle` — sirpanuvchi quyosh/oy switch, `role="switch"`; `LocaleSwitch` — UZ/EN havolalari, faol til toʻq “thumb” bilan). Katta konturli doiralar olib tashlandi; burger — yumshoq 44px tugma, chiziqlari X ga aylanadi.
- **Mobil menyu**: kirish animatsiyasi (`menu-in`, bandlar ketma-ket chiqadi), 64px qatorlar, pastda 48px (`size="lg"`) mavzu/til pill’lari va toʻliq kenglikdagi “Kirish” tugmasi, safe-area hisobga olingan.
- **Hero**: `LivingLoop` (∞ yoy) va keraksiz import oʻchirildi. Sarlavha + intro + CTA endi bitta chap oʻqda, vertikal markazda; intro/CTA sarlavha ostida (desktopda CTA | intro bir qatorda), scroll paytida yumshoq soʻnadi. Sarlavha oʻlchami mobilda eng uzun soʻz (“texnologiyamizni”) 360px ga sigʻadigan qilib, desktopda 132px gacha va `svh` bilan cheklangan. Pastki mono qator (PASTGA / TOSHKENT · UZ / vaqt) bitta qatorda, `shrink-0` — hech narsa ustiga chiqmaydi.
- **Biz kimmiz**: “01 — Biz kimmiz” yorligʻi sticky panel ichiga koʻchirildi (oʻqish davomida koʻrinib turadi), manifest matni mobilda 22–25px / 1.16 leading, abzaslar orasi `em` asosida, balandlik `svh` bilan cheklangan (kichik ekranda toshib ketmaydi). Video bloki 20/28/36px yumaloq, mobilda 4:3 (`object-cover`), ovoz tugmasi joylashuvi tuzatildi.
- **Aloqa**: mobilda forma maydonlari ustma-ust, toʻliq kenglikda (52px, chapga tekislangan, 16px+ shrift — iOS zoom yoʻq), “Yuborish” toʻliq kenglikda 56px (`LoopButton`ga `wrapperClassName` qoʻshildi). Desktopda sarlavha kattaroq, chap ustun sticky, forma paneli 32px radius va kengroq padding; kontakt qatorlari 56px, uzun havolalar `https://`siz koʻrsatiladi va sigʻmasa oʻraladi; muvaffaqiyat holati ham panel koʻrinishida.
- Tekshiruv: `npm run lint`, `npm run typecheck` — oʻtdi. Headless Chrome’da 360/390/1024/1440px skrinshotlar koʻrildi; real qurilma, dark tema va EN versiyasi vizual tekshirilmagan.
