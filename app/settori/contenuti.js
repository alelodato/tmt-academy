// Testi da docs/SETTORI.docx, riportati parola per parola.

function P({ children }) {
  return <p>{children}</p>;
}

function B({ children }) {
  return <strong className="font-semibold text-bone">{children}</strong>;
}

// Elenco di corsi/workshop come card compatte
function Elenco({ voci }) {
  return (
    <ul className="grid gap-2 sm:grid-cols-2">
      {voci.map((v) => (
        <li key={v} className="cut-sm flex items-center gap-3 bg-white/5 px-4 py-3 text-bone">
          <span aria-hidden="true" className="h-2 w-2 shrink-0 rotate-45 bg-sage" />
          {v}
        </li>
      ))}
    </ul>
  );
}

// Programmi con titolo e descrizione
function Programmi({ voci }) {
  return (
    <ul className="grid gap-3">
      {voci.map((v) => (
        <li key={v.titolo} className="cut-md border-l-4 border-sage bg-white/5 p-5">
          <B>{v.titolo}</B> {v.testo}
        </li>
      ))}
    </ul>
  );
}

export const contenuti = {
  mindset: (
    <>
      <P>
        Il <B>Mindset</B> rappresenta l'atteggiamento mentale e la capacità di affrontare situazioni critiche con
        lucidità, consapevolezza e prontezza di reazione. Sviluppare il giusto approccio mentale significa imparare a
        gestire la pressione, controllare le proprie emozioni e adottare risposte efficaci e tempestive anche nei
        contesti più complessi.
      </P>
      <P>
        Questo settore formativo offre l'opportunità di approfondire tecniche e strategie specifiche per sviluppare le
        competenze mentali necessarie ad affrontare eventi critici nel modo più efficace possibile, migliorando la
        capacità decisionale, la gestione dello stress e l'adattabilità.
      </P>
      <P>
        La formazione è affidata a <B>professionisti specializzati</B>, attraverso percorsi personalizzati e modulati
        in base agli obiettivi e alle specifiche esigenze formative. Tra le proposte figurano attività di coaching,
        coaching sportivo, team building e SEQ Program.
      </P>
      <P>L'offerta comprende inoltre workshop tematici dedicati ad approfondimenti specifici, tra cui:</P>
      <Elenco
        voci={[
          "Stress e Mindset",
          "Stress Fire",
          "Stress Blade",
          "Criminal Profiling",
          "Strategie e metodologie nel processo di insegnamento",
        ]}
      />
      <P>
        Un percorso pensato per sviluppare consapevolezza, resilienza e capacità di risposta, trasformando la
        preparazione mentale in uno strumento concreto da applicare nella vita professionale, sportiva e quotidiana.
      </P>
    </>
  ),

  firearms: (
    <>
      <P>
        La formazione nel settore delle armi da fuoco richiede competenza, responsabilità e un elevato livello di
        professionalità. Si tratta di un ambito particolarmente delicato, nel quale la qualità della preparazione e il
        rispetto delle procedure di sicurezza rappresentano elementi fondamentali. Per questo motivo, l'area{" "}
        <B>Firearms</B> dell'Accademia si avvale di professionisti altamente qualificati, con esperienze maturate in
        reparti operativi delle Forze dell'Ordine e delle Forze Armate.
      </P>
      <P>
        I programmi formativi sono affidati a istruttori specializzati che mettono a disposizione dei partecipanti
        competenze tecniche, conoscenze professionali ed esperienze maturate sul campo, con l'obiettivo di offrire una
        formazione seria, strutturata e attenta alle esigenze di ogni corsista.
      </P>
      <P>
        L'offerta formativa è rivolta a diverse tipologie di utenti: dagli appassionati del settore agli sportivi che
        desiderano migliorare le proprie prestazioni, fino ai possessori di armi che intendono approfondire le proprie
        conoscenze, acquisire maggiore consapevolezza e sviluppare un approccio responsabile e sicuro alla gestione
        dell'arma.
      </P>
      <P>
        I percorsi sono organizzati su differenti livelli di preparazione e riguardano diverse tipologie di armi, tra
        cui:
      </P>
      <Elenco
        voci={["Armi corte", "Armi lunghe a canna liscia", "Armi lunghe a canna rigata", "Fucili di precisione"]}
      />
      <P>
        Accanto alla formazione tecnica sono previsti programmi dedicati alle discipline sportive, come il{" "}
        <B>tiro dinamico</B>, e percorsi specifici per gli operatori della sicurezza che desiderano approfondire le
        proprie competenze professionali nell'ambito del tiro operativo e difensivo.
      </P>
      <P>
        Particolare attenzione è riservata anche ai possessori di armi per uso privato, attraverso workshop dedicati
        alla conoscenza dell'arma, alle procedure di sicurezza, alla normativa vigente e alla gestione responsabile
        delle situazioni domestiche. Tra gli approfondimenti proposti figurano anche i temi di <B>Home Defense</B> e{" "}
        <B>Urban Defense</B>.
      </P>
      <P>
        L'attività formativa si completa con numerosi workshop specialistici dedicati ad argomenti quali balistica,
        ricarica, manutenzione e pulizia delle armi, normativa sulla detenzione e sugli obblighi previsti dalla
        legislazione vigente.
      </P>
      <P>
        <B>Professionalità, consapevolezza e sicurezza:</B> tre principi fondamentali che guidano ogni attività
        dell'area Firearms, con l'obiettivo di offrire una formazione qualificata, responsabile e adeguata a ogni
        livello di esperienza.
      </P>
    </>
  ),

  "self-defence": (
    <>
      <P>
        Il programma formativo dell'area <B>Self Defence</B> si articola in due percorsi distinti ma complementari,
        accomunati da un unico obiettivo: sviluppare competenze tecniche e capacità concrete per affrontare situazioni
        di pericolo e migliorare la propria capacità di difesa e protezione.
      </P>
      <P>
        Il primo percorso è dedicato al <B>Kali Kalasag</B>, un'arte marziale caratterizzata da un programma tecnico
        ampio e articolato. Si tratta di un percorso di formazione progressivo e strutturato, che richiede tempo,
        costanza e dedizione, permettendo di acquisire un bagaglio tecnico completo e approfondito.
      </P>
      <P>
        Il secondo percorso è rappresentato dal <B>Kalasag Protection System</B>, un sistema di difesa personale
        poliedrico e dinamico, sviluppato a partire dai principi del Kali Kalasag e progressivamente arricchito
        dall'esperienza diretta di chi lo ha applicato in differenti contesti operativi. Tra questi figurano
        professionisti della sicurezza privata, militari e appartenenti alle Forze dell'Ordine, che hanno contribuito
        alla sua evoluzione utilizzandolo sia come sistema autonomo sia come integrazione alle proprie metodologie di
        intervento.
      </P>
      <P>
        Pur seguendo approcci formativi differenti, entrambi i sistemi condividono un programma tecnico
        multidisciplinare che comprende tecniche di attacco e difesa con gli arti superiori e inferiori, leve articolari
        e tecniche di lotta.
      </P>
      <P>
        Particolare attenzione viene inoltre dedicata alla difesa e alla gestione delle situazioni che prevedono
        l'impiego di armi e oggetti potenzialmente pericolosi, attraverso programmi specifici che includono bastoni,
        coltelli e oggetti di uso comune utilizzabili come strumenti di offesa.
      </P>
      <P>
        <B>Due percorsi, un'unica visione:</B> sviluppare preparazione tecnica, consapevolezza e capacità di
        adattamento, attraverso un approccio concreto e strutturato alla difesa personale.
      </P>
    </>
  ),

  workout: (
    <>
      <P>
        L'area <B>Workout</B> offre un'ampia gamma di programmi di allenamento, progettati per sviluppare una
        preparazione fisica completa e rispondere a obiettivi specifici. Avere un corpo allenato significa migliorare
        le proprie capacità, aumentare l'efficienza nei movimenti e affrontare con maggiore sicurezza le diverse
        situazioni. Tuttavia, non tutti gli allenamenti producono gli stessi risultati: ogni programma deve essere
        strutturato in funzione delle capacità che si desidera sviluppare e degli obiettivi che si intendono
        raggiungere.
      </P>
      <P>
        La preparazione fisica, infatti, deve essere strettamente connessa all'attività che si pratica. Chi si dedica
        al <B>Survival</B>, ad esempio, avrà bisogno di sviluppare soprattutto resistenza, capacità di adattamento e
        gestione dello sforzo prolungato. Chi si specializza nel <B>Self Defence</B>, invece, dovrà concentrarsi
        maggiormente su forza, velocità, esplosività, coordinazione e reattività.
      </P>
      <P>
        Per rispondere a queste diverse esigenze, l'Accademia propone programmi di allenamento differenti, tra cui:
      </P>
      <Programmi
        voci={[
          {
            titolo: "Functional Training:",
            testo:
              "un approccio versatile e completo, finalizzato al miglioramento delle capacità motorie e funzionali. Permette di costruire programmi personalizzati in base agli obiettivi individuali, lavorando su forza, resistenza, mobilità, coordinazione e controllo del corpo.",
          },
          {
            titolo: "OCR Training:",
            testo:
              "un percorso più specifico, pensato per chi desidera prepararsi alle Obstacle Course Races e affrontare prove caratterizzate dal superamento di ostacoli, combinando resistenza, forza, agilità e capacità di adattamento.",
          },
          {
            titolo: "Tactical Fitness:",
            testo:
              "un programma di preparazione fisica orientato al mondo tattico e operativo, che integra le capacità atletiche necessarie per affrontare attività come il tiro, la difesa personale e le situazioni che richiedono un elevato livello di efficienza fisica. È indicato anche per chi desidera semplicemente mantenere un corpo allenato, funzionale e pronto a rispondere in modo efficace agli imprevisti e alle situazioni critiche.",
          },
        ]}
      />
      <P>
        Ogni percorso nasce dalla consapevolezza che la preparazione fisica non è un obiettivo fine a sé stesso, ma uno
        strumento fondamentale per migliorare le proprie prestazioni e affrontare con maggiore efficacia le sfide
        sportive, professionali e quotidiane.
      </P>
      <P>
        <B>Allenarsi con un obiettivo significa allenarsi con un metodo:</B> sviluppare le capacità giuste, attraverso
        programmi mirati, per ottenere risultati concreti e duraturi.
      </P>
    </>
  ),

  "survival-prepping": (
    <>
      <P>
        Il <B>Survival & Prepping</B> è un approccio consapevole alla preparazione e alla gestione delle emergenze,
        basato sulla capacità di riconoscere le necessità primarie e secondarie, pianificare le risorse e acquisire
        competenze utili ad affrontare situazioni impreviste. L'obiettivo è sviluppare un livello di autonomia che
        consenta di gestire le difficoltà, ridurre la propria vulnerabilità e garantire, per quanto possibile, la
        sicurezza personale e familiare.
      </P>
      <P>
        Il nostro stile di vita si basa su una serie di servizi, infrastrutture e risorse che tendiamo spesso a
        considerare scontati e sempre disponibili: acqua, energia elettrica, approvvigionamento alimentare,
        comunicazioni, trasporti e assistenza. Ma cosa accadrebbe se, improvvisamente, uno o più di questi elementi
        venissero a mancare?
      </P>
      <P>
        È proprio da questa consapevolezza che nasce la cultura del <B>Prepping</B>. Il Prepper è una persona che
        sceglie di prepararsi attivamente ad affrontare situazioni di emergenza di diversa entità, dai disastri naturali
        alle crisi sociali, economiche e tecnologiche, sviluppando capacità pratiche e strategie di gestione delle
        risorse.
      </P>
      <P>
        La preparazione non si limita alla raccolta e alla conservazione di scorte di cibo, acqua e beni essenziali, ma
        comprende soprattutto l'acquisizione di competenze fondamentali per affrontare contesti critici. Tra queste
        rientrano il primo soccorso, la potabilizzazione dell'acqua, l'autosostentamento, la gestione delle risorse, la
        difesa personale e la protezione della propria abitazione.
      </P>
      <P>
        Il Prepping si fonda quindi su una mentalità proattiva, responsabile e orientata all'autonomia: anticipare i
        possibili scenari, pianificare le risposte e imparare a utilizzare correttamente ciò che si ha a disposizione.
      </P>
      <P>
        <B>Prepararsi non significa vivere nell'attesa di un'emergenza, ma essere pronti ad affrontarla.</B> Significa
        acquisire consapevolezza, competenze e strumenti per proteggere sé stessi e i propri cari, mantenendo lucidità e
        capacità decisionale anche nelle circostanze più difficili.
      </P>
      <P>
        Un percorso formativo pensato per trasformare la prevenzione in una risorsa concreta e l'autonomia in una
        capacità da costruire giorno dopo giorno.
      </P>
    </>
  ),

  "first-aid": (
    <>
      <P>
        L'area <B>First Aid</B> è dedicata alla formazione nelle tecniche di primo soccorso e alla gestione delle
        emergenze sanitarie, competenze fondamentali per intervenire in modo tempestivo e consapevole in caso di
        infortuni, incidenti o situazioni di pericolo per la vita.
      </P>
      <P>
        Oggi, la conoscenza delle procedure di primo soccorso rappresenta un elemento sempre più importante in numerosi
        contesti, dal mondo del lavoro a quello sportivo, fino alle attività outdoor e alla vita quotidiana. Saper
        riconoscere un'emergenza, valutare correttamente la situazione e attivare le procedure di assistenza può fare
        una differenza significativa nell'attesa dell'arrivo dei soccorsi qualificati.
      </P>
      <P>
        L'Accademia propone <B>percorsi formativi e aggiornamenti specialistici</B>, progettati per sviluppare
        competenze pratiche e conoscenze teoriche attraverso una formazione strutturata, aggiornata e orientata alle
        reali esigenze dei partecipanti.
      </P>
      <P>
        Particolare attenzione è riservata al primo soccorso in ambienti isolati e difficilmente raggiungibili dai
        servizi sanitari, dove i tempi di intervento possono essere più lunghi e la disponibilità di presidi e
        attrezzature mediche limitata. In questi contesti diventa fondamentale saper gestire le risorse disponibili,
        riconoscere le priorità e mantenere lucidità fino all'arrivo dei soccorsi.
      </P>
      <P>
        Questa tipologia di preparazione è particolarmente indicata per escursionisti, appassionati di trekking,
        praticanti di attività outdoor e per tutti coloro che desiderano esplorare ambienti naturali e zone remote con
        maggiore consapevolezza e preparazione.
      </P>
      <P>
        La formazione First Aid permette di acquisire strumenti e competenze utili per affrontare situazioni impreviste,
        ridurre i rischi e intervenire nel rispetto delle procedure di sicurezza e dei propri livelli di preparazione.
      </P>
      <P>
        <B>Conoscere il primo soccorso significa essere preparati ad aiutare.</B> Perché nelle situazioni di emergenza,
        la competenza, la tempestività e la capacità di mantenere il controllo possono diventare risorse fondamentali
        per sé stessi e per gli altri.
      </P>
    </>
  ),

  "related-activities": (
    <>
      <P>
        Oltre ai principali settori che caratterizzano il mondo tattico, <B>TMT Academy</B> ha integrato nella propria
        offerta formativa ulteriori discipline che, grazie alle loro specifiche peculiarità, contribuiscono ad
        arricchire e completare le competenze sviluppate nelle principali macro aree di riferimento.
      </P>
      <P>
        Tra queste rientrano l’arrampicata sportiva, le attività in ambiente marittimo e l’impiego di repliche di armi
        da softair, strumenti che consentono di sviluppare percorsi addestrativi dinamici, esperienziali e orientati
        all'applicazione pratica delle conoscenze acquisite.
      </P>
      <P>
        Particolare attenzione è inoltre riservata al coinvolgimento di figure professionali altamente specializzate,
        anche nell’ambito della cinofilia operativa, attraverso il <B>K9 Program</B>, dedicato all’impiego delle unità
        cinofile nei settori della sicurezza, della ricerca e del soccorso.
      </P>
      <P>
        <B>Con l’obiettivo di contribuire alla formazione di un operatore completo, versatile e consapevole</B>,
        l’Accademia promuove un approccio multidisciplinare, capace di integrare preparazione tecnica, capacità
        operative, adattabilità e gestione delle situazioni complesse.
      </P>
      <P>
        A completamento dell’offerta formativa, assumono particolare rilevanza le collaborazioni con professionisti e
        operatori provenienti dai settori della pubblica sicurezza, della protezione civile e delle Forze Armate. Il
        loro contributo permetterà di arricchire i percorsi didattici attraverso la condivisione di esperienze
        concrete, metodologie operative e conoscenze maturate direttamente sul campo, favorendo un collegamento tra
        formazione teorica e realtà professionale.
      </P>
    </>
  ),
};
