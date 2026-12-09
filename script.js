document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", () => {
            navMenu.classList.toggle("active");
        });
        navMenu.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => navMenu.classList.remove("active"));
        });
    }

    const faqToggles = document.querySelectorAll(".faq-toggle");
    faqToggles.forEach(toggle => {
        toggle.addEventListener("click", () => {
            const faqItem = toggle.closest(".faq-item");
            faqItem.classList.toggle("open");
            const icon = toggle.querySelector(".icon");
            if (icon) icon.textContent = faqItem.classList.contains("open") ? "−" : "+";
        });
    });

    const copyBtn = document.getElementById("copy-address-btn");
    const addressText = document.getElementById("address-text");
    const copyMsg = document.getElementById("copy-msg");

    if (copyBtn && addressText) {
        copyBtn.addEventListener("click", () => {
            navigator.clipboard.writeText(addressText.textContent.trim()).then(() => {
                if (copyMsg) {
                    copyMsg.style.display = "block";
                    setTimeout(() => { copyMsg.style.display = "none"; }, 2000);
                }
            });
        });
    }

    const statusEl = document.getElementById("business-status");
    if (statusEl) {
        const now = new Date();
        const day = now.getDay();
        const currentTime = now.getHours() * 60 + now.getMinutes();

        let isOpen = false;
        if (day === 1) {
            isOpen = false;
        } else if (day >= 2 && day <= 5) {
            if (currentTime >= 11 * 60 && currentTime < 21 * 60) isOpen = true;
        } else {
            if (currentTime >= 11 * 60 && currentTime < 22 * 60) isOpen = true;
        }

        if (day === 1) {
            statusEl.textContent = "🔴 今日公休（每週一公休）";
            statusEl.style.color = "#DC2626";
        } else if (isOpen) {
            statusEl.textContent = "🟢 營業中";
            statusEl.style.color = "#16A34A";
        } else {
            statusEl.textContent = "🔴 休息中";
            statusEl.style.color = "#DC2626";
        }
    }

    const backToTopBtn = document.getElementById("back-to-top");
    if (backToTopBtn) {
        window.addEventListener("scroll", () => {
            backToTopBtn.style.display = window.scrollY > 300 ? "flex" : "none";
        });
        backToTopBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }
});
