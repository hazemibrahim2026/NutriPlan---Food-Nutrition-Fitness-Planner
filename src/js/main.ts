const menuBtn = document.querySelector("#header-menu-btn") as HTMLButtonElement;
const menuCloseBtn = document.querySelector("#sidebar-close-btn") as HTMLButtonElement;
const sidebar = document.querySelector("#sidebar") as HTMLElement;
const sidebarOverlay = document.querySelector("#sidebar-overlay") as HTMLElement;

const setMobileMenuState = (isOpen: boolean) => {
  sidebar.classList.toggle("open", isOpen);
  sidebarOverlay.classList.toggle("active", isOpen);
  document.body.classList.toggle("overflow-hidden", isOpen);
};

if (menuBtn && menuCloseBtn && sidebar && sidebarOverlay) {
  menuBtn.addEventListener("click", () => {
    setMobileMenuState(!sidebar.classList.contains("open"));
  });

  menuCloseBtn.addEventListener("click", () => setMobileMenuState(false));
  sidebarOverlay.addEventListener("click", () => setMobileMenuState(false));

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => setMobileMenuState(false));
  });
}

const mealsRecipesLink = document.querySelector(
  "#mealsRecipesLink",
) as HTMLAnchorElement;
const productScannerLink = document.querySelector(
  "#productScannerLink",
) as HTMLAnchorElement;
const foodLogLink = document.querySelector("#foodLogLink") as HTMLAnchorElement;
const headerTitle = document.querySelector(
  "#headerTitle",
) as HTMLHeadingElement;
const headerSubtitle = document.querySelector(
  "#headerSubtitle",
) as HTMLParagraphElement;
const searchFiltersSection = document.querySelector(
  "#search-filters-section",
) as HTMLElement;
const mealCategoriesSection = document.querySelector(
  "#meal-categories-section",
) as HTMLElement;
const allRecipesSection = document.querySelector(
  "#all-recipes-section",
) as HTMLElement;
const mealDetailsSection = document.querySelector(
  "#meal-details",
) as HTMLElement;
const productScannerSection = document.querySelector(
  "#products-section",
) as HTMLElement;
const foodLogSection = document.querySelector(
  "#foodlog-section",
) as HTMLElement;
const searchInput = document.querySelector("#search-input") as HTMLInputElement;
const mealsText = document.querySelector("#mealsText") as HTMLSpanElement;
const scannerText = document.querySelector("#scannerText") as HTMLSpanElement;
const logText = document.querySelector("#logText") as HTMLSpanElement;
const recipesGrid = document.querySelector("#recipes-grid") as HTMLElement;
const recipeCard = document.querySelector(".recipe-card") as HTMLElement;
const recipesCount = document.querySelector("#recipes-count") as HTMLElement;
const cuisineFilters = document.querySelector("#cuisineFilters") as HTMLElement;
const ALL_CUISINES = [
  "American",
  "British",
  "Canadian",
  "Chinese",
  "Croatian",
  "Dutch",
  "Egyptian",
  "Filipino",
  "French",
  "Greek",
  "Indian",
  "Irish",
  "Italian",
  "Jamaican",
  "Japanese",
  "Kenyan",
  "Malaysian",
  "Mexican",
  "Moroccan",
  "Polish",
  "Portuguese",
  "Russian",
  "Spanish",
  "Thai",
  "Tunisian",
  "Turkish",
  "Ukrainian",
  "Uruguayan",
  "Vietnamese",
].sort();
const categoriesGrid = document.querySelector(
  "#categories-grid",
) as HTMLElement;
const categoryCard = document.querySelector(".category-card") as HTMLElement;
const CATEGORY_STYLES: Record<
  string,
  {
    icon: string;
    iconWrapper: string;
    gradient: string;
    border: string;
    hover: string;
  }
> = {
  Beef: {
    icon: "fa-drumstick-bite",
    iconWrapper: "from-red-400 to-rose-500",
    gradient: "from-red-50 to-rose-50",
    border: "border-red-200",
    hover: "hover:border-red-400",
  },
  Chicken: {
    icon: "fa-drumstick-bite",
    iconWrapper: "from-amber-400 to-orange-500",
    gradient: "from-orange-50 to-amber-50",
    border: "border-orange-200",
    hover: "hover:border-orange-400",
  },
  Dessert: {
    icon: "fa-cake-candles",
    iconWrapper: "from-pink-400 to-rose-500",
    gradient: "from-pink-50 to-rose-50",
    border: "border-pink-200",
    hover: "hover:border-pink-400",
  },
  Lamb: {
    icon: "fa-drumstick-bite",
    iconWrapper: "from-orange-400 to-amber-500",
    gradient: "from-amber-50 to-orange-50",
    border: "border-amber-200",
    hover: "hover:border-amber-400",
  },
  Miscellaneous: {
    icon: "fa-mortar-pestle",
    iconWrapper: "from-slate-400 to-gray-500",
    gradient: "from-gray-50 to-slate-50",
    border: "border-gray-200",
    hover: "hover:border-gray-400",
  },
  Pasta: {
    icon: "fa-bowl-food",
    iconWrapper: "from-yellow-400 to-amber-500",
    gradient: "from-yellow-50 to-amber-50",
    border: "border-yellow-200",
    hover: "hover:border-yellow-400",
  },
  Pork: {
    icon: "fa-bacon",
    iconWrapper: "from-rose-400 to-red-500",
    gradient: "from-rose-50 to-red-50",
    border: "border-rose-200",
    hover: "hover:border-rose-400",
  },
  Seafood: {
    icon: "fa-fish",
    iconWrapper: "from-cyan-400 to-blue-500",
    gradient: "from-blue-50 to-sky-50",
    border: "border-blue-200",
    hover: "hover:border-blue-400",
  },
  Side: {
    icon: "fa-bowl-rice",
    iconWrapper: "from-green-400 to-emerald-500",
    gradient: "from-emerald-50 to-green-50",
    border: "border-emerald-200",
    hover: "hover:border-emerald-400",
  },
  Starter: {
    icon: "fa-utensils",
    iconWrapper: "from-amber-400 to-orange-500",
    gradient: "from-teal-50 to-cyan-50",
    border: "border-teal-200",
    hover: "hover:border-teal-400",
  },
  Vegan: {
    icon: "fa-leaf",
    iconWrapper: "from-emerald-400 to-green-500",
    gradient: "from-green-50 to-emerald-50",
    border: "border-green-200",
    hover: "hover:border-green-400",
  },
  Vegetarian: {
    icon: "fa-seedling",
    iconWrapper: "from-lime-400 to-green-500",
    gradient: "from-lime-50 to-green-50",
    border: "border-lime-200",
    hover: "hover:border-lime-400",
  },
  Breakfast: {
    icon: "fa-egg",
    iconWrapper: "from-yellow-400 to-amber-500",
    gradient: "from-yellow-50 to-orange-50",
    border: "border-yellow-200",
    hover: "hover:border-yellow-400",
  },
  Goat: {
    icon: "fa-paw",
    iconWrapper: "from-red-400 to-rose-500",
    gradient: "from-red-50 to-rose-50",
    border: "border-red-200",
    hover: "hover:border-red-400",
  },
};
// Fallback for categories not in the predefined list to prevent api from breaking the UI
const DEFAULT_STYLE = {
  icon: "fa-utensils",
  iconWrapper: "from-amber-400 to-orange-500",
  gradient: "from-emerald-50 to-green-50",
  border: "border-emerald-200",
  hover: "hover:border-emerald-400",
};
const gridViewbtn = document.querySelector(
  "#grid-view-btn",
) as HTMLButtonElement;
const listViewbtn = document.querySelector(
  "#list-view-btn",
) as HTMLButtonElement;
const backToMealsBtn = document.querySelector(
  "#back-to-meals-btn",
) as HTMLButtonElement;
const mealImg = mealDetailsSection.querySelector("img") as HTMLImageElement;
const mealTitle = mealDetailsSection.querySelector("h1") as HTMLHeadingElement;
const mealPrepTime = document.querySelector("#hero-prep-time") as HTMLElement;
const mealServings = document.querySelector("#hero-servings") as HTMLElement;
const mealCalories = document.querySelector("#hero-calories") as HTMLElement;
const mealBadgesContainer = mealDetailsSection.querySelector(
  "#mealBadgesContainer",
) as HTMLElement;
const nutritionCard = mealDetailsSection.querySelector(
  "#nutritionCard",
) as HTMLElement;
const ingredientsList = mealDetailsSection.querySelector(
  "#ingredientsList",
) as HTMLElement;
const ingredientsCount = mealDetailsSection.querySelector(
  "#ingredientsCount",
) as HTMLElement;
const instructionsList = mealDetailsSection.querySelector(
  "#instructionsList",
) as HTMLElement;
const mealVideo = mealDetailsSection.querySelector(
  "iframe",
) as HTMLIFrameElement;
const logMealBtn = mealDetailsSection.querySelector(
  "#log-meal-btn",
) as HTMLButtonElement;
const nutritionContainer = nutritionCard.querySelector(
  "#nutritionContainer",
) as HTMLElement;
const ORIGINAL_NUTRITION_HTML = nutritionContainer.innerHTML;
const productSearchInput = document.querySelector(
  "#product-search-input",
) as HTMLInputElement;
const productSearchBtn = document.querySelector(
  "#search-product-btn",
) as HTMLButtonElement;
const productsGrid = document.querySelector("#products-grid") as HTMLElement;
const productCategoriesContainer = document.querySelector(
  "#product-categories",
) as HTMLElement;
const productCard = document.querySelector(".product-card") as HTMLElement;
const productsCount = document.querySelector("#products-count") as HTMLElement;
const FALLBACK_PRODUCT_IMAGE =
  "https://via.placeholder.com/300x300?text=No+Image";
