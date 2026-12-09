import {
  BlogPostItem,
  BusinessInfo,
  BrandTheme,
  DoctorProfile,
  FaqItem,
  GoogleReviewsMeta,
  NavItem,
  ServiceItem,
  TestimonialItem,
} from "./types";

export const DEFAULT_BUSINESS_INFO: BusinessInfo = {
  name: "Dr. Venky's Animal Hospital",
  legal_name: "DR. VENKYS ANIMAL HOSPITAL",
  tagline: "24/7 Compassionate Veterinary & Surgical Excellence in Hyderabad",
  phone_display: "078988 87888",
  phone_href: "+917898887888",
  whatsapp_number: "917898887888",
  email: "info@drvenkysanimalhospital.com",
  operating_hours: "Open 24 Hours · 7 Days a Week",
  operational_address:
    "Above Dwaraka Honda Showroom, Sun City, Hydershakote, Bandlaguda Jagir, Hyderabad, Telangana 500091, India",
  registered_address:
    "58/p, Himagirinagar, Gandhamguda, Gandipet, Gandipet Mandal, K.V. Rangareddy, Telangana 500091, India",
  map_embed_url:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3808.13782578282!2d78.3943725!3d17.3632828!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb97d3ea93e86b%3A0x9c94864d0aef6a5b!2sDR.VENKYS%20PET%20CLINIC!5e0!3m2!1sen!2sin!4v1737352619060!5m2!1sen!2sin",
  map_directions_url:
    "https://www.google.com/maps/dir/?api=1&destination=17.3632828,78.3943725",
  instagram_url: "https://www.instagram.com/drvenkysanimalhospital/",
  instagram_handle: "@drvenkysanimalhospital",
  youtube_url: "https://www.youtube.com/@DrVenkysAnimalHospital",
  pet_store_url: "https://drvenkyspetstore.com",
};

export const DEFAULT_BRAND_THEME: BrandTheme = {
  logo_url: "/images/brand/logo-full.jpg",
  emblem_url: "/images/brand/favicon-emblem.png",
  primary_emerald: "#169A00",
  primary_blue: "#0077C8",
  accent_orange: "#F97316",
};

export const DEFAULT_GOOGLE_REVIEWS: GoogleReviewsMeta = {
  rating: 4.4,
  total_reviews: 275,
  profile_url:
    "https://www.google.com/maps/search/?api=1&query=DR.VENKYS+PET+CLINIC+Sun+City+Hyderabad",
  source_label: "Google Business Profile",
};

export const DEFAULT_HEADER_NAV: NavItem[] = [
  { id: "nav-1", location: "header", label: "Home", href: "/", display_order: 1 },
  {
    id: "nav-2",
    location: "header",
    label: "Services",
    href: "/services",
    display_order: 2,
  },
  {
    id: "nav-3",
    location: "header",
    label: "24/7 Emergency",
    href: "/emergency-veterinary-care",
    display_order: 3,
  },
  {
    id: "nav-4",
    location: "header",
    label: "Diagnostics",
    href: "/diagnostic-services",
    display_order: 4,
  },
  {
    id: "nav-5",
    location: "header",
    label: "Our Doctors",
    href: "/doctors",
    display_order: 5,
  },
  {
    id: "nav-6",
    location: "header",
    label: "Pet Care Blog",
    href: "/blog",
    display_order: 6,
  },
  {
    id: "nav-7",
    location: "header",
    label: "Contact",
    href: "/contact-us",
    display_order: 7,
  },
];

export const DEFAULT_FOOTER_SERVICES_NAV: NavItem[] = [
  {
    id: "fs-1",
    location: "footer_services",
    label: "24/7 Emergency Care",
    href: "/emergency-veterinary-care",
    display_order: 1,
  },
  {
    id: "fs-2",
    location: "footer_services",
    label: "Veterinary Surgery",
    href: "/veterinary-surgery",
    display_order: 2,
  },
  {
    id: "fs-3",
    location: "footer_services",
    label: "Orthopaedic Surgery",
    href: "/orthopaedic-surgery",
    display_order: 3,
  },
  {
    id: "fs-4",
    location: "footer_services",
    label: "Soft Tissue Surgery",
    href: "/soft-tissue-surgery",
    display_order: 4,
  },
  {
    id: "fs-5",
    location: "footer_services",
    label: "Digital X-Ray & Ultrasound",
    href: "/diagnostic-services",
    display_order: 5,
  },
  {
    id: "fs-6",
    location: "footer_services",
    label: "Vaccination & Wellness",
    href: "/vaccination",
    display_order: 6,
  },
  {
    id: "fs-7",
    location: "footer_services",
    label: "Inpatient ICU & Ward",
    href: "/inpatient-hospitalisation",
    display_order: 7,
  },
];

export const DEFAULT_FOOTER_QUICK_NAV: NavItem[] = [
  {
    id: "fq-1",
    location: "footer_quick_links",
    label: "About Us",
    href: "/about-us",
    display_order: 1,
  },
  {
    id: "fq-2",
    location: "footer_quick_links",
    label: "Our Veterinary Team",
    href: "/doctors",
    display_order: 2,
  },
  {
    id: "fq-3",
    location: "footer_quick_links",
    label: "Book Appointment",
    href: "/book-appointment",
    display_order: 3,
  },
  {
    id: "fq-4",
    location: "footer_quick_links",
    label: "Pet Parent Portal",
    href: "/portal",
    display_order: 4,
  },
  {
    id: "fq-5",
    location: "footer_quick_links",
    label: "FAQs",
    href: "/faqs",
    display_order: 5,
  },
  {
    id: "fq-6",
    location: "footer_quick_links",
    label: "Privacy Policy",
    href: "/privacy-policy",
    display_order: 6,
  },
  {
    id: "fq-7",
    location: "footer_quick_links",
    label: "Terms & Conditions",
    href: "/terms-and-conditions",
    display_order: 7,
  },
];

