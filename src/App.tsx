import { FormEvent, MouseEvent, useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Instagram,
  Menu,
  Twitter,
  X,
  Youtube,
} from 'lucide-react';

const images = {
  hero: 'https://images.pexels.com/photos/12036096/pexels-photo-12036096.jpeg?auto=compress&cs=tinysrgb&w=2000',
  familiar: 'https://images.pexels.com/photos/3119220/pexels-photo-3119220.jpeg?auto=compress&cs=tinysrgb&w=1500',
  unknown: 'https://images.pexels.com/photos/3107624/pexels-photo-3107624.jpeg?auto=compress&cs=tinysrgb&w=1500',
  corridor: 'https://images.pexels.com/photos/18279439/pexels-photo-18279439.jpeg?auto=compress&cs=tinysrgb&w=1500',
  portrait: 'https://images.pexels.com/photos/31420645/pexels-photo-31420645.jpeg?auto=compress&cs=tinysrgb&w=1200',
  room: 'https://images.pexels.com/photos/28272858/pexels-photo-28272858.jpeg?auto=compress&cs=tinysrgb&w=1200',
};

const logo = '/images/MNR_1 copy.jpg';

type Page = '/' | '/borrowed' | '/studio' | '/contact';

function BrandLogo({ size = 'small' }: { size?: 'small' | 'medium' | 'large' }) {
  return <img className={`brand-logo brand-logo--${size}`} src={logo} alt="Midnight Reach" onError={(event) => { event.currentTarget.src = '/images/mnr-fallback.svg'; }} />;
}

function SectionLabel({ number, children }: { number: string; children: string }) {
  return <div className="section-label"><span>{number}</span><span>{children}</span></div>;
}

function TextLink({ href, children, onClick }: { href: Page; children: string; onClick: (event: MouseEvent<HTMLAnchorElement>) => void }) {
  return <a href={href} onClick={onClick} className="text-link">{children}<ArrowUpRight size={15} /></a>;
}

function Header({ path, menuOpen, setMenuOpen, navigate }: { path: Page; menuOpen: boolean; setMenuOpen: (value: boolean) => void; navigate: (event: MouseEvent<HTMLAnchorElement>) => void }) {
  const navItems: Array<{ href: Page; label: string }> = [
    { href: '/borrowed', label: 'BORROWED' },
    { href: '/studio', label: 'STUDIO' },
    { href: '/contact', label: 'CONTACT' },
  ];

  return (
    <>
      <header className="site-header site-header--scrolled">
        <a href="/" onClick={navigate} className="brand-link" aria-label="Midnight Reach home">
          <BrandLogo size="small" />
          <span className="brand-text">MIDNIGHT REACH</span>
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item) => <a key={item.href} href={item.href} onClick={navigate} className={path === item.href ? 'active' : ''}>{item.label}</a>)}
        </nav>
        <button className="menu-trigger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>
      <div className={`mobile-nav ${menuOpen ? 'mobile-nav--open' : ''}`}>
        {navItems.map((item) => <a key={item.href} href={item.href} onClick={navigate}>{item.label}<ArrowUpRight size={16} /></a>)}
      </div>
    </>
  );
}

function Footer({ navigate }: { navigate: (event: MouseEvent<HTMLAnchorElement>) => void }) {
  return (
    <footer className="site-footer page-pad">
      <div className="footer-top"><BrandLogo size="medium" /><span className="footer-phrase">IN THE SPACE BETWEEN.</span></div>
      <div className="footer-bottom">
        <span>© 2024 MIDNIGHT REACH. ALL RIGHTS RESERVED.</span>
        <div className="social-links"><a href="/contact" onClick={navigate} aria-label="Instagram"><Instagram size={16} /></a><a href="/contact" onClick={navigate} aria-label="YouTube"><Youtube size={16} /></a><a href="/contact" onClick={navigate} aria-label="Twitter"><Twitter size={16} /></a></div>
        <a href="#top" className="back-top">BACK TO TOP <ArrowUpRight size={14} /></a>
      </div>
    </footer>
  );
}