const NUTRI_SCORE_COLORS: Record<string, string> = {
  a: "bg-green-500",
  b: "bg-lime-500",
  c: "bg-yellow-500",
  d: "bg-orange-500",
  e: "bg-red-500",
};
const barcodeInput = document.querySelector(
  "#barcode-input",
) as HTMLInputElement;
const lookupBarcodeBtn = document.querySelector(
  "#lookup-barcode-btn",
) as HTMLButtonElement;
const nutriScoreFilters = document.querySelector(
  "#nutri-score-filters",
) as HTMLElement;
const NUTRI_FILTER_ACTIVE_STYLES: Record<string, string> = {
  "": "bg-gray-100 text-gray-700 hover:bg-gray-200 ring-2 ring-gray-900",
  a: "bg-green-100 text-green-700 hover:bg-green-200 ring-2 ring-gray-900",
  b: "bg-lime-100 text-lime-700 hover:bg-lime-200 ring-2 ring-gray-900",
  c: "bg-yellow-100 text-yellow-700 hover:bg-yellow-200 ring-2 ring-gray-900",
  d: "bg-orange-100 text-orange-700 hover:bg-orange-200 ring-2 ring-gray-900",
  e: "bg-red-100 text-red-700 hover:bg-red-200 ring-2 ring-gray-900",
};

const NUTRI_FILTER_INACTIVE_STYLES: Record<string, string> = {
  "": "bg-emerald-100 text-emerald-700 hover:bg-gray-200",
  a: "bg-green-100 text-green-700 hover:bg-green-200",
  b: "bg-lime-100 text-lime-700 hover:bg-lime-200",
  c: "bg-yellow-100 text-yellow-700 hover:bg-yellow-200",
  d: "bg-orange-100 text-orange-700 hover:bg-orange-200",
  e: "bg-red-100 text-red-700 hover:bg-red-200",
};
const PRODUCT_CATEGORY_STYLES: Record<
  string,
  { icon: string; gradient: string }
> = {
  snacks: { icon: "fa-cookie", gradient: "from-purple-500 to-pink-500" },
  beverages: { icon: "fa-bottle-water", gradient: "from-blue-500 to-cyan-500" },
  dairies: { icon: "fa-cheese", gradient: "from-sky-400 to-blue-500" },
  cheeses: { icon: "fa-cheese", gradient: "from-yellow-400 to-amber-500" },
  yogurts: { icon: "fa-bowl-food", gradient: "from-pink-400 to-rose-500" },
  chocolates: { icon: "fa-mug-hot", gradient: "from-amber-400 to-yellow-500" },
  biscuits: {
    icon: "fa-cookie-bite",
    gradient: "from-orange-400 to-amber-500",
  },
  "ice-creams": {
    icon: "fa-ice-cream",
    gradient: "from-pink-400 to-purple-600",
  },
  "breakfast-cereals": {
    icon: "fa-wheat-awn",
    gradient: "from-orange-500 to-red-500",
  },
  breads: { icon: "fa-bread-slice", gradient: "from-amber-400 to-orange-500" },
  waters: { icon: "fa-droplet", gradient: "from-cyan-400 to-blue-500" },
  sodas: { icon: "fa-glass-water", gradient: "from-red-500 to-pink-500" },
  coffees: { icon: "fa-mug-saucer", gradient: "from-amber-500 to-orange-500" },
  teas: { icon: "fa-mug-hot", gradient: "from-green-500 to-emerald-500" },
  fruits: { icon: "fa-apple-whole", gradient: "from-red-500 to-rose-500" },
  vegetables: { icon: "fa-carrot", gradient: "from-green-500 to-emerald-500" },
  meats: { icon: "fa-drumstick-bite", gradient: "from-red-500 to-rose-500" },
  fishes: { icon: "fa-fish", gradient: "from-blue-500 to-teal-500" },
  "plant-based-foods": {
    icon: "fa-leaf",
    gradient: "from-green-500 to-emerald-500",
  },
  "chips-and-fries": {
    icon: "fa-bacon",
    gradient: "from-amber-500 to-orange-500",
  },
  sauces: { icon: "fa-bottle-droplet", gradient: "from-red-500 to-orange-500" },
  spreads: { icon: "fa-jar", gradient: "from-amber-500 to-orange-500" },
  pastas: { icon: "fa-bowl-food", gradient: "from-yellow-400 to-amber-500" },
  desserts: { icon: "fa-cake-candles", gradient: "from-red-500 to-pink-500" },
};

const DEFAULT_PRODUCT_CATEGORY_STYLE = {
  icon: "fa-tag",
  gradient: "from-gray-400 to-gray-500",
};
const productModal = document.querySelector("#product-modal") as HTMLElement;
const closeProductModalBtn = document.querySelector(
  "#close-product-modal-btn",
) as HTMLButtonElement;
const closeProductModalSecondaryBtn = document.querySelector(
  "#close-product-modal-secondary-btn",
) as HTMLButtonElement;
const modalProductImage = document.querySelector(
  "#modal-product-image",
) as HTMLImageElement;
const modalProductBrand = document.querySelector(
  "#modal-product-brand",
) as HTMLElement;
const modalProductName = document.querySelector(
  "#modal-product-name",
) as HTMLElement;
const modalProductBadges = document.querySelector(
  "#modal-product-badges",
) as HTMLElement;
const modalCalories = document.querySelector("#modal-calories") as HTMLElement;
const modalLogFoodBtn = document.querySelector(
  "#modal-log-food-btn",
) as HTMLButtonElement;
const logFoodModal = document.querySelector("#log-food-modal") as HTMLElement;
const logModalImage = document.querySelector(
  "#log-modal-image",
) as HTMLImageElement;
const logModalName = document.querySelector("#log-modal-name") as HTMLElement;
const logModalServings = document.querySelector(
  "#log-modal-servings",
) as HTMLInputElement;
const decreaseLogServings = document.querySelector(
  "#decrease-log-servings",
) as HTMLButtonElement;
const increaseLogServings = document.querySelector(
  "#increase-log-servings",
) as HTMLButtonElement;
const cancelLogFoodBtn = document.querySelector(
  "#cancel-log-food",
) as HTMLButtonElement;
const confirmLogFoodBtn = document.querySelector(
  "#confirm-log-food",
) as HTMLButtonElement;
const logModalCalories = document.querySelector(
  "#log-modal-calories",
) as HTMLElement;
const logModalProtein = document.querySelector(
  "#log-modal-protein",
) as HTMLElement;
const logModalCarbs = document.querySelector("#log-modal-carbs") as HTMLElement;
const logModalFat = document.querySelector("#log-modal-fat") as HTMLElement;
const NUTRI_GRADE_LABELS: Record<string, string> = {
  a: "Excellent",
  b: "Good",
  c: "Fair",
  d: "Poor",
  e: "Bad",
};

