// Add your details here
const CALENDAR_LINK = ""; // e.g. "https://calendly.com/your-name/30min"
const CONTACT_EMAIL = "hello@example.com"; // replace with Eleza's email
const DEMO_VIDEO = "https://www.youtube.com/watch?v=eytoW0B4a8g";

const steps = [
  ["The patient speaks", "At the hospital entrance, they press one button and say how they feel, in Kinyarwanda or English. There is nothing to type or read."],
  ["Eleza asks a few more questions", "It follows up out loud, so details that are easy to miss in a short visit are captured."],
  ["The patient is directed", "Eleza suggests how urgent the visit is, gives a queue number and says where to wait. A text message confirms it."],
  ["The doctor is prepared", "A short summary reaches the doctor before the consultation, with the patient’s own words available to review."],
];

const benefits = [
  ["For patients", "Patients explain what is wrong in their own language, without filling in a form."],
  ["For doctors", "An early view of each patient’s concerns supports faster clinical decisions, including who should be seen first, without waiting for that patient’s turn."],
  ["For hospitals", "A clearer view of who is waiting and who may need attention first, so teams can act sooner. Patients, doctors and rooms are managed in one place."],
];

const funding = [
  "Reliable hosting, so Eleza is available whenever a hospital needs it",
  "A more natural Kinyarwanda voice, especially for older patients",
  "Shorter waits between questions, and suitable kiosk equipment",
  "A machine learning engineer and a healthcare facilities adviser to prepare a safe pilot",
];

function Logo({ full = false }) {
  return (
    <a className={`logo ${full ? "logo-full" : "logo-navbar"}`} href="#top" aria-label="Eleza home">
      <img
        src={full ? "/images/FullLogo.png" : "/images/navbar%20logo.png"}
        alt={full ? "Eleza" : ""}
      />
      {!full && <span>Eleza</span>}
    </a>
  );
}

function BookButton() {
  return (
    <a className="btn outline" href={CALENDAR_LINK || "#contact"}
      {...(CALENDAR_LINK ? { target: "_blank", rel: "noreferrer" } : {})}>
      Book a call
    </a>
  );
}

