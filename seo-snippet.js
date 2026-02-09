// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.gardensongdesign.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.gardensongdesign.com/","title_tag":"Landscaping design Harford County | Garden Song Design","meta_description":"Custom landscape design and renovations in Harford and Baltimore County, Maryland. Patios, walkways, plantings and hardscaping tailored to your home."},{"page_url":"https://www.gardensongdesign.com/Landscaping","title_tag":"Custom landscape design Maryland | Garden Song Design","meta_description":"High‑quality custom landscape design, installation and renovations in Harford and Baltimore County, Maryland. Patios, walkways, plantings and more."},{"page_url":"https://www.gardensongdesign.com/gallery","title_tag":"Landscape planting design Maryland | Garden Song Design","meta_description":"Browse Paula’s plant gallery and landscape planting design ideas. See perennials, grasses and shrubs selected for beautiful Maryland gardens."},{"page_url":"https://www.gardensongdesign.com/contact","title_tag":"Landscaping design Harford County | Contact Garden Song","meta_description":"Contact Garden Song Design in Bel Air, MD for landscaping design in Harford and Baltimore County. Schedule a consultation for your custom landscape plan."},{"page_url":"https://www.gardensongdesign.com/services","title_tag":"Landscape design Maryland services | Garden Song Design","meta_description":"Landscape renovations, custom plans, patios, walkways and garden planting services in Harford and Baltimore County, Maryland. Consultations and workshops."},{"page_url":"https://www.gardensongdesign.com/events","title_tag":"Garden planting workshops Maryland | Garden Song Design","meta_description":"Join Garden Song Design workshops in Maryland. Learn planter design, wreaths, centerpieces and more to enhance your home and garden."}],"keywords":["landscaping design harford county","landscaping design baltimore","landscape renovations baltimore","landscape design maryland","patio design harford county","walkway installation harford county","garden planting services maryland","landscape planting design","custom landscape design"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.gardensongdesign.com/#localbusiness",
  "name": "Garden Song Design",
  "url": "https://www.gardensongdesign.com/",
  "description": "Garden Song Design provides custom landscape design, hardscaping, garden consultations, and seasonal floral design services in Harford County, Baltimore County, Cecil County Maryland and surrounding areas.",
  "image": [
    "https://static.wixstatic.com/media/a957db_d97b625dc29848e6a73b5c780f7c17c7~mv2.jpg/v1/fill/w_333,h_400,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/paulafinalprofile.jpg",
    "https://static.wixstatic.com/media/a957db_d75f79a1a9b94ba6a57d895aa4a9d2dd.jpg/v1/fill/w_378,h_372,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/a957db_d75f79a1a9b94ba6a57d895aa4a9d2dd.jpg",
    "https://static.wixstatic.com/media/a957db_0a6d422c482a4776b762b310d7d63366~mv2.jpg/v1/fill/w_262,h_198,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/scjochorbackpatiowalkwaywall.jpg"
  ],
  "telephone": "+1-410-836-2700",
  "email": "gardensongdesign@gmail.com",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Bel Air",
    "addressRegion": "MD",
    "addressCountry": "US"
  },
  "areaServed": [
    {
      "@type": "AdministrativeArea",
      "name": "Harford County, MD"
    },
    {
      "@type": "AdministrativeArea",
      "name": "Baltimore County, MD"
    },
    {
      "@type": "AdministrativeArea",
      "name": "Cecil County, MD"
    }
  ],
  "founder": {
    "@type": "Person",
    "name": "Paula Alexander Simons",
    "jobTitle": "Landscape Designer, Certified Professional Horticulturist",
    "description": "Landscape Designer and Professional Horticulturist with over 20 years of experience in the nursery and landscape industry, specializing in herbaceous perennials, hardscaping, and garden consultation.",
    "email": "gardensongdesign@gmail.com",
    "telephone": "+1-410-836-2700"
  },
  "foundingLocation": {
    "@type": "Place",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Bel Air",
      "addressRegion": "MD",
      "addressCountry": "US"
    }
  },
  "sameAs": [],
  "makesOffer": [
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "Complete Landscape Design, Install, and Estimating Services",
        "description": "Custom landscape plans, estimates, and installation tailored to homeowner needs and site conditions."
      }
    },
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "Landscape Renovations",
        "description": "Renovation of existing landscapes to improve appearance, function, and property value."
      }
    },
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "Pool Plantings",
        "description": "Planting design and installation around pools for beauty and privacy."
      }
    },
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "Walkways, Patios, and Retaining Walls",
        "description": "Hardscaping services including stone, pavers, and block features to enhance outdoor living spaces."
      }
    },
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "Garden Consultations",
        "description": "On-site garden consultations providing guidance, troubleshooting, and maintenance review for DIY homeowners and gardeners."
      }
    },
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "DIY Landscape Plans",
        "description": "Self-install landscape and planting plans for homeowners who want to install their own gardens."
      }
    },
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "Workshops and Presentations",
        "description": "Seasonal floral design, wreath-making, planter, and kitchen garden workshops, as well as garden-related presentations."
      }
    },
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "Winter Floral Design",
        "description": "Custom winter centerpieces, wreaths, swags, mantlepieces, sleighs, cemetery wreaths and blankets, and commercial decorating."
      }
    }
  ]
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
