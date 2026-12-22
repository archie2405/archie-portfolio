import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight, BriefcaseBusiness, Clapperboard, LayoutTemplate,
  Maximize2, Megaphone, Palette, Play, Presentation, Sparkles, WandSparkles, X,
} from "lucide-react";

const capabilityGroups = [
  {
    icon: Palette,
    title: "Canva Pro & graphic design",
    text: "Scroll-stopping visuals with a clear brand voice.",
    items: ["Instagram posts & carousels", "Posters, banners & invitations", "Flyers, brochures & infographics", "Thumbnails, resumes & portfolio layouts", "Brand kits, social templates & animated graphics", "Photo editing & custom layouts"],
    color: "#EC4899",
  },
  {
    icon: Clapperboard,
    title: "Professional video editing",
    text: "Fast, platform-ready edits that hold attention.",
    items: ["Reels, Shorts & promotional edits", "Event and celebration highlight videos", "Cinematic cuts, transitions & effects", "Text animation, motion graphics & captions", "Music-sync, voice-over & format resizing", "Intros, outros & animated promos"],
    color: "#22D3EE",
  },
  {
    icon: Megaphone,
    title: "Social media marketing",
    text: "Creative direction backed by content planning.",
    items: ["Account management & content calendars", "Caption writing & hashtag research", "Creative campaign planning", "Audience engagement & brand awareness", "Competitor research & performance tracking", "Growth-focused content strategy"],
    color: "#A78BFA",
  },
  {
    icon: Sparkles,
    title: "Digital marketing basics",
    text: "The foundations behind useful, measurable campaigns.",
    items: ["SEO and keyword research basics", "Content and email marketing basics", "Marketing funnels & lead generation", "Digital campaign planning", "On-page SEO basics", "Performance analysis"],
    color: "#F59E0B",
  },
];

const services = [
  { icon: LayoutTemplate, title: "Social media design packages", detail: "Posts, carousels, templates and campaign creatives designed as one cohesive feed.", deliverables: "Post set · Carousel · Captions direction" },
  { icon: Palette, title: "Canva Pro design services", detail: "Polished posters, banners, invitations, flyers and everyday brand visuals.", deliverables: "Custom design · Editable Canva file · Export kit" },
  { icon: Play, title: "Video editing packages", detail: "Short-form edits with captions, music synchronization, transitions and format-ready exports.", deliverables: "Edited video · Captions · Social exports" },
  { icon: BriefcaseBusiness, title: "Business branding creatives", detail: "Visual identity touchpoints for launches, promotions and professional communication.", deliverables: "Brand visuals · Promo assets · Content direction" },
  { icon: Presentation, title: "Presentation & pitch design", detail: "Clear, modern slides that turn information into a confident story.", deliverables: "Slide design · Visual hierarchy · Ready-to-present deck" },
  { icon: Megaphone, title: "Content & campaign support", detail: "Content planning and creative ideas for consistent social media communication.", deliverables: "Content calendar · Creative concepts · Campaign assets" },
];

const filters = ["All", "Canva design", "Campaign", "Video", "Branding"];
const creativeAsset = (file) => `${import.meta.env.BASE_URL}creative/${file}`;
const galleryItems = [
  { category: "Canva design", title: "Food collage carousel", format: "Instagram carousel design", image: creativeAsset("food-collage-carousel.png"), accent: "#EC4899" },
  { category: "Campaign", title: "Secure the Future", format: "Cybersecurity summit poster", image: creativeAsset("secure-the-future.png"), accent: "#22D3EE" },
  { category: "Video", title: "Creative reel", format: "Short-form video edit", video: creativeAsset("creative-reel.mp4"), accent: "#A78BFA" },
  { category: "Branding", title: "Ember & Olive", format: "Restaurant promotional poster", image: creativeAsset("ember-olive-poster.png"), accent: "#F59E0B" },
  { category: "Canva design", title: "CyberKavach recruitment", format: "Cyber club campaign poster", image: creativeAsset("cyberkavach-interview.png"), accent: "#60A5FA" },
  { category: "Branding", title: "Afterglow", format: "Concept social poster", image: creativeAsset("social-poster-pack/Afterglow.png"), accent: "#FB7185" },
  { category: "Canva design", title: "Solea Skin", format: "Concept social poster", image: creativeAsset("social-poster-pack/Solea Skin.png"), accent: "#F9A8D4" },
  { category: "Campaign", title: "Forme Living", format: "Concept social poster", image: creativeAsset("social-poster-pack/Forme Living.png"), accent: "#67E8F9" },
  { category: "Branding", title: "Ember Olive collection", format: "Concept social poster", image: creativeAsset("social-poster-pack/Ember Olive.png"), accent: "#FBBF24" },
];

