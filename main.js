(function () {
  "use strict";

  const content = window.portfolioContent || {};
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

  document.title = displayName + " | Portfolio";
  const wordmark = document.querySelector(".wordmark");
  wordmark.textContent = displayName;
  wordmark.setAttribute("aria-label", displayName + "、先頭へ");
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
  }

  function renderNavigation() {
    const nav = document.getElementById("site-nav");
    if (!hero.hidden) {
      appendTextLink(nav, "#about", "プロフィール");
    }
    appendTextLink(nav, "#works", "代表作");
    if (codeSamples.length) {
      appendTextLink(nav, "#code-section", "コード・技術");
    }
    if (research) {
      appendTextLink(nav, "#research-section", "研究計画");
    }
    if (otherGroups.length) {
      appendTextLink(nav, "#other-section", "その他の制作");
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
    const emptyState = document.getElementById("empty-state");
    const totalCount =
      featuredProjects.length +
      (research && nonEmptyText(research.title) ? 1 : 0) +
      otherGroups.reduce(function (count, group) {
        return count + validItems(group.items).length;
      }, 0);

    if (featuredProjects.length) {
      document.getElementById("works-count").textContent =
        String(featuredProjects.length).padStart(2, "0") + " FEATURED";
      featuredProjects.forEach(function (project, index) {
        list.appendChild(createProjectCard(project, index));
      });
    } else {
      list.hidden = true;
      document.getElementById("works-count").textContent = "";
      emptyState.hidden = totalCount !== 0;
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
    summary.textContent = "制作の詳しい内容を見る";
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
    list.setAttribute("aria-label", "分野・使用技術");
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
        appendText(card, "p", "code-sample-source", "出典: " + source);
      }

      const disclosure = document.createElement("details");
      disclosure.className = "code-sample-details";
      const summary = document.createElement("summary");
      summary.textContent = "コードを表示";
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
        appendText(guide, "h4", "code-reading-title", "コードの読みどころ");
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
      appendText(summary, "span", "other-group-count", String(items.length) + "件");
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
    appendExternalLink(links, project.demoUrl, "デモを見る");
    appendExternalLink(links, project.sourceUrl, "コードを見る");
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
