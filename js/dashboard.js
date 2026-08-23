/* APEX Member Dashboard */
(function () {
  "use strict";

  // Require login (path relative to dashboard/)
  if (!ApexAuth.requireAuth("../login.html")) return;

  const user = ApexAuth.getUser();
  if (!user) {
    location.href = "../login.html";
    return;
  }

  // Sidebar user
  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  setText("dashName", user.name);
  setText("dashPlan", user.plan + " plan");
  setText("dashAvatar", user.avatar || "AP");
  setText("greetName", user.name.split(" ")[0]);
  setText("memberCardName", user.name);
  setText("memberCardPlan", user.plan.toUpperCase());
  setText(
    "memberCardMeta",
    "Member since " +
      (user.memberSince || "—") +
      " · $" +
      (user.planPrice || "—") +
      "/" +
      (user.billing === "yearly" ? "mo yearly" : "mo")
  );

  const stats = user.stats || { workouts: 0, streak: 0, prs: 0, classes: 0 };
  setText("statWorkouts", stats.workouts);
  setText("statStreak", stats.streak);
  setText("statPrs", stats.prs);
  setText("statClasses", stats.classes);

  // Bookings
  const bookings = ApexAuth.getBookings();
  const list = document.getElementById("bookingList");
  if (list) {
    if (!bookings.length) {
      list.innerHTML =
        '<div class="dash-empty">No bookings yet. <a href="../index.html#schedule" style="color:var(--primary)">Browse classes →</a></div>';
    } else {
      list.innerHTML = bookings
        .slice(0, 6)
        .map(
          (b) => `
        <div class="booking-row">
          <div>
            <strong>${escapeHtml(b.name || b.className || "Session")}</strong>
            <span>${escapeHtml(b.day || "")} ${escapeHtml(b.time || "")}${b.coach ? " · " + escapeHtml(b.coach) : ""}</span>
          </div>
          <span class="badge">${escapeHtml(b.status || "confirmed")}</span>
        </div>`
        )
        .join("");
    }
  }

  // Profile form
  const form = document.getElementById("profileForm");
  if (form) {
    form.name.value = user.name || "";
    form.email.value = user.email || "";
    form.phone.value = user.phone || "";
    form.goals.value = user.goals || "";
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      ApexAuth.updateUser({
        name: form.name.value.trim(),
        phone: form.phone.value.trim(),
        goals: form.goals.value.trim(),
        avatar: form.name.value
          .trim()
          .split(/\s+/)
          .map((w) => w[0])
          .join("")
          .slice(0, 2)
          .toUpperCase(),
      });
      toast("Profile saved");
      const u = ApexAuth.getUser();
      setText("dashName", u.name);
      setText("dashAvatar", u.avatar);
      setText("greetName", u.name.split(" ")[0]);
      setText("memberCardName", u.name);
    });
  }

  // Quick book demo
  document.getElementById("quickBook")?.addEventListener("click", () => {
    ApexAuth.addBooking({
      name: "HIIT Inferno",
      day: "Tomorrow",
      time: "07:30",
      coach: "Sofia Reyes",
      type: "class",
    });
    // bump stats
    const s = ApexAuth.getUser().stats || {};
    ApexAuth.updateUser({
      stats: {
        ...s,
        classes: (s.classes || 0) + 1,
        workouts: (s.workouts || 0) + 1,
      },
    });
    toast("Booked HIIT Inferno for tomorrow 07:30");
    setTimeout(() => location.reload(), 800);
  });

  // Logout
  document.getElementById("logoutBtn")?.addEventListener("click", (e) => {
    e.preventDefault();
    ApexAuth.logout();
    location.href = "../index.html";
  });

  // Mobile sidebar
  const sidebar = document.getElementById("dashSidebar");
  document.getElementById("dashMenuBtn")?.addEventListener("click", () => {
    sidebar?.classList.toggle("open");
  });

  // Section nav
  document.querySelectorAll("[data-panel]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const id = link.dataset.panel;
      document.querySelectorAll(".dash-section").forEach((s) => (s.hidden = true));
      document.getElementById(id)?.removeAttribute("hidden");
      document.querySelectorAll(".dash-nav a").forEach((a) => a.classList.remove("active"));
      link.classList.add("active");
      sidebar?.classList.remove("open");
      const titles = {
        panelOverview: "Overview",
        panelBookings: "My bookings",
        panelProgress: "Progress",
        panelMembership: "Membership",
        panelProfile: "Profile",
      };
      setText("pageTitle", titles[id] || "Dashboard");
    });
  });

  // Animate chart bars
  requestAnimationFrame(() => {
    document.querySelectorAll(".chart-bar").forEach((bar) => {
      const h = bar.dataset.h || "40";
      bar.style.height = h + "%";
    });
  });

  function toast(msg) {
    let el = document.getElementById("toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "toast";
      el.className = "toast";
      document.body.appendChild(el);
    }
    el.hidden = false;
    el.textContent = msg;
    el.classList.add("show");
    setTimeout(() => {
      el.classList.remove("show");
    }, 2800);
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Payment receipt
  try {
    const pay = JSON.parse(localStorage.getItem("apex_last_payment") || "null");
    if (pay) {
      const el = document.getElementById("lastPayment");
      if (el) {
        el.textContent =
          "Last checkout: " +
          pay.plan +
          " · trial active · next charge $" +
          pay.nextCharge +
          "/" +
          (pay.billing === "yearly" ? "mo yearly" : "mo");
      }
    }
  } catch (_) {}
})();