export default function CreativeStudio() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedItem, setSelectedItem] = useState(null);
  const visibleGallery = activeFilter === "All" ? galleryItems : galleryItems.filter((item) => item.category === activeFilter);

  return (
    <>
    <section id="creative-studio" className="section-padding" style={{ position: "relative", zIndex: 10 }}>
      <div style={{ maxWidth: 1180, margin: "0 auto" }}>
        <motion.div initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.65 }} style={{ maxWidth: 760, marginBottom: "3.25rem" }}>
          <span style={{ color: "#F9A8D4", fontSize: "0.75rem", letterSpacing: "0.2em", textTransform: "uppercase" }}>Creative studio — 06</span>
          <h2 className="creative-title">Designs that make people <span>stop, feel, and act.</span></h2>
          <p className="creative-lead">A visual toolkit for brands, events, creators, and growing communities—from Canva visuals to video edits and content-led campaigns.</p>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 250px), 1fr))", gap: "1rem" }}>
          {capabilityGroups.map((group, index) => {
            const Icon = group.icon;
            return <motion.article key={group.title} initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, delay: index * 0.08 }} whileHover={{ y: -7 }} className="creative-capability" style={{ "--creative-accent": group.color }}>
              <div className="creative-icon"><Icon size={22} /></div>
              <h3>{group.title}</h3><p>{group.text}</p>
              <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </motion.article>;
          })}
        </div>

        <div className="creative-tools" style={{ marginTop: "1rem" }}>
          <WandSparkles size={19} color="#F9A8D4" />
          <span>Creative workflow</span>
          {["Canva Pro", "UI/UX Design", "Video Editing", "Content Creation", "Digital Marketing", "ChatGPT for ideation"].map((tool) => <b key={tool}>{tool}</b>)}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", alignItems: "end", flexWrap: "wrap", marginTop: "7rem", marginBottom: "2rem" }}>
          <div><span style={{ color: "#67E8F9", fontSize: "0.75rem", letterSpacing: "0.18em", textTransform: "uppercase" }}>Freelance services</span><h2 className="creative-subtitle">Bring the brief. I’ll build the visual system.</h2></div>
          <a href="#contact" className="btn-outline"><span>Hire me</span><ArrowUpRight size={16} /></a>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 310px), 1fr))", gap: "1rem" }}>
          {services.map((service, index) => { const Icon = service.icon; return <motion.article key={service.title} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.06 }} className="creative-service">
            <Icon size={20} color="#C4B5FD" /><h3>{service.title}</h3><p>{service.detail}</p><div>{service.deliverables}</div><a href="#contact">View my work <ArrowUpRight size={14} /></a>
          </motion.article>; })}
        </div>

        <div style={{ marginTop: "7rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem", alignItems: "end", flexWrap: "wrap", marginBottom: "1.5rem" }}>
            <div><span style={{ color: "#F9A8D4", fontSize: "0.75rem", letterSpacing: "0.18em", textTransform: "uppercase" }}>Selected creative work</span><h2 className="creative-subtitle">The gallery is ready for your work.</h2></div>
            <div className="creative-filter" role="tablist" aria-label="Creative work categories">{filters.map((filter) => <button key={filter} type="button" onClick={() => setActiveFilter(filter)} aria-pressed={activeFilter === filter}>{filter}</button>)}</div>
          </div>
          <div className="creative-gallery">
            {visibleGallery.map((item, index) => <motion.article key={item.title} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.35, delay: index * 0.04 }} className="creative-gallery-tile" role="button" tabIndex={0} onClick={() => setSelectedItem(item)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") setSelectedItem(item); }} aria-label={`Open ${item.title} in full view`} style={{ "--tile-accent": item.accent, backgroundImage: item.image ? `url("${item.image}")` : undefined }}>
              {item.video && <video className="creative-gallery-media" src={item.video} autoPlay muted loop playsInline preload="metadata" aria-label={`${item.title} preview`} />}
              <div className="creative-gallery-overlay"><span>{item.category}</span><h3>{item.title}</h3><p>{item.format}</p><i aria-hidden="true"><Maximize2 size={18} /></i></div>
            </motion.article>)}
          </div>
          <p className="creative-gallery-quote">“A good design catches the eye. A great one keeps the story alive.”</p>
        </div>
      </div>
    </section>
    <AnimatePresence>
      {selectedItem && <motion.div className="creative-lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedItem(null)} role="dialog" aria-modal="true" aria-label={`${selectedItem.title} full preview`}>
        <motion.div className="creative-lightbox-content" initial={{ opacity: 0, scale: 0.96, y: 18 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96, y: 18 }} transition={{ duration: 0.24 }} onClick={(event) => event.stopPropagation()}>
          <button className="creative-lightbox-close" type="button" onClick={() => setSelectedItem(null)} aria-label="Close full preview"><X size={20} /></button>
          <div className="creative-lightbox-media">{selectedItem.video ? <video src={selectedItem.video} controls autoPlay playsInline /> : <img src={selectedItem.image} alt={selectedItem.title} />}</div>
          <div className="creative-lightbox-caption"><span>{selectedItem.category}</span><h3>{selectedItem.title}</h3><p>{selectedItem.format}</p></div>
        </motion.div>
      </motion.div>}
    </AnimatePresence>
    </>
  );
}
