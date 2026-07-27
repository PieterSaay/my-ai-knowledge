const TRANS_AF = {
  ui: {
    tagline: "Eenvoudige verduidelikings oor Kunsmatige Intelligensie — geen tegniese agtergrond nodig nie",
    nav: {
      what:        "Wat is KI?",
      everyday:    "KI in die Daaglikse Lewe",
      how:         "How AI Learns",
      safe:        "Is AI Safe?",
      fundamentals:"AI Fundamentals",
      processflow: "Process Flow",
      buzzwords:   "Buzz Words",
      faq:         "Common Questions"
    },
    footer: {
      main: "Geskep om almal te help om KI te verstaan — ongeag jou ouderdom of tegniese ondervinding.",
      note: "Inligting is slegs vir algemene begrip. Raadpleeg altyd professionele persone vir gesondheids-, regs- en finansiële besluite."
    }
  },
  sections: {
    what: `
      <div class="hero-card">
        <h1>Wat <em>presies</em> is Kunsmatige Intelligensie?</h1>
        <p class="hero-subtitle">
          KI is 'n rekenaarprogram wat kan <strong>leer uit ondervinding</strong> en
          besluite neem — 'n bietjie soos hoe 'n mens leer, maar baie, baie vinniger.
        </p>
      </div>

      <div class="analogy-grid">

        <div class="analogy-card">
          <div class="analogy-icon">📚</div>
          <h2>Dink daaraan as 'n baie vinnige student</h2>
          <p>
            Stel jou 'n student voor wat elke boek, koerant en webwerf wat ooit
            geskryf is, gelees het. Hulle onthou <em>alles</em> en kan jou vrae
            onmiddellik beantwoord. Dit is wat KI doen — dit bestudeer enorme
            hoeveelhede inligting en gebruik dan daardie kennis om jou te help.
          </p>
        </div>

        <div class="analogy-card">
          <div class="analogy-icon">🧩</div>
          <h2>Dit herken patrone</h2>
          <p>
            KI is baie goed daarin om patrone te herken. Wys dit 'n miljoen foto's van
            katte en dit leer hoe 'n kat lyk. Wys dit miljoene e-posse en dit leer
            watter een rommelpos is. Dit is nie towery nie — dit is net baie
            goed in die vind van patrone in groot hoeveelhede inligting.
          </p>
        </div>

        <div class="analogy-card">
          <div class="analogy-icon">🗣️</div>
          <h2>Dit kan taal verstaan</h2>
          <p>
            Moderne KI kan in gewone Afrikaans (en baie ander tale) lees en skryf.
            Jy kan dit 'n vraag stel in gewone woorde — geen spesiale opdragte nodig nie —
            en dit sal jou 'n sinvolle antwoord gee, net soos om 'n kundige vriend te vra.
          </p>
        </div>

        <div class="analogy-card">
          <div class="analogy-icon">🚫</div>
          <h2>Wat KI NIE is nie</h2>
          <ul class="plain-list">
            <li>Dit is <strong>nie</strong> 'n robot met 'n fisiese liggaam nie (gewoonlik)</li>
            <li>Dit is <strong>nie</strong> lewend of bewus nie</li>
            <li>Dit is <strong>nie</strong> slimmer as mense in alles nie</li>
            <li>Dit is <strong>nie</strong> besig om jou private gedagtes te lees nie</li>
            <li>Dit is <strong>nie</strong> van plan om die wêreld oor te neem nie</li>
          </ul>
        </div>

      </div>

      <div class="info-banner">
        <span class="info-icon">💡</span>
        <p>
          <strong>Die kort weergawe:</strong> KI is 'n rekenaarprogram wat opgelei is op enorme
          hoeveelhede inligting sodat dit vrae kan beantwoord, dinge kan herken, en met take kan help —
          sonder dat 'n mens elke enkele stap hoef te programmeer.
        </p>
      </div>
    `
    ,everyday: `
      <div class="section-header">
        <h1>KI wat jy waarskynlik elke dag gebruik</h1>
        <p class="section-subtitle">
          KI is nie iets uit 'n wetenskapfiksiefilm nie. Die kans is goed dat jy dit
          al jare lank gebruik — jy het net nie geweet dit het 'n naam nie.
        </p>
      </div>

      <div class="everyday-grid">

        <div class="everyday-card">
          <div class="everyday-icon">🗺️</div>
          <h2>Google Maps &amp; GPS</h2>
          <p>
            Wanneer jy vir aanwysings vra en die program sê "daar is swaar verkeer op
            die hoofpad, neem hierdie roete eerder" — dit is KI. Dit monitor verkeerspatrone
            van miljoene bestuurders en bepaal die vinnigste roete vir jou.
          </p>
          <span class="badge">Jy het dit al gebruik!</span>
        </div>

        <div class="everyday-card">
          <div class="everyday-icon">📧</div>
          <h2>E-pos rommelposfilter</h2>
          <p>
            Het jy al opgemerk hoe verdagte e-posse oor lotery-wennings of nep-banke
            direk na jou rommelposvouer gaan? KI lees inkomende e-posse en besluit
            watter een soos gemors lyk voordat dit jou bereik.
          </p>
          <span class="badge">Jy het dit al gebruik!</span>
        </div>

        <div class="everyday-card">
          <div class="everyday-icon">🎙️</div>
          <h2>Stemassistente</h2>
          <p>
            Siri (iPhone), Google Assistent (Android) en Alexa (Amazon se toestel)
            word almal deur KI aangedryf. Wanneer jy sê "Hey Siri, hoe is die weer
            vandag?" — luister KI, verstaan jou woorde en vind die antwoord.
          </p>
          <span class="badge">Jy gebruik dit miskien!</span>
        </div>

        <div class="everyday-card">
          <div class="everyday-icon">📺</div>
          <h2>Netflix &amp; YouTube aanbevelings</h2>
          <p>
            Wanneer Netflix sê "Omdat jy dit gekyk het, sal jy dalk dit geniet" —
            bestudeer KI wat jy graag het en stel meer van dieselfde voor. Dit leer
            jou smaak oor tyd, net soos 'n vriend wat jou goed ken.
          </p>
          <span class="badge">Jy het dit al gebruik!</span>
        </div>

        <div class="everyday-card">
          <div class="everyday-icon">📱</div>
          <h2>Outokorreksie &amp; outovoltooiing</h2>
          <p>
            Wanneer jy 'n boodskap op jou foon tik en dit die volgende woord voorstel, of
            "teh" na "the" korrigeer — dit is KI wat voorspel wat jy bedoel, gebaseer op
            hoe miljoene ander mense skryf.
          </p>
          <span class="badge">Jy het dit al gebruik!</span>
        </div>

        <div class="everyday-card">
          <div class="everyday-icon">📸</div>
          <h2>Foto-herkenning</h2>
          <p>
            Wanneer jou foon foto's groepeer volgens die mense daarin — "Hier is al
            jou foto's met kleinkinders" — het dit KI gebruik om gesigte te herken.
            Google Fotos en Apple Fotos doen dit albei outomaties.
          </p>
          <span class="badge">Jy gebruik dit miskien!</span>
        </div>

        <div class="everyday-card">
          <div class="everyday-icon">🏦</div>
          <h2>Bankbedrogbeskerming</h2>
          <p>
            As jou bank al ooit gebel het om te vra "Het jy sopas hierdie aankoop gedoen?" —
            het KI opgemerk dat die aankoop ongewoon lyk vir jou en 'n vlag gelig.
            KI hou voortdurend tred met verdagte aktiwiteit om jou geld te beskerm.
          </p>
          <span class="badge">Dit werk vir jou!</span>
        </div>

        <div class="everyday-card">
          <div class="everyday-icon">🌡️</div>
          <h2>Weersvoorspellings</h2>
          <p>
            Moderne weersvoorspelling gebruik KI om data van satelliete,
            weerstasies en oseaansensors wêreldwyd te ontleed. KI help om akkurater
            te voorspel of jy môre 'n sambreel moet saambring.
          </p>
          <span class="badge">Jy het dit al gebruik!</span>
        </div>

        <div class="everyday-card">
          <div class="everyday-icon">🩺</div>
          <h2>Mediese skandering</h2>
          <p>
            KI help nou dokters om X-strale, skanderings en bloedtoetsresultate te lees. Dit kan
            baie klein vroeë tekens van kanker of siekte herken wat 'n menslike oog dalk mis —
            wat pasiënte 'n beter kans gee om probleme vroeg op te spoor.
          </p>
          <span class="badge">Dit help dokters!</span>
        </div>

      </div>

      <div class="info-banner">
        <span class="info-icon">💡</span>
        <p>
          <strong>Kernboodskap:</strong> KI is reeds deel van jou daaglikse lewe.
          Dit werk meestal stil op die agtergrond en maak dinge geriefliker en veiliger.
        </p>
      </div>
    `
  }
};
