const recipeGrid = document.getElementById("recipe-grid");
const searchInput = document.getElementById("search-input");
const spiritChips = document.getElementById("spirit-chips");
const sortFilter = document.getElementById("sort-filter");
const surpriseButton = document.getElementById("surprise-button");
const recipeCount = document.getElementById("recipe-count");
const emptyMessage = document.getElementById("empty-message");
const clearFiltersButton = document.getElementById("clear-filters");

const recipeModal = document.getElementById("recipe-modal");
const recipeModalBox = recipeModal.querySelector(".recipe-modal");
const closeModal = document.getElementById("close-modal");

const modalMeta = document.getElementById("modal-meta");
const modalTitle = document.getElementById("modal-title");
const modalGlassware = document.getElementById("modal-glassware");
const modalNotes = document.getElementById("modal-notes");
const modalIngredients = document.getElementById("modal-ingredients");
const modalInstructions = document.getElementById("modal-instructions");

let selectedSpirit = "All";
let returnFocusTo = null;

// Spirit buttons are built from the recipes, so they always match the collection
function buildSpiritChips() {
  const preferredOrder = ["Gin", "Vodka", "Rum", "Tequila", "Spritz"];
  const spiritsInUse = [...new Set(recipes.map(function (recipe) {
    return recipe.spirit;
  }))];

  const spirits = preferredOrder
    .filter(function (spirit) {
      return spiritsInUse.includes(spirit);
    })
    .concat(
      spiritsInUse
        .filter(function (spirit) {
          return !preferredOrder.includes(spirit);
        })
        .sort()
    );

  for (const spirit of ["All"].concat(spirits)) {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip";
    chip.dataset.spirit = spirit;
    chip.textContent = spirit;
    spiritChips.appendChild(chip);
  }

  updateChips();
}

function updateChips() {
  for (const chip of spiritChips.querySelectorAll(".chip")) {
    chip.setAttribute(
      "aria-pressed",
      chip.dataset.spirit === selectedSpirit ? "true" : "false"
    );
  }
}

// Display the cocktail cards
function displayRecipes(filteredRecipes) {
  recipeGrid.innerHTML = "";

  const total = filteredRecipes.length;
  recipeCount.textContent = `${total} ${total === 1 ? "cocktail" : "cocktails"}`;

  emptyMessage.hidden = total !== 0;

  for (const recipe of filteredRecipes) {
    const card = document.createElement("article");
    card.className = "recipe-card";
    card.dataset.id = recipe.id;

    card.innerHTML = `
      <div class="recipe-image">
        <img src="cocktail-glass.svg" alt="" aria-hidden="true">
      </div>

      <div class="recipe-info">
        <div class="recipe-meta">${recipe.spirit}</div>
        <h3>${recipe.name}</h3>
        <p class="recipe-glass">${recipe.glassware}</p>
        <button class="view-button" type="button" aria-label="View recipe for ${recipe.name}">
          View recipe →
        </button>
      </div>
    `;

    recipeGrid.appendChild(card);
  }
}

// Clicking anywhere on a card opens its recipe
recipeGrid.addEventListener("click", function (event) {
  const card = event.target.closest(".recipe-card");

  if (!card) {
    return;
  }

  openRecipe(Number(card.dataset.id), card.querySelector(".view-button"));
});

// Search, filter, and sort recipes
function filterRecipes() {
  const searchText = searchInput.value.toLowerCase().trim();
  const selectedSort = sortFilter.value;

  let filteredRecipes = [];

  for (const recipe of recipes) {
    const searchableText = (
      recipe.name + " " +
      recipe.spirit + " " +
      recipe.glassware + " " +
      recipe.ingredients.join(" ") + " " +
      (recipe.notes || "")
    ).toLowerCase();

    // Every word typed must appear somewhere in the recipe
    const matchesSearch = searchText
      .split(/\s+/)
      .every(function (word) {
        return searchableText.includes(word);
      });
    const matchesSpirit =
      selectedSpirit === "All" || recipe.spirit === selectedSpirit;

    if (matchesSearch && matchesSpirit) {
      filteredRecipes.push(recipe);
    }
  }

  if (selectedSort === "az") {
    filteredRecipes.sort(function (a, b) {
      return a.name.localeCompare(b.name);
    });
  }

  if (selectedSort === "za") {
    filteredRecipes.sort(function (a, b) {
      return b.name.localeCompare(a.name);
    });
  }

  if (selectedSort === "spirit") {
    filteredRecipes.sort(function (a, b) {
      const spiritComparison = a.spirit.localeCompare(b.spirit);

      if (spiritComparison !== 0) {
        return spiritComparison;
      }

      return a.name.localeCompare(b.name);
    });
  }

  displayRecipes(filteredRecipes);
}

// Open a recipe popup
function openRecipe(recipeId, focusAfterClose) {
  const recipe = recipes.find(function (item) {
    return item.id === recipeId;
  });

  if (!recipe) {
    return;
  }

  returnFocusTo = focusAfterClose || null;

  modalMeta.textContent = recipe.spirit;
  modalTitle.textContent = recipe.name;
  modalGlassware.textContent = recipe.glassware;

  // Optional recipe note
  if (recipe.notes) {
    modalNotes.textContent = recipe.notes;
    modalNotes.hidden = false;
  } else {
    modalNotes.textContent = "";
    modalNotes.hidden = true;
  }

  // Ingredients
  modalIngredients.innerHTML = "";

  for (const ingredient of recipe.ingredients) {
    const listItem = document.createElement("li");
    listItem.textContent = ingredient;
    modalIngredients.appendChild(listItem);
  }

  // Step-by-step instructions
  modalInstructions.innerHTML = "";

  for (const step of recipe.instructions) {
    const listItem = document.createElement("li");
    listItem.textContent = step;
    modalInstructions.appendChild(listItem);
  }

  recipeModal.hidden = false;
  recipeModalBox.scrollTop = 0;
  document.body.style.overflow = "hidden";

  closeModal.focus();
}

// Close the recipe popup and put focus back where it was
function hideRecipe() {
  recipeModal.hidden = true;
  document.body.style.overflow = "";

  if (returnFocusTo) {
    returnFocusTo.focus();
    returnFocusTo = null;
  }
}

closeModal.addEventListener("click", hideRecipe);

// Close the popup when clicking outside the recipe
recipeModal.addEventListener("click", function (event) {
  if (event.target === recipeModal) {
    hideRecipe();
  }
});

// Keyboard: Escape closes the popup, and Tab stays inside it
document.addEventListener("keydown", function (event) {
  if (recipeModal.hidden) {
    return;
  }

  if (event.key === "Escape") {
    hideRecipe();
  }

  if (event.key === "Tab") {
    event.preventDefault();
    closeModal.focus();
  }
});

// Spirit buttons
spiritChips.addEventListener("click", function (event) {
  const chip = event.target.closest(".chip");

  if (!chip) {
    return;
  }

  selectedSpirit = chip.dataset.spirit;
  updateChips();
  filterRecipes();
});

// Surprise me: open a random recipe
surpriseButton.addEventListener("click", function () {
  const randomRecipe = recipes[Math.floor(Math.random() * recipes.length)];
  openRecipe(randomRecipe.id, surpriseButton);
});

// Reset everything from the empty-results message
clearFiltersButton.addEventListener("click", function () {
  searchInput.value = "";
  selectedSpirit = "All";
  updateChips();
  filterRecipes();
  searchInput.focus();
});

searchInput.addEventListener("input", filterRecipes);
sortFilter.addEventListener("change", filterRecipes);

// Show all cocktails alphabetically when the page loads
buildSpiritChips();
filterRecipes();