function HomePage({ navigate }: { navigate: (event: MouseEvent<HTMLAnchorElement>) => void }) {
  return <>
    <section className="hero home-hero" aria-label="Midnight Reach introduction">
      <div className="hero-backdrop" style={{ backgroundImage: `url(${images.hero})` }} /><div className="hero-vignette" /><div className="hero-grid" />
      <div className="home-hero-mark"><BrandLogo size="large" /></div>
      <div className="hero-copy">
        <div className="eyebrow"><span />AN INDEPENDENT GAME STUDIO</div><h1>Stories that<br /><em>linger.</em></h1>
        <div className="hero-bottomline"><p>We create story-driven games about the quiet places, the unresolved moments, and what remains after the screen goes dark.</p><TextLink href="/borrowed" onClick={navigate}>DISCOVER BORROWED</TextLink></div>
      </div>
      <div className="hero-meta">MIDNIGHT REACH <span>·</span> 2024</div><a href="#home-intro" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
    </section>
    <section id="home-intro" className="home-intro page-pad"><SectionLabel number="01" children="THE FIRST SIGNAL" /><div className="home-intro-grid"><h2>A place you<br />thought you knew.</h2><div><p className="story-lead">BORROWED is a psychological survival horror experience about memory, identity, and the terrible cost of returning home.</p><p>Every room is a question. Every familiar thing has the potential to become something else. Step into a house that remembers you, and decide which parts of the past deserve to be kept.</p><TextLink href="/borrowed" onClick={navigate}>ENTER BORROWED</TextLink></div></div></section>
    <section className="feature-project"><div className="feature-project-image" style={{ backgroundImage: `url(${images.familiar})` }} /><div className="feature-project-overlay" /><div className="feature-project-content page-pad"><div><div className="eyebrow"><span />FEATURED PROJECT</div><h2>BORROWED</h2><p>Some lives are not yours to keep.</p></div><TextLink href="/borrowed" onClick={navigate}>VIEW THE GAME</TextLink></div><div className="feature-project-index">01 / 01</div></section>
    <section className="home-studio page-pad"><div><SectionLabel number="02" children="THE STUDIO" /><h2>Make room<br />for the unknown.</h2></div><div className="home-studio-copy"><p>Midnight Reach is an independent game studio creating distinct, story-driven worlds. We build with restraint, atmosphere, and a deep respect for the player’s imagination.</p><TextLink href="/studio" onClick={navigate}>MEET THE STUDIO</TextLink></div></section>
  </>;
}

function BorrowedPage({ navigate }: { navigate: (event: MouseEvent<HTMLAnchorElement>) => void }) {
  return <>
    <section className="inner-hero borrowed-hero"><div className="inner-hero-image" style={{ backgroundImage: `url(${images.corridor})` }} /><div className="hero-vignette" /><div className="inner-hero-content page-pad"><div className="eyebrow"><span />MIDNIGHT REACH PRESENTS</div><h1>BORROWED</h1><p>A psychological survival horror experience.</p><a href="#borrowed-world" className="scroll-cue"><span>ENTER THE WORLD</span><ArrowDown size={15} /></a></div><div className="hero-meta">IN DEVELOPMENT <span>·</span> PC</div></section>
    <section id="borrowed-world" className="borrowed-intro page-pad"><SectionLabel number="01" children="THE PREMISE" /><div className="borrowed-intro-grid"><h2>The house<br />remembers you.</h2><div><p className="story-lead">You came back for something. You are no longer certain that you remember what it was.</p><p>On the edge of a place you swore you would never return to, a house waits. Its hallways shift between what happened and what you need to believe happened. To find the truth, you will have to decide which version of yourself can survive it.</p></div></div></section>
    <section className="borrowed-showcase page-pad"><figure className="wide-image"><img src={images.unknown} alt="Fog settling between dark mountain peaks" /><figcaption><span>THE EDGE OF MEMORY</span><span>01 — 03</span></figcaption></figure><div className="showcase-copy"><SectionLabel number="02" children="A LIVING MEMORY" /><h2>Nothing stays<br /><em>where you left it.</em></h2><p>Explore a world built to feel almost familiar. Objects move. Doors lead somewhere different. The house changes in response to what you remember—and what you refuse to.</p></div><figure className="narrow-image"><img src={images.room} alt="A gothic window casting light across a dark room" /><figcaption><span>THE ROOM WITH NO NAME</span><span>02 — 03</span></figcaption></figure></section>
    <section className="borrowed-features page-pad"><SectionLabel number="03" children="THE EXPERIENCE" /><div className="feature-grid"><article><span>01</span><h3>SEARCH CAREFULLY</h3><p>Every detail has a place. The smallest things may be the only proof you have.</p></article><article><span>02</span><h3>TRUST NOTHING</h3><p>The world is unreliable by design. Learn its patterns, then question them.</p></article><article><span>03</span><h3>CHOOSE WHAT REMAINS</h3><p>Some memories protect you. Others only want to be remembered.</p></article></div></section>
    <section className="borrowed-cta page-pad"><div className="borrowed-cta-mark"><BrandLogo size="medium" /></div><div><div className="eyebrow"><span />COMING TO PC</div><h2>There is more<br />to come.</h2><TextLink href="/contact" onClick={navigate}>GET DEVELOPMENT UPDATES</TextLink></div></section>
  </>;
}

