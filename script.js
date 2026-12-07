
// AURYX PRODUCT LIST

const items = [
    ["Relaxed Oxford Shirt", "Shirts", 2690, 3490, "photo-1598033129183-c4f50c736f10"],
    ["Everyday Cotton Tee", "T-Shirts", 890, 1190, "photo-1521572163474-6864f9cf17ab"],
    ["Field Jacket", "Jackets", 5890, 7490, "photo-1551028719-00167b16eac5"],
    ["Pleated Easy Trouser", "Trousers", 3190, 3990, "photo-1473966968600-fa801b869a1a"],
    ["Soft Linen Shirt", "Shirts", 2390, 2990, "photo-1603252109303-2751441dd157"],
    ["Studio Graphic Tee", "T-Shirts", 1290, 1690, "photo-1503342217505-b0a15ec3261c"],
    ["Utility Overshirt", "Jackets", 4290, 5590, "photo-1591047139829-d91aecb6caea"],
    ["Straight Cut Chino", "Trousers", 2790, 3590, "photo-1503342217505-b0a15ec3261c"],
    ["Ribbed Polo", "T-Shirts", 1590, 2090, "photo-1627225924765-552d49cf47ad"],
    ["Relaxed Poplin Shirt", "Shirts", 2190, 2890, "photo-1602810318383-e386cc2a3ccf"],
    ["Denim Layer Jacket", "Jackets", 4690, 5990, "photo-1516257984-b1b4d707412e"],
    ["Everyday Crossbody", "Accessories", 1890, 2490, "photo-1548036328-c9fa89d128fa"],
    ["Canvas Cap", "Accessories", 990, 1290, "photo-1588850561407-ed78c282e89b"],
    ["Minimal Watch", "Accessories", 3590, 4590, "photo-1523275335684-37898b6baf30"],
    ["Tailored Black Trouser", "Trousers", 3290, 4190, "photo-1507679799987-c73779587ccf"],
    ["Soft Drape Tee", "T-Shirts", 1390, 1790, "photo-1503341504253-dff4815485f1"],
    ["Modern Blazer", "Jackets", 6290, 7990, "photo-1591369822096-ffd140ec948f"],
    ["Everyday Tote", "Accessories", 1490, 1990, "photo-1548036328-c9fa89d128fa"]
];


// SHOPPING BAG

let bag = JSON.parse(localStorage.getItem("auryxBag") || "[]");

function money(n) {
    return "₹" + n.toLocaleString("en-IN");
}

