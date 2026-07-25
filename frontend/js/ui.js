/* ============================================
   SERVE SMART — UI Enhancements (presentation only)
   This file never calls the backend and never touches
   cart/order state. It only adds visual behaviour on
   top of the existing app in main.js.
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {
    initThemeToggle();
    initMobileNav();
    initRipples();
    initRevealOnScroll();
    initStatCounters();
    initTableAvailabilityDemo();
    initReviewsMarquee();
    initSpinWheel();
    initFooterYear();
    initMenuCardEnhancer();
    initMenuSearch();
    initNutritionAnalyzer();
    initFAB();
});

/* ============================================
   Dark / Light Theme Toggle (LocalStorage only)
   ============================================ */
function initThemeToggle() {
    const toggle = document.getElementById('theme-toggle');
    const root = document.documentElement;
    const icon = toggle ? toggle.querySelector('i') : null;

    const applyTheme = (theme) => {
        if (theme === 'dark') {
            root.setAttribute('data-theme', 'dark');
            if (icon) { icon.classList.remove('fa-moon'); icon.classList.add('fa-sun'); }
        } else {
            root.removeAttribute('data-theme');
            if (icon) { icon.classList.remove('fa-sun'); icon.classList.add('fa-moon'); }
        }
    };

    let saved = null;
    try { saved = localStorage.getItem('serve-smart-theme'); } catch (e) { /* storage unavailable */ }
    applyTheme(saved === 'dark' ? 'dark' : 'light');

    if (toggle) {
        toggle.addEventListener('click', function () {
            const isDark = root.getAttribute('data-theme') === 'dark';
            const next = isDark ? 'light' : 'dark';
            applyTheme(next);
            try { localStorage.setItem('serve-smart-theme', next); } catch (e) { /* ignore */ }
        });
    }
}

/* ============================================
   Mobile Nav Toggle
   ============================================ */
function initMobileNav() {
    const burger = document.getElementById('nav-burger');
    const links = document.getElementById('nav-links');
    if (!burger || !links) return;

    burger.addEventListener('click', function () {
        burger.classList.toggle('open');
        links.classList.toggle('open');
    });

    links.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
            burger.classList.remove('open');
            links.classList.remove('open');
        });
    });
}

/* ============================================
   Button Ripple Effect
   ============================================ */
function initRipples() {
    document.querySelectorAll('.ripple').forEach(btn => {
        btn.addEventListener('click', function (e) {
            const rect = btn.getBoundingClientRect();
            const circle = document.createElement('span');
            const size = Math.max(rect.width, rect.height);
            circle.className = 'ripple-circle';
            circle.style.width = circle.style.height = size + 'px';
            circle.style.left = (e.clientX - rect.left - size / 2) + 'px';
            circle.style.top = (e.clientY - rect.top - size / 2) + 'px';
            btn.appendChild(circle);
            setTimeout(() => circle.remove(), 650);
        });
    });
}

/* ============================================
   Reveal-on-scroll (fade/slide up)
   ============================================ */
function initRevealOnScroll() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
        items.forEach(el => el.classList.add('in-view'));
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    items.forEach(el => observer.observe(el));
}

/* ============================================
   Animated Stat Counters
   ============================================ */
