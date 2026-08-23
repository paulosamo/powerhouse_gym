/* ============================================
   APEX Fitness — Interactive Application
   ============================================ */

(function () {
  "use strict";

  // ---------- Data ----------
  const CLASS_SCHEDULE = {
    mon: [
      { time: "06:00", name: "Sunrise Strength", coach: "John  Mwangi", type: "strength", spots: Available, capacity: 20 },
      { time: "07:30", name: "HIIT Inferno", coach: "Ann Mungai", type: "Strength", spots: 3, capacity: 18 },
      { time: "12:00", name: "Lunch Flow Yoga", coach: "Aisha Okonkwo", type: "yoga", spots: 12, capacity: 25 },
      { time: "17:30", name: "Combat Lab", coach: "Sofia Reyes", type: "combat", spots: 5, capacity: 16 },
      { time: "19:00", name: "Power Endurance", coach: "Jordan Lee", type: "cardio", spots: 10, capacity: 22 },
    ],
    tue: [
      { time: "06:30", name: "Olympic Lifts", coach: "John Mwangi", type: "strength", spots: 4, capacity: 12 },
      { time: "09:00", name: "Mobility Reset", coach: "Aisha Okonkwo", type: "yoga", spots: 15, capacity: 25 },
      { time: "12:15", name: "Express HIIT", coach: "Sofia Reyes", type: "hiit", spots: 0, capacity: 18 },
      { time: "18:00", name: "Boxing Fundamentals", coach: "Sofia Reyes", type: "combat", spots: 7, capacity: 16 },
      { time: "19:30", name: "Row & Run", coach: "Jordan Lee", type: "cardio", spots: 9, capacity: 20 },
    ],
    wed: [
      { time: "06:00", name: "Hypertrophy Lab", coach: "Marcus Kane", type: "strength", spots: 6, capacity: 20 },
      { time: "08:00", name: "HIIT Inferno", coach: "Sofia Reyes", type: "hiit", spots: 2, capacity: 18 },
      { time: "12:00", name: "Breath & Flow", coach: "Aisha Okonkwo", type: "yoga", spots: 14, capacity: 25 },
      { time: "17:00", name: "Kickboxing", coach: "Sofia Reyes", type: "combat", spots: 8, capacity: 16 },
      { time: "19:00", name: "Zone 2 Engine", coach: "Jordan Lee", type: "cardio", spots: 11, capacity: 22 },
    ],
    thu: [
      { time: "06:30", name: "Strength Forge", coach: "Marcus Kane", type: "strength", spots: 5, capacity: 20 },
      { time: "10:00", name: "Restorative Yoga", coach: "Aisha Okonkwo", type: "yoga", spots: 18, capacity: 25 },
      { time: "12:15", name: "MetCon Blast", coach: "Sofia Reyes", type: "hiit", spots: 1, capacity: 18 },
      { time: "18:30", name: "Combat Lab", coach: "Sofia Reyes", type: "combat", spots: 4, capacity: 16 },
      { time: "20:00", name: "Night Rider Spin", coach: "Jordan Lee", type: "cardio", spots: 6, capacity: 24 },
    ],
    fri: [
      { time: "06:00", name: "PR Friday", coach: "Marcus Kane", type: "strength", spots: 3, capacity: 16 },
      { time: "07:30", name: "HIIT Inferno", coach: "Sofia Reyes", type: "hiit", spots: 0, capacity: 18 },
      { time: "12:00", name: "Friday Flow", coach: "Aisha Okonkwo", type: "yoga", spots: 10, capacity: 25 },
      { time: "17:30", name: "Sparring Skills", coach: "Sofia Reyes", type: "combat", spots: 6, capacity: 14 },
      { time: "19:00", name: "Endurance Party", coach: "Jordan Lee", type: "cardio", spots: 13, capacity: 22 },
    ],
    sat: [
      { time: "08:00", name: "Weekend Warrior", coach: "Marcus Kane", type: "strength", spots: 9, capacity: 24 },
      { time: "09:30", name: "HIIT Inferno", coach: "Sofia Reyes", type: "hiit", spots: 4, capacity: 20 },
      { time: "11:00", name: "Community Yoga", coach: "Aisha Okonkwo", type: "yoga", spots: 16, capacity: 30 },
      { time: "13:00", name: "Open Combat", coach: "Sofia Reyes", type: "combat", spots: 8, capacity: 16 },
    ],
    sun: [
      { time: "09:00", name: "Active Recovery", coach: "Aisha Okonkwo", type: "yoga", spots: 20, capacity: 30 },
      { time: "10:30", name: "Long Run Club", coach: "Jordan Lee", type: "cardio", spots: 12, capacity: 25 },
      { time: "16:00", name: "Open Gym Coaching", coach: "Marcus Kane", type: "strength", spots: 15, capacity: 20 },
    ],
  };

  const PROGRAM_DETAILS = {
    "Strength Forge": {
      icon: "💪",
      desc: "Build serious muscle and power with progressive overload, compound lifts, and expert form coaching.",
    },
    "HIIT Inferno": {
      icon: "⚡",
      desc: "High-intensity intervals that torch fat, boost VO2 max, and keep your heart rate in the zone.",
    },
    "Combat Lab": {
      icon: "🥊",
      desc: "Boxing and kickboxing conditioning with bag work, footwork, and optional light sparring.",
    },
    "Mobility & Flow": {
      icon: "🧘",
      desc: "Yoga, mobility, and breathwork to improve range of motion, recover faster, and reduce stress.",
    },
    "Endurance Engine": {
      icon: "🏃",
      desc: "Running, rowing, and cycling blocks designed for race prep and all-day energy.",
    },
    "Fuel Protocol": {
      icon: "🍎",
      desc: "Personalized macros, meal templates, and weekly check-ins that fit real life.",
    },
  };

  const QUIZ_RESULTS = {
    strength: {
      title: "Strength Forge",
      icon: "💪",
      desc: "You're built for progressive overload. Strength Forge will pack on muscle, raise your PRs, and sharpen your form with expert coaching.",
    },
    hiit: {
      title: "HIIT Inferno",
      icon: "⚡",
      desc: "High energy, high results. HIIT Inferno is your match — short, intense sessions that melt fat and build athletic conditioning.",
    },
    combat: {
      title: "Combat Lab",
      icon: "🥊",
      desc: "You want power with purpose. Combat Lab delivers boxing skills, killer cardio, and a confidence boost that lasts off the mat.",
    },
    yoga: {
      title: "Mobility & Flow",
      icon: "🧘",
      desc: "Recovery is your superpower. Mobility & Flow will unlock better movement, lower stress, and set a strong foundation for everything else.",
    },
    endurance: {
      title: "Endurance Engine",
      icon: "🏃",
      desc: "You're in it for the long game. Endurance Engine builds unstoppable stamina with smart zone training and race-ready programming.",
    },
  };

  // ---------- Helpers ----------
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  function toast(message) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = message;
    el.hidden = false;
    requestAnimationFrame(() => el.classList.add("show"));
    clearTimeout(toast._t);
    toast._t = setTimeout(() => {
      el.classList.remove("show");
      setTimeout(() => {
        el.hidden = true;
      }, 300);
    }, 3200);
  }

  function openModal(html) {
    const overlay = $("#modal");
    const body = $("#modalBody");
    if (!overlay || !body) return;
    body.innerHTML = html;
    overlay.hidden = false;
    document.body.style.overflow = "hidden";
    const first = body.querySelector("input, select, button:not(.modal-close)");
    if (first) setTimeout(() => first.focus(), 50);
  }

  function closeModal() {
    const overlay = $("#modal");
    if (!overlay) return;
    overlay.hidden = true;
    document.body.style.overflow = "";
  }

  // ---------- Preloader ----------
  function initPreloader() {
    const preloader = $("#preloader");
    if (!preloader) return;
    window.addEventListener("load", () => {
      setTimeout(() => preloader.classList.add("done"), 900);
    });
    // Fallback if already loaded
    if (document.readyState === "complete") {
      setTimeout(() => preloader.classList.add("done"), 900);
    }
  }

  // ---------- Cursor glow ----------
  function initCursorGlow() {
    const glow = $("#cursorGlow");
    if (!glow || window.matchMedia("(pointer: coarse)").matches) return;
    let x = 0,
      y = 0,
      tx = 0,
      ty = 0;
    document.addEventListener("mousemove", (e) => {
      tx = e.clientX;
      ty = e.clientY;
    });
    function loop() {
      x += (tx - x) * 0.12;
      y += (ty - y) * 0.12;
      glow.style.left = x + "px";
      glow.style.top = y + "px";
      requestAnimationFrame(loop);
    }
    loop();
  }

  // ---------- Header / Nav ----------
  function initNav() {
    const header = $("#header");
    const hamburger = $("#hamburger");
    const navLinks = $("#navLinks");
    const links = $$(".nav-link");

    window.addEventListener(
      "scroll",
      () => {
        header?.classList.toggle("scrolled", window.scrollY > 40);
      },
      { passive: true }
    );

    hamburger?.addEventListener("click", () => {
      hamburger.classList.toggle("active");
      navLinks?.classList.toggle("open");
      document.body.classList.toggle("menu-open");
    });

    links.forEach((link) => {
      link.addEventListener("click", () => {
        hamburger?.classList.remove("active");
        navLinks?.classList.remove("open");
        document.body.classList.remove("menu-open");
      });
    });

    // Active section highlight
    const sections = $$("section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          links.forEach((l) => {
            l.classList.toggle("active", l.dataset.section === id);
          });
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
  }

  // ---------- Scroll reveal ----------
  function initReveal() {
    const els = $$(".reveal");
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const delay = el.dataset.delay || (els.indexOf(el) % 4) * 80;
          setTimeout(() => el.classList.add("visible"), delay);
          io.unobserve(el);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => io.observe(el));
  }

  // ---------- Stat counters ----------
  function initCounters() {
    const nums = $$(".stat-num[data-count]");
    if (!nums.length) return;
    let done = false;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting) || done) return;
        done = true;
        nums.forEach((el) => animateCount(el));
        io.disconnect();
      },
      { threshold: 0.4 }
    );
    const stats = $(".hero-stats");
    if (stats) io.observe(stats);

    function animateCount(el) {
      const target = parseInt(el.dataset.count, 10);
      const duration = 1800;
      const start = performance.now();
      function tick(now) {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = Math.round(target * eased).toLocaleString();
        if (t < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }
  }

  // ---------- 3D tilt ----------
  function initTilt() {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    $$("[data-tilt]").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  // ---------- Class schedule ----------
  function initSchedule() {
    const list = $("#classList");
    const tabs = $$(".day-tab");
    const filter = $("#classFilter");
    if (!list) return;

    let day = "mon";
    // Prefer today's day if weekday map matches
    const dayMap = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
    const today = dayMap[new Date().getDay()];
    if (CLASS_SCHEDULE[today]) {
      day = today;
      tabs.forEach((t) => t.classList.toggle("active", t.dataset.day === day));
    }

    function render() {
      const type = filter?.value || "all";
      let classes = CLASS_SCHEDULE[day] || [];
      if (type !== "all") classes = classes.filter((c) => c.type === type);

      if (!classes.length) {
        list.innerHTML = `<div class="class-empty">No classes match this filter. Try another day or type.</div>`;
        return;
      }

      list.innerHTML = classes
        .map((c) => {
          let spotsClass = "";
          let spotsText = `${c.spots} spots left`;
          if (c.spots === 0) {
            spotsClass = "full";
            spotsText = "Full";
          } else if (c.spots <= 3) {
            spotsClass = "low";
            spotsText = `Only ${c.spots} left`;
          }
          const disabled = c.spots === 0 ? "disabled" : "";
          const btnLabel = c.spots === 0 ? "Join waitlist" : "Book spot";
          return `
          <article class="class-item" data-type="${c.type}">
            <div class="class-time">${c.time}</div>
            <div class="class-info">
              <h4>${c.name}</h4>
              <p>${c.coach} · ${c.type.charAt(0).toUpperCase() + c.type.slice(1)}</p>
            </div>
            <span class="class-spots ${spotsClass}">${spotsText}</span>
            <button class="btn btn-primary btn-sm book-class" data-class="${c.name}" data-time="${c.time}" data-day="${day}" ${disabled}>${btnLabel}</button>
          </article>`;
        })
        .join("");

      list.querySelectorAll(".book-class").forEach((btn) => {
        btn.addEventListener("click", () => {
          const name = btn.dataset.class;
          const time = btn.dataset.time;
          const d = btn.dataset.day;
          if (btn.disabled) {
            openBookingModal(name, time, d, true);
          } else {
            openBookingModal(name, time, d, false);
          }
        });
      });
    }

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        day = tab.dataset.day;
        render();
      });
    });

    filter?.addEventListener("change", render);
    render();
  }

  function openBookingModal(className, time, day, waitlist) {
    const dayLabel = day.charAt(0).toUpperCase() + day.slice(1);
    openModal(`
      <h3 id="modalTitle">${waitlist ? "Join Waitlist" : "Book Class"}</h3>
      <p><strong>${className}</strong> · ${dayLabel} at ${time}</p>
      <form class="modal-form" id="bookingForm">
        <label>Full name
          <input type="text" name="name" required placeholder="Your name" autocomplete="name" />
        </label>
        <label>Email
          <input type="email" name="email" required placeholder="you@email.com" autocomplete="email" />
        </label>
        <label>Phone
          <input type="tel" name="phone" placeholder="+1 555 000 0000" autocomplete="tel" />
        </label>
        <button type="submit" class="btn btn-primary">${waitlist ? "Join waitlist" : "Confirm booking"}</button>
      </form>
    `);

    $("#bookingForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      if (window.ApexAuth?.isLoggedIn()) {
        ApexAuth.addBooking({
          name: className,
          className,
          time,
          day,
          type: waitlist ? "waitlist" : "class",
          status: waitlist ? "waitlist" : "confirmed",
        });
      }
      closeModal();
      toast(
        waitlist
          ? `✓ You're on the waitlist for ${className}`
          : window.ApexAuth?.isLoggedIn()
            ? `✓ Booked! Saved to your dashboard · ${time} ${className}`
            : `✓ Booked! See you at ${time} for ${className}`
      );
    });
  }

  // ---------- Trainers ----------
  function initTrainers() {
    $$(".book-trainer").forEach((btn) => {
      btn.addEventListener("click", () => {
        const trainer = btn.dataset.trainer;
        openModal(`
          <h3 id="modalTitle">Book with ${trainer}</h3>
          <p>Pick a time for your 1:1 session. We'll confirm by email within 2 hours.</p>
          <form class="modal-form" id="trainerForm">
            <label>Full name
              <input type="text" name="name" required placeholder="Your name" />
            </label>
            <label>Email
              <input type="email" name="email" required placeholder="you@email.com" />
            </label>
            <label>Preferred day
              <select name="day">
                <option>Monday</option><option>Tuesday</option><option>Wednesday</option>
                <option>Thursday</option><option>Friday</option><option>Saturday</option>
              </select>
            </label>
            <label>Preferred time
              <select name="time">
                <option>Morning (6–10am)</option>
                <option>Midday (10am–2pm)</option>
                <option>Afternoon (2–6pm)</option>
                <option>Evening (6–9pm)</option>
              </select>
            </label>
            <button type="submit" class="btn btn-primary">Request session</button>
          </form>
        `);
        $("#trainerForm")?.addEventListener("submit", (e) => {
          e.preventDefault();
          closeModal();
          toast(`✓ Session request sent to ${trainer}`);
        });
      });
    });
  }

  // ---------- Programs ----------
  function initPrograms() {
    $$(".program-cta").forEach((btn) => {
      btn.addEventListener("click", () => {
        const name = btn.dataset.program;
        const info = PROGRAM_DETAILS[name] || { icon: "⚡", desc: "Premium APEX program." };
        openModal(`
          <h3 id="modalTitle">${info.icon} ${name}</h3>
          <p>${info.desc}</p>
          <form class="modal-form" id="programForm">
            <label>Name
              <input type="text" name="name" required placeholder="Your name" />
            </label>
            <label>Email
              <input type="email" name="email" required placeholder="you@email.com" />
            </label>
            <button type="submit" class="btn btn-primary">Get program details</button>
          </form>
        `);
        $("#programForm")?.addEventListener("submit", (e) => {
          e.preventDefault();
          closeModal();
          toast(`✓ We'll send ${name} details to your inbox`);
        });
      });
    });
  }

  // ---------- Pricing toggle ----------
  function initPricing() {
    const toggle = $("#billingToggle");
    const labelM = $("#labelMonthly");
    const labelY = $("#labelYearly");
    const amounts = $$(".price .amount");
    if (!toggle) return;

    let yearly = false;
    labelM?.classList.add("active");

    function syncCheckoutLinks() {
      $$(".join-plan").forEach((link) => {
        const plan = link.dataset.plan || "Athlete";
        const monthly = link.dataset.price || "79";
        const yearlyPrice =
          plan === "Starter" ? "31" : plan === "Elite" ? "119" : "63";
        const price = yearly ? yearlyPrice : monthly;
        const billing = yearly ? "yearly" : "monthly";
        if (link.tagName === "A") {
          link.href = `checkout.html?plan=${encodeURIComponent(plan)}&price=${price}&billing=${billing}`;
        }
      });
    }

    toggle.addEventListener("click", () => {
      yearly = !yearly;
      toggle.setAttribute("aria-pressed", String(yearly));
      labelM?.classList.toggle("active", !yearly);
      labelY?.classList.toggle("active", yearly);
      amounts.forEach((el) => {
        const val = yearly ? el.dataset.yearly : el.dataset.monthly;
        el.style.transform = "scale(0.9)";
        el.style.opacity = "0.5";
        setTimeout(() => {
          el.textContent = val;
          el.style.transform = "";
          el.style.opacity = "";
        }, 150);
      });
      syncCheckoutLinks();
    });

    syncCheckoutLinks();
  }

  function initAuthNav() {
    const link = $("#navAuthLink");
    if (!link || !window.ApexAuth) return;
    if (ApexAuth.isLoggedIn()) {
      const user = ApexAuth.getUser();
      link.textContent = user?.name?.split(" ")[0] || "Dashboard";
      link.href = "dashboard/";
      link.classList.add("logged-in");
      link.title = "Open member dashboard";
    } else {
      link.textContent = "Login";
      link.href = "login.html";
    }
  }

  // ---------- Before/After slider ----------
  function initBASlider() {
    const slider = $("#baSlider");
    const after = $("#baAfter");
    const handle = $("#baHandle");
    if (!slider || !after || !handle) return;

    let dragging = false;

    function setPos(clientX) {
      const rect = slider.getBoundingClientRect();
      let pct = ((clientX - rect.left) / rect.width) * 100;
      pct = Math.max(5, Math.min(95, pct));
      after.style.width = pct + "%";
      handle.style.left = pct + "%";
      // Keep after image full-slider width so crop looks correct
      const afterPh = after.querySelector(".after-ph");
      if (afterPh) {
        afterPh.style.width = rect.width + "px";
        const img = afterPh.querySelector("img");
        if (img) img.style.width = rect.width + "px";
      }
    }
    // Initial size
    setPos(slider.getBoundingClientRect().left + slider.getBoundingClientRect().width * 0.5);

    handle.addEventListener("mousedown", (e) => {
      dragging = true;
      e.preventDefault();
    });
    slider.addEventListener("mousedown", (e) => {
      dragging = true;
      setPos(e.clientX);
    });
    window.addEventListener("mouseup", () => {
      dragging = false;
    });
    window.addEventListener("mousemove", (e) => {
      if (dragging) setPos(e.clientX);
    });

    slider.addEventListener(
      "touchstart",
      (e) => {
        dragging = true;
        setPos(e.touches[0].clientX);
      },
      { passive: true }
    );
    window.addEventListener(
      "touchmove",
      (e) => {
        if (dragging) setPos(e.touches[0].clientX);
      },
      { passive: true }
    );
    window.addEventListener("touchend", () => {
      dragging = false;
    });
  }

  // ---------- BMI Calculator ----------
  function initBMI() {
    const form = $("#bmiForm");
    const unitBtns = $$(".unit-btn");
    let unit = "metric";

    unitBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        unit = btn.dataset.unit;
        unitBtns.forEach((b) => b.classList.toggle("active", b === btn));
        const metric = $$(".metric-fields");
        const imperial = $$(".imperial-fields");
        metric.forEach((el) => (el.hidden = unit !== "metric"));
        imperial.forEach((el) => (el.hidden = unit !== "imperial"));
      });
    });

    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      let bmi;
      if (unit === "metric") {
        const h = parseFloat($("#bmiHeight").value) / 100;
        const w = parseFloat($("#bmiWeight").value);
        bmi = w / (h * h);
      } else {
        const ft = parseFloat($("#bmiFt").value) || 0;
        const inch = parseFloat($("#bmiIn").value) || 0;
        const lbs = parseFloat($("#bmiLbs").value);
        const totalIn = ft * 12 + inch;
        bmi = (lbs / (totalIn * totalIn)) * 703;
      }

      let category, color;
      if (bmi < 18.5) {
        category = "Underweight";
        color = "#38bdf8";
      } else if (bmi < 25) {
        category = "Normal";
        color = "#22c55e";
      } else if (bmi < 30) {
        category = "Overweight";
        color = "#ffb800";
      } else {
        category = "Obese";
        color = "#ff3d00";
      }

      const result = $("#bmiResult");
      const valueEl = $("#bmiValue");
      const catEl = $("#bmiCategory");
      const marker = $("#bmiMarker");
      if (!result) return;
      result.hidden = false;
      valueEl.textContent = bmi.toFixed(1);
      catEl.textContent = category;
      catEl.style.color = color;

      // Map BMI ~12–40 to 0–100%
      const pct = Math.max(0, Math.min(100, ((bmi - 12) / 28) * 100));
      marker.style.left = pct + "%";
    });
  }

  // ---------- Calorie calculator ----------
  function initCalories() {
    const form = $("#calorieForm");
    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const age = parseFloat($("#calAge").value);
      const gender = $("#calGender").value;
      const weight = parseFloat($("#calWeight").value);
      const height = parseFloat($("#calHeight").value);
      const activity = parseFloat($("#calActivity").value);
      const goal = $("#calGoal").value;

      // Mifflin-St Jeor
      let bmr =
        gender === "male"
          ? 10 * weight + 6.25 * height - 5 * age + 5
          : 10 * weight + 6.25 * height - 5 * age - 161;
      let tdee = bmr * activity;
      if (goal === "lose") tdee *= 0.8;
      if (goal === "gain") tdee *= 1.15;
      tdee = Math.round(tdee);

      // Macros rough split
      let pPct = 0.3,
        cPct = 0.4,
        fPct = 0.3;
      if (goal === "lose") {
        pPct = 0.35;
        cPct = 0.35;
        fPct = 0.3;
      }
      if (goal === "gain") {
        pPct = 0.28;
        cPct = 0.47;
        fPct = 0.25;
      }
      const protein = Math.round((tdee * pPct) / 4);
      const carbs = Math.round((tdee * cPct) / 4);
      const fat = Math.round((tdee * fPct) / 9);

      const result = $("#calorieResult");
      const num = $("#calNum");
      const macros = $("#calMacros");
      result.hidden = false;
      num.textContent = tdee.toLocaleString();
      macros.innerHTML = `
        <div class="macro-chip"><strong>${protein}g</strong><span>Protein</span></div>
        <div class="macro-chip"><strong>${carbs}g</strong><span>Carbs</span></div>
        <div class="macro-chip"><strong>${fat}g</strong><span>Fat</span></div>
      `;
    });
  }

  // ---------- Quiz ----------
  function initQuiz() {
    const quiz = $("#quiz");
    if (!quiz) return;
    const steps = $$(".quiz-step", quiz);
    const progress = $("#quizProgress");
    const result = $("#quizResult");
    const scores = {};
    let step = 0;

    function showStep(n) {
      steps.forEach((s, i) => {
        s.hidden = i !== n;
      });
      if (progress) progress.style.width = ((n + 1) / steps.length) * 100 + "%";
    }

    steps.forEach((s) => {
      s.querySelectorAll(".quiz-options button").forEach((btn) => {
        btn.addEventListener("click", () => {
          const score = btn.dataset.score;
          scores[score] = (scores[score] || 0) + 1;
          step++;
          if (step < steps.length) {
            showStep(step);
          } else {
            finish();
          }
        });
      });
    });

    function finish() {
      steps.forEach((s) => (s.hidden = true));
      let best = "hiit";
      let max = 0;
      Object.entries(scores).forEach(([k, v]) => {
        if (v > max) {
          max = v;
          best = k;
        }
      });
      const r = QUIZ_RESULTS[best] || QUIZ_RESULTS.hiit;
      $("#quizIcon").textContent = r.icon;
      $("#quizTitle").textContent = r.title;
      $("#quizDesc").textContent = r.desc;
      result.hidden = false;
      if (progress) progress.style.width = "100%";
      $("#quizIntro").hidden = true;
    }

    $("#quizRestart")?.addEventListener("click", () => {
      Object.keys(scores).forEach((k) => delete scores[k]);
      step = 0;
      result.hidden = true;
      $("#quizIntro").hidden = false;
      showStep(0);
    });

    showStep(0);
  }

  // ---------- Testimonials carousel ----------
  function initCarousel() {
    const track = $("#testiTrack");
    const prev = $("#testiPrev");
    const next = $("#testiNext");
    const dotsWrap = $("#testiDots");
    if (!track) return;

    const cards = $$(".testimonial-card", track);
    let index = 0;
    let auto;

    cards.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.setAttribute("aria-label", `Go to slide ${i + 1}`);
      if (i === 0) dot.classList.add("active");
      dot.addEventListener("click", () => go(i));
      dotsWrap?.appendChild(dot);
    });

    function go(i) {
      index = (i + cards.length) % cards.length;
      track.style.transform = `translateX(-${index * 100}%)`;
      $$("button", dotsWrap).forEach((d, di) => d.classList.toggle("active", di === index));
      resetAuto();
    }

    prev?.addEventListener("click", () => go(index - 1));
    next?.addEventListener("click", () => go(index + 1));

    function resetAuto() {
      clearInterval(auto);
      auto = setInterval(() => go(index + 1), 5500);
    }
    resetAuto();

    track.closest(".testimonial-carousel")?.addEventListener("mouseenter", () => clearInterval(auto));
    track.closest(".testimonial-carousel")?.addEventListener("mouseleave", resetAuto);
  }

  // ---------- Forms ----------
  function initForms() {
    $("#contactForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      e.target.reset();
      toast("✓ Message sent! We'll get back to you soon.");
    });

    $("#newsletterForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      e.target.reset();
      toast("✓ You're on the list. Stay sharp!");
    });

    $("#playTour")?.addEventListener("click", () => {
      openModal(`
        <h3 id="modalTitle">Virtual Tour</h3>
        <p>Walk through our 25,000 sq ft training floor, recovery suite, and combat lab — from your couch.</p>
        <div style="aspect-ratio:16/10;background:linear-gradient(145deg,#1a1020,#0a0a12);border-radius:12px;display:grid;place-items:center;margin-bottom:1.25rem;border:1px solid rgba(255,255,255,0.08)">
          <div style="text-align:center">
            <div style="font-size:3rem;margin-bottom:0.5rem">🎬</div>
            <div style="font-family:var(--display);font-size:1.5rem;letter-spacing:0.08em">APEX FACILITY TOUR</div>
            <div style="color:var(--text-dim);font-size:0.9rem;margin-top:0.35rem">2:40 · 4K walkthrough</div>
          </div>
        </div>
        <a href="#contact" class="btn btn-primary" style="width:100%" onclick="document.getElementById('modal').hidden=true;document.body.style.overflow=''">Book an in-person tour</a>
      `);
    });
  }

  // ---------- Modal controls ----------
  function initModal() {
    $("#modalClose")?.addEventListener("click", closeModal);
    $("#modal")?.addEventListener("click", (e) => {
      if (e.target.id === "modal") closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
  }

  // ---------- Float CTA ----------
  function initFloatCta() {
    const cta = $("#floatCta");
    if (!cta) return;
    window.addEventListener(
      "scroll",
      () => {
        const show = window.scrollY > 600;
        cta.classList.toggle("visible", show);
      },
      { passive: true }
    );
  }

  // ---------- Init ----------
  function init() {
    initPreloader();
    initCursorGlow();
    initNav();
    initReveal();
    initCounters();
    initTilt();
    initSchedule();
    initTrainers();
    initPrograms();
    initPricing();
    initAuthNav();
    initBASlider();
    initBMI();
    initCalories();
    initQuiz();
    initCarousel();
    initForms();
    initModal();
    initFloatCta();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
