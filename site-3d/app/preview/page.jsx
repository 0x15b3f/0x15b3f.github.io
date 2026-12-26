import BrandMark from '../../components/BrandMark';
import Carousel from '../../components/Carousel';
import ScrollTo from '../../components/ScrollTo';
import TechStrip from '../../components/TechStrip';
import ThemeToggle from '../../components/ThemeToggle';
import Scene3D from '../../components/Scene3D';

const items = [
  { src: 'https://0x15b3f.vercel.app/assets/shots/durra-products.jpg', title: 'Durra', label: 'Client · sales & inventory' },
  { src: 'https://0x15b3f.vercel.app/assets/shots/tera-home.jpg', title: 'Tera', label: 'Live · village directory' },
  { src: 'https://0x15b3f.vercel.app/assets/shots/nadah-home.jpg', title: 'Nadah', label: 'Product · QR alerts' },
  { src: 'https://0x15b3f.vercel.app/assets/shots/saytar-card.jpg', title: 'Saytar', label: 'Android · router panel' },
  { src: 'https://0x15b3f.vercel.app/assets/shots/egypt-payments-card.jpg', title: 'Egypt Payments', label: 'Package · gateways' },
  { src: 'https://0x15b3f.vercel.app/assets/shots/theme-islands.jpg', title: 'PhpStorm theme', label: 'Published · VS Code' },
];

export const metadata = { title: 'Ismail Mohamed — 3D preview' };

