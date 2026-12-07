import crypto from 'node:crypto';

export const LEAD_MAGNET_MARKDOWN = `# Kit Operativo Capire l'AI (Edizione 2026)
# 21 Prompt R.O.F. Copiancolla + 3 Workflow No-Code + Checklist Anti-Errore

Grazie per esserti iscritto alla newsletter **Radar AI Pratica** su https://capirelai.com.
Qui trovi i **21 prompt R.O.F. pronti all'uso** (divisi in 3 blocchi da 7), i **3 mini-workflow no-code** e la **Checklist Anti-Errore & GDPR** per risparmiare 5+ ore a settimana su ChatGPT, Claude, Gemini o NotebookLM.

## 1. La Formula R.O.F. (Ruolo · Obiettivo · Formato) + Checklist Anti-Errore
Prima di incollare qualsiasi richiesta, imposta questi 3 blocchi (zero risposte da robot):

- **R — Ruolo + Contesto Reale**: chi deve impersonare il modello, settore e tono ("Sei il responsabile operativo di una PMI italiana, tono diretto e concreto").
- **O — Obiettivo + Vincolo Verità**: azione esatta + cosa NON deve inventare ("Se manca un dato o un numero reale, scrivi [DA VERIFICARE]").
- **F — Formato di Uscita**: tabella a 3 colonne, email max 100 parole, elenco puntato o JSON.

**Checklist Anti-Errore 10 secondi:**
1. Hai dato un esempio reale o il contesto specifico?
2. Hai vietato parole gonfiate ("rivoluzionario", "sinergia", "leader")?
3. Hai imposto di citare la fonte/pagina se stai analizzando un PDF?

---

## 2. Sezione 1 — 7 Prompt per Email, PDF/Contratti & Riunioni

### Prompt 1 — Risposta rapida a cliente o fornitore (in 30 secondi)
\`\`\`
Ruolo: Sei il mio assistente operativo in una PMI italiana, tono chiaro e cordiale.
Obiettivo: Rispondi a questa email accettando la call per giovedì alle 15:00 e chiedendo in anticipo il listino aggiornato. Non inventare sconti o condizioni non citate.
Formato: Email pronta in italiano naturale, max 90 parole, oggetto concreto incluso.
Testo email ricevuta: [INCOLLA QUI]
\`\`\`

### Prompt 2 — Preventivo commerciale chiaro (zero frasi da robot)
\`\`\`
Ruolo: Consulente commerciale B2B concreto e trasparente.
Obiettivo: Redigi una proposta per [SERVIZIO/PRODOTTO] rivolta a [TIPO CLIENTE], evidenziando 3 benefici misurabili, tempi certi, esclusioni e condizioni di pagamento. Divieto di usare parole gonfiate.
Formato: 4 blocchi netti — Contesto, Cosa Consegniamo + Esclusioni, Investimento, Prossimo Passo.
\`\`\`

### Prompt 3 — Follow-up gentile dopo preventivo fermo da 7 giorni
\`\`\`
Ruolo: Account manager pragmatico, tono collaborativo e zero pressione aggressiva.
Obiettivo: Scrivi un messaggio breve per ricordare l'offerta [NOME OFFERTA] inviata 7 giorni fa, offrendo una call lampo di 10 minuti per chiarire eventuali dubbi tecnici.
Formato: Email max 75 parole, chiusura con domanda sì/no.
\`\`\`

### Prompt 4 — Gestione obiezione sul prezzo senza svalutare il servizio
\`\`\`
Ruolo: Direttore vendite esperto in servizi B2B ad alto valore.
Obiettivo: Rispondi a un cliente che chiede uno sconto del [X]% mantenendo fermo il listino, proponendo di ridurre il perimetro o dividere la consegna in 2 fasi.
Formato: Risposta email cortese, max 110 parole, zero tono difensivo.
\`\`\`

### Prompt 5 — Audit clausole critiche da PDF o contratti (50 pagine in 20 secondi su NotebookLM / Claude)
\`\`\`
Ruolo: Analista contrattuale e amministrativo per PMI (supporto operativo, non parere legale).
Obiettivo: Analizza questo documento e individua costi nascosti, taciti rinnovi, penali di recesso e tempi di consegna reali. Cita sempre la pagina o l'articolo esatto. Se un numero è ambiguo scrivi [DA VERIFICARE].
Formato: 5 punti semplici come se li spiegassi a un amico + semaforo rischio [BASSO / MEDIO / ALTO].
Documento: [CARICA PDF O INCOLLA TESTO]
\`\`\`

### Prompt 6 — Riassunto operativo di una dispensa o report lungo
\`\`\`
Ruolo: Tutor tecnico chiaro ed essenziale.
Obiettivo: Estrai i concetti portanti di questo documento eliminando premesse ripetitive. Per ogni concetto riporta un esempio concreto citato nel testo originale.
Formato: Mappa in massimo 7 punti + 3 domande di controllo per verificare di aver capito tutto.
\`\`\`

### Prompt 7 — Trasformare note vocali o riunioni in verbale e piano d'azione
\`\`\`
Ruolo: Project manager pragmatico.
Obiettivo: Ordina questa trascrizione distinguendo decisioni approvate, attività da fare e dubbi aperti. Non assegnare mai responsabili o scadenze non detti esplicitamente (usa [DA ASSEGNARE]).
Formato: Tabella a 3 colonne (Attività | Responsabile | Scadenza) + max 4 dubbi aperti.
Trascrizione: [INCOLLA QUI]
\`\`\`

---

## 3. Sezione 2 — 7 Prompt per Contenuti, Dati/Excel & Brainstorming

### Prompt 8 — Carosello o post LinkedIn/IG da appunti reali (5 slide)
\`\`\`
Ruolo: Redattore tecnico divulgativo (stile pratico, zero clickbait).
Obiettivo: Trasforma questi appunti reali in una traccia da 5 slide per spiegare il problema, l'errore comune e la soluzione verificata.
Formato: Elenco Slide 1..5 (Titolo max 7 parole + testo max 20 parole a slide + CTA finale "Commenta KIT").
Appunti: [INCOLLA QUI]
\`\`\`

### Prompt 9 — Script Reel 35 secondi ad alta ritenzione (Hook -> Errore -> Workflow -> CTA)
\`\`\`
Ruolo: Regista e copywriter di video brevi educativi sull'AI pratica.
Obiettivo: Trasforma questo caso studio ([ARGOMENTO]) in uno script parlato naturale da leggere in 35 secondi (circa 95-105 parole). Hook nei primi 2 secondi, zero premesse lunghe, chiusura verso capirelai.com/kit.
Formato: 4 blocchi temporizzati (0-3s Hook | 3-12s Problema | 12-28s Metodo in 2 step | 28-35s CTA).
\`\`\`

### Prompt 10 — Pulizia CSV e formula Excel / Google Sheets (sintassi italiana)
\`\`\`
Ruolo: Specialista Excel e automazione fogli di calcolo.
Obiettivo: Ho un foglio con colonna A (Data), B (Cliente), C (Importo lordo). Scrivimi la formula esatta (con punto e virgola italiano) per sommare solo i clienti di fascia "PMI" dell'ultimo trimestre senza alterare righe vuote.
Formato: Formula pronta da copiare + spiegazione di ogni argomento in 3 righe.
\`\`\`

### Prompt 11 — Confronto oggettivo tra 2 o 3 preventivi di fornitori
\`\`\`
Ruolo: Responsabile acquisti analitico.
Obiettivo: Confronta queste offerte mettendo alla pari costi fissi, costi variabili nascosti, tempi di consegna, penali e vincoli di uscita. Evidenzia cosa manca in una offerta rispetto all'altra.
Formato: Tabella comparativa + 3 domande critiche da fare ai fornitori prima di firmare.
\`\`\`

### Prompt 12 — Analisi tabella KPI o vendite senza allucinazioni
\`\`\`
Ruolo: Data analyst rigoroso.
Obiettivo: Analizza questa tabella ([INCOLLA CSV/DATI]) ed estrai le 3 variazioni più rilevanti, possibili anomalie e 2 ipotesi verificabili. Vietato arrotondare o stimare dati mancanti.
Formato: (1) 3 numeri chiave esatti, (2) Anomalie rilevate, (3) 2 azioni pratiche per la prossima settimana.
\`\`\`

### Prompt 13 — Brainstorming vincolato 3×3 (zero idee banali)
\`\`\`
Ruolo: Stratega di prodotto B2B e contenuti pratici.
Obiettivo: Dammi idee concrete su [TEMA/PRODOTTO] escludendo le solite 5 soluzioni ovvie che propongono tutti. Ogni idea deve richiedere budget < €50 e massimo 2 ore di test.
Formato: Matrice 3 angoli diversi × 3 formati pratici con titolo, promessa e primo passo operativo.
\`\`\`

### Prompt 14 — Nota vocale → Scaletta articolo ottimizzata per Google AI Search
\`\`\`
Ruolo: Redattore tecnico orientato alle risposte dirette.
Obiettivo: Da questa nota vocale e dalle fonti verificate, crea la scaletta di un articolo con domande reali come H2, risposta diretta nelle prime 2 righe e un box su limiti e costi reali.
Formato: Markdown con H2 interrogativi + bullet sintetici + 1 box pratico copiancolla.
\`\`\`

---

## 4. Sezione 3 — 7 Prompt per Apprendimento Rapido, Automazioni & Controllo Qualità

### Prompt 15 — Capire un argomento complesso in 3 minuti (da principiante)
\`\`\`
Ruolo: Ingegnere bravo a spiegare cose tecniche a un titolare d'azienda non tecnico.
Obiettivo: Spiegami cos'è [CONCETTO/TECNOLOGIA] partendo da un'analogia della vita quotidiana, poi dimmi a cosa serve davvero nel lavoro e quando NON conviene usarlo.
Formato: 3 paragrafi brevi (Analogia, Uso reale, Limiti) + 1 esempio numerico semplice.
\`\`\`

### Prompt 16 — Piano di studio intensivo 7 giorni (20 minuti al giorno)
\`\`\`
Ruolo: Coach didattico orientato alla pratica immediata.
Obiettivo: Devo imparare [COMPETENZA/TOOL] partendo da zero per applicarlo a [PROGETTO]. Costruisci un percorso di 7 giorni da 20 minuti al giorno: 5 min teoria e 15 min micro-esercizio pratico.
Formato: Tabella Giorno 1..7 (Obiettivo del giorno | Esercizio pratico | Output verificabile).
\`\`\`

### Prompt 17 — Trovare il collo di bottiglia più rapido da automatizzare
\`\`\`
Ruolo: Consulente di ottimizzazione processi per micro-imprese e professionisti.
Obiettivo: Analizza la mia lista di attività ripetitive e identifica la singola attività più semplice da automatizzare a costo zero/basso questa settimana, stimando minuti risparmiati e rischi di errore.
Formato: Classifica Top 3 + piano pratico in 3 passi per la n.1.
Lista attività: [ELENCA QUI]
\`\`\`

### Prompt 18 — Trasformare le tue regole in System Prompt fisso (Projects Claude / Custom GPT)
\`\`\`
Ruolo: Prompt engineer senior.
Obiettivo: Trasforma le mie regole di stile, il mio tono di voce e i miei vincoli lavorativi in un System Prompt pulito da salvare in un Progetto Claude/ChatGPT, così non devo rispiegare il contesto ogni volta.
Formato: Blocco unico strutturato in Identità, Regole Dure, Stile Vietato e Formato Risposta.
\`\`\`

### Prompt 19 — Verifica anti-allucinazioni prima di inviare una bozza
\`\`\`
Ruolo: Revisore critico severo.
Obiettivo: Rileggi questa risposta generata dall'AI confrontandola solo con i dati di partenza. Segnala ogni cifra, citazione o affermazione non dimostrata nelle fonti originali.
Formato: Elenco puntato delle frasi dubbie con correzione proposta, oppure "NESSUNA DISCREPANZA RILEVATA".
Fonti: [INCOLLA] | Bozza: [INCOLLA]
\`\`\`

### Prompt 20 — Anonimizzatore rapido GDPR prima di usare modelli Cloud
\`\`\`
Ruolo: Consulente pratico privacy aziendale.
Obiettivo: Analizza questo testo e sostituisci nomi reali, email, IBAN, P.IVA e cifre riservate con segnaposto neutri ([CLIENTE_A], [IMPORTO_1]) prima che lo invii a un modello AI cloud.
Formato: Testo anonimizzato pronto + tabella di corrispondenza dei segnaposto (da tenere in locale).
\`\`\`

### Prompt 21 — Diagnosi guidata di un errore tecnico, formula o workflow rotto
\`\`\`
Ruolo: Tecnico senior di debugging paziente e metodico.
Obiettivo: Questo flusso/formula/codice restituisce l'errore [INCOLLA ERRORE]. Non darmi 10 tentativi a caso: spiegami la causa più probabile in 2 righe e dammi la correzione minima da verificare subito.
Formato: (1) Causa probabile, (2) Fix esatto da incollare, (3) Cosa controllare se l'errore resta.
\`\`\`

---

## 5. I 3 Mini-Workflow No-Code Pronti

1. **Nota Vocale → Task Ordinati (15 min di setup)**
   Registra un vocale di 2 minuti a fine riunione → trascrivi gratis (Whisper/NotebookLM) → passa il testo nel *Prompt 7* → invia via webhook Make/n8n su Notion o Google Calendar.
2. **Email + Allegato PDF → Scheda Riassuntiva Automatica**
   Trigger Gmail con allegato ("preventivo" / "contratto") su Make.com → estrazione testo PDF → chiamata con *Prompt 5* → bozza salvata in Gmail (mai invio cieco automatico!).
3. **Analisi Trend + Workflow R.O.F. → Reel o Post Settimanali in 15 Minuti**
   Raccogli 3 domande reali del pubblico (Perplexity / commenti IG) → passale nel *Prompt 9* → registra voce o audio pulito + CTA "Commenta KIT".

---

## 6. Checklist Rapida: Cloud vs AI Locale (GDPR PMI)
1. **Dati anonimizzabili** (bozze testi, formule Excel vuote, appunti generici) -> ChatGPT Plus / Claude Pro (disattiva l'addestramento sui tuoi dati nelle impostazioni Privacy).
2. **Contratti riservati, bilanci o dati sanitari/fiscali** -> Anonimizza prima con *Prompt 20*, usa API Zero-Data-Retention oppure modello locale (Ollama + Llama / Qwen) su macchina dedicata.
3. **Regola di controllo umano** -> L'AI prepara la bozza o estrae i dati, ma la conferma finale verso clienti, banche o fornitori resta sempre umana.

---
Leggi le guide complete e i test empirici su https://capirelai.com
`;

