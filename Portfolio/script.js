document.addEventListener("DOMContentLoaded", function () {
  // Initialize AOS
  AOS.init({ duration: 800, once: true });

  // Typed.js Configuration
  new Typed("#typed-text", {
    strings: ["Freelancer", "Software Developer", "System Analyst", "Problem Solver"],
    typeSpeed: 60,
    backSpeed: 40,
    loop: true,
    backDelay: 1500
  });

  // Mobile Menu Logic
  const openMenu = document.getElementById('open-menu');
  const closeMenu = document.getElementById('close-menu');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('overlay');
  const sideLinks = document.querySelectorAll('.sidebar-nav a');

  function toggleMenu() {
    sidebar.classList.toggle('active');
    overlay.classList.toggle('active');
    // Lock/Unlock Scroll
    if(sidebar.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }
  }

  openMenu.addEventListener('click', toggleMenu);
  closeMenu.addEventListener('click', toggleMenu);
  overlay.addEventListener('click', toggleMenu);
  sideLinks.forEach(link => link.addEventListener('click', toggleMenu));

  // Dynamic Codeforces Data Fetching
  async function fetchCodeforcesStats() {
    const cfUsernameEl = document.getElementById('cfUsername');
    const cfRatingEl = document.getElementById('cfRating');
    const cfMaxRatingEl = document.getElementById('cfMaxRating');
    const cfRankEl = document.getElementById('cfRank');
    const cfMaxRankEl = document.getElementById('cfMaxRank');
    const cfLink = document.getElementById('cfLink');

    // Automatically reads the handle name directly from your HTML element
    const handle = cfUsernameEl ? cfUsernameEl.textContent.trim() : 'Tanjiro325';

    // Set the link dynamic destination matching the handle
    if (cfLink) {
      cfLink.href = `https://codeforces.com/profile/${handle}`;
    }

    try {
      const response = await fetch(`https://codeforces.com/api/user.info?handles=${handle}`);
      const data = await response.json();
      
      if (data.status === "OK" && data.result && data.result.length > 0) {
        const userInfo = data.result[0];
        updateCFUI(userInfo);
      } else {
        console.warn(`Codeforces handle "${handle}" was not found or the API returned an error. Retaining original HTML values.`);
      }
    } catch (error) {
      console.warn("Could not retrieve Codeforces API data dynamically. Retaining original HTML values.", error);
    }

    function updateCFUI(info) {
      const rating = info.rating !== undefined ? info.rating : "N/A";
      const maxRating = info.maxRating !== undefined ? info.maxRating : "N/A";
      const rank = info.rank ? info.rank.charAt(0).toUpperCase() + info.rank.slice(1) : "Unrated";
      const maxRank = info.maxRank ? info.maxRank.charAt(0).toUpperCase() + info.maxRank.slice(1) : "Unrated";

      if (cfRatingEl) cfRatingEl.textContent = rating;
      if (cfMaxRatingEl) cfMaxRatingEl.textContent = maxRating;
      if (cfRankEl) cfRankEl.textContent = rank;
      if (cfMaxRankEl) cfMaxRankEl.textContent = maxRank;

      const rankKey = info.rank ? info.rank.toLowerCase().replace(" ", "_") : "unrated";
      const maxRankKey = info.maxRank ? info.maxRank.toLowerCase().replace(" ", "_") : "unrated";
      
      if (cfRatingEl) cfRatingEl.className = `cf-val rating-${rankKey}`;
      if (cfMaxRatingEl) cfMaxRatingEl.className = `cf-val rating-${maxRankKey}`;
      if (cfRankEl) cfRankEl.className = `cf-val rank-${rankKey}`;
      if (cfMaxRankEl) cfMaxRankEl.className = `cf-val rank-${maxRankKey}`;
    }
  }

  // Call the function
  fetchCodeforcesStats();
});

// Skill Modal Functionality
function openSkillModal(name, desc) {
    const modal = document.getElementById('skillModal');
    document.getElementById('modalSkillName').innerText = name;
    document.getElementById('modalSkillDesc').innerText = desc;
    
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden'; // Stop page scroll when modal open
}

function closeSkillModal() {
    const modal = document.getElementById('skillModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto'; // Restore scrolling
}

// Close modal on background click
window.onclick = function(event) {
    const modal = document.getElementById('skillModal');
    if (event.target == modal) {
        closeSkillModal();
    }
}

// Ensure smooth scrolling for desktop links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});