const NOVA_GROUP_LABELS: Record<number, string> = {
  1: "Unprocessed",
  2: "Processed culinary",
  3: "Processed",
  4: "Ultra-processed",
};
const foodlogDateEl = document.querySelector("#foodlog-date") as HTMLElement;
const foodlogCaloriesText = document.querySelector(
  "#foodlog-calories-text",
) as HTMLElement;
const foodlogCaloriesBar = document.querySelector(
  "#foodlog-calories-bar",
) as HTMLElement;
const foodlogProteinText = document.querySelector(
  "#foodlog-protein-text",
) as HTMLElement;
const foodlogProteinBar = document.querySelector(
  "#foodlog-protein-bar",
) as HTMLElement;
const foodlogCarbsText = document.querySelector(
  "#foodlog-carbs-text",
) as HTMLElement;
const foodlogCarbsBar = document.querySelector(
  "#foodlog-carbs-bar",
) as HTMLElement;
const foodlogFatText = document.querySelector(
  "#foodlog-fat-text",
) as HTMLElement;
const foodlogFatBar = document.querySelector("#foodlog-fat-bar") as HTMLElement;
const foodlogItemsCount = document.querySelector(
  "#foodlog-items-count",
) as HTMLElement;
const loggedItemsList = document.querySelector(
  "#logged-items-list",
) as HTMLElement;
const clearFoodlogBtn = document.querySelector(
  "#clear-foodlog",
) as HTMLButtonElement;
const weeklyChart = document.querySelector("#weekly-chart") as HTMLElement;
const DAILY_GOALS = { calories: 2000, protein: 50, carbs: 250, fat: 65 };
const USDA_API_KEY = "F4gdAc4nftjYAR5SujdukyovJAyQ9iMLHuQgSJte";
declare const Swal: {
  fire(options: {
    icon: "success";
    title: string;
    text: string;
    confirmButtonColor: string;
    timer: number;
    showConfirmButton: boolean;
  }): void;
};


// Start of Meals Section
// Function to load Meals & Recipes Section
function loadMealsRecipesSection() {
  mealsRecipesLink.classList.add("bg-emerald-50", "text-emerald-700");
  mealsRecipesLink.classList.remove("hover:bg-gray-50", "text-gray-600");
  mealsText.classList.add("font-semibold");
  scannerText.classList.remove("font-semibold");
  logText.classList.remove("font-semibold");
  productScannerLink.classList.remove("bg-emerald-50", "text-emerald-700");
  productScannerLink.classList.add("hover:bg-gray-50", "text-gray-600");
  foodLogLink.classList.remove("bg-emerald-50", "text-emerald-700");
  foodLogLink.classList.add("hover:bg-gray-50", "text-gray-600");
  headerTitle.textContent = "Meals & Recipes";
  headerSubtitle.textContent =
    "Discover delicious and nutritious recipes tailored for you";
  searchFiltersSection.classList.remove("hidden");
  mealCategoriesSection.classList.remove("hidden");
  allRecipesSection.classList.remove("hidden");
  mealDetailsSection.classList.add("hidden");
  productScannerSection.classList.add("hidden");
  foodLogSection.classList.add("hidden");
}
loadMealsRecipesSection();
mealsRecipesLink.addEventListener("click", loadMealsRecipesSection);

// Function to fetch meals from the API
let currentMeals: Meal[] = [];

