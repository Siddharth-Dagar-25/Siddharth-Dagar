const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function initLoader(onComplete) {
    const loader = document.querySelector("#loader");
    const label = document.querySelector("#percentage h1") || document.querySelector("#percentage");
    const bar = document.querySelector(".custom-loader");
    if (!loader || !label || !bar) {
        onComplete();
        return;
    }

    if (prefersReducedMotion) {
        loader.remove();
        onComplete();
        return;
    }

    document.body.style.overflow = "hidden";
    const duration = 1250;
    const start = performance.now();

    const finish = () => {
        loader.classList.add("is-done");
        const removeLoader = () => {
            if (!loader.isConnected) {
                return;
            }
            loader.remove();
            document.body.style.overflow = "";
            onComplete();
        };
        loader.addEventListener("transitionend", removeLoader, { once: true });
        window.setTimeout(removeLoader, 900);
    };

    const frame = (now) => {
        const progress = Math.min(100, Math.round(((now - start) / duration) * 100));
        label.textContent = `${progress}%`;
        bar.style.setProperty("--progress", String(progress));

        if (progress < 100) {
            window.requestAnimationFrame(frame);
            return;
        }

        finish();
    };

    window.requestAnimationFrame(frame);
}

function initHero() {
    if (prefersReducedMotion) {
        gsap.set(".boundingelem", { y: 0 });
        return;
    }

    gsap.timeline({ delay: 0.15 })
        .from("#nav", { y: -12, opacity: 0, duration: 0.7, ease: "power3.out" })
        .to(".boundingelem", {
            y: 0,
            duration: 0.85,
            stagger: 0.1,
            ease: "power3.out",
        }, "-=0.35")
        .from("#page1footer", { y: 16, opacity: 0, duration: 0.6, ease: "power3.out" }, "-=0.45");
}

function initProjectPreviews() {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!canHover) {
        return;
    }

    document.querySelectorAll(".element").forEach((row) => {
        const image = row.querySelector("img");
        const title = row.querySelector("h1");
        if (!image || !title) {
            return;
        }

        gsap.set(image, { xPercent: -50, yPercent: -50 });

        const moveX = gsap.quickTo(image, "x", { duration: 0.35, ease: "power3.out" });
        const moveY = gsap.quickTo(image, "y", { duration: 0.35, ease: "power3.out" });
        const rotate = gsap.quickTo(image, "rotation", { duration: 0.35, ease: "power3.out" });
        let previousX = 0;

        row.addEventListener("pointerenter", () => {
            gsap.to(image, { opacity: 1, duration: 0.25, overwrite: "auto" });
            gsap.to(title, { opacity: 0.25, x: 24, duration: 0.3, overwrite: "auto" });
        });

        row.addEventListener("pointerleave", () => {
            gsap.to(image, { opacity: 0, duration: 0.25, overwrite: "auto" });
            gsap.to(title, { opacity: 0.6, x: 0, duration: 0.3, overwrite: "auto" });
        });

        row.addEventListener("pointermove", (event) => {
            const bounds = row.getBoundingClientRect();
            const deltaX = event.clientX - previousX;
            previousX = event.clientX;
            moveX(event.clientX - bounds.left);
            moveY(event.clientY - bounds.top);
            rotate(gsap.utils.clamp(-12, 12, deltaX * 0.35));
        });
    });
}

function initMenu() {
    const dropdown = document.querySelector(".dropdown");
    const button = dropdown?.querySelector(".dropmenu");
    if (!dropdown || !button) {
        return;
    }

    let closeTimer = null;

    const openMenu = () => {
        window.clearTimeout(closeTimer);
        dropdown.classList.add("is-open");
        button.setAttribute("aria-expanded", "true");
    };

    const closeMenu = () => {
        dropdown.classList.remove("is-open");
        button.setAttribute("aria-expanded", "false");
    };

    const scheduleClose = () => {
        window.clearTimeout(closeTimer);
        closeTimer = window.setTimeout(closeMenu, 350);
    };

    dropdown.addEventListener("pointerenter", openMenu);
    dropdown.addEventListener("pointerleave", scheduleClose);
    dropdown.addEventListener("focusin", openMenu);
    dropdown.addEventListener("focusout", (event) => {
        if (!dropdown.contains(event.relatedTarget)) {
            scheduleClose();
        }
    });
}

function initIntroDialog() {
    const dialog = document.querySelector("#intro-dialog");
    const openButton = document.querySelector("#intro-button");
    if (!dialog || !openButton) {
        return;
    }

    const closeButton = dialog.querySelector(".intro-dialog__close");
    let lastFocus = null;

    const openDialog = () => {
        lastFocus = document.activeElement;
        dialog.hidden = false;
        document.body.style.overflow = "hidden";
        closeButton.focus();
    };

    const closeDialog = () => {
        if (dialog.hidden) {
            return;
        }
        dialog.hidden = true;
        document.body.style.overflow = "";
        if (lastFocus instanceof HTMLElement) {
            lastFocus.focus();
        }
    };

    openButton.addEventListener("click", openDialog);
    dialog.addEventListener("click", (event) => {
        if (event.target instanceof Element && event.target.closest("[data-close]")) {
            closeDialog();
        }
    });
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeDialog();
        }
    });
}

function initSkills() {
    const role = document.querySelector(".role");
    if (!role || typeof Typed === "undefined") {
        return;
    }

    new Typed(role, {
        strings: [
            "Python",
            "SQL",
            "Bash",
            "C++",
            "Google Cloud",
            "BigQuery",
            "ETL/ELT",
            "Airflow",
            "Dataform",
            "dbt",
            "Google ADK",
            "Agentic AI",
            "React.js/Redux",
            "Node.js",
        ],
        loop: true,
        typeSpeed: 70,
        backSpeed: 40,
        backDelay: 900,
    });
}

if (typeof gsap === "undefined") {
    document.querySelector("#loader")?.remove();
    document.querySelectorAll(".boundingelem").forEach((element) => {
        element.style.transform = "none";
    });
} else {
    initLoader(initHero);
    initProjectPreviews();
}

initIntroDialog();
initMenu();

initSkills();