export const DEFAULT_DOCTORS: DoctorProfile[] = [
  {
    id: "doc-venky",
    slug: "dr-venkatesh-venky",
    name: "Dr. Venkatesh (Dr. Venky)",
    title: "Chief Veterinary Surgeon & Radiologist",
    qualifications: "BVSc & AH, MVSc (Veterinary Surgery & Radiology)",
    specialization:
      "Orthopaedic Surgery, Soft Tissue Surgery & Diagnostic Radiology",
    experience_years: 10,
    bio: "Dr. Venkatesh is the founder and lead veterinary surgeon at Dr. Venky's Animal Hospital in Sun City, Bandlaguda Jagir, Hyderabad. Holding a Master's degree (MVSc) in Veterinary Surgery & Radiology, he specialises in emergency trauma stabilisation, complex orthopaedic fracture repair, soft tissue surgery, and point-of-care digital radiography and ultrasonography.",
    photo_url: "/images/doctors/dr-venky.jpg",
    languages: ["English", "Telugu", "Hindi"],
    consultation_fee: 500,
    is_available_emergency: true,
    is_active: true,
    display_order: 1,
    seo_title:
      "Dr. Venkatesh (MVSc Surgery & Radiology) | Dr. Venky's Animal Hospital",
    seo_description:
      "Meet Dr. Venkatesh (Dr. Venky), MVSc in Veterinary Surgery & Radiology in Sun City, Hyderabad. Specialist in pet orthopaedic surgery, soft tissue surgery & diagnostics.",
  },
];

