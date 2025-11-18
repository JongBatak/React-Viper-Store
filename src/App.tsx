import { useMemo, useState } from 'react';
import type { ReactElement } from 'react';
import ScrollFloat from './components/ScrollFloat';
import CircularGallery from './components/CircularGallery';
import ProfileCard from './components/ProfileCard'
import InfiniteMenu from './components/InfiniteMenu';
import { motion, type Variants } from 'framer-motion';
import {
  ArrowUpRight,
  Flame,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Truck
} from 'lucide-react';
import './App.css';

type Page = 'collection' | 'lookbooks' | 'technologies' | 'about';

interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  tag?: 'featured' | 'new';
}

interface Feature {
  id: number;
  title: string;
  description: string;
  icon: React.ComponentType<{ size?: number }>;
}

interface Testimonial {
  id: number;
  quote: string;
  name: string;
  role: string;
}

interface LookbookFrame {
  id: number;
  image: string;
  title: string;
  caption: string;
}

interface HeroMeta {
  eyebrow: string;
  title: string;
  copy: string;
  primary: string;
  secondary?: string;
  marquee: string[];
  showWheel?: boolean;
}

const heroStats = [
  { label: 'Elite customers', value: '150K+' },
  { label: 'Precision fits', value: '24 hr' },
  { label: 'Cities delivered', value: '32' }
];

const heroMeta: Record<Page, HeroMeta> = {
  collection: {
    eyebrow: 'Drop 07 // 2025',
    title: 'Precision engineered apparel for kinetic living.',
    copy:
      'Viper Store crafts performance layers with couture tailoring so you can move from skyline boardrooms to midnight sprints without missing a beat.',
    primary: 'Shop the drop',
    secondary: 'Explore catalog',
    marquee: ['Viper Store', 'Precision Tailoring', 'Circuit Ready', 'Runway Built'],
    showWheel: true
  },
  lookbooks: {
    eyebrow: 'Lookbook Series',
    title: 'Cinematic stories captured across neon capitals.',
    copy:
      'Scroll through immersive motion stills from Seoul, Lagos, and São Paulo while the picture wheel highlights the textures that define Viper.',
    primary: 'View lookbooks',
    secondary: 'Play teaser',
    marquee: ['Lookbook 07', 'Neon Cities', 'Motion Studies', 'Picture Wheel'],
    showWheel: true
  },
  technologies: {
    eyebrow: 'Systems Lab',
    title: 'Textile intelligence tuned for every climate.',
    copy:
      'From armor-grade stitching to reactive fibers, every panel is calibrated for agility, breathability, and stealth silhouettes.',
    primary: 'Explore technologies',
    secondary: 'Download spec sheet',
    marquee: ['ArmorLight', 'Reactive Fiber', 'Micro-grid', 'Phase Change'],
    showWheel: true
  },
  about: {
    eyebrow: 'About Viper',
    title: 'Born in the city, built for velocity.',
    copy:
      'Viper Store is an independent atelier merging couture craftsmanship with kinetic sportswear to outfit creative leaders everywhere.',
    primary: 'Meet the team',
    secondary: 'Visit studio',
    marquee: ['About Viper', 'Sartorial Lab', 'Community', 'Circuit Members'],
    showWheel: true
  }
};

const navItems: { label: string; page: Page }[] = [
  { label: 'Collection', page: 'collection' },
  { label: 'Lookbooks', page: 'lookbooks' },
  { label: 'Technologies', page: 'technologies' },
  { label: 'About', page: 'about' }
];

const features: Feature[] = [
  {
    id: 1,
    title: 'Reactive Textiles',
    description: 'Phase-change fibers regulate temperature and wick moisture in any climate.',
    icon: Sparkles
  },
  {
    id: 2,
    title: 'ArmorLight Stitching',
    description: 'Triple-reinforced panels withstand friction, travel, and training sessions.',
    icon: ShieldCheck
  },
  {
    id: 3,
    title: 'Zero-Lag Delivery',
    description: 'Same-day dispatch with precision tracking in over thirty cities worldwide.',
    icon: Truck
  },
  {
    id: 4,
    title: 'Tailored Personalization',
    description: 'Smart sizing profiles for every drop plus exclusive monogram engraving.',
    icon: ShoppingBag
  }
];

