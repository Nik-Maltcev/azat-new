(function () {
  "use strict";

  const cfg = window.SITE_CONFIG || {};
  const ITEMS = window.CATALOG_ITEMS || [];
  const CATS = window.CATALOG_CATEGORIES || [];

  // =========================================================================
  // 1. Apply Site Config
  // =========================================================================
  document.querySelectorAll("[data-cfg]").forEach((el) => {
    const key = el.getAttribute("data-cfg");
    if (cfg[key]) el.textContent = cfg[key];
  });
  document.querySelectorAll("[data-cfg-href]").forEach((el) => {
    const key = el.getAttribute("data-cfg-href");
    if (cfg[key]) el.setAttribute("href", cfg[key]);
  });

  // Format currency
  const rub = (n) => Number(n).toLocaleString("ru-RU") + " ₽";

  // Toast helper
  let toastTimer;
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-show"), 3200);
  }

  // =========================================================================
  // 2. Services & Pricing by Segment
  // =========================================================================
  const SERVICES_DATA = {
    legkovye: [
      { tag: "Диагностика", title: "Дефектовка карданного вала", desc: "Проверка биения трубы, люфтов крестовин, шлицев, ШРУСа и подвесного.", price: "0 ₽", time: "20 мин (при ремонте)" },
      { tag: "Балансировка", title: "Динамическая балансировка", desc: "Устранение вибрации на высокоточном стенде с выдачей протокола до/после.", price: "от 2 500 ₽", time: "от 40 мин" },
      { tag: "Крестовины", title: "Замена крестовин (кернение / стопор)", desc: "Заводское кернение неразборных валов или переделка под стопорные кольца.", price: "от 1 500 ₽", time: "от 1 часа" },
      { tag: "Опора", title: "Замена подвесного подшипника", desc: "Прессовая замена промежуточной опоры с проверкой посадочного места.", price: "от 1 500 ₽", time: "от 1 часа" },
      { tag: "ШРУС", title: "Замена ШРУСа и пыльника кардана", desc: "Замена шарнира равных угловых скоростей, промывка и закладка смазки.", price: "от 1 800 ₽", time: "от 1 часа" },
      { tag: "Шлицы", title: "Ремонт / замена шлицевой пары", desc: "Устранение стука и люфта, приварка новой шлицевой с центровкой.", price: "от 3 500 ₽", time: "от 2 часов" },
      { tag: "Геометрия", title: "Правка, замена трубы, изменение длины", desc: "Укорачивание, удлинение под свап/лифт, замена погнутой трубы.", price: "от 4 500 ₽", time: "от 2.5 часов" },
      { tag: "Под ключ", title: "Снятие и установка вала на авто", desc: "Аккуратный демонтаж, маркировка фланцев и обратная установка с моментом.", price: "от 1 500 ₽", time: "от 30 мин" }
    ],
    kommercheskie: [
      { tag: "Диагностика", title: "Диагностика коммерческого вала", desc: "Проверка 2-, 3- и 4-опорных карданов Sprinter, Transit, Crafter, ГАЗель.", price: "0 ₽", time: "20 мин (при ремонте)" },
      { tag: "Балансировка", title: "Балансировка 2/3/4-опорных валов", desc: "Полная балансировка длиннобазных карданов в сборе с подвесными.", price: "от 3 000 ₽", time: "от 1 часа" },
      { tag: "Крестовины", title: "Замена завальцованных крестовин", desc: "Кернение или переделка под обслуживаемые крестовины с пресс-маслёнкой.", price: "от 2 000 ₽", time: "от 1.5 часов" },
      { tag: "Опора", title: "Замена подвесных подшипников", desc: "Усиленные опоры FAG / SKF в наличии на складе — без ожидания доставки.", price: "от 1 800 ₽", time: "от 1 часа" },
      { tag: "Шлицы", title: "Замена шлицевого соединения", desc: "Приварка новой рильсановой шлицевой пары Tirsan с центровкой.", price: "от 4 000 ₽", time: "от 2 часов" },
      { tag: "Труба", title: "Удлинение / замена трубы кардана", desc: "Бесшовные прецизионные трубы 76–90 мм для удлинённых фургонов.", price: "от 5 500 ₽", time: "от 3 часов" },
      { tag: "Вилки", title: "Восстановление посадочных «ушей»", desc: "Наплавка и расточка разбитых посадок под крестовину или подшипник.", price: "от 2 000 ₽", time: "от 2 часов" },
      { tag: "Логистика", title: "Срочный ремонт за 3 часа без простоя", desc: "Приоритетная очередь для коммерческого транспорта и маршрутных авто.", price: "в день обращения", time: "от 3 часов" }
    ],
    gruzovye: [
      { tag: "Диагностика", title: "Дефектовка грузовых и спец-валов", desc: "КАМАЗ, МАЗ, УРАЛ, MAN, Scania, Volvo, SITRAK, JCB, CAT, погрузчики.", price: "0 ₽", time: "30 мин (при ремонте)" },
      { tag: "Балансировка", title: "Балансировка тяжёлых валов до 6 м", desc: "Динамическая балансировка магистральных и промышленных карданов.", price: "от 4 000 ₽", time: "от 1.5 часов" },
      { tag: "Крестовины HD", title: "Замена грузовых крестовин (48–68 мм)", desc: "Стопорные кольца, крышки на болтах, кернение. Пресс 50 тонн.", price: "от 2 500 ₽", time: "от 1.5 часов" },
      { tag: "Шлицы HD", title: "Замена грузовой шлицевой пары", desc: "Сварка в среде защитных газов с контролем соосности на станке.", price: "от 5 500 ₽", time: "от 3 часов" },
      { tag: "Фланцы", title: "Замена фланцев KV / DIN / ISO / SAE", desc: "Подбор и установка торцевых шлицевых и болтовых фланцев.", price: "от 3 000 ₽", time: "от 2 часов" },
      { tag: "Труба HD", title: "Замена трубы / изменение длины", desc: "Толстостенные трубы 90–140 мм, переделка под другую КПП/редуктор.", price: "от 7 500 ₽", time: "от 4 часов" },
      { tag: "Производство", title: "Изготовление вала по чертежу / образцу", desc: "Сборка нового карданного вала для редкой спецтехники и промоборудования.", price: "по запросу", time: "от 1 дня" },
      { tag: "B2B / РФ", title: "Работа с НДС и отправка ТК", desc: "Договор, ЭДО, акт балансировки, доставка по всей России.", price: "безнал с НДС", time: "отгрузка в день готовности" }
    ]
  };

  function renderServices(seg) {
    const grid = document.getElementById("servicesGrid");
    const list = SERVICES_DATA[seg] || SERVICES_DATA.legkovye;
    grid.innerHTML = list
      .map(
        (s) => `
      <article class="service-card">
        <div>
          <span class="service-card__tag">${s.tag}</span>
          <h3 class="service-card__title">${s.title}</h3>
          <p class="service-card__desc">${s.desc}</p>
        </div>
        <div class="service-card__footer">
          <div>
            <div class="service-card__price">${s.price}</div>
            <div class="service-card__time">${s.time}</div>
          </div>
          <button type="button" class="btn btn--outline btn--sm" data-open-modal="booking" data-modal-title="${s.title}">Заказать</button>
        </div>
      </article>`
      )
      .join("");
  }

  document.getElementById("serviceTabs").addEventListener("click", (e) => {
    const btn = e.target.closest(".tab-btn");
    if (!btn) return;
    document.querySelectorAll("#serviceTabs .tab-btn").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    renderServices(btn.dataset.seg);
  });
  renderServices("legkovye");

  // Jump from 4 segment cards
  document.querySelectorAll("[data-jump-segment]").forEach((card) => {
    card.addEventListener("click", () => {
      const seg = card.dataset.jumpSegment;
      const tabSeg = seg === "spectehnika" ? "gruzovye" : seg;
      document.querySelectorAll("#serviceTabs .tab-btn").forEach((b) => {
        b.classList.toggle("is-active", b.dataset.seg === tabSeg);
      });
      renderServices(tabSeg);
      document.getElementById("services").scrollIntoView({ behavior: "smooth" });
    });
  });

  // =========================================================================
  // 3. Interactive Symptom Diagnostics
  // =========================================================================
  const SYMPTOMS = [
    {
      id: "vib",
      title: "Вибрация по кузову на 60–100 км/ч",
      hint: "Усиливается при разгоне или на определённой скорости",
      causes: [
        "Дисбаланс карданного вала (отлетел балансировочный груз, деформация трубы).",
        "Подклинивание крестовины (пересохла смазка, выработка игольчатого подшипника).",
        "Разрушение резиновой муфты или подвесного подшипника."
      ],
      risk: "Езда с вибрацией быстро разбивает сальники и подшипники хвостовика КПП, раздатки и редуктора — ремонт возрастает в 4–5 раз.",
      solution: "Дефектовка + замена изношенного узла + динамическая балансировка на стенде.",
      price: "от 2 500 ₽"
    },
    {
      id: "knock",
      title: "Стук или щелчки при трогании / переключении",
      hint: "Металлический удар при включении D/R или сбросе газа",
      causes: [
        "Критический люфт в крестовинах карданного вала.",
        "Выработка шлицевого соединения (подвижной пары).",
        "Износ ШРУСа кардана или ослабление фланцевых болтов."
      ],
      risk: "В любой момент крестовину может оборвать на ходу — кардан способен пробить днище, топливные магистрали или корпус КПП.",
      solution: "Замена крестовин (кернение или стопорные кольца) / замена шлицевой пары + балансировка.",
      price: "от 3 500 ₽"
    },
    {
      id: "hum",
      title: "Гул, вой или свист под днищем авто",
      hint: "Монотонный шум, растущий пропорционально скорости",
      causes: [
        "Износ или разрушение шарикового подшипника промежуточной опоры (подвесного).",
        "Разрыв резинового демпфера подвесного подшипника.",
        "Сухая работа ШРУСа после разрыва защитного пыльника."
      ],
      risk: "Заклинивший подвесной проворачивает посадочное место на валу, после чего требуется наплавка и токарная проточка.",
      solution: "Замена подвесного подшипника в сборе + проверка центровки и балансировка.",
      price: "от 1 500 ₽"
    },
    {
      id: "grease",
      title: "Следы смазки, ржавая пыль, порванный пыльник",
      hint: "Заметили на осмотре в сервисе или на подъёмнике",
      causes: [
        "Рыжая пыль вокруг чашек крестовины — признак разрушения сальников и ржавчины внутри.",
        "Разрыв пыльника ШРУСа или шлицевой — внутрь попала вода и абразив."
      ],
      risk: "Если успеть на ранней стадии — достаточно недорогой замены пыльника/крестовины без замены дорогого ШРУСа или шлицевой.",
      solution: "Профилактическая дефектовка (0 ₽), замена пыльника/крестовины и шприцевание.",
      price: "от 1 500 ₽"
    }
  ];

  let activeSymptom = SYMPTOMS[0].id;
  function renderSymptoms() {
    const btnBox = document.getElementById("symptomButtons");
    const detailBox = document.getElementById("symptomDetail");
    btnBox.innerHTML = SYMPTOMS.map(
      (s) => `
      <button type="button" class="symptom-btn ${s.id === activeSymptom ? "is-active" : ""}" data-sym="${s.id}">
        <div class="symptom-btn__title">${s.title}</div>
        <div class="symptom-btn__hint">${s.hint}</div>
      </button>`
    ).join("");

    const cur = SYMPTOMS.find((s) => s.id === activeSymptom) || SYMPTOMS[0];
    detailBox.innerHTML = `
      <div>
        <h3>${cur.title}</h3>
        <strong style="font-size:0.86rem; text-transform:uppercase; color:var(--text-muted);">Вероятные причины:</strong>
        <ul class="symptom-list-ul" style="margin-top:8px;">
          ${cur.causes.map((c) => `<li>${c}</li>`).join("")}
        </ul>
        <div class="symptom-risk"><strong>Чем опасно затягивать:</strong> ${cur.risk}</div>
      </div>
      <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:14px; padding-top:16px; border-top:1px solid var(--border);">
        <div>
          <div style="font-size:0.8rem; color:var(--text-muted);">Рекомендуемое решение (${cur.price})</div>
          <strong style="font-size:0.92rem;">${cur.solution}</strong>
        </div>
        <button type="button" class="btn btn--primary btn--sm" data-open-modal="booking" data-modal-title="Бесплатная диагностика: ${cur.title}">
          Записаться на диагностику (0 ₽)
        </button>
      </div>`;
  }

  document.getElementById("symptomButtons").addEventListener("click", (e) => {
    const b = e.target.closest("[data-sym]");
    if (!b) return;
    activeSymptom = b.dataset.sym;
    renderSymptoms();
  });
  renderSymptoms();

  // =========================================================================
  // 4. Interactive Calculator
  // =========================================================================
  const CALC_STATE = {
    vehicle: "legkovye",
    supports: 2,
    ops: new Set(["balance"])
  };

  const VEHICLE_MULT = { legkovye: 1, kommercheskie: 1.25, gruzovye: 1.65, spectehnika: 1.8 };
  const BALANCE_BASE = { 2: 2500, 3: 3600, 4: 4800 };
  const CALC_OPS = [
    { id: "balance", label: "Динамическая балансировка", base: 0, dynamicBalance: true },
    { id: "cross_ring", label: "Замена крестовины (стопорные кольца)", base: 1400 },
    { id: "cross_kern", label: "Замена крестовины (кернение / переделка)", base: 2200 },
    { id: "bearing", label: "Замена подвесного подшипника", base: 1600 },
    { id: "spline", label: "Замена шлицевого соединения", base: 3800 },
    { id: "cv", label: "Замена ШРУСа / пыльника", base: 1800 },
    { id: "tube", label: "Замена трубы / изменение длины", base: 5200 },
    { id: "mount", label: "Снятие и установка кардана на авто", base: 1800 }
  ];

  function renderCalcOps() {
    const mult = VEHICLE_MULT[CALC_STATE.vehicle];
    const grid = document.getElementById("calcOpsGrid");
    grid.innerHTML = CALC_OPS.map((op) => {
      const price = Math.round((op.dynamicBalance ? BALANCE_BASE[CALC_STATE.supports] : op.base) * mult / 100) * 100;
      const checked = CALC_STATE.ops.has(op.id) ? "checked" : "";
      return `
        <label class="op-check">
          <span class="op-check__left">
            <input type="checkbox" value="${op.id}" ${checked} />
            <span>${op.label}</span>
          </span>
          <span class="op-check__price">${rub(price)}</span>
        </label>`;
    }).join("");
    updateCalcSummary();
  }

  function updateCalcSummary() {
    const mult = VEHICLE_MULT[CALC_STATE.vehicle];
    let total = 0;
    const rows = [];
    CALC_OPS.forEach((op) => {
      if (!CALC_STATE.ops.has(op.id)) return;
      const price = Math.round((op.dynamicBalance ? BALANCE_BASE[CALC_STATE.supports] : op.base) * mult / 100) * 100;
      total += price;
      rows.push(`<li><span>${op.label}</span><strong>${rub(price)}</strong></li>`);
    });
    if (rows.length === 0) {
      rows.push(`<li><span>Выберите хотя бы одну операцию</span><strong>—</strong></li>`);
    }
    document.getElementById("calcTotal").textContent = total > 0 ? "от " + rub(total) : "0 ₽";
    document.getElementById("calcTime").textContent =
      CALC_STATE.ops.size <= 2 ? "Срок выполнения: от 1–2 часов" : "Срок выполнения: в течение 1 рабочего дня";
    document.getElementById("calcBreakdown").innerHTML = rows.join("");
  }

  document.getElementById("calcVehicleGroup").addEventListener("click", (e) => {
    const btn = e.target.closest(".pill-option");
    if (!btn) return;
    CALC_STATE.vehicle = btn.dataset.val;
    document.querySelectorAll("#calcVehicleGroup .pill-option").forEach((b) => b.classList.toggle("is-active", b === btn));
    renderCalcOps();
  });

  document.getElementById("calcSupportsGroup").addEventListener("click", (e) => {
    const btn = e.target.closest(".pill-option");
    if (!btn) return;
    CALC_STATE.supports = Number(btn.dataset.val);
    document.querySelectorAll("#calcSupportsGroup .pill-option").forEach((b) => b.classList.toggle("is-active", b === btn));
    renderCalcOps();
  });

  document.getElementById("calcOpsGrid").addEventListener("change", (e) => {
    const cb = e.target;
    if (cb.checked) CALC_STATE.ops.add(cb.value);
    else CALC_STATE.ops.delete(cb.value);
    updateCalcSummary();
  });

  document.getElementById("calcSubmitBtn").addEventListener("click", () => {
    const totalTxt = document.getElementById("calcTotal").textContent;
    const opsNames = CALC_OPS.filter((o) => CALC_STATE.ops.has(o.id)).map((o) => o.label).join(", ");
    openBookingModal(
      "Фиксация расчёта калькулятора",
      `Расчёт: ${totalTxt} (${CALC_STATE.supports}-опорный, ${CALC_STATE.vehicle}). Работы: ${opsNames || "Диагностика"}`
    );
  });
  renderCalcOps();

  // =========================================================================
  // 5. Spare Parts Catalog + Filters + Cart Drawer
  // =========================================================================
  const CAT_FILTER = {
    category: "all",
    search: "",
    vehicle: "all",
    brand: "all",
    diam: "all"
  };

  // Populate dynamic Brand & Diameter dropdowns from data
  const uniqueBrands = [...new Set(ITEMS.map((i) => i.brand))].sort();
  const brandSel = document.getElementById("catBrandFilter");
  uniqueBrands.forEach((b) => {
    const opt = document.createElement("option");
    opt.value = b;
    opt.textContent = b;
    brandSel.appendChild(opt);
  });

  const uniqueDiams = [...new Set(ITEMS.map((i) => i.filterD).filter(Boolean))].sort((a, b) => Number(a) - Number(b));
  const diamSel = document.getElementById("catDiamFilter");
  uniqueDiams.forEach((d) => {
    const opt = document.createElement("option");
    opt.value = d;
    opt.textContent = `Ø ${d} мм`;
    diamSel.appendChild(opt);
  });

  // Render category chips
  function renderCatChips() {
    const box = document.getElementById("catalogCats");
    box.innerHTML = CATS.map(
      (c) => `<button type="button" class="cat-chip ${c.id === CAT_FILTER.category ? "is-active" : ""}" data-cat="${c.id}">${c.label}</button>`
    ).join("");
  }

  function renderCatalog() {
    const q = CAT_FILTER.search.trim().toLowerCase();
    const filtered = ITEMS.filter((item) => {
      if (CAT_FILTER.category !== "all" && item.category !== CAT_FILTER.category) return false;
      if (CAT_FILTER.vehicle !== "all" && !item.vehicleTypes.includes(CAT_FILTER.vehicle)) return false;
      if (CAT_FILTER.brand !== "all" && item.brand !== CAT_FILTER.brand) return false;
      if (CAT_FILTER.diam !== "all" && item.filterD !== CAT_FILTER.diam) return false;
      if (q) {
        const hay = [item.sku, item.name, item.brand, item.applicability, ...(item.oem || [])].join(" ").toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const grid = document.getElementById("catalogGrid");
    if (filtered.length === 0) {
      grid.innerHTML = `
        <div style="grid-column:1/-1; background:#fff; padding:36px; border-radius:12px; border:1px solid var(--border); text-align:center;">
          <strong style="font-size:1.1rem; display:block; margin-bottom:8px;">По заданным параметрам позиции не найдены</strong>
          <p style="color:var(--text-muted); margin:0 0 16px;">На складе более 5 000 наименований — отправьте фото или размеры, подберём за 15 минут.</p>
          <button type="button" class="btn btn--primary btn--sm" data-open-modal="photo">Подобрать по фото / размерам</button>
        </div>`;
      return;
    }

    grid.innerHTML = filtered
      .map((item) => {
        const specEntries = Object.entries(item.specs).slice(0, 2);
        return `
        <article class="product-card">
          <div>
            <div class="product-card__top">
              <span class="product-card__sku">${item.sku}</span>
              <span class="stock-pill">● В наличии (${item.stockQty} шт.)</span>
            </div>
            <h3 class="product-card__title" style="margin-top:10px;" data-product-id="${item.id}">${item.name}</h3>
            <div class="product-card__brand" style="margin-top:4px;">Бренд: <strong>${item.brand}</strong> • ${item.categoryLabel}</div>
          </div>

          <div class="product-card__specs">
            ${specEntries.map(([k, v]) => `<div><span>${k}</span><strong>${v}</strong></div>`).join("")}
          </div>

          <div class="product-card__oem">
            <strong>OEM / Кроссы:</strong> ${(item.oem || []).slice(0, 3).join(", ")}
          </div>

          <div class="product-card__bottom">
            <div class="product-card__price">${rub(item.price)}</div>
            <div class="product-card__actions">
              <button type="button" class="btn btn--outline btn--sm" data-product-id="${item.id}">Подробнее</button>
              <button type="button" class="btn btn--primary btn--sm" data-add-cart="${item.id}">В заявку</button>
            </div>
          </div>
        </article>`;
      })
      .join("");
  }

  document.getElementById("catalogCats").addEventListener("click", (e) => {
    const chip = e.target.closest("[data-cat]");
    if (!chip) return;
    CAT_FILTER.category = chip.dataset.cat;
    renderCatChips();
    renderCatalog();
  });
  document.getElementById("catSearch").addEventListener("input", (e) => {
    CAT_FILTER.search = e.target.value;
    renderCatalog();
  });
  document.getElementById("catVehicleFilter").addEventListener("change", (e) => {
    CAT_FILTER.vehicle = e.target.value;
    renderCatalog();
  });
  document.getElementById("catBrandFilter").addEventListener("change", (e) => {
    CAT_FILTER.brand = e.target.value;
    renderCatalog();
  });
  document.getElementById("catDiamFilter").addEventListener("change", (e) => {
    CAT_FILTER.diam = e.target.value;
    renderCatalog();
  });

  renderCatChips();
  renderCatalog();

  // Cart State (localStorage)
  let cart = [];
  try {
    cart = JSON.parse(localStorage.getItem("kardan_prom_cart") || "[]");
  } catch (e) {
    cart = [];
  }

  function saveCart() {
    try {
      localStorage.setItem("kardan_prom_cart", JSON.stringify(cart));
    } catch (e) {}
    updateCartUI();
  }

  function addToCart(id) {
    const item = ITEMS.find((i) => i.id === Number(id));
    if (!item) return;
    const existing = cart.find((c) => c.id === item.id);
    if (existing) existing.qty += 1;
    else cart.push({ id: item.id, sku: item.sku, name: item.name, price: item.price, qty: 1 });
    saveCart();
    showToast(`Добавлено в заявку: ${item.sku}`);
  }

  function updateCartUI() {
    const totalQty = cart.reduce((s, i) => s + i.qty, 0);
    const totalSum = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const badge = document.getElementById("cartBadge");
    badge.textContent = totalQty;
    badge.setAttribute("data-count", totalQty);

    const body = document.getElementById("cartItemsContainer");
    const foot = document.getElementById("cartFooter");

    if (cart.length === 0) {
      body.innerHTML = `<p style="color:var(--text-muted); text-align:center; margin-top:40px;">Список запчастей пуст.<br/>Добавьте нужные позиции из каталога.</p>`;
      foot.innerHTML = `<button type="button" class="btn btn--outline btn--block" id="cartGoCatalog">Перейти в каталог</button>`;
      return;
    }

    body.innerHTML = cart
      .map(
        (c) => `
      <div class="cart-item">
        <div>
          <div style="font-size:0.75rem; color:var(--text-muted);">${c.sku}</div>
          <strong style="font-size:0.9rem;">${c.name}</strong>
          <div class="qty-ctrl">
            <button type="button" data-cart-dec="${c.id}">−</button>
            <span>${c.qty} шт.</span>
            <button type="button" data-cart-inc="${c.id}">+</button>
            <button type="button" data-cart-del="${c.id}" style="margin-left:8px; color:#dc2626; border:none;">Удалить</button>
          </div>
        </div>
        <strong style="white-space:nowrap;">${rub(c.price * c.qty)}</strong>
      </div>`
      )
      .join("");

    foot.innerHTML = `
      <div style="display:flex; justify-content:space-between; font-size:1.1rem; font-weight:900; margin-bottom:14px;">
        <span>Итого:</span><span>${rub(totalSum)}</span>
      </div>
      <form class="js-lead-form" data-source="Заявка на ЗЧ из корзины">
        <input type="hidden" name="comment" value="${cart.map((c) => `${c.sku} ×${c.qty}`).join("; ")} (Итого ${rub(totalSum)})" />
        <div class="field">
          <input type="tel" name="phone" class="input" placeholder="Ваш телефон / WhatsApp" required />
        </div>
        <div class="field">
          <input type="text" name="org" class="input" placeholder="Город доставки или самовывоз / ИНН для счёта" />
        </div>
        <button type="submit" class="btn btn--primary btn--block">Отправить заявку / Запросить счёт</button>
      </form>`;
  }

  document.getElementById("cartItemsContainer").addEventListener("click", (e) => {
    const inc = e.target.closest("[data-cart-inc]");
    const dec = e.target.closest("[data-cart-dec]");
    const del = e.target.closest("[data-cart-del]");
    if (inc) {
      const it = cart.find((c) => c.id === Number(inc.dataset.cartInc));
      if (it) it.qty += 1;
      saveCart();
    } else if (dec) {
      const it = cart.find((c) => c.id === Number(dec.dataset.cartDec));
      if (it) {
        it.qty -= 1;
        if (it.qty <= 0) cart = cart.filter((c) => c.id !== it.id);
      }
      saveCart();
    } else if (del) {
      cart = cart.filter((c) => c.id !== Number(del.dataset.cartDel));
      saveCart();
    }
  });

  document.getElementById("cartFooter").addEventListener("click", (e) => {
    if (e.target.id === "cartGoCatalog") {
      closeCart();
      document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
    }
  });

  const cartBackdrop = document.getElementById("cartBackdrop");
  const openCart = () => {
    updateCartUI();
    cartBackdrop.classList.add("is-open");
    cartBackdrop.setAttribute("aria-hidden", "false");
  };
  const closeCart = () => {
    cartBackdrop.classList.remove("is-open");
    cartBackdrop.setAttribute("aria-hidden", "true");
  };
  document.getElementById("openCartBtn").addEventListener("click", openCart);
  document.getElementById("closeCartBtn").addEventListener("click", closeCart);
  cartBackdrop.addEventListener("click", (e) => {
    if (e.target === cartBackdrop) closeCart();
  });
  updateCartUI();

  // =========================================================================
  // 6. Brands Matrix
  // =========================================================================
  const BRANDS = {
    legkovye: ["BMW", "Mercedes-Benz", "Volkswagen", "Audi", "Porsche", "Toyota", "Lexus", "Nissan", "Renault", "Hyundai", "Kia", "Mitsubishi", "Land Rover", "Subaru", "Ford", "Chevrolet", "УАЗ", "ВАЗ / Нива"],
    kommercheskie: ["Mercedes Sprinter", "Ford Transit", "VW Crafter", "Fiat Ducato", "Iveco Daily", "Peugeot Boxer", "Citroën Jumper", "ГАЗель Next", "ГАЗель Бизнес", "Соболь 4×4", "Hyundai Porter", "Isuzu NQR"],
    gruzovye: ["КАМАЗ", "МАЗ", "УРАЛ", "MAN", "Scania", "Volvo FH/FM", "DAF", "Mercedes Actros", "Shacman", "SITRAK", "HOWO", "FAW"],
    spectehnika: ["JCB", "Caterpillar", "Komatsu", "Hitachi", "Volvo CE", "Liebherr", "Амкодор", "МТЗ / Спец", "Автокраны", "Погрузчики", "Буровые", "Пром. линии"]
  };

  function renderBrands(seg) {
    const grid = document.getElementById("brandsGrid");
    grid.innerHTML = (BRANDS[seg] || BRANDS.legkovye)
      .map((b) => `<button type="button" class="brand-pill" data-brand-name="${b}">${b}</button>`)
      .join("");
  }

  document.getElementById("brandTabs").addEventListener("click", (e) => {
    const btn = e.target.closest(".tab-btn");
    if (!btn) return;
    document.querySelectorAll("#brandTabs .tab-btn").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    renderBrands(btn.dataset.bseg);
  });
  renderBrands("legkovye");

  // =========================================================================
  // 7. Universal Modal System (Booking / Photo / Product / Brand / Mobile Menu)
  // =========================================================================
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalContent = document.getElementById("modalContent");

  function openModal(html) {
    modalContent.innerHTML = html;
    modalBackdrop.classList.add("is-open");
    modalBackdrop.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    modalBackdrop.classList.remove("is-open");
    modalBackdrop.setAttribute("aria-hidden", "true");
  }

  function openBookingModal(title, prefillComment = "") {
    openModal(`
      <h3 style="margin:0 0 6px; font-size:1.3rem;">${title}</h3>
      <p style="margin:0 0 18px; color:var(--text-muted); font-size:0.9rem;">Перезвоним в течение 10 минут, уточним детали и назовём точную стоимость.</p>
      <form class="js-lead-form" data-source="${title}">
        <div class="field">
          <label>Ваше имя</label>
          <input type="text" name="name" class="input" placeholder="Александр" />
        </div>
        <div class="field">
          <label>Телефон / WhatsApp / Telegram *</label>
          <input type="tel" name="phone" class="input" placeholder="+7 (___) ___-__-__" required />
        </div>
        <div class="field">
          <label>Марка техники / комментарий</label>
          <textarea name="comment" rows="3" class="textarea" placeholder="Марка авто, симптом или нужная деталь">${prefillComment}</textarea>
        </div>
        <button type="submit" class="btn btn--primary btn--block">Отправить заявку</button>
        <div class="form-consent">Нажимая кнопку, вы соглашаетесь на обработку персональных данных (152-ФЗ).</div>
      </form>
    `);
  }

  function openPhotoModal() {
    openModal(`
      <h3 style="margin:0 0 6px; font-size:1.3rem;">Подбор запчастей по фото или размерам</h3>
      <p style="margin:0 0 16px; color:var(--text-muted); font-size:0.9rem;">Прикрепите фото детали/шильдика или напишите размеры (например, D чашки × L крестовины, число шлицев).</p>
      <form class="js-lead-form" data-source="Подбор ЗЧ по фото/размерам">
        <div class="field">
          <label>Телефон / WhatsApp / Telegram *</label>
          <input type="tel" name="phone" class="input" placeholder="+7 (___) ___-__-__" required />
        </div>
        <div class="field">
          <label>Размеры, VIN или марка техники</label>
          <textarea name="comment" rows="3" class="textarea" placeholder="Например: крестовина 30×88 или фото бирки кардана Sprinter"></textarea>
        </div>
        <div class="field">
          <label>Фото детали или чертёж (до 15 МБ)</label>
          <input type="file" name="file" class="input" accept="image/*,.pdf" />
        </div>
        <button type="submit" class="btn btn--primary btn--block">Отправить на подбор инженеру</button>
      </form>
    `);
  }

  function openProductModal(id) {
    const item = ITEMS.find((i) => i.id === Number(id));
    if (!item) return;
    const specRows = Object.entries(item.specs)
      .map(([k, v]) => `<tr><td style="padding:7px 0; color:var(--text-muted); border-bottom:1px solid var(--border);">${k}</td><td style="padding:7px 0; font-weight:700; text-align:right; border-bottom:1px solid var(--border);">${v}</td></tr>`)
      .join("");

    openModal(`
      <div style="display:flex; gap:8px; align-items:center; margin-bottom:10px;">
        <span class="product-card__sku">${item.sku}</span>
        <span class="stock-pill">● В наличии (${item.stockQty} шт.)</span>
      </div>
      <h3 style="margin:0 0 6px; font-size:1.25rem;">${item.name}</h3>
      <div style="font-size:0.88rem; color:var(--text-muted); margin-bottom:14px;">Производитель: <strong>${item.brand}</strong></div>
      <div style="font-size:1.6rem; font-weight:900; margin-bottom:14px;">${rub(item.price)} <span style="font-size:0.8rem; font-weight:600; color:var(--success);">• Оптовикам и СТО спеццена</span></div>
      <table style="width:100%; border-collapse:collapse; font-size:0.88rem; margin-bottom:14px;">${specRows}</table>
      <div style="font-size:0.84rem; margin-bottom:8px;"><strong>Применяемость:</strong> ${item.applicability}</div>
      <div style="font-size:0.82rem; color:var(--text-muted); margin-bottom:18px;"><strong>OEM / Кросс-номера:</strong> ${(item.oem || []).join(", ")}</div>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
        <button type="button" class="btn btn--primary" data-add-cart="${item.id}" data-close-after="1">В заявку (купить ЗЧ)</button>
        <button type="button" class="btn btn--dark" data-install-sku="${item.sku} — ${item.name}">С установкой у нас</button>
      </div>
    `);
  }

  document.getElementById("modalCloseBtn").addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      closeCart();
    }
  });

  // Mobile Menu
  document.getElementById("mobileMenuBtn").addEventListener("click", () => {
    openModal(`
      <h3 style="margin:0 0 16px;">Навигация</h3>
      <div style="display:flex; flex-direction:column; gap:12px; font-size:1.05rem; font-weight:700;">
        <a href="#services" class="js-close-modal">Услуги и цены</a>
        <a href="#symptoms" class="js-close-modal">Диагностика по симптомам</a>
        <a href="#calculator" class="js-close-modal">Калькулятор ремонта</a>
        <a href="#catalog" class="js-close-modal">Каталог запчастей</a>
        <a href="#equipment" class="js-close-modal">Оборудование и стенд</a>
        <a href="#brands" class="js-close-modal">Ремонт по маркам</a>
        <a href="#b2b" class="js-close-modal">Для СТО и юрлиц (B2B)</a>
        <a href="#contacts" class="js-close-modal">Контакты</a>
      </div>
    `);
  });

  // Delegated click handlers
  document.addEventListener("click", (e) => {
    if (e.target.closest(".js-close-modal")) {
      closeModal();
      return;
    }

    const openBtn = e.target.closest("[data-open-modal]");
    if (openBtn) {
      const type = openBtn.dataset.openModal;
      if (type === "photo") openPhotoModal();
      else openBookingModal(openBtn.dataset.modalTitle || "Оставить заявку");
      return;
    }

    const addBtn = e.target.closest("[data-add-cart]");
    if (addBtn) {
      addToCart(addBtn.dataset.addCart);
      if (addBtn.dataset.closeAfter) closeModal();
      return;
    }

    const prodEl = e.target.closest("[data-product-id]");
    if (prodEl) {
      openProductModal(prodEl.dataset.productId);
      return;
    }

    const installBtn = e.target.closest("[data-install-sku]");
    if (installBtn) {
      openBookingModal("Установка детали с балансировкой", `Нужна установка и балансировка детали: ${installBtn.dataset.installSku}`);
      return;
    }

    const brandBtn = e.target.closest("[data-brand-name]");
    if (brandBtn) {
      const brand = brandBtn.dataset.brandName;
      openBookingModal(`Ремонт карданного вала ${brand}`, `Интересует ремонт / балансировка или запчасти на ${brand}`);
    }
  });

  // Unified Form Submit Handler (Demo / Ready for Telegram / CRM webhook)
  document.addEventListener("submit", (e) => {
    const form = e.target.closest(".js-lead-form");
    if (!form) return;
    e.preventDefault();
    const source = form.dataset.source || "Сайт";
    const data = Object.fromEntries(new FormData(form).entries());
    console.info("[LEAD SUBMITTED]", { source, ...data });

    if (source.includes("корзины")) {
      cart = [];
      saveCart();
      closeCart();
    }
    closeModal();
    form.reset();
    showToast("Заявка принята! Мастер свяжется с вами в течение 10 минут.");
  });
})();
