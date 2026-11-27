
/* ==============================
   Business
============================== */

const initBusiness = () => {
    const businessData = [
        {
            image: "./asset/img/top/business01.jpg",
            title: "事業内容 01",
            text: "事業内容についての説明文を記載します。",
            link: "./business/"
        },
        {
            image: "./asset/img/top/business02.jpg",
            title: "事業内容 02",
            text: "事業内容についての説明文を記載します。",
            link: "./business/"
        },
        {
            image: "./asset/img/top/business03.jpg",
            title: "事業内容 03",
            text: "事業内容についての説明文を記載します。",
            link: "./business/"
        }
    ];

    const businessList = document.querySelector("#index-business-list");

    if (!businessList) return;

    businessList.innerHTML = businessData.map((item) => `
        <li class="index-business-item">
            <a href="${item.link}">
                <div class="index-business-image">
                    <img src="${item.image}" alt="">
                </div>
                <h3 class="index-business-item-title">${item.title}</h3>
                <p class="index-business-item-text">${item.text}</p>
            </a>
        </li>
    `).join("");
};


/* ==============================
   News
============================== */

const initNews = () => {
    const newsData = [
        {
            time: "2026.01.01",
            category: "お知らせ",
            text: "お知らせのタイトルが入ります。"
        },
        {
            time: "2025.12.01",
            category: "お知らせ",
            text: "お知らせのタイトルが入ります。"
        },
        {
            time: "2025.11.01",
            category: "お知らせ",
            text: "お知らせのタイトルが入ります。"
        }
    ];

    const newsList = document.querySelector("#index-news-list");

    if (!newsList) return;

    newsList.innerHTML = newsData.map((item) => `
        <li class="index-news-item">
            <a href="./news/">
                <time class="index-news-date" datetime="${item.time.replace(/\./g, "-")}">
                    ${item.time}
                </time>
                <span class="index-news-category">
                    ${item.category}
                </span>
                <p class="index-news-text">
                    ${item.text}
                </p>
            </a>
        </li>
    `).join("");
};


/* ==============================
   Slider
============================== */

const initSlider = () => {

    // Slider Data
    const sliderData = [
        {
            image: "./assets/img/top/slide01.jpg",
            alt: "画像1"
        },
        {
            image: "./assets/img/top/slide02.jpg",
            alt: "画像2"
        },
        {
            image: "./assets/img/top/slide03.jpg",
            alt: "画像3"
        },
        {
            image: "./assets/img/top/slide04.jpg",
            alt: "画像4"
        },
        {
            image: "./assets/img/top/slide05.jpg",
            alt: "画像5"
        }
    ];

    const slider = document.querySelector(".slider");

    if (!slider) return;

    const viewport = slider.querySelector(".slider-viewport");
    const track = slider.querySelector("#slider-track");
    const thumbnailsContainer = slider.querySelector("#slider-thumbnails");
    const prevButton = slider.querySelector(".slider-prev");
    const nextButton = slider.querySelector(".slider-next");

    if (!viewport || !track || !thumbnailsContainer) return;

    // Main Slider を生成
    track.innerHTML = sliderData.map((item) => `
        <div class="slider-slide">
            <img src="${item.image}" alt="${item.alt}">
        </div>
    `).join("");

    // Thumbnail を生成
    thumbnailsContainer.innerHTML = sliderData.map((item, index) => `
        <button
            class="slider-thumbnail ${index === 0 ? "is-active" : ""}"
            type="button"
            data-index="${index}"
            aria-label="スライド${index + 1}を表示"
            ${index === 0 ? 'aria-current="true"' : ""}
        >
            <img src="${item.image}" alt="">
        </button>
    `).join("");

    // Slider Elements
    const slides = track.querySelectorAll(".slider-slide");
    const thumbnails = thumbnailsContainer.querySelectorAll(".slider-thumbnail");

    if (!slides.length) return;

    let currentIndex = 0;
    let translateX = 0;

    // Slider を移動する
    const moveSlider = (index) => {
        currentIndex = (index + slides.length) % slides.length;

        const activeSlide = slides[currentIndex];

        // Viewport と Slide の中央位置を取得
        const viewportRect = viewport.getBoundingClientRect();
        const slideRect = activeSlide.getBoundingClientRect();

        const viewportCenter = viewportRect.left + viewportRect.width / 2;
        const slideCenter = slideRect.left + slideRect.width / 2;

        // Slide が中央に来るように移動
        translateX += viewportCenter - slideCenter;

        track.style.transform = `translateX(${translateX}px)`;

        // Thumbnail の active 状態を更新
        thumbnails.forEach((thumbnail, i) => {
            const isActive = i === currentIndex;

            thumbnail.classList.toggle("is-active", isActive);

            if (isActive) {
                thumbnail.setAttribute("aria-current", "true");
            } else {
                thumbnail.removeAttribute("aria-current");
            }
        });
    };

    // Thumbnail Click
    thumbnails.forEach((thumbnail, index) => {
        thumbnail.addEventListener("click", () => {
            moveSlider(index);
        });
    });

    // Previous
    prevButton?.addEventListener("click", () => {
        moveSlider(currentIndex - 1);
    });

    // Next
    nextButton?.addEventListener("click", () => {
        moveSlider(currentIndex + 1);
    });

    // Resize
    window.addEventListener("resize", () => {
        moveSlider(currentIndex);
    });

    // Initial
    moveSlider(0);
};


/* ==============================
   読み込み後に実行
============================== */

const initTopPage = () => {
    initSlider();
    initBusiness();
    initNews();
};


/* ==============================
   DOM 読み込み後に実行
============================== */

document.addEventListener("DOMContentLoaded", initTopPage);