const drops: Product[] = [

  {
    id: 1,
    name: 'Mamba Lumin',
    price: 74,
    category: 'Accessories',
    image: './Mamba Lumin.jpeg',
  },
  {
    id: 2,
    name: 'Phantom Stride Hoodie',
    price: 185,
    category: 'Outerwear',
    image: '/Phantom Stride.jpeg',
    tag: 'featured'
  },
  {
    id: 3,
    name: 'Chameleon Chroma',
    price: 46,
    category: 'Accessories',
    image: './Chameleon Chroma.jpeg',
  },

  {
    id: 4,
    name: 'Viper Apex Bomber',
    price: 320,
    category: 'Outerwear',
    image: './green and black.jpeg',
    tag: 'featured'
  },
  {
    id: 5,
    name: 'Pulse Mesh Tee',
    price: 92,
    category: 'Tops',
    image: './black and white.jpeg',
  },
  {
    id: 6,
    name: 'Phantom Velocity Shoe',
    price: 158,
    category: 'Bottoms',
    image: './yellow shoe.jpeg',
    tag: 'new'
  },
];

const dropGalleryItems = drops.map((product) => ({
  image: product.image,
  text: `${product.name} — $${product.price.toFixed(0)}`
}));

const lookbookFrames: LookbookFrame[] = [
  {
    id: 1,
    image: '/Vipera Aether.png',
    title: 'Vipera Aether',
    caption: 'Ancaman yang tersembunyi. Vipera Aether.'
  },
  {
    id: 2,
    image: '/Mamba Lumin.jpeg',
    title: 'Mamba Lumin',
    caption: 'Cahaya kecepatan. Rasakan Mamba Lumin.',
  },
  {
    id: 3,
    image: '/Chameleon Chroma.jpeg',
    title: 'Chameleon Chroma',
    caption: 'Menyatu, namun menonjol. Chameleon Chroma.'
  },
  {
    id: 4,
    image: '/Phantom Stride.jpeg',
    title: 'Phantom Stride',
    caption: 'Bayangan predator. Hoodie Phantom Stride.'
  }
];

const lookbookMenuItems = lookbookFrames.map((frame) => ({
  image: frame.image,
  link: '#',
  title: frame.title,
  description: frame.caption
}));

const testimonials: Testimonial[] = [
  {
    id: 1,
    quote: 'Every seam on the Apex Bomber feels engineered. I wear it to train, fly, and close pitches.',
    name: 'Maya Cortez',
    role: 'Pro Triathlete'
  },
  {
    id: 2,
    quote: 'Viper has the only travel set that looks couture on stage yet breathes like kit gear.',
    name: 'Ilan Mercer',
    role: 'Creative Director'
  }
];

const fadeVariants: Variants = {
  off: { opacity: 0, y: 32 },
  on: { opacity: 1, y: 0 }
};

const FeatureCard = ({ feature }: { feature: Feature }) => (
  <motion.div
    className="feature-card"
    initial="off"
    whileInView="on"
    viewport={{ once: true, amount: 0.3 }}
    variants={fadeVariants}
    transition={{ duration: 0.45, ease: 'easeOut' }}
  >
    <div className="feature-icon">
      <feature.icon size={24} />
    </div>
    <h3>{feature.title}</h3>
    <p>{feature.description}</p>
  </motion.div>
);

const TestimonialCard = ({ card }: { card: Testimonial }) => (
  <motion.figure
    className="testimonial-card"
    initial="off"
    whileInView="on"
    viewport={{ once: true, amount: 0.3 }}
    variants={fadeVariants}
    transition={{ duration: 0.45, ease: 'easeOut' }}
  >
    <Star size={28} />
    <blockquote>{card.quote}</blockquote>
    <figcaption>
      <strong>{card.name}</strong>
      <span>{card.role}</span>
    </figcaption>
  </motion.figure>
);

const Marquee = ({ items }: { items: string[] }) => (
  <div className="marquee" aria-label="Viper marquee ticker">
    <div className="marquee-track">
      {items.map((item, idx) => (
        <span key={`marquee-primary-${item}-${idx}`}>{item}</span>
      ))}
    </div>
    <div className="marquee-track" aria-hidden="true">
      {items.map((item, idx) => (
        <span key={`marquee-clone-${item}-${idx}`}>{item}</span>
      ))}
    </div>
  </div>
);

