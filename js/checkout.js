/* APEX Checkout — demo payment flow */
(function () {
  "use strict";

  const PLANS = {
    Starter: { monthly: 39, yearly: 31, img: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=200&q=80" },
    Athlete: { monthly: 79, yearly: 63, img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=200&q=80" },
    Elite: { monthly: 149, yearly: 119, img: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=200&q=80" },
  };

  const params = new URLSearchParams(location.search);
  let plan = params.get("plan") || "Athlete";
  if (!PLANS[plan]) plan = "Athlete";
  let billing = params.get("billing") === "yearly" ? "yearly" : "monthly";

  const planName = document.getElementById("planName");
  const planBilling = document.getElementById("planBilling");
  const linePrice = document.getElementById("linePrice");
  const afterTrial = document.getElementById("afterTrial");
  const planImg = document.getElementById("planImg");
  const billingSelect = document.getElementById("billingSelect");
  const payBtn = document.getElementById("payBtn");

  function price() {
    return PLANS[plan][billing];
  }

  function renderSummary() {
    planName.textContent = plan;
    planImg.src = PLANS[plan].img;
    const p = price();
    linePrice.textContent = "$" + p.toFixed(2);
    const trialOff = document.querySelector(".summary-lines .summary-line:nth-child(2) span:last-child");
    if (trialOff) trialOff.textContent = "−$" + p.toFixed(2);
    afterTrial.textContent = billing === "yearly" ? "$" + p + "/mo (billed yearly)" : "$" + p + "/mo";
    planBilling.textContent =
      (billing === "yearly" ? "Billed yearly · Save 20%" : "Billed monthly") + " · Cancel anytime";
    billingSelect.value = billing;
  }

  billingSelect?.addEventListener("change", () => {
    billing = billingSelect.value;
    renderSummary();
  });

  // Pre-fill if logged in
  const user = window.ApexAuth?.getUser();
  if (user) {
    const name = document.getElementById("payName");
    const email = document.getElementById("payEmail");
    if (name && !name.value) name.value = user.name || "";
    if (email && !email.value) email.value = user.email || "";
  }

  // Nav auth link
  const navAuth = document.getElementById("navAuthLink");
  if (navAuth && ApexAuth.isLoggedIn()) {
    navAuth.textContent = "Dashboard";
    navAuth.href = "dashboard/";
    navAuth.classList.add("logged-in");
  }

  // Payment method tabs
  document.querySelectorAll(".pay-method").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".pay-method").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const method = btn.dataset.method;
      const cardFields = document.getElementById("cardFields");
      if (method === "card") {
        cardFields.style.display = "";
        payBtn.textContent = "Start free trial — $0 today";
      } else {
        cardFields.style.display = "none";
        payBtn.textContent =
          method === "paypal" ? "Continue with PayPal" : "Continue with Apple Pay";
      }
    });
  });

  // Card formatting
  const cardInput = document.getElementById("payCard");
  cardInput?.addEventListener("input", (e) => {
    let v = e.target.value.replace(/\D/g, "").slice(0, 16);
    e.target.value = v.replace(/(\d{4})(?=\d)/g, "$1 ").trim();
  });

  const expInput = document.getElementById("payExp");
  expInput?.addEventListener("input", (e) => {
    let v = e.target.value.replace(/\D/g, "").slice(0, 4);
    if (v.length >= 3) v = v.slice(0, 2) + "/" + v.slice(2);
    e.target.value = v;
  });

  document.getElementById("checkoutForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("payName").value.trim();
    const email = document.getElementById("payEmail").value.trim();
    const method = document.querySelector(".pay-method.active")?.dataset.method || "card";

    if (method === "card") {
      const digits = (cardInput?.value || "").replace(/\D/g, "");
      if (digits.length < 15) {
        alert("Enter a valid card number (try 4242 4242 4242 4242 for demo).");
        return;
      }
    }

    const form = document.getElementById("checkoutForm");
    const processing = document.getElementById("payProcessing");
    form.style.display = "none";
    processing.classList.add("show");

    setTimeout(() => {
      const p = price();
      // Create or update account
      if (ApexAuth.isLoggedIn()) {
        ApexAuth.upgradePlan(plan, p, billing);
        ApexAuth.updateUser({ name });
      } else {
        const existing = JSON.parse(localStorage.getItem("apex_users") || "{}");
        if (existing[email.toLowerCase()]) {
          ApexAuth.login(email, existing[email.toLowerCase()].password);
          ApexAuth.upgradePlan(plan, p, billing);
          ApexAuth.updateUser({ name });
        } else {
          const tempPass = "apex" + Math.random().toString(36).slice(2, 8);
          const res = ApexAuth.register({
            name,
            email,
            password: tempPass,
            plan,
            planPrice: p,
            billing,
          });
          if (!res.ok) {
            // fallback login path
            ApexAuth.register({
              name,
              email: email.replace("@", "+new@"),
              password: tempPass,
              plan,
              planPrice: p,
              billing,
            });
          }
          sessionStorage.setItem("apex_temp_pass", tempPass);
        }
      }

      // Save last payment receipt
      localStorage.setItem(
        "apex_last_payment",
        JSON.stringify({
          plan,
          amount: 0,
          nextCharge: p,
          billing,
          method,
          at: new Date().toISOString(),
          trialDays: 7,
        })
      );

      document.getElementById("checkoutLayout").hidden = true;
      document.getElementById("successBox").hidden = false;
      document.getElementById("successPlan").textContent = plan;
      processing.classList.remove("show");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 1800);
  });

  renderSummary();
})();
