# Istruzioni per gli agenti AI

## Struttura del sito

- Il sito è statico ed è pubblicato su Vercel all’indirizzo canonico `https://www.franchioni.it/`. La home è in `index.html`, la pagina di errore in `404.html` e l’informativa in `privacy.html`.
- Gli stili personalizzati sono in `assets/styles.css` e il JavaScript della home in `assets/script.js`. `assets/tailwind.generated.css` è generato da Tailwind a partire da `assets/tailwind.css` e dalle pagine elencate in `tailwind.config.js`.

## Verifica delle modifiche

- I workflow usano Node.js 24. Per installare le dipendenze in una copia nuova usa `npm ci`. `npm run validate` controlla HTML, manifest, CNAME e asset principali. `npm run ci` rigenera il CSS minificato ed esegue la stessa validazione.
- Se modifichi l’interfaccia, verifica il risultato su mobile e desktop. L’intestazione e le griglie Servizi e Contatti passano insieme alla modalità desktop a 1024 px. Per modifiche a menu o animazioni, prova anche navigazione da tastiera, touch, mouse e movimento ridotto secondo le funzionalità coinvolte.

## Contenuti e pubblicazione

- Quando cambiano recapiti, orari o servizi, controlla le copie delle stesse informazioni in home, nei dati strutturati e in `llms.txt` e `llms-full.txt`. Quando cambiano URL o ancore, verifica i collegamenti interessati, i canonical e `sitemap.xml`.
- Vercel gestisce la pubblicazione. Il file `.github/workflows/pages.yml` contiene la configurazione del precedente deploy su GitHub Pages, disattivato. `.github/workflows/beta-check.yml` valida e prepara l’artefatto beta. Quando aggiungi, rinomini o rimuovi un file pubblico, verifica che sia incluso nel deploy Vercel e nell’artefatto beta. Aggiungi le nuove pagine HTML che usano Tailwind ai percorsi di `tailwind.config.js`.

## Verifica dell’informativa privacy

Prima di concludere qualsiasi modifica al repository, rileggi [l’informativa privacy e cookie](privacy.html) e verifica che descriva ancora il comportamento effettivo del sito.

Controlla in particolare eventuali cambiamenti nelle richieste a servizi esterni, nell’hosting e nei log IP, nei cookie e nella memoria del browser, nelle mappe incorporate e nella raccolta di dati tramite moduli o recapiti. Verifica anche quando partono le richieste a terzi, ad esempio al caricamento della pagina o dopo una scelta dell’utente.

Se cambia il trattamento dei dati, aggiorna `privacy.html` nella stessa modifica. Basi giuridiche, fornitori, tempi di conservazione e garanzie sui trasferimenti devono riflettere informazioni verificabili. Segnala al titolare gli elementi che richiedono una sua conferma.
