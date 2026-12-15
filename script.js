
const foodForm = document.getElementById("foodForm");
const foodName = document.getElementById("foodName");
const caloriesInput = document.getElementById("calories");
const foodList = document.getElementById("foodList");
const totalCalories = document.getElementById("totalCalories");
const resetBtn = document.getElementById("resetBtn");
const emptyMessage = document.getElementById("emptyMessage");
const fetchFoodsBtn = document.getElementById("fetchFoods");



// Use a separate record for each day.
const Today = new Date().toLocaleDateString("en-CA");
const storageKey = `calorieFoods-${Today}`;

// Get saved food records or start with an empty array.
let foods = JSON.parse(localStorage.getItem(storageKey)) || [];


const saveFoods = () => {
    localStorage.setItem(storageKey, JSON.stringify(foods));
};


const calculateTotal = () => {

    const total = foods.reduce((sum, food) => {
        return sum + food.calories;
    }, 0);

    totalCalories.textContent = total;
};


const displayFoods = () => {

    foodList.innerHTML = "";

    // Show message if there are no foods.
    emptyMessage.style.display =
        foods.length === 0 ? "block" : "none";

    foods.forEach((food) => {

        const li = document.createElement("li");

        li.className =
            "food-item flex justify-between items-center bg-gray-100 p-3 rounded-lg";

        const foodDetails = document.createElement("span");

        foodDetails.textContent =
            `${food.name} - ${food.calories}`;

        const removeButton = document.createElement("button");

        removeButton.textContent = "Remove";

        removeButton.className =
            "remove-btn bg-red-500 text-white px-3 py-2 rounded-lg hover:bg-red-600";

        // Remove individual food item.
        removeButton.addEventListener("click", () => {
            removeFood(food.id);
        });

        li.appendChild(foodDetails);
        li.appendChild(removeButton);

        foodList.appendChild(li);
    });

    calculateTotal();
};


// ===================================
// 6. ADD FOOD ITEMS
// ===================================

const addFood = (name, calories) => {

    const newFood = {
        id: Date.now() + Math.random(),
        name: name,
        calories: calories
    };

    foods.push(newFood);

    saveFoods();

    displayFoods();
};


// ===================================
// 7. HANDLE FORM SUBMISSION
// ===================================

foodForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const name = foodName.value.trim();
    const calories = Number(caloriesInput.value);

    // Validate user input.
    if (name === "" || !Number.isInteger(calories) || calories <= 0) {
        alert("Please enter a valid food name and positive whole number of calories.");
        return;
    }

    addFood(name, calories);

    // Clear the form after adding food.
    foodForm.reset();
});


const removeFood = (id) => {

    foods = foods.filter((food) => food.id !== id);

    saveFoods();

    displayFoods();
};


resetBtn.addEventListener("click", () => {

    const confirmReset = confirm(
        "Are you sure you want to clear all food records for today?"
    );

    if (confirmReset) {

        foods = [];

        saveFoods();

        displayFoods();
    }
});

