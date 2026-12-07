export interface AutomationEmailTemplate {
  step: number;
  delayLabel: string;
  subject: string;
  previewText: string;
  goal: string;
  bodyText: string;
}

export interface AffiliateToolItem {
  id: string;
  name: string;
  category: string;
  useCase: string;
  costLabel: string;
  affiliateCommissionNote: string;
  defaultUrl: string;
}

export interface SponsorTier {
  id: string;
  name: string;
  priceLabel: string;
  deliverables: string;
  bestFor: string;
}

export const LEAD_MAGNET_ID = 'kit-rof-pmi-2026';

export const AUTOMATION_SEQUENCE: AutomationEmailTemplate[] = [
  {
    step: 1,
    delayLabel: 'Giorno 0 (Invio Immediato)',
    subject: 'Ecco il tuo Kit 21 Prompt R.O.F. (+ 1 trucco da 2 minuti)',
    previewText: 'Dentro: 21 prompt copiancolla, 3 mini-workflow no-code e checklist anti-errore.',
    goal: 'Consegna immediata senza passaggi extra + micro-risposta per evitare tab Promozioni',
    bodyText: `Ciao {{NOME}},

benvenuto in Radar AI Pratica (https://capirelai.com).

Qui trovi il tuo Kit completo con i 21 Prompt R.O.F., i 3 Mini-Workflow No-Code e la Checklist Anti-Errore & GDPR:
https://capirelai.com/kit

--- COSA TROVI DENTRO ---
1. 7 Prompt per Email, PDF/Contratti & Riunioni
2. 7 Prompt per Contenuti, Dati Excel & Brainstorming
3. 7 Prompt per Apprendimento Rapido, Automazioni & Anti-Allucinazioni
4. La Formula R.O.F. (Ruolo · Obiettivo · Formato) in 1 pagina

Micro-azione da 10 secondi: rispondi a questa email scrivendomi qual è il compito più noioso del tuo lavoro (es. email clienti, PDF lunghi, preventivi o Excel). Leggo ogni risposta e taro i prossimi test su questo.

A domani,
Fondatore di Capire l'AI
https://capirelai.com`,
  },
  {
    step: 2,
    delayLabel: 'Giorno 1 (+24h)',
    subject: "L'errore #1 che fai su ChatGPT (e come risolverlo in 3 righe)",
    previewText: 'Perché usarlo come Google ti fa perdere tempo e come applicare subito il metodo R.O.F.',
    goal: 'Dimostrare Prima/Dopo reale usando la Formula R.O.F. del Kit',
    bodyText: `Ciao {{NOME}},

il 90% delle persone usa ChatGPT o Claude come un motore di ricerca: scrive "scrivimi una mail per un cliente" e poi si lamenta perché il testo sembra scritto da un robot.

La differenza sta nei 3 blocchi R.O.F. che trovi a pagina 1 del Kit:
- Prima: "Riassumi questo preventivo." -> testo vago e generico.
- Dopo (R.O.F.): "Ruolo: Analista acquisti PMI. Obiettivo: Estrai costi fissi, penali di recesso e tempi reali citando la pagina esatta. Formato: 5 punti chiari + semaforo rischi."

Provalo oggi sul Prompt #5 o #2 del Kit: vedrai la qualità cambiare dal primo invio.

Tutte le guide testate passo-passo sono su https://capirelai.com/#guide.

Un saluto,
Fondatore di Capire l'AI`,
  },
  {
    step: 3,
    delayLabel: 'Giorno 2 (+48h)',
    subject: 'Come ho tagliato 1 ora di lavoro su PDF e note vocali in 4 minuti',
    previewText: 'Caso pratico reale: zero invenzioni, fonti citate e controllo umano finale.',
    goal: 'Rafforzare autorità pratica con caso reale PDF/Contratti + Note Vocali',
    bodyText: `Ciao {{NOME}},

il vero risparmio con l'AI arriva quando elimini il copia-incolla manuale su documenti lunghi o riunioni.

Due test reali che usiamo ogni settimana:
1. Contratti/PDF da 50 pagine: caricati su NotebookLM + Prompt #5 del Kit -> in 20 secondi isoli clausole nascoste, scadenze e costi extra con la pagina esatta cliccabile.
2. Fine riunione: un vocale di 2 minuti + Prompt #7 -> tabella [Attività | Responsabile | Scadenza] senza inventare date non dette.

Trovi i video dimostrativi e le guide complete su https://capirelai.com.

Domani ti mostro i pochi tool che uso davvero ogni giorno (e quelli da evitare).

A presto,
Fondatore di Capire l'AI`,
  },
  {
    step: 4,
    delayLabel: 'Giorno 3 (+72h)',
    subject: 'I 4 tool AI che uso davvero ogni giorno (costi reali)',
    previewText: 'Stack essenziale senza abbonamenti inutili + alternativa locale GDPR.',
    goal: 'Educazione sullo stack + link trasparenti/affiliazioni sui tool testati',
    bodyText: `Ciao {{NOME}},

dopo decine di prove su tool che promettono miracoli, lo stack che regge il lavoro quotidiano si è ridotto a 4 strumenti:
1. Modello di ragionamento (Claude / ChatGPT con Progetti fissi via Prompt #18)
2. NotebookLM (gratis, Google) per PDF, contratti e dispense con zero allucinazioni
3. Make o n8n per collegare Gmail, moduli e fogli senza codice
4. Perplexity Pro per ricerche aggiornate con fonti verificabili (e Ollama in locale per dati riservati)

Trovi il confronto completo costi/limiti e i link trasparenti su https://capirelai.com/#newsletter.

A domani,
Fondatore di Capire l'AI`,
  },
  {
    step: 5,
    delayLabel: 'Giorno 4 (+96h)',
    subject: 'Vuoi applicare un workflow AI su misura nella tua attività?',
    previewText: 'Come scegliere il primo processo da automatizzare o prenotare un Audit Workflow PMI.',
    goal: 'Soft pitch trasparente verso Audit Workflow PMI / consulenza pratica',
    bodyText: `Ciao {{NOME}},

questa settimana hai ricevuto il Kit con i 21 Prompt R.O.F., i test sui PDF e lo stack essenziale.

Se gestisci una PMI, uno studio o un team operativo e vuoi capire quale singolo flusso conviene automatizzare per primo (preventivi, triage email/PDF, report Excel o AI locale GDPR) senza sprecare budget in tool inutili, puoi richiedere un Audit Workflow AI su misura direttamente qui:
https://capirelai.com/#newsletter

Ti basta indicare il processo su cui perdi più tempo: valutiamo insieme fattibilità, costi e ritorno pratico.

Alla prossima analisi settimanale di Radar AI Pratica,
Fondatore di Capire l'AI`,
  },
];