export const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: "srv-emergency",
    slug: "emergency-veterinary-care",
    title: "24/7 Emergency Veterinary Care",
    category: "emergency",
    short_description:
      "Round-the-clock trauma stabilisation, poisoning antidotes, oxygen therapy, and critical care in Sun City, Hyderabad.",
    direct_answer:
      "Dr. Venky's Animal Hospital provides 24/7 emergency veterinary care in Sun City, Hydershakote, and Bandlaguda Jagir, Hyderabad. Call 078988 87888 immediately for road traffic accidents, toxin ingestion, breathing distress, seizures, or sudden collapse.",
    full_content:
      "Veterinary emergencies rarely wait for clinic hours. Our Sun City hospital operates 24 hours a day, 7 days a week with rapid triage, intravenous fluid resuscitation, oxygen supplementation, pain management, and immediate access to in-house Digital X-Ray, Ultrasound, and blood panels so critical decisions happen in minutes.",
    key_procedures: [
      "Road traffic accident & trauma stabilisation",
      "Toxin & chocolate/xylitol/rat-bait poisoning management",
      "Acute respiratory distress & oxygen therapy",
      "Gastric dilatation-volvulus (GDV / bloat) emergency intervention",
      "Seizure control & heatstroke cooling protocols",
      "Emergency C-section & dystocia management",
    ],
    faqs: [
      {
        question: "Should I book online or call during a pet emergency?",
        answer:
          "Always call 078988 87888 immediately for emergencies so our triage team can prepare oxygen, IV fluids, and surgical readiness before you arrive.",
      },
      {
        question: "What are the signs my pet needs emergency veterinary care?",
        answer:
          "Difficulty breathing, pale or blue gums, repeated vomiting/diarrhoea, inability to stand, active bleeding, seizures, swollen abdomen, or suspected poison ingestion require immediate emergency care.",
      },
    ],
    icon_name: "Siren",
    is_emergency_priority: true,
    is_featured: true,
    seo_title: "24/7 Emergency Vet in Hyderabad | Dr. Venky's Animal Hospital",
    seo_description:
      "Open 24 hours in Sun City, Bandlaguda Jagir, Hyderabad. Immediate veterinary trauma, poisoning, oxygen therapy & emergency surgery. Call 078988 87888.",
  },
  {
    id: "srv-surgery",
    slug: "veterinary-surgery",
    title: "Veterinary Surgery",
    category: "surgery",
    short_description:
      "Sterile operation theatre led by MVSc Surgery & Radiology expertise with pre-anaesthetic blood screening and multiparameter monitoring.",
    direct_answer:
      "Dr. Venky's Animal Hospital performs safe, protocol-driven veterinary surgeries in Hyderabad, including spay/neuter, soft tissue, and orthopaedic procedures under continuous multiparameter anaesthetic monitoring.",
    full_content:
      "Every surgical patient undergoes pre-operative blood work and imaging assessment to tailor anaesthesia safely. Our sterile operation theatre is equipped with multiparameter vitals monitoring (ECG, SpO2, NIBP, temperature) and dedicated post-operative recovery supervision.",
    key_procedures: [
      "Pre-anaesthetic organ function & CBC screening",
      "Spay (ovariohysterectomy) & neuter (orchidectomy)",
      "Oncological mass & tumour excisions",
      "Wound reconstruction & laceration repair",
      "Post-operative pain management & ICU monitoring",
    ],
    faqs: [
      {
        question: "Does my pet need fasting before surgery?",
        answer:
          "Most elective surgeries require 8–12 hours of food fasting (water is usually permitted until 2 hours prior). Our surgical team confirms exact instructions for your pet's age and condition.",
      },
    ],
    icon_name: "Scissors",
    is_featured: true,
    seo_title: "Dog & Cat Surgery in Hyderabad | Dr. Venky's Animal Hospital",
    seo_description:
      "Trusted veterinary surgery in Sun City, Hyderabad led by MVSc Surgeon Dr. Venkatesh. Safe anaesthesia, spay/neuter, soft tissue & orthopaedic care.",
  },
  {
    id: "srv-ortho",
    slug: "orthopaedic-surgery",
    title: "Orthopaedic Surgery",
    category: "surgery",
    short_description:
      "Fracture pinning, bone plating, luxating patella, and cruciate ligament care backed by in-house Digital X-Ray.",
    direct_answer:
      "Veterinary orthopaedic surgery repairs fractures, joint dislocations, and ligament injuries in dogs and cats using internal fixation (plates, pins, screws) guided by digital radiography.",
    full_content:
      "Led by Dr. Venkatesh (MVSc Surgery & Radiology), our orthopaedic unit handles trauma fractures, pelvic injuries, femoral head ostectomy (FHO), and patellar luxation. Having digital X-ray in-house allows immediate pre-surgical planning and post-operative alignment verification.",
    key_procedures: [
      "Long-bone fracture repair (bone plating & intramedullary pinning)",
      "Femoral Head & Neck Ostectomy (FHO)",
      "Patellar luxation & joint stabilisation",
      "Hip & elbow dysplasia radiographic evaluation",
      "Splinting, casting & post-op physiotherapy guidance",
    ],
    faqs: [
      {
        question: "How long does a dog take to recover from fracture surgery?",
        answer:
          "Most dogs begin bearing light weight within 1–2 weeks, with bone healing typically assessed via follow-up X-rays at 4–8 weeks depending on age and fracture type.",
      },
    ],
    icon_name: "Bone",
    is_featured: true,
    seo_title:
      "Orthopaedic Veterinary Surgery in Hyderabad | Dr. Venky's Animal Hospital",
    seo_description:
      "Specialist pet orthopaedic surgery in Hyderabad: fracture plating, pinning, FHO & joint care with in-house digital X-ray by MVSc Surgeon Dr. Venky.",
  },
  {
    id: "srv-soft-tissue",
    slug: "soft-tissue-surgery",
    title: "Soft Tissue Surgery",
    category: "surgery",
    short_description:
      "Pyometra, gastrointestinal foreign body removal, bladder stones, hernia repair, and emergency Caesarean sections.",
    direct_answer:
      "Soft tissue veterinary surgery covers internal abdominal, thoracic, urogenital, and reconstructive procedures such as pyometra surgery, foreign body retrieval, and cystotomy.",
    full_content:
      "Our surgical team performs life-saving and elective soft tissue procedures with meticulous haemostasis, sterile technique, and ultrasound-guided pre-operative diagnostics.",
    key_procedures: [
      "Pyometra (infected uterus) emergency surgery",
      "Gastrointestinal foreign body removal (enterotomy/gastrotomy)",
      "Bladder stone removal (cystotomy)",
      "Umbilical, inguinal & diaphragmatic hernia repair",
      "Caesarean section (C-section) & mammary tumour removal",
    ],
    faqs: [
      {
        question: "Is pyometra an emergency in female dogs?",
        answer:
          "Yes. Pyometra is a life-threatening uterine infection that requires urgent ultrasound confirmation and surgical intervention.",
      },
    ],
    icon_name: "HeartPulse",
    is_featured: false,
    seo_title:
      "Pet Soft Tissue Surgery in Hyderabad | Dr. Venky's Animal Hospital",
    seo_description:
      "Expert soft tissue surgery for dogs and cats in Hyderabad: pyometra, foreign body removal, cystotomy, hernia repair & C-sections.",
  },
  {
    id: "srv-vaccination",
    slug: "vaccination",
    title: "Pet Vaccination & Immunisation",
    category: "wellness",
    short_description:
      "Core & non-core puppy, dog, kitten, and cat vaccination schedules with digital reminders in the Pet Parent Portal.",
    direct_answer:
      "Puppies and kittens start core vaccinations at 6–8 weeks of age with boosters every 3–4 weeks until 16 weeks, followed by annual or triennial boosters as advised by your veterinarian.",
    full_content:
      "We maintain strict cold-chain vaccine storage and provide complete immunisation records inside your Pet Parent Portal with automated upcoming booster reminders. Core vaccines protect against Rabies, Parvovirus, Distemper, Adenovirus, Leptospirosis, and Feline Panleukopenia/Calicivirus/Herpesvirus.",
    key_procedures: [
      "Puppy 7-in-1 / 9-in-1 (DHPPiL) & Anti-Rabies schedule",
      "Kitten Tricat (FVRCP) & Anti-Rabies schedule",
      "Kennel Cough (Bordetella) & Canine Coronavirus",
      "Deworming & tick/flea preventive planning",
      "Microchipping & Travel Health Certificates",
    ],
    faqs: [
      {
        question: "When should dogs receive vaccinations?",
        answer:
          "Puppies begin at 6–8 weeks, receive boosters at 10–12 and 14–16 weeks (including Anti-Rabies around 12–16 weeks), and return for annual wellness boosters.",
      },
      {
        question: "How often should cats be vaccinated?",
        answer:
          "Kittens receive FVRCP boosters starting at 8 weeks until 16 weeks plus Anti-Rabies, followed by annual or veterinarian-scheduled boosters.",
      },
    ],
    icon_name: "Syringe",
    is_featured: true,
    seo_title:
      "Dog & Cat Vaccination in Hyderabad | Dr. Venky's Animal Hospital",
    seo_description:
      "Cold-chain verified dog, puppy, cat & kitten vaccinations in Sun City, Bandlaguda, Hyderabad with digital reminders and health certificates.",
  },
  {
    id: "srv-grooming",
    slug: "pet-grooming",
    title: "Veterinary Pet Grooming",
    category: "grooming",
    short_description:
      "Hygienic medicated baths, tick & flea dips, breed-specific trims, nail clipping, and ear cleaning under veterinary oversight.",
    direct_answer:
      "Our veterinary-supervised grooming studio provides stress-free medicated baths, tick/flea treatments, sanitary trims, nail clipping, and coat conditioning for dogs and cats.",
    full_content:
      "Unlike standalone salons, grooming at Dr. Venky's Animal Hospital is backed by veterinary oversight—ideal for senior pets, anxious pets, or dogs and cats with skin allergies, hotspots, or tick infestations.",
    key_procedures: [
      "Medicated antifungal & antibacterial baths",
      "Tick & flea bath with safe dermatological shampoos",
      "Full coat styling & de-shedding sessions",
      "Nail trimming, paw pad care & sanitary hygiene",
      "Gentle ear cleaning & anal gland expression",
    ],
    faqs: [
      {
        question: "Do you groom aggressive or anxious dogs?",
        answer:
          "Yes, we use calm handling techniques and veterinary guidance to ensure safe, low-stress grooming.",
      },
    ],
    icon_name: "Sparkles",
    is_featured: false,
    seo_title:
      "Pet Grooming in Sun City & Bandlaguda Hyderabad | Dr. Venky's",
    seo_description:
      "Veterinary-supervised dog and cat grooming, medicated tick baths, hair trimming & nail care in Sun City, Hyderabad.",
  },
  {
    id: "srv-dental",
    slug: "dental-care",
    title: "Pet Dental Care & Scaling",
    category: "wellness",
    short_description:
      "Ultrasonic dental scaling, polishing, periodontal treatment, and tooth extractions for dogs and cats.",
    direct_answer:
      "Professional veterinary dental care prevents painful periodontal disease, tooth loss, and systemic kidney or heart infections caused by oral bacteria.",
    full_content:
      "Bad breath, tartar buildup, and red gums are early signs of dental disease. We perform thorough oral examinations, ultrasonic scaling and polishing, and necessary extractions with appropriate pain control.",
    key_procedures: [
      "Comprehensive oral & periodontal assessment",
      "Ultrasonic scaling & enamel polishing",
      "Fractured or infected tooth extractions",
      "Gingivitis & stomatitis medical management",
      "Home dental hygiene guidance",
    ],
    faqs: [
      {
        question: "How do I know if my dog needs dental scaling?",
        answer:
          "Persistent bad breath, yellow-brown tartar on back teeth, drooling, or reluctance to chew hard kibble are common signs.",
      },
    ],
    icon_name: "Smile",
    is_featured: false,
    seo_title: "Pet Dental Care & Cleaning Hyderabad | Dr. Venky's Animal Hospital",
    seo_description:
      "Dog and cat dental scaling, polishing, and oral surgery in Sun City, Hyderabad. Prevent gum disease and keep your pet pain-free.",
  },
  {
    id: "srv-diagnostics",
    slug: "diagnostic-services",
    title: "Diagnostic Services",
    category: "diagnostics",
    short_description:
      "Complete in-house pet diagnostic centre: Digital X-Ray, Ultrasound, Haematology, Biochemistry & Microscopy.",
    direct_answer:
      "Dr. Venky's Animal Hospital operates a full in-house pet diagnostic centre in Hyderabad offering Digital X-Ray, Ultrasound Scanning, Blood Tests, and Laboratory Pathology with rapid same-visit results.",
    full_content:
      "Accurate treatment starts with accurate diagnosis. By housing Digital Radiography, Ultrasonography, and Automated Blood Analysers under one roof, we eliminate delays—especially during 24/7 emergencies—and upload every report directly to your Pet Parent Portal.",
    key_procedures: [
      "Digital Radiography (X-Ray)",
      "Abdominal & Pregnancy Ultrasound",
      "Automated CBC & Serum Biochemistry",
      "Rapid Infectious Disease Screening (Parvo, Tick Fever, Ehrlichia)",
      "Urine, Faecal & Skin Scraping Microscopy",
    ],
    faqs: [
      {
        question: "What diagnostic tests are available for pets?",
        answer:
          "We offer in-house Digital X-Ray, Ultrasound scanning, Complete Blood Count (CBC), Liver & Kidney function tests, tick fever panels, urinalysis, and skin cytology.",
      },
    ],
    icon_name: "Microscope",
    is_featured: true,
    seo_title:
      "Pet Diagnostic Centre in Hyderabad | Dr. Venky's Animal Hospital",
    seo_description:
      "In-house pet diagnostics in Sun City, Hyderabad: Digital X-Ray, Ultrasound, Blood Tests & Veterinary Lab with fast results.",
  },
  {
    id: "srv-blood",
    slug: "blood-tests",
    title: "Pet Blood Tests & Panels",
    category: "diagnostics",
    short_description:
      "Rapid CBC, Liver & Kidney profiles, Tick Fever PCR/rapid kits, Electrolytes, and Pre-anaesthetic screening.",
    direct_answer:
      "In-house veterinary blood tests provide Complete Blood Count (CBC), Liver (LFT), Kidney (KFT), blood sugar, and tick-borne disease results within minutes.",
    full_content:
      "Whether your pet has a fever, lethargy, or is scheduled for surgery, our automated haematology and biochemistry analysers deliver fast, reliable blood work so treatment begins without waiting days for external labs.",
    key_procedures: [
      "Complete Blood Count (CBC) for anaemia, infection & platelets",
      "Kidney Function Test (BUN, Creatinine, SDMA)",
      "Liver Function Test (ALT, AST, ALP, Bilirubin)",
      "Tick Fever Screening (Babesia, Ehrlichia, Anaplasma)",
      "Blood Glucose & Electrolyte Panels",
    ],
    faqs: [
      {
        question: "How long do pet blood test results take?",
        answer:
          "Routine in-house CBC and biochemistry panels are typically ready in 20–45 minutes, and reports are shared in your Pet Parent Portal.",
      },
    ],
    icon_name: "Droplets",
    is_featured: false,
    seo_title: "Pet Blood Tests & Tick Fever Lab in Hyderabad | Dr. Venky's",
    seo_description:
      "Fast in-house dog and cat blood tests in Hyderabad: CBC, LFT, KFT, Tick Fever & pre-surgery screening at Dr. Venky's Animal Hospital.",
  },
  {
    id: "srv-xray",
    slug: "digital-x-ray",
    title: "Digital X-Ray (Radiography)",
    category: "diagnostics",
    short_description:
      "High-definition veterinary digital radiography for fractures, chest/lung evaluation, foreign bodies, and joint dysplasia.",
    direct_answer:
      "Digital X-Ray provides high-resolution, low-radiation imaging in seconds to diagnose bone fractures, thoracic conditions, swallowed foreign objects, and bladder stones.",
    full_content:
      "Interpreted by Dr. Venkatesh (MVSc Surgery & Radiology), our digital radiography unit captures crisp images with minimal stress to your pet, enabling immediate orthopaedic or emergency decisions.",
    key_procedures: [
      "Orthopaedic fracture & dislocation imaging",
      "Thoracic (heart & lung) radiography",
      "Abdominal X-rays for foreign bodies & obstructions",
      "Spinal & hip dysplasia screening",
      "Pre- and post-surgical implant verification",
    ],
    faqs: [
      {
        question: "Is digital X-ray safe for dogs and cats?",
        answer:
          "Yes. Digital radiography uses very low radiation doses and quick capture times, keeping your pet safe and comfortable.",
      },
    ],
    icon_name: "ScanLine",
    is_featured: false,
    seo_title: "Pet Digital X-Ray in Hyderabad | Dr. Venky's Animal Hospital",
    seo_description:
      "High-definition dog and cat Digital X-Ray in Sun City, Hyderabad, interpreted by MVSc Radiology specialist Dr. Venkatesh.",
  },
  {
    id: "srv-ultrasound",
    slug: "ultrasound-scanning",
    title: "Ultrasound Scanning (Ultrasonography)",
    category: "diagnostics",
    short_description:
      "Non-invasive, pain-free real-time abdominal, pregnancy, cardiac, and organ ultrasound for dogs and cats.",
    direct_answer:
      "Veterinary ultrasound uses safe sound waves to examine internal organs—liver, kidneys, spleen, uterus, and bladder—and confirm pet pregnancy without radiation.",
    full_content:
      "Our MVSc Radiology-led ultrasound service helps detect pyometra, internal bleeding, tumours, bladder stones, and fetal heartbeats accurately and gently.",
    key_procedures: [
      "Complete abdominal organ scanning",
      "Pregnancy confirmation & fetal viability checks",
      "Pyometra & uterine pathology detection",
      "Urinary bladder & kidney stone imaging",
      "Ultrasound-guided fluid/biopsy sampling",
    ],
    faqs: [
      {
        question: "When can ultrasound confirm dog or cat pregnancy?",
        answer:
          "Pregnancy can typically be confirmed via ultrasound from day 25–28 after mating, with fetal heartbeats clearly visible.",
      },
    ],
    icon_name: "Activity",
    is_featured: false,
    seo_title: "Pet Ultrasound Scanning in Hyderabad | Dr. Venky's Animal Hospital",
    seo_description:
      "Accurate dog and cat ultrasound scanning in Sun City, Hyderabad for abdominal diagnostics, pyometra & pregnancy checks.",
  },
  {
    id: "srv-lab",
    slug: "laboratory-services",
    title: "Veterinary Laboratory Services",
    category: "diagnostics",
    short_description:
      "Comprehensive pathology: urinalysis, faecal parasitology, skin scrapings, ear cytology, and histopathology coordination.",
    direct_answer:
      "Our veterinary laboratory performs urinalysis, faecal testing, skin scrapings for mites/fungi, and cytology to pinpoint infections and allergies accurately.",
    full_content:
      "Skin itching, recurring ear infections, and digestive upset often require microscopic evaluation rather than guesswork. Our lab identifies exact bacterial, fungal, or parasitic causes.",
    key_procedures: [
      "Complete urinalysis & sediment microscopy",
      "Faecal flotation for worms & Giardia",
      "Skin scraping & fungal (ringworm) testing",
      "Ear swab cytology & bacterial sensitivity",
      "Fine-needle aspiration (FNA) & biopsy coordination",
    ],
    faqs: [
      {
        question: "Why do skin issues need a skin scraping test?",
        answer:
          "Demodex mites, Sarcoptes mites, yeast, and bacterial infections look similar on the surface; microscopy ensures your pet gets the exact right medication.",
      },
    ],
    icon_name: "FlaskConical",
    is_featured: false,
    seo_title: "Veterinary Laboratory Services Hyderabad | Dr. Venky's",
    seo_description:
      "In-house pet pathology lab in Sun City, Hyderabad for urinalysis, skin scrapings, ear cytology & faecal diagnostics.",
  },
  {
    id: "srv-inpatient",
    slug: "inpatient-hospitalisation",
    title: "Inpatient & ICU Hospitalisation",
    category: "inpatient",
    short_description:
      "24/7 monitored recovery wards, Parvo isolation unit, IV fluid infusion pumps, and post-surgical intensive care.",
    direct_answer:
      "Our inpatient hospitalisation facility offers 24/7 nursing supervision, dedicated infectious isolation wards, IV fluid therapy, and post-operative recovery care in Hyderabad.",
    full_content:
      "Pets recovering from major surgery, Parvovirus, tick fever, or trauma need continuous monitoring. We maintain separate general and isolation wards with strict biosecurity, temperature control, and regular updates to pet parents.",
    key_procedures: [
      "24/7 vital signs & pain monitoring",
      "Dedicated Parvovirus & infectious isolation ward",
      "Precision IV fluid & medication infusion",
      "Oxygen cage & thermal support",
      "Daily doctor rounds & parent status updates",
    ],
    faqs: [
      {
        question: "Can I visit my pet during hospitalisation?",
        answer:
          "Yes, supervised visiting hours are arranged for stable patients, while isolation wards follow strict biosecurity protocols with regular video/phone updates.",
      },
    ],
    icon_name: "BedDouble",
    is_featured: false,
    seo_title:
      "Pet Inpatient ICU & Hospitalisation Hyderabad | Dr. Venky's",
    seo_description:
      "24/7 monitored pet inpatient wards, Parvo isolation & post-surgical ICU care in Sun City, Bandlaguda, Hyderabad.",
  },
];