async function fetchMeals(query: string) {
  try {
    const response = await fetch(
      `https://nutriplan-api.vercel.app/api/meals/search?q=${encodeURIComponent(query)}&page=1&limit=25`,
    );
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    const mealData: Meal[] = data.results;
    currentMeals = mealData;
    console.log(mealData);
    displayMeals(mealData);
  } catch (error) {
    console.error("Error fetching meals:", error);
  }
}
let searchWaitTimeout: ReturnType<typeof setTimeout>;
searchInput.addEventListener("input", () => {
  clearTimeout(searchWaitTimeout);
  const query = searchInput.value.toLowerCase();

  searchWaitTimeout = setTimeout(() => {
    if (query) {
      fetchMeals(query);
    }
  }, 700);
});
recipeCard.remove();
interface Meal {
  id: string;
  name: string;
  category: string;
  area: string | null;
  thumbnail: string;
  instructions: string[];
  tags: string[];
  youtube: string;
  source: string;
  ingredients: { ingredient: string; measure: string }[];
}
// Function to display meal cuisines in the filter section
function displayCuisineFilters() {
  ALL_CUISINES.forEach((cuisine) => {
    const NewCuisineButton = document.createElement("button");
    NewCuisineButton.textContent = cuisine;
    NewCuisineButton.dataset.cuisine = cuisine;
    NewCuisineButton.className =
      "cuisine-btn px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-medium text-sm whitespace-nowrap hover:bg-gray-200 transition-all";
    cuisineFilters.appendChild(NewCuisineButton);
  });
}
displayCuisineFilters();
fetchMeals("chicken");
// Function to fetch meals by area (cuisine) from the API
async function fetchMealsByArea(area: string) {
  try {
    const response = await fetch(
      `https://nutriplan-api.vercel.app/api/meals/filter?area=${encodeURIComponent(area)}&page=1&limit=25`,
    );
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    const mealData: Meal[] = data.results;
    currentMeals = mealData;
    displayMeals(mealData);
  } catch (error) {
    console.error("Error fetching meals by area:", error);
  }
}
// Function to set the active cuisine filter button style
function setActiveCuisineButton(activeCuisine: HTMLElement) {
  cuisineFilters.querySelectorAll(".cuisine-btn").forEach((btn) => {
    btn.classList.remove(
      "bg-emerald-600",
      "text-white",
      "hover:bg-emerald-700",
    );
    btn.classList.add("bg-gray-100", "text-gray-700", "hover:bg-gray-200");
  });
  activeCuisine.classList.add(
    "bg-emerald-600",
    "text-white",
    "hover:bg-emerald-700",
  );
  activeCuisine.classList.remove(
    "bg-gray-100",
    "text-gray-700",
    "hover:bg-gray-200",
  );
}
cuisineFilters.addEventListener("click", (e) => {
  const targetButton = (e.target as HTMLElement).closest(
    ".cuisine-btn",
  ) as HTMLElement | null;
  if (!targetButton) return;
  setActiveCuisineButton(targetButton);
  const selectedCuisine = targetButton.dataset.cuisine!;
  if (selectedCuisine === "All Recipes") {
    fetchMeals("chicken");
  } else {
    fetchMealsByArea(selectedCuisine);
  }
});
// Function to display meals in the grid
function displayMeals(meals: Meal[]) {
  recipesGrid.innerHTML = "";
  if (currentView === "grid") {
    recipesGrid.className = "grid grid-cols-4 gap-5";
  } else {
    recipesGrid.className = "grid grid-cols-2 gap-4";
  }
  if (meals.length === 0) {
    recipesGrid.innerHTML = `<p class="col-span-4 text-center text-gray-500">No meals found.</p>`;
    recipesCount.textContent = `Showing ${meals.length} recipes`;
    return;
  }
  meals.forEach((meal) => {
    recipesCount.textContent = `Showing ${meals.length} recipes`;
    const newRecipeCard = recipeCard.cloneNode(true) as HTMLElement;
    newRecipeCard.dataset.mealId = meal.id;
    const area = meal.area ? meal.area : "Unknown";
    if (currentView === "list") {
      newRecipeCard.className =
        "recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group flex flex-row h-40";
      const imgWrapper = newRecipeCard.querySelector(
        ".relative.h-48",
      ) as HTMLElement;
      imgWrapper.className =
        "relative w-48 h-full flex-shrink-0 overflow-hidden";
    }
    const img = newRecipeCard.querySelector("img") as HTMLImageElement;
    img.src = meal.thumbnail;
    img.alt = meal.name;
    const title = newRecipeCard.querySelector("h3") as HTMLElement;
    title.textContent = meal.name;
    const badges = newRecipeCard.querySelectorAll(".absolute.bottom-3 span");
    if (currentView === "list") {
      badges.forEach((badge) => {
        badge.classList.add("hidden");
      });
    } else {
      badges[0].innerHTML = `<i class="fa-solid fa-tag text-emerald-600 mr-1"></i> ${meal.category}`;
      badges[1].innerHTML = `<i class="fa-solid fa-globe text-blue-500 mr-1"></i> ${area}`;
    }
    const description = newRecipeCard.querySelector(
      "p.line-clamp-2",
    ) as HTMLElement;
    description.textContent = meal.instructions.join(" ");
    const footerSpans = newRecipeCard.querySelectorAll(
      ".flex.items-center span",
    );
    footerSpans[0].childNodes[
      footerSpans[0].childNodes.length - 1
    ].textContent = ` ${meal.category}`;
    footerSpans[1].childNodes[
      footerSpans[1].childNodes.length - 1
    ].textContent = ` ${area}`;
    recipesGrid.appendChild(newRecipeCard);
  });
}
// Function to clear the displayed meals once the search input is cleared
searchInput.addEventListener("input", () => {
  if (searchInput.value.trim() === "") {
    recipesGrid.innerHTML = "";
    recipesCount.textContent = "Showing 0 recipes";
  }
});
// Function to load meal categories
async function fetchMealCategories() {
  try {
    const response = await fetch(
      `https://nutriplan-api.vercel.app/api/meals/categories`,
    );
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    const mealCategories: Category[] = data.results.map(
      (cat: { name: string }) => ({
        name: cat.name,
      }),
    );
    displayMealCategories(mealCategories);
  } catch (error) {
    console.error("Error fetching meal categories:", error);
  }
}
fetchMealCategories();
// Function to display meal categories in the grid
categoryCard.remove();
interface Category {
  name: string;
}
function displayMealCategories(categories: Category[]) {
  categoriesGrid.innerHTML = "";
  categories.forEach((category) => {
    const newCategoryCard = categoryCard.cloneNode(true) as HTMLElement;
    newCategoryCard.dataset.category = category.name;
    const style = CATEGORY_STYLES[category.name] ?? DEFAULT_STYLE;
    newCategoryCard.classList.remove(
      "border-emerald-200",
      "hover:border-emerald-400",
    );
    newCategoryCard.classList.add(style.border, style.hover);

    const cardBg = newCategoryCard as HTMLElement;
    cardBg.classList.add("bg-gradient-to-br", ...style.gradient.split(" "));
    const iconWrapper = newCategoryCard.querySelector(
      ".w-9.h-9",
    ) as HTMLElement;
    iconWrapper.className = `text-white w-9 h-9 bg-gradient-to-br ${style.iconWrapper} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm`;
    const icon = newCategoryCard.querySelector("i") as HTMLElement;
    icon.className = `fa-solid ${style.icon}`;
    const title = newCategoryCard.querySelector("h3") as HTMLElement;
    title.textContent = category.name;

    categoriesGrid.appendChild(newCategoryCard);
  });
}
// Function to fetch meals by category from the API
async function fetchMealsByCategory(category: string) {
  try {
    const response = await fetch(
      `https://nutriplan-api.vercel.app/api/meals/filter?category=${encodeURIComponent(category)}&page=1&limit=25`,
    );
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    const mealData: Meal[] = data.results;
    currentMeals = mealData;
    displayMeals(mealData);
  } catch (error) {
    console.error("Error fetching meals by category:", error);
  }
}
categoriesGrid.addEventListener("click", (e) => {
  const targetCard = (e.target as HTMLElement).closest(
    ".category-card",
  ) as HTMLElement | null;
  if (!targetCard) return;
  const selectedCategory = targetCard.dataset.category!;
  fetchMealsByCategory(selectedCategory);
});
let currentView: "grid" | "list" = "grid";
// Function to set the active view button style
function setActiveViewButton(view: "grid" | "list") {
  if (view === "grid") {
    gridViewbtn.classList.add("bg-white", "shadow-sm");
    gridViewbtn
      .querySelector("i")!
      .classList.replace("text-gray-500", "text-gray-700");
    listViewbtn.classList.remove("bg-white", "shadow-sm");
    listViewbtn
      .querySelector("i")!
      .classList.replace("text-gray-700", "text-gray-500");
  } else {
    gridViewbtn.classList.remove("bg-white", "shadow-sm");
    gridViewbtn
      .querySelector("i")!
      .classList.replace("text-gray-700", "text-gray-500");
    listViewbtn.classList.add("bg-white", "shadow-sm");
    listViewbtn
      .querySelector("i")!
      .classList.replace("text-gray-500", "text-gray-700");
  }
}
gridViewbtn.addEventListener("click", () => {
  currentView = "grid";
  setActiveViewButton("grid");
  displayMeals(currentMeals);
});
listViewbtn.addEventListener("click", () => {
  currentView = "list";
  setActiveViewButton("list");
  displayMeals(currentMeals);
});

