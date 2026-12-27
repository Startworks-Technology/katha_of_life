// =====================================================
//  SETTINGS (used on every page)
// =====================================================
const WHATSAPP_NUMBER = "919494078423"; // country code + number, no "+" or spaces
const EXPERT = "Dr. Monica";
const EMAIL = "thekathaofyours.7@gmail.com";

// =====================================================
//  COURSES: edit this list to add / change courses.
//  Each course gets its own page: course-<slug>.html
//  After editing, run:  node tools/build-pages.js   (rebuilds the course + article pages)
//
//  slug:       short id used in the page link (no spaces)
//  heading:    big heading on the course page
//  seoTitle:   title shown on Google (keep under 60 letters)
//  seoDesc:    description shown on Google (keep under 155 letters)
//  faqs:       common questions on the course page (q = question, a = answer)
//              {price} {oldPrice} {schedule} are filled in from the details below
//  stage:      pregnancy | birth | baby   (home page filter buttons)
//  badge:      small label on the card picture (optional)
//  featured:   true gives the card a highlight border
//  price:      in rupees; oldPrice shows a crossed-out price (optional)
//  schedule:   next batches, one line per language group
//  curriculum: what is taught. One block = one day/session.
//              Leave "title" empty when there is only one block.
// =====================================================
const COURSES = [
  {
    slug: "early-pregnancy",
    workload: "PT3H", // total class time (for Google)
    title: "Early Pregnancy",
    heading: "Online Early Pregnancy Class in English & Telugu",
    seoTitle: "Online Pregnancy Class in Telugu & English | Katha of Life",
    seoDesc: "Live online early pregnancy class with Dr. Monica, in English & Telugu. Nutrition, scans, baby's growth and warning signs. {price} incl. GST.",
    faqs: [
      { q: "Who should join the Early Pregnancy class?", a: "Anyone who wants to know what pregnancy looks like. It is for both first-time and second-time mothers." },
      { q: "When is the class held?", a: "{schedule}. Message us on WhatsApp to book a seat in the next batch." },
      { q: "Will I learn what to eat during pregnancy?", a: "Yes. The class covers diets and the nutrition needed to nourish mother and baby. If your doctor has given you a special diet, please continue to follow it." },
      { q: "Can my husband join the class with me?", a: "Yes. The price is {price} per registered email, so you can attend alone, as a couple or with family. The class also covers the partner's role." },
      { q: "Does this class replace my doctor visits?", a: "No. The class is educational and works alongside your doctor. It explains why consultations and scans are important, and which signs mean you should visit the hospital without delay." },
    ],
    image: "images/courses/early-pregnancy.jpg",
    stage: "pregnancy", stageLabel: "Pregnancy",
    short: "Confirmation of pregnancy, nutrition, bonding with your baby and much more.",
    forWho: "Anyone who wants to know what pregnancy looks like: first-time and second-time mothers.",
    duration: "3 hours",
    mode: "Live online",
    price: 1500,
    languages: ["English", "Telugu"],
    schedule: [
      { label: "English & Telugu", text: "Every Tuesday & Saturday · 4:30 pm – 7:00 pm" },
    ],
    curriculum: [
      { title: "", items: [
        "Pregnancy confirmation",
        "Month by month: 1st to 9th month of pregnancy",
        "Mental readiness",
        "Development of your baby",
        "Nutrition needed to nourish mother and baby",
        "Diets",
        "Listening to your body",
        "Trusting your body",
        "Importance of consultations and scans",
        "Handling discomforts",
        "Bonding with your baby",
        "Taking care of yourself",
        "Partner's role",
        "Dos and don'ts in pregnancy",
        "Signs to visit the hospital without delay",
        "Hospital bag preparation",
      ]},
    ],
  },
  {
    slug: "breastfeeding",
    workload: "PT2H30M", // total class time (for Google)
    title: "Breastfeeding",
    heading: "Online Breastfeeding Class in English & Telugu",
    seoTitle: "Breastfeeding Class Online: Telugu & English | Katha of Life",
    seoDesc: "Live online breastfeeding class with Dr. Monica (ACLP), in English & Telugu. Latch, positions, milk supply and pumping. {price} incl. GST.",
    faqs: [
      { q: "When should I take a breastfeeding class?", a: "In the 3rd trimester, before your baby arrives. New mothers can join too." },
      { q: "My baby is already born and feeding is difficult. Can I still join?", a: "Yes. The class covers latching, feeding positions, and how to prevent and manage breastfeeding challenges. If your baby is not feeding well or you feel unwell, please contact your doctor straight away." },
      { q: "Does the class cover low milk supply?", a: "Yes. You will learn about increasing milk supply, how to tell if your baby is getting enough milk, and tracking your baby's weight." },
      { q: "Will I learn about pumping and storing breast milk?", a: "Yes. Hand expression, pumping and milk storage are all part of the class." },
      { q: "Who teaches the class?", a: "Dr. Monica, a certified Advanced Lactation Professional (ACLP) from Begin Ed and an internationally certified Childbirth Educator (CCCE, CAPPA)." },
      { q: "How much does the breastfeeding class cost?", a: "{price}, inclusive of GST. The price is per registered email, so your partner or family can attend with you." },
    ],
    image: "images/courses/breastfeeding.jpg",
    stage: "baby", stageLabel: "Lactation",
    badge: "Most popular",
    short: "Latch, positions, milk supply, pumping, common problems and much more.",
    forWho: "Pregnant mothers in the 3rd trimester and new mothers.",
    duration: "2 hrs 30 min",
    mode: "Live online",
    price: 1500,
    languages: ["English", "Telugu"],
    schedule: [
      { label: "English & Telugu", text: "Every Tuesday & Saturday · time to be announced" },
    ],
    curriculum: [
      { title: "", items: [
        "Delayed cord clamping",
        "APGAR score",
        "The first hour after birth",
        "Breast crawl",
        "Latching",
        "Feeding positions",
        "Cluster feeding",
        "Postpartum diet and breastfeeding",
        "Is my baby getting enough milk?",
        "Increasing milk supply",
        "Hand expression and pumping",
        "Milk storage",
        "Nipple shield",
        "Formula feeding",
        "Baby's hunger cues",
        "Breastfeeding challenges: prevention and management",
        "Partner support",
        "Baby's weight tracking",
        "Burping and gagging",
      ]},
    ],
  },
  {
    slug: "labour-management",
    workload: "PT5H", // total class time (for Google)
    title: "Labour Management Session",
    heading: "Online Labour Management Class in English & Telugu",
    seoTitle: "Online Labour & Childbirth Classes | Katha of Life",
    seoDesc: "Prepare for labour with Dr. Monica, live in English & Telugu. Breathing, positions, pain relief and partner support. 2 sessions, {price} incl. GST.",
    faqs: [
      { q: "When should I start childbirth classes?", a: "You can join the Labour Management course from the 5th month of pregnancy onwards." },
      { q: "Is it useful for a second pregnancy?", a: "Yes. The course is also for second-time mothers." },
      { q: "Does the course cover C-section and epidural?", a: "Yes. It covers both vaginal birth and C-section, along with medical interventions, epidural pain relief and episiotomy." },
      { q: "Can my husband attend with me?", a: "Yes. The price is per registered email, so you can attend as a couple. Day 2 covers how a partner can support you physically and emotionally." },
      { q: "What are the class days and timings?", a: "The course is 2 sessions of 2 hrs 30 min each. {schedule}." },
      { q: "How much does the course cost?", a: "{price} for both sessions, inclusive of GST." },
    ],
    image: "images/courses/labour-management.jpg",
    stage: "birth", stageLabel: "Labour",
    short: "Breathing, positions, comfort measures and partner support so you can work with your body during labour.",
    forWho: "From the 5th month of pregnancy onwards, and second-time mothers.",
    duration: "2 sessions · 2 hrs 30 min each",
    mode: "Online",
    price: 2500,
    languages: ["English", "Telugu"],
    schedule: [
      { label: "Telugu", text: "Friday 5:00 – 7:30 pm & Saturday 10:00 am – 12:30 pm" },
      { label: "English", text: "Saturday 5:00 – 7:30 pm & Sunday 10:00 am – 12:30 pm" },
    ],
    curriculum: [
      { title: "Day 1", items: [
        "Giving birth without fear: emotional and mental readiness",
        "Types of birth: vaginal and C-section",
        "Birth anatomy",
        "Fetal positioning",
        "Stages of labour",
        "Signs and symptoms of labour",
        "Difference between true and false labour",
        "Breathing techniques to manage contractions",
        "Natural pain management for comfort and to help labour progress",
      ]},
      { title: "Day 2", items: [
        "Partner's support and role: physically and emotionally",
        "When to go to the hospital",
        "Exercises for a shorter labour",
        "When and how to push the baby",
        "Medical interventions",
        "Epidural: pain-relief medication",
        "Episiotomy",
        "Delayed cord clamping",
        "Breast crawl and immediate skin-to-skin",
        "The first hour after birth",
        "Starting breastfeeding",
      ]},
    ],
  },
];

