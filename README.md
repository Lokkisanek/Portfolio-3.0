# Portfolio 3.0

Personal portfolio of [Matyas Odehnal](https://odehnal.matyas.online).

Based on [Tajmirul/portfolio-2.0](https://github.com/Tajmirul/portfolio-2.0) — design & animations by [Tajmirul Islam](https://www.tajmirul.site/).

## SEO (už v projektu)

| Soubor | Účel |
|--------|------|
| `lib/seo.ts` | title, description, keywords, Open Graph, Twitter, JSON-LD |
| `app/robots.ts` → `/robots.txt` | povolí crawlery + odkaz na sitemap |
| `app/sitemap.ts` → `/sitemap.xml` | homepage + všechny projekty |
| `components/JsonLd.tsx` | Person / WebSite / ProfilePage / ItemList projektů |
| `public/googleb73ec97d9cf6ea95.html` | ověření Google Search Console |

Canonical URL je `https://odehnal.matyas.online` (`GENERAL_INFO.siteUrl` v `lib/data.ts`).

## Publish na CasaOS (nginx) — online

### 1) Build na PC

```powershell
cd C:\Users\Matyas\Desktop\Websites.nosync\Portfolio-3.0
npm.cmd install
npm.cmd run build
```

Vznikne složka **`out/`** (statické HTML/CSS/JS).

### 2) Nahraj na server

Zkopíruj **celý obsah** `out/` do volume nginxu, např.:

```
/DATA/AppData/portfolio/
```

(mapa v CasaOS: host `/DATA/AppData/portfolio` → container `/usr/share/nginx/html`)

### 3) Doména + HTTPS

1. DNS **A záznam** `odehnal.matyas.online` → IP CasaOS serveru  
2. Reverse proxy (Nginx Proxy Manager / Caddy / Cloudflare) na kontejner port `8086` (nebo tvůj port)  
3. Zapni **HTTPS** (Let's Encrypt)

Bez veřejné HTTPS domény Google web skoro neindexuje.

### 4) Ověř, že SEO soubory běží

Po deployi otevři:

- https://odehnal.matyas.online/
- https://odehnal.matyas.online/robots.txt
- https://odehnal.matyas.online/sitemap.xml
- https://odehnal.matyas.online/googleb73ec97d9cf6ea95.html

## Indexace ve vyhledávačích

### Google Search Console

1. Jdi na [search.google.com/search-console](https://search.google.com/search-console)  
2. Přidej vlastnost **URL prefix**: `https://odehnal.matyas.online`  
3. Ověř HTML souborem (už je v `public/` → po buildu v `out/`)  
4. **Sitemaps** → odešli: `https://odehnal.matyas.online/sitemap.xml`  
5. **URL Inspection** → zkontroluj homepage → **Request indexing**

### Bing (volitelné)

[Bing Webmaster Tools](https://www.bing.com/webmasters) → import z Google nebo stejná sitemap.

### Co ještě pomůže

- Odkazy z GitHub / LinkedIn / Instagram bio na `odehnal.matyas.online`  
- Po každé větší změně znovu `npm.cmd run build` + nahraj `out/`  
- Indexace trvá dny až týdny — není to okamžité  

## Lokální vývoj

```powershell
npm.cmd install
npm.cmd run dev
```

Otevři [http://localhost:3000](http://localhost:3000).

Pokud PowerShell blokuje `npm`, použij `npm.cmd` nebo:

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```