export const DEFAULT_TESTIMONIALS: TestimonialItem[] = [
  {
    id: "rev-1",
    author_name: "Priya R.",
    pet_name: "Bruno (Golden Retriever)",
    rating: 5,
    source: "Google Review",
    content:
      "Dr. Venky's team saved my dog in a late-night emergency. Having 24/7 care right in Sun City with in-house X-ray and blood tests gave us immediate answers when every minute mattered.",
    is_featured: true,
  },
  {
    id: "rev-2",
    author_name: "Karthik M.",
    pet_name: "Simba (Indie Cat)",
    rating: 5,
    source: "Google Review",
    content:
      "Very calm and compassionate handling for cats. Dr. Venkatesh explained the ultrasound findings clearly and followed up until Simba recovered completely.",
    is_featured: true,
  },
  {
    id: "rev-3",
    author_name: "Ananya S.",
    pet_name: "Coco (Beagle)",
    rating: 5,
    source: "Google Review",
    content:
      "We came from Bandlaguda Jagir for Coco's orthopaedic evaluation and vaccination schedule. Clean hospital, transparent care, and genuinely dedicated staff.",
    is_featured: true,
  },
  {
    id: "rev-4",
    author_name: "Sandeep V.",
    pet_name: "Rocky (Labrador)",
    rating: 5,
    source: "Google Review",
    content:
      "When Rocky had severe tick fever, they ran a CBC blood panel right away and started IV fluids the same hour. Having everything in-house in Sun City is a blessing.",
    is_featured: true,
  },
];