export const VERIFIED_AFFILIATE_STACK: AffiliateToolItem[] = [
  {
    id: 'make',
    name: 'Make.com',
    category: 'Automazione No-Code',
    useCase: 'Collega Gmail, moduli sito, Google Sheets e modelli AI con trigger visuali.',
    costLabel: 'Piano Free · Pro da €9/mese',
    affiliateCommissionNote: 'Partner ricorrente (20% sulle sottoscrizioni)',
    defaultUrl: 'https://www.make.com/en/register',
  },
  {
    id: 'brevo',
    name: 'Brevo',
    category: 'Email Automation & GDPR',
    useCase: 'Invio email transazionali, sequenze automatiche di benvenuto e liste segmentate in UE.',
    costLabel: 'Gratis fino a 300 email/giorno',
    affiliateCommissionNote: 'Programma partner B2B europeo',
    defaultUrl: 'https://www.brevo.com/',
  },
  {
    id: 'n8n',
    name: 'n8n Cloud / Self-Hosted',
    category: 'Agenti & Webhook Avanzati',
    useCase: 'Orchestrazione agenti AI e webhook aziendali con pieno controllo dei dati.',
    costLabel: 'Self-hosted gratuito · Cloud da €20/mese',
    affiliateCommissionNote: 'Consigliato nei flussi tecnici avanzati',
    defaultUrl: 'https://n8n.io/',
  },
  {
    id: 'perplexity',
    name: 'Perplexity Pro',
    category: 'Ricerca con Fonti',
    useCase: 'Analisi mercato, normative e benchmark con citazione diretta delle fonti.',
    costLabel: 'Piano base gratis · Pro $20/mese',
    affiliateCommissionNote: 'Referral verificato su tool testati',
    defaultUrl: 'https://www.perplexity.ai/',
  },
];

export const SPONSOR_TIERS: SponsorTier[] = [
  {
    id: 'slot-singolo',
    name: 'Partner Singolo nella Newsletter',
    priceLabel: '€90 / uscita (lancio)',
    deliverables: '1 box dedicato "Partner della Settimana" (titolo, descrizione onesta 45 parole, CTA tracciata UTM) + menzione nel riepilogo.',
    bestFor: 'Tool SaaS AI, software B2B e startup tech che cercano professionisti e PMI italiane.',
  },
  {
    id: 'bundle-mensile',
    name: 'Pacchetto 4 Uscite + Recensione Test',
    priceLabel: '€290 / mese',
    deliverables: '4 uscite settimanali consecutive + 1 prova indipendente documentata nella sezione Prove di capirelai.com.',
    bestFor: 'Piattaforme AI, cloud provider o tool produttività in fase di espansione in Italia.',
  },
  {
    id: 'audit-pmi',
    name: 'Audit Workflow AI per PMI',
    priceLabel: 'Preventivo su misura',
    deliverables: 'Analisi di 1–3 processi aziendali (preventivi, PDF, email, fogli Excel) con prototipo R.O.F. o automazione testata.',
    bestFor: 'Titolari di PMI, studi professionali e team operativi che vogliono ROI rapido.',
  },
];
