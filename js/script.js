document.addEventListener("DOMContentLoaded", () => {
    const root = document.documentElement;
    const themeToggle = document.getElementById("themeToggle");
    const themeIcon = themeToggle?.querySelector("i");

    const getSavedTheme = () => {
        try {
            return localStorage.getItem("portfolio-theme");
        } catch (e) {
            return null;
        }
    };

    const saveTheme = (theme) => {
        try {
            localStorage.setItem("portfolio-theme", theme);
        } catch (e) {
            // 忽略無痕模式或本機檔案無法寫入 localStorage 的錯誤
        }
    };

    let currentTheme = getSavedTheme() === "dark" ? "dark" : "light";

    const applyTheme = (theme) => {
        root.setAttribute("data-bs-theme", theme);

        if (themeIcon) {
            themeIcon.className =
                theme === "dark" ? "bi bi-sun-fill" : "bi bi-moon-stars-fill";
        }

        themeToggle?.setAttribute(
            "aria-label",
            theme === "dark" ? "切換為淺色模式" : "切換為深色模式"
        );
    };

    applyTheme(currentTheme);

    themeToggle?.addEventListener("click", () => {
        currentTheme = currentTheme === "dark" ? "light" : "dark";
        applyTheme(currentTheme);
        saveTheme(currentTheme);
    });

    const filterButtons = document.querySelectorAll("[data-filter]");
    const searchInput = document.getElementById("portfolioSearch");
    const searchBtn = document.getElementById("portfolioSearchBtn");
    const portfolioItems = document.querySelectorAll(".portfolio-item");
    const noResults = document.getElementById("noResults");
    let activeFilter = "all";

    const filterPortfolio = () => {
        const keyword = searchInput?.value.trim().toLowerCase() || "";
        let visibleCount = 0;

        portfolioItems.forEach((item) => {
            const category = item.dataset.category || "";
            const searchText = item.dataset.search?.toLowerCase() || "";

            const categoryMatches =
                activeFilter === "all" || category === activeFilter;
            const keywordMatches =
                keyword === "" || searchText.includes(keyword);

            const isVisible = categoryMatches && keywordMatches;

            item.classList.toggle("d-none", !isVisible);

            if (isVisible) {
                visibleCount++;
            }
        });

        noResults?.classList.toggle("d-none", visibleCount !== 0);
    };

    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            activeFilter = button.dataset.filter || "all";

            filterButtons.forEach((item) => {
                item.classList.remove("active");
            });
            button.classList.add("active");

            filterPortfolio();
        });
    });

    searchInput?.addEventListener("input", filterPortfolio);

    searchInput?.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            event.preventDefault();
            filterPortfolio();
        }
    });

    searchBtn?.addEventListener("click", filterPortfolio);

    const backToTop = document.getElementById("backToTop");

    const toggleBackToTop = () => {
        backToTop?.classList.toggle("d-none", window.scrollY <= 300);
    };

    window.addEventListener("scroll", toggleBackToTop, { passive: true });

    backToTop?.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    toggleBackToTop();

    const modals = document.querySelectorAll(".modal");
    modals.forEach((modal) => {
        modal.addEventListener("hidden.bs.modal", () => {
            modal.querySelectorAll("audio, video").forEach((media) => {
                media.pause();
            });
        });
    });
});
