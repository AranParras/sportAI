# Configuració i desplegament de SportAI

## 1. Crear el repositori nou

1. A GitHub, crea un repositori nou anomenat `sportai`.
2. Recomanació: posa'l com a privat.
3. No seleccionis l'opció d'afegir README, `.gitignore` ni llicència: el projecte ja porta aquests fitxers.
4. Descomprimeix el ZIP al teu dispositiu.
5. Puja el contingut de la carpeta `SportAI` al nivell principal del repositori. Important: `package.json` ha de quedar a la primera pantalla del repositori, no dins d'una segona carpeta `SportAI`.
6. Fes el commit a la branca `main`.

## 2. Connectar Cloudflare Pages

A Cloudflare:
1. Ves a Workers & Pages.
2. Crea una aplicació Pages connectada a Git.
3. Selecciona el repositori nou.
4. Production branch: `main`.
5. Framework preset: `None`.
6. Build command: `npm run build`.
7. Build output directory: `dist`.
8. Root directory: `/`.
9. Desa i inicia el desplegament.

## 3. Supabase (opcional, per a una fase posterior)

El projecte inclou `@supabase/supabase-js` i `src/supabase.ts`, però no activa autenticació ni sincronització per si sol.

Quan es decideixi activar Supabase:
1. Crea un projecte a Supabase.
2. Copia l'URL del projecte i la clau pública `anon`/publishable.
3. Configura-les com a variables d'entorn a Cloudflare Pages:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. No posis mai una `service_role` key al frontend.
5. Caldrà crear taules, polítiques RLS i fluxos d'autenticació abans de desar-hi dades personals.

## 4. IA externa

El Coach actual funciona localment amb respostes de demostració. No introdueixis mai una clau secreta d'IA dins del codi del navegador. Una futura connexió d'IA s'hauria de fer mitjançant un backend/proxy segur i revisar els límits gratuïts abans d'activar-la.

## 5. PWA a iPhone

1. Obre l'adreça HTTPS publicada amb Safari.
2. Prem el botó Compartir.
3. Selecciona «Afegir a la pantalla d'inici».
4. Obre SportAI des de la icona.

## 6. Dades i privacitat

Les dades del perfil s'emmagatzemen a localStorage i els entrenaments a IndexedDB del navegador. Això no equival a una còpia al núvol. No comparteixis el dispositiu amb altres persones si no vols que puguin accedir a les dades locals. La sincronització i els comptes individuals encara s'han de configurar.