const LookbookWheel = () => (
  <div className="wheel-shell" aria-label="Featured lookbook shots">
    {lookbookFrames.map((frame, idx) => (
      <motion.div
        key={frame.id}
        className={`wheel-segment segment-${idx + 1}`}
        initial={{ opacity: 0, scale: 0.7 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: idx * 0.1, ease: 'easeOut' }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <img src={frame.image} alt={`${frame.title} highlight`} loading="lazy" />
      </motion.div>
    ))}
    <ProfileCard
      name="Viper Store"
      title="Clothing Atelier"
      handle="JongBatak"
      status="Online"
      contactText="Contact Me"
      avatarUrl="./viper logo.jpeg"
      showUserInfo={true}
      enableTilt={true}
      enableMobileTilt={true}
      onContactClick={() => console.log('Contact clicked')}
    />
  </div>
);

const FeatureSection = () => (
  <section className="feature-section" aria-labelledby="tech-title">
    <div className="section-heading">
      <p className="eyebrow">Technology</p>
      <h2 id="tech-title" className="section-title">
        Tailored intelligence woven into every seam.
      </h2>
      <p className="section-subtitle">
        Adaptive fabrics, kinetic paneling, and micro-grid ventilation keep you at peak performance while looking runway ready.
      </p>
    </div>
    <div className="feature-grid">
      {features.map((feature) => (
        <FeatureCard key={feature.id} feature={feature} />
      ))}
    </div>
  </section>
);

const ProductsSection = () => (
  <section className="products" aria-labelledby="drop-title">
    <div className="section-heading">
      <p className="eyebrow">Drop catalog</p>
      <ScrollFloat
        animationDuration={3}
        ease="back.inOut(2)"
        scrollStart="center bottom+=50%"
        scrollEnd="bottom bottom-=40%"
        stagger={0.08}
      >
        Gaya Paling Diminati
      </ScrollFloat>
      <p className="section-subtitle">
        Limited runs engineered for day-to-night versatility. Swipe or drag the carousel to study each silhouette before it hits your kit.
      </p>
    </div>
    <div className="products-carousel" aria-label="Featured looks carousel">
      <div className="gallery-viewport">
        <CircularGallery
          items={dropGalleryItems}
          bend={3}
          textColor="#f8faf5"
          borderRadius={0.08}
          font="600 26px 'Space Grotesk', sans-serif"
          scrollSpeed={2.6}
          scrollEase={0.08}
        />
      </div>
      <ul className="carousel-meta" aria-label="Product quick facts">
        {drops.map((product) => (
          <li key={product.id}>
            <span>{product.category}</span>
            <strong>{product.name}</strong>
            <em>${product.price.toFixed(0)}</em>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

const ExperienceSection = ({ heroProducts }: { heroProducts: Product[] }) => (
  <section className="experience" aria-labelledby="experience-title">
    <div className="experience-grid">
      <motion.div
        className="experience-panel"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <p className="eyebrow">Immersive retail</p>
        <h2 id="experience-title">Book a kinetic fitting in our Neon Studio.</h2>
        <p>
          Experience the entire collection inside a projection-mapped gallery with biometric tailoring, AR style casts,
          and concierge same-night delivery.
        </p>
        <ul>
          <li>
            <Sparkles size={16} /> Reactive holo-wall showcasing full looks.
          </li>
          <li>
            <Flame size={16} /> Thermal calibration ensures fabrics keep pace with your output.
          </li>
          <li>
            <ShieldCheck size={16} /> Private vault pickup for high-demand capsules.
          </li>
        </ul>
        <button type="button" className="btn-primary">
          Reserve studio access
        </button>
      </motion.div>
      <div className="experience-media">
        {heroProducts.map((product, idx) => (
          <motion.div
            key={product.id}
            className="experience-card"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.08, ease: 'easeOut' }}
          >
            <img src={product.image} alt={product.name} loading="lazy" />
            <div>
              <p>{product.category}</p>
              <h3>{product.name}</h3>
            </div>
            <span>${product.price.toFixed(0)}</span>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const LookbookShowcase = () => (
  <section className="lookbook-section" aria-labelledby="lookbook-title">
    <div className="section-heading">
      <p className="eyebrow">Lookbooks</p>
      <h2 id="lookbook-title" className="section-title">High-fidelity motion stills from the Viper circuit.</h2>
      <p className="section-subtitle">
        Each frame is captured with volumetric lighting and analog lenses so you can study how every textile bends under motion.
      </p>
    </div>
    <div className="lookbook-menu-shell">
      <InfiniteMenu items={lookbookMenuItems} />
    </div>
  </section>
);

const TestimonialsSection = () => (
  <>
    <div className="grid-divider" aria-hidden="true" />
    <section className="testimonials" aria-labelledby="test-title">
      <div className="section-heading">
        <p className="eyebrow">Community intel</p>
        <ScrollFloat
          animationDuration={3}
          ease="back.inOut(2)"
          scrollStart="center bottom+=50%"
          scrollEnd="bottom bottom-=40%"
          stagger={0.08}
        >
          Jejak Para Ahli
        </ScrollFloat>
      </div>
      <div className="testimonial-grid">
        {testimonials.map((card) => (
          <TestimonialCard key={card.id} card={card} />
        ))}
      </div>
    </section>
  </>
);

const CallToActionSection = () => (
  <section className="cta" aria-labelledby="cta-title">
    <div className="cta-card glass-card">
      <div>
        <p className="eyebrow">Viper Circuit Membership</p>
        <h2 id="cta-title">Unlock early drops, studio invites, and concierge tailoring.</h2>
        <p>
          Members secure capsule previews, on-demand fitting sessions, and encrypted order tracking.
        </p>
      </div>
      <div className="cta-actions">
        <button type="button" className="btn-primary">
          Activate access
        </button>
        <button type="button" className="btn-secondary">
          Download dossier
        </button>
      </div>
    </div>
  </section>
);

const AboutSection = () => (
  <section className="about-section" aria-labelledby="about-title">
    <div className="about-grid">
      <div className="about-panel">
        <p className="eyebrow">About Viper Store</p>
        <h2 id="about-title">Independent atelier, global velocity.</h2>
        <p>
          Founded in a downtown Jakarta loft, Viper Store now prototypes in three continents yet keeps every pattern hand-cut
          by a five-person atelier collective.
        </p>
        <p>
          Our mission is to craft apparel that reacts faster than the pace of modern creators—fabrics that cool, flex, and
          protect without sacrificing silhouette.
        </p>
      </div>
      <div className="about-panel stats">
        <ul className="about-metrics">
          <li>
            <strong>12</strong>
            <span>studios worldwide</span>
          </li>
          <li>
            <strong>48 hr</strong>
            <span>average bespoke turnaround</span>
          </li>
          <li>
            <strong>92%</strong>
            <span>members returning every drop</span>
          </li>
        </ul>
        <div className="story-panel">
          <p>
            "We design uniforms for people who treat cities like playgrounds. Every capsule is pressure-tested during late-night
            runs before it ever appears on shelves."
          </p>
          <span>— Lira N., Creative Director</span>
        </div>
      </div>
    </div>
  </section>
);

function App(): ReactElement {
  const [currentPage, setCurrentPage] = useState<Page>('collection');

  const heroProducts = useMemo(() => drops.slice(0, 3), []);
  const currentHero = heroMeta[currentPage];

  const renderPageContent = (): ReactElement | null => {
    switch (currentPage) {
      case 'collection':
        return (
          <>
            <ProductsSection />
            <ExperienceSection heroProducts={heroProducts} />
            <TestimonialsSection />
            <CallToActionSection />
          </>
        );
      case 'lookbooks':
        return (
          <>
            <LookbookShowcase />
            <TestimonialsSection />
            <CallToActionSection />
          </>
        );
      case 'technologies':
        return (
          <>
            <FeatureSection />
            <ExperienceSection heroProducts={heroProducts} />
            <CallToActionSection />
          </>
        );
      case 'about':
        return (
          <>
            <AboutSection />
            <TestimonialsSection />
            <CallToActionSection />
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="app-shell">
      <div className="noise-overlay" aria-hidden="true" />
      <div className="grid-overlay" aria-hidden="true" />

      <header className="nav">
        <div className="nav-brand" aria-label="Viper Store home">
          <span>Viper</span>
          <span className="dot" />
        </div>
        <nav className="nav-links" aria-label="Primary">
          {navItems.map((item) => (
            <button
              type="button"
              key={item.page}
              className={`nav-link ${currentPage === item.page ? 'active' : ''}`}
              onClick={() => setCurrentPage(item.page)}
              aria-current={currentPage === item.page ? 'page' : undefined}
            >
              {item.label}
            </button>
          ))}
        </nav>
        <div className="nav-cta">
          <button type="button" className="icon-btn" aria-label="Open cart">
            <ShoppingBag size={20} />
          </button>
          <button type="button" className="btn-primary">
            Join the drop
          </button>
        </div>
      </header>

      <main>
        <section className="hero" aria-labelledby="vip-hero-title">
          <div className="hero-grid">
            <motion.div
              className="hero-content"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            >
              <p className="eyebrow">{currentHero.eyebrow}</p>
              <h1 id="vip-hero-title">{currentHero.title}</h1>
              <p className="hero-copy">{currentHero.copy}</p>
              <div className="hero-actions">
                <button type="button" className="btn-primary">
                  {currentHero.primary}
                  <ArrowUpRight size={18} />
                </button>
                {currentHero.secondary && (
                  <button type="button" className="btn-secondary">
                    {currentHero.secondary}
                  </button>
                )}
              </div>
              <ul className="hero-stats">
                {heroStats.map((stat) => (
                  <li key={stat.label}>
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {currentHero.showWheel !== false && (
              <motion.div
                className="hero-visual"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                key={currentPage}
              >
                <LookbookWheel />
              </motion.div>
            )}
          </div>
          <Marquee key={currentPage} items={currentHero.marquee} />
        </section>
        {renderPageContent()}
      </main>

      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Viper Store. Precision apparel engineered for velocity.</p>
      </footer>
    </div>
  );
}

export default App;