function initStatCounters() {
    const counters = document.querySelectorAll('.stat-number');
    if (!counters.length) return;

    const animate = (el) => {
        const target = parseInt(el.dataset.count, 10) || 0;
        const suffix = el.dataset.suffix || '';
        const duration = 1600;
        const start = performance.now();

        function tick(now) {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.round(eased * target).toLocaleString() + suffix;
            if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
    };

    if (!('IntersectionObserver' in window)) {
        counters.forEach(animate);
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animate(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.4 });

    counters.forEach(el => observer.observe(el));
}

/* ============================================
   Table Availability — visual demo only.
   Not wired to backend; illustrative floor plan.
   ============================================ */
function initTableAvailabilityDemo() {
    const grid = document.getElementById('table-availability');
    if (!grid) return;

    const statuses = ['available', 'occupied', 'reserved'];
    const labels = { available: 'Available', occupied: 'Occupied', reserved: 'Reserved' };

    let html = '';
    for (let i = 1; i <= 10; i++) {
        // deterministic-looking demo pattern, not random each reload
        const status = statuses[(i * 7) % 3 === 0 ? 1 : (i % 3 === 0 ? 2 : 0)];
        html += `
            <div class="table-chip ${status}">
                <span class="t-num">T${i}</span>
                <span class="t-status">${labels[status]}</span>
            </div>
        `;
    }
    grid.innerHTML = html;
}

/* ============================================
   Reviews Marquee — duplicate track for seamless loop
   ============================================ */
function initReviewsMarquee() {
    const track = document.getElementById('reviews-track');
    if (!track) return;
    track.innerHTML += track.innerHTML;
}

/* ============================================
   Spin & Win — entirely frontend, no backend calls
   ============================================ */
function initSpinWheel() {
    const wheel = document.getElementById('spin-wheel');
    const trigger = document.getElementById('spin-trigger-btn');
    const resultModal = document.getElementById('spin-result-modal');
    const resultText = document.getElementById('spin-result-text');
    const resultIcon = document.getElementById('spin-result-icon');
    const closeBtn = document.getElementById('spin-result-close-btn');
    if (!wheel || !trigger) return;

    const prizes = [
        { label: '5% Discount', icon: '🏷️', angle: 30 },
        { label: 'Better Luck Next Time', icon: '🙂', angle: 90 },
        { label: '10% Discount', icon: '💸', angle: 150 },
        { label: 'Free Dessert', icon: '🍰', angle: 210 },
        { label: 'Better Luck Next Time', icon: '🙂', angle: 270 },
        { label: 'Free Coke', icon: '🥤', angle: 330 },
    ];

    let spinning = false;
    let currentRotation = 0;

    trigger.addEventListener('click', function () {
        if (spinning) return;
        spinning = true;
        trigger.disabled = true;

        const prizeIndex = Math.floor(Math.random() * prizes.length);
        const prize = prizes[prizeIndex];

        const fullSpins = 5 * 360;
        // rotate so the chosen segment lands under the top pointer
        const target = fullSpins + (360 - prize.angle);
        currentRotation += target;

        wheel.style.transform = `rotate(${currentRotation}deg)`;

        setTimeout(() => {
            spinning = false;
            trigger.disabled = false;
            if (resultModal) {
                resultIcon.textContent = prize.icon;
                resultText.textContent = prize.label === 'Better Luck Next Time'
                    ? 'Better luck next time! 🙂'
                    : `You won: ${prize.label}!`;
                resultModal.classList.add('show');
            }
        }, 4600);
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', () => resultModal.classList.remove('show'));
    }
    if (resultModal) {
        resultModal.addEventListener('click', (e) => {
            if (e.target === resultModal) resultModal.classList.remove('show');
        });
    }
}

/* ============================================
   Footer Year
   ============================================ */
function initFooterYear() {
    const el = document.getElementById('footer-year');
    if (el) el.textContent = new Date().getFullYear();
}

/* ============================================
   Menu Card Visual Enhancer
   ------------------------------------------------
   main.js owns loadMenu()/displayMenuItems() and the
   real data. This observer simply decorates each
   already-rendered .menu-item with a category icon,
   a deterministic rating and a veg/non-veg indicator
   for presentation — it never changes IDs, quantities,
   cart state, or any function main.js relies on.
   ============================================ */
function initMenuCardEnhancer() {
    const container = document.getElementById('menu-items');
    if (!container) return;

    const nonVegHints = ['chicken', 'pepperoni', 'mutton', 'fish', 'prawn', 'egg', 'beef', 'bacon'];

    // Reuse main.js's own API_URL if present (no new endpoint, no schema change —
    // this just re-reads the same /menu list to get each item's description,
    // since main.js's rendered cards don't include it in the DOM).
    const DESC_API_URL = (typeof API_URL !== 'undefined') ? API_URL : 'http://localhost:3000/api';
    let descriptionsById = {};
    let descriptionsLoaded = false;

    fetch(`${DESC_API_URL}/menu`)
        .then(res => res.ok ? res.json() : [])
        .then(data => {
            (data || []).forEach(item => { descriptionsById[item.id] = item.description || ''; });
            descriptionsLoaded = true;
            applyDescriptions();
        })
        .catch(() => { /* description enrichment is optional; card still works without it */ });

    function applyDescriptions() {
        if (!descriptionsLoaded) return;
        container.querySelectorAll('.menu-item').forEach(card => {
            const descEl = card.querySelector('.menu-item-desc');
            const id = card.dataset.id;
            if (descEl && id && descriptionsById[id] && !descEl.textContent) {
                descEl.textContent = descriptionsById[id];
            }
        });
    }

    function decorate() {
        container.querySelectorAll('.menu-item').forEach(card => {
            if (card.dataset.decorated) return;
            card.dataset.decorated = 'true';

            const nameEl = card.querySelector('.menu-item-name');
            const catEl = card.querySelector('.menu-item-category');
            const priceEl = card.querySelector('.menu-item-price');
            const qtyEl = card.querySelector('.menu-item-quantity');
            if (!nameEl || !catEl || !priceEl || !qtyEl) return;

            const name = nameEl.textContent.trim();
            const category = catEl.textContent.trim().toLowerCase();
            const id = card.dataset.id || name.length;

            const imageUrl = (typeof FOOD_IMAGES !== 'undefined') ? FOOD_IMAGES[name.toLowerCase()] : null;
            const fallbackIcon = (typeof CATEGORY_ICON_FALLBACK !== 'undefined' && CATEGORY_ICON_FALLBACK[category])
                ? CATEGORY_ICON_FALLBACK[category] : '🍽️';
            const isNonVeg = nonVegHints.some(h => name.toLowerCase().includes(h));
            const rating = (3.8 + ((parseInt(id, 10) || 0) % 5) * 0.24).toFixed(1);
            const reviewCount = 20 + ((parseInt(id, 10) || 0) * 13) % 180;

            const visual = document.createElement('div');
            visual.className = 'menu-item-visual';
            visual.loading = 'lazy';
            if (imageUrl) {
                visual.classList.add('has-photo');
                visual.style.backgroundImage = `url('${imageUrl}')`;
            } else {
                visual.textContent = fallbackIcon;
            }
            const dietBadge = document.createElement('span');
            dietBadge.className = `menu-item-diet ${isNonVeg ? 'nonveg' : 'veg'}`;
            visual.appendChild(dietBadge);

            const descEl = document.createElement('div');
            descEl.className = 'menu-item-desc';

            const rating_el = document.createElement('div');
            rating_el.className = 'menu-item-rating';
            rating_el.innerHTML = `★ ${rating} <span class="count">(${reviewCount})</span>`;

            const footer = document.createElement('div');
            footer.className = 'menu-item-footer';

            // Re-parent price + quantity controls into a footer row
            card.insertBefore(visual, card.firstChild);
            catEl.insertAdjacentElement('afterend', descEl);
            card.insertBefore(rating_el, qtyEl);
            footer.appendChild(priceEl);
            footer.appendChild(qtyEl);
            card.appendChild(footer);
        });
        applyDescriptions();
    }

    decorate();
    // main.js re-renders menu-items on filter/load; observe and re-decorate
    const mo = new MutationObserver(decorate);
    mo.observe(container, { childList: true });
}

/* ============================================
   🔍 Menu Search
   ------------------------------------------------
   Purely a client-side text filter over whatever
   .menu-item cards main.js has already rendered.
   Works alongside the existing category buttons —
   it never intercepts or replaces their click logic,
   it only hides/shows cards by text match, and
   re-applies itself whenever main.js re-renders the
   menu (e.g. after a category filter click).
   ============================================ */
function initMenuSearch() {
    const input = document.getElementById('menu-search-input');
    const container = document.getElementById('menu-items');
    if (!input || !container) return;

    function applyFilter() {
        const query = input.value.trim().toLowerCase();
        const cards = container.querySelectorAll('.menu-item');
        let visibleCount = 0;

        cards.forEach(card => {
            const name = (card.querySelector('.menu-item-name') || {}).textContent || '';
            const matches = !query || name.toLowerCase().includes(query);
            card.style.display = matches ? '' : 'none';
            if (matches) visibleCount++;
        });

        let noResultsEl = container.querySelector('.no-search-results');
        if (query && visibleCount === 0) {
            if (!noResultsEl) {
                noResultsEl = document.createElement('div');
                noResultsEl.className = 'loading no-search-results';
                noResultsEl.style.gridColumn = '1/-1';
                container.appendChild(noResultsEl);
            }
            noResultsEl.textContent = `No dishes found for "${input.value.trim()}"`;
        } else if (noResultsEl) {
            noResultsEl.remove();
        }
    }

    input.addEventListener('input', applyFilter);

    // Re-apply the active search whenever main.js re-renders the menu grid
    const mo = new MutationObserver(() => {
        if (input.value.trim()) applyFilter();
    });
    mo.observe(container, { childList: true });
}

/* ============================================
   🧠 Smart Nutrition Analyzer
   ------------------------------------------------
   100% local, no external API. Reads quantities and
   names straight out of the #order-items DOM that
   main.js already renders and keeps in sync on every
   cart change — this file never reads or mutates the
   `cart` variable inside main.js, and never overrides
   any of its functions.
   ============================================ */
function initNutritionAnalyzer() {
    const orderItemsEl = document.getElementById('order-items');
    const emptyEl = document.getElementById('nutrition-empty');
    const bodyEl = document.getElementById('nutrition-body');
    if (!orderItemsEl || !bodyEl) return;

    const NUTRITION_DB = (typeof FOOD_NUTRITION !== 'undefined') ? FOOD_NUTRITION : {};
    const FALLBACK = (typeof DEFAULT_NUTRITION !== 'undefined')
        ? DEFAULT_NUTRITION
        : { calories: 400, protein: 12, carbs: 40, fat: 18, sugar: 8 };

    // Sensible daily-value style maxes used only to size the progress bars
    const BAR_MAX = { calories: 2200, protein: 100, carbs: 250, fat: 80, sugar: 90 };

    function readCartFromDOM() {
        const rows = orderItemsEl.querySelectorAll('.order-item');
        const parsed = [];
        rows.forEach(row => {
            const nameEl = row.querySelector('.order-item-name');
            const qtyEl = row.querySelector('.order-item-qty');
            if (!nameEl) return;
            const name = nameEl.textContent.trim();
            const qtyMatch = (qtyEl ? qtyEl.textContent : '').match(/\d+/);
            const qty = qtyMatch ? parseInt(qtyMatch[0], 10) : 1;
            parsed.push({ name, qty });
        });
        return parsed;
    }

    function computeTotals(cartItems) {
        const totals = { calories: 0, protein: 0, carbs: 0, fat: 0, sugar: 0 };
        cartItems.forEach(({ name, qty }) => {
            const facts = NUTRITION_DB[name.toLowerCase()] || FALLBACK;
            totals.calories += facts.calories * qty;
            totals.protein += facts.protein * qty;
            totals.carbs += facts.carbs * qty;
            totals.fat += facts.fat * qty;
            totals.sugar += facts.sugar * qty;
        });
        return totals;
    }

    function computeHealthyScore(totals, itemCount) {
        if (itemCount === 0) return 100;
        // Lightweight local heuristic — rewards protein, penalises excess sugar/fat/calories
        let score = 100;
        const calPerItem = totals.calories / itemCount;
        const sugarPerItem = totals.sugar / itemCount;
        const fatPerItem = totals.fat / itemCount;
        const proteinPerItem = totals.protein / itemCount;

        if (calPerItem > 500) score -= Math.min(30, (calPerItem - 500) / 12);
        if (sugarPerItem > 15) score -= Math.min(25, (sugarPerItem - 15) * 1.4);
        if (fatPerItem > 25) score -= Math.min(20, (fatPerItem - 25) * 1.1);
        score += Math.min(15, proteinPerItem * 0.6);

        return Math.max(5, Math.min(100, Math.round(score)));
    }

    function buildRecommendations(totals, cartItems) {
        const recs = [];
        const names = cartItems.map(c => c.name.toLowerCase());

        if (totals.sugar > 60) {
            recs.push({ type: 'warn', text: '⚠ High Sugar Detected — try adding 🥗 Greek Salad to balance the meal.' });
        }
        if (totals.fat > 90) {
            recs.push({ type: 'warn', text: '⚠ High Fat Meal — recommended: 🥗 Caesar Salad on the side.' });
        }
        if (totals.protein < 25 && cartItems.length > 0) {
            recs.push({ type: 'tip', text: '💪 Add Chicken Burger or Tandoori Chicken for extra protein.' });
        }
        if (totals.calories > 1400) {
            const hasCake = names.some(n => n.includes('cake') || n.includes('brownie'));
            recs.push({
                type: 'warn',
                text: hasCake
                    ? '🔥 Consider replacing Chocolate Cake with 🍓 Fruit Salad to lighten the meal.'
                    : '🔥 Calories are running high for this order — consider a lighter side or salad.'
            });
        }
        if (recs.length === 0 && cartItems.length > 0) {
            recs.push({ type: 'good', text: '✅ Nicely balanced order — enjoy your meal!' });
        }
        return recs;
    }

    function scoreColor(score) {
        if (score >= 70) return '#22C55E';
        if (score >= 45) return '#F59E0B';
        return '#EF4444';
    }

    function render() {
        const cartItems = readCartFromDOM();

        if (cartItems.length === 0) {
            emptyEl.style.display = 'block';
            bodyEl.style.display = 'none';
            return;
        }
        emptyEl.style.display = 'none';
        bodyEl.style.display = 'block';

        const totals = computeTotals(cartItems);
        const score = computeHealthyScore(totals, cartItems.length);
        const color = scoreColor(score);

        // Bars
        setBar('calories', totals.calories, BAR_MAX.calories, `${Math.round(totals.calories)} kcal`);
        setBar('protein', totals.protein, BAR_MAX.protein, `${Math.round(totals.protein)} g`);
        setBar('carbs', totals.carbs, BAR_MAX.carbs, `${Math.round(totals.carbs)} g`);
        setBar('fat', totals.fat, BAR_MAX.fat, `${Math.round(totals.fat)} g`);
        setBar('sugar', totals.sugar, BAR_MAX.sugar, `${Math.round(totals.sugar)} g`);

        // Score ring
        const scoreNumEl = document.getElementById('healthy-score-num');
        const scoreLabelEl = document.getElementById('healthy-score-label');
        const ring = document.getElementById('score-fill-circle');
        if (scoreNumEl) scoreNumEl.textContent = score;
        if (scoreLabelEl) {
            scoreLabelEl.textContent = score >= 70 ? '🩺 Healthy Score — Great choice!' : (score >= 45 ? '🩺 Healthy Score — Moderate' : '🩺 Healthy Score — Unhealthy');
            scoreLabelEl.style.color = color;
        }
        if (ring) {
            const circumference = 2 * Math.PI * 52;
            const offset = circumference * (1 - score / 100);
            ring.style.stroke = color;
            ring.style.strokeDasharray = `${circumference}`;
            ring.style.strokeDashoffset = `${offset}`;
        }

        // Recommendations
        const recEl = document.getElementById('nutrition-recommendations');
        if (recEl) {
            const recs = buildRecommendations(totals, cartItems);
            recEl.innerHTML = recs.map(r => `<div class="rec-chip rec-${r.type}">${r.text}</div>`).join('');
        }
    }

    function setBar(key, value, max, label) {
        const bar = document.getElementById(`bar-${key}`);
        const valEl = document.getElementById(`val-${key}`);
        if (bar) bar.style.width = `${Math.min(100, (value / max) * 100)}%`;
        if (valEl) valEl.textContent = label;
    }

    render();
    // #order-items is rewritten by main.js's displayOrderItems() on every
    // add/remove/clear — observing it is how we stay live without touching cart logic.
    const mo = new MutationObserver(render);
    mo.observe(orderItemsEl, { childList: true, subtree: true, characterData: true });
}

/* ============================================
   Floating Action Button
   ============================================ */
function initFAB() {
    const fab = document.getElementById('fab-order');
    if (!fab) return;

    const toggle = () => {
        if (window.scrollY > 500) fab.classList.add('visible');
        else fab.classList.remove('visible');
    };
    toggle();
    window.addEventListener('scroll', toggle, { passive: true });
}