function getYoutubeEmbedUrl(watchUrl: string): string | null {
  const match = watchUrl.match(/[?&]v=([^&]+)/);
  return match ? `https://www.youtube.com/embed/${match[1]}` : null;
}
// Function to load meal nutrition from the API
async function fetchNutritionData(meal: Meal) {
  try {
    const ingredientStrings = meal.ingredients.map(
      (ing) => `${ing.measure} ${ing.ingredient}`,
    );

    const response = await fetch(
      "https://nutriplan-api.vercel.app/api/nutrition/analyze",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": USDA_API_KEY,
        },
        body: JSON.stringify({
          recipeName: meal.name,
          ingredients: ingredientStrings,
        }),
      },
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching nutrition data:", error);
    return null;
  }
}
// Function to bind the nutrition data to the nutrition card in the meal details section
function displayNutritionData(nutrition: any) {
  const perServing = nutrition.data.perServing;
  const totals = nutrition.data.totals;
  const caloriesElem = nutritionCard.querySelector(
    "#caloriesElem",
  ) as HTMLElement;
  caloriesElem.textContent = `${perServing.calories}`;
  const totalCaloriesElem = nutritionCard.querySelector(
    "#totalCaloriesElem",
  ) as HTMLElement;
  totalCaloriesElem.textContent = `Total: ${totals.calories} cal`;
  const macroRows = nutritionCard.querySelectorAll(
    ".space-y-4 > div.flex.items-center.justify-between",
  );
  const macroBars = nutritionCard.querySelectorAll(
    ".space-y-4 > div.w-full.bg-gray-100",
  );
  const macros = [
    { grams: perServing.protein, dailyValueBase: 50 },
    { grams: perServing.carbs, dailyValueBase: 300 },
    { grams: perServing.fat, dailyValueBase: 65 },
    { grams: perServing.fiber, dailyValueBase: 28 },
    { grams: perServing.sugar, dailyValueBase: 50 },
  ];

  macros.forEach((macro, index) => {
    const valueSpan = macroRows[index].querySelector(
      "span.font-bold",
    ) as HTMLElement;
    valueSpan.textContent = `${macro.grams}g`;

    const percent = Math.min(100, (macro.grams / macro.dailyValueBase) * 100);
    const bar = macroBars[index].querySelector("div") as HTMLElement;
    bar.style.width = `${percent}%`;
  });
  const vitaminsSection = nutritionCard.querySelector(
    ".mt-6.pt-6.border-t.border-gray-100",
  ) as HTMLElement | null;
  if (vitaminsSection) {
    vitaminsSection.classList.add("hidden");
  }
}
let currentViewedMeal: Meal | null = null;
let currentViewedMealPerServing: any = null;
// Function to load meal details section
async function loadMealDetails(meal: Meal) {
  currentViewedMeal = meal;
  searchFiltersSection.classList.add("hidden");
  mealCategoriesSection.classList.add("hidden");
  allRecipesSection.classList.add("hidden");
  mealDetailsSection.classList.remove("hidden");
  productScannerSection.classList.add("hidden");
  foodLogSection.classList.add("hidden");
  headerTitle.textContent = "Recipe Details";
  headerSubtitle.textContent =
    "View full recipe information and nutrition facts";
  mealImg.src = meal.thumbnail;
  mealImg.alt = meal.name;
  mealTitle.textContent = meal.name;
  mealPrepTime.textContent = "30 min";
  mealServings.textContent = "4 servings";
  const area = meal.area ?? "Unknown";
  const mealBadges = mealBadgesContainer.querySelector(
    ".flex.items-center",
  ) as HTMLElement;
  mealBadges.innerHTML = `
      <span class="px-3 py-1 bg-emerald-500 text-white text-sm font-semibold rounded-full">${meal.category}</span>
      <span class="px-3 py-1 bg-blue-500 text-white text-sm font-semibold rounded-full">${area}</span>
      ${meal.tags[0] ? `<span class="px-3 py-1 bg-purple-500 text-white text-sm font-semibold rounded-full">${meal.tags[0]}</span>` : ""}
    `;
  ingredientsCount.textContent = `${meal.ingredients.length} items`;
  ingredientsList.innerHTML = "";
  meal.ingredients.forEach((ing) => {
    const item = document.createElement("div");
    item.className =
      "flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors";
    item.innerHTML = `
      <input type="checkbox" class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300" />
      <span class="text-gray-700">
        <span class="font-medium text-gray-900">${ing.measure}</span> ${ing.ingredient}
      </span>
    `;
    ingredientsList.appendChild(item);
  });
  instructionsList.innerHTML = "";
  meal.instructions.forEach((step, index) => {
    const item = document.createElement("div");
    item.className =
      "flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors";
    item.innerHTML = `
      <div class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0">
        ${index + 1}
      </div>
      <p class="text-gray-700 leading-relaxed pt-2">${step}</p>
    `;
    instructionsList.appendChild(item);
  });
  const embedUrl = meal.youtube ? getYoutubeEmbedUrl(meal.youtube) : null;
  const videoSection = mealVideo.closest(
    ".bg-white.rounded-2xl.shadow-lg.p-6",
  ) as HTMLElement;
  if (embedUrl) {
    mealVideo.src = embedUrl;
    videoSection.classList.remove("hidden");
  } else {
    videoSection.classList.add("hidden");
  }
  logMealBtn.dataset.mealId = meal.id;
  nutritionCard.classList.remove("hidden");
  showNutritionLoader();
  const nutrition = await fetchNutritionData(meal);
  if (nutrition) {
    restoreNutritionTemplate();
    displayNutritionData(nutrition);
    mealCalories.textContent = `${Math.round(nutrition.data.perServing.calories)} cal/serving`;
    currentViewedMealPerServing = nutrition.data.perServing;
  } else {
    nutritionCard.classList.add("hidden");
    currentViewedMealPerServing = null;
  }
}
// Hndeler for displaying meal details when a recipe card is clicked
recipesGrid.addEventListener("click", (e) => {
  const targetCard = (e.target as HTMLElement).closest(
    ".recipe-card",
  ) as HTMLElement | null;
  if (!targetCard) return;
  const mealId = targetCard.dataset.mealId!;
  const selectedMeal = currentMeals.find((meal) => meal.id === mealId);
  if (selectedMeal) {
    loadMealDetails(selectedMeal);
  }
});
// Handler for going back to meals & recipes section
backToMealsBtn.addEventListener("click", () => {
  loadMealsRecipesSection();
});
// Handler for logging a meal to the food log
logMealBtn.addEventListener("click", () => {
  if (!currentViewedMeal || !currentViewedMealPerServing) return;
  openLogFoodModal({
    name: currentViewedMeal.name,
    image: currentViewedMeal.thumbnail,
    source: "meal",
    nutrition: currentViewedMealPerServing,
  });
});
// Function to show a loading spinner in the nutrition panel
function showNutritionLoader() {
  nutritionContainer.innerHTML = `
    <div class="flex flex-col items-center justify-center py-12">
      <div class="w-10 h-10 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin"></div>
      <p class="text-sm text-gray-500 mt-3">Loading nutrition info...</p>
    </div>
  `;
}

// Function to restore the original nutrition panel markup before binding real data
function restoreNutritionTemplate() {
  nutritionContainer.innerHTML = ORIGINAL_NUTRITION_HTML;
}
// End of Meals Section

