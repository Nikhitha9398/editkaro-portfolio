document.addEventListener("DOMContentLoaded", () => {
  // Select DOM Elements
  const searchInput = document.getElementById("search-input");
  const filterPills = document.getElementById("filter-pills");
  const projectsGrid = document.getElementById("projects-grid");
  const emptyState = document.getElementById("empty-state");
  const projectCards = document.querySelectorAll(".project-card");

  const lightbox = document.getElementById("lightbox");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxVideo = document.getElementById("lightbox-video");
  const lightboxCategory = document.getElementById("lightbox-category");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxClient = document.getElementById("lightbox-client");

  let activeCategory = "All";
  let searchQuery = "";

  // Update active pill visual state
  const updatePills = (category) => {
    const buttons = filterPills.querySelectorAll("button");
    buttons.forEach((btn) => {
      if (btn.getAttribute("data-category") === category) {
        btn.className =
          "rounded-full border px-4 py-1.5 text-sm transition border-transparent bg-gradient-to-r from-fuchsia-500 to-cyan-400 font-bold text-black";
      } else {
        btn.className =
          "rounded-full border px-4 py-1.5 text-sm transition border-white/10 bg-white/5 text-white/70 hover:bg-white/10";
      }
    });
  };

  // Filter and Search logic
  const filterProjects = () => {
    let visibleCount = 0;
    const query = searchQuery.toLowerCase().trim();

    projectCards.forEach((card) => {
      const category = card.getAttribute("data-category");
      const title = card.getAttribute("data-title").toLowerCase();
      const client = card.getAttribute("data-client").toLowerCase();

      const categoryMatch = activeCategory === "All" || category === activeCategory;
      const searchMatch = !query || title.includes(query) || client.includes(query);

      if (categoryMatch && searchMatch) {
        card.style.display = ""; // restore default layout/display
        visibleCount++;
      } else {
        card.style.display = "none";
      }
    });

    if (visibleCount === 0) {
      emptyState.classList.remove("hidden");
    } else {
      emptyState.classList.add("hidden");
    }
  };

  // Category Pill Clicks
  filterPills.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;

    activeCategory = btn.getAttribute("data-category");
    updatePills(activeCategory);
    filterProjects();
  });

  // Search Input Handler
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    filterProjects();
  });

  // Lightbox Modal Logic
  projectCards.forEach((card) => {
    card.addEventListener("click", () => {
      const videoSrc = card.getAttribute("data-video");
      const thumbSrc = card.getAttribute("data-thumb");
      const title = card.getAttribute("data-title");
      const client = card.getAttribute("data-client");
      const category = card.getAttribute("data-category");

      // Setup Lightbox Content
      lightboxVideo.src = videoSrc;
      lightboxVideo.poster = thumbSrc;
      lightboxCategory.textContent = category;
      lightboxTitle.textContent = title;
      lightboxClient.textContent = `Client: ${client}`;

      // Open Lightbox
      lightbox.classList.remove("hidden");
      lightbox.classList.add("grid");
      lightboxVideo.play().catch(() => {
        // Autoplay might be blocked by browser policies if not muted,
        // but we'll try to play it.
      });
    });
  });

  const closeLightbox = () => {
    lightboxVideo.pause();
    lightboxVideo.src = "";
    lightboxVideo.poster = "";
    lightbox.classList.remove("grid");
    lightbox.classList.add("hidden");
  };

  // Close Events
  lightboxClose.addEventListener("click", closeLightbox);

  lightbox.addEventListener("click", (e) => {
    // If user clicks on the backdrop (outside the main content box)
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lightbox.classList.contains("hidden")) {
      closeLightbox();
    }
  });
});