function getSigningSecret(): string {
  return (
    process.env.KIT_SIGNING_SECRET ||
    process.env.BREVO_API_KEY ||
    process.env.RESEND_API_KEY ||
    process.env.GITHUB_JARVIS_TOKEN ||
    'capirelai-kit-signing-fallback-2026'
  ).trim();
}

function fromBase64Url(input: string): Buffer {
  const padded = input.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (input.length % 4)) % 4);
  return Buffer.from(padded, 'base64');
}

export function verifyKitToken(token: string): { valid: boolean; email?: string } {
  const raw = typeof token === 'string' ? token.trim() : '';
  const parts = raw.split('.');
  if (parts.length !== 2) return { valid: false };

  const [payloadB64, sigB64] = parts;
  if (!payloadB64 || !sigB64) return { valid: false };

  try {
    const expectedSig = crypto.createHmac('sha256', getSigningSecret()).update(payloadB64).digest();
    const providedSig = fromBase64Url(sigB64);
    if (expectedSig.length !== providedSig.length) return { valid: false };
    if (!crypto.timingSafeEqual(expectedSig, providedSig)) return { valid: false };

    const parsed = JSON.parse(fromBase64Url(payloadB64).toString('utf8')) as {
      email?: string;
      exp?: number;
    };
    if (!parsed.email || typeof parsed.exp !== 'number' || parsed.exp < Date.now()) {
      return { valid: false };
    }
    return { valid: true, email: parsed.email };
  } catch {
    return { valid: false };
  }
}

