import BrandMark from '../../../components/BrandMark';
import Carousel from '../../../components/Carousel';
import ScrollTo from '../../../components/ScrollTo';
import TechStrip from '../../../components/TechStrip';
import ThemeToggle from '../../../components/ThemeToggle';
import Scene3D from '../../../components/Scene3D';

const items = [
  { src: 'https://0x15b3f.vercel.app/assets/shots/durra-products.jpg', title: 'درّة', label: 'عمل عميل · فواتير ومخزون' },
  { src: 'https://0x15b3f.vercel.app/assets/shots/tera-home.jpg', title: 'تيره', label: 'يعمل · دليل القرية' },
  { src: 'https://0x15b3f.vercel.app/assets/shots/nadah-home.jpg', title: 'ندّه', label: 'منتج · تنبيهات QR' },
  { src: 'https://0x15b3f.vercel.app/assets/shots/saytar-card.jpg', title: 'سيطر', label: 'أندرويد · لوحة الراوتر' },
  { src: 'https://0x15b3f.vercel.app/assets/shots/egypt-payments-card.jpg', title: 'Egypt Payments', label: 'حزمة · بوابات دفع' },
  { src: 'https://0x15b3f.vercel.app/assets/shots/theme-islands.jpg', title: 'ثيم PhpStorm', label: 'منشور · VS Code' },
];

export const metadata = { title: 'إسماعيل محمد — معاينة 3D' };

export default function PreviewAR() {
  return (
    <main className="pv" dir="rtl">
      <ScrollTo />
      <header className="pv-nav">
        <BrandMark />
        <nav className="pv-links">
          <a href="#work"><i>01</i>أعمالي</a>
          <a href="#about"><i>02</i>عني</a>
          <a href="#stack"><i>03</i>التقنيات</a>
          <a href="#contact"><i>04</i>تواصل</a>
        </nav>
        <div className="pv-tools">
          <ThemeToggle />
          <a className="pv-pill" href="/preview"><i />EN</a>
        </div>
      </header>

      <section className="pv-hero">
        <Scene3D shot="hero" rtl />
        <div className="pv-hero-copy">
          <p className="pv-kicker"><span />مهندس برمجيات · الدقهلية، مصر</p>
          <h1>أبني أنظمة Laravel<br /><em>تعمل عليها شركات فعلًا.</em></h1>
          <p className="pv-lede">فواتير ومخزون وطلبات وصلاحيات، مع <b>واجهات REST</b> لتطبيقات Flutter، والاختبارات التي تحفظ الأرقام.</p>
          <p className="pv-stackline">PHP<s>·</s>Laravel 12<s>·</s>Livewire<s>·</s>MySQL<s>·</s>REST APIs<s>·</s>Flutter</p>
          <div className="pv-cta">
            <a className="pv-btn pv-btn-primary" href="#">تحميل السيرة</a>
            <a className="pv-btn" href="https://github.com/0x15b3f">GitHub</a>
            <a className="pv-btn" href="mailto:0x15b3f@gmail.com">البريد</a>
          </div>
          <TechStrip />
          <div className="pv-stats">
            <div><span className="pv-num">2022</span><span className="pv-cap">أكتب PHP و Laravel لمستخدمين حقيقيين، لا لعروض تجريبية</span></div>
            <div><span className="pv-num">109</span><span className="pv-cap">اختبارًا آليًا على الأنظمة بالأسفل</span></div>
            <div><span className="pv-num">450+</span><span className="pv-cap">خدمة منشورة على دليل تيره</span></div>
          </div>
        </div>
      </section>


      <section className="pv-section" id="career">
        <div className="pv-copy">
          <p className="pv-eyebrow"><b>03</b><s />المسيرة</p>
          <h2>أربع سنوات من<br /><em>الشغل المنشور.</em></h2>
          <p>من أول مشروع Laravel للأنظمة اللي شركات بتشتغل عليها النهاردة. نفس الخط البنفسجي اللي في الموقع.</p>
        </div>
        <div className="pv-timeline">
          <div className="pv-stop is-now"><span className="pv-year">2026 — الآن</span><h3>متاح للعمل في تطوير الأنظمة</h3><p>بناء Laravel من الصفر، واجهات لتطبيقات الموبايل، وتكميل أنظمة موجودة.</p></div>
          <div className="pv-stop"><span className="pv-year">عمل عميل</span><h3>درّة <em>— فواتير ومخزون ومحاسبة</em></h3><p>فواتير ومخزون وطلبات وصلاحيات لعميل حقيقي، بأرقام وصلاحيات مضبوطة.</p></div>
          <div className="pv-stop"><span className="pv-year">منتج يعمل</span><h3>تيره <em>— دليل خدمات القرية</em></h3><p>دليل لكل خدمة في القرية حسب الموقع، و450+ خدمة منشورة.</p></div>
          <div className="pv-stop"><span className="pv-year">منتج</span><h3>ندّه <em>— تنبيهات QR للمركبات</em></h3><p>تطبيق Flutter وواجهة Laravel وراء ستيكر QR: اللي يمسحه يوصل لصاحب العربية.</p></div>
          <div className="pv-stop"><span className="pv-year">2022 — البداية</span><h3>أول PHP و Laravel</h3><p>أكتب PHP و Laravel لمستخدمين حقيقيين، لا لعروض تجريبية.</p></div>
        </div>
      </section>

      <section className="pv-section" id="contact">
        <div className="pv-copy">
          <p className="pv-eyebrow"><b>04</b><s />تواصل</p>
          <h2>قولي النظام<br /><em>لازم يعمل إيه.</em></h2>
          <p>البريد أو واتساب أسرع طريقة للوصول ليّ.</p>
        </div>
        <div className="pv-contact">
          <a className="pv-tile" href="https://github.com/0x15b3f" target="_blank" rel="noreferrer"><span className="pv-tile-ic"><svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg></span><b>GitHub</b><span>github.com/0x15b3f</span></a>
          <a className="pv-tile" href="mailto:0x15b3f@gmail.com"><span className="pv-tile-ic"><svg viewBox="0 0 24 24"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm1.6 2 7.4 5.5L19.4 7H4.6Z"/></svg></span><b>البريد</b><span>0x15b3f@gmail.com</span></a>
          <a className="pv-tile" href="https://wa.me/201016283173" target="_blank" rel="noreferrer"><span className="pv-tile-ic"><svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.4A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-1.7-.1-.4-.1-1-.3-1.7-.6-3-1.3-4.9-4.3-5-4.5-.2-.2-1.2-1.6-1.2-3s.7-2.1 1-2.4c.2-.3.5-.4.7-.4h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .5l-.4.5c-.1.2-.3.3-.1.6.2.3.7 1.2 1.5 1.9 1 .9 1.8 1.2 2 1.3.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.9.9c.2.1.4.2.4.3.1.2.1.7-.1 1.3Z"/></svg></span><b>واتساب</b><span>+20 101 628 3173</span></a>
          <a className="pv-tile" href="https://facebook.com/0x15b3f" target="_blank" rel="noreferrer"><span className="pv-tile-ic"><svg viewBox="0 0 24 24"><path d="M13.5 22v-8h2.7l.4-3.1h-3.1V8.9c0-.9.3-1.5 1.6-1.5h1.6V4.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.3H7.6V14h2.7v8h3.2Z"/></svg></span><b>فيسبوك</b><span>facebook.com/0x15b3f</span></a>
        </div>
      </section>

      <footer className="pv-foot"><span>0x15b3f — معاينة 3D</span><span>عين حورس · الإصدار الثالث</span></footer>
    </main>
  );
}