function img(id) {
    return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=700&q=82`;
}

function escapeHTML(s) {
    return String(s).replace(/[&<>"']/g, c => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[c]));
}


// PRODUCT CARD

function card(p, i) {
    return `
        <article class="product-card">

            <div class="product-image">
                <img src="${img(p[4])}" alt="${escapeHTML(p[0])}" loading="lazy">
            </div>

            <div class="product-info">
                <h3>${escapeHTML(p[0])}</h3>

                <div class="product-meta">
                    ${p[1]} / AURYX EDITION
                </div>

                <div class="product-price">
                    ${money(p[2])}
                    <span class="old-price">${money(p[3])}</span>
                </div>

                <div class="product-actions">
                    <button onclick="addToBag(${i})">Add to bag</button>
                    <button onclick="quickNote(${i})">Details</button>
                </div>
            </div>

        </article>
    `;
}


// HOME PAGE PRODUCTS

function renderFeatured() {
    let e = document.getElementById("featured-grid");

    if (e) {
        e.innerHTML = items.slice(0, 4).map(card).join("");
    }
}


// COLLECTION PAGE PRODUCTS

function renderShop() {
    let e = document.getElementById("shop-grid");

    if (!e) return;

    let cat = document.querySelector(".filter.active")?.dataset.filter || "All";

    let q = (
        document.getElementById("product-search")?.value || ""
    ).toLowerCase();

    let sort = document.getElementById("sort-select")?.value || "featured";

    let data = items.map((p, i) => ({ p, i }))
        .filter(x =>
            (cat === "All" || x.p[1] === cat) &&
            x.p[0].toLowerCase().includes(q)
        );

    if (sort === "low") {
        data.sort((a, b) => a.p[2] - b.p[2]);
    }

    if (sort === "high") {
        data.sort((a, b) => b.p[2] - a.p[2]);
    }

    e.innerHTML = data.map(x => card(x.p, x.i)).join("");

    document.getElementById("count-label").textContent =
        `Showing ${data.length} pieces`;
}


// UPDATE SHOPPING BAG

function persistBag() {
    localStorage.setItem("auryxBag", JSON.stringify(bag));
    updateBag();
}

function updateBag() {
    let c = document.getElementById("bag-count");

    if (c) {
        c.textContent = bag.reduce((n, x) => n + x.qty, 0);
    }
}


// ADD PRODUCT TO BAG

function addToBag(i) {
    let found = bag.find(x => x.id === i);

    if (found) {
        found.qty++;
    } else {
        bag.push({ id: i, qty: 1 });
    }

    persistBag();
    openBag();
}


// REMOVE PRODUCT

function removeBag(i) {
    bag = bag.filter(x => x.id !== i);

    persistBag();
    openBag();
}


// OPEN SHOPPING BAG

function openBag() {
    let d = document.getElementById("bag-drawer");
    let s = document.getElementById("drawer-shade");
    let e = document.getElementById("bag-items");

    if (!d || !e) return;

    d.classList.add("open");
    s.classList.add("show");

    e.innerHTML = bag.length
        ? bag.map(x => `
            <div class="bag-line">

                <img src="${img(items[x.id][4])}">

                <div>
                    <h4>${escapeHTML(items[x.id][0])}</h4>

                    <p>
                        ${money(items[x.id][2])} · Qty ${x.qty}
                    </p>

                    <button class="remove" onclick="removeBag(${x.id})">
                        Remove
                    </button>
                </div>

            </div>
        `).join("")
        : "<p>Your bag is currently empty.</p>";

    let t = document.getElementById("bag-total");

    t.textContent = "Subtotal: " +
        money(bag.reduce((n, x) => n + items[x.id][2] * x.qty, 0));
}


// CLOSE SHOPPING BAG

function closeBag() {
    document.getElementById("bag-drawer")?.classList.remove("open");

    document.getElementById("drawer-shade")?.classList.remove("show");
}


// PRODUCT DETAILS

function quickNote(i) {
    alert(
        items[i][0] + "\n" +
        items[i][1] + "\n" +
        money(items[i][2])
    );
}


// BAG BUTTON EVENTS

document.getElementById("bag-open")?.addEventListener("click", openBag);

document.getElementById("bag-close")?.addEventListener("click", closeBag);

document.getElementById("drawer-shade")?.addEventListener("click", closeBag);


// FILTER BUTTONS

document.querySelectorAll(".filter").forEach(b =>
    b.addEventListener("click", () => {

        document.querySelector(".filter.active")?.classList.remove("active");

        b.classList.add("active");

        renderShop();
    })
);


// SEARCH AND SORT

document.getElementById("product-search")
    ?.addEventListener("input", renderShop);

document.getElementById("sort-select")
    ?.addEventListener("change", renderShop);


// INITIALIZE WEBSITE

const themeToggle = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("auryxTheme");
document.body.dataset.theme = savedTheme === "dark" ? "dark" : "light";

function updateThemeToggle() {
    const isDark = document.body.dataset.theme === "dark";

    document.documentElement.style.colorScheme = isDark ? "dark" : "light";

    if (themeToggle) {
        themeToggle.textContent = isDark ? "Light" : "Dark";
        themeToggle.setAttribute(
            "aria-label",
            isDark ? "Switch to light mode" : "Switch to dark mode"
        );
        themeToggle.setAttribute("aria-pressed", String(isDark));
    }
}

themeToggle?.addEventListener("click", () => {
    document.body.dataset.theme =
        document.body.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("auryxTheme", document.body.dataset.theme);
    updateThemeToggle();
});

updateThemeToggle();

renderFeatured();
renderShop();
updateBag();


// REGISTRATION SYSTEM

const reg = document.getElementById("register-form");

if (reg) {
    reg.addEventListener("submit", e => {

        e.preventDefault();

        let u = {
            name: document.getElementById("user-name").value,
            email: document.getElementById("user-email").value,
            password: document.getElementById("user-password").value
        };

        localStorage.setItem("auryxDemoAccount", JSON.stringify(u));

        document.getElementById("account-message").textContent =
            "Your demo account has been created. You can now sign in.";

        reg.reset();
    });
}


// LOGIN SYSTEM

const log = document.getElementById("login-form");

if (log) {
    log.addEventListener("submit", e => {

        e.preventDefault();

        let u = JSON.parse(
            localStorage.getItem("auryxDemoAccount") || "null"
        );

        let ok = u &&
            u.email === document.getElementById("user-email").value &&
            u.password === document.getElementById("user-password").value;

        document.getElementById("account-message").textContent =
            ok
                ? `Welcome back, ${u.name}. You are signed in for this demo.`
                : "We couldn't match those details. Please register first or check your password.";
    });
}


// DEFAULT CUSTOMER REVIEWS

const seed = [
    {
        name: "Nisha",
        rating: 5,
        text: "The fabric and fit feel considered. These have quickly become my everyday favourites."
    },
    {
        name: "Ravi",
        rating: 5,
        text: "Simple pieces with a great finish. Really like the understated style."
    },
    {
        name: "Aanya",
        rating: 4,
        text: "Lovely collection and easy to mix with things I already own."
    }
];


// DISPLAY REVIEWS

function renderStories() {
    let e = document.getElementById("story-list");

    if (!e) return;

    let data = JSON.parse(
        localStorage.getItem("auryxStories") || "null"
    ) || seed;

    e.innerHTML = data.map(x => `
        <article class="story-item">

            <div class="story-stars">
                ${"★".repeat(+x.rating)}${"☆".repeat(5 - (+x.rating))}
            </div>

            <h3>${escapeHTML(x.name)}</h3>

            <p>${escapeHTML(x.text)}</p>

        </article>
    `).join("");
}

renderStories();


// ADD CUSTOMER REVIEW

let sf = document.getElementById("story-form");

if (sf) {
    sf.addEventListener("submit", e => {

        e.preventDefault();

        let data = JSON.parse(
            localStorage.getItem("auryxStories") || "null"
        ) || seed;

        data.unshift({
            name: document.getElementById("story-name").value,
            rating: document.getElementById("story-rating").value,
            text: document.getElementById("story-text").value
        });

        localStorage.setItem("auryxStories", JSON.stringify(data));

        sf.reset();

        renderStories();

        alert("Thanks for sharing your experience.");
    });
}