export default function PreviewEN() {
  return (
    <main className="pv" dir="ltr">
      <ScrollTo />
      <header className="pv-nav">
        <BrandMark />
        <nav className="pv-links">
          <a href="#work"><i>01</i>Work</a>
          <a href="#about"><i>02</i>About</a>
          <a href="#stack"><i>03</i>Stack</a>
          <a href="#contact"><i>04</i>Contact</a>
        </nav>
        <div className="pv-tools">
          <ThemeToggle />
          <a className="pv-pill" href="/preview/ar"><i />AR</a>
        </div>
      </header>

      <section className="pv-hero">
        <Scene3D shot="hero" />
        <div className="pv-hero-copy">
          <p className="pv-kicker"><span />Software engineer · Dakahlia, Egypt</p>
          <h1>I build Laravel systems<br /><em>businesses run on.</em></h1>
          <p className="pv-lede">Invoicing, stock, orders and roles, with <b>REST APIs</b> for Flutter clients and the tests that keep the numbers right.</p>
          <p className="pv-stackline">PHP<s>·</s>Laravel 12<s>·</s>Livewire<s>·</s>MySQL<s>·</s>REST APIs<s>·</s>Flutter</p>
          <div className="pv-cta">
            <a className="pv-btn pv-btn-primary" href="#">Download CV</a>
            <a className="pv-btn" href="https://github.com/0x15b3f">GitHub</a>
            <a className="pv-btn" href="mailto:0x15b3f@gmail.com">Email</a>
          </div>
          <TechStrip />
          <div className="pv-stats">
            <div><span className="pv-num">2022</span><span className="pv-cap">writing PHP and Laravel for real users, not demos</span></div>
            <div><span className="pv-num">109</span><span className="pv-cap">automated tests across the systems below</span></div>
            <div><span className="pv-num">450+</span><span className="pv-cap">listings live on the Tera directory</span></div>
          </div>
        </div>
      </section>

      <section className="pv-section" id="work">
        <Scene3D shot="work" />
        <div className="pv-copy">
          <p className="pv-eyebrow"><b>01</b><s />Selected work</p>
          <h2>Six systems,<br /><em>shipped and running.</em></h2>
          <p>Client work stays private. What you can open is here: a sales and inventory system, a village services directory, and the products built around them.</p>
        </div>
        <Carousel items={items} startOpen={typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('lightbox') === '1'} />
        <div className="pv-legend">
          <div><i>01</i><span>Durra — sales, inventory, accounting</span><small>Client</small></div>
          <div><i>02</i><span>Tera — village services directory</span><small>Live</small></div>
          <div><i>03</i><span>Nadah — QR alerts for vehicles</span><small>Product</small></div>
          <div><i>04</i><span>Saytar — WE router control panel</span><small>Android</small></div>
        </div>
      </section>

      <section className="pv-section" id="about">
        <Scene3D shot="about" />
        <div className="pv-about-copy">
          <p className="pv-eyebrow"><b>02</b><s />About</p>
          <h2>Backend first,<br /><em>by choice.</em></h2>
          <p className="pv-quote">“A system is finished when the numbers add up, not when the screen looks done.”</p>
          <p className="pv-body">I&apos;m Ismail, a software engineer from Dakahlia. I build Laravel systems for businesses that need invoicing, stock, orders and roles to be correct, then open them up with REST APIs so a Flutter app can use the same data.</p>
          <div className="pv-spec">
            <div><span>Based in</span><b>Dakahlia, Egypt</b></div>
            <div><span>Working since</span><b>2022</b></div>
            <div><span>Core stack</span><b>Laravel 12 · MySQL · Livewire</b></div>
            <div><span>Also</span><b>Flutter · Next.js · Rust</b></div>
          </div>
        </div>
      </section>


      <section className="pv-section" id="career">
        <div className="pv-copy">
          <p className="pv-eyebrow"><b>03</b><s />Career</p>
          <h2>Four years of<br /><em>shipped work.</em></h2>
          <p>From the first Laravel project to systems businesses run on today. The line is the same one that runs through the site.</p>
        </div>
        <div className="pv-timeline">
          <div className="pv-stop is-now">
            <span className="pv-year">2026 — now</span>
            <h3>Open to backend work <span className="pv-tag">Now</span></h3>
            <p>Laravel builds from scratch, APIs for mobile apps, and taking existing systems the rest of the way.</p>
          </div>
          <div className="pv-stop">
            <span className="pv-year">Client work</span>
            <h3>Durra <em>— sales, inventory, accounting</em></h3>
            <p>Invoicing, stock, orders and roles for a real client, with the numbers and permissions kept correct.</p>
          </div>
          <div className="pv-stop">
            <span className="pv-year">Live product</span>
            <h3>Tera <em>— village services directory</em></h3>
            <p>A directory of every local service in the village, by location, with 450+ listings live.</p>
          </div>
          <div className="pv-stop">
            <span className="pv-year">Product</span>
            <h3>Nadah <em>— QR alerts for vehicles</em></h3>
            <p>A Flutter app and a Laravel API behind a QR sticker: whoever scans it reaches the owner.</p>
          </div>
          <div className="pv-stop">
            <span className="pv-year">Published</span>
            <h3>Saytar <em>— WE router control panel</em></h3>
            <p>An Android panel that talks to the router's own pages: devices, MAC filter, live status.</p>
          </div>
          <div className="pv-stop">
            <span className="pv-year">2022 — start</span>
            <h3>First PHP and Laravel</h3>
            <p>Writing PHP and Laravel for real users, not demos.</p>
          </div>
        </div>
      </section>

      <section className="pv-section" id="contact">
        <div className="pv-copy">
          <p className="pv-eyebrow"><b>04</b><s />Contact</p>
          <h2>Tell me what the<br /><em>system has to do.</em></h2>
          <p>Email or WhatsApp is the fastest way to reach me.</p>
        </div>
        <div className="pv-contact">
          <a className="pv-tile" href="https://github.com/0x15b3f" target="_blank" rel="noreferrer">
            <span className="pv-tile-ic"><svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg></span>
            <b>GitHub</b><span>github.com/0x15b3f</span>
          </a>
          <a className="pv-tile" href="mailto:0x15b3f@gmail.com">
            <span className="pv-tile-ic"><svg viewBox="0 0 24 24"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm1.6 2 7.4 5.5L19.4 7H4.6Z"/></svg></span>
            <b>Email</b><span>0x15b3f@gmail.com</span>
          </a>
          <a className="pv-tile" href="https://wa.me/201016283173" target="_blank" rel="noreferrer">
            <span className="pv-tile-ic"><svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.4A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-1.7-.1-.4-.1-1-.3-1.7-.6-3-1.3-4.9-4.3-5-4.5-.2-.2-1.2-1.6-1.2-3s.7-2.1 1-2.4c.2-.3.5-.4.7-.4h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .5l-.4.5c-.1.2-.3.3-.1.6.2.3.7 1.2 1.5 1.9 1 .9 1.8 1.2 2 1.3.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.9.9c.2.1.4.2.4.3.1.2.1.7-.1 1.3Z"/></svg></span>
            <b>WhatsApp</b><span>+20 101 628 3173</span>
          </a>
          <a className="pv-tile" href="https://facebook.com/0x15b3f" target="_blank" rel="noreferrer">
            <span className="pv-tile-ic"><svg viewBox="0 0 24 24"><path d="M13.5 22v-8h2.7l.4-3.1h-3.1V8.9c0-.9.3-1.5 1.6-1.5h1.6V4.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.3H7.6V14h2.7v8h3.2Z"/></svg></span>
            <b>Facebook</b><span>facebook.com/0x15b3f</span>
          </a>
        </div>
      </section>

      <footer className="pv-foot"><span>0x15b3f — 3D preview</span><span>Eye of Horus · Mark III</span></footer>
    </main>
  );
}