function StudioPage({ navigate }: { navigate: (event: MouseEvent<HTMLAnchorElement>) => void }) {
  return <>
    <section className="inner-hero studio-hero"><div className="inner-hero-image" style={{ backgroundImage: `url(${images.portrait})` }} /><div className="hero-vignette" /><div className="inner-hero-content page-pad"><div className="eyebrow"><span />MIDNIGHT REACH</div><h1>THE STUDIO</h1><p>Independent games for the space between.</p></div></section>
    <section className="studio-statement page-pad"><SectionLabel number="01" children="OUR APPROACH" /><div className="studio-statement-grid"><h2>Make something<br /><em>worth remembering.</em></h2><div><p className="story-lead">We believe atmosphere is a language, and restraint gives the player room to speak.</p><p>Midnight Reach is a small, independent studio founded by people who care about the details that stay with you. We make worlds slowly, intentionally, and with a sense of place.</p><p>Our games are not interested in shouting. They invite you closer.</p></div></div></section>
    <section className="studio-values page-pad"><div className="values-heading"><SectionLabel number="02" children="WHAT WE VALUE" /><h2>Quiet, but<br />never empty.</h2></div><div className="values-list"><article><span>01</span><div><h3>ATMOSPHERE FIRST</h3><p>We believe the spaces between moments can be as meaningful as the moments themselves.</p></div></article><article><span>02</span><div><h3>THE PLAYER COMPLETES IT</h3><p>We leave room for interpretation. The most personal stories are the ones you help create.</p></div></article><article><span>03</span><div><h3>DETAILS MATTER</h3><p>A light left on. A door slightly open. The small things are where the truth lives.</p></div></article></div></section>
    <section className="studio-image-section"><div className="studio-image-section-backdrop" style={{ backgroundImage: `url(${images.hero})` }} /><div className="studio-image-section-copy"><p>WE MAKE GAMES ABOUT<br /><em>WHAT REMAINS.</em></p><TextLink href="/borrowed" onClick={navigate}>SEE OUR FIRST GAME</TextLink></div></section>
  </>;
}

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setSubmitted(true); };
  return <>
    <section className="contact-hero page-pad"><div className="eyebrow"><span />03 — CONTACT</div><h1>Stay close<br /><em>to the dark.</em></h1><p>Development updates, studio news, and the occasional glimpse behind the scenes.</p></section>
    <section className="contact-main page-pad"><div className="contact-main-copy"><SectionLabel number="01" children="KEEP IN TOUCH" /><h2>There is more<br />to come.</h2><p>Sign up for occasional notes from Midnight Reach. No noise. Just news when there is something worth saying.</p></div><div className="contact-form-wrap">{submitted ? <div className="success-message"><span>YOU ARE ON THE LIST.</span><p>Thank you. We will be in touch when there is something worth saying.</p></div> : <form onSubmit={handleSubmit} className="contact-form"><label htmlFor="contact-email">YOUR EMAIL ADDRESS</label><input id="contact-email" type="email" required placeholder="you@example.com" /><button type="submit">SUBSCRIBE <ArrowUpRight size={16} /></button><small>By subscribing, you agree to receive news from Midnight Reach.</small></form>}</div></section>
    <section className="contact-details page-pad"><div><span>PRESS &amp; BUSINESS</span><a href="mailto:hello@midnightreach.games">hello@midnightreach.games</a></div><div><span>FOLLOW ALONG</span><div className="contact-socials"><a href="#contact">Instagram</a><a href="#contact">YouTube</a><a href="#contact">Twitter</a></div></div></section>
  </>;
}

function App() {
  const [path, setPath] = useState<Page>((window.location.pathname as Page) || '/');
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = (event: MouseEvent<HTMLAnchorElement>) => {
    const href = event.currentTarget.getAttribute('href');
    if (!href || !href.startsWith('/')) return;
    event.preventDefault();
    window.history.pushState({}, '', href);
    setPath((href as Page) || '/'); setMenuOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  useEffect(() => { const handlePopState = () => setPath((window.location.pathname as Page) || '/'); window.addEventListener('popstate', handlePopState); return () => window.removeEventListener('popstate', handlePopState); }, []);
  const page = path === '/borrowed' ? <BorrowedPage navigate={navigate} /> : path === '/studio' ? <StudioPage navigate={navigate} /> : path === '/contact' ? <ContactPage /> : <HomePage navigate={navigate} />;
  return <div className="site-shell"><Header path={path} menuOpen={menuOpen} setMenuOpen={setMenuOpen} navigate={navigate} /><main id="top" className="page-transition">{page}</main><Footer navigate={navigate} /></div>;
}

export default App;
