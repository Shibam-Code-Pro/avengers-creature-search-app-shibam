// --- Avengers Dataset (24 characters) ---
const characters = [
  {
    id: 1,
    name: "Iron Man",
    icon: "images/iron-man.png",
    strengths: ["Genius-level intellect", "Powered armor suit", "Wealth"],
    weaknesses: ["Human without suit", "Arrogance"],
    firstAppearance: "Tales of Suspense #39 (1963)"
  },
  {
    id: 2,
    name: "Captain America",
    icon: "images/captain-america.png",
    strengths: ["Super soldier serum", "Shield mastery", "Leadership"],
    weaknesses: ["Human limitations", "Overly self-sacrificing"],
    firstAppearance: "Captain America Comics #1 (1941)"
  },
  {
    id: 3,
    name: "Thor",
    icon: "images/thor.png",
    strengths: ["God of Thunder", "Mjolnir hammer", "Immortality"],
    weaknesses: ["Overconfidence", "Relies on hammer"],
    firstAppearance: "Journey into Mystery #83 (1962)"
  },
  {
    id: 4,
    name: "Hulk",
    icon: "images/hulk.png",
    strengths: ["Super strength", "Regeneration", "Durability"],
    weaknesses: ["Anger issues", "Hard to control"],
    firstAppearance: "The Incredible Hulk #1 (1962)"
  },
  {
    id: 5,
    name: "Black Widow",
    icon: "images/black-widow.png",
    strengths: ["Espionage", "Martial arts", "Agility"],
    weaknesses: ["Human vulnerabilities", "No superpowers"],
    firstAppearance: "Tales of Suspense #52 (1964)"
  },
  {
    id: 6,
    name: "Hawkeye",
    icon: "images/hawkeye.png",
    strengths: ["Archery mastery", "Combat training", "Strategic mind"],
    weaknesses: ["Human vulnerabilities", "Limited resources"],
    firstAppearance: "Tales of Suspense #57 (1964)"
  },
  {
    id: 7,
    name: "Scarlet Witch",
    icon: "images/scarlet-witch.png",
    strengths: ["Chaos magic", "Reality warping", "Telekinesis"],
    weaknesses: ["Unstable powers", "Emotional vulnerability"],
    firstAppearance: "X-Men #4 (1964)"
  },
  {
    id: 8,
    name: "Vision",
    icon: "images/vision.png",
    strengths: ["Density control", "Mind Stone powers", "Intelligence"],
    weaknesses: ["Emotional conflicts", "Power overload"],
    firstAppearance: "Avengers #57 (1968)"
  },
  {
    id: 9,
    name: "Falcon",
    icon: "images/falcon.png",
    strengths: ["Flight (wing suit)", "Combat skills", "Loyal ally"],
    weaknesses: ["Human vulnerabilities"],
    firstAppearance: "Captain America #117 (1969)"
  },
  {
    id: 10,
    name: "War Machine",
    icon: "images/war-machine.png",
    strengths: ["Armored suit", "Heavy weapons", "Military training"],
    weaknesses: ["Reliant on armor", "Human vulnerabilities"],
    firstAppearance: "Iron Man #118 (1979)"
  },
  {
    id: 11,
    name: "Doctor Strange",
    icon: "images/doctor-strange.png",
    strengths: ["Sorcery", "Astral projection", "Time manipulation"],
    weaknesses: ["Overconfidence", "Human vulnerability"],
    firstAppearance: "Strange Tales #110 (1963)"
  },
  {
    id: 12,
    name: "Black Panther",
    icon: "images/black-panther.png",
    strengths: ["Enhanced strength", "Vibranium suit", "Leadership"],
    weaknesses: ["Human vulnerabilities"],
    firstAppearance: "Fantastic Four #52 (1966)"
  },
  {
    id: 13,
    name: "Spider-Man",
    icon: "images/spider-man.png",
    strengths: ["Agility", "Spider sense", "Web shooters"],
    weaknesses: ["Inexperience", "Responsibility burden"],
    firstAppearance: "Amazing Fantasy #15 (1962)"
  },
  {
    id: 14,
    name: "Ant-Man (Scott Lang)",
    icon: "images/ant-man.png",
    strengths: ["Size manipulation", "Pym particles", "Tech skills"],
    weaknesses: ["Limited combat training", "Human vulnerabilities"],
    firstAppearance: "Avengers #181 (1979)"
  },
  {
    id: 15,
    name: "Wasp (Hope Van Dyne)",
    icon: "images/wasp.png",
    strengths: ["Size manipulation", "Flight", "Agility"],
    weaknesses: ["Human vulnerabilities"],
    firstAppearance: "Tales to Astonish #44 (1963)"
  },
  {
    id: 16,
    name: "Winter Soldier",
    icon: "images/winter-soldier.png",
    strengths: ["Super soldier serum", "Cybernetic arm", "Combat skills"],
    weaknesses: ["PTSD", "Mind control past"],
    firstAppearance: "Captain America Comics #1 (1941)"
  },
  {
    id: 17,
    name: "Captain Marvel",
    icon: "images/captain-marvel.png",
    strengths: ["Cosmic powers", "Flight", "Super strength"],
    weaknesses: ["Overconfidence"],
    firstAppearance: "Marvel Super-Heroes #13 (1968)"
  },
  {
    id: 18,
    name: "Star-Lord",
    icon: "images/star-lord.png",
    strengths: ["Leadership", "Marksmanship", "Strategy"],
    weaknesses: ["Reckless", "Overconfident"],
    firstAppearance: "Marvel Preview #4 (1976)"
  },
  {
    id: 19,
    name: "Gamora",
    icon: "images/gamora.png",
    strengths: ["Combat mastery", "Agility", "Assassin training"],
    weaknesses: ["Emotional trauma"],
    firstAppearance: "Strange Tales #180 (1975)"
  },
  {
    id: 20,
    name: "Drax",
    icon: "images/drax.png",
    strengths: ["Super strength", "Durability", "Combat skills"],
    weaknesses: ["Literal-minded", "Impulsive"],
    firstAppearance: "Iron Man #55 (1973)"
  },
  {
    id: 21,
    name: "Rocket Raccoon",
    icon: "images/rocket-raccoon.png",
    strengths: ["Tactical genius", "Marksmanship", "Engineering"],
    weaknesses: ["Small size", "Temper"],
    firstAppearance: "Marvel Preview #7 (1976)"
  },
  {
    id: 22,
    name: "Groot",
    icon: "images/groot.png",
    strengths: ["Regeneration", "Strength", "Growth abilities"],
    weaknesses: ["Limited speech", "Sacrificial nature"],
    firstAppearance: "Tales to Astonish #13 (1960)"
  },
  {
    id: 23,
    name: "Nebula",
    icon: "images/nebula.png",
    strengths: ["Cybernetic enhancements", "Combat training"],
    weaknesses: ["Emotional conflict"],
    firstAppearance: "Avengers #257 (1985)"
  },
  {
    id: 24,
    name: "Mantis",
    icon: "images/mantis.png",
    strengths: ["Empathy powers", "Martial arts", "Agility"],
    weaknesses: ["Physically fragile"],
    firstAppearance: "Avengers #112 (1973)"
  }
];

