# SportAI

SportAI és una aplicació web progressiva (PWA) per organitzar entrenaments esportius.

## Inclòs en aquesta primera versió

- Interfície adaptable a mòbil, tauleta i ordinador.
- Català i anglès.
- Mode fosc i mode clar.
- Perfil local.
- Crear, consultar, completar i eliminar entrenaments.
- Calendari intern basat en les sessions desades.
- Estadístiques bàsiques de sessions completades i minuts.
- Biblioteca inicial d'exercicis en text.
- SportAI Coach amb respostes locals de demostració.
- Dades d'entrenament desades localment amb IndexedDB.
- Estructura PWA amb actualització automàtica.

## Requisits

- Node.js 20 o superior.
- npm.

## Executar localment

```bash
npm install
npm run dev
```

## Comprovar la compilació

```bash
npm run build
```

La carpeta de publicació és `dist`.

## Publicar amb Cloudflare Pages

- Connecta el repositori GitHub.
- Framework preset: None.
- Build command: `npm run build`.
- Build output directory: `dist`.
- Root directory: `/`.

## Limitacions importants

Aquesta versió és funcional en mode local, però no és encara el producte final complet:

- El registre i inici de sessió reals necessiten configurar Supabase.
- La sincronització al núvol necessita taules, polítiques RLS i codi d'autenticació.
- El Coach és un motor local bàsic; no és una IA generativa externa.
- No hi ha encara integració amb Google/Apple/Outlook Calendar ni dispositius esportius.
- La biblioteca inicial no inclou vídeos ni imatges d'exercicis.
- Les dades locals romanen al navegador/dispositiu. Exporta-les o fes còpies de seguretat abans de canviar de dispositiu o esborrar dades del navegador.

Consulta `CONFIGURACIO.md` abans d'activar serveis externs.
