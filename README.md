# 🚕 TaxiBlizu — v0.1

TaxiBlizu je aplikacija (splet + mobilni telefon) za hitro iskanje in naročanje taksija v bližini. Uporabnik vidi taksije, razvrščene po oddaljenosti, naroči prevoz z oceno cene, si shrani priljubljene naslove in pregleduje zgodovino voženj.

> Predmeta: Spletne aplikacije (frontend) in Računalniški produkti in storitve · Razred: 4.TRB · Delo v paru
> Avtorja: Tilen Jaklin, _[ime sošolca]_

## Funkcionalnosti (v0.1)

| # | Funkcionalnost | Stanje |
|---|---|---|
| 1 | **Seznam taksijev v bližini** — razvrščeni po oddaljenosti, filter »Samo prosti«, zaslon s podrobnostmi | ✅ deluje |
| 2 | **Naročilo prevoza** — obrazec (prevzem, cilj, razdalja, opomba) s preverjanjem vnosa, izbira taksija, sprotna ocena cene | ✅ deluje |
| 3 | **Zgodovina voženj** — seznam, podrobnosti, status (naročeno / zaključeno / preklicano), brisanje | ✅ deluje |
| 4 | **Priljubljeni naslovi** — dodajanje z validacijo, brisanje, hitri izbor v obrazcu, »Naroči taksi sem« | ✅ deluje |

Ostale zahteve:
- **Navigacija**: 4 zavihki + zasloni s podrobnostmi (`/taksi/[id]`, `/voznja/[id]`) z gumbom nazaj.
- **Lokalno shranjevanje**: vožnje in priljubljeni naslovi se shranijo v AsyncStorage in ostanejo po ponovnem zagonu.
- **Testni podatki**: taksiji so v ločeni datoteki `src/data/taxis.ts`.
- **Povratne informacije**: obvestilo (toast) ob uspehu in napaki, sporočila pod napačnimi polji, prazni seznami imajo svoj prikaz.
- **Enoten videz**: barve, pisave, razmiki in radiji so samo v `src/constants/theme.ts`.
- **Dostopnost**: tapljivi elementi ≥ 48 px, pisava ≥ 14 px, temno besedilo na rumeni podlagi (kontrast > 10:1).
- **Različne velikosti zaslona**: vsebina se drsi, ima največjo širino 640 px (tablice) in se prelomi na ozkih telefonih.

## Zaslonski posnetki

| Taksiji v bližini | Podrobnosti taksija | Napake v obrazcu | Izpolnjen obrazec |
|---|---|---|---|
| ![](docs/screenshots/1-taksiji.png) | ![](docs/screenshots/2-podrobnosti-taksija.png) | ![](docs/screenshots/3-naroci-napake.png) | ![](docs/screenshots/4-naroci-izpolnjeno.png) |

| Podrobnosti vožnje | Zgodovina | Priljubljeni | Prazna zgodovina |
|---|---|---|---|
| ![](docs/screenshots/5-podrobnosti-voznje.png) | ![](docs/screenshots/6-zgodovina.png) | ![](docs/screenshots/7-priljubljeni.png) | ![](docs/screenshots/8-prazna-zgodovina.png) |

## Navodila za zagon

### V brskalniku (spletna aplikacija)

Potrebuješ Node.js (LTS).

```bash
npm install          # namesti knjižnice
npm run web          # = npx expo start --web, odpre aplikacijo v brskalniku
```

Statična spletna verzija za objavo (mapa `dist/`):

```bash
npx expo export --platform web
```

### Na telefonu

Potrebuješ še aplikacijo **Expo Go** na telefonu.

```bash
npm install          # namesti knjižnice
npx expo start       # zažene razvojni strežnik
```

Nato QR kodo skeniraj z Expo Go (Android) ali s kamero (iOS). Za spletni predogled pritisni `w`.

Če telefon in računalnik nista v istem omrežju (npr. šolski Wi-Fi), zaženi prek tunela:

```bash
npm run tunnel       # = npx expo start --tunnel
```

Preverjanje kode:

```bash
npx tsc --noEmit     # preverjanje tipov
npx expo lint        # lint
```

## Struktura projekta

```
src/
├── app/                    # zasloni (Expo Router — vsaka datoteka je zaslon)
│   ├── _layout.tsx         # glavni Stack + ponudniki stanja
│   ├── (tabs)/             # zavihki: index (v bližini), naroci, zgodovina, priljubljeni
│   ├── taksi/[id].tsx      # podrobnosti taksija
│   └── voznja/[id].tsx     # podrobnosti vožnje
├── components/             # ponovno uporabljive komponente (Button, TextField, Card …)
├── constants/theme.ts      # barve, pisave, razmiki — enoten videz
├── context/                # skupno stanje (AppDataContext) in obvestila (ToastContext)
├── data/taxis.ts           # testni podatki
├── storage/storage.ts      # branje/pisanje AsyncStorage
├── types/                  # TypeScript tipi
└── utils/                  # validacija, oblikovanje, pomožne funkcije
docs/                       # naloge, dnevnik, testiranje, posnetki
```

Nova funkcionalnost = nov zaslon v `src/app/`, po potrebi nov tip v `types/` in nova akcija v `AppDataContext`.

## Znane pomanjkljivosti

- Taksiji so testni podatki — ni pravega strežnika in ni položaja v živo.
- Razdaljo vožnje vnese uporabnik sam (ni zemljevida/GPS), zato je cena le ocena.
- Naročilo ni poslano vozniku; status vožnje uporabnik spremeni ročno.
- Ni prijave uporabnika; podatki so shranjeni samo na eni napravi.
- Aplikacija je samo v slovenščini in samo v svetlem načinu.

## Načrt za v0.2

1. Zemljevid in trenutna lokacija (`expo-location`, `react-native-maps`) — samodejni izračun razdalje in cene.
2. Povezava s strežnikom (npr. Supabase) za taksije v realnem času.
3. Prijava uporabnika in sinhronizacija zgodovine med napravami.
4. Ocenjevanje voznika po zaključeni vožnji.
5. Obvestila (push), ko taksi prispe.
6. Temni način.

## Licence

- Koda aplikacije: lastna (avtorja).
- Ogrodje Expo / React Native, Expo Router, AsyncStorage: MIT licenca.
- Ikone v aplikaciji: [Ionicons](https://ionic.io/ionicons) prek `@expo/vector-icons` (MIT).
- Ikona aplikacije: lastna (narisana programsko, `assets/icon.png`).
- Imena taksi podjetij in voznikov v testnih podatkih so izmišljena.