// Start of Product Scanner Section
// Function to load Product Scanner Section
productScannerLink.addEventListener("click", () => {
  mealsRecipesLink.classList.remove("bg-emerald-50", "text-emerald-700");
  mealsRecipesLink.classList.add("text-gray-600", "hover:bg-gray-50");
  mealsText.classList.remove("font-semibold");
  scannerText.classList.add("font-semibold");
  logText.classList.remove("font-semibold");
  productScannerLink.classList.add("bg-emerald-50", "text-emerald-700");
  productScannerLink.classList.remove("hover:bg-gray-50", "text-gray-600");
  foodLogLink.classList.remove("bg-emerald-50", "text-emerald-700");
  foodLogLink.classList.add("hover:bg-gray-50", "text-gray-600");
  headerTitle.textContent = "Product Scanner";
  headerSubtitle.textContent = "Search packaged foods by name or barcode";
  searchFiltersSection.classList.add("hidden");
  mealCategoriesSection.classList.add("hidden");
  allRecipesSection.classList.add("hidden");
  mealDetailsSection.classList.add("hidden");
  productScannerSection.classList.remove("hidden");
  foodLogSection.classList.add("hidden");
});
productCard.remove();
interface Product {
  barcode: string;
  name: string;
  brand: string;
  image?: string;
  nutritionGrade: string;
  novaGroup?: number;
  nutrients: {
    calories: number;
    fat: number;
    carbs: number;
    protein: number;
    sugar: number;
    fiber: number;
    sodium: number;
  };
}
let currentProducts: Product[] = [];
// Function to fetch products from the API
async function fetchProducts(query: string) {
  try {
    const response = await fetch(
      `https://nutriplan-api.vercel.app/api/products/search?q=${encodeURIComponent(query)}&page=1&limit=24`,
    );
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    console.log(data);
    const productData: Product[] = data.results;
    currentProducts = productData;
    saveProductsToLocalStorage(productData);
    displayProducts(productData, data.pagination.total, query);
  } catch (error) {
    console.error("Error fetching products:", error);
    productsCount.textContent = "Error loading products. Please try again.";
  }
}
productSearchBtn.addEventListener("click", () => {
  const query = productSearchInput.value.trim();
  if (query) {
    fetchProducts(query);
  }
});
// Function to save the product search results to local storage
function saveProductsToLocalStorage(
  products: Product[],
  key: string = "nutriplan-products",
) {
  try {
    localStorage.setItem(key, JSON.stringify(products));
  } catch (error) {
    console.error("Error saving products to local storage:", error);
  }
}
// Function to load the product search results from local storage
function loadProductsFromLocalStorage(
  key: string = "nutriplan-products",
): Product[] {
  try {
    const storedProducts = localStorage.getItem(key);
    return storedProducts ? JSON.parse(storedProducts) : [];
  } catch (error) {
    console.error("Error loading products from local storage:", error);
    return [];
  }
}
// Function to display products in the grid
function displayProducts(
  products: Product[],
  totalCount: number,
  query: string,
) {
  productsGrid.innerHTML = "";
  productsCount.textContent = `Showing ${products.length} products`;
  if (products.length === 0) {
    productsGrid.innerHTML = `<p class="col-span-4 text-center text-gray-500">No products found.</p>`;
    return;
  }
  products.forEach((product) => {
    const newProductCard = productCard.cloneNode(true) as HTMLElement;
    newProductCard.dataset.barcode = product.barcode;
    const img = newProductCard.querySelector("img") as HTMLImageElement;
    img.src = product.image || FALLBACK_PRODUCT_IMAGE;
    img.alt = product.name;
    const nutriBadge = newProductCard.querySelector(
      ".absolute.top-2.left-2",
    ) as HTMLElement;
    if (product.nutritionGrade && product.nutritionGrade !== "unknown") {
      nutriBadge.textContent = `Nutri-Score ${product.nutritionGrade.toUpperCase()}`;
      nutriBadge.className = `absolute top-2 left-2 ${NUTRI_SCORE_COLORS[product.nutritionGrade] ?? "bg-gray-500"} text-white text-xs font-bold px-2 py-1 rounded uppercase`;
    } else {
      nutriBadge.classList.add("hidden");
    }
    const novaBadge = newProductCard.querySelector(
      ".absolute.top-2.right-2",
    ) as HTMLElement;
    if (product.novaGroup) {
      novaBadge.textContent = `${product.novaGroup}`;
      novaBadge.title = `NOVA ${product.novaGroup}`;
      novaBadge.className = `absolute top-2 right-2 bg-red-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center`;
    } else {
      novaBadge.classList.add("hidden");
    }
    const brandElem = newProductCard.querySelector(
      "p.text-xs.text-emerald-600",
    ) as HTMLElement;
    brandElem.textContent = product.brand || "Unknown Brand";
    const nameEl = newProductCard.querySelector("h3") as HTMLElement;
    nameEl.textContent = product.name;
    const metaRow = newProductCard.querySelector(
      ".flex.items-center.gap-3.text-xs.text-gray-500",
    ) as HTMLElement;
    metaRow.innerHTML = `<span><i class="fa-solid fa-fire mr-1"></i>${product.nutrients.calories} kcal/100g</span>`;
    const nutritionCells = newProductCard.querySelectorAll(
      ".grid.grid-cols-4 > div",
    );
    const values = [
      { label: "Protein", value: product.nutrients.protein },
      { label: "Carbs", value: product.nutrients.carbs },
      { label: "Fat", value: product.nutrients.fat },
      { label: "Sugar", value: product.nutrients.sugar },
    ];
    values.forEach((v, i) => {
      const valueEl = nutritionCells[i].querySelector(
        "p:first-child",
      ) as HTMLElement;
      valueEl.textContent = `${v.value.toFixed(1)}g`;
    });
    productsGrid.appendChild(newProductCard);
  });
}
// Function to fetch a single product by barcode
async function fetchProductByBarcode(barcode: string) {
  try {
    const response = await fetch(
      `https://nutriplan-api.vercel.app/api/products/barcode/${encodeURIComponent(barcode)}`,
    );
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    const product: Product = data.result;
    currentProducts = [product];
    saveProductsToLocalStorage(currentProducts);
    displayProducts(currentProducts, 1, barcode);
  } catch (error) {
    console.error("Error fetching product by barcode:", error);
    productsCount.textContent = "No product found for this barcode.";
    productsGrid.innerHTML = `<p class="col-span-4 text-center text-gray-500">No product found for barcode "${barcode}".</p>`;
  }
}
lookupBarcodeBtn.addEventListener("click", () => {
  const barcode = barcodeInput.value.trim();
  if (barcode) {
    fetchProductByBarcode(barcode);
  }
});
// Function to set the active nutri-score filter button style
function setActiveNutriScoreButton(activeButton: HTMLElement) {
  nutriScoreFilters.querySelectorAll(".nutri-score-filter").forEach((btn) => {
    const grade = (btn as HTMLElement).dataset.grade ?? "";
    btn.className = `nutri-score-filter px-4 py-2 rounded-lg text-sm font-bold transition-all ${NUTRI_FILTER_INACTIVE_STYLES[grade]}`;
  });
  const activeGrade = activeButton.dataset.grade ?? "";
  activeButton.className = `nutri-score-filter px-4 py-2 rounded-lg text-sm font-bold transition-all ${NUTRI_FILTER_ACTIVE_STYLES[activeGrade]}`;
}
nutriScoreFilters.addEventListener("click", (e) => {
  const targetButton = (e.target as HTMLElement).closest(
    ".nutri-score-filter",
  ) as HTMLElement | null;
  if (!targetButton) return;
  setActiveNutriScoreButton(targetButton);
  const selectedGrade = targetButton.dataset.grade ?? "";
  if (selectedGrade === "") {
    displayProducts(currentProducts, currentProducts.length, "");
  } else {
    const filteredProducts = currentProducts.filter(
      (product) => product.nutritionGrade === selectedGrade,
    );
    displayProducts(filteredProducts, filteredProducts.length, "");
  }
});
interface ProductCategory {
  id: string;
  name: string;
}
// Function to fetch all product categories and render them as filter buttons
async function fetchProductCategories() {
  try {
    const response = await fetch(
      "https://nutriplan-api.vercel.app/api/products/categories",
    );
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    const categories: ProductCategory[] = data.results;
    displayProductCategories(categories);
  } catch (error) {
    console.error("Error fetching product categories:", error);
  }
}
// Function to render product category filter buttons
function displayProductCategories(categories: ProductCategory[]) {
  productCategoriesContainer.innerHTML = "";
  categories.forEach((category) => {
    const style =
      PRODUCT_CATEGORY_STYLES[category.id] ?? DEFAULT_PRODUCT_CATEGORY_STYLE;
    const button = document.createElement("button");
    button.className = `product-category-btn flex-shrink-0 flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r ${style.gradient} text-white rounded-full text-sm font-bold whitespace-nowrap shadow-sm hover:shadow-md hover:scale-105 transition-all`;
    button.dataset.category = category.id;
    button.innerHTML = `<i class="fa-solid ${style.icon}"></i> ${category.name}`;
    productCategoriesContainer.appendChild(button);
  });
}
// Function to fetch products by category from the API
async function fetchProductsByCategory(categoryId: string) {
  try {
    const response = await fetch(
      `https://nutriplan-api.vercel.app/api/products/category/${encodeURIComponent(categoryId)}`,
    );
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    const productData: Product[] = data.results;
    currentProducts = productData;
    saveProductsToLocalStorage(productData);
    displayProducts(productData, data.pagination.total, categoryId);
  } catch (error) {
    console.error("Error fetching products by category:", error);
    productsCount.textContent = "Error loading products for this category.";
  }
}

// Function to set the active category button style
function setActiveProductCategoryButton(activeButton: HTMLElement) {
  productCategoriesContainer
    .querySelectorAll(".product-category-btn")
    .forEach((btn) => {
      btn.classList.remove("ring-2", "ring-offset-1", "ring-gray-900");
    });
  activeButton.classList.add("ring-2", "ring-offset-1", "ring-gray-900");
}

// Click handler for product category buttons
productCategoriesContainer.addEventListener("click", (e) => {
  const targetButton = (e.target as HTMLElement).closest(
    ".product-category-btn",
  ) as HTMLElement | null;
  if (!targetButton) return;

  setActiveProductCategoryButton(targetButton);
  const categoryId = targetButton.dataset.category!;
  fetchProductsByCategory(categoryId);
});
fetchProductCategories();
let currentViewedProduct: Product | null = null;
type PendingLog = {
  name: string;
  image: string;
  source: "meal" | "product";
  nutrition: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
};
let pendingLog: PendingLog | null = null;
// Function to open and populate the product modal

