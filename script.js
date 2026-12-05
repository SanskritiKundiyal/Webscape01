
(() => {
    "use strict";

    /* =========================================
       WEBSCAPE — DESIGN STYLE DATA
       ========================================= */

    const styles = [
        {
            name: "Editorial Design",
            className: "theme-editorial",
            accent: "#d94b2b",
            description: "A thoughtful layout inspired by magazines, printed pages, and the quiet rhythm of carefully chosen typography."
        },
        {
            name: "Brutalist Web",
            className: "theme-brutalist",
            accent: "#ff3b30",
            description: "Loud, raw, and unapologetic. Brutalism throws out the usual polish and lets structure speak for itself."
        },
        {
            name: "Paper Cut",
            className: "theme-paper",
            accent: "#b65b3b",
            description: "A tactile world of layered paper, soft shadows, and imperfect edges that feels made by hand."
        },
        {
            name: "Landscape",
            className: "theme-landscape",
            accent: "#e28b50",
            description: "A quiet digital horizon where shapes become hills, colors become skies, and the page feels like a place."
        },
        {
            name: "Neo Minimal",
            className: "theme-minimal",
            accent: "#222222",
            description: "Less noise, more intent. Every element has room to breathe and nothing sits on the page without a reason."
        },
        {
            name: "Dark Immersive",
            className: "theme-dark",
            accent: "#7c5cff",
            description: "A cinematic experience built around deep shadows, glowing accents, and a subtle sense of atmosphere."
        },
        {
            name: "Swiss Design",
            className: "theme-swiss",
            accent: "#e53228",
            description: "Clean grids, bold typography, and a sharp sense of order. Clear, functional, and quietly confident."
        },
        {
            name: "Retro Vintage",
            className: "theme-retro",
            accent: "#d95d39",
            description: "Warm palettes, nostalgic patterns, and printed-poster charm borrowed from decades past."
        },
        {
            name: "Y2K Aesthetic",
            className: "theme-y2k",
            accent: "#ff63d8",
            description: "A playful throwback to the early web—glossy surfaces, candy colors, and wide-eyed futuristic optimism."
        },
        {
            name: "Glassmorphism",
            className: "theme-glass",
            accent: "#d8e9ff",
            description: "Frosted panes, soft blur, and translucent layers that give flat screens a sense of depth."
        },
        {
            name: "Neumorphism",
            className: "theme-neumorphic",
            accent: "#5c6b80",
            description: "Soft surfaces extruded straight from the background using gentle highlights and subtle shadows."
        },
        {
            name: "Maximalist",
            className: "theme-maximal",
            accent: "#ffe600",
            description: "More color, more contrast, more energy. Maximalism turns the viewport into a bold visual playground."
        },
        {
            name: "Art Deco",
            className: "theme-artdeco",
            accent: "#d6b46c",
            description: "Crisp symmetry, golden geometry, and a touch of jazz-age glamour inspired by classic architecture."
        },
        {
            name: "Cyberpunk",
            className: "theme-cyber",
            accent: "#00f5d4",
            description: "Neon highlights, glowing wireframes, and late-night sci-fi energy from the edge of the grid."
        },
        {
            name: "Terminal Style",
            className: "theme-terminal",
            accent: "#80ff80",
            description: "A nod to command lines and phosphor monitors—utilitarian, technical, and proudly monospaced."
        },
        {
            name: "Organic Nature",
            className: "theme-organic",
            accent: "#8cae68",
            description: "Earthy tones and fluid silhouettes that bring a calmer, more human warmth to the browser."
        },
        {
            name: "Bento Grid",
            className: "theme-bento",
            accent: "#ff694f",
            description: "Content tucked into neat, modular compartments—each block with its own proportion and purpose."
        },
        {
            name: "Parallax World",
            className: "theme-parallax",
            accent: "#6b9ac4",
            description: "Foreground and background planes shifting at different speeds to suggest space beyond the glass."
        },
        {
            name: "Claymorphism",
            className: "theme-clay",
            accent: "#e99dc6",
            description: "Puffy, rounded forms with inner highlights that make UI elements look sculpted out of soft clay."
        },
        {
            name: "Monochrome",
            className: "theme-mono",
            accent: "#eeeeee",
            description: "A world stripped of color distractions, where contrast, scale, and form do all the heavy lifting."
        },
        {
            name: "Kinetic Typography",
            className: "theme-kinetic",
            accent: "#111111",
            description: "Type steps forward as the main actor—words carry motion and weight, not just meaning."
        },
        {
            name: "Handmade Doodle",
            className: "theme-doodle",
            accent: "#ff7c68",
            description: "Loose lines, sketchbook energy, and charming imperfections that keep the interface personal."
        },
        {
            name: "3D Spatial",
            className: "theme-spatial",
            accent: "#8c7cff",
            description: "Tilted planes and layered depth that make the interface feel like a small room you can step into."
        },
        {
            name: "Split Screen",
            className: "theme-split",
            accent: "#c54b35",
            description: "Two contrasting worlds sharing one frame, letting the tension between them drive the layout."
        },
        {
            name: "Scrollytelling",
            className: "theme-story",
            accent: "#7d8c61",
            description: "A narrative paced by movement, revealing each scene one beat at a time as you travel down the page."
        }
    ];

    /* =========================================
       HELPERS
       ========================================= */

    const pad = (value, length = 2) =>
        String(value).padStart(length, "0");

    const wrapIndex = (index) =>
        ((index % styles.length) + styles.length) % styles.length;

    const clamp = (value, min, max) =>
        Math.max(min, Math.min(max, value));

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    /* =========================================
       INITIALIZATION
       ========================================= */

    function initWebscape() {
        const get = (id) => document.getElementById(id);

        const dom = {
            experience: get("experience"),
            transitionCurtain: get("transitionCurtain"),

            hypnoticView: get("hypnoticView"),
            hypnoticViewport: get("hypnoticViewport"),
            hypnoticTrack: get("hypnoticTrack"),
            hypnoticActiveName: get("hypnoticActiveName"),
            hypnoticPrev: get("hypnoticPrev"),
            hypnoticNext: get("hypnoticNext"),
            hypnoticEnter: get("hypnoticEnter"),

            scene: get("scene"),
            styleName: get("styleName"),
            description: get("description"),
            eyebrow: get("eyebrow"),
            counter: get("counter"),
            progressFill: get("progressFill"),
            artLabel: get("artLabel"),
            artworkInner: get("artworkInner"),

            styleList: get("styleList"),
            backToPicker: get("backToPicker"),
            previous: get("previous"),
            next: get("next"),
            exploreButton: get("exploreButton")
        };

        const requiredElements = Object.entries(dom);

        const missingElements = requiredElements
            .filter(([, element]) => !element)
            .map(([name]) => name);

        if (missingElements.length > 0) {
            console.error(
                "Webscape could not start. Missing HTML elements:",
                missingElements.join(", ")
            );
            return;
        }

        /* =====================================
           STATE
           ===================================== */

        const state = {
            mode: "hypnotic",
            currentIndex: 0,
            isTransitioning: false,

            transitionTimer: null,
            wheelTimer: null,
            carouselFrame: null,
            parallaxFrame: null,

            carousel: {
                position: 0,
                velocity: 0,
                centeredIndex: 0,
                isHovering: false,
                isDragging: false,
                dragStartX: 0,
                dragDistance: 0,
                activePointerId: null
            },

            swipe: {
                startX: 0,
                startY: 0,
                startTime: 0,
                active: false
            }
        };

        let hypnoticCards = [];
        let dotButtons = [];

        /* =====================================
           CAROUSEL MEASUREMENTS
           ===================================== */

        function getCarouselStep() {
            const firstCard = hypnoticCards[0];
            const cardWidth = firstCard
                ? firstCard.getBoundingClientRect().width
                : 260;

            const gap = window.innerWidth < 640 ? 20 : 38;

            return cardWidth + gap;
        }

        function getNearestIndex() {
            const step = getCarouselStep();

            if (!step) return 0;

            return wrapIndex(
                Math.round(state.carousel.position / step)
            );
        }

        function moveCarouselTo(index) {
            const step = getCarouselStep();

            state.carousel.position = wrapIndex(index) * step;
            state.carousel.velocity = 0;
            state.carousel.centeredIndex = wrapIndex(index);

            updateCarouselName();
        }

        function updateCarouselName() {
            const index = getNearestIndex();

            state.carousel.centeredIndex = index;
            dom.hypnoticActiveName.textContent = styles[index].name;
        }

        /* =====================================
           CREATE CAROUSEL CARDS
           ===================================== */

        function createHypnoticCards() {
            dom.hypnoticTrack.replaceChildren();

            return styles.map((style, index) => {
                const card = document.createElement("button");

                card.type = "button";
                card.className = `hypnotic-card ${style.className}`;
                card.setAttribute(
                    "aria-label",
                    `Open ${style.name}`
                );

                const art = document.createElement("div");
                art.className = "hypnotic-card-art";
                art.setAttribute("aria-hidden", "true");

                for (let shape = 1; shape <= 3; shape++) {
                    const element = document.createElement("div");
                    element.className = `art-shape shape-${[
                        "one",
                        "two",
                        "three"
                    ][shape - 1]}`;

                    art.appendChild(element);
                }

                const meta = document.createElement("div");
                meta.className = "hypnotic-card-meta";

                const number = document.createElement("span");
                number.className = "hypnotic-card-index";
                number.textContent = pad(index + 1);

                const title = document.createElement("span");
                title.className = "hypnotic-card-title";
                title.textContent = style.name;

                const cta = document.createElement("span");
                cta.className = "hypnotic-card-cta";
                cta.textContent = "Explore ↗";

                meta.append(number, title, cta);
                card.append(art, meta);

                card.addEventListener("click", (event) => {
                    // Prevent accidental opening after a drag.
                    if (
                        event.detail > 0 &&
                        state.carousel.dragDistance > 8
                    ) {
                        return;
                    }

                    openStyle(index);
                });

                card.addEventListener("focus", () => {
                    if (state.mode !== "hypnotic") return;

                    moveCarouselTo(index);
                });

                dom.hypnoticTrack.appendChild(card);

                return card;
            });
        }

        /* =====================================
           CREATE STYLE DOTS
           ===================================== */

        function createDotNavigation() {
            dom.styleList.replaceChildren();

            return styles.map((style, index) => {
                const dot = document.createElement("button");

                dot.type = "button";
                dot.className = "style-dot";
                dot.title = style.name;
                dot.setAttribute(
                    "aria-label",
                    `Jump to ${style.name}`
                );

                dot.addEventListener("click", () => {
                    if (state.mode !== "showcase") return;

                    const direction =
                        index >= state.currentIndex
                            ? "forward"
                            : "backward";

                    goToStyle(index, direction);
                });

                dom.styleList.appendChild(dot);

                return dot;
            });
        }

        /* =====================================
           RENDER SHOWCASE
           ===================================== */

        function renderShowcase(index) {
            const style = styles[index];

            const current = pad(index + 1);
            const total = pad(styles.length);

            // Remove previous theme classes safely.
            [...dom.scene.classList].forEach((className) => {
                if (className.startsWith("theme-")) {
                    dom.scene.classList.remove(className);
                }
            });

            dom.scene.classList.add(style.className);

            dom.styleName.textContent = style.name;
            dom.description.textContent = style.description;

            dom.eyebrow.textContent = `${current} / DESIGN STYLE`;
            dom.counter.textContent = `${current} / ${total}`;

            dom.artLabel.textContent =
                `Visual experiment ${pad(index + 1, 3)}`;

            dom.progressFill.style.width =
                `${((index + 1) / styles.length) * 100}%`;

            dom.artworkInner.style.transform = "";

            dom.exploreButton.textContent =
                index === styles.length - 1
                    ? "Back to first style ↗"
                    : "Next style ↗";

            dotButtons.forEach((dot, dotIndex) => {
                const active = dotIndex === index;

                dot.classList.toggle("active", active);

                if (active) {
                    dot.setAttribute("aria-current", "step");
                } else {
                    dot.removeAttribute("aria-current");
                }
            });
        }

        /* =====================================
           TRANSITION CLEANUP
           ===================================== */

        function clearTransitionClasses() {
            dom.experience.classList.remove(
                "is-transitioning",
                "transition-forward",
                "transition-backward"
            );

            dom.hypnoticView.classList.remove(
                "is-outgoing",
                "is-entering"
            );

            dom.scene.classList.remove(
                "is-outgoing",
                "is-entering"
            );
        }

        function finishTransition(outgoing, incoming) {
            clearTimeout(state.transitionTimer);

            outgoing.classList.remove("is-active", "is-outgoing");
            outgoing.classList.add("is-hidden");

            incoming.classList.remove(
                "is-hidden",
                "is-entering",
                "is-outgoing"
            );

            incoming.classList.add("is-active");
            incoming.setAttribute("aria-hidden", "false");

            outgoing.setAttribute("aria-hidden", "true");

            state.isTransitioning = false;
            state.transitionTimer = null;
        }

        /* =====================================
           PLAY VIEW TRANSITION
           ===================================== */

        function playViewTransition({
            outgoing,
            incoming,
            accent,
            direction
        }) {
            clearTimeout(state.transitionTimer);

            if (prefersReducedMotion.matches) {
                outgoing.classList.add("is-hidden");
                outgoing.classList.remove("is-active", "is-outgoing");

                incoming.classList.remove("is-hidden");
                incoming.classList.add("is-active");
                incoming.classList.remove("is-entering");

                outgoing.setAttribute("aria-hidden", "true");
                incoming.setAttribute("aria-hidden", "false");

                state.isTransitioning = false;
                return;
            }

            state.isTransitioning = true;

            const directionClass =
                direction === "backward"
                    ? "transition-backward"
                    : "transition-forward";

            dom.transitionCurtain.style.background = accent;

            dom.experience.classList.add(
                "is-transitioning",
                directionClass
            );

            outgoing.classList.add("is-outgoing");

            incoming.classList.remove("is-hidden");
            incoming.classList.add("is-active", "is-entering");

            outgoing.setAttribute("aria-hidden", "true");
            incoming.setAttribute("aria-hidden", "false");

            state.transitionTimer = window.setTimeout(() => {
                finishTransition(outgoing, incoming);
            }, 820);
        }

        /* =====================================
           OPEN SELECTED STYLE
           ===================================== */

        function openStyle(index) {
            if (state.isTransitioning) return;
            if (state.mode !== "hypnotic") return;

            state.currentIndex = wrapIndex(index);
            state.mode = "showcase";

            state.carousel.isDragging = false;
            state.carousel.isHovering = false;

            stopCarousel();

            dom.hypnoticViewport.classList.remove("is-dragging");

            renderShowcase(state.currentIndex);

            playViewTransition({
                outgoing: dom.hypnoticView,
                incoming: dom.scene,
                accent: styles[state.currentIndex].accent,
                direction: "forward"
            });
        }

        /* =====================================
           RETURN TO PICKER
           ===================================== */

        function openPicker() {
            if (state.isTransitioning) return;
            if (state.mode === "hypnotic") return;

            state.mode = "hypnotic";

            state.carousel.isDragging = false;
            state.carousel.isHovering = false;

            dom.hypnoticViewport.classList.remove("is-dragging");

            moveCarouselTo(state.currentIndex);

            playViewTransition({
                outgoing: dom.scene,
                incoming: dom.hypnoticView,
                accent: styles[state.currentIndex].accent,
                direction: "backward"
            });

            startCarousel();
        }

        /* =====================================
           SCENE SNAPSHOT
           ===================================== */

        function createSceneSnapshot() {
            const snapshot = dom.scene.cloneNode(true);

            snapshot.removeAttribute("id");

            snapshot.querySelectorAll("[id]").forEach((element) => {
                element.removeAttribute("id");
            });

            snapshot.setAttribute("aria-hidden", "true");
            snapshot.classList.remove("is-hidden", "is-entering");
            snapshot.classList.add("scene-outgoing", "is-outgoing");

            return snapshot;
        }

        /* =====================================
           CHANGE SHOWCASE STYLE
           ===================================== */

        function goToStyle(targetIndex, explicitDirection) {
            const nextIndex = wrapIndex(targetIndex);

            if (state.isTransitioning) return;
            if (nextIndex === state.currentIndex) return;

            const direction =
                explicitDirection ||
                (nextIndex > state.currentIndex ? "forward" : "backward");

            if (prefersReducedMotion.matches) {
                state.currentIndex = nextIndex;
                renderShowcase(state.currentIndex);
                return;
            }

            state.isTransitioning = true;

            const snapshot = createSceneSnapshot();

            dom.experience.insertBefore(
                snapshot,
                dom.transitionCurtain
            );

            state.currentIndex = nextIndex;
            renderShowcase(state.currentIndex);

            dom.transitionCurtain.style.background =
                styles[state.currentIndex].accent;

            dom.experience.classList.add(
                "is-transitioning",
                direction === "backward"
                    ? "transition-backward"
                    : "transition-forward"
            );

            dom.scene.classList.add("is-entering");

            state.transitionTimer = window.setTimeout(() => {
                snapshot.remove();

                dom.experience.classList.remove(
                    "is-transitioning",
                    "transition-forward",
                    "transition-backward"
                );

                dom.scene.classList.remove("is-entering");

                state.isTransitioning = false;
                state.transitionTimer = null;
            }, 820);
        }

        function stepStyle(delta) {
            goToStyle(
                state.currentIndex + delta,
                delta > 0 ? "forward" : "backward"
            );
        }

        /* =====================================
           CAROUSEL ANIMATION
           ===================================== */

        function tickCarousel() {
            if (state.mode !== "hypnotic") {
                state.carouselFrame = null;
                return;
            }

            const step = getCarouselStep();
            const totalSpan = styles.length * step;

            const halfViewport =
                dom.hypnoticViewport.clientWidth / 2 || 500;

            const carousel = state.carousel;

            if (!carousel.isDragging) {
                const drift =
                    prefersReducedMotion.matches ||
                    carousel.isHovering
                        ? 0
                        : 0.45;

                carousel.position += drift + carousel.velocity;

                carousel.velocity *= 0.92;

                if (Math.abs(carousel.velocity) < 0.02) {
                    carousel.velocity = 0;
                }
            }

            let closestIndex = 0;
            let closestDistance = Infinity;

            hypnoticCards.forEach((card, index) => {
                let dx =
                    ((index * step - carousel.position) % totalSpan +
                        totalSpan) % totalSpan;

                if (dx > totalSpan / 2) {
                    dx -= totalSpan;
                }

                const absoluteDistance = Math.abs(dx);

                if (absoluteDistance < closestDistance) {
                    closestDistance = absoluteDistance;
                    closestIndex = index;
                }

                const visible =
                    absoluteDistance <= halfViewport + step * 1.4;

                if (!visible) {
                    card.style.opacity = "0";
                    card.style.pointerEvents = "none";
                    card.tabIndex = -1;
                    card.setAttribute("aria-hidden", "true");
                    return;
                }

                const u = clamp(dx / halfViewport, -1.35, 1.35);

                const rotateY = -u * 25;
                const scale = 0.84 + 0.16 * Math.min(1.15, u * u);
                const translateZ = Math.min(95, u * u * 75);

                card.style.opacity = "1";
                card.style.pointerEvents = "auto";
                card.tabIndex = 0;

                card.removeAttribute("aria-hidden");

                card.style.zIndex = String(
                    Math.round(100 + Math.abs(u) * 40)
                );

                card.style.transform =
                    `translate3d(${dx.toFixed(1)}px, 0, ${translateZ.toFixed(1)}px) ` +
                    `rotateY(${rotateY.toFixed(2)}deg) ` +
                    `scale(${scale.toFixed(3)})`;
            });

            if (closestIndex !== carousel.centeredIndex) {
                carousel.centeredIndex = closestIndex;

                dom.hypnoticActiveName.textContent =
                    styles[closestIndex].name;
            }

            state.carouselFrame =
                window.requestAnimationFrame(tickCarousel);
        }

        function startCarousel() {
            if (state.carouselFrame !== null) return;

            state.carouselFrame =
                window.requestAnimationFrame(tickCarousel);
        }

        function stopCarousel() {
            if (state.carouselFrame === null) return;

            window.cancelAnimationFrame(state.carouselFrame);
            state.carouselFrame = null;
        }

        /* =====================================
           CAROUSEL DRAG
           ===================================== */

        function endCarouselDrag(event) {
            const carousel = state.carousel;

            if (!carousel.isDragging) return;

            if (
                event &&
                carousel.activePointerId !== null &&
                event.pointerId !== carousel.activePointerId
            ) {
                return;
            }

            carousel.isDragging = false;
            carousel.activePointerId = null;

            dom.hypnoticViewport.classList.remove("is-dragging");

            // Let the browser dispatch the click before clearing drag distance.
            window.setTimeout(() => {
                carousel.dragDistance = 0;
            }, 80);
        }

        /* =====================================
           EVENT LISTENERS
           ===================================== */

        function bindCarouselEvents() {
            const viewport = dom.hypnoticViewport;
            const carousel = state.carousel;

            viewport.addEventListener("pointerenter", (event) => {
                if (event.pointerType === "mouse") {
                    carousel.isHovering = true;
                }
            });

            viewport.addEventListener("pointerleave", (event) => {
                if (event.pointerType === "mouse") {
                    carousel.isHovering = false;
                }
            });

            viewport.addEventListener("pointerdown", (event) => {
                if (event.pointerType === "mouse" && event.button !== 0) {
                    return;
                }

                if (state.mode !== "hypnotic") return;

                carousel.isDragging = true;
                carousel.dragStartX = event.clientX;
                carousel.dragDistance = 0;
                carousel.velocity = 0;
                carousel.activePointerId = event.pointerId;

                viewport.classList.add("is-dragging");

                try {
                    viewport.setPointerCapture(event.pointerId);
                } catch (error) {
                    // Pointer capture is optional on older browsers.
                }
            });

            viewport.addEventListener("pointermove", (event) => {
                if (!carousel.isDragging) return;

                if (event.pointerId !== carousel.activePointerId) {
                    return;
                }

                const delta = event.clientX - carousel.dragStartX;

                carousel.dragStartX = event.clientX;
                carousel.dragDistance += Math.abs(delta);

                carousel.position -= delta * 1.15;
                carousel.velocity = -delta * 0.35;

                if (carousel.dragDistance > 5) {
                    event.preventDefault();
                }
            });

            viewport.addEventListener("pointerup", endCarouselDrag);
            viewport.addEventListener("pointercancel", endCarouselDrag);

            window.addEventListener("blur", () => {
                endCarouselDrag();
            });
        }

        function bindButtonEvents() {
            dom.hypnoticPrev.addEventListener("click", () => {
                state.carousel.velocity -= 24;
            });

            dom.hypnoticNext.addEventListener("click", () => {
                state.carousel.velocity += 24;
            });

            dom.hypnoticEnter.addEventListener("click", () => {
                openStyle(state.carousel.centeredIndex);
            });

            dom.backToPicker.addEventListener("click", openPicker);

            dom.next.addEventListener("click", () => {
                stepStyle(1);
            });

            dom.previous.addEventListener("click", () => {
                stepStyle(-1);
            });

            dom.exploreButton.addEventListener("click", () => {
                stepStyle(1);
            });
        }

        /* =====================================
           MOUSE WHEEL NAVIGATION
           ===================================== */

        function bindWheelEvents() {
            window.addEventListener(
                "wheel",
                (event) => {
                    if (state.isTransitioning) return;

                    const delta =
                        Math.abs(event.deltaY) >= Math.abs(event.deltaX)
                            ? event.deltaY
                            : event.deltaX;

                    if (state.mode === "hypnotic") {
                        state.carousel.velocity = clamp(
                            state.carousel.velocity + delta * 0.12,
                            -65,
                            65
                        );

                        return;
                    }

                    if (state.wheelTimer) return;
                    if (Math.abs(delta) < 24) return;

                    stepStyle(delta > 0 ? 1 : -1);

                    state.wheelTimer = window.setTimeout(() => {
                        state.wheelTimer = null;
                    }, 850);
                },
                { passive: true }
            );
        }

        /* =====================================
           TOUCH SWIPE ON SHOWCASE
           ===================================== */

        function bindShowcaseSwipe() {
            const scene = dom.scene;

            scene.addEventListener("pointerdown", (event) => {
                if (event.pointerType === "mouse") return;

                if (event.target.closest("button, nav")) return;

                state.swipe.startX = event.clientX;
                state.swipe.startY = event.clientY;
                state.swipe.startTime = Date.now();
                state.swipe.active = true;
            });

            scene.addEventListener("pointerup", (event) => {
                if (!state.swipe.active) return;

                state.swipe.active = false;

                if (state.mode !== "showcase") return;
                if (state.isTransitioning) return;

                const deltaX = state.swipe.startX - event.clientX;
                const deltaY = state.swipe.startY - event.clientY;

                const elapsed = Date.now() - state.swipe.startTime;

                // Ignore tiny or very slow movements.
                if (Math.abs(deltaY) < 45 && Math.abs(deltaX) < 55) {
                    return;
                }

                if (elapsed > 1200) return;

                const primaryDelta =
                    Math.abs(deltaY) > Math.abs(deltaX)
                        ? deltaY
                        : deltaX;

                stepStyle(primaryDelta > 0 ? 1 : -1);
            });

            scene.addEventListener("pointercancel", () => {
                state.swipe.active = false;
            });
        }

        /* =====================================
           KEYBOARD NAVIGATION
           ===================================== */

        function bindKeyboardEvents() {
            window.addEventListener("keydown", (event) => {
                if (state.isTransitioning) return;

                const target = event.target;

                if (
                    target instanceof HTMLElement &&
                    (
                        target.isContentEditable ||
                        ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)
                    )
                ) {
                    return;
                }

                if (state.mode === "hypnotic") {
                    if (event.key === "ArrowRight") {
                        event.preventDefault();
                        state.carousel.velocity += 24;
                    } else if (event.key === "ArrowLeft") {
                        event.preventDefault();
                        state.carousel.velocity -= 24;
                    } else if (event.key === "Enter") {
                        if (
                            target === document.body ||
                            target === dom.hypnoticViewport
                        ) {
                            openStyle(state.carousel.centeredIndex);
                        }
                    }

                    return;
                }

                switch (event.key) {
                    case "ArrowDown":
                    case "ArrowRight":
                    case "PageDown":
                        event.preventDefault();
                        stepStyle(1);
                        break;

                    case "ArrowUp":
                    case "ArrowLeft":
                    case "PageUp":
                        event.preventDefault();
                        stepStyle(-1);
                        break;

                    case "Home":
                        event.preventDefault();
                        goToStyle(0, "backward");
                        break;

                    case "End":
                        event.preventDefault();
                        goToStyle(styles.length - 1, "forward");
                        break;

                    case "Escape":
                        event.preventDefault();
                        openPicker();
                        break;
                }
            });
        }

        /* =====================================
           MOUSE PARALLAX
           ===================================== */

        function bindParallaxEvents() {
            window.addEventListener("mousemove", (event) => {
                if (state.mode !== "showcase") return;
                if (prefersReducedMotion.matches) return;
                if (state.parallaxFrame !== null) return;

                const mouseX = event.clientX;
                const mouseY = event.clientY;

                state.parallaxFrame = window.requestAnimationFrame(() => {
                    const x =
                        (mouseX / window.innerWidth - 0.5) * 2;

                    const y =
                        (mouseY / window.innerHeight - 0.5) * 2;

                    dom.artworkInner.style.transform =
                        `rotateY(${(x * 10).toFixed(2)}deg) ` +
                        `rotateX(${(-y * 10).toFixed(2)}deg) ` +
                        `translate3d(${(x * 8).toFixed(1)}px, ` +
                        `${(y * 8).toFixed(1)}px, 0)`;

                    state.parallaxFrame = null;
                });
            });

            window.addEventListener("mouseleave", () => {
                dom.artworkInner.style.transform = "";
            });
        }

        /* =====================================
           RESIZE HANDLING
           ===================================== */

        function bindResizeEvents() {
            let resizeTimer = null;

            window.addEventListener("resize", () => {
                clearTimeout(resizeTimer);

                resizeTimer = window.setTimeout(() => {
                    if (state.mode === "hypnotic") {
                        moveCarouselTo(
                            state.carousel.centeredIndex
                        );
                    }
                }, 100);
            });
        }

        /* =====================================
           REDUCED MOTION CHANGES
           ===================================== */

        function bindMotionPreference() {
            const handleMotionChange = () => {
                if (prefersReducedMotion.matches) {
                    state.carousel.velocity = 0;
                }
            };

            if (prefersReducedMotion.addEventListener) {
                prefersReducedMotion.addEventListener(
                    "change",
                    handleMotionChange
                );
            } else {
                prefersReducedMotion.addListener(handleMotionChange);
            }
        }

        /* =====================================
           START WEBSCAPE
           ===================================== */

        function start() {
            hypnoticCards = createHypnoticCards();
            dotButtons = createDotNavigation();

            renderShowcase(state.currentIndex);

            dom.hypnoticView.classList.add("is-active");
            dom.hypnoticView.classList.remove("is-hidden");

            dom.scene.classList.add("is-hidden");
            dom.scene.classList.remove("is-active");

            dom.hypnoticView.setAttribute("aria-hidden", "false");
            dom.scene.setAttribute("aria-hidden", "true");

            bindCarouselEvents();
            bindButtonEvents();
            bindWheelEvents();
            bindShowcaseSwipe();
            bindKeyboardEvents();
            bindParallaxEvents();
            bindResizeEvents();
            bindMotionPreference();

            startCarousel();
        }

        start();
    }

    /* =========================================
       DOM READY
       ========================================= */

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initWebscape,
            { once: true }
        );
    } else {
        initWebscape();
    }
})();
