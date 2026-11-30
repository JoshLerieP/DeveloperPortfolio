document.addEventListener("DOMContentLoaded", () => {
  // 1. Initialize Icons & Year
  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }
  document.getElementById("year").textContent = new Date().getFullYear();

  // 2. Subtle Scroll Reveal Observer
  const revealItems = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  revealItems.forEach((el) => observer.observe(el));

  // 3. Dark / Light Theme Toggle
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");

  const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
  applyTheme(savedTheme);

  themeToggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem("portfolio-theme", next);
  });

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
  }

  // 4. Multi-Category Project Filtering
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;
      projectCards.forEach((card) => {
        const categories = (card.dataset.categories || "").split(" ");
        const match = filter === "all" || categories.includes(filter);
        card.classList.toggle("hidden", !match);
      });
    });
  });

  // 5. Artifact Tab Switchers (CRM Gallery & AI Pipeline Tabs)
  document.querySelectorAll(".project-artifact").forEach((artifact) => {
    const tabs = artifact.querySelectorAll(".artifact-tab");
    const panels = artifact.querySelectorAll(".artifact-panel");

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => t.classList.remove("active"));
        panels.forEach((p) => p.classList.remove("active"));

        tab.classList.add("active");
        const target = artifact.querySelector(`#${tab.dataset.target}`);
        if (target) target.classList.add("active");
      });
    });
  });

  // 6. Interactive AI Structured JSON Demo (Project 3)
  const runDemoBtn = document.getElementById("runDemoBtn");
  const jsonOutput = document.getElementById("jsonOutput");

  const samplePayload = {
    project_name: "Oakridge Commercial Retrofit",
    client_name: "Apex Builders LLC",
    documents_queued: 5,
    recipient: {
      name: "Sarah Jenkins",
      email: "s.jenkins@apex.example"
    },
    target_close_date: "2026-12-10",
    downstream_actions: {
      encodian_pdf_populated: true,
      adobe_sign_envelope_sent: true,
      monday_task_created: "ITEM-48291"
    }
  };

  runDemoBtn.addEventListener("click", () => {
    runDemoBtn.disabled = true;
    runDemoBtn.textContent = "Parsing...";
    jsonOutput.textContent = "Validating fields against JSON schema...";

    setTimeout(() => {
      jsonOutput.textContent = JSON.stringify(samplePayload, null, 2);
      runDemoBtn.disabled = false;
      runDemoBtn.textContent = "↻ Run Again";
    }, 450);
  });

  // 7. Interactive Copilot Studio Knowledge Bot Demo (Project 6)
  const botMessages = document.getElementById("botMessages");
  const botResponses = {
    sop: {
      user: "Generate Client Onboarding SOP",
      reply:
        "SOP: New Client Onboarding\n1. Verify client intake record in Power Apps CRM.\n2. Trigger Power Automate onboarding flow (creates SharePoint folder & portal invite).\n3. Confirm client login and document upload in Power Pages.\n4. Log kick-off task and owner assignment.\n\nSource: SharePoint / Operations-Manual-2026.pdf"
    },
    esign: {
      user: "How do we send a PDF for signature?",
      reply:
        "Copy the raw project details from the source website into the intake form. The AI parser validates the JSON payload, Encodian fills the PDF fields, Adobe Sign emails the client, and Monday.com creates the tracking item automatically (~5 mins/doc).\n\nSource: SharePoint / Document-Automation-Guide.docx"
    },
    access: {
      user: "How to request Power Apps access?",
      reply:
        "Submit an access ticket with your role (Office Staff, Manager, or Admin). Provisioning and Dataverse security roles are assigned through Microsoft Entra ID security groups.\n\nSource: SharePoint / IT-Governance-Policy.pdf"
    }
  };

  document.querySelectorAll(".bot-prompt-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.prompt;
      const item = botResponses[key];
      if (!item) return;

      appendBotMessage("user", item.user);

      setTimeout(() => {
        appendBotMessage("assistant", item.reply);
      }, 300);
    });
  });

  function appendBotMessage(role, text) {
    const div = document.createElement("div");
    div.className = `bot-msg ${role}`;
    div.textContent = text;
    botMessages.appendChild(div);
    botMessages.scrollTop = botMessages.scrollHeight;
  }

  // 8. Full-Screen Lightbox Modal (Screenshots & Architecture Diagrams)
  const modal = document.getElementById("lightboxModal");
  const modalBody = document.getElementById("modalBody");
  const modalCaption = document.getElementById("modalCaption");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const modalBackdrop = document.getElementById("modalBackdrop");

  document.querySelectorAll('[data-lightbox="true"]').forEach((el) => {
    el.addEventListener("click", () => {
      modalCaption.textContent = el.dataset.caption || "Preview";
      modalBody.innerHTML = "";

      if (el.classList.contains("arch-canvas")) {
        const clone = el.cloneNode(true);
        clone.removeAttribute("data-lightbox");
        modalBody.appendChild(clone);
      } else {
        const img = el.querySelector(".media-img");
        const placeholder = el.querySelector(".placeholder-box");

        if (img && img.style.display !== "none" && img.complete && img.naturalWidth > 0) {
          const cloneImg = document.createElement("img");
          cloneImg.src = img.src;
          cloneImg.alt = img.alt;
          modalBody.appendChild(cloneImg);
        } else if (placeholder) {
          const cloneBox = placeholder.cloneNode(true);
          cloneBox.style.display = "flex";
          modalBody.appendChild(cloneBox);
        }
      }

      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    });
  });

  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  closeModalBtn.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
  });

  // 9. Copy Email Toast
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const emailText = document.getElementById("emailText");
  const toast = document.getElementById("toast");

  copyEmailBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(emailText.textContent.trim());
      showToast("Email copied to clipboard.");
    } catch {
      showToast(emailText.textContent.trim());
    }
  });

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2200);
  }
});
