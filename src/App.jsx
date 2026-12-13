import React, { useMemo, useState } from "react";
import { clinic, services } from "./config";

const copy = {
  fr: {
    nav: ["Accueil", "Services", "À propos", "Galerie", "Contact"],
    eyebrow: "LE BIEN-ÊTRE DE VOTRE COMPAGNON, NOTRE PRIORITÉ",
    heroTitle: "La santé de vos animaux mérite toute notre attention.",
    heroText: "Un accompagnement vétérinaire attentif, avec douceur, écoute et professionnalisme à chaque étape de la vie de votre compagnon.",
    book: "Prendre rendez-vous", discover: "Découvrir nos services",
    trust1: "À l’écoute", trust2: "Soins attentifs", trust3: "Conseils personnalisés",
    servicesEyebrow: "NOS EXPERTISES", servicesTitle: "Des soins essentiels, au même endroit",
    servicesText: "Une prise en charge adaptée aux besoins de votre animal, dans un environnement rassurant.",
    aboutEyebrow: "À PROPOS DU CABINET", aboutTitle: "Une relation de confiance, au cœur des soins",
    aboutText: "Le Cabinet Vétérinaire du Dr Merad vous accueille pour accompagner la santé et le bien-être de vos animaux. Chaque visite est l’occasion de vous écouter, de vous conseiller et de proposer une prise en charge adaptée.",
    aboutPoint1: "Une écoute attentive de chaque propriétaire", aboutPoint2: "Des explications claires et des conseils utiles", aboutPoint3: "Un suivi adapté à chaque animal",
    galleryEyebrow: "NOTRE UNIVERS", galleryTitle: "Le cabinet en images", galleryText: "Les photos du cabinet et de nos patients seront ajoutées prochainement.",
    contactEyebrow: "NOUS CONTACTER", contactTitle: "Votre compagnon a besoin de soins ?", contactText: "Contactez le cabinet pour demander un rendez-vous ou obtenir des informations.",
    name: "Votre nom", pet: "Nom de votre animal", service: "Service souhaité", date: "Date souhaitée", message: "Votre message", send: "Envoyer la demande sur WhatsApp",
    choose: "Choisir un service", hours: "Horaires d’ouverture", location: "Localisation", social: "Suivez le cabinet",
    footer: "Tous droits réservés.", formHint: "Le formulaire prépare un message WhatsApp. L’envoi dépend de la configuration du numéro du cabinet.",
    noWhatsapp: "Le numéro WhatsApp n’est pas encore configuré. Veuillez appeler ou contacter directement le cabinet.",
    rating: "La confiance de nos clients", ratingText: "Les avis et le lien Google seront ajoutés dès réception des informations officielles.",
    map: "Ouvrir Google Maps", address: "Adresse"
  },
  ar: {
    nav: ["الرئيسية", "الخدمات", "من نحن", "معرض الصور", "اتصل بنا"],
    eyebrow: "صحة وراحة حيوانك الأليف أولويتنا",
    heroTitle: "صحة حيوانك تستحق عناية واهتماماً خاصاً.",
    heroText: "مرافقة بيطرية باهتمام ورفق واحترافية في مختلف مراحل حياة حيوانك الأليف.",
    book: "احجز موعداً", discover: "اكتشف خدماتنا",
    trust1: "إصغاء واهتمام", trust2: "رعاية دقيقة", trust3: "نصائح مخصصة",
    servicesEyebrow: "خدماتنا", servicesTitle: "رعاية بيطرية أساسية في مكان واحد",
    servicesText: "تكفل مناسب لاحتياجات حيوانك الأليف في بيئة مريحة.",
    aboutEyebrow: "حول العيادة", aboutTitle: "الثقة أساس الرعاية",
    aboutText: "يستقبلكم cabinet vétérinaire للدكتور مراد لمرافقة صحة وراحة حيواناتكم. نحرص في كل زيارة على الاستماع إليكم وتقديم النصائح والتكفل المناسب بكل حالة.",
    aboutPoint1: "الاهتمام بكل صاحب حيوان", aboutPoint2: "شرح واضح ونصائح مفيدة", aboutPoint3: "متابعة تناسب كل حيوان",
    galleryEyebrow: "عالم العيادة", galleryTitle: "العيادة بالصور", galleryText: "ستضاف صور العيادة والحيوانات لاحقاً.",
    contactEyebrow: "تواصل معنا", contactTitle: "هل يحتاج حيوانك إلى الرعاية؟", contactText: "تواصل مع العيادة لطلب موعد أو الاستفسار عن الخدمات.",
    name: "اسمك", pet: "اسم الحيوان", service: "الخدمة المطلوبة", date: "التاريخ المقترح", message: "رسالتك", send: "إرسال الطلب عبر واتساب",
    choose: "اختر الخدمة", hours: "أوقات العمل", location: "الموقع", social: "تابع العيادة",
    footer: "جميع الحقوق محفوظة.", formHint: "سيتم تجهيز رسالة واتساب. يتطلب الإرسال إعداد رقم العيادة أولاً.",
    noWhatsapp: "رقم واتساب غير مضاف حالياً. يرجى الاتصال بالعيادة مباشرة.",
    rating: "ثقة عملائنا", ratingText: "ستضاف آراء Google والرابط الرسمي عند استلام المعلومات.",
    map: "افتح الموقع على Google Maps", address: "العنوان"
  },
  en: {
    nav: ["Home", "Services", "About", "Gallery", "Contact"],
    eyebrow: "YOUR PET’S WELL-BEING IS OUR PRIORITY",
    heroTitle: "Your pet’s health deserves thoughtful care.",
    heroText: "Attentive veterinary support, delivered with kindness, listening and professionalism throughout your companion’s life.",
    book: "Book an appointment", discover: "Explore our services",
    trust1: "We listen", trust2: "Attentive care", trust3: "Personal advice",
    servicesEyebrow: "OUR EXPERTISE", servicesTitle: "Essential care, all in one place",
    servicesText: "Care tailored to your pet’s needs in a reassuring environment.",
    aboutEyebrow: "ABOUT THE CLINIC", aboutTitle: "Trust at the heart of every visit",
    aboutText: "Dr Merad’s Veterinary Clinic welcomes you to support your pets’ health and well-being. Every visit is an opportunity to listen, advise and provide care suited to your companion.",
    aboutPoint1: "Attentive listening to every owner", aboutPoint2: "Clear explanations and useful advice", aboutPoint3: "Care tailored to each pet",
    galleryEyebrow: "OUR WORLD", galleryTitle: "The clinic in pictures", galleryText: "Clinic and patient photos will be added soon.",
    contactEyebrow: "GET IN TOUCH", contactTitle: "Does your companion need care?", contactText: "Contact the clinic to request an appointment or ask for information.",
    name: "Your name", pet: "Pet’s name", service: "Service needed", date: "Preferred date", message: "Your message", send: "Send request on WhatsApp",
    choose: "Choose a service", hours: "Opening hours", location: "Location", social: "Follow the clinic",
    footer: "All rights reserved.", formHint: "The form prepares a WhatsApp message. Sending requires the clinic number to be configured.",
    noWhatsapp: "WhatsApp number has not been configured yet. Please contact the clinic directly.",
    rating: "Trusted by our clients", ratingText: "Google reviews and the official link will be added once provided.",
    map: "Open in Google Maps", address: "Address"
  }
};

