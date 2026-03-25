# autocapcut-landing

Next.js 15 static export — Landing page cho aicoachtools.com (VI + EN).

## Deploy
```bash
npm install
npm run build        # tạo thư mục out/
npx wrangler pages deploy out
```

## Cấu trúc
- `app/page.tsx` — redirect sang /vi
- `app/[lang]/page.tsx` — main page (VI/EN)
- `app/_components/LandingPage.tsx` — toàn bộ UI + logic
- `lib/translations.ts` — nội dung VI/EN

## Sections
Nav → Hero → ToolsHub → Features (AutoCapCut) → HowItWorks → Pricing → FAQ → Footer

## ToolsHub (các tool hiện có)
- AutoCapCut — download .exe từ GitHub releases
- AutoMeta — link tới autometa.aicoachtools.com
- AutoSRT — link tới autosrt.aicoachtools.com
- AutoAffiliate — coming soon

## URLs quan trọng
- Download: `https://github.com/sum812/autocapcut/releases/latest/download/AutoCapcut-setup.exe`
- API: `https://api.aicoachtools.com/api/v1`
- Domain: aicoachtools.com (Cloudflare Pages — autocapcut-landing project)
