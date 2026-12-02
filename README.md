# Calcolatore rischio NMIBC

Web app installabile che assegna il **gruppo di rischio prognostico EAU 2021** per il carcinoma vescicale non muscolo-invasivo e mostra la **probabilità di progressione** a malattia muscolo-invasiva a 1, 5 e 10 anni dopo TURBT (con IC 95%), con grading WHO 2004/2016 e/o WHO 1973.

## Uso

- Apri l'app dal browser del telefono e scegli **Aggiungi alla schermata Home** (Safari: tasto Condividi; Chrome: menu ⋮). Dopo la prima apertura funziona anche offline.
- Inserisci età, stato (primario/recidivo), numero, diametro, stadio, CIS concomitante e almeno un grado.
- CIS dell'uretra prostatica, LVI e varianti istologiche ad alto rischio assegnano direttamente il gruppo molto alto; il CIS primario isolato il gruppo alto.
- **Copia il risultato** produce un testo pronto da incollare in cartella.

## Fonti

- Sylvester RJ et al. *European Association of Urology (EAU) Prognostic Factor Risk Groups for Non–muscle-invasive Bladder Cancer (NMIBC) Incorporating the WHO 2004/2016 and WHO 1973 Classification Systems for Grade.* Eur Urol 2021;79:480–488.
- Linee guida EAU NMIBC, capitolo 6, tabelle 6.2 (composizione dei gruppi) e 6.3 (probabilità di progressione).

Le stime valgono per pazienti senza BCG di induzione o mantenimento; nelle coorti trattate con BCG la progressione osservata è più bassa.

## Avvertenze

Strumento di supporto alla decisione: non sostituisce il giudizio clinico. Ricostruzione indipendente delle tabelle EAU, non affiliata a EAU né a nmibc.net.

## Sviluppo

Pagina statica senza dipendenze (`index.html`, `manifest.webmanifest`, `sw.js`, icone). Test della logica di classificazione su tutte le righe della tabella 6.2:

```sh
node test/classify.test.js index.html
```