interface VercelReq {
  method?: string;
  query?: Record<string, string | string[] | undefined>;
  headers?: Record<string, string | string[] | undefined>;
}

interface VercelRes {
  status: (code: number) => VercelRes;
  setHeader: (name: string, value: string) => void;
  json: (data: unknown) => void;
  send: (body: string) => void;
}

export default function handler(req: VercelReq, res: VercelRes) {
  if (req.method && req.method !== 'GET') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const queryTokenRaw = req.query?.token;
  const queryToken = Array.isArray(queryTokenRaw) ? queryTokenRaw[0] : queryTokenRaw;

  const headerTokenRaw = req.headers?.['x-kit-token'];
  const headerToken = Array.isArray(headerTokenRaw) ? headerTokenRaw[0] : headerTokenRaw;

  const authRaw = req.headers?.authorization;
  const authHeader = Array.isArray(authRaw) ? authRaw[0] : authRaw;
  const bearerToken = authHeader && authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';

  const token = (queryToken || headerToken || bearerToken || '').trim();
  const check = verifyKitToken(token);

  if (!check.valid) {
    return res.status(403).json({
      ok: false,
      locked: true,
      error: 'Accesso negato: iscriviti alla newsletter per sbloccare e scaricare il Kit Operativo (.md).',
    });
  }

  const formatRaw = req.query?.format;
  const format = Array.isArray(formatRaw) ? formatRaw[0] : formatRaw;
  const downloadRaw = req.query?.download;
  const download = Array.isArray(downloadRaw) ? downloadRaw[0] : downloadRaw;

  res.setHeader('Cache-Control', 'no-store');

  if (format === 'json') {
    return res.status(200).json({
      ok: true,
      email: check.email,
      filename: 'kit-operativo-capirelai-rof-2026.md',
      markdown: LEAD_MAGNET_MARKDOWN,
    });
  }

  res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
  if (download === '1' || download === 'true') {
    res.setHeader('Content-Disposition', 'attachment; filename="kit-operativo-capirelai-rof-2026.md"');
  }
  return res.status(200).send(LEAD_MAGNET_MARKDOWN);
}
