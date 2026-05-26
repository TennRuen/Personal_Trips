// assets/main.js

const PLANS = [
  {
    id: "spiti-valley",
    title: "Spiti Valley",
    region: "Himachal Pradesh, India",
    description: "The last true frontier. 4,000m monasteries, moonscape treks, and butter tea with strangers.",
    tags: ["Trek", "Himalaya", "Budget", "Altitude"],
    duration: "14–21 days",
    icon: "🏔️",
    added: "2025-07"
  }
  // user adds more here
];

function renderLandingPage() {
  const grid = document.getElementById('plans-grid');
  if (!grid) return;

  grid.innerHTML = '';
  
  PLANS.forEach(plan => {
    const card = document.createElement('a');
    card.className = 'plan-card';
    card.href = `plan.html?trip=${plan.id}`;
    
    let tagsHtml = '';
    plan.tags.forEach(tag => {
      // Rotate through pill colors purely based on tag string length or just use a default
      const colors = ['purple', 'teal', 'amber', 'red', 'green'];
      const color = colors[tag.length % colors.length];
      tagsHtml += `<span class="pill pill-${color}">${tag}</span>`;
    });

    card.innerHTML = `
      <div class="icon">${plan.icon}</div>
      <h2 class="title">${plan.title}</h2>
      <div class="region">${plan.region}</div>
      <div class="desc">${plan.description}</div>
      <div class="tags-wrapper">${tagsHtml}</div>
      <div class="duration">${plan.duration}</div>
    `;
    
    grid.appendChild(card);
  });
}

function renderPlanPage() {
  const params = new URLSearchParams(window.location.search);
  const tripId = params.get('trip');
  
  if (!tripId) {
    window.location.href = 'index.html';
    return;
  }

  const planMeta = PLANS.find(p => p.id === tripId);
  if (planMeta) {
    const titleEls = document.querySelectorAll('.trip-title');
    titleEls.forEach(el => el.textContent = planMeta.title);
    
    const durationEls = document.querySelectorAll('.trip-duration');
    durationEls.forEach(el => el.textContent = planMeta.duration);
  }

  const contentDiv = document.getElementById('plan-content');
  
  fetch(`plans/${tripId}.html`)
    .then(r => {
      if (!r.ok) throw new Error('Not found');
      return r.text();
    })
    .then(html => {
      contentDiv.innerHTML = html;
      
      // Re-run any inline scripts in the fetched HTML
      contentDiv.querySelectorAll('script').forEach(s => {
        const newScript = document.createElement('script');
        newScript.textContent = s.textContent;
        document.body.appendChild(newScript);
      });
      
      // Find and set the page title
      const titleEl = contentDiv.querySelector('h2, [data-title]');
      if (titleEl) {
        document.title = titleEl.textContent + ' — My Travels';
      } else if (planMeta) {
        document.title = planMeta.title + ' — My Travels';
      }
    })
    .catch(() => {
      contentDiv.innerHTML = '<p style="color:red; text-align:center; font-family:var(--font-mono);">Plan not found. Ensure the file exists in the plans/ directory.</p>';
    });
    
  // Scroll progress bar
  const scrollBar = document.getElementById('scroll-progress');
  if (scrollBar) {
    window.addEventListener('scroll', () => {
      const scrollPx = document.documentElement.scrollTop || document.body.scrollTop;
      const winHeightPx = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = `${(scrollPx / winHeightPx) * 100}%`;
      scrollBar.style.width = scrolled;
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  // Add class for staggered animation
  document.body.classList.add('loaded');
  
  // Auto-detect page
  if (document.getElementById('plans-grid')) {
    renderLandingPage();
  }
  if (document.getElementById('plan-content')) {
    renderPlanPage();
  }
});