export const DEFAULT_FAQS: FaqItem[] = [
  {
    id: "faq-1",
    question: "Where can I find a 24-hour veterinary hospital in Hyderabad?",
    direct_answer:
      "Dr. Venky's Animal Hospital is open 24 hours a day, 7 days a week at Above Dwaraka Honda Showroom, Sun City, Hydershakote, Bandlaguda Jagir, Hyderabad 500091. Call 078988 87888 anytime.",
    detailed_answer:
      "Conveniently serving Sun City, Bandlaguda Jagir, Hydershakote, Langar House, Gandipet, and West Hyderabad, our hospital provides round-the-clock emergency triage, inpatient care, and in-house diagnostics.",
    category: "Emergency",
    is_featured: true,
  },
  {
    id: "faq-2",
    question: "What should I do if my dog needs emergency treatment?",
    direct_answer:
      "Call 078988 87888 immediately rather than waiting for an online appointment. Keep your dog warm, still, and safe during transport, and avoid giving human painkillers.",
    detailed_answer:
      "Calling ahead allows our veterinary team to prepare oxygen, IV access, antidotes, or surgical equipment before you reach our Sun City facility.",
    category: "Emergency",
    is_featured: true,
  },
  {
    id: "faq-3",
    question: "When should dogs receive vaccinations?",
    direct_answer:
      "Puppies should start core vaccinations at 6–8 weeks of age, followed by boosters every 3–4 weeks until 16 weeks, and annual wellness boosters thereafter.",
    detailed_answer:
      "Core dog vaccines in Hyderabad protect against Parvovirus, Distemper, Canine Hepatitis, Leptospirosis, and Rabies. Your Pet Parent Portal tracks every due date automatically.",
    category: "Vaccination",
    is_featured: true,
  },
  {
    id: "faq-4",
    question: "How often should cats be vaccinated?",
    direct_answer:
      "Kittens begin FVRCP (Tricat) vaccinations at 8 weeks with boosters until 16 weeks plus Anti-Rabies, followed by annual or veterinarian-recommended boosters.",
    detailed_answer:
      "Even indoor cats require protection against airborne viral infections and rabies. We provide gentle, cat-friendly vaccination appointments.",
    category: "Vaccination",
    is_featured: true,
  },
  {
    id: "faq-5",
    question: "What are the signs that a pet needs emergency veterinary care?",
    direct_answer:
      "Seek immediate emergency care for breathing difficulty, pale gums, seizures, collapse, suspected poisoning, repeated vomiting, bloated abdomen, or trauma.",
    detailed_answer:
      "Cats hiding in pain, straining to urinate, or open-mouth breathing are also critical emergencies requiring prompt evaluation.",
    category: "Emergency",
    is_featured: true,
  },
  {
    id: "faq-6",
    question: "What is veterinary orthopaedic surgery?",
    direct_answer:
      "Veterinary orthopaedic surgery treats bone fractures, joint dislocations, and ligament tears in pets using plates, pins, screws, or corrective joint procedures.",
    detailed_answer:
      "At Dr. Venky's Animal Hospital, orthopaedic cases are evaluated with in-house Digital X-Ray and managed by Dr. Venkatesh (MVSc Surgery & Radiology).",
    category: "Surgery",
    is_featured: true,
  },
  {
    id: "faq-7",
    question: "What diagnostic tests are available for pets?",
    direct_answer:
      "We offer in-house Digital X-Ray, Ultrasound scanning, Complete Blood Count (CBC), Liver & Kidney biochemistry, tick fever panels, urinalysis, and skin microscopy.",
    detailed_answer:
      "Having diagnostics under one roof means faster answers during emergencies and seamless digital report access in your Pet Parent Portal.",
    category: "Diagnostics",
    is_featured: true,
  },
  {
    id: "faq-8",
    question: "Do you treat tick fever (Babesia / Ehrlichia) and Parvovirus in Hyderabad?",
    direct_answer:
      "Yes. We provide rapid tick-borne disease screening, complete blood count (CBC) platelet monitoring, IV fluid therapy, and a dedicated Parvovirus isolation ward.",
    detailed_answer:
      "Tick fever and Parvo are common in Hyderabad, especially during monsoon and post-monsoon months. Early blood work and isolation care significantly improve recovery.",
    category: "Diagnostics",
    is_featured: false,
  },
  {
    id: "faq-9",
    question: "How can I access my pet's prescriptions, X-rays, and vaccination dates?",
    direct_answer:
      "Sign in to the Dr. Venky's Pet Parent Portal (/portal) using your registered email to view all approved prescriptions, diagnostic reports, invoices, and upcoming vaccine reminders.",
    detailed_answer:
      "You can manage multiple dogs and cats under one Pet Parent account and download or print records anytime.",
    category: "Portal",
    is_featured: false,
  },
  {
    id: "faq-10",
    question: "Is Dr. Venky's Animal Hospital cat-friendly?",
    direct_answer:
      "Yes. We provide calm, cat-friendly consultations, separate feline inpatient recovery cages, and gentle ultrasound/blood sampling tailored for anxious cats.",
    detailed_answer:
      "Cats often mask pain and stress; our team minimises noise and restraint during examinations.",
    category: "General",
    is_featured: false,
  },
  {
    id: "faq-11",
    question: "Where exactly is Dr. Venky's Animal Hospital located in Sun City?",
    direct_answer:
      "We are located Above Dwaraka Honda Showroom, Sun City, Hydershakote, Bandlaguda Jagir, Hyderabad, Telangana 500091—easily reachable from Langar House, Gandipet, and Manikonda.",
    detailed_answer:
      "Use the Google Maps Directions button on our website or search 'Dr. Venky's Animal Hospital Sun City' for turn-by-turn navigation.",
    category: "Location",
    is_featured: false,
  },
];