export default function App() {
  return (
    <div className="page" id="top">
      <style>{css}</style>

      <header className="site-header">
        <div className="wrap nav">
          <Logo />
          <nav>
            <a href="#how">How it works</a>
            <a href="#benefits">Benefits</a>
            <a href="#safety">Safety</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="wrap hero">
          <div>
            <h1>Better informed care, from the moment patients arrive</h1>
            <p className="lead">
              Eleza is a voice check-in for hospitals in Rwanda. Patients describe how they feel in
              Kinyarwanda or English, and doctors receive a clear summary before the consultation.
            </p>
            <div className="actions">
              <a className="btn solid" href={DEMO_VIDEO} target="_blank" rel="noreferrer">Watch the demo</a>
              <BookButton />
            </div>
          </div>
          <figure className="hero-visual">
            <img src="/images/kiosk-kinyarwanda.png"
              alt="Eleza welcome screen in Kinyarwanda with a large microphone button and a language choice" />
          </figure>
        </section>

        <section className="soft">
          <div className="wrap">
            <h2>Long queues, short consultations</h2>
            <p>
              Patients in busy hospitals can wait for hours for a few minutes with a doctor, who often
              starts with little information. Forms that depend on reading, typing and a steady
              connection leave many people behind.
            </p>
            <div className="grid three facts">
              <p><strong>Fewer than 2</strong>doctors for every 10,000 people in Rwanda</p>
              <p><strong>About 1 in 5</strong>people cannot read or write, based on the 2022 census</p>
              <p><strong>Nearly all</strong>Rwandans speak Kinyarwanda</p>
            </div>
          </div>
        </section>

        <section className="wrap" id="how">
          <h2>How Eleza works</h2>
          <ol className="grid four">
            {steps.map(([t, d]) => (<li key={t}><h3>{t}</h3><p>{d}</p></li>))}
          </ol>
          <div className="screenshots">
            <h3>What patients see on the kiosk</h3>
            <div className="grid two shots">
              <figure>
                <img src="/images/kiosk-english.png" alt="Eleza welcome screen in English" />
                <figcaption>Patients choose the language they are comfortable with.</figcaption>
              </figure>
              <figure>
                <img src="/images/directions.png" alt="Kinyarwanda screen showing queue number 1 for Dermatology" />
                <figcaption>Each patient receives a queue number and clear directions.</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="soft" id="benefits">
          <div className="wrap">
            <h2>Faster, better informed decisions</h2>
            <div className="grid three">
              {benefits.map(([t, d]) => (<div key={t}><h3>{t}</h3><p>{d}</p></div>))}
            </div>
          </div>
        </section>

        <section className="wrap grid two" id="safety">
          <div>
            <h2>Care stays with clinicians</h2>
            <p>Eleza supports hospital staff. It does not diagnose illness or recommend treatment.</p>
            <p>
              It is designed to mark reported warning signs, such as chest pain with difficulty
              breathing, as urgent. Staff should always act on their own assessment.
            </p>
          </div>
          <div>
            <h2>Health information</h2>
            <p>
              What patients share is personal. Where the equipment allows, some processing happens on
              the kiosk itself. Other steps, including translating Kinyarwanda, use online services.
            </p>
          </div>
        </section>

        <section className="soft" id="partner">
          <div className="wrap grid two">
            <div>
              <h2>Partner with Eleza</h2>
              <p>
                Eleza is a working prototype, informed by feedback from Rwandan doctors and community
                members. We are preparing for a hospital pilot and welcome conversations with
                investors and healthcare organisations.
              </p>
              <div className="actions"><BookButton /></div>
            </div>
            <div>
              <h3>What investment supports</h3>
              <ul>{funding.map((f) => <li key={f}>{f}</li>)}</ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer" id="contact">
        <div className="wrap footer-inner">
          <div className="footer-brand">
            <Logo full />
            <p>Voice check-in for hospitals. Kigali, Rwanda.</p>
          </div>
          <div className="footer-contact">
            <h3>Get in touch</h3>
            <a className="footer-email" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            <p>Benitha Uwituze Rutagengwa<br />Founder</p>
          </div>
          <nav className="footer-links" aria-label="Footer navigation">
            <a href="#how">How it works</a>
            <a href="#benefits">Benefits</a>
            <a href="#safety">Safety</a>
            <a href="#top">Back to top ↑</a>
          </nav>
          <p className="copy">© {new Date().getFullYear()} Eleza. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
.page{font-family:'DM Sans',sans-serif;color:#172018;background:#fff;line-height:1.65;font-size:1rem}
.wrap{max-width:1240px;margin:0 auto;padding-left:24px;padding-right:24px}
section.wrap,.soft{padding-top:88px;padding-bottom:88px}
.soft{background:#f6f7f2}
section[id],footer[id]{scroll-margin-top:92px}
h1,h2,h3{line-height:1.2}
h1,h2{color:#8B9E3A}
h1{max-width:16ch;font-size:clamp(2.1rem,4.5vw,3.3rem);margin-bottom:20px;letter-spacing:-.035em}
h2{max-width:28ch;font-size:clamp(1.6rem,3vw,2.1rem);margin-bottom:20px;letter-spacing:-.025em}
h3{font-size:1.15rem;margin-bottom:8px}
p{max-width:65ch}
p+p{margin-top:12px}
a{color:#111}
a:focus-visible{outline:3px solid #8B9E3A;outline-offset:3px}
img{display:block;width:100%;height:auto}
.nav{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px;padding-top:20px;padding-bottom:20px}
.site-header{position:sticky;top:0;z-index:1000;background:rgba(255,255,255,.84);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-bottom:1px solid rgba(23,32,24,.08)}
.logo{display:flex;align-items:center;gap:10px;font-size:1.4rem;font-weight:700;text-decoration:none}
.logo img{width:auto;height:40px}
.logo-navbar img{height:44px}
.logo-full{display:block;width:180px;height:180px;overflow:hidden;border-radius:12px;background:#fff}
.logo-full img{width:180px;height:180px;max-width:none;object-fit:cover}
nav{display:flex;gap:clamp(16px,2vw,28px);flex-wrap:wrap}
nav a{text-decoration:none;transition:color .15s ease}
nav a:hover{color:#687b24}
.hero{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);gap:clamp(32px,5vw,72px);align-items:center}
.hero > div{max-width:560px}
.hero-visual{min-width:0}
.hero-visual img{border:1px solid #e3e7d9;border-radius:12px}
.lead{font-size:1.12rem;color:#41483f}
.actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}
.btn{display:inline-block;padding:13px 24px;border-radius:7px;border:1px solid #172018;font-weight:700;text-decoration:none;text-align:center;transition:background .15s ease,color .15s ease,transform .15s ease}
.btn:hover{transform:translateY(-1px)}
.solid{background:#8B9E3A;border-color:#8B9E3A;color:#111}
.solid:hover{background:#788a2e;border-color:#788a2e}
.outline:hover{background:#172018;color:#fff}
.grid{display:grid;gap:24px;margin-top:32px}
.two{grid-template-columns:repeat(2,minmax(0,1fr))}
.three{grid-template-columns:repeat(3,minmax(0,1fr))}
.four{grid-template-columns:repeat(4,minmax(0,1fr))}
ol.four{list-style:none;counter-reset:s}
ol.four li{counter-increment:s;padding:24px;border:1px solid #e3e7d9;border-radius:12px;background:#fff}
ol.four li::before{content:counter(s,decimal-leading-zero);display:block;margin-bottom:16px;font-size:1.15rem;font-weight:700;color:#8B9E3A}
.facts p,.soft .grid.three > div{padding:24px;border:1px solid #e3e7d9;border-radius:12px;background:#fff}
.facts p+p{margin-top:0}
.facts strong{display:block;margin-bottom:4px;font-size:1.8rem;line-height:1.2;color:#8B9E3A}
.screenshots{margin-top:56px}
.screenshots h3{margin-bottom:18px}
.shots{grid-template-columns:repeat(2,minmax(0,1fr));max-width:1040px;margin:0 auto;gap:28px}
.shots figure{min-width:0}
.shots img{aspect-ratio:2/1;object-fit:contain;padding:8px;border:1px solid #e3e7d9;border-radius:12px;background:#fff}
figcaption{margin-top:10px;font-size:.95rem;color:#596055}
ul{padding-left:20px}
li+li{margin-top:8px}
section.grid{margin-top:0;margin-bottom:0}
section.grid > div{padding:28px;border:1px solid #e3e7d9;border-radius:12px;background:#fff}
.site-footer{background:#202b1d;color:#f5f6f1}
.footer-inner{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr) minmax(0,.7fr);gap:40px;padding-top:56px;padding-bottom:28px}
.site-footer h3{color:#fff}
.site-footer a{color:#f5f6f1}
.site-footer .logo{margin-bottom:12px;color:#fff}
.site-footer .logo-full{margin-bottom:16px}
.footer-contact .footer-email{display:inline-block;margin-bottom:12px;font-weight:700}
.footer-links{display:grid;align-content:start;gap:10px}
.footer-links a{width:max-content;text-decoration:none}
.footer-links a:hover,.footer-contact .footer-email:hover{color:#c7d58b}
.copy{grid-column:1/-1;max-width:none;padding-top:20px;border-top:1px solid #46513f;font-size:.9rem;color:#c3cbbd}
@media(max-width:900px){.four{grid-template-columns:repeat(2,1fr)}}
@media(max-width:720px){
  section.wrap,.soft{padding-top:56px;padding-bottom:56px}
  .hero{grid-template-columns:1fr;gap:32px}
  .two,.three,.footer-inner{grid-template-columns:1fr}
  .footer-inner{gap:28px}
}
@media(max-width:480px){.four{grid-template-columns:1fr}.actions .btn{width:100%}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
`;
