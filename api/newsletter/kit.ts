import crypto from 'node:crypto';

export const LEAD_MAGNET_MARKDOWN = `# Kit Operativo Capire l'AI (Edizione 2026)
# 15 Prompt R.O.F. Copiancolla + 3 Workflow No-Code + Checklist PMI

Grazie per esserti iscritto alla newsletter settimanale **Radar AI Pratica** su https://capirelai.com.
Qui trovi i 15 prompt testati e i 3 mini-workflow pronti all'uso (niente teoria astratta).

## 1. La Formula del Metodo R.O.F. (Ruolo · Obiettivo · Formato)
Prima di incollare qualsiasi richiesta su ChatGPT, Claude o un modello locale, struttura sempre questi 3 blocchi:

- **R — Ruolo + Contesto Reale**: chi deve impersonare il modello, settore e tono (es. "Sei il responsabile commerciale di una PMI B2B italiana, tono chiaro e diretto, zero formalismi inutili").
- **O — Obiettivo + Vincoli**: azione esatta + cosa NON deve inventare ("Se manca un dato tecnico, segnalalo tra parentesi quadre [DA VERIFICARE]").
- **F — Formato di Uscita**: tabella, email max 120 parole, elenco puntato o JSON.

---

## 2. I 5 Prompt per Email, Vendite e Comunicazione (in 30 secondi)

### Prompt 1 — Risposta rapida a cliente o fornitore
\`\`\`
Ruolo: Sei il mio assistente operativo in una PMI italiana.
Obiettivo: Rispondi a questa email accettando la call per giovedì alle 15:00 e chiedendo in anticipo il listino aggiornato. Non inventare sconti o condizioni non citate.
Formato: Email pronta in italiano naturale, max 90 parole, oggetto incluso.
Testo email ricevuta: [INCOLLA QUI]
\`\`\`

### Prompt 2 — Preventivo commerciale chiaro (zero frasi da robot)
\`\`\`
Ruolo: Consulente commerciale B2B concreto e trasparente.
Obiettivo: Redigi una proposta per [SERVIZIO/PRODOTTO] rivolta a [TIPO CLIENTE], evidenziando 3 benefici misurabili, tempi certi e condizioni di pagamento. Divieto di usare parole gonfiate ("rivoluzionario", "leader", "sinergia").
Formato: Documento breve diviso in Contesto, Proposta Operativa, Investimento e Prossimo Passo.
\`\`\`

### Prompt 3 — Follow-up gentile dopo preventivo fermo da 7 giorni
\`\`\`
Ruolo: Account manager pragmatico, tono collaborativo e senza pressione aggressiva.
Obiettivo: Scrivi un breve messaggio di follow-up per ricordare l'offerta [NOME OFFERTA] inviata 7 giorni fa, offrendo una call lampo di 10 minuti per chiarire eventuali dubbi tecnici.
Formato: Email max 70 parole, chiusura con domanda sì/no.
\`\`\`

### Prompt 4 — Gestione obiezione sul prezzo senza svalutare il servizio
\`\`\`
Ruolo: Direttore vendite esperto in servizi ad alto valore.
Obiettivo: Rispondi a un cliente che chiede uno sconto del [X]% mantenendo fermo il listino, ma proponendo di ridurre il perimetro o dilazionare la consegna su due fasi.
Formato: Risposta email cortese, max 110 parole, zero tono difensivo.
\`\`\`

### Prompt 5 — Trasformare un caso pratico in post o carosello chiaro
\`\`\`
Ruolo: Redattore tecnico divulgativo (stile pratico, zero clickbait).
Obiettivo: Trasforma questi appunti reali in una traccia da 5 slide per spiegare il problema, l'errore comune e la soluzione verificata.
Formato: Elenco numerato Slide 1..5 (Titolo max 7 parole + testo max 20 parole a slide).
Appunti: [INCOLLA QUI]
\`\`\`

---

## 3. I 5 Prompt per Analisi Dati, PDF da 50 Pagine e Studio

### Prompt 6 — Estrazione clausole critiche da PDF o contratti (ottimo su NotebookLM / Claude)
\`\`\`
Ruolo: Analista contrattuale e amministrativo per PMI.
Obiettivo: Analizza questo documento e individua costi nascosti, taciti rinnovi, penali di recesso e tempi di consegna reali. Se un passaggio è ambiguo o manca un numero, segnalalo citando pagina o paragrafo.
Formato: 5 punti chiari come se li spiegassi a un collega + semaforo [BASSO / MEDIO / ALTO].
Documento: [CARICA PDF O INCOLLA TESTO]
\`\`\`

### Prompt 7 — Riassunto operativo di una dispensa o report lungo
\`\`\`
Ruolo: Tutor tecnico chiaro ed essenziale.
Obiettivo: Estrai i concetti portanti di questo documento escludendo premesse ripetitive. Per ogni concetto riporta un esempio concreto citato nel testo.
Formato: Mappa in massimo 7 punti + 3 domande di verifica per capire se ho colto l'essenziale.
\`\`\`

### Prompt 8 — Trasformare note vocali o appunti disordinati in piano d'azione
\`\`\`
Ruolo: Project manager pragmatico.
Obiettivo: Ordina questi appunti di riunione distinguendo decisioni prese, attività da fare e dubbi aperti. Non inventare scadenze mancanti.
Formato: Tabella a 3 colonne (Attività | Responsabile | Scadenza [DA CONFERMARE]).
Appunti: [INCOLLA QUI]
\`\`\`

### Prompt 9 — Pulizia e formula Excel / Google Sheets in 10 secondi
\`\`\`
Ruolo: Specialista Excel e automazione fogli di calcolo.
Obiettivo: Ho un foglio con colonna A (Data), B (Cliente), C (Importo lordo). Scrivimi la formula esatta (sintassi italiana con punto e virgola) per sommare solo i clienti di fascia "PMI" dell'ultimo trimestre.
Formato: Formula pronta da copiare + spiegazione di ogni argomento in 3 righe.
\`\`\`

### Prompt 10 — Confronto oggettivo tra 2 o 3 preventivi di fornitori
\`\`\`
Ruolo: Responsabile acquisti analitico.
Obiettivo: Confronta queste offerte mettendo alla pari costi fissi, costi variabili nascosti, tempi di consegna, penali e vincoli di uscita. Evidenzia cosa manca in una offerta rispetto all'altra.
Formato: Tabella comparativa + 3 domande critiche da fare ai fornitori prima di firmare.
\`\`\`

---

## 4. I 5 Prompt per Automazioni, Ricerca & Controllo Qualità

### Prompt 11 — Trovare il collo di bottiglia più rapido da automatizzare
\`\`\`
Ruolo: Consulente di ottimizzazione processi per micro-imprese e professionisti.
Obiettivo: Analizza la mia lista di attività settimanali ripetitive e identifica la singola attività più semplice da automatizzare a costo zero/basso questa settimana, stimando minuti risparmiati e rischi di errore.
Formato: Classifica top 3 + piano pratico in 3 passi per la n.1.
Lista attività: [ELENCA QUI]
\`\`\`

### Prompt 12 — Scrivere istruzioni fisse riutilizzabili (Projects / Custom GPT)
\`\`\`
Ruolo: Prompt engineer senior.
Obiettivo: Trasforma le mie regole di stile e i miei vincoli lavorativi in un System Prompt pulito da salvare in un Progetto Claude/ChatGPT, così non devo rispiegare contesto e tono ogni volta.
Formato: Blocco unico strutturato in Identità, Regole Dure, Tono e Formato Risposta.
\`\`\`

### Prompt 13 — Verifica anti-allucinazioni prima di inviare una bozza
\`\`\`
Ruolo: Revisore critico severo.
Obiettivo: Rileggi questa risposta generata dall'AI confrontandola solo con i dati di partenza. Segnala ogni cifra, citazione o affermazione non dimostrata nelle fonti originali.
Formato: Lista puntata di errori o frasi dubbie, oppure "NESSUNA DISCREPANZA RILEVATA".
Fonti: [INCOLLA] | Bozza: [INCOLLA]
\`\`\`

### Prompt 14 — Nota vocale -> Scaletta articolo per Google AI Search (Perplexity + NotebookLM)
\`\`\`
Ruolo: Redattore tecnico orientato alle risposte dirette.
Obiettivo: Da questa trascrizione vocale e dalle fonti verificate, crea la scaletta di un articolo con domande reali come H2, risposte dirette nelle prime 2 righe e un box limiti/costi reali.
Formato: Markdown con H2 interrogativi + bullet sintetici + 1 box pratico copiancolla.
\`\`\`

### Prompt 15 — Check veloce GDPR / Anonimizzazione dati prima di incollare nel Cloud
\`\`\`
Ruolo: Consulente pratico privacy aziendale.
Obiettivo: Analizza questo testo e sostituisci nomi reali, email, IBAN, P.IVA e prezzi riservati con segnaposto neutri ([CLIENTE_A], [IMPORTO_1]) prima che lo invii a un modello AI cloud.
Formato: Testo anonimizzato pronto + tabella dei segnaposto sostituiti.
\`\`\`

---

## 5. I 3 Mini-Workflow No-Code Pronti

1. **Nota Vocale → Task Ordinati (15 min di setup)**
   Registra un vocale di 2 minuti a fine riunione → trascrivi gratis (Whisper/NotebookLM) → passa il testo nel *Prompt 8* → copia o invia via webhook Make/n8n su Notion o Google Calendar.
2. **Email + Allegato PDF → Scheda Riassuntiva Automatica**
   Trigger Gmail con allegato ("preventivo" / "contratto") su Make.com → estrazione testo PDF → chiamata con *Prompt 6* → bozza di risposta salvata in Gmail (mai invio cieco automatico!).
3. **Ricerca Fonti + Nota Vocale → Bozza AI Search in 15 minuti**
   Raccogli 3-4 fonti aggiornate e domande reali su Perplexity → caricale in NotebookLM insieme a una tua nota vocale → genera la struttura con il *Prompt 14* → verifica a mano i numeri prima di pubblicare.

---

## 6. Checklist Rapida: Cloud vs AI Locale (GDPR PMI)
1. **Dati anonimizzabili** (bozze testi, formule Excel vuote, appunti generici) -> ChatGPT Plus / Claude Pro (disattiva l'addestramento sui tuoi dati nelle impostazioni Privacy).
2. **Contratti riservati, bilanci o dati sanitari/fiscali** -> Usa API Zero-Data-Retention oppure modello locale (Ollama + Llama / Qwen) su macchina dedicata.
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