function App() {
  const [lang, setLang] = useState("fr");
  const [form, setForm] = useState({ name: "", pet: "", service: "", date: "", message: "" });
  const t = copy[lang];
  const rtl = lang === "ar";
  const year = new Date().getFullYear();
  const serviceOptions = useMemo(() => services.map(s => s.title[lang]), [lang]);

  const goTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const update = (key, value) => setForm(old => ({ ...old, [key]: value }));

  function submit(e) {
    e.preventDefault();
    if (!clinic.whatsapp) {
      alert(t.noWhatsapp);
      return;
    }
    const text = [
      "Bonjour, je souhaite demander un rendez-vous.",
      `Nom: ${form.name}`, `Animal: ${form.pet}`, `Service: ${form.service}`,
      `Date souhaitée: ${form.date}`, `Message: ${form.message}`
    ].join("\n");
    window.open(`https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <div className={rtl ? "app rtl" : "app"} dir={rtl ? "rtl" : "ltr"}>
      <header className="header">
        <a className="brand" href="#home" aria-label={clinic.name}>
          <span className="brand-mark">✚</span>
          <span><b>{clinic.name}</b><small>{clinic.doctor} · {clinic.city}</small></span>
        </a>
        <nav className="desktop-nav">
          {t.nav.map((label, i) => <button key={label} onClick={() => goTo(["home","services","about","gallery","contact"][i])}>{label}</button>)}
        </nav>
        <div className="header-actions">
          <select aria-label="Language" value={lang} onChange={e => setLang(e.target.value)}>
            <option value="fr">FR</option><option value="ar">AR</option><option value="en">EN</option>
          </select>
          <button className="header-book" onClick={() => goTo("contact")}>{t.book}</button>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-bg-shape shape-one"></div><div className="hero-bg-shape shape-two"></div>
          <div className="hero-copy">
            <div className="eyebrow"><span></span>{t.eyebrow}</div>
            <h1>{t.heroTitle}</h1>
            <p>{t.heroText}</p>
            <div className="hero-buttons">
              <button className="btn-primary" onClick={() => goTo("contact")}>{t.book}<span>↗</span></button>
              <button className="btn-link" onClick={() => goTo("services")}>{t.discover} <span>→</span></button>
            </div>
            <div className="trust-row">
              <div><span>✓</span>{t.trust1}</div><div><span>✓</span>{t.trust2}</div><div><span>✓</span>{t.trust3}</div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="photo-placeholder hero-photo">
              <div className="placeholder-symbol">♡</div>
              <strong>Photo du cabinet / animal</strong>
              <small>Ajoutez votre image dans assets/images</small>
            </div>
            <div className="floating-note"><span className="note-icon">✦</span><span><b>{clinic.doctor}</b><small>Soins & bien-être animal</small></span></div>
            <div className="circle-stamp">CARE<br/>WITH<br/>LOVE</div>
          </div>
        </section>

        <section className="stats-strip">
          <div><strong>{clinic.rating}</strong><span>{t.rating}</span></div>
          <div><strong>5</strong><span>{lang === "ar" ? "خدمات رئيسية" : lang === "fr" ? "Services principaux" : "Main services"}</span></div>
          <div><strong>7/7</strong><span>{lang === "ar" ? "استقبال طوال الأسبوع" : lang === "fr" ? "Accueil toute la semaine" : "Open throughout the week"}</span></div>
        </section>

        <section className="section services-section" id="services">
          <div className="section-heading">
            <div className="eyebrow"><span></span>{t.servicesEyebrow}</div>
            <h2>{t.servicesTitle}</h2><p>{t.servicesText}</p>
          </div>
          <div className="service-grid">
            {services.map((service, i) => <article className="service-card" key={service.title.fr}>
              <div className="service-icon">{service.icon}</div><span className="service-number">0{i+1}</span>
              <h3>{service.title[lang]}</h3><p>{service.desc[lang]}</p>
              <button onClick={() => { update("service", service.title[lang]); goTo("contact"); }}>{lang === "ar" ? "طلب موعد" : lang === "fr" ? "Demander un rendez-vous" : "Request an appointment"} <span>↗</span></button>
            </article>)}
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="about-visual">
            <div className="photo-placeholder about-photo"><div className="placeholder-symbol">✚</div><strong>Photo du vétérinaire</strong><small>Portrait à ajouter</small></div>
            <div className="about-seal">DR<br/>MERAD</div>
          </div>
          <div className="about-copy">
            <div className="eyebrow"><span></span>{t.aboutEyebrow}</div><h2>{t.aboutTitle}</h2><p>{t.aboutText}</p>
            <ul><li>{t.aboutPoint1}</li><li>{t.aboutPoint2}</li><li>{t.aboutPoint3}</li></ul>
            <button className="btn-primary" onClick={() => goTo("contact")}>{t.book}<span>↗</span></button>
          </div>
        </section>

        <section className="section gallery-section" id="gallery">
          <div className="section-heading">
            <div className="eyebrow"><span></span>{t.galleryEyebrow}</div><h2>{t.galleryTitle}</h2><p>{t.galleryText}</p>
          </div>
          <div className="gallery-grid">
            {["Photo de la réception","Photo d’un animal","Photo de la salle de soins"].map((label,i) => <div className={`photo-placeholder gallery-photo gallery-${i+1}`} key={label}><div className="placeholder-symbol">{["⌂","♡","✚"][i]}</div><strong>{label}</strong><small>Image à ajouter</small></div>)}
          </div>
        </section>

        <section className="review-band">
          <div className="review-stars">★★★★★</div>
          <h2>{t.rating}</h2><p>{t.ratingText}</p>
          {clinic.googleReviews && <a href={clinic.googleReviews} target="_blank" rel="noreferrer">{lang === "ar" ? "اقرأ آراء العملاء" : "Voir les avis Google"} ↗</a>}
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-copy">
            <div className="eyebrow"><span></span>{t.contactEyebrow}</div><h2>{t.contactTitle}</h2><p>{t.contactText}</p>
            <div className="contact-info">
              <div className="contact-item"><span className="contact-icon">◷</span><div><b>{t.hours}</b>{clinic.hours.map(h => <small key={h.day}>{h.day}: {h.time}</small>)}</div></div>
              <div className="contact-item"><span className="contact-icon">⌖</span><div><b>{t.location}</b><small>{clinic.address}</small>{clinic.maps && <a href={clinic.maps} target="_blank" rel="noreferrer">{t.map} ↗</a>}</div></div>
              <div className="contact-item"><span className="contact-icon">◎</span><div><b>{t.social}</b><div className="social-links">{clinic.facebook && <a href={clinic.facebook} target="_blank" rel="noreferrer">Facebook</a>}{clinic.instagram && <a href={clinic.instagram} target="_blank" rel="noreferrer">Instagram</a>}{!clinic.facebook && !clinic.instagram && <small>Liens à ajouter</small>}</div></div></div>
            </div>
          </div>
          <form className="booking-form" onSubmit={submit}>
            <h3>{t.book}</h3>
            <div className="form-row"><label>{t.name}<input required value={form.name} onChange={e => update("name",e.target.value)} placeholder=" " /></label><label>{t.pet}<input value={form.pet} onChange={e => update("pet",e.target.value)} placeholder=" " /></label></div>
            <div className="form-row"><label>{t.service}<select value={form.service} onChange={e => update("service",e.target.value)} required><option value="">{t.choose}</option>{serviceOptions.map(s => <option key={s}>{s}</option>)}</select></label><label>{t.date}<input type="date" value={form.date} onChange={e => update("date",e.target.value)} /></label></div>
            <label>{t.message}<textarea rows="4" value={form.message} onChange={e => update("message",e.target.value)} /></label>
            <button className="btn-primary submit-btn" type="submit">{t.send}<span>↗</span></button>
            <small className="form-hint">{t.formHint}</small>
          </form>
        </section>
      </main>

      <footer className="footer">
        <a className="brand footer-brand" href="#home"><span className="brand-mark">✚</span><span><b>{clinic.name}</b><small>{clinic.doctor} · {clinic.city}</small></span></a>
        <p>© {year} {clinic.name}. {t.footer}</p>
        <button onClick={() => goTo("home")}>↑</button>
      </footer>
    </div>
  );
}

export default App;
