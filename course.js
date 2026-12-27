// Course detail page. Reads ?c=<slug> and fills the page from COURSES (courses.js).

const $ = (id) => document.getElementById(id);
const WA_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18a8 8 0 01-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1112 20z"/></svg>';

// Static pages (course-<slug>.html) carry the slug on <body data-course>.
// Old links (course.html?c=<slug>) are sent to the static page.
const pageSlug = document.body.dataset.course;
const querySlug = new URLSearchParams(location.search).get("c");
const slug = pageSlug || querySlug;
const course = COURSES.find((c) => c.slug === slug);
const PRERENDERED = !!document.querySelector("script[data-prerendered]");

if (!course) {
  location.replace("index.html#courses");
} else if (!pageSlug) {
  location.replace(courseUrl(course));
} else {
  renderCourse(course);
}

function bookButtons(c, extraClass = "") {
  return c.languages.map((lang, i) => `
    <a class="btn ${i === 0 ? "btn--primary" : "btn--ghost"} btn--lg ${extraClass}" target="_blank" rel="noopener"
       href="${waLink(`Hi ${EXPERT}, I'd like to book "${c.title}" in ${lang}. Please share the next batch details.`)}">
      ${WA_ICON} Book in ${lang}
    </a>`).join("");
}

// Fills {price}, {oldPrice} and {schedule} in the SEO text and the questions
function fillText(c, s) {
  return s
    .replace(/\{price\}/g, rupees(c.price))
    .replace(/\{oldPrice\}/g, c.oldPrice ? rupees(c.oldPrice) : "")
    .replace(/\{schedule\}/g, c.schedule.map((x) => `${x.label}: ${x.text}`).join(". "));
}
function escHtml(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;"); }

function renderCourse(c) {

  addSeo(c);
  $("cd-crumb").textContent = c.title;
  $("cd-stage").textContent = c.stageLabel;
  $("cd-title").textContent = c.heading;
  $("cd-short").textContent = c.short;
  $("cd-img").src = c.image;
  $("cd-img").alt = c.title;
  $("cd-langs").innerHTML = c.languages.map((l) => `<span class="cd-chip">🗣 ${l}</span>`).join("") +
    `<span class="cd-chip">💻 ${c.mode}</span><span class="cd-chip">⏱ ${c.duration}</span>`;
  $("cd-price").innerHTML = (c.oldPrice ? `<s>${rupees(c.oldPrice)}</s>` : "") + rupees(c.price);
  $("cd-price-note").textContent = PRICE_NOTE;
  $("cd-per").textContent = PER_EMAIL_NOTE;
  $("cd-actions").innerHTML = bookButtons(c);
  $("cd-cta-actions").innerHTML = bookButtons(c, "btn--on-dark");

  // Key facts
  const facts = [
    { icon: "👩‍🍼", label: "Who is it for", value: c.forWho },
    { icon: "⏱", label: "Duration", value: c.duration },
    { icon: "💻", label: "Mode", value: c.mode },
    { icon: "🗣", label: "Language", value: c.languages.join(" or ") },
    { icon: "📅", label: "Next batches", value: c.schedule.map((s) => `<strong>${s.label}:</strong> ${s.text}`).join("<br>") },
  ];
  $("cd-facts").innerHTML = facts.map((f) => `
    <div class="cd-fact${f.label === "Next batches" ? " cd-fact--wide" : ""}">
      <span class="cd-fact__icon" aria-hidden="true">${f.icon}</span>
      <div><p class="cd-fact__label">${f.label}</p><p class="cd-fact__value">${f.value}</p></div>
    </div>`).join("");

  // Curriculum: one card per day (or one card when there is a single block)
  const multi = c.curriculum.length > 1;
  $("cd-days").className = "cd-days" + (multi ? " cd-days--" + c.curriculum.length : " cd-days--single");
  $("cd-days").innerHTML = c.curriculum.map((block) => `
    <article class="cd-day">
      ${block.title ? `<h3 class="cd-day__title">${block.title}</h3>` : ""}
      <ol class="cd-list">${block.items.map((it) => `<li>${it}</li>`).join("")}</ol>
    </article>`).join("");

  // Common questions (same text goes to Google in addSeo)
  $("cd-faqs").innerHTML = c.faqs.map((f, i) => `
    <details class="faq-item"${i === 0 ? " open" : ""}>
      <summary>${escHtml(f.q)}</summary>
      <p>${escHtml(fillText(c, f.a))}</p>
    </details>`).join("");

  // Other courses
  $("cd-more").innerHTML = COURSES.filter((o) => o.slug !== c.slug).map((o) => `
    <a class="cd-mini" href="${courseUrl(o)}">
      <img src="${o.image}" alt="" loading="lazy" width="800" height="500">
      <div>
        <span class="course__stage">${o.stageLabel}</span>
        <h3>${o.title}</h3>
        <p>${o.duration} · ${rupees(o.price)}</p>
      </div>
    </a>`).join("");
}

// ----- SEO / AEO: page address, share preview and structured data for this course -----
function setMeta(attr, key, value) {
  let m = document.querySelector(`meta[${attr}="${key}"]`);
  if (!m) { m = document.createElement("meta"); m.setAttribute(attr, key); document.head.appendChild(m); }
  m.content = value;
}
function addSeo(c) {
  const url = SITE + courseUrl(c);
  const title = c.seoTitle;
  const desc = fillText(c, c.seoDesc);
  document.title = title;
  document.getElementById("canonical").href = url;
  setMeta("name", "description", desc);
  setMeta("property", "og:title", title);
  setMeta("property", "og:description", desc);
  setMeta("property", "og:url", url);
  setMeta("property", "og:image", SITE + c.image);
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        "@id": url + "#course",
        "name": c.title,
        "description": c.short,
        "url": url,
        "image": SITE + c.image,
        "inLanguage": ["en", "te"],
        "audience": { "@type": "Audience", "audienceType": c.forWho },
        "teaches": c.curriculum.flatMap((b) => b.items),
        "provider": { "@type": "EducationalOrganization", "name": "Katha of Life", "url": SITE },
        "offers": {
          "@type": "Offer", "category": "Paid", "price": c.price, "priceCurrency": "INR",
          "availability": "https://schema.org/InStock", "url": url
        },
        "hasCourseInstance": {
          "@type": "CourseInstance",
          "courseMode": "online",
          "courseWorkload": c.workload,
          "inLanguage": ["en", "te"],
          "instructor": { "@type": "Person", "name": "Dr. Monica", "jobTitle": "Certified Childbirth Educator (CCCE) and Advanced Lactation Professional (ACLP)" }
        }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": SITE },
          { "@type": "ListItem", "position": 2, "name": "Courses", "item": SITE + "#courses" },
          { "@type": "ListItem", "position": 3, "name": c.title, "item": url }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": url + "#faq",
        "mainEntity": c.faqs.map((f) => ({
          "@type": "Question",
          "name": f.q,
          "acceptedAnswer": { "@type": "Answer", "text": fillText(c, f.a) }
        }))
      }
    ]
  };
  if (PRERENDERED) return; // already in the page's HTML
  const sc = document.createElement("script");
  sc.type = "application/ld+json";
  sc.textContent = JSON.stringify(data);
  document.head.appendChild(sc);
}

// ----- WhatsApp links in header/footer -----
document.querySelectorAll(".js-whatsapp").forEach((a) => {
  a.href = waLink(a.dataset.msg || `Hi ${EXPERT}!`);
  a.target = "_blank";
  a.rel = "noopener";
});

// ----- Mobile menu -----
const menuBtn = document.querySelector(".menu-btn");
const nav = document.getElementById("nav");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  menuBtn.setAttribute("aria-expanded", String(open));
});

// ----- Footer year -----
document.getElementById("year").textContent = new Date().getFullYear();
