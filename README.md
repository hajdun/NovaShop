# NovaShop

A NovaShop egy modern webshop demóalkalmazás, amely React + TypeScript + Vite alapon készült. A célja egy eMAG jellegű, letisztult webshop felület bemutatása reszponzív elrendezéssel, routinggal, validált űrlappal és theme switch funkcióval.

## Mit tud az alkalmazás?

- Reszponzív felület mobilra és desktopra optimalizálva
- Tailwind CSS alapú stílusozás
- React Router alapú navigáció és többoldalas élmény
- Újrahasználható komponensek, például `Button`, `ProductCard`, `SectionTitle`
- Kapcsolati űrlap TanStack Form validációval
- Light / dark theme váltó
- Grid és flex layout használata

## Oldalak

1. **Főoldal** – hero blokk, kiemelt előnyök és ajánlott termékek
2. **Termékek** – webshop jellegű terméklista
3. **Kapcsolat** – kapcsolatfelvételi oldal validált űrlappal

## Szükséges beállítások

### 1. Node.js telepítése

Ajánlott Node.js verzió: **18+**

### 2. Függőségek telepítése

```bash
npm install
```

## Futtatható parancsok

- `npm run dev` – fejlesztői mód, helyi szerver indítása
- `npm run build` – production build készítése
- `npm run preview` – a buildelt alkalmazás helyi előnézete
- `npm run lint` – ESLint futtatása a forráskódon

## Használt technológiák

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router DOM
- TanStack Form
- Lucide React ikonok

## Rövid app leírás

A NovaShop egy oktatási célú mintaprojekt, amely megmutatja, hogyan lehet egy modern webshop jellegű frontend alkalmazást felépíteni React ökoszisztémával. Jó kiindulási alap routing, újrahasználható komponensek, űrlapkezelés és alap UI architektúra bemutatására.

# Prompt
Készíts egy React - typescript - vite alkalmazást.

Használj tailwind-et
nézzen ki jól mobilon is, legyen benne grid vagy flex
Legyen benne routing, navigációs menü
legyen benne legalább egy többször használt komponens (gomb, ikon vagy hasonló)
legyen benne form és form validáció tanstasck
Legyen legalább egy alap szintű dokumentáció (minimum README): alkalmazás leírása, szükséges beállítások leírása, milyen paranccsal mit lehet futtatni
rövid leírás, hogy mi az app
futtató scriptek leírása röviden (npm run dev: dev mód)
legyen benne theme switch opció (pl light/dark, business/lakossági vagy bármi egyéb) bemutatás szinten. Legyen egy olyan webshop, mint az emag, de elég 3 oldal