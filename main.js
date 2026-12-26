(function () {
  "use strict";

  const language = new URLSearchParams(window.location.search).get("lang") === "en" ? "en" : "ja";
  const mainScriptUrl = document.currentScript.src;
  if (language === "en" && !window.portfolioContentEn) {
    const englishContentScript = document.createElement("script");
    englishContentScript.src = "./content.en.js?v=3";
    englishContentScript.addEventListener("load", function () {
      const rerenderScript = document.createElement("script");
      rerenderScript.src = mainScriptUrl;
      rerenderScript.addEventListener("error", function () {
        throw new Error("Portfolio rendering script could not be reloaded.");
      });
      document.head.appendChild(rerenderScript);
    });
    englishContentScript.addEventListener("error", function () {
      throw new Error("English portfolio content could not be loaded.");
    });
    document.head.appendChild(englishContentScript);
    return;
  }
  const content = language === "en" ? window.portfolioContentEn : window.portfolioContent;
  if (!content) {
    throw new Error("Portfolio content for the selected language could not be loaded.");
  }
  const ui =
    language === "en"
      ? {
          skipLink: "Skip to content",
          navLabel: "On this page",
          navAbout: "About",
          navWorks: "Selected work",
          navGallery: "Gallery (3 featured works)",
          navCode: "Code & technology",
          navResearch: "Research",
          navOther: "More work",
          languageLabel: "Language",
          contactLabel: "Contact",
          focusAreasLabel: "Capabilities",
          heroWorksLink: "Explore selected work",
          heroProfileLink: "View GitHub profile",
          backToTop: "Back to top",
          worksEyebrow: "SELECTED WORKS",
          worksTitle: "Selected work",
          additionalProjectsTitle: "More selected work",
          emptyState: "No projects are listed yet.",
          codeTitle: "Implementation through code",
          codeIntro:
            "Explore the problem, design choices, technologies, and verified scope of each project. Code excerpts include context and reading notes. Some work involved AI assistance; where records do not establish an individual's contribution, this portfolio does not claim solo authorship. The public TRIP QUEST demo is a separate rebuild based on the feature description, not the original file. Links and images are included only when publication and usage rights are confirmed. Prototypes and fictional demos are labeled with their stage and limitations.",
          researchTitle: "Research",
          otherTitle: "More work and activities",
          caseStudy: "Read the case study",
          codeShow: "Show code",
          codeReadingTitle: "Code notes",
          sourcePrefix: "Source: ",
          technologies: "Fields and technologies",
          demoLink: "View demo",
          sourceLink: "View source",
          metaDescription:
            "Rick Har's portfolio: identifying moments of uncertainty and using data and prototypes to make the next step clearer.",
          itemCount: function (count) {
            return count + (count === 1 ? " item" : " items");
          }
        }
      : {
          skipLink: "本文へ移動",
          navLabel: "ページ内ナビゲーション",
          navAbout: "プロフィール",
          navWorks: "代表作",
          navGallery: "作品一覧（代表作3件）",
          navCode: "コード・技術",
          navResearch: "研究計画",
          navOther: "その他の制作",
          languageLabel: "言語",
          contactLabel: "連絡先",
          focusAreasLabel: "得意領域",
          heroWorksLink: "代表作を見る",
          heroProfileLink: "GitHubプロフィールを見る",
          backToTop: "先頭へ戻る",
          worksEyebrow: "SELECTED WORKS",
          worksTitle: "代表作",
          additionalProjectsTitle: "追加の代表作",
          emptyState: "作品は準備中です。",
          codeTitle: "コードから見る実装",
          codeIntro:
            "制作物ごとに、課題・設計・技術選択・確認できている範囲をまとめました。コード例には実ソースの抜粋と読みどころを添えています。AIの実装支援を含む作品もあり、本人の担当範囲が資料で特定できない場合は単独実装と主張していません。TRIP QUESTは共有された説明から再構成した公開デモで、元ファイルではありません。作品本体のリンクや画像は、公開先と利用許諾を確認できたものだけを追加します。試作・架空デモには、その段階や制約を記載しています。",
          researchTitle: "研究計画",
          otherTitle: "その他の制作・活動",
          caseStudy: "制作の詳しい内容を見る",
          codeShow: "コードを表示",
          codeReadingTitle: "コードの読みどころ",
          sourcePrefix: "出典: ",
          technologies: "分野・使用技術",
          demoLink: "デモを見る",
          sourceLink: "コードを見る",
          metaDescription:
            "データと現場をつなぎ、人が迷わず動ける仕組みをつくる。Rick Harの制作ポートフォリオです。",
          itemCount: function (count) {
            return count + "件";
          }
        };
  const staticText = {
    skipLink: ui.skipLink,
    worksEyebrow: ui.worksEyebrow,
    worksTitle: ui.worksTitle,
    additionalProjectsTitle: ui.additionalProjectsTitle,
    emptyState: ui.emptyState,
    codeTitle: ui.codeTitle,
    codeIntro: ui.codeIntro,
    researchTitle: ui.researchTitle,
    otherTitle: ui.otherTitle,
    backToTop: ui.backToTop
  };
  Object.keys(staticText).forEach(function (key) {
    const element = document.querySelector('[data-i18n="' + key + '"]');
    if (element) {
      element.textContent = staticText[key];
    }
  });
  document.documentElement.lang = language;
  document.title =
    language === "en"
      ? content.displayName + " | Portfolio"
      : content.displayName + " | ポートフォリオ";
  const descriptionMeta = document.querySelector('meta[name="description"]');
  if (descriptionMeta) {
    descriptionMeta.content = ui.metaDescription;
  }
  const canonicalUrl =
    window.location.origin +
    window.location.pathname +
    (language === "en" ? "?lang=en" : "");
  const canonicalLink = document.querySelector('link[rel="canonical"]');
  if (canonicalLink) {
    canonicalLink.href = canonicalUrl;
  }
  const socialTitle =
    language === "en"
      ? content.displayName + " | Portfolio"
      : content.displayName + " | ポートフォリオ";
  const socialDescription = document.querySelector('meta[property="og:description"]');
  if (socialDescription) {
    socialDescription.content = ui.metaDescription;
  }
  const socialTitleMeta = document.querySelector('meta[property="og:title"]');
  if (socialTitleMeta) {
    socialTitleMeta.content = socialTitle;
  }
  const socialUrlMeta = document.querySelector('meta[property="og:url"]');
  if (socialUrlMeta) {
    socialUrlMeta.content = canonicalUrl;
  }
  const socialLocale = document.querySelector('meta[property="og:locale"]');
  if (socialLocale) {
    socialLocale.content = language === "en" ? "en_US" : "ja_JP";
  }
  const socialAlternateLocale = document.querySelector('meta[property="og:locale:alternate"]');
  if (socialAlternateLocale) {
    socialAlternateLocale.content = language === "en" ? "ja_JP" : "en_US";
  }
  const twitterTitle = document.querySelector('meta[name="twitter:title"]');
  if (twitterTitle) {
    twitterTitle.content = socialTitle;
  }
  const twitterDescription = document.querySelector('meta[name="twitter:description"]');
  if (twitterDescription) {
    twitterDescription.content = ui.metaDescription;
  }
  document.querySelector(".wordmark").setAttribute(
    "aria-label",
    language === "en" ? content.displayName + ", home" : content.displayName + "、先頭へ"
  );
  document.getElementById("site-nav").setAttribute("aria-label", ui.navLabel);
  document.getElementById("language-switch").setAttribute("aria-label", ui.languageLabel);
  document.getElementById("contact-links").setAttribute("aria-label", ui.contactLabel);
  document.querySelectorAll("#language-switch a").forEach(function (link) {
    const linkLanguage = new URL(link.href).searchParams.get("lang") || "ja";
    if (linkLanguage === language) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  const featuredProjects = validItems(content.featuredProjects).filter(function (project) {
    return nonEmptyText(project.title);
  });
  const research =
    content.research &&
    typeof content.research === "object" &&
    nonEmptyText(content.research.title)
      ? content.research
      : null;
  const otherGroups = validGroups(content.otherGroups);
  const codeSamples = validItems(content.codeSamples).filter(function (sample) {
    return nonEmptyText(sample.title) && nonEmptyText(sample.code);
  });
  const displayName = nonEmptyText(content.displayName) || "Portfolio";
  const affiliation = nonEmptyText(content.affiliation);
  const headline = nonEmptyText(content.headline);
  const introduction = nonEmptyText(content.introduction);
  const hero = document.getElementById("about");

  const wordmark = document.querySelector(".wordmark");
  wordmark.textContent = displayName;
  document.querySelector(".footer-label").textContent = displayName;

  renderHero();
  renderNavigation();
  renderFeaturedProjects();
  renderCodeSamples();
  renderResearch();
  renderOtherGroups();
  renderPublicLinks();

  function nonEmptyText(value) {
    return typeof value === "string" ? value.trim() : "";
  }

  function validItems(items) {
    if (!Array.isArray(items)) {
      return [];
    }
    return items.filter(function (item) {
      return item && typeof item === "object";
    });
  }

  function validGroups(groups) {
    return validItems(groups).filter(function (group) {
      return nonEmptyText(group.title) && validOtherItems(group.items).length > 0;
    });
  }

  function validOtherItems(items) {
    return validItems(items).filter(function (item) {
      return nonEmptyText(item.title);
    });
  }

  function appendText(parent, tagName, className, text) {
    const element = document.createElement(tagName);
    if (className) {
      element.className = className;
    }
    element.textContent = text;
    parent.appendChild(element);
    return element;
  }

  function renderHero() {
    if (!affiliation && !headline && !introduction) {
      hero.hidden = true;
      const worksTitle = document.getElementById("works-title");
      const pageTitle = document.createElement("h1");
      pageTitle.id = worksTitle.id;
      pageTitle.className = worksTitle.className;
      pageTitle.textContent = worksTitle.textContent;
      worksTitle.replaceWith(pageTitle);
      return;
    }

    hero.hidden = false;
    const affiliationElement = document.getElementById("affiliation");
    affiliationElement.textContent = affiliation;
    affiliationElement.hidden = !affiliation;

    const title = document.getElementById("hero-title");
    title.textContent = headline || introduction;
    const description = document.getElementById("hero-description");
    description.textContent = headline && introduction ? introduction : "";
    description.hidden = !description.textContent;

    const focusAreasContainer = document.getElementById("focus-areas");
    const focusAreas = Array.isArray(content.focusAreas)
      ? content.focusAreas.filter(function (area) {
          return nonEmptyText(area);
        })
      : [];
    focusAreasContainer.setAttribute("aria-label", ui.focusAreasLabel);
    focusAreas.forEach(function (area) {
      appendText(focusAreasContainer, "li", "", nonEmptyText(area));
    });
    focusAreasContainer.hidden = focusAreas.length === 0;

    const actions = document.getElementById("hero-actions");
    const worksLink = appendText(actions, "a", "hero-action hero-action-primary", ui.heroWorksLink);
    worksLink.href = "#works";

    const profile = validItems(content.publicLinks).find(function (item) {
      return nonEmptyText(item.label) && validPublicUrl(item.url);
    });
    const profileUrl = profile ? validPublicUrl(profile.url) : "";
    if (profileUrl) {
      const profileLink = appendText(
        actions,
        "a",
        "hero-action hero-action-secondary",
        ui.heroProfileLink
      );
      profileLink.href = profileUrl;
      profileLink.target = "_blank";
      profileLink.rel = "noopener noreferrer";
    }
  }

  function renderNavigation() {
    const nav = document.getElementById("site-nav");
    if (!hero.hidden) {
      appendTextLink(nav, "#about", ui.navAbout);
    }
    appendTextLink(nav, "#works", ui.navWorks);
    appendTextLink(nav, "./gallery.html", ui.navGallery);
    if (codeSamples.length) {
      appendTextLink(nav, "#code-section", ui.navCode);
    }
    if (research) {
      appendTextLink(nav, "#research-section", ui.navResearch);
    }
    if (otherGroups.length) {
      appendTextLink(nav, "#other-section", ui.navOther);
    }
  }

  function appendTextLink(parent, href, text) {
    const link = document.createElement("a");
    link.href = href;
    link.textContent = text;
    parent.appendChild(link);
  }

  function renderFeaturedProjects() {
    const list = document.getElementById("featured-list");
    const additionalList = document.getElementById("additional-featured-list");
    const additionalSection = document.getElementById("additional-projects");
    const emptyState = document.getElementById("empty-state");
    const featuredLimit = 3;
    const primaryProjects = featuredProjects.slice(0, featuredLimit);
    const additionalProjects = featuredProjects.slice(featuredLimit);
    const totalCount =
      featuredProjects.length +
      (research && nonEmptyText(research.title) ? 1 : 0) +
      otherGroups.reduce(function (count, group) {
        return count + validItems(group.items).length;
      }, 0);

    if (featuredProjects.length) {
      document.getElementById("works-count").textContent =
        String(primaryProjects.length).padStart(2, "0") + " FEATURED";
      primaryProjects.forEach(function (project, index) {
        list.appendChild(createProjectCard(project, index));
      });
    } else {
      list.hidden = true;
      document.getElementById("works-count").textContent = "";
      emptyState.hidden = totalCount !== 0;
    }

    if (additionalProjects.length) {
      additionalSection.hidden = false;
      additionalProjects.forEach(function (project, index) {
        additionalList.appendChild(
          createProjectCard(project, featuredLimit + index)
        );
      });
    }
  }

  function createProjectCard(project, index) {
    const article = document.createElement("article");
    article.className = "project-card";

    const topLine = document.createElement("div");
    topLine.className = "project-topline";
    appendText(topLine, "span", "project-number", String(index + 1).padStart(2, "0"));
    const label = nonEmptyText(project.label);
    if (label) {
      appendText(topLine, "span", "project-category", label);
    }
    article.appendChild(topLine);

    const title = nonEmptyText(project.title);
    if (title) {
      appendText(article, hero.hidden ? "h2" : "h3", "project-title", title);
    }

    const summary = nonEmptyText(project.summary);
    if (summary) {
      appendText(article, "p", "project-summary", summary);
    }

    renderCaseStudy(article, project.caseStudy);

    const image = validImage(project.image);
    if (image) {
      const figure = document.createElement("figure");
      figure.className = "project-image";
      const imageElement = document.createElement("img");
      imageElement.src = image.src;
      imageElement.alt = image.alt;
      imageElement.loading = "lazy";
      figure.appendChild(imageElement);
      article.appendChild(figure);
    }

    renderDetails(article, project.details);
    renderTechnologies(article, project.technologies);
    renderProjectLinks(article, project);
    return article;
  }

  function renderCaseStudy(parent, sections) {
    const items = validItems(sections).filter(function (section) {
      return nonEmptyText(section.label) && nonEmptyText(section.text);
    });
    if (!items.length) {
      return;
    }

    const disclosure = document.createElement("details");
    disclosure.className = "case-study";
    const summary = document.createElement("summary");
    summary.textContent = ui.caseStudy;
    disclosure.appendChild(summary);

    const content = document.createElement("div");
    content.className = "case-study-content";
    items.forEach(function (item) {
      const section = document.createElement("section");
      section.className = "case-study-item";
      appendText(section, "h4", "case-study-label", nonEmptyText(item.label));
      appendText(section, "p", "case-study-text", nonEmptyText(item.text));
      content.appendChild(section);
    });
    disclosure.appendChild(content);
    parent.appendChild(disclosure);
  }

  function renderDetails(parent, details) {
    validItems(details).forEach(function (detail) {
      const label = nonEmptyText(detail.label);
      const text = nonEmptyText(detail.text);
      if (!label || !text) {
        return;
      }
      const disclosure = document.createElement("details");
      disclosure.className = "project-detail";
      const summary = document.createElement("summary");
      summary.textContent = label;
      disclosure.appendChild(summary);
      appendText(disclosure, "p", "detail-text", text);
      parent.appendChild(disclosure);
    });
  }

  function renderTechnologies(parent, technologies) {
    const items = Array.isArray(technologies)
      ? technologies.filter(function (technology) {
          return nonEmptyText(technology);
        })
      : [];
    if (!items.length) {
      return;
    }
    const list = document.createElement("ul");
    list.className = "technology-list";
    list.setAttribute("aria-label", ui.technologies);
    items.forEach(function (technology) {
      appendText(list, "li", "", technology.trim());
    });
    parent.appendChild(list);
  }

  function renderResearch() {
    if (!research || !nonEmptyText(research.title)) {
      return;
    }
    const section = document.getElementById("research-section");
    const card = document.getElementById("research-card");
    section.hidden = false;
    const label = nonEmptyText(research.label);
    if (label) {
      appendText(card, "p", "research-label", label);
    }
    appendText(card, "h3", "project-title", research.title.trim());
    const summary = nonEmptyText(research.summary);
    if (summary) {
      appendText(card, "p", "project-summary", summary);
    }
    renderDetails(card, research.details);
  }

  function renderCodeSamples() {
    if (!codeSamples.length) {
      return;
    }

    const section = document.getElementById("code-section");
    const container = document.getElementById("code-samples");
    section.hidden = false;

    codeSamples.forEach(function (sample) {
      const card = document.createElement("article");
      card.className = "code-sample";

      const heading = document.createElement("div");
      heading.className = "code-sample-heading";
      const project = nonEmptyText(sample.project);
      if (project) {
        appendText(heading, "p", "code-sample-project", project);
      }
      const language = nonEmptyText(sample.language);
      if (language) {
        appendText(heading, "span", "code-sample-language", language);
      }
      card.appendChild(heading);

      const title = nonEmptyText(sample.title);
      if (title) {
        appendText(card, "h3", "code-sample-title", title);
      }
      renderTechnologies(card, sample.technologies);

      const source = nonEmptyText(sample.source);
      if (source) {
        appendText(card, "p", "code-sample-source", ui.sourcePrefix + source);
      }

      const disclosure = document.createElement("details");
      disclosure.className = "code-sample-details";
      const summary = document.createElement("summary");
      summary.textContent = ui.codeShow;
      disclosure.appendChild(summary);

      const pre = document.createElement("pre");
      pre.className = "code-sample-pre";
      const code = document.createElement("code");
      code.textContent = nonEmptyText(sample.code);
      pre.appendChild(code);
      disclosure.appendChild(pre);
      card.appendChild(disclosure);

      const readingGuide = Array.isArray(sample.readingGuide)
        ? sample.readingGuide.filter(function (item) {
            return nonEmptyText(item);
          })
        : [];
      if (readingGuide.length) {
        const guide = document.createElement("div");
        guide.className = "code-reading-guide";
        appendText(guide, "h4", "code-reading-title", ui.codeReadingTitle);
        const list = document.createElement("ul");
        readingGuide.forEach(function (point) {
          appendText(list, "li", "", nonEmptyText(point));
        });
        guide.appendChild(list);
        card.appendChild(guide);
      }

      const note = nonEmptyText(sample.note);
      if (note) {
        appendText(card, "p", "code-sample-note", note);
      }

      container.appendChild(card);
    });
  }

  function renderOtherGroups() {
    if (!otherGroups.length) {
      return;
    }
    document.getElementById("other-section").hidden = false;
    const container = document.getElementById("other-groups");
    otherGroups.forEach(function (group) {
      const items = validOtherItems(group.items);
      const disclosure = document.createElement("details");
      disclosure.className = "other-group";
      const summary = document.createElement("summary");
      appendText(summary, "span", "other-group-title", group.title.trim());
      appendText(summary, "span", "other-group-count", ui.itemCount(items.length));
      disclosure.appendChild(summary);

      const list = document.createElement("ul");
      list.className = "other-project-list";
      items.forEach(function (item) {
        const entry = document.createElement("li");
        const title = nonEmptyText(item.title);
        const description = nonEmptyText(item.description);
        if (title) {
          appendText(entry, "h3", "other-project-title", title);
        }
        if (description) {
          appendText(entry, "p", "other-project-description", description);
        }
        if (validPublicUrl(item.demoUrl)) {
          const links = document.createElement("div");
          links.className = "project-links";
          appendExternalLink(links, item.demoUrl, ui.demoLink);
          entry.appendChild(links);
        }
        list.appendChild(entry);
      });
      disclosure.appendChild(list);
      container.appendChild(disclosure);
    });
  }

  function validImage(image) {
    if (!image || typeof image !== "object") {
      return null;
    }
    const src = nonEmptyText(image.src);
    const alt = nonEmptyText(image.alt);
    if (!src || !alt || /^(?:[a-z][a-z0-9+.-]*:|\/|\\)/i.test(src)) {
      return null;
    }
    return { src: src, alt: alt };
  }

  function renderProjectLinks(parent, project) {
    const links = document.createElement("div");
    links.className = "project-links";
    appendExternalLink(links, project.demoUrl, ui.demoLink);
    appendExternalLink(links, project.sourceUrl, ui.sourceLink);
    if (links.childElementCount) {
      parent.appendChild(links);
    }
  }

  function appendExternalLink(parent, value, label) {
    const href = validPublicUrl(value);
    if (!href) {
      return;
    }
    const link = document.createElement("a");
    link.href = href;
    link.textContent = label;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    parent.appendChild(link);
  }

  function validPublicUrl(value) {
    const text = nonEmptyText(value);
    if (!text) {
      return "";
    }
    try {
      const url = new URL(text);
      return url.protocol === "https:" || url.protocol === "http:" ? url.href : "";
    } catch (error) {
      return "";
    }
  }

  function renderPublicLinks() {
    const container = document.getElementById("contact-links");
    validItems(content.publicLinks).forEach(function (item) {
      const label = nonEmptyText(item.label);
      const href = validPublicUrl(item.url);
      if (label && href) {
        appendExternalLink(container, href, label);
        container.hidden = false;
      }
    });
  }
})();
