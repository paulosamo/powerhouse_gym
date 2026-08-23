/* APEX Fitness — Auth & session (localStorage demo) */
(function (global) {
  "use strict";

  const STORAGE_KEY = "apex_session";
  const USERS_KEY = "apex_users";
  const BOOKINGS_KEY = "apex_bookings";
  const DEMO_EMAIL = "demo@apexfitness.com";
  const DEMO_PASS = "apex123";

  function getUsers() {
    try {
      return JSON.parse(localStorage.getItem(USERS_KEY) || "{}");
    } catch {
      return {};
    }
  }

  function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  function ensureDemoUser() {
    const users = getUsers();
    if (!users[DEMO_EMAIL]) {
      users[DEMO_EMAIL] = {
        email: DEMO_EMAIL,
        password: DEMO_PASS,
        name: "Alex Rivera",
        plan: "Athlete",
        planPrice: 79,
        billing: "monthly",
        memberSince: "2025-11-12",
        avatar: "AR",
        phone: "+1 (555) 014-8821",
        goals: "Build strength · Cut 5kg",
        stats: {
          workouts: 48,
          streak: 12,
          prs: 6,
          classes: 31,
        },
      };
      saveUsers(users);
    }
  }

  ensureDemoUser();

  const ApexAuth = {
    DEMO_EMAIL,
    DEMO_PASS,

    getSession() {
      try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      } catch {
        return null;
      }
    },

    isLoggedIn() {
      return !!this.getSession();
    },

    getUser() {
      const session = this.getSession();
      if (!session) return null;
      const users = getUsers();
      return users[session.email] || session;
    },

    register({ name, email, password, plan, planPrice, billing }) {
      const users = getUsers();
      const key = email.toLowerCase().trim();
      if (users[key]) {
        return { ok: false, error: "An account with this email already exists." };
      }
      users[key] = {
        email: key,
        password,
        name: name.trim(),
        plan: plan || "Starter",
        planPrice: planPrice || 39,
        billing: billing || "monthly",
        memberSince: new Date().toISOString().slice(0, 10),
        avatar: name
          .trim()
          .split(/\s+/)
          .map((w) => w[0])
          .join("")
          .slice(0, 2)
          .toUpperCase(),
        phone: "",
        goals: "",
        stats: { workouts: 0, streak: 1, prs: 0, classes: 0 },
      };
      saveUsers(users);
      return this.login(key, password);
    },

    login(email, password) {
      const users = getUsers();
      const key = email.toLowerCase().trim();
      const user = users[key];
      if (!user || user.password !== password) {
        return { ok: false, error: "Invalid email or password." };
      }
      const session = {
        email: user.email,
        name: user.name,
        plan: user.plan,
        avatar: user.avatar,
        loggedInAt: Date.now(),
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
      return { ok: true, user };
    },

    logout() {
      localStorage.removeItem(STORAGE_KEY);
    },

    updateUser(partial) {
      const session = this.getSession();
      if (!session) return null;
      const users = getUsers();
      const user = { ...users[session.email], ...partial };
      users[session.email] = user;
      saveUsers(users);
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          email: user.email,
          name: user.name,
          plan: user.plan,
          avatar: user.avatar,
          loggedInAt: session.loggedInAt,
        })
      );
      return user;
    },

    upgradePlan(plan, planPrice, billing) {
      return this.updateUser({ plan, planPrice, billing });
    },

    getBookings() {
      const session = this.getSession();
      if (!session) return [];
      try {
        const all = JSON.parse(localStorage.getItem(BOOKINGS_KEY) || "{}");
        return all[session.email] || [];
      } catch {
        return [];
      }
    },

    addBooking(booking) {
      const session = this.getSession();
      if (!session) return;
      const all = JSON.parse(localStorage.getItem(BOOKINGS_KEY) || "{}");
      const list = all[session.email] || [];
      list.unshift({
        id: "bk_" + Date.now(),
        createdAt: new Date().toISOString(),
        status: "confirmed",
        ...booking,
      });
      all[session.email] = list.slice(0, 50);
      localStorage.setItem(BOOKINGS_KEY, JSON.stringify(all));
    },

    requireAuth(loginPath) {
      if (!this.isLoggedIn()) {
        const next = encodeURIComponent(location.pathname + location.search);
        location.href = (loginPath || "/login.html") + "?next=" + next;
        return false;
      }
      return true;
    },

    /** Resolve path prefix depending on current depth */
    basePath() {
      const path = location.pathname.replace(/\\/g, "/");
      if (path.includes("/blog/") || path.includes("/dashboard/")) return "../";
      return "";
    },
  };

  global.ApexAuth = ApexAuth;
})(window);
