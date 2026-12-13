// Remplacez les valeurs vides par les vrais liens/coordonnées de la clinique.
// Pour WhatsApp, utilisez le numéro international sans + ni espaces (ex: 213XXXXXXXXX).
export const clinic = {
  name: "Cabinet Vétérinaire",
  doctor: "Dr Merad",
  city: "Batna, Algérie",
  address: "Batna, Algérie",
  phone: "",
  whatsapp: "",
  facebook: "",
  instagram: "",
  maps: "",
  googleReviews: "",
  rating: "4.1+",
  hours: [
    { day: "Dimanche – Jeudi", time: "08:30 – 20:00" },
    { day: "Vendredi", time: "10:00 – 18:00" },
    { day: "Samedi", time: "08:30 – 20:00" }
  ]
};

export const services = [
  { icon: "✚", title: { fr: "Consultation", ar: "الفحص الطبي", en: "Consultation" }, desc: { fr: "Examen clinique et suivi de la santé de votre animal.", ar: "فحص سريري ومتابعة الحالة الصحية لحيوانك.", en: "Clinical examination and ongoing health care." } },
  { icon: "♡", title: { fr: "Vaccination", ar: "التلقيح", en: "Vaccination" }, desc: { fr: "Prévention et calendrier vaccinal adapté.", ar: "الوقاية وبرنامج تلقيح مناسب لحيوانك.", en: "Prevention and a vaccination schedule tailored to your pet." } },
  { icon: "＋", title: { fr: "Chirurgie", ar: "الجراحة", en: "Surgery" }, desc: { fr: "Prise en charge chirurgicale selon les besoins.", ar: "رعاية جراحية حسب احتياجات الحالة.", en: "Surgical care according to your pet’s needs." } },
  { icon: "✿", title: { fr: "Stérilisation", ar: "التعقيم", en: "Sterilization" }, desc: { fr: "Conseils et accompagnement avant et après l’intervention.", ar: "نصائح ومرافقة قبل وبعد العملية.", en: "Guidance and support before and after the procedure." } },
  { icon: "✧", title: { fr: "Toilettage", ar: "العناية والنظافة", en: "Grooming" }, desc: { fr: "Soins d’hygiène et entretien du pelage.", ar: "العناية بالنظافة والفراء.", en: "Hygiene care and coat maintenance." } }
];
