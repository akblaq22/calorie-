const foodClasses = [
  {
    name: 'Fruits',
    description: 'Fresh fruits with natural sugars, vitamins, and fiber.',
    samples: ['apple', 'banana', 'orange', 'mango', 'berries'],
    calories: 60,
    carbs: 15,
    protein: 1,
    fat: 0.3,
  },
  {
    name: 'Vegetables',
    description: 'Low-calorie vegetables rich in fiber and micronutrients.',
    samples: ['broccoli', 'spinach', 'carrot', 'tomato', 'pepper'],
    calories: 35,
    carbs: 7,
    protein: 2,
    fat: 0.2,
  },
  {
    name: 'Grains',
    description: 'Whole and refined grains providing energy and carbs.',
    samples: ['rice', 'bread', 'oats', 'pasta', 'quinoa'],
    calories: 120,
    carbs: 22,
    protein: 4,
    fat: 1.5,
  },
  {
    name: 'Legumes',
    description: 'Beans and lentils rich in plant protein and fiber.',
    samples: ['beans', 'lentils', 'chickpeas', 'peas', 'soybeans'],
    calories: 110,
    carbs: 20,
    protein: 7,
    fat: 1.5,
  },
  {
    name: 'Roots & Tubers',
    description: 'Starchy roots and tubers that provide sustained energy.',
    samples: ['yam', 'potato', 'sweet potato', 'cassava', 'beet'],
    calories: 90,
    carbs: 21,
    protein: 1.5,
    fat: 0.1,
  },
  {
    name: 'Dairy',
    description: 'Milk, cheese, and yogurt with calcium and protein.',
    samples: ['milk', 'cheese', 'yogurt', 'cottage cheese', 'kefir'],
    calories: 150,
    carbs: 12,
    protein: 8,
    fat: 8,
  },
  {
    name: 'Protein',
    description: 'Lean meats, poultry, fish, eggs, and plant proteins.',
    samples: ['chicken', 'salmon', 'tofu', 'egg', 'turkey'],
    calories: 180,
    carbs: 0,
    protein: 28,
    fat: 6,
  },
  {
    name: 'Snacks',
    description: 'Energy-dense snack foods and treats.',
    samples: ['chips', 'cookies', 'nuts', 'granola', 'chocolate'],
    calories: 250,
    carbs: 27,
    protein: 4,
    fat: 14,
  },
  {
    name: 'Beverages',
    description: 'Drinks ranging from water to sweetened beverages.',
    samples: ['water', 'juice', 'soda', 'coffee', 'tea'],
    calories: 100,
    carbs: 24,
    protein: 0,
    fat: 0,
  },
];

const categoryGrid = document.getElementById('categoryGrid');
const categorySelect = document.getElementById('categorySelect');
const detailTitle = document.getElementById('detailTitle');
const detailDescription = document.getElementById('detailDescription');
const detailSamples = document.getElementById('detailSamples');
const detailCalories = document.getElementById('detailCalories');
const detailCarbs = document.getElementById('detailCarbs');
const detailProtein = document.getElementById('detailProtein');
const detailFat = document.getElementById('detailFat');
const searchFood = document.getElementById('searchFood');
const searchButton = document.getElementById('searchButton');
const estimateForm = document.getElementById('estimateForm');
const servingsInput = document.getElementById('servingsInput');
const estimateCalories = document.getElementById('estimateCalories');
const estimateMacros = document.getElementById('estimateMacros');

function formatNumber(value) {
  return Number(value.toFixed(1));
}

function renderCategoryCards() {
  categoryGrid.innerHTML = '';

  foodClasses.forEach((foodClass, index) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.dataset.index = index;
    card.className = 'card';
    card.innerHTML = `
      <h3 class="card-title">${foodClass.name}</h3>
      <p class="card-meta">${foodClass.description}</p>
      <p class="card-meta"><strong>${foodClass.calories} kcal</strong> per serving</p>
    `;
    card.addEventListener('click', () => setActiveCategory(index));
    categoryGrid.appendChild(card);
  });
}

function populateSelect() {
  categorySelect.innerHTML = foodClasses
    .map((foodClass, index) => `<option value="${index}">${foodClass.name}</option>`)
    .join('');
}

function setDetailPanel(selected) {
  detailTitle.textContent = selected.name;
  detailDescription.textContent = selected.description;
  detailSamples.textContent = `Common examples: ${selected.samples.join(', ')}`;
  detailCalories.textContent = `${selected.calories} kcal`;
  detailCarbs.textContent = `${selected.carbs} g`;
  detailProtein.textContent = `${selected.protein} g`;
  detailFat.textContent = `${selected.fat} g`;
}

function setActiveCategory(index) {
  const selected = foodClasses[index];
  const cards = categoryGrid.querySelectorAll('.card');

  cards.forEach((card) => {
    card.classList.toggle('active', Number(card.dataset.index) === index);
  });

  categorySelect.value = index;
  setDetailPanel(selected);
  updateEstimate();
}

function updateEstimate() {
  const index = Number(categorySelect.value);
  const servings = Math.max(0.25, Number(servingsInput.value));
  const selected = foodClasses[index];

  const calories = formatNumber(selected.calories * servings);
  const carbs = formatNumber(selected.carbs * servings);
  const protein = formatNumber(selected.protein * servings);
  const fat = formatNumber(selected.fat * servings);

  estimateCalories.textContent = `${calories} kcal`;
  estimateMacros.textContent = `Carbs ${carbs} g | Protein ${protein} g | Fat ${fat} g`;
}

function showNoResults() {
  detailTitle.textContent = 'No matches found';
  detailDescription.textContent = 'Try another keyword such as fruits, chicken, rice, beans, yam, or egg.';
  detailSamples.textContent = '';
  detailCalories.textContent = '-- kcal';
  detailCarbs.textContent = '-- g';
  detailProtein.textContent = '-- g';
  detailFat.textContent = '-- g';
}

function applySearch(query) {
  const normalized = query.trim().toLowerCase();
  let foundIndex = -1;

  categoryGrid.querySelectorAll('.card').forEach((card) => {
    const index = Number(card.dataset.index);
    const foodClass = foodClasses[index];
    const searchableText = `${foodClass.name} ${foodClass.description} ${foodClass.samples.join(' ')}`.toLowerCase();
    const isMatch = normalized === '' || searchableText.includes(normalized);

    card.hidden = !isMatch;
    if (isMatch && foundIndex < 0) {
      foundIndex = index;
    }
  });

  if (foundIndex >= 0) {
    setActiveCategory(foundIndex);
  } else {
    showNoResults();
  }
}

estimateForm.addEventListener('submit', (event) => {
  event.preventDefault();
  updateEstimate();
});

searchButton.addEventListener('click', () => {
  applySearch(searchFood.value);
});

searchFood.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    event.preventDefault();
    applySearch(searchFood.value);
  }
});

categorySelect.addEventListener('change', updateEstimate);
servingsInput.addEventListener('input', updateEstimate);

renderCategoryCards();
populateSelect();
setActiveCategory(0);