// --- DOM Elements ---
const grid = document.getElementById("characterGrid");
const modalOverlay = document.getElementById("modalOverlay");
const modalContent = document.getElementById("modalContent");
const closeBtn = document.getElementById("closeBtn");

// --- Functions ---

// Display all characters in grid
function displayCharacters() {
  grid.innerHTML = "";
  
  characters.forEach(character => {
    const card = document.createElement("div");
    card.className = "character-card";
    
    // Use background image for better coverage
    const imageSrc = character.icon || "";
    
    card.innerHTML = `
      <div class="character-image" style="background-image: url('${imageSrc}')"></div>
      <h3>${character.name}</h3>
    `;
    
    // Add click event to show modal
    card.addEventListener('click', () => showModal(character));
    
    // Add keyboard accessibility
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `View details for ${character.name}`);
    
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        showModal(character);
      }
    });
    
    grid.appendChild(card);
  });
}

// Show modal with character details
function showModal(character) {
  const imageSrc = character.icon || "";
  
  modalContent.innerHTML = `
    <h2>${character.name}</h2>
    <div class="modal-character-image" style="background-image: url('${imageSrc}')"></div>
    
    <h3>Strengths</h3>
    <ul>
      ${character.strengths.map(strength => `<li>${strength}</li>`).join('')}
    </ul>
    
    <h3>Weaknesses</h3>
    <ul>
      ${character.weaknesses.map(weakness => `<li>${weakness}</li>`).join('')}
    </ul>
    
    <p><strong>First Appearance:</strong> ${character.firstAppearance}</p>
  `;
  
  // Show modal and disable page scrolling
  modalOverlay.classList.remove("hidden");
  document.body.style.overflow = "hidden";
  
  // Focus management for accessibility
  closeBtn.focus();
}

// Close modal function
function closeModal() {
  modalOverlay.classList.add("hidden");
  document.body.style.overflow = "auto"; // Re-enable page scrolling
}

// --- Event Listeners ---

// Close button click event
closeBtn.addEventListener("click", closeModal);

// Close modal when clicking outside the modal content
modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) {
    closeModal();
  }
});

// Close modal with Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modalOverlay.classList.contains("hidden")) {
    closeModal();
  }
});

// Prevent modal from closing when clicking inside the modal
document.getElementById("modal").addEventListener("click", (e) => {
  e.stopPropagation();
});

// --- Initialize Application ---
document.addEventListener("DOMContentLoaded", () => {
  displayCharacters();
});

// Initialize immediately if DOM is already loaded
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", displayCharacters);
} else {
  displayCharacters();
}