// The 3-day programme = Labour Management (Day 1 + 2) + Breastfeeding (Day 3)
(function addComboCourse() {
  const labour = COURSES.find((c) => c.slug === "labour-management");
  const feeding = COURSES.find((c) => c.slug === "breastfeeding");
  COURSES.push({
    slug: "labour-and-breastfeeding",
    workload: "PT9H",
    title: "Labour Management + Breastfeeding",
    heading: "Labour Management + Breastfeeding: Online Classes in English & Telugu",
    seoTitle: "Online Birth & Breastfeeding Classes | Katha of Life",
    seoDesc: "3-day online programme with Dr. Monica in English & Telugu: two days on labour and one on breastfeeding. {price} instead of {oldPrice}.",
    faqs: [
      { q: "What is included in the 3-day programme?", a: "Day 1 and Day 2 cover labour and birth. Day 3 covers breastfeeding. You get the topics of both the Labour Management course and the Breastfeeding class." },
      { q: "How much do I save by booking both together?", a: "The programme is {price}. Booking the two courses separately costs {oldPrice}." },
      { q: "Can my husband attend with me?", a: "Yes. The programme is for pregnant mothers and birth partners. The price is per registered email, so you can attend as a couple." },
      { q: "Does it cover C-section as well as normal delivery?", a: "Yes. It covers both vaginal birth and C-section, and also when to go to the hospital, pain relief and the first hour after birth." },
      { q: "When is the next batch?", a: "Message us on WhatsApp in English or Telugu and we will share the next batch dates." },
    ],
    image: "images/courses/labour-and-breastfeeding.jpg",
    stage: "birth", stageLabel: "Complete programme",
    badge: "Best value · Save ₹500", featured: true,
    short: "Our complete programme: the two-day Labour Management course plus the Breastfeeding session, together at a better price.",
    forWho: "Pregnant mothers and birth partners.",
    duration: "3 days · 3 hrs each",
    mode: "Online",
    price: 3500, oldPrice: labour.price + feeding.price,
    languages: ["English", "Telugu"],
    schedule: [
      { label: "English & Telugu", text: "Message us on WhatsApp for the next batch dates" },
    ],
    curriculum: [
      { title: "Day 1 · Labour", items: labour.curriculum[0].items },
      { title: "Day 2 · Labour", items: labour.curriculum[1].items },
      { title: "Day 3 · Breastfeeding", items: feeding.curriculum[0].items },
    ],
  });
})();

// Price note shown with every price
const PRICE_NOTE = "Inclusive of GST";
const PER_EMAIL_NOTE = "One price per registered email: join alone, as a couple or with family.";

// Shared helpers
const rupees = (n) => "₹" + n.toLocaleString("en-IN");
const waLink = (msg) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
const courseUrl = (c) => `course-${c.slug}.html`;
const SITE = "https://kathaoflife.in/";
