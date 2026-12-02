# Calcolatore rischio NMIBC

[![Test](https://github.com/Xanadu00/nmibc-calculator/actions/workflows/test.yml/badge.svg)](https://github.com/Xanadu00/nmibc-calculator/actions/workflows/test.yml)

Web app installabile per il carcinoma vescicale non muscolo-invasivo (NMIBC). App online: **https://xanadu00.github.io/nmibc-calculator/**

- **Gruppo di rischio EAU 2021** e probabilità di progressione a 1, 5 e 10 anni dopo TURBT (con IC 95%), con grading WHO 2004/2016 e/o WHO 1973.
- **Recidiva e progressione EORTC 2006** (punteggio e probabilità a 1 e 5 anni).
- **Pazienti in BCG**: CUETO 2009 (12 instillazioni in 5–6 mesi) ed EORTC 2016 (BCG di mantenimento 1–3 anni, Ta/T1 senza CIS).
- **Cosa fare**: terapia adiuvante e follow-up per gruppo di rischio secondo le linee guida EAU 2026, con la forza della raccomandazione.
- **Re-TURBT**: segnala l'indicazione a una seconda TURBT entro 2–6 settimane (resezione incompleta, assenza di detrusore salvo Ta LG/G1 e CIS primario, tumore T1).

## Uso

- Apri l'app dal browser del telefono e scegli **Aggiungi alla schermata Home** (Safari: tasto Condividi; Chrome: menu ⋮). Dopo la prima apertura funziona anche offline.
- Inserisci età, stato (primario o recidivo con frequenza delle recidive), numero, diametro, stadio, CIS concomitante e almeno un grado. Sesso e grado WHO 1973 servono per EORTC e CUETO.
- CIS dell'uretra prostatica, LVI e varianti istologiche ad alto rischio assegnano direttamente il gruppo molto alto; il CIS primario isolato il gruppo alto.
- **Copia il risultato** produce un testo pronto da incollare in cartella. I dati restano sul dispositivo.

## Fonti

- Sylvester RJ et al. *EAU Prognostic Factor Risk Groups for NMIBC Incorporating the WHO 2004/2016 and WHO 1973 Classification Systems for Grade.* Eur Urol 2021;79:480–488.
- Sylvester RJ et al. *Predicting Recurrence and Progression in Individual Patients with Stage Ta T1 Bladder Cancer Using EORTC Risk Tables.* Eur Urol 2006;49:466–477.
- Fernandez-Gomez J et al. *Predicting Nonmuscle Invasive Bladder Cancer Recurrence and Progression in Patients Treated With BCG: the CUETO Scoring Model.* J Urol 2009;182:2195–2203.
- Cambier S et al. *EORTC Nomograms and Risk Groups for Predicting Recurrence, Progression, and Disease-specific and Overall Survival in NMIBC Patients Treated with 1–3 Years of Maintenance BCG.* Eur Urol 2016;69:60–69. Valori del set di validazione.
- Linee guida EAU NMIBC 2026: capitolo 6 (tabelle 6.2 e 6.3), capitolo 7 (trattamento) e capitolo 8 (follow-up).

Le stime EAU 2021 valgono per pazienti senza BCG; nelle coorti trattate con BCG la progressione osservata è più bassa. Nelle validazioni esterne EORTC e CUETO tendono a sovrastimare il rischio, soprattutto nei pazienti ad alto rischio.

## Avvertenze

Strumento di supporto alla decisione: non sostituisce il giudizio clinico. Ricostruzione indipendente delle tabelle pubblicate, non affiliata a EAU, EORTC, CUETO né a nmibc.net.

## Sviluppo

Pagina statica senza dipendenze (`index.html`, `manifest.webmanifest`, `sw.js`, icone). I test girano automaticamente su GitHub Actions a ogni push; in locale:

```sh
node test/classify.test.js index.html   # gruppi EAU 2021, tutte le righe della tabella 6.2
node test/models.test.js index.html     # EORTC, CUETO, EORTC-BCG, re-TURBT, coerenza delle tabelle
```
