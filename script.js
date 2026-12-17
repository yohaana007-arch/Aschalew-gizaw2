
"use strict";

document.addEventListener("DOMContentLoaded", () => {

    const $ = (selector, parent = document) =>
        parent.querySelector(selector);

    const $$ = (selector, parent = document) =>
        [...parent.querySelectorAll(selector)];

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const CONFIG = {
        typingSpeed: 65,
        deletingSpeed: 35,
        typingDelay: 1800,
        telegramUsername: "AschalewGizaw",

        socialLinks: {
            github: "",
            linkedin: "",
            facebook: "",
            instagram: "",
            youtube: ""
        }
    };

    /* LOADER */

    const loader = $("#loader");

    window.addEventListener("load", () => {
        setTimeout(() => {
            loader?.classList.add("loaded");
        }, 500);
    });

    setTimeout(() => {
        loader?.classList.add("loaded");
    }, 4000);

    /* TOAST */

    let toastTimer;

    function showToast(message) {
        const toast = $("#toast");
        if (!toast) return;

        toast.textContent = message;
        toast.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(() => {
            toast.classList.remove("show");
        }, 3500);
    }

    /* MOBILE NAVIGATION */

    const menuToggle = $("#menuToggle");
    const navLinks = $("#navLinks");

    function closeMenu() {
        navLinks?.classList.remove("open");

        if (menuToggle) {
            menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");
        }
    }

    menuToggle?.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");

        menuToggle.innerHTML = isOpen
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );
    });

    $$(".nav-link").forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", event => {
        if (
            navLinks?.classList.contains("open") &&
            !navLinks.contains(event.target) &&
            !menuToggle?.contains(event.target)
        ) {
            closeMenu();
        }
    });

    /* ACTIVE NAVIGATION */

    const sections = $$("main section[id]");
    const navigationLinks = $$(".nav-link");

    const activeObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            navigationLinks.forEach(link => {
                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === `#${entry.target.id}`
                );
            });
        });
    }, {
        threshold: 0.15,
        rootMargin: "-15% 0px -60% 0px"
    });

    sections.forEach(section => activeObserver.observe(section));

    /* HEADER SCROLL */

    const header = $("#header");
    const backToTop = $("#backToTop");

    function handleScroll() {
        const scrollY = window.scrollY;

        if (header) {
            header.style.boxShadow = scrollY > 50
                ? "0 5px 30px rgba(0,0,0,.15)"
                : "none";
        }

        backToTop?.classList.toggle("show", scrollY > 500);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    backToTop?.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: reducedMotion ? "instant" : "smooth"
        });
    });

    /* THEME SWITCHER */

    const themeToggle = $("#themeToggle");
    const themeIcon = themeToggle?.querySelector("i");

    function getInitialTheme() {
        try {
            const savedTheme = localStorage.getItem("ag-theme");

            if (savedTheme === "light" || savedTheme === "dark") {
                return savedTheme;
            }
        } catch (error) {
            // Continue with the device preference.
        }

        return window.matchMedia("(prefers-color-scheme: light)").matches
            ? "light"
            : "dark";
    }

    function setTheme(theme, save = true) {
        const isLight = theme === "light";

        document.body.classList.toggle("light-theme", isLight);

        if (themeIcon) {
            themeIcon.className = isLight
                ? "fa-solid fa-sun"
                : "fa-solid fa-moon";
        }

        themeToggle?.setAttribute(
            "aria-label",
            isLight ? "Switch to night mode" : "Switch to day mode"
        );

        const themeMeta = $('meta[name="theme-color"]');

        themeMeta?.setAttribute(
            "content",
            isLight ? "#f5f8f2" : "#090d0b"
        );

        if (save) {
            try {
                localStorage.setItem("ag-theme", theme);
            } catch (error) {
                // Theme still works without storage.
            }
        }
    }

    setTheme(getInitialTheme(), false);

    themeToggle?.addEventListener("click", () => {
        const nextTheme = document.body.classList.contains("light-theme")
            ? "dark"
            : "light";

        setTheme(nextTheme);
    });

    /* TYPING ANIMATION */

    const typingElement = $("#typingText");

    const messages = [
        "Welcome to Aschalew Gizaw Personal Website",
        "Welcome to my digital world.",
        "Creativity meets technology.",
        "Building the future through code.",
        "Turning ideas into digital experiences.",
        "Explore my projects and discover my skills.",
        "Passionate about learning software engineering."
    ];

    let messageIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    function typeMessage() {
        if (!typingElement || reducedMotion) {
            if (typingElement) {
                typingElement.textContent = messages[0];
            }
            return;
        }

        const currentMessage = messages[messageIndex];

        if (deleting) {
            characterIndex--;
        } else {
            characterIndex++;
        }

        typingElement.textContent = currentMessage.slice(
            0,
            characterIndex
        );

        let delay = deleting
            ? CONFIG.deletingSpeed
            : CONFIG.typingSpeed;

        if (!deleting && characterIndex === currentMessage.length) {
            deleting = true;
            delay = CONFIG.typingDelay;
        }

        if (deleting && characterIndex === 0) {
            deleting = false;
            messageIndex = (messageIndex + 1) % messages.length;
            delay = 400;
        }

        setTimeout(typeMessage, delay);
    }

    if (typingElement) {
        if (reducedMotion) {
            typingElement.textContent = messages[0];
        } else {
            typeMessage();
        }
    }

    /* PARTICLES */

    const particleContainer = $("#particles");

    function createParticles() {
        if (!particleContainer || reducedMotion) return;

        const count = window.innerWidth < 600 ? 12 : 28;

        for (let i = 0; i < count; i++) {
            const particle = document.createElement("span");

            particle.className = "particle";

            particle.style.left = `${Math.random() * 100}%`;
            particle.style.animationDuration =
                `${12 + Math.random() * 20}s`;

            particle.style.animationDelay =
                `${-Math.random() * 25}s`;

            particle.style.opacity =
                `${0.1 + Math.random() * 0.4}`;

            particleContainer.appendChild(particle);
        }
    }

    createParticles();

    /* MOUSE FOLLOW EFFECT */

    const cursorGlow = $("#cursorGlow");

    if (
        cursorGlow &&
        !reducedMotion &&
        window.matchMedia("(pointer: fine)").matches
    ) {
        document.addEventListener("mousemove", event => {
            cursorGlow.style.left = `${event.clientX}px`;
            cursorGlow.style.top = `${event.clientY}px`;
        });
    }

    /* SCROLL REVEAL */

    const revealElements = $$(".reveal");

    if ("IntersectionObserver" in window && !reducedMotion) {

        const revealObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12
        });

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    } else {
        revealElements.forEach(element => {
            element.classList.add("visible");
        });
    }

    /* PROJECT CARD TILT */

    if (
        !reducedMotion &&
        window.matchMedia("(pointer: fine)").matches
    ) {
        $$(".project-card").forEach(card => {

            card.addEventListener("mousemove", event => {
                if (window.innerWidth < 900) return;

                const rect = card.getBoundingClientRect();

                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;

                const rotateX = ((y / rect.height) - 0.5) * -5;
                const rotateY = ((x / rect.width) - 0.5) * 5;

                card.style.transform =
                    `perspective(900px) translateY(-5px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            });

            card.addEventListener("mouseleave", () => {
                card.style.transform = "";
            });

        });
    }

    /* SKILL INFORMATION */

    const skills = {

        html: {
            title: "HTML5",
            icon: '<i class="fa-brands fa-html5"></i>',
            description: [
                {
                    heading: "What is HTML5?",
                    text: "HTML stands for HyperText Markup Language. It is the standard markup language used to structure content on the web. It defines the meaning and organization of headings, paragraphs, links, images, forms, tables, and other page elements."
                },
                {
                    heading: "How I use HTML",
                    text: "I use HTML to build the foundation of websites. It helps me organize page content into meaningful sections, create navigation, display images, build forms, and structure information in a clear way."
                },
                {
                    heading: "Important concepts",
                    list: [
                        "Semantic HTML elements such as header, nav, main, section, article, and footer.",
                        "Forms, inputs, buttons, and user interaction structures.",
                        "Images, hyperlinks, lists, tables, and multimedia.",
                        "Accessibility through labels, meaningful headings, and descriptive attributes.",
                        "SEO-friendly page structure and metadata."
                    ]
                },
                {
                    heading: "My learning direction",
                    text: "I continue improving my understanding of semantic structure, accessible markup, responsive page organization, and modern HTML features. My goal is to create websites that are organized, meaningful, and easy to use."
                }
            ]
        },

        css: {
            title: "CSS3",
            icon: '<i class="fa-brands fa-css3-alt"></i>',
            description: [
                {
                    heading: "What is CSS3?",
                    text: "CSS stands for Cascading Style Sheets. It controls how HTML content looks and behaves visually. CSS is responsible for layouts, colors, typography, spacing, borders, animations, transitions, and responsive design."
                },
                {
                    heading: "How I use CSS",
                    text: "I use CSS to transform structured HTML into attractive interfaces. It allows me to create modern layouts, colorful elements, glass effects, interactive buttons, responsive cards, and visually consistent websites."
                },
                {
                    heading: "Important concepts",
                    list: [
                        "Flexbox and CSS Grid for modern layouts.",
                        "Responsive design using media queries.",
                        "CSS variables for reusable colors and design values.",
                        "Transitions, keyframes, and animation effects.",
                        "Gradients, shadows, filters, and glassmorphism.",
                        "Transforms and perspective for 3D effects."
                    ]
                },
                {
                    heading: "My learning direction",
                    text: "I am interested in creating smooth animations, responsive interfaces, and creative visual experiences. I continue exploring modern CSS techniques to make websites attractive without sacrificing performance or accessibility."
                }
            ]
        },

        javascript: {
            title: "JavaScript",
            icon: '<i class="fa-brands fa-js"></i>',
            description: [
                {
                    heading: "What is JavaScript?",
                    text: "JavaScript is a programming language that adds behavior and interactivity to websites. It can respond to user actions, manipulate page content, validate forms, update information, and create dynamic interfaces in the browser."
                },
                {
                    heading: "How I use JavaScript",
                    text: "I use JavaScript to make websites interactive. It helps me control navigation menus, respond to clicks, manage theme switching, create animations, validate form input, and update content without reloading a page."
                },
                {
                    heading: "Important concepts",
                    list: [
                        "Variables, data types, operators, and expressions.",
                        "Functions, conditions, loops, and arrays.",
                        "Objects and modern JavaScript syntax.",
                        "DOM manipulation and browser events.",
                        "Local storage and client-side state.",
                        "Promises, asynchronous programming, and fetch."
                    ]
                },
                {
                    heading: "My learning direction",
                    text: "I continue improving my programming logic and understanding of modern JavaScript. I am interested in writing clean, reusable code and developing more interactive applications that provide useful experiences."
                }
            ]
        },

        python: {
            title: "Python",
            icon: '<i class="fa-brands fa-python"></i>',
            description: [
                {
                    heading: "What is Python?",
                    text: "Python is a general-purpose, high-level programming language known for its readable syntax and wide range of applications. It can be used for automation, data processing, scripting, educational projects, and many other areas of software development."
                },
                {
                    heading: "How I use Python",
                    text: "I explore Python as a way to understand programming logic and create practical programs. Its readable structure makes it useful for experimenting with functions, data structures, conditions, loops, and application logic."
                },
                {
                    heading: "Important concepts",
                    list: [
                        "Variables, strings, numbers, and data types.",
                        "Conditions, loops, and functions.",
                        "Lists, tuples, dictionaries, and sets.",
                        "Modules, packages, and reusable code.",
                        "File handling and exception handling.",
                        "Object-oriented programming fundamentals."
                    ]
                },
                {
                    heading: "My learning direction",
                    text: "I want to strengthen my Python programming knowledge, improve problem-solving abilities, and explore how programming can support automation and useful software applications."
                }
            ]
        },

        sql: {
            title: "SQL",
            icon: '<i class="fa-solid fa-database"></i>',
            description: [
                {
                    heading: "What is SQL?",
                    text: "SQL stands for Structured Query Language. It is used to communicate with relational databases. SQL makes it possible to create tables, insert records, retrieve information, update data, and organize relationships between different datasets."
                },
                {
                    heading: "How I use SQL",
                    text: "I explore SQL to understand how information can be stored, organized, and retrieved efficiently. It is an important part of understanding how applications manage structured information."
                },
                {
                    heading: "Important concepts",
                    list: [
                        "SELECT, INSERT, UPDATE, and DELETE.",
                        "CREATE TABLE and database structure.",
                        "WHERE, ORDER BY, and GROUP BY.",
                        "Primary keys and foreign keys.",
                        "JOIN operations and relationships.",
                        "Aggregate functions and data filtering."
                    ]
                },
                {
                    heading: "My learning direction",
                    text: "I continue developing my understanding of database design, data relationships, and SQL queries. My goal is to understand how well-organized information supports reliable software applications."
                }
            ]
        }

    };

    /* FLOATING SKILL CARDS */

    const skillsStage = $("#skillsStage");
    const skillCards = $$(".skill-card");
    const skillDetail = $("#skillDetail");

    const detailTitle = $("#detailTitle");
    const detailIcon = $("#detailIcon");
    const detailDescription = $("#detailDescription");
    const detailClose = $("#detailClose");
    const resetCards = $("#resetCards");

    let activeSkill = null;

    const initialCardPositions = [
        { left: "8%", top: "12%" },
        { left: "35%", top: "8%" },
        { left: "auto", right: "8%", top: "13%" },
        { left: "20%", bottom: "9%" },
        { left: "auto", right: "20%", bottom: "9%" }
    ];

    function moveCardsAway(selectedCard) {

        skillCards.forEach((card, index) => {

            card.classList.remove("selected");

            if (card === selectedCard) {
                card.classList.add("selected");
                return;
            }

            if (reducedMotion) return;

            const directions = [
                [-180, -120],
                [180, -130],
                [190, 120],
                [-170, 150]
            ];

            const direction = directions[index % directions.length];

            card.style.left = "50%";
            card.style.top = "50%";
            card.style.right = "auto";
            card.style.bottom = "auto";

            card.style.transform =
                `translate(calc(-50% + ${direction[0]}px), calc(-50% + ${direction[1]}px)) scale(.7)`;
        });

        skillsStage?.classList.add("has-active");
    }

    function buildDescription(skill) {

        const fragment = document.createDocumentFragment();

        skill.description.forEach(item => {

            const wrapper = document.createElement("div");

            const heading = document.createElement("h4");
            heading.textContent = item.heading;

            wrapper.appendChild(heading);

            if (item.text) {
                const paragraph = document.createElement("p");
                paragraph.textContent = item.text;
                wrapper.appendChild(paragraph);
            }

            if (item.list) {
                const list = document.createElement("ul");

                item.list.forEach(text => {
                    const li = document.createElement("li");
                    li.textContent = text;
                    list.appendChild(li);
                });

                wrapper.appendChild(list);
            }

            fragment.appendChild(wrapper);
        });

        return fragment;
    }

    function openSkill(skillName, selectedCard) {

        const skill = skills[skillName];

        if (!skill || !skillsStage || !skillDetail) return;

        if (activeSkill === skillName) {
            resetSkillCards();
            return;
        }

        activeSkill = skillName;

        moveCardsAway(selectedCard);

        detailIcon.innerHTML = skill.icon;
        detailTitle.textContent = skill.title;

        detailDescription.replaceChildren(
            buildDescription(skill)
        );

        skillDetail.hidden = false;

        if (window.innerWidth < 761) {
            setTimeout(() => {
                skillDetail.scrollIntoView({
                    behavior: reducedMotion ? "instant" : "smooth",
                    block: "nearest"
                });
            }, reducedMotion ? 0 : 400);
        }
    }

    skillCards.forEach(card => {

        card.addEventListener("click", () => {
            openSkill(card.dataset.skill, card);
        });

    });

    function resetSkillCards() {

        activeSkill = null;

        skillsStage?.classList.remove("has-active");

        skillCards.forEach((card, index) => {

            card.classList.remove("selected");

            card.style.left = "";
            card.style.top = "";
            card.style.right = "";
            card.style.bottom = "";
            card.style.transform = "";

            if (!reducedMotion) {
                card.style.animation = "none";
                void card.offsetWidth;
                card.style.animation = "";
            }
        });

        if (skillDetail) {
            skillDetail.hidden = true;
        }

        skillCards.forEach(card => {
            card.style.opacity = "";
            card.style.filter = "";
        });
    }

    detailClose?.addEventListener("click", resetSkillCards);
    resetCards?.addEventListener("click", resetSkillCards);

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            if (activeSkill) {
                resetSkillCards();
            }

            closeMenu();
        }
    });

    /* SKILL CARD MOUSE MOVEMENT */

    if (
        !reducedMotion &&
        window.matchMedia("(pointer: fine)").matches
    ) {

        skillCards.forEach(card => {

            card.addEventListener("mousemove", event => {

                if (activeSkill) return;

                const rect = card.getBoundingClientRect();

                const x = (event.clientX - rect.left) / rect.width - .5;
                const y = (event.clientY - rect.top) / rect.height - .5;

                card.style.transform =
                    `perspective(700px) rotateX(${-y * 15}deg) rotateY(${x * 15}deg) scale(1.08)`;
            });

            card.addEventListener("mouseleave", () => {
                if (!card.classList.contains("selected")) {
                    card.style.transform = "";
                }
            });

        });

    }

    /* FLYING CARD MOUSE RESPONSE */

    if (
        !reducedMotion &&
        window.matchMedia("(pointer: fine)").matches
    ) {

        let pointerX = 0;
        let pointerY = 0;
        let frameRequested = false;

        skillsStage?.addEventListener("mousemove", event => {

            if (activeSkill) return;

            const rect = skillsStage.getBoundingClientRect();

            pointerX = (event.clientX - rect.left) / rect.width - .5;
            pointerY = (event.clientY - rect.top) / rect.height - .5;

            if (frameRequested) return;

            frameRequested = true;

            requestAnimationFrame(() => {

                skillCards.forEach((card, index) => {

                    const multiplier = (index + 1) * 3;

                    card.style.marginLeft =
                        `${pointerX * multiplier}px`;

                    card.style.marginTop =
                        `${pointerY * multiplier}px`;
                });

                frameRequested = false;
            });

        });

        skillsStage?.addEventListener("mouseleave", () => {

            skillCards.forEach(card => {
                card.style.marginLeft = "";
                card.style.marginTop = "";
            });

        });
    }

    /* RESET BUTTON ACCESSIBILITY */

    resetCards?.addEventListener("click", () => {
        showToast("Programming cards restored!");
    });

    /* TELEGRAM SOCIAL LINKS */

    $$(".configurable-social").forEach(link => {

        const socialName = link.dataset.social;
        const url = CONFIG.socialLinks[socialName];

        if (url && /^https:\/\/[^\s]+$/i.test(url)) {

            link.href = url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";

        } else {

            link.href = "#contact";

            link.addEventListener("click", event => {
                event.preventDefault();

                showToast(
                    `${socialName.charAt(0).toUpperCase() + socialName.slice(1)} URL has not been configured yet.`
                );
            });
        }
    });

    /* CONTACT FORM VALIDATION */

    const contactForm = $("#contactForm");
    const feedback = $("#formFeedback");

    const nameInput = $("#fullName");
    const emailInput = $("#email");
    const subjectInput = $("#subject");
    const messageInput = $("#message");

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function setFeedback(message, isError = false) {

        if (!feedback) return;

        feedback.textContent = message;
        feedback.classList.toggle("error", isError);
    }

    contactForm?.addEventListener("submit", event => {

        event.preventDefault();

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const subject = subjectInput.value.trim();
        const message = messageInput.value.trim();

        if (!name || !email || !subject || !message) {
            setFeedback("Please complete all required fields.", true);
            return;
        }

        if (name.length < 2) {
            setFeedback("Please enter a valid name.", true);
            nameInput.focus();
            return;
        }

        if (!emailPattern.test(email)) {
            setFeedback("Please enter a valid email address.", true);
            emailInput.focus();
            return;
        }

        if (subject.length < 2) {
            setFeedback("Please enter a meaningful subject.", true);
            subjectInput.focus();
            return;
        }

        if (message.length < 5) {
            setFeedback("Your message is too short.", true);
            messageInput.focus();
            return;
        }

        const formattedMessage = [
            "Hello Aschalew Gizaw!",
            "",
            "I am contacting you through your personal portfolio.",
            "",
            `Name: ${name}`,
            `Email: ${email}`,
            `Subject: ${subject}`,
            "",
            "Message:",
            message
        ].join("\n");

        const telegramURL =
            `https://t.me/${CONFIG.telegramUsername}?text=${encodeURIComponent(formattedMessage)}`;

        setFeedback(
            "Opening Telegram. Review your message and press Send there."
        );

        /*
         * This creates a prepared Telegram draft.
         * It does not automatically send the message.
         */

        const telegramWindow = window.open(
            telegramURL,
            "_blank",
            "noopener,noreferrer"
        );

        if (!telegramWindow) {

            setFeedback(
                "Telegram could not open in a new window. Opening the Telegram link in this tab."
            );

            window.location.href = telegramURL;

            return;
        }

        contactForm.reset();

        showToast(
            "Telegram opened. Please manually send your prepared message."
        );

    });

    /* BUTTON RIPPLE */

    $$(".btn").forEach(button => {

        button.addEventListener("click", event => {

            if (reducedMotion) return;

            const ripple = document.createElement("span");

            const rect = button.getBoundingClientRect();

            const size = Math.max(rect.width, rect.height);

            ripple.style.cssText = `
                position:absolute;
                width:${size}px;
                height:${size}px;
                left:${event.clientX - rect.left - size / 2}px;
                top:${event.clientY - rect.top - size / 2}px;
                background:rgba(255,255,255,.25);
                border-radius:50%;
                transform:scale(0);
                pointer-events:none;
                animation:rippleEffect .6s ease-out forwards;
            `;

            if (getComputedStyle(button).position === "static") {
                button.style.position = "relative";
            }

            button.style.overflow = "hidden";
            button.appendChild(ripple);

            setTimeout(() => ripple.remove(), 650);
        });

    });

    if (!$("#rippleStyles")) {

        const style = document.createElement("style");

        style.id = "rippleStyles";

        style.textContent = `
            @keyframes rippleEffect {
                to {
                    transform:scale(2.5);
                    opacity:0;
                }
            }
        `;

        document.head.appendChild(style);
    }

    /* IMAGE ERROR HANDLING */

    $$("img").forEach(img => {

        img.addEventListener("error", () => {

            img.style.background =
                "linear-gradient(135deg,#123b27,#263d0d)";

            img.alt = img.alt + " (Image unavailable)";

        });

    });

    /* INITIALIZE */

    console.log("Aschalew Gizaw Portfolio initialized.");

});
