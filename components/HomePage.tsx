"use client";

import {
  ArrowRight,
  BadgeCheck,
  BatteryCharging,
  BarChart3,
  Check,
  ChevronRight,
  CircleHelp,
  Eye,
  Globe2,
  IndianRupee,
  Layers,
  MapPinned,
  MessageCircle,
  Minus,
  PackageCheck,
  Plus,
  Scale,
  Search,
  ShieldCheck,
  Signal,
  Smartphone,
  Sparkles,
  Star,
  Target,
  Truck,
  Video,
  X
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { products, type Product, useCaseFilters } from "../data/products";

const quizSteps = [
  {
    label: "Daily apps",
    question: "Which essentials do you need?",
    options: ["WhatsApp + UPI", "Maps + cabs", "Calls only"]
  },
  {
    label: "Form factor",
    question: "What should the phone feel like?",
    options: ["Keypad Android", "Tiny touchscreen", "Flip phone"]
  },
  {
    label: "Buying style",
    question: "How do you want to buy?",
    options: ["COD", "Prepaid", "Video demo first"]
  }
];

const comparisons = [
  ["Best for", "UPI + Maps", "Compact Android", "Office/no-camera"],
  ["Recommended", "Qin F22 Pro", "Unihertz Jelly Star", "Qin F22 No Camera"],
  ["Why", "Balanced keypad Android", "Smallest practical daily phone", "Camera-free work use"],
  ["Lead CTA", "Buy now", "Watch demo", "Ask on WhatsApp"]
];

const appLabels: Array<[keyof Product["apps"], string]> = [
  ["whatsapp", "WhatsApp"],
  ["upi", "UPI"],
  ["maps", "Maps"],
  ["playStore", "Play Store"],
  ["noCamera", "No Camera"]
];

const useCases = [
  "Students reducing screen time",
  "Parents who need WhatsApp",
  "Office users needing no-camera phones",
  "Digital minimalists who still need UPI",
  "Travellers needing compact backup phones"
];

const keywordClusters = [
  "best dumb phones in India",
  "smart dumbphone with WhatsApp",
  "keypad Android phone with UPI",
  "no camera phone for office",
  "Qin F22 Pro India",
  "digital detox phone India",
  "compact Android phone India",
  "dumbphone with Google Maps"
];

const businessOutcomes = [
  {
    icon: Search,
    title: "Search demand capture",
    body: "Pages and sections are structured around real buyer queries: WhatsApp, UPI, Maps, no-camera, students, parents and compact Android."
  },
  {
    icon: Target,
    title: "Higher purchase clarity",
    body: "The card, filter, drawer and comparison flow reduce confusion before checkout or WhatsApp contact."
  },
  {
    icon: ShieldCheck,
    title: "Trust before transaction",
    body: "Original stock, live demo, COD and support claims are placed directly where buyers make decisions."
  },
  {
    icon: BarChart3,
    title: "Lead-to-sales path",
    body: "Every major section pushes toward product discovery, quick view, compare, or WhatsApp demo."
  }
];

const offerComparison = [
  ["Generic website", "Static pages, product grid, weak decision support"],
  ["Theme-based ecommerce", "Looks familiar but carries plugin bloat and limited conversion control"],
  ["This build", "Advisor-led storefront with SEO structure, trust UX, product comparison and lead generation"],
  ["Business impact", "Better qualified leads, faster buyer confidence, stronger ranking assets and cleaner future scaling"]
];

export default function HomePage() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [activeUseCase, setActiveUseCase] = useState("All");

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const hero = document.querySelector<HTMLElement>(".hero-section");
    const stage = document.querySelector<HTMLElement>(".device-stage");
    let ticking = false;

    if (!("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("is-visible"));
    }

    let observer: IntersectionObserver | null = null;

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer?.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -12% 0px", threshold: 0.16 }
      );
    }

    observer && nodes.forEach((node) => observer.observe(node));

    const updateScrollParallax = () => {
      if (!hero) return;
      const rect = hero.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (0 - rect.top) / Math.max(rect.height, 1)));
      hero.style.setProperty("--hero-scroll", progress.toFixed(3));
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollParallax);
        ticking = true;
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!stage || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const rect = stage.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      stage.style.setProperty("--pointer-x", x.toFixed(3));
      stage.style.setProperty("--pointer-y", y.toFixed(3));
      stage.style.setProperty("--mouse-x", `${((event.clientX - rect.left) / rect.width) * 100}%`);
      stage.style.setProperty("--mouse-y", `${((event.clientY - rect.top) / rect.height) * 100}%`);
    };

    const onPointerLeave = () => {
      if (!stage) return;
      stage.style.setProperty("--pointer-x", "0");
      stage.style.setProperty("--pointer-y", "0");
      stage.style.setProperty("--mouse-x", "50%");
      stage.style.setProperty("--mouse-y", "50%");
    };

    updateScrollParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    stage?.addEventListener("pointermove", onPointerMove);
    stage?.addEventListener("pointerleave", onPointerLeave);

    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", onScroll);
      stage?.removeEventListener("pointermove", onPointerMove);
      stage?.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  const recommendation = useMemo(() => {
    if (answers.includes("Tiny touchscreen")) return "Unihertz Jelly Star";
    if (answers.includes("Calls only") || answers.includes("Flip phone")) return "Cat S22 Flip";
    return "Qin F22 Pro";
  }, [answers]);

  const filteredProducts = useMemo(() => {
    if (activeUseCase === "All") return products;
    return products.filter((product) => product.bestFor.includes(activeUseCase));
  }, [activeUseCase]);

  const comparedProducts = useMemo(
    () => products.filter((product) => compareIds.includes(product.id)),
    [compareIds]
  );

  const selectAnswer = (answer: string) => {
    const next = [...answers.slice(0, step), answer];
    setAnswers(next);
    setStep((current) => Math.min(current + 1, quizSteps.length));
  };

  const resetFinder = () => {
    setAnswers([]);
    setStep(0);
  };

  const toggleCompare = (productId: string) => {
    setCompareIds((current) => {
      if (current.includes(productId)) return current.filter((id) => id !== productId);
      return [...current, productId].slice(-3);
    });
  };

  const openWhatsApp = (product: Product) => {
    const message = encodeURIComponent(
      `Hi Dumbphones India, I want a live demo and buying help for ${product.name}.`
    );
    window.open(`https://wa.me/?text=${message}`, "_blank", "noopener,noreferrer");
  };

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#" aria-label="Dumbphones India home">
          <span className="brand-mark">
            <Signal size={18} />
          </span>
          <span>Dumbphones India</span>
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          <a href="#shop">Shop</a>
          <a href="#finder">Finder</a>
          <a href="#compare">Compare</a>
          <a href="#trust">Trust</a>
        </nav>
        <a className="header-cta" href="#finder">
          Find my phone
          <ChevronRight size={16} />
        </a>
      </header>

      <section className="hero-section">
        <div className="hero-copy">
          <div className="eyebrow">
            <Sparkles size={16} />
            Original smart dumb phones for India
          </div>
          <h1>Smart Dumb Phones for WhatsApp, UPI and peace of mind.</h1>
          <p>
            A premium store for people who want less scrolling without losing the essentials.
            Pick compact Android keypad phones, no-camera work phones and minimalist daily
            drivers with live video demo support.
          </p>
          <div className="hero-actions">
            <a className="primary-btn" href="#shop">
              Shop phones
              <ArrowRight size={18} />
            </a>
            <a className="secondary-btn" href="#finder">
              Get recommendation
              <CircleHelp size={18} />
            </a>
          </div>
          <div className="trust-row" aria-label="Store trust signals">
            <span>
              <Truck size={16} />
              Pan India COD
            </span>
            <span>
              <Video size={16} />
              Live video demo
            </span>
            <span>
              <ShieldCheck size={16} />
              Original stock
            </span>
          </div>
        </div>

        <div className="hero-visual" aria-label="Featured dumb phone showcase">
          <div className="device-stage">
            <div className="scene-orbit scene-orbit-one" />
            <div className="scene-orbit scene-orbit-two" />
            <div className="cinematic-card">
              <div className="card-sheen" aria-hidden="true" />
              <div className="film-grain" aria-hidden="true" />
              <div className="cinematic-copy">
                <span>Featured Pick</span>
                <h2>Qin F22 Pro</h2>
                <p>Keypad Android with WhatsApp, UPI, Maps and Play Store support.</p>
              </div>
              <div className="phone-mockup-wrap">
                <div className="cinematic-phone" aria-hidden="true">
                  <div className="phone-hardware side-left" />
                  <div className="phone-hardware side-right" />
                  <div className="phone-inner">
                    <div className="phone-notch">
                      <i />
                    </div>
                    <div className="phone-ui">
                      <div className="phone-status">
                        <span>Dumbphones</span>
                        <b>India</b>
                      </div>
                      <div className="phone-time">07:30</div>
                      <div className="phone-widget">
                        <MessageCircle size={16} />
                        <div>
                          <strong>WhatsApp ready</strong>
                          <span>Family and work chats</span>
                        </div>
                      </div>
                      <div className="phone-widget">
                        <IndianRupee size={16} />
                        <div>
                          <strong>UPI payments</strong>
                          <span>GPay, PhonePe, Paytm</span>
                        </div>
                      </div>
                      <div className="phone-widget">
                        <MapPinned size={16} />
                        <div>
                          <strong>Maps and cabs</strong>
                          <span>Navigation essentials</span>
                        </div>
                      </div>
                    </div>
                    <div className="phone-nav-key">
                      <span />
                    </div>
                    <div className="phone-keypad">
                      {["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"].map((key) => (
                        <span key={key}>{key}</span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="floating-badge badge-whatsapp">
                  <MessageCircle size={17} />
                  Live demo on WhatsApp
                </div>
                <div className="floating-badge badge-original">
                  <ShieldCheck size={17} />
                  Original stock only
                </div>
              </div>
            </div>
            <div className="floating-card card-one">
              <BadgeCheck size={18} />
              Verified original
            </div>
            <div className="floating-card card-two">
              <BatteryCharging size={18} />
              Built for less screen time
            </div>
            <div className="hero-spec-rail">
              <span>Keypad Android</span>
              <span>Play Store ready</span>
              <span>Indian SIM support</span>
            </div>
          </div>
        </div>
      </section>

      <section className="signal-strip" data-reveal>
        <div>
          <strong>83+</strong>
          <span>Google reviews</span>
        </div>
        <div>
          <strong>99%</strong>
          <span>Indian PIN codes for COD</span>
        </div>
        <div>
          <strong>0</strong>
          <span>Refurbished or cloned units</span>
        </div>
        <div>
          <strong>1:1</strong>
          <span>Video demo before purchase</span>
        </div>
      </section>

      <section className="section product-section" id="shop" data-reveal>
        <div className="section-heading">
          <span className="section-kicker">Interactive catalog</span>
          <h2>Choose by use case, not just by model name.</h2>
          <p>
            Every card answers the buyer's first questions: which apps work, who it is best
            for, how trustworthy the stock is, and whether it deserves a deeper look.
          </p>
        </div>
        <div className="use-case-filter" aria-label="Filter products by use case">
          {useCaseFilters.map((filter) => (
            <button
              className={activeUseCase === filter ? "active" : ""}
              type="button"
              key={filter}
              onClick={() => setActiveUseCase(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <article className={`product-card ${product.tone}`} key={product.name} data-reveal>
              <div className="product-image-wrap">
                <img src={product.image} alt={`${product.name} smart dumb phone`} />
                <span className="product-badge">{product.tag}</span>
                <button
                  className="compare-pill"
                  type="button"
                  onClick={() => toggleCompare(product.id)}
                  aria-pressed={compareIds.includes(product.id)}
                >
                  {compareIds.includes(product.id) ? <Minus size={14} /> : <Plus size={14} />}
                  Compare
                </button>
              </div>
              <div className="product-body">
                <h3>{product.name}</h3>
                <p>{product.summary}</p>
                <div className="compatibility-row">
                  {appLabels.map(([key, label]) => (
                    <span className={product.apps[key] ? "supported" : "muted"} key={key}>
                      {product.apps[key] ? <Check size={13} /> : <X size={13} />}
                      {label}
                    </span>
                  ))}
                </div>
                <div className="product-meta">
                  <span>{product.price}</span>
                  <span>Live demo</span>
                </div>
                <div className="product-actions">
                  <button
                    type="button"
                    className="ghost-button"
                    onClick={() => setActiveProduct(product)}
                  >
                    Quick view
                    <Eye size={16} />
                  </button>
                  <button
                    type="button"
                    className="whatsapp-button"
                    onClick={() => openWhatsApp(product)}
                    aria-label={`Ask about ${product.name} on WhatsApp`}
                  >
                    <MessageCircle size={17} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="finder-section" id="finder" data-reveal>
        <div className="finder-copy">
          <span className="section-kicker">Lead engine</span>
          <h2>Find My Dumbphone quiz.</h2>
          <p>
            This becomes the store's strongest conversion tool: buyers answer a few questions,
            we recommend the right model, then move them to checkout or WhatsApp.
          </p>
          <ul>
            {useCases.map((item) => (
              <li key={item}>
                <Check size={16} />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="finder-card">
          {step < quizSteps.length ? (
            <>
              <div className="finder-progress">
                <span>
                  Step {step + 1} of {quizSteps.length}
                </span>
                <div>
                  {quizSteps.map((item, index) => (
                    <i className={index <= step ? "active" : ""} key={item.label} />
                  ))}
                </div>
              </div>
              <span className="finder-label">{quizSteps[step].label}</span>
              <h3>{quizSteps[step].question}</h3>
              <div className="option-grid">
                {quizSteps[step].options.map((option) => (
                  <button type="button" key={option} onClick={() => selectAnswer(option)}>
                    {option}
                    <ChevronRight size={16} />
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="result-panel">
              <span className="finder-label">Recommended for you</span>
              <h3>{recommendation}</h3>
              <p>
                Based on your answers, this is the best first product to show. The final
                production version can save this lead and open a pre-filled WhatsApp chat.
              </p>
              <div className="result-actions">
                <button type="button" className="primary-btn">
                  Continue on WhatsApp
                  <MessageCircle size={18} />
                </button>
                <button type="button" className="secondary-btn compact" onClick={resetFinder}>
                  Retake
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="section compare-section" id="compare" data-reveal>
        <div className="section-heading">
          <span className="section-kicker">AEO ready</span>
          <h2>Comparison content built for humans and answer engines.</h2>
          <p>
            Tables like this help shoppers decide faster and give Google/AI systems structured
            answers to quote.
          </p>
        </div>
        <div className="comparison-table" role="table" aria-label="Dumbphone comparison">
          {comparisons.map((row) => (
            <div className="comparison-row" role="row" key={row[0]}>
              {row.map((cell, index) => (
                <div className={index === 0 ? "comparison-head" : ""} role="cell" key={cell}>
                  {cell}
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className="trust-section" id="trust" data-reveal>
        <div className="trust-panel">
          <span className="section-kicker">Why buyers trust us</span>
          <h2>Rare phones need a stronger trust layer.</h2>
          <p>
            Imported smart dumb phones raise natural questions about originality, warranty,
            apps, SIM support and delivery. The homepage answers those before the buyer asks.
          </p>
          <div className="trust-grid">
            <div>
              <PackageCheck size={22} />
              <h3>In-hand stock</h3>
              <p>No fake preorder anxiety. Show the actual device before dispatch.</p>
            </div>
            <div>
              <Video size={22} />
              <h3>Live demo</h3>
              <p>Buyers can verify model, apps, condition and packaging on video.</p>
            </div>
            <div>
              <ShieldCheck size={22} />
              <h3>Original only</h3>
              <p>Position against clones, refurbished units and random marketplace sellers.</p>
            </div>
            <div>
              <MessageCircle size={22} />
              <h3>WhatsApp support</h3>
              <p>Perfect for high-consideration buyers who need quick confidence.</p>
            </div>
          </div>
        </div>
        <div className="review-card">
          <div className="stars">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star fill="currentColor" size={18} key={index} />
            ))}
          </div>
          <blockquote>
            "Trustworthy distributor and friendly approach. Product was delivered quickly and
            support was responsive."
          </blockquote>
          <span>Google review inspired trust block</span>
        </div>
      </section>

      <section className="outcome-section" data-reveal>
        <div className="outcome-copy">
          <span className="section-kicker">
            <Globe2 size={16} />
            SEO / AEO / GEO architecture
          </span>
          <h2>Built to rank, explain and convert.</h2>
          <p>
            The homepage is shaped around how Indian buyers actually search: WhatsApp dumb
            phones, UPI keypad phones, no-camera office phones, student digital detox phones
            and compact Android phones. This gives the site stronger topical depth from day one.
          </p>
          <div className="keyword-cloud" aria-label="Keyword cluster examples">
            {keywordClusters.map((keyword) => (
              <span key={keyword}>{keyword}</span>
            ))}
          </div>
        </div>
        <div className="outcome-grid">
          {businessOutcomes.map(({ icon: Icon, title, body }) => (
            <article className="outcome-card" key={title}>
              <Icon size={22} />
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="offer-section" data-reveal>
        <div className="offer-copy">
          <span className="section-kicker">
            <Layers size={16} />
            Not just a website
          </span>
          <h2>A growth-focused storefront, not a brochure.</h2>
          <p>
            The offer is not only UI design. It combines product strategy, buyer psychology,
            technical performance, SEO structure, trust building and lead generation into one
            storefront direction.
          </p>
        </div>
        <div className="offer-table" role="table" aria-label="Offer comparison">
          {offerComparison.map(([label, value]) => (
            <div className="offer-row" role="row" key={label}>
              <strong role="cell">{label}</strong>
              <span role="cell">{value}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="cta-section" data-reveal>
        <div>
          <span className="section-kicker">Demo ready direction</span>
          <h2>Now we scale this into a product-led sales system.</h2>
          <p>
            The homepage foundation is ready for real videos, collection pages, product detail
            pages, FAQs, comparison landing pages, lead capture and the final Vercel deployment.
          </p>
        </div>
        <a className="primary-btn" href="#shop">
          Explore phones
          <Smartphone size={18} />
        </a>
      </section>

      {comparedProducts.length > 0 && (
        <aside className="compare-tray" aria-label="Selected products to compare">
          <div>
            <span className="tray-label">
              <Scale size={16} />
              Compare
            </span>
            <strong>{comparedProducts.map((product) => product.name).join(" vs ")}</strong>
          </div>
          <div className="tray-actions">
            <button type="button" onClick={() => setActiveProduct(comparedProducts[0])}>
              Open first
            </button>
            <button type="button" onClick={() => setCompareIds([])}>
              Clear
            </button>
          </div>
        </aside>
      )}

      {activeProduct && (
        <div className="drawer-shell" role="dialog" aria-modal="true" aria-label={activeProduct.name}>
          <button
            className="drawer-backdrop"
            type="button"
            aria-label="Close product details"
            onClick={() => setActiveProduct(null)}
          />
          <aside className="product-drawer">
            <button
              className="drawer-close"
              type="button"
              aria-label="Close product details"
              onClick={() => setActiveProduct(null)}
            >
              <X size={18} />
            </button>
            <div className="drawer-hero">
              <img src={activeProduct.image} alt={`${activeProduct.name} product preview`} />
              <span>{activeProduct.tag}</span>
            </div>
            <div className="drawer-content">
              <div className="drawer-title">
                <div>
                  <span className="section-kicker">Quick decision view</span>
                  <h2>{activeProduct.name}</h2>
                </div>
                <div className="drawer-price">
                  {activeProduct.originalPrice && <del>{activeProduct.originalPrice}</del>}
                  <strong>{activeProduct.price}</strong>
                </div>
              </div>
              <p>{activeProduct.summary}</p>

              <div className="drawer-grid">
                <section>
                  <h3>App Support</h3>
                  <div className="compatibility-row drawer-apps">
                    {appLabels.map(([key, label]) => (
                      <span className={activeProduct.apps[key] ? "supported" : "muted"} key={key}>
                        {activeProduct.apps[key] ? <Check size={13} /> : <X size={13} />}
                        {label}
                      </span>
                    ))}
                  </div>
                </section>
                <section>
                  <h3>Best For</h3>
                  <div className="drawer-tags">
                    {activeProduct.bestFor.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </section>
                <section>
                  <h3>Specs Snapshot</h3>
                  <dl className="spec-list">
                    {Object.entries(activeProduct.specs).map(([key, value]) => (
                      <div key={key}>
                        <dt>{key}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
                <section>
                  <h3>Trust Checks</h3>
                  <ul className="drawer-trust-list">
                    {activeProduct.trust.map((item) => (
                      <li key={item}>
                        <ShieldCheck size={15} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              <div className="drawer-gallery">
                {activeProduct.gallery.map((image) => (
                  <img src={image} alt={`${activeProduct.name} gallery`} key={image} />
                ))}
              </div>

              <div className="drawer-actions">
                <button type="button" className="primary-btn" onClick={() => openWhatsApp(activeProduct)}>
                  Ask for live demo
                  <MessageCircle size={18} />
                </button>
                <a
                  className="secondary-btn"
                  href={`https://dumbphones.co.in/product/${activeProduct.slug}/`}
                  target="_blank"
                  rel="noreferrer"
                >
                  View old product page
                  <ArrowRight size={18} />
                </a>
              </div>
            </div>
          </aside>
        </div>
      )}
    </main>
  );
}
