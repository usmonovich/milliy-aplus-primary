# Exam specification followed by the app

## Document

| | |
|---|---|
| Title | *Boshlang'ich ta'lim o'qituvchilarining bilim daraja va kasbiy mahoratini aniqlash bo'yicha milliy baholash tizimi uchun test varianti tafsiloti* |
| Publisher | Bilim va malakalarni baholash agentligi (UZBMB) |
| Published | 30.10.2026 |
| URL | https://api-portal.gov.uz/uploads/165/2026/10/30/856f9ab0-532c-8750-1bbe-bb0aaf2e2604_media_.pdf |
| Listed on | UZBMB section "Milliy test tizimi spetsifikatsiyasi": https://gov.uz/oz/uzbmb/sections/view/49468 (entry "Boshlang'ich ta'lim") |
| Legal basis | Cabinet of Ministers Resolution No. 411, 29.07.2026 (https://lex.uz/uz/acts/-8362485). The certificate level thresholds come from Annex 1, cl. 5 of this resolution. |
| In code | `src/content/primary/spec.ts` (`PRIMARY_SPEC`, `version: '2026-10-30'`), source id `spec2026` in `src/content/primary/sources.ts` |

The PDF has Uzbek, Karakalpak and Russian versions in one file. The app follows the Uzbek text.

## Structure (as encoded in spec.ts)

- 90 tasks, 180 minutes, 3 sections of 30 tasks each. Section 1 depends on the exam language (uz / ru). Sections 2 and 3 are shared.
- Task types: **Y-1** has one correct answer. **V-Y-1** is a situational (case) question with one answer. **Y-2** is matching: each stem is scored separately and counts as one task. **O-1** is a short open answer.
- Type totals: Y-1 18, V-Y-1 59, Y-2 6, O-1 7. The Y-2 tasks come in two matching blocks of 3: code 1.4.1 (×3), and codes 2.2.8–2.2.10 (group `g-2.2.8`, 1 task each).

| Section | Block | Tasks | Types |
|---|---|---|---|
| 1 Ona tili va o'qish savodxonligi | 1.1 Fonetika, orfoepiya va imlo | 7 | Y-1 5, V-Y-1 2 |
| | 1.2 Grammatika va leksika | 8 | V-Y-1 8 |
| | 1.3 Ona tili metodikasi: keyslar | 8 | V-Y-1 6, O-1 2 |
| | 1.4 O'qish savodxonligi va PIRLS | 7 | Y-2 3, V-Y-1 2, Y-1 1, O-1 1 |
| 2 Matematika va metodika | 2.1 Sonlar, amallar va TIMSS | 11 | Y-1 2, V-Y-1 9 |
| | 2.2 Geometriya va kattaliklar | 10 | Y-1 1, V-Y-1 4, O-1 2, Y-2 3 |
| | 2.3 Mantiqiy masalalar | 9 | Y-1 3, V-Y-1 4, O-1 2 |
| 3 Pedagogik mahorat | 3.1 Kasbiy kompetensiyalar | 5 | Y-1 3, V-Y-1 2 |
| | 3.2 Kichik maktab yoshi psixologiyasi | 5 | V-Y-1 5 |
| | 3.3 Ta'lim texnologiyalari | 5 | V-Y-1 4, Y-1 1 |
| | 3.4 Metodik moslashuvchanlik | 7 | V-Y-1 7 |
| | 3.5 Tarbiya va sinf jamoasi | 4 | V-Y-1 2, Y-1 2 |
| | 3.6 Baholash va diagnostika | 4 | V-Y-1 4 |

Per section: S1 has Y-1 6, V-Y-1 18, O-1 3, Y-2 3. S2 has Y-1 6, V-Y-1 17, O-1 4, Y-2 3. S3 has Y-1 6, V-Y-1 24.

Certificate levels use the official Rasch-scaled score, not a raw percentage. A+ is above 70, A is 65 or more, B+ 60, B 55, C+ 50 and C 46. The app never turns a percentage into a certificate level.

## How it was verified (QA, 03.12.2026)

1. The official PDF was downloaded on 01.12.2026 and again on 03.12.2026. Both copies have MD5 `7832889b10be388876dc2e6f9f4e6a80`, so the document is unchanged.
2. The PDF text was checked against the encoded structure:
   - "90 ta … topshiriq" and "JAMI 90".
   - "180 daqiqa" / "3 soat".
   - Block 1.1 has 7 tasks, block 3.6 has 4.
   - Codes 2.2.8–2.2.10 share one merged count cell "3".
   - The type column counts are Y-1 18, V-Y-1 59 and O-1 7, the same as spec.ts. There are 4 Y-2 rows, the same as spec.ts: 1.4.1, 2.2.8, 2.2.9 and 2.2.10.

   In the PDF the type column is laid out apart from the code rows, so the type of each single code relies on the original transcription. The totals are enforced by `src/core/engine.test.ts`.
3. On 03.12.2026 the UZBMB specification section (`sections/view/49468`) still links the 30.10.2026 PDF for "Boshlang'ich ta'lim". The only newer upload in that section (17.11.2026) is the *Huquqshunoslik* specification.
4. A web search covered gov.uz/uzbmb, api-portal.gov.uz and education news sites. It found no specification for primary teachers newer than 30.10.2026.

## What changed since 30.10.2026

There is **no change to the specification content**: the number of tasks, the sections, the task types, the duration and the levels are the same. spec.ts is unchanged.

Organizational changes reported after publication do not affect the item format:

- **Delivery format.** The specification says the exam is taken on a computer. The November 2026 sitting was announced as a **paper** test (talimxabarlari.uz/82340, infoedu.uz).
- **Exam dates.** The exam was moved from 20 November to **5–6 December 2026** (talimxabarlari.uz/83432, 17.11.2026).
- **Supplement.** The resolution on the certificate pay supplement (No. 3515) is reported to be under amendment (infoedu.uz, 24.11.2026). This is not part of the spec; the related facts live in `cert.ts`.

UZBMB news item gov.uz/oz/uzbmb/news/view/242188 (03.11.2026) restates the structure: 90 tasks in 3 × 30 sections. It does not announce a new document.

## When the official document changes

Update only `src/content/primary/spec.ts`, plus the `spec2026` entry in `sources.ts`. Then run `npx vitest run`: the engine test checks the totals and the variant assembler re-validates every mock variant.