function openProductModal(product: Product) {
  currentViewedProduct = product;
  modalProductImage.src = product.image || FALLBACK_PRODUCT_IMAGE;
  modalProductImage.alt = product.name;
  modalProductBrand.textContent = product.brand || "Unknown brand";
  modalProductName.textContent = product.name;

  modalProductBadges.innerHTML = "";
  if (product.nutritionGrade && product.nutritionGrade !== "unknown") {
    const grade = product.nutritionGrade;
    const gradeColor = NUTRI_SCORE_COLORS[grade] ?? "bg-gray-500";
    modalProductBadges.innerHTML += `
      <div class="flex items-center gap-2 ${gradeColor.replace("bg-", "bg-").replace("-500", "-100")} px-3 py-1.5 rounded-lg">
        <span class="${gradeColor} text-white font-bold w-6 h-6 rounded flex items-center justify-center text-sm">${grade.toUpperCase()}</span>
        <div>
          <p class="text-xs font-bold text-gray-800 leading-none">Nutri-Score</p>
          <p class="text-xs text-gray-600 leading-none mt-0.5">${NUTRI_GRADE_LABELS[grade] ?? ""}</p>
        </div>
      </div>
    `;
  }
  if (product.novaGroup) {
    modalProductBadges.innerHTML += `
      <div class="flex items-center gap-2 bg-orange-100 px-3 py-1.5 rounded-lg">
        <span class="bg-orange-600 text-white font-bold w-6 h-6 rounded-full flex items-center justify-center text-sm">${product.novaGroup}</span>
        <div>
          <p class="text-xs font-bold text-gray-800 leading-none">NOVA</p>
          <p class="text-xs text-gray-600 leading-none mt-0.5">${NOVA_GROUP_LABELS[product.novaGroup] ?? ""}</p>
        </div>
      </div>
    `;
  }

  modalCalories.textContent = `${Math.round(product.nutrients.calories)}`;

  const macros = [
    {
      value: product.nutrients.protein,
      base: 50,
      valueId: "#modal-protein-value",
      barId: "#modal-protein-bar",
    },
    {
      value: product.nutrients.carbs,
      base: 300,
      valueId: "#modal-carbs-value",
      barId: "#modal-carbs-bar",
    },
    {
      value: product.nutrients.fat,
      base: 65,
      valueId: "#modal-fat-value",
      barId: "#modal-fat-bar",
    },
    {
      value: product.nutrients.sugar,
      base: 50,
      valueId: "#modal-sugar-value",
      barId: "#modal-sugar-bar",
    },
  ];
  macros.forEach((macro) => {
    const valueEl = document.querySelector(macro.valueId) as HTMLElement;
    valueEl.textContent = `${macro.value.toFixed(1)}g`;
    const barEl = document.querySelector(macro.barId) as HTMLElement;
    const percent = Math.min(100, Math.round((macro.value / macro.base) * 100));
    barEl.style.width = `${percent}%`;
  });

  const saturatedFatEl = document.querySelector(
    "#modal-saturated-fat-value",
  ) as HTMLElement;
  saturatedFatEl.textContent = "0.0g"; // ⚠️ not provided by the API — see note below

  const fiberEl = document.querySelector("#modal-fiber-value") as HTMLElement;
  fiberEl.textContent = `${product.nutrients.fiber.toFixed(1)}g`;

  const saltEl = document.querySelector("#modal-salt-value") as HTMLElement;
  const saltFromSodium = product.nutrients.sodium * 2.5; // standard sodium→salt conversion
  saltEl.textContent = `${saltFromSodium.toFixed(2)}g`;

  modalLogFoodBtn.dataset.barcode = product.barcode;

  productModal.classList.remove("hidden");
  productModal.classList.add("flex");
}
function updateLogModalNutrition() {
  if (!pendingLog) return;
  const servings = Number(logModalServings.value) || 1;
  logModalCalories.textContent = `${Math.round(pendingLog.nutrition.calories * servings)}`;
  logModalProtein.textContent = `${(pendingLog.nutrition.protein * servings).toFixed(1)}g`;
  logModalCarbs.textContent = `${(pendingLog.nutrition.carbs * servings).toFixed(1)}g`;
  logModalFat.textContent = `${(pendingLog.nutrition.fat * servings).toFixed(1)}g`;
}

function openLogFoodModal(log: PendingLog) {
  pendingLog = log;
  logModalImage.src = log.image;
  logModalImage.alt = log.name;
  logModalName.textContent = log.name;
  logModalServings.value = "1";
  updateLogModalNutrition();
  logFoodModal.classList.remove("hidden");
  logFoodModal.classList.add("flex");
}

function closeLogFoodModal() {
  logFoodModal.classList.add("hidden");
  logFoodModal.classList.remove("flex");
  pendingLog = null;
}

// Handler for logging a product to the food log from the product modal
modalLogFoodBtn.addEventListener("click", () => {
  if (!currentViewedProduct) return;
  closeProductModal();
  openLogFoodModal({
    name: currentViewedProduct.name,
    image: currentViewedProduct.image || FALLBACK_PRODUCT_IMAGE,
    source: "product",
    nutrition: currentViewedProduct.nutrients,
  });
});

logModalServings.addEventListener("input", updateLogModalNutrition);
decreaseLogServings.addEventListener("click", () => {
  logModalServings.value = `${Math.max(0.5, (Number(logModalServings.value) || 1) - 0.5)}`;
  updateLogModalNutrition();
});
increaseLogServings.addEventListener("click", () => {
  logModalServings.value = `${Math.min(10, (Number(logModalServings.value) || 1) + 0.5)}`;
  updateLogModalNutrition();
});
cancelLogFoodBtn.addEventListener("click", closeLogFoodModal);
logFoodModal.addEventListener("click", (event) => {
  if (event.target === logFoodModal) closeLogFoodModal();
});
confirmLogFoodBtn.addEventListener("click", () => {
  if (!pendingLog) return;
  const loggedName = pendingLog.name;
  const loggedSource = pendingLog.source;
  const servings = Number(logModalServings.value) || 1;
  addLoggedItem({
    name: loggedName,
    image: pendingLog.image,
    source: pendingLog.source,
    calories: pendingLog.nutrition.calories * servings,
    protein: pendingLog.nutrition.protein * servings,
    carbs: pendingLog.nutrition.carbs * servings,
    fat: pendingLog.nutrition.fat * servings,
  });
  closeLogFoodModal();
  Swal.fire({
    icon: "success",
    title: loggedSource === "meal" ? "Meal logged!" : "Food logged!",
    text: `${loggedName} was added to your food log.`,
    confirmButtonColor: "#2563eb",
    timer: 2000,
    showConfirmButton: false,
  });
});
// Function to close the product modal
function closeProductModal() {
  productModal.classList.add("hidden");
  productModal.classList.remove("flex");
}

closeProductModalBtn.addEventListener("click", closeProductModal);
closeProductModalSecondaryBtn.addEventListener("click", closeProductModal);

// Close when clicking the dark overlay itself (not the modal content)
productModal.addEventListener("click", (e) => {
  if (e.target === productModal) {
    closeProductModal();
  }
});

// Click handler for product cards to open the modal
productsGrid.addEventListener("click", (e) => {
  const targetCard = (e.target as HTMLElement).closest(
    ".product-card",
  ) as HTMLElement | null;
  if (!targetCard) return;
  const barcode = targetCard.dataset.barcode!;
  const selectedProduct = currentProducts.find((p) => p.barcode === barcode);
  if (selectedProduct) {
    openProductModal(selectedProduct);
  }
});
// End of Product Scanner Section

