/* ============================================
   section-animations.js
   All GSAP ScrollTrigger section animations

   Sections:
   1. Portfolio  - Magnetic Grid Snap
   2. Skills     - Fan Spread from Corner
   3. Testimonials - Slot Machine Roll
   4. Pricing    - Brick Wall Build
   5. About      - Wave Cascade (stats + tech stack)
   6. Contact    - Wave Cascade (socials) + Form Build-Up
   7. Hero       - Letter Drop & Bounce (line 1) + 3D Flip (lines 2 & 3)
   8. H2 Headings - Domino Tip (scrubbed)
   9. Paragraphs - Highlight Sweep (scrubbed)
   ============================================ */

document.addEventListener("DOMContentLoaded", () => {
  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") {
    console.warn("GSAP / ScrollTrigger not loaded");
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  function waitForHeroReady(line1, line2, line3) {
    function waitWindowLoad() {
      if (document.readyState === "complete") return Promise.resolve();
      return new Promise(function (resolve) {
        window.addEventListener("load", resolve, { once: true });
      });
    }

    function waitFonts() {
      if (!document.fonts || !document.fonts.load) return Promise.resolve();

      var c1 = line1 ? getComputedStyle(line1) : null;
      var c2 = line2 ? getComputedStyle(line2) : null;
      var c3 = line3 ? getComputedStyle(line3) : null;

      var jobs = [];
      if (c1) jobs.push(document.fonts.load(c1.font || '700 78px "Playfair Display"'));
      if (c2) jobs.push(document.fonts.load(c2.font || '400 126px "Anton"'));
      if (c3) jobs.push(document.fonts.load(c3.font || '400 126px "Anton"'));
      jobs.push(document.fonts.ready);

      return Promise.all(jobs).catch(function () {
        return Promise.resolve();
      });
    }

    function waitLayoutFrames() {
      return new Promise(function (resolve) {
        requestAnimationFrame(function () {
          requestAnimationFrame(resolve);
        });
      });
    }

    return waitWindowLoad().then(waitFonts).then(waitLayoutFrames);
  }

  function splitHeroLine(el, className, clipLine) {
    var text = (el.textContent || "").replace(/\s+/g, " ").trim();

    el.textContent = "";
    el.style.whiteSpace = "nowrap";
    el.style.overflow = clipLine ? "hidden" : "visible";

    var frag = document.createDocumentFragment();
    var spans = [];

    for (var i = 0; i < text.length; i++) {
      var ch = text[i];

      if (ch === " ") {
        frag.appendChild(document.createTextNode(" "));
        continue;
      }

      var span = document.createElement("span");
      span.className = className;
      span.style.display = "inline-block";
      span.style.backfaceVisibility = "hidden";
      span.style.transformOrigin = "50% 80%";
      span.style.lineHeight = "inherit";
      span.style.verticalAlign = "baseline";
      span.textContent = ch;

      frag.appendChild(span);
      spans.push(span);
    }

    el.appendChild(frag);
    return spans;
  }

  function splitIntoWords(el, className) {
    var text = el.textContent.trim();
    el.textContent = "";
    var words = text.split(/\s+/);
    var spans = [];
    for (var i = 0; i < words.length; i++) {
      var span = document.createElement("span");
      span.className = className;
      span.style.display = "inline-block";
      span.textContent = words[i];
      el.appendChild(span);
      spans.push(span);
      if (i < words.length - 1) {
        el.appendChild(document.createTextNode(" "));
      }
    }
    return spans;
  }

  function initHeroLetters() {
    var line1 = document.querySelector(".hero-line--1");
    var line2 = document.querySelector(".hero-line--2");
    var line3 = document.querySelector(".hero-line--3:not(.hero-line--3-stroke)");
    var line3stroke = document.querySelector(".hero-line--3.hero-line--3-stroke");

    if (!line1 && !line2 && !line3) return;

    waitForHeroReady(line1, line2, line3).then(function () {
      var letters1 = line1 ? splitHeroLine(line1, "hero-letter", true) : [];
      var letters2 = line2 ? splitHeroLine(line2, "hero-letter", false) : [];
      var letters3 = line3 ? splitHeroLine(line3, "hero-letter", false) : [];

      var letters3s = [];
      if (line3stroke && line3) {
        line3stroke.innerHTML = line3.innerHTML;
        line3stroke.style.whiteSpace = "nowrap";
        line3stroke.style.overflow = "visible";
        letters3s = line3stroke.querySelectorAll(".hero-letter");
      }

      if (letters1.length) gsap.set(letters1, { opacity: 0, y: -80, scaleY: 1.4 });
      if (letters2.length) gsap.set(letters2, { opacity: 0, rotateX: -90, y: 20, transformPerspective: 800 });
      if (letters3.length) gsap.set(letters3, { opacity: 0, rotateX: -90, y: 20, transformPerspective: 800 });
      if (letters3s.length) gsap.set(letters3s, { opacity: 0, rotateX: -90, y: 20, transformPerspective: 800 });

      function triggerHeroLetters() {
        var baseDelay = 0.1;

        // Reveal the block now that fonts + splits are ready
        var textBlock = document.querySelector('.hero-text-block');
        if (textBlock) textBlock.style.visibility = '';

        if (letters1.length) {
          gsap.to(letters1, {
            opacity: 1,
            y: 0,
            scaleY: 1,
            duration: 0.9,
            ease: "bounce.out",
            stagger: 0.03,
            delay: baseDelay,
          });
        }

        if (letters2.length) {
          gsap.to(letters2, {
            opacity: 1,
            rotateX: 0,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            stagger: 0.025,
            delay: baseDelay + 0.8,
            transformPerspective: 800,
          });
        }

        if (letters3.length) {
          gsap.to(letters3, {
            opacity: 1,
            rotateX: 0,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            stagger: 0.025,
            delay: baseDelay + 1.2,
            transformPerspective: 800,
          });
        }

        if (letters3s.length) {
          gsap.to(letters3s, {
            opacity: 1,
            rotateX: 0,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            stagger: 0.025,
            delay: baseDelay + 1.2,
            transformPerspective: 800,
          });
        }

        var heroSection = document.getElementById("hero");
        if (heroSection) heroSection.classList.add("hero-loaded");
      }

      var hasPreloader = !!document.getElementById("preloader");
      setTimeout(triggerHeroLetters, hasPreloader ? 1700 : 0);
    });
  }

  function initH2Domino() {
    var headings = document.querySelectorAll(".section-title, .about-v2-heading, .contact-heading");

    headings.forEach(function (heading) {
      if (heading.getAttribute("data-domino-init")) return;
      heading.setAttribute("data-domino-init", "true");

      var allLetterSpans = [];

      function processNode(node) {
        if (node.nodeType === 3) {
          var text = node.textContent || "";
          var fragment = document.createDocumentFragment();
          var words = text.split(" ");

          words.forEach(function (word, wordIndex) {
            if (word.length) {
              var wordWrap = document.createElement("span");
              wordWrap.className = "domino-word";
              wordWrap.style.display = "inline-block";
              wordWrap.style.whiteSpace = "nowrap";

              for (var i = 0; i < word.length; i++) {
                var span = document.createElement("span");
                span.className = "domino-letter";
                span.style.display = "inline-block";
                span.textContent = word[i];
                wordWrap.appendChild(span);
                allLetterSpans.push(span);
              }

              fragment.appendChild(wordWrap);
            }

            if (wordIndex < words.length - 1) {
              fragment.appendChild(document.createTextNode(" "));
            }
          });

          node.parentNode.replaceChild(fragment, node);
        } else if (node.nodeType === 1) {
          var children = Array.prototype.slice.call(node.childNodes);
          children.forEach(function (child) {
            processNode(child);
          });
        }
      }

      var childNodes = Array.prototype.slice.call(heading.childNodes);
      childNodes.forEach(function (child) {
        processNode(child);
      });

      if (!allLetterSpans.length) return;

      var total = allLetterSpans.length;
      var center = total / 2;

      heading.style.overflow = "visible";

      var tl = gsap.timeline({
        scrollTrigger: {
          trigger: heading,
          start: "top 98%",
          end: "top 8%",
          scrub: 2.2,
        },
      });

      allLetterSpans.forEach(function (letter, i) {
        var offset = i - center;
        tl.fromTo(
          letter,
          { opacity: 0, rotateZ: -90, x: -10 + offset * 5, transformOrigin: "bottom left" },
          { opacity: 1, rotateZ: 0, x: 0, duration: 0.6, ease: "back.out(1.5)", transformOrigin: "bottom left" },
          i * 0.03
        );
      });
    });
  }

  function initParagraphSweep() {
    var paragraphs = document.querySelectorAll(".section-subtitle, .about-v2-bio, .contact-subheading");
    var skillsDesc = document.querySelector(".skills-header-right p");
    var allParagraphs = Array.prototype.slice.call(paragraphs);
    if (skillsDesc) allParagraphs.push(skillsDesc);

    allParagraphs.forEach(function (para) {
      if (para.getAttribute("data-sweep-init")) return;
      para.setAttribute("data-sweep-init", "true");

      var words = splitIntoWords(para, "sweep-word");
      if (!words.length) return;

      gsap.set(words, { opacity: 0.15 });

      var tl = gsap.timeline({
        scrollTrigger: {
          trigger: para,
          start: "top 98%",
          end: "top 8%",
          scrub: 2.2,
        },
      });

      words.forEach(function (word, i) {
        tl.fromTo(word, { opacity: 0.15 }, { opacity: 1, duration: 0.3, ease: "none" }, i * 0.03);
      });
    });
  }

  function initPortfolio() {
    var grid = document.querySelector(".portfolio-grid");
    var cards = gsap.utils.toArray(".portfolio-card");
    var tabs = document.querySelectorAll(".filter-tab");

    if (!grid || !cards.length) return;

    var section = grid.closest("section") || grid.parentElement;
    if (section) section.style.overflow = "hidden";
    grid.style.overflow = "visible";

    var portfolioResizeTimer = null;
    var filterBusy = false;

    function getScatterState(index) {
      var angle = index * 0.9 + Math.random() * 1.8;
      var radiusX = 160 + Math.random() * 220;
      var radiusY = 90 + Math.random() * 140;
      var dir = index % 2 === 0 ? -1 : 1;

      return {
        x: Math.cos(angle) * radiusX * dir,
        y: Math.sin(angle) * radiusY + (Math.random() * 90 - 45),
        rotation: (Math.random() - 0.5) * 18,
        scale: 0.88 + Math.random() * 0.08,
        opacity: 0.18 + Math.random() * 0.24,
      };
    }

    function isInViewport(card) {
      var rect = card.getBoundingClientRect();
      return rect.top < window.innerHeight && rect.bottom > 0;
    }

    function killCard(card) {
      if (card._st) {
        card._st.kill();
        card._st = null;
      }
      if (card._tween) {
        card._tween.kill();
        card._tween = null;
      }
      gsap.killTweensOf(card);
    }

    function killAllPortfolio() {
      cards.forEach(function (card) {
        killCard(card);
      });
    }

    function buildScrubTrigger(card, index) {
      killCard(card);
      card._scatter = getScatterState(index);
      card.style.willChange = "transform, opacity";

      card._tween = gsap.fromTo(
        card,
        card._scatter,
        {
          x: 0,
          y: 0,
          rotation: 0,
          scale: 1,
          opacity: 1,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: card,
            start: "top bottom",
            end: "top 30%",
            scrub: 2.3,
          },
        }
      );
      card._st = card._tween.scrollTrigger;
    }

    function buildWatcher(card, index) {
      killCard(card);
      gsap.set(card, { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1 });

      card._st = ScrollTrigger.create({
        trigger: card,
        start: "top bottom",
        onLeaveBack: function () {
          if (!filterBusy) buildScrubTrigger(card, index);
        },
      });
    }

    function initPortfolioTriggers() {
      cards.forEach(function (card, index) {
        if (card.style.display === "none") {
          card._scatter = getScatterState(index);
          gsap.set(card, card._scatter);
          return;
        }
        buildScrubTrigger(card, index);
      });
    }

    initPortfolioTriggers();

    if (tabs.length) {
      tabs.forEach(function (tab) {
        tab.addEventListener("click", function () {
          if (filterBusy) return;
          filterBusy = true;

          tabs.forEach(function (t) {
            t.classList.remove("active");
          });
          tab.classList.add("active");

          var filter = tab.getAttribute("data-filter");
          killAllPortfolio();

          var toShow = [];
          var toHide = [];

          cards.forEach(function (card, index) {
            var cats = (card.getAttribute("data-category") || "")
              .split(",")
              .map(function (c) {
                return c.trim();
              })
              .filter(Boolean);

            var matches = filter === "all" || cats.includes(filter);

            if (matches) {
              card.style.display = "";
              card._scatter = getScatterState(index);
              gsap.set(card, card._scatter);
              toShow.push({ card: card, index: index });
            } else {
              toHide.push({ card: card, index: index });
            }
          });

          toHide.forEach(function (item) {
            var scatter = getScatterState(item.index);
            gsap.to(item.card, {
              x: scatter.x,
              y: scatter.y,
              rotation: scatter.rotation,
              scale: scatter.scale,
              opacity: 0,
              duration: 0.7,
              ease: "power2.in",
              overwrite: true,
              onComplete: function () {
                item.card.style.display = "none";
              },
            });
          });

          requestAnimationFrame(function () {
            requestAnimationFrame(function () {
              var staggerIndex = 0;
              var revealedCards = [];
              var belowCards = [];

              toShow.forEach(function (item) {
                if (isInViewport(item.card)) {
                  gsap.to(item.card, {
                    x: 0,
                    y: 0,
                    rotation: 0,
                    scale: 1,
                    opacity: 1,
                    duration: 1.6,
                    delay: staggerIndex * 0.12,
                    ease: "power2.out",
                    overwrite: true,
                  });
                  revealedCards.push(item);
                  staggerIndex++;
                } else {
                  belowCards.push(item);
                }
              });

              gsap.delayedCall(staggerIndex * 0.12 + 1.7, function () {
                revealedCards.forEach(function (item) {
                  buildWatcher(item.card, item.index);
                });
                belowCards.forEach(function (item) {
                  buildScrubTrigger(item.card, item.index);
                });
                filterBusy = false;
              });
            });
          });
        });
      });
    }

    window.addEventListener("resize", function () {
      clearTimeout(portfolioResizeTimer);
      portfolioResizeTimer = setTimeout(function () {
        if (!filterBusy) {
          killAllPortfolio();
          initPortfolioTriggers();
          ScrollTrigger.refresh();
        }
      }, 180);
    });
  }

  function initSkills() {
    var grid = document.querySelector(".skills-grid");
    var cards = gsap.utils.toArray(".skill-card");

    if (!grid || !cards.length) return;

    var section = grid.closest("section") || grid.parentElement;
    if (section) section.style.overflow = "hidden";
    grid.style.overflow = "visible";

    var fanTimeline = null;
    var skillsResizeTimer = null;

    function getVisibleCards() {
      return cards.filter(function (card) {
        return getComputedStyle(card).display !== "none";
      });
    }

    function buildFanSpread() {
      if (fanTimeline) {
        if (fanTimeline.scrollTrigger) fanTimeline.scrollTrigger.kill();
        fanTimeline.kill();
        fanTimeline = null;
      }

      var visibleCards = getVisibleCards();
      if (!visibleCards.length) return;

      var gridRect = grid.getBoundingClientRect();
      var originX = gridRect.left + 28;
      var originY = gridRect.bottom - 28;
      var maxAngle = 34;
      var angleStep = visibleCards.length > 1 ? maxAngle / (visibleCards.length - 1) : 0;

      var cardData = visibleCards.map(function (card, index) {
        var rect = card.getBoundingClientRect();
        var cardCenterX = rect.left + rect.width / 2;
        var cardCenterY = rect.top + rect.height / 2;

        return {
          card: card,
          index: index,
          x: originX - cardCenterX,
          y: originY - cardCenterY,
          rotation: -26 + index * angleStep,
        };
      });

      cardData.forEach(function (item) {
        item.card.style.willChange = "transform, opacity";
        item.card.style.transformOrigin = "left bottom";

        gsap.set(item.card, {
          x: item.x - item.index * 5,
          y: item.y + item.index * 3,
          rotation: item.rotation,
          scale: 0.84,
          opacity: Math.max(0.22, 0.82 - item.index * 0.06),
          zIndex: visibleCards.length - item.index,
          transformPerspective: 900,
        });
      });

      fanTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: grid,
          start: "top 88%",
          end: "bottom 35%",
          scrub: 2.2,
        },
      });

      cardData.forEach(function (item, order) {
        fanTimeline.to(
          item.card,
          {
            x: 0,
            y: 0,
            rotation: 0,
            scale: 1,
            opacity: 1,
            zIndex: 1,
            duration: 0.72,
            ease: "back.out(1.45)",
          },
          order * 0.11
        );
      });
    }

    buildFanSpread();

    window.addEventListener("resize", function () {
      clearTimeout(skillsResizeTimer);
      skillsResizeTimer = setTimeout(function () {
        buildFanSpread();
        ScrollTrigger.refresh();
      }, 180);
    });
  }

  function initTestimonials() {
    var grid = document.querySelector(".testimonials-grid");
    var cards = gsap.utils.toArray(".testimonial-card");

    if (!grid || !cards.length) return;

    var section = grid.closest("section") || grid.parentElement;
    if (section) section.style.overflow = "hidden";

    grid.classList.remove("active");
    cards.forEach(function (card) {
      card.classList.remove("reveal", "active");
    });

    grid.style.perspective = "1000px";

    cards.forEach(function (card) {
      card.style.willChange = "transform, opacity";
      gsap.set(card, {
        yPercent: -120,
        opacity: 0,
        rotationX: -35,
        scale: 0.88,
        transformPerspective: 800,
        transformOrigin: "center top",
      });
    });

    var tl = gsap.timeline({
      scrollTrigger: {
        trigger: grid,
        start: "top 85%",
        toggleActions: "play none none reverse",
      },
    });

    tl.to(cards, {
      yPercent: 0,
      opacity: 1,
      rotationX: 0,
      scale: 1,
      duration: 0.75,
      ease: "back.out(1.6)",
      stagger: { each: 0.09, from: "start" },
    });
  }

  function initPricing() {
    var section = document.getElementById("pricing");
    var groups = gsap.utils.toArray("#pricing .pricing-grid, #pricing .standalone-cards");

    if (!section || !groups.length) return;

    var brickTimelines = [];
    var pricingResizeTimer = null;

    function getVisibleCards(group) {
      return gsap
        .utils.toArray(".pricing-card", group)
        .filter(function (card) {
          return getComputedStyle(card).display !== "none";
        });
    }

    function getRows(group) {
      var visibleCards = getVisibleCards(group);
      var tolerance = 12;
      var rows = [];

      visibleCards.forEach(function (card, index) {
        var rect = card.getBoundingClientRect();
        var top = Math.round(rect.top);
        var existingRow = rows.find(function (row) {
          return Math.abs(row.top - top) <= tolerance;
        });

        if (existingRow) {
          existingRow.items.push({ card: card, index: index, left: rect.left });
        } else {
          rows.push({ top: top, items: [{ card: card, index: index, left: rect.left }] });
        }
      });

      rows.sort(function (a, b) {
        return a.top - b.top;
      });
      rows.forEach(function (row) {
        row.items.sort(function (a, b) {
          return a.left - b.left;
        });
      });
      return rows;
    }

    function setInitialStates(rows) {
      rows.forEach(function (row, rowIndex) {
        var dir = rowIndex % 2 === 0 ? -1 : 1;
        row.items.forEach(function (item) {
          item.card.style.willChange = "transform, opacity";
          gsap.set(item.card, { x: dir * 140, y: 24, scale: 0.96, opacity: 0 });
        });
      });
    }

    function killAllTimelines() {
      brickTimelines.forEach(function (tl) {
        if (tl.scrollTrigger) tl.scrollTrigger.kill();
        tl.kill();
      });
      brickTimelines = [];
    }

    function buildGroupBrickWall(group) {
      var rows = getRows(group);
      if (!rows.length) return;

      setInitialStates(rows);

      var tl = gsap.timeline({
        scrollTrigger: {
          trigger: group,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      rows.forEach(function (row, rowIndex) {
        var orderedItems = rowIndex % 2 === 0 ? row.items : row.items.slice().reverse();

        tl.to(
          orderedItems.map(function (item) {
            return item.card;
          }),
          {
            x: 0,
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.72,
            ease: "power3.out",
            stagger: { each: 0.08, from: "start" },
            overwrite: true,
          },
          rowIndex * 0.22
        );
      });

      brickTimelines.push(tl);
    }

    function buildAllBrickWalls() {
      killAllTimelines();
      groups.forEach(function (group) {
        buildGroupBrickWall(group);
      });
    }

    buildAllBrickWalls();

    window.addEventListener("resize", function () {
      clearTimeout(pricingResizeTimer);
      pricingResizeTimer = setTimeout(function () {
        buildAllBrickWalls();
        ScrollTrigger.refresh();
      }, 180);
    });
  }

  function initAboutStack() {
    var waveGroups = [
      {
        container: document.querySelector(".about-v2-stats"),
        items: ".about-v2-stat",
        start: "top 88%",
        baseY: 56,
        waveY: 26,
        driftX: 18,
        tilt: 4,
        step: 0.08,
      },
      {
        container: document.querySelector(".about-v2-stack-icons"),
        items: ".about-v2-stack-icon",
        start: "top 90%",
        baseY: 42,
        waveY: 18,
        driftX: 14,
        tilt: 3,
        step: 0.06,
      },
    ].filter(function (g) {
      return g.container && gsap.utils.toArray(g.items, g.container).length;
    });

    if (!waveGroups.length) return;

    var aboutTimelines = [];
    var aboutResizeTimer = null;

    function getVisibleCards(group) {
      return gsap
        .utils.toArray(group.items, group.container)
        .filter(function (card) {
          return getComputedStyle(card).display !== "none";
        });
    }

    function getRows(group) {
      var visibleCards = getVisibleCards(group);
      var tolerance = 12;
      var rows = [];

      visibleCards.forEach(function (card) {
        var rect = card.getBoundingClientRect();
        var top = Math.round(rect.top);
        var existingRow = rows.find(function (row) {
          return Math.abs(row.top - top) <= tolerance;
        });

        if (existingRow) {
          existingRow.items.push({ card: card, left: rect.left });
        } else {
          rows.push({ top: top, items: [{ card: card, left: rect.left }] });
        }
      });

      rows.sort(function (a, b) {
        return a.top - b.top;
      });
      rows.forEach(function (row) {
        row.items.sort(function (a, b) {
          return a.left - b.left;
        });
      });
      return rows;
    }

    function getWaveOrder(rows) {
      var result = [];
      rows.forEach(function (row) {
        row.items.forEach(function (item) {
          result.push(item.card);
        });
      });
      return result;
    }

    function setInitialStates(group, orderedCards) {
      orderedCards.forEach(function (card, index) {
        card.style.willChange = "transform, opacity";
        gsap.set(card, {
          y: group.baseY + Math.sin(index * 0.7) * group.waveY,
          x: Math.cos(index * 0.55) * group.driftX,
          rotation: Math.sin(index * 0.6) * group.tilt,
          scale: 0.96,
          opacity: 0,
        });
      });
    }

    function killAllTimelines() {
      aboutTimelines.forEach(function (tl) {
        if (tl.scrollTrigger) tl.scrollTrigger.kill();
        tl.kill();
      });
      aboutTimelines = [];
    }

    function buildWaveCascade(group) {
      var rows = getRows(group);
      if (!rows.length) return;

      var orderedCards = getWaveOrder(rows);
      setInitialStates(group, orderedCards);

      var tl = gsap.timeline({
        scrollTrigger: {
          trigger: group.container,
          start: group.start,
          toggleActions: "play none none reverse",
        },
      });

      orderedCards.forEach(function (card, index) {
        var waveLead = Math.sin(index * 0.65) * 10;
        tl.to(
          card,
          {
            y: -10 + waveLead * 0.2,
            x: 0,
            rotation: 0,
            scale: 1,
            opacity: 1,
            duration: 0.42,
            ease: "power2.out",
          },
          index * group.step
        ).to(
          card,
          {
            y: 0,
            duration: 0.48,
            ease: "sine.out",
          },
          index * group.step + 0.32
        );
      });

      aboutTimelines.push(tl);
    }

    function buildAllWaves() {
      killAllTimelines();
      waveGroups.forEach(function (group) {
        buildWaveCascade(group);
      });
    }

    buildAllWaves();

    window.addEventListener("resize", function () {
      clearTimeout(aboutResizeTimer);
      aboutResizeTimer = setTimeout(function () {
        buildAllWaves();
        ScrollTrigger.refresh();
      }, 180);
    });
  }

  function initContact() {
    var socialWrap = document.querySelector(".contact-socials");
    var socialIcons = gsap.utils.toArray(".contact-social-link", socialWrap);

    if (socialWrap && socialIcons.length) {
      socialIcons.forEach(function (icon, index) {
        icon.style.willChange = "transform, opacity";
        gsap.set(icon, {
          y: 34 + Math.sin(index * 0.7) * 18,
          x: Math.cos(index * 0.55) * 12,
          rotation: Math.sin(index * 0.6) * 4,
          scale: 0.92,
          opacity: 0,
        });
      });

      var socialTl = gsap.timeline({
        scrollTrigger: {
          trigger: socialWrap,
          start: "top 90%",
          toggleActions: "play none none reverse",
        },
      });

      socialIcons.forEach(function (icon, index) {
        var waveLead = Math.sin(index * 0.65) * 8;
        socialTl
          .to(
            icon,
            {
              y: -8 + waveLead * 0.2,
              x: 0,
              rotation: 0,
              scale: 1,
              opacity: 1,
              duration: 0.36,
              ease: "power2.out",
            },
            index * 0.07
          )
          .to(
            icon,
            {
              y: 0,
              duration: 0.42,
              ease: "sine.out",
            },
            index * 0.07 + 0.26
          );
      });
    }

    function buildFormTimeline(formCard, startPoint) {
      if (!formCard) return;

      var title = formCard.querySelector(".contact-form-title");
      var desc = formCard.querySelector(".contact-form-desc");
      var fieldsWrap = formCard.querySelector(".contact-form-fields");

      if (!title || !desc || !fieldsWrap) return;

      var fieldBlocks = Array.from(fieldsWrap.children).filter(function (el) {
        return el.tagName !== "BUTTON";
      });
      var submitBtn = fieldsWrap.querySelector(".contact-submit-btn");

      title.style.willChange = "transform, opacity";
      desc.style.willChange = "transform, opacity";
      fieldBlocks.forEach(function (block) {
        block.style.willChange = "transform, opacity";
      });
      if (submitBtn) submitBtn.style.willChange = "transform, opacity";

      gsap.set(title, { y: 24, opacity: 0 });
      gsap.set(desc, { y: 20, opacity: 0 });
      fieldBlocks.forEach(function (block, index) {
        gsap.set(block, { y: 34 + index * 2, opacity: 0 });
      });
      if (submitBtn) gsap.set(submitBtn, { y: 24, scale: 0.96, opacity: 0 });

      var tl = gsap.timeline({
        scrollTrigger: {
          trigger: formCard,
          start: startPoint,
          toggleActions: "play none none reverse",
        },
      });

      tl.to(title, {
        y: 0,
        opacity: 1,
        duration: 0.45,
        ease: "power2.out",
      })
        .to(
          desc,
          {
            y: 0,
            opacity: 1,
            duration: 0.4,
            ease: "power2.out",
          },
          "-=0.2"
        )
        .to(
          fieldBlocks,
          {
            y: 0,
            opacity: 1,
            duration: 0.46,
            ease: "power2.out",
            stagger: { each: 0.1, from: "start" },
          },
          "-=0.08"
        );

      if (submitBtn) {
        tl.to(
          submitBtn,
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.42,
            ease: "back.out(1.5)",
          },
          "-=0.06"
        );
      }
    }

    buildFormTimeline(document.getElementById("audit"), "top 86%");
    buildFormTimeline(document.getElementById("quote"), "top 86%");
  }

  initHeroLetters();
  initH2Domino();
  initParagraphSweep();
  initPortfolio();
  initSkills();
  initTestimonials();
  initPricing();
  initAboutStack();
  initContact();
});