export const DEFAULT_BLOG_POSTS: BlogPostItem[] = [
  {
    id: "blog-1",
    slug: "signs-pet-needs-24-hour-emergency-vet-hyderabad",
    title: "7 Critical Signs Your Pet Needs 24/7 Emergency Veterinary Care",
    excerpt:
      "Learn how to recognise life-threatening symptoms in dogs and cats—from bloat and toxin ingestion to respiratory distress—and what to do before reaching the hospital.",
    direct_answer:
      "Immediate emergency veterinary care is required if your pet shows laboured breathing, pale or bluish gums, repeated unproductive retching, seizures, collapse, active bleeding, or suspected poisoning.",
    content: `## Why Rapid Triage Saves Lives
In veterinary emergencies, the first 30 to 60 minutes—often called the golden hour—strongly influence recovery outcomes. Knowing which symptoms cannot wait until morning helps pet parents act decisively.

### 1. Difficulty Breathing or Open-Mouth Breathing in Cats
Heavy panting at rest, flared nostrils, or a cat breathing with an open mouth indicates urgent respiratory or cardiac distress.

### 2. Swollen, Hard Abdomen & Unproductive Retching
Particularly in deep-chested dogs, a distended abdomen with failed attempts to vomit can indicate Gastric Dilatation-Volvulus (GDV), a surgical emergency.

### 3. Suspected Poisoning or Toxic Foods
Grapes, raisins, chocolate, xylitol (sugar-free gum), human NSAIDs, lilies (lethal to cats), and rodenticides require immediate decontamination.

### 4. Seizures, Collapse, or Inability to Stand
Multiple seizures in 24 hours (cluster seizures) or sudden collapse require urgent neurological and metabolic stabilisation.

### 5. Pale, White, or Bluish Gums
Healthy gums are bubblegum pink. Pale gums often point to internal bleeding, severe anaemia, or shock.

### Medical Disclaimer
*This guide is for educational awareness and does not replace an in-person veterinary examination. If your pet is in distress, call our 24/7 emergency desk at 078988 87888 immediately.*`,
    category: "Emergency Care",
    tags: ["Emergency Vet", "Hyderabad", "Dog First Aid", "Cat Care"],
    author_name: "Dr. Venkatesh (Dr. Venky)",
    author_credentials: "BVSc & AH, MVSc (Veterinary Surgery & Radiology)",
    reviewer_name: "Dr. Venkatesh (Dr. Venky)",
    reviewer_credentials: "MVSc (Surgery & Radiology)",
    references_list: [
      {
        title: "WSAVA Global Veterinary Guidelines",
        url: "https://wsava.org/global-guidelines/",
      },
      {
        title: "AVMA Pet Emergency Care Overview",
        url: "https://www.avma.org/resources/pet-owners/emergencycare",
      },
    ],
    seo_title:
      "7 Signs Your Pet Needs Emergency Vet Care | Dr. Venky's Hyderabad",
    seo_description:
      "Recognise urgent pet emergency symptoms in dogs and cats. 24/7 emergency vet guidance from Dr. Venky's Animal Hospital, Sun City, Hyderabad.",
    published_at: "2026-11-15T10:00:00Z",
  },
  {
    id: "blog-2",
    slug: "puppy-dog-vaccination-schedule-hyderabad",
    title: "Complete Puppy & Dog Vaccination Schedule in Hyderabad",
    excerpt:
      "A veterinarian-reviewed immunisation timeline for puppies and adult dogs in Hyderabad, covering Parvovirus, Distemper, DHPPiL, and Anti-Rabies.",
    direct_answer:
      "Puppies start core vaccinations at 6–8 weeks of age, receive boosters every 3–4 weeks until 16 weeks (including Anti-Rabies), and continue with annual booster shots.",
    content: `## Protecting Your Dog Against Preventable Diseases
In Hyderabad's warm climate, Parvovirus, Canine Distemper, Leptospirosis, and Rabies remain serious risks—especially for young puppies whose maternal antibodies are fading.

### Recommended Puppy Timeline
- **6–8 Weeks:** First core DHPPi (Distemper, Hepatitis, Parvovirus, Parainfluenza) + Deworming
- **10–12 Weeks:** Second booster DHPPiL (adding Leptospirosis)
- **14–16 Weeks:** Final puppy booster + Anti-Rabies vaccine
- **Annual:** Yearly DHPPiL + Anti-Rabies health check & booster

### Digital Vaccination Tracking
Every vaccination at Dr. Venky's Animal Hospital is recorded in your Pet Parent Portal with batch details and automatic next-due reminders.

### Medical Disclaimer
*Individual schedules may vary based on breed, health status, and prior immunity. Consult our veterinary team before vaccinating unwell pets.*`,
    category: "Vaccination & Wellness",
    tags: ["Dog Vaccination", "Puppy Care", "Hyderabad"],
    author_name: "Dr. Venkatesh (Dr. Venky)",
    author_credentials: "BVSc & AH, MVSc (Veterinary Surgery & Radiology)",
    reviewer_name: "Dr. Venkatesh (Dr. Venky)",
    reviewer_credentials: "MVSc (Surgery & Radiology)",
    references_list: [
      {
        title: "WSAVA Vaccination Guidelines for Dogs and Cats",
        url: "https://wsava.org/global-guidelines/vaccination-guidelines/",
      },
    ],
    seo_title:
      "Puppy & Dog Vaccination Schedule Hyderabad | Dr. Venky's Animal Hospital",
    seo_description:
      "Complete puppy & dog vaccination chart in Hyderabad: 6-week to annual boosters for Parvo, Distemper, Leptospirosis & Rabies.",
    published_at: "2026-11-22T09:00:00Z",
  },
  {
    id: "blog-3",
    slug: "understanding-orthopaedic-surgery-digital-xray-pets",
    title: "How Digital X-Ray & Orthopaedic Surgery Help Injured Pets Recover",
    excerpt:
      "From road-traffic fractures to patellar luxation, discover how MVSc surgical planning and in-house radiography restore mobility in dogs and cats.",
    direct_answer:
      "In-house Digital X-Ray pinpoints bone fractures and joint alignment within minutes, allowing veterinary orthopaedic surgeons to plan internal plating or pinning accurately.",
    content: `## Precision Diagnostics Before Every Orthopaedic Procedure
When a dog or cat limps after a fall or accident, guessing delays healing. Digital radiography provides clear multi-view imaging of bones and joints with minimal restraint.

### Common Orthopaedic Conditions We Treat
- **Long-bone fractures** (femur, tibia, radius/ulna, humerus)
- **Hip injuries & Femoral Head Ostectomy (FHO)**
- **Patellar luxation** in small breeds
- **Post-trauma splint & cast management**

### Post-Surgical Recovery
Controlled cage rest, pain management, and scheduled 4-week and 8-week follow-up X-rays ensure strong bone union and comfortable mobility.`,
    category: "Surgery & Radiology",
    tags: ["Orthopaedic Surgery", "Digital X-Ray", "Dog Fracture"],
    author_name: "Dr. Venkatesh (Dr. Venky)",
    author_credentials: "BVSc & AH, MVSc (Veterinary Surgery & Radiology)",
    reviewer_name: "Dr. Venkatesh (Dr. Venky)",
    reviewer_credentials: "MVSc (Surgery & Radiology)",
    references_list: [
      {
        title: "ACVS Small Animal Orthopedics Overview",
        url: "https://www.acvs.org/",
      },
    ],
    seo_title:
      "Pet Orthopaedic Surgery & Digital X-Ray Hyderabad | Dr. Venky's",
    seo_description:
      "Learn how in-house Digital X-Ray and MVSc orthopaedic surgery help dogs and cats recover from fractures and joint injuries in Hyderabad.",
    published_at: "2026-12-01T11:30:00Z",
  },
  {
    id: "blog-4",
    slug: "monsoon-tick-fever-babesia-ehrlichia-dogs-hyderabad",
    title: "Monsoon Tick Fever in Hyderabad Dogs: Symptoms, Blood Tests & Prevention",
    excerpt:
      "Recognise early signs of Babesia and Ehrlichia tick fever in dogs, why platelet monitoring via CBC matters, and how to protect your pet year-round.",
    direct_answer:
      "Sudden fever, lethargy, loss of appetite, pale gums, or dark urine after a tick bite require an immediate CBC and tick-fever blood panel to check platelets and start targeted therapy.",
    content: `## Why Tick Fever Spikes in Hyderabad
Warm, humid weather around Sun City, Gandipet, and Bandlaguda allows brown dog ticks to thrive year-round. A single infected tick bite can transmit Ehrlichia canis, Babesia gibsoni, or Anaplasma.

### Early Warning Signs
- Persistent high fever and dullness
- Refusal to eat or sudden weakness
- Pale gums or pinpoint red spots (petechiae) on the belly
- Dark, tea-coloured urine

### Why In-House CBC & Rapid Screening Matter
Waiting days for external lab reports can let platelet counts drop dangerously low. Our in-house blood analyser delivers CBC and organ panels in minutes so treatment begins right away.

### Medical Disclaimer
*Never self-medicate your dog with human fever tablets (such as paracetamol or ibuprofen), which are toxic to pets. Consult a veterinarian immediately.*`,
    category: "Diagnostics & Prevention",
    tags: ["Tick Fever", "Dog Blood Test", "Hyderabad", "Monsoon Care"],
    author_name: "Dr. Venkatesh (Dr. Venky)",
    author_credentials: "BVSc & AH, MVSc (Veterinary Surgery & Radiology)",
    reviewer_name: "Dr. Venkatesh (Dr. Venky)",
    reviewer_credentials: "MVSc (Surgery & Radiology)",
    references_list: [
      {
        title: "Companion Animal Parasite Council (CAPC) Tick-Borne Guidelines",
        url: "https://capcvet.org/",
      },
    ],
    seo_title: "Tick Fever in Dogs Hyderabad: Symptoms & Blood Tests | Dr. Venky's",
    seo_description:
      "Spot Babesia & Ehrlichia tick fever early in Hyderabad dogs. In-house CBC platelet checks and rapid treatment at Dr. Venky's Animal Hospital.",
    published_at: "2026-12-04T09:00:00Z",
  },
  {
    id: "blog-5",
    slug: "cat-friendly-care-urinary-blockage-hidden-pain-signs",
    title: "Cat-Friendly Veterinary Care: Hidden Signs of Pain & Urinary Emergencies",
    excerpt:
      "Cats hide illness instinctively. Learn the subtle signs of feline urinary blockage, respiratory distress, and dental pain that need prompt veterinary attention.",
    direct_answer:
      "Repeated trips to the litter box without passing urine, crying while straining, hiding, or open-mouth breathing in cats are urgent veterinary emergencies requiring immediate care.",
    content: `## Why Cats Mask Symptoms
Unlike dogs, cats rarely limp dramatically or whine when unwell. Instead, they withdraw, stop grooming, or eat less.

### 1. Male Cat Urinary Blockage (Life-Threatening)
If a male cat strains in the litter box with little or no urine output, bladder pressure and kidney toxins can escalate within 24 hours. Call 078988 87888 immediately.

### 2. Open-Mouth Breathing
Cats should never pant at rest. Open-mouth breathing indicates severe respiratory or cardiac stress.

### 3. Sudden Appetite Loss (Hepatic Lipidosis Risk)
If a cat stops eating for more than 24–48 hours, prompt veterinary evaluation and ultrasound/blood screening are essential.

### Medical Disclaimer
*This article is educational and does not substitute for a clinical examination.*`,
    category: "Feline Care",
    tags: ["Cat Care", "Feline Emergency", "Hyderabad Vet"],
    author_name: "Dr. Venkatesh (Dr. Venky)",
    author_credentials: "BVSc & AH, MVSc (Veterinary Surgery & Radiology)",
    reviewer_name: "Dr. Venkatesh (Dr. Venky)",
    reviewer_credentials: "MVSc (Surgery & Radiology)",
    references_list: [
      {
        title: "International Cat Care (iCatCare) Cat-Friendly Guidelines",
        url: "https://icatcare.org/",
      },
    ],
    seo_title: "Cat-Friendly Vet Care & Feline Emergencies Hyderabad | Dr. Venky's",
    seo_description:
      "Recognise hidden pain and urinary emergencies in cats. Gentle, cat-friendly 24/7 veterinary care in Sun City, Hyderabad.",
    published_at: "2026-12-06T14:00:00Z",
  },
];