// Start of Food Log Section
// Function to load Food Log Section
foodLogLink.addEventListener("click", () => {
  mealsRecipesLink.classList.remove("bg-emerald-50", "text-emerald-700");
  mealsRecipesLink.classList.add("text-gray-600", "hover:bg-gray-50");
  productScannerLink.classList.remove("bg-emerald-50", "text-emerald-700");
  productScannerLink.classList.add("hover:bg-gray-50", "text-gray-600");
  foodLogLink.classList.add("bg-emerald-50", "text-emerald-700");
  foodLogLink.classList.remove("hover:bg-gray-50", "text-gray-600");
  logText.classList.add("font-semibold");
  mealsText.classList.remove("font-semibold");
  scannerText.classList.remove("font-semibold");
  headerTitle.textContent = "Food Log";
  headerSubtitle.textContent = "Track your daily nutrition and food intake";
  searchFiltersSection.classList.add("hidden");
  mealCategoriesSection.classList.add("hidden");
  allRecipesSection.classList.add("hidden");
  mealDetailsSection.classList.add("hidden");
  productScannerSection.classList.add("hidden");
  foodLogSection.classList.remove("hidden");
});
interface LoggedItem {
  id: string; // unique per log entry, not the meal/product's own id
  name: string;
  image: string;
  source: "meal" | "product";
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  loggedAt: string;
}
let loggedItems: LoggedItem[] = [];

// Function to save the food log to localStorage
function saveFoodLogToLocalStorage() {
  try {
    localStorage.setItem("nutriplan-foodlog", JSON.stringify(loggedItems));
  } catch (error) {
    console.error("Error saving food log to localStorage:", error);
  }
}

// Function to load the food log from localStorage
function loadFoodLogFromLocalStorage(): LoggedItem[] {
  try {
    const stored = localStorage.getItem("nutriplan-foodlog");
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error("Error loading food log from localStorage:", error);
    return [];
  }
}

// Function to check if a logged item's timestamp falls on today's date
function isLoggedToday(isoTimestamp: string): boolean {
  const loggedDate = new Date(isoTimestamp);
  const now = new Date();
  return (
    loggedDate.getFullYear() === now.getFullYear() &&
    loggedDate.getMonth() === now.getMonth() &&
    loggedDate.getDate() === now.getDate()
  );
}

// Function to add a new item to the food log
function addLoggedItem(item: Omit<LoggedItem, "id" | "loggedAt">) {
  const newItem: LoggedItem = {
    ...item,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    loggedAt: new Date().toISOString(),
  };
  loggedItems.push(newItem);
  saveFoodLogToLocalStorage();
  renderFoodLog();
}

// Function to remove a single logged item
function removeLoggedItem(id: string) {
  loggedItems = loggedItems.filter((item) => item.id !== id);
  saveFoodLogToLocalStorage();
  renderFoodLog();
}

function getLocalDateKey(date: Date): string {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}

function renderWeeklyOverview() {
  const today = new Date();
  const days = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(today);
    date.setHours(0, 0, 0, 0);
    date.setDate(today.getDate() - (6 - index));
    return date;
  });
  const weeklyTotals = new Map<string, { calories: number; items: number }>();

  days.forEach((date) =>
    weeklyTotals.set(getLocalDateKey(date), { calories: 0, items: 0 }),
  );
  loggedItems.forEach((item) => {
    const totals = weeklyTotals.get(getLocalDateKey(new Date(item.loggedAt)));
    if (!totals) return;
    totals.calories += Number(item.calories) || 0;
    totals.items += 1;
  });

  weeklyChart.innerHTML = days
    .map((date) => {
      const totals = weeklyTotals.get(getLocalDateKey(date))!;
      const isToday = getLocalDateKey(date) === getLocalDateKey(today);
      const dayClass = isToday ? "bg-indigo-100 rounded-xl" : "";
      const caloriesClass =
        totals.items > 0 ? "text-emerald-600" : "text-gray-300";
      const itemLabel = totals.items === 1 ? "item" : "items";

      return `
        <div class="text-center ${dayClass} p-2">
          <p class="text-xs text-gray-500 mb-1">${date.toLocaleDateString(undefined, { weekday: "short" })}</p>
          <p class="text-sm font-medium text-gray-900">${date.getDate()}</p>
          <div class="mt-2 ${caloriesClass}">
            <p class="text-lg font-bold">${Math.round(totals.calories)}</p>
            <p class="text-xs">kcal</p>
          </div>
          ${totals.items > 0 ? `<p class="text-xs text-gray-400 mt-1">${totals.items} ${itemLabel}</p>` : ""}
        </div>
      `;
    })
    .join("");
}

// Function to render the food log UI: header date, progress bars, and item list
function renderFoodLog() {
  foodlogDateEl.textContent = new Date().toLocaleDateString(undefined, {
    weekday: "long",
    month: "short",
    day: "numeric",
  });

  const todaysItems = loggedItems.filter((item) =>
    isLoggedToday(item.loggedAt),
  );

  const totals = todaysItems.reduce(
    (acc, item) => ({
      calories: acc.calories + item.calories,
      protein: acc.protein + item.protein,
      carbs: acc.carbs + item.carbs,
      fat: acc.fat + item.fat,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 },
  );

  foodlogCaloriesText.textContent = `${Math.round(totals.calories)} / ${DAILY_GOALS.calories} kcal`;
  foodlogCaloriesBar.style.width = `${Math.min(100, (totals.calories / DAILY_GOALS.calories) * 100)}%`;

  foodlogProteinText.textContent = `${Math.round(totals.protein)} / ${DAILY_GOALS.protein} g`;
  foodlogProteinBar.style.width = `${Math.min(100, (totals.protein / DAILY_GOALS.protein) * 100)}%`;

  foodlogCarbsText.textContent = `${Math.round(totals.carbs)} / ${DAILY_GOALS.carbs} g`;
  foodlogCarbsBar.style.width = `${Math.min(100, (totals.carbs / DAILY_GOALS.carbs) * 100)}%`;

  foodlogFatText.textContent = `${Math.round(totals.fat)} / ${DAILY_GOALS.fat} g`;
  foodlogFatBar.style.width = `${Math.min(100, (totals.fat / DAILY_GOALS.fat) * 100)}%`;
  renderWeeklyOverview();

  foodlogItemsCount.textContent = `Logged Items (${todaysItems.length})`;
  clearFoodlogBtn.style.display =
    todaysItems.length > 0 ? "inline-block" : "none";

  loggedItemsList.innerHTML = "";
  if (todaysItems.length === 0) {
    loggedItemsList.innerHTML = `
      <div class="text-center py-8 text-gray-500">
        <i class="fa-solid fa-utensils text-4xl mb-3 text-gray-300"></i>
        <p class="font-medium">No meals logged today</p>
        <p class="text-sm">Add meals from the Meals page or scan products</p>
      </div>
    `;
    return;
  }

  todaysItems.forEach((item) => {
    const row = document.createElement("div");
    row.className = "flex items-center gap-3 p-3 bg-gray-50 rounded-xl";
    row.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="w-12 h-12 rounded-lg object-cover flex-shrink-0" />
      <div class="flex-1">
        <p class="font-semibold text-gray-900 text-sm">${item.name}</p>
        <p class="text-xs text-gray-500">${Math.round(item.calories)} kcal · ${item.protein.toFixed(1)}g protein · ${item.carbs.toFixed(1)}g carbs · ${item.fat.toFixed(1)}g fat</p>
      </div>
      <button class="remove-logged-item-btn text-gray-400 hover:text-red-500 px-2" data-log-id="${item.id}">
        <i class="fa-solid fa-xmark"></i>
      </button>
    `;
    loggedItemsList.appendChild(row);
  });
}

// Delegate remove-item clicks
loggedItemsList.addEventListener("click", (e) => {
  const btn = (e.target as HTMLElement).closest(
    ".remove-logged-item-btn",
  ) as HTMLElement | null;
  if (!btn) return;
  removeLoggedItem(btn.dataset.logId!);
});

clearFoodlogBtn.addEventListener("click", () => {
  loggedItems = loggedItems.filter((item) => !isLoggedToday(item.loggedAt));
  saveFoodLogToLocalStorage();
  renderFoodLog();
});

// Load persisted log on startup
loggedItems = loadFoodLogFromLocalStorage();
renderFoodLog();
