
/* ==============================
   HTML 読み込み
============================== */

const loadHTML = async (selector, file) => {
    const element = document.querySelector(selector);

    if (!element) return;

    const response = await fetch(file);

    if (!response.ok) {
        throw new Error(`Failed to load: ${file}`);
    }

    element.innerHTML = await response.text();
};


/* ==============================
   Hamburger Menu
============================== */

const initHamburger = () => {
    const menuButton = document.querySelector(".header-menu-btn");
    const navigation = document.querySelector(".header-nav");
    const overlay = document.querySelector(".header-overlay");

    if (!menuButton || !navigation || !overlay) return;

    const menuLinks = navigation.querySelectorAll("a");
    const desktopMedia = window.matchMedia("(min-width: 769px)");

    const openMenu = () => {
        menuButton.setAttribute("aria-expanded", "true");
        menuButton.setAttribute("aria-label", "メニューを閉じる");

        navigation.classList.add("is-open");

        overlay.hidden = false;
        overlay.setAttribute("aria-hidden", "false");
        overlay.removeAttribute("tabindex");

        document.body.classList.add("is-menu-open");

        requestAnimationFrame(() => {
            overlay.classList.add("is-active");
        });
    };

    const closeMenu = ({ returnFocus = true } = {}) => {
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "メニューを開く");

        navigation.classList.remove("is-open");

        overlay.classList.remove("is-active");
        overlay.setAttribute("aria-hidden", "true");
        overlay.setAttribute("tabindex", "-1");

        document.body.classList.remove("is-menu-open");

        const hideOverlay = (event) => {
            if (event.propertyName !== "opacity") return;

            overlay.hidden = true;
            overlay.removeEventListener("transitionend", hideOverlay);
        };

        overlay.addEventListener("transitionend", hideOverlay);

        if (desktopMedia.matches) {
            overlay.hidden = true;
        }

        if (returnFocus && !desktopMedia.matches) {
            menuButton.focus();
        }
    };

    menuButton.addEventListener("click", () => {
        const isOpen = menuButton.getAttribute("aria-expanded") === "true";

        isOpen ? closeMenu() : openMenu();
    });

    overlay.addEventListener("click", () => {
        closeMenu();
    });

    menuLinks.forEach((link) => {
        link.addEventListener("click", () => {
            closeMenu({ returnFocus: false });
        });
    });

    document.addEventListener("keydown", (event) => {
        if (
            event.key === "Escape" &&
            menuButton.getAttribute("aria-expanded") === "true"
        ) {
            closeMenu();
        }
    });

    desktopMedia.addEventListener("change", (event) => {
        if (event.matches) {
            closeMenu({ returnFocus: false });
        }
    });
};


/* ==============================
   Current Page
============================== */

const initCurrentPage = () => {
    const currentPath = normalizePath(location.pathname);

    document.querySelectorAll(".header-nav a").forEach((link) => {
        const linkPath = normalizePath(new URL(link.href).pathname);

        if (linkPath === currentPath) {
            link.setAttribute("aria-current", "page");
        }
    });
};


/* ==============================
   Normalize Path
============================== */

const normalizePath = (path) => {
    return path
        .replace(/index\.html$/, "")
        .replace(/\/+$/, "") || "/";
};


/* ==============================
   Common HTML 読み込み後に実行
============================== */

const init = async () => {
    try {
        await Promise.all([
            loadHTML("header.header", "/common/header.html"),
            loadHTML("footer.footer", "/common/footer.html")
        ]);

        initHamburger();
        initCurrentPage();

    } catch (error) {
        console.error(error);
    }
};

document.addEventListener("DOMContentLoaded", init);
