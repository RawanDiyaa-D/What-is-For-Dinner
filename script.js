let button = document.querySelector(".food-section__refresh-btn");
let rateNumber = document.querySelector(".rate-number");
let reviewsNumber = document.querySelector(".reviews-number");
let statValue = document.querySelectorAll(".food-section__stat-value");
let tagLevel = document.querySelector(".food-section__tag-Level");
let tagCountry = document.querySelector(".food-section__tag-Country");
let title = document.querySelector(".food-section__title");
let description = document.querySelector(".food-section__description");
let stepNumber = document.querySelectorAll(".food-section__step-number");
let ingredientsListText = document.querySelector(
  ".food-section__ingredients-list"
);
let instructionsListText = document.querySelector(
  ".food-section__instructions-list"
);
let nutritionValue = document.querySelectorAll(
  ".food-section__nutrition-value"
);
let activeList = document.querySelector(".food-section__tab-item--active");
let tipText = document.querySelector(".food-section__tips-list");
let image = document.querySelector(".food-section-image");
let warning = document.querySelector(".warning");

let navList = document.querySelector(".list-icon")
let dropList = document.querySelector(".drop-list")

let HoneyGarlicSalmon = {
  rateNumber: "4.9",
  reviewsNumber: "(187 reviews)",
  statValue: ["10 min", "15 min", "2 people"],
  tagLevel: "Easy",
  tagCountry: "Seafood",
  title: "Honey Garlic Salmon",
  description: "Pan-seared salmon with a sweet and savory glaze",
  ingredientsListText: [
    "2 salmon fillets (6oz each)",
    "3 tablespoons honey",
    "2 tablespoons soy sauce",
    "4 cloves garlic, minced",
    "1 tablespoon olive oil",
    "1 teaspoon fresh ginger, grated",
    "Sesame seeds for garnish",
    "Green onions, sliced",
  ],

  instructionsListText: [
    "Pat salmon fillets dry with paper towels. Season with salt and pepper.",
    "In a small bowl, whisk together honey, soy sauce, minced garlic, and grated ginger.",
    "Heat olive oil in a large skillet over medium-high heat.",
    "Place salmon fillets skin-side up in the pan. Cook for 4-5 minutes until golden.",
    "Flip salmon and pour honey garlic sauce over the top. Cook for another 4-5 minutes.",
    "Garnish with sesame seeds and sliced green onions. Serve with steamed vegetables or rice.",
  ],

  nutritionValue: ["380 kcal", "35g", "28g", "14g", "0g", "720mg"],

  tipText: [
    "Don't overcook salmon - it should be slightly pink in the center",
    "Use wild-caught salmon for best flavor and nutrition",
    "Let the sauce caramelize slightly for deeper flavor",
    "Pair with steamed broccoli or asparagus for a complete meal",
  ],
  image: "images/photo-1467003909585-2f8a72700288.avif",
};

let BeefTacos = {
  rateNumber: "4.6",
  reviewsNumber: "(278 reviews)",
  statValue: ["15 min", "20 min", "4 people"],
  tagLevel: "Easy",
  tagCountry: "American",
  title: "Beef Tacos",
  description: "Flavorful Mexican tacos with seasoned ground beef",
  ingredientsListText: [
    "500g ground beef",
    "8 taco shells",
    "1 onion, diced",
    "2 tablespoons taco seasoning",
    "Shredded lettuce",
    "Diced tomatoes",
    "Shredded cheddar cheese",
    "Sour cream",
    "Salsa",
  ],

  instructionsListText: [
    "Add diced onion and cook until softened, about 5 minutes.",
    "Stir in taco seasoning and 1/2 cup water. Simmer for 10 minutes.",
    "Warm taco shells according to package directions.",
    "Fill each shell with seasoned beef.",
    "Flip salmon and pour honey garlic sauce over the top. Cook for another 4-5 minutes.",
    "Top with lettuce, tomatoes, cheese, sour cream, and salsa. Serve immediately.",
  ],

  nutritionValue: ["420 kcal", "26g", "32g", "20g", "4g", "780mg"],

  tipText: [
    "Drain excess fat from beef for healthier tacos",
    "Warm shells in oven for better texture",
    "Prepare all toppings before cooking beef",
    "Use ground turkey for a lighter option",
  ],
  image: "images/photo-1565299585323-38d6b0865b47.jpeg",
};

let MargheritaPizza = {
  rateNumber: "4.9",
  reviewsNumber: "(512 reviews)",
  statValue: ["90 min", "12 min", "3 people"],
  tagLevel: "Intermediate",
  tagCountry: "American",
  title: "Margherita Pizza",
  description: "Classic Italian pizza with fresh mozzarella and basil",
  ingredientsListText: [
    "300g pizza dough",
    "200g crushed tomatoes",
    "250g fresh mozzarella",
    "Fresh basil leaves",
    "2 tablespoons olive oil",
    "2 cloves garlic, minced",
    "Salt and pepper to taste",
    "Parmesan cheese for topping",
  ],

  instructionsListText: [
    "Let pizza dough come to room temperature and rest for 1 hour.",
    "Preheat oven to maximum temperature (usually 250°C/480°F).",
    "Mix crushed tomatoes with olive oil, garlic, salt, and pepper for the sauce.",
    "Roll out dough on a floured surface to desired thickness.",
    "Spread tomato sauce, add torn mozzarella pieces, and drizzle with olive oil.",
    "Bake for 10-12 minutes until crust is golden. Top with fresh basil and parmesan.",
  ],

  nutritionValue: ["580 kcal", "24g", "68g", "22g", "4g", "920mg"],

  tipText: [
    "Use a pizza stone for crispier crust",
    "Don't overload with toppings - less is more",
    "Add basil after baking to keep it fresh",
    "Let dough rest properly for best texture",
  ],
  image: "images/photo-1574071318508-1cdbab80d002.avif",
};

let GrilledSteak = {
  rateNumber: "4.8",
  reviewsNumber: "(340 reviews)",
  statValue: ["10 min", "55 min", "5 people"],
  tagLevel: "Hard",
  tagCountry: "American",
  title: "Juicy Ribeye Steak",
  description: "Perfectly seared ribeye steak with garlic butter and rosemary",
  ingredientsListText: [
    "2 Ribeye steaks (thick cut)",
    "4 cloves garlic, smashed",
    "3 sprigs fresh rosemary",
    "3 tablespoons butter",
    "Salt and freshly ground black pepper",
    "2 tablespoons olive oil",
    "Thyme sprigs (optional)",
  ],
  instructionsListText: [
    "Take steaks out of fridge 30 mins before cooking.",
    "Pat dry and season generously with salt and pepper.",
    "Heat cast iron skillet over high heat with olive oil.",
    "Sear steaks for 3-4 minutes per side.",
    "Add butter, garlic, and rosemary; baste the steak.",
    "Let rest for 5-10 minutes before slicing.",
  ],
  nutritionValue: ["650 kcal", "45g", "0g", "52g", "0g", "120mg"],
  tipText: [
    "Don't crowd the pan to ensure a good sear",
    "Use a meat thermometer for perfect doneness",
    "Resting is crucial for juicy meat",
    "Cut against the grain for tenderness",
  ],
  image: "images/photo-1529692236671-f1f6cf9683ba.jpeg",
};

let SpaghettiCarbonara = {
  rateNumber: "4.7",
  reviewsNumber: "(850 reviews)",
  statValue: ["15 min", "15 min", "4 people"],
  tagLevel: "Intermediate",
  tagCountry: "Italian",
  title: "Classic Carbonara",
  description: "Authentic Roman pasta with eggs, hard cheese, and pepper",
  ingredientsListText: [
    "400g spaghetti",
    "150g pancetta or guanciale, cubed",
    "4 large eggs",
    "100g Pecorino Romano cheese",
    "100g Parmesan cheese",
    "Freshly ground black pepper",
    "Salt for pasta water",
  ],
  instructionsListText: [
    "Boil pasta in salted water until al dente.",
    "Fry pancetta in a pan until crispy and golden.",
    "Whisk eggs and grated cheese together in a bowl.",
    "Drain pasta, reserving some cooking water.",
    "Toss hot pasta with pancetta fat, remove from heat.",
    "Mix in egg mixture quickly to create creamy sauce.",
  ],
  nutritionValue: ["520 kcal", "28g", "60g", "25g", "2g", "800mg"],
  tipText: [
    "Never add cream – the creaminess comes from eggs",
    "Mix off heat to avoid scrambling the eggs",
    "Use pasta water to adjust sauce consistency",
    "Lots of black pepper is key",
  ],
  image: "images/photo-1612874742237-6526221588e3.jpeg",
};

let BeefLasagna = {
  rateNumber: "4.9",
  reviewsNumber: "(1020 reviews)",
  statValue: ["30 min", "45 min", "6 people"],
  tagLevel: "Hard",
  tagCountry: "Italian",
  title: "Homemade Beef Lasagna",
  description: "Layered pasta with rich meat sauce and creamy béchamel",
  ingredientsListText: [
    "12 lasagna sheets",
    "500g ground beef",
    "700ml marinara sauce",
    "400g ricotta cheese",
    "500g mozzarella cheese, shredded",
    "1 egg",
    "Fresh parsley",
    "Parmesan cheese",
  ],
  instructionsListText: [
    "Cook meat sauce with onions and garlic.",
    "Mix ricotta with egg, parsley, and parmesan.",
    "Layer noodles, ricotta, sauce, and mozzarella in dish.",
    "Repeat layers ending with mozzarella on top.",
    "Bake covered at 375°F (190°C) for 25 mins.",
    "Remove foil and bake 20 mins more until bubbly.",
  ],
  nutritionValue: ["600 kcal", "35g", "45g", "30g", "3g", "950mg"],
  tipText: [
    "Let it rest 15 mins before cutting",
    "Use no-boil noodles to save time",
    "Don't skimp on the sauce",
    "Broil for last 2 mins for crispy top",
  ],
  image: "images/photo-1574894709920-11b28e7367e3.jpeg",
};

let TomatoSoup = {
  rateNumber: "4.5",
  reviewsNumber: "(215 reviews)",
  statValue: ["10 min", "20 min", "5 people"],
  tagLevel: "Easy",
  tagCountry: "French",
  title: "Roasted Tomato Soup",
  description: "Creamy and comforting soup topped with seeds and herbs",
  ingredientsListText: [
    "1kg fresh tomatoes, halved",
    "1 onion, chopped",
    "4 cloves garlic",
    "500ml vegetable broth",
    "1/2 cup heavy cream (optional)",
    "Fresh basil leaves",
    "Pumpkin seeds for garnish",
    "Olive oil",
  ],
  instructionsListText: [
    "Roast tomatoes and garlic in oven for 30 mins.",
    "Sauté onions in a pot until soft.",
    "Add roasted tomatoes, garlic, and broth; simmer.",
    "Blend until smooth using an immersion blender.",
    "Stir in cream if using and season.",
    "Serve hot garnished with seeds.",
  ],
  nutritionValue: ["280 kcal", "8g", "30g", "14g", "6g", "400mg"],
  tipText: [
    "Roasting tomatoes brings out sweetness",
    "Serve with grilled cheese",
    "Use coconut milk for vegan version",
    "Strain for extra smooth texture",
  ],
  image: "images/photo-1547592166-23ac45744acd.jpeg",
};

let VeggieChowMein = {
  rateNumber: "4.6",
  reviewsNumber: "(430 reviews)",
  statValue: ["15 min", "50 min", "2 people"],
  tagLevel: "Easy",
  tagCountry: "Chinese",
  title: "Vegetable Chow Mein",
  description: "Stir-fried noodles with crunchy vegetables and savory sauce",
  ingredientsListText: [
    "200g egg noodles",
    "1 carrot, julienne",
    "1 cup cabbage, shredded",
    "2 green onions, sliced",
    "2 tbsp soy sauce",
    "1 tbsp oyster sauce",
    "1 tsp sesame oil",
    "1 clove garlic, minced",
  ],
  instructionsListText: [
    "Cook noodles, drain and rinse with cold water.",
    "Mix soy sauce, oyster sauce, and sesame oil.",
    "Stir-fry garlic and vegetables in a wok.",
    "Add noodles and sauce to the wok.",
    "Toss on high heat until combined.",
    "Garnish with green onions.",
  ],
  nutritionValue: ["350 kcal", "10g", "65g", "8g", "5g", "900mg"],
  tipText: [
    "Prep all veggies before cooking",
    "Use high heat for flavor",
    "Don't overcook the noodles",
    "Add protein if desired",
  ],
  image: "images/photo-1585032226651-759b368d7246.jpeg",
};

let ChickenFriedRice = {
  rateNumber: "4.7",
  reviewsNumber: "(600 reviews)",
  statValue: ["10 min", "15 min", "3 people"],
  tagLevel: "Easy",
  tagCountry: "Asian",
  title: "Classic Fried Rice",
  description: "Best way to use leftover rice with veggies and eggs",
  ingredientsListText: [
    "3 cups cooked rice (chilled)",
    "2 eggs, beaten",
    "1 cup frozen peas and carrots",
    "2 tbsp soy sauce",
    "1 tbsp butter or oil",
    "1 tsp garlic powder",
    "Green onions for garnish",
    "Chicken breast (optional)",
  ],
  instructionsListText: [
    "Scramble eggs in a pan and set aside.",
    "Sauté veggies until cooked.",
    "Add butter and cold rice, breaking up clumps.",
    "Pour soy sauce over rice and stir-fry.",
    "Mix in the cooked eggs.",
    "Serve hot with green onions.",
  ],
  nutritionValue: ["400 kcal", "15g", "55g", "12g", "3g", "600mg"],
  tipText: [
    "Use day-old cold rice for best texture",
    "Butter adds richness",
    "Don't add too much sauce",
    "Customize with any veggies",
  ],
  image: "images/photo-1603133872878-684f208fb84b.jpeg",
};

let FreshBaguetteSandwich = {
  rateNumber: "4.4",
  reviewsNumber: "(120 reviews)",
  statValue: ["30 min", "30 min", "5 person"],
  tagLevel: "Easy",
  tagCountry: "French",
  title: "Turkey Club Baguette",
  description:
    "Crispy baguette filled with fresh greens, cheese, and deli meat",
  ingredientsListText: [
    "1/2 French baguette",
    "4 slices turkey breast",
    "2 slices Swiss cheese",
    "Fresh lettuce leaves",
    "Cherry tomatoes, halved",
    "1 tbsp mayonnaise",
    "1 tsp Dijon mustard",
    "Olive oil drizzle",
  ],
  instructionsListText: [
    "Slice the baguette lengthwise.",
    "Spread mayonnaise and mustard.",
    "Layer cheese, turkey, tomato, and lettuce.",
    "Drizzle with olive oil and salt.",
    "Close sandwich and press slightly.",
    "Serve with chips.",
  ],
  nutritionValue: ["450 kcal", "25g", "50g", "18g", "4g", "850mg"],
  tipText: [
    "Toast bread for crunch",
    "Season tomatoes with salt",
    "Use fresh quality bread",
    "Wrap tightly for lunch",
  ],
  image: "images/photo-1509722747041-616f39b57569.jpeg",
};

let CaesarSalad = {
  rateNumber: "4.8",
  reviewsNumber: "(550 reviews)",
  statValue: ["15 min", "50 min", "2 people"],
  tagLevel: "Easy",
  tagCountry: "American",
  title: "Chicken Caesar Salad",
  description:
    "Crisp romaine lettuce with creamy dressing and crunchy croutons",
  ingredientsListText: [
    "1 head Romaine lettuce, chopped",
    "1 cup croutons",
    "1/2 cup Parmesan cheese",
    "1/2 cup Caesar dressing",
    "1 Grilled chicken breast",
    "Cherry tomatoes",
    "Fresh lemon juice",
    "Black pepper",
  ],
  instructionsListText: [
    "Wash and dry lettuce thoroughly.",
    "Toss lettuce with half the dressing.",
    "Add croutons and parmesan cheese.",
    "Top with sliced grilled chicken.",
    "Drizzle remaining dressing and lemon juice.",
    "Serve immediately.",
  ],
  nutritionValue: ["320 kcal", "22g", "15g", "20g", "5g", "500mg"],
  tipText: [
    "Make your own croutons",
    "Chill plates before serving",
    "Don't overdres the salad",
    "Add anchovies for authentic taste",
  ],
  image: "images/photo-1546793665-c74683f339c1.jpeg",
};

let TacoSaladBowl = {
  rateNumber: "4.6",
  reviewsNumber: "(310 reviews)",
  statValue: ["20 min", "10 min", "2 people"],
  tagLevel: "Easy",
  tagCountry: "Mexican",
  title: "Healthy Taco Bowl",
  description:
    "Vibrant bowl with beans, corn, veggies, and zesty lime dressing",
  ingredientsListText: [
    "1 cup cooked brown rice",
    "1/2 cup black beans, rinsed",
    "1/2 cup sweet corn",
    "1/4 cup purple cabbage, shredded",
    "1 avocado, sliced",
    "Cherry tomatoes",
    "Cilantro lime dressing",
    "Tortilla chips",
  ],
  instructionsListText: [
    "Assemble rice as base.",
    "Arrange beans, corn, cabbage, and tomatoes.",
    "Top with avocado slices.",
    "Drizzle with dressing.",
    "Garnish with cilantro and chips.",
    "Mix before eating.",
  ],
  nutritionValue: ["480 kcal", "12g", "65g", "22g", "15g", "400mg"],
  tipText: [
    "Great for meal prep",
    "Add grilled shrimp for protein",
    "Use fresh lime",
    "Massage cabbage to soften",
  ],
  image: "images/photo-1546069901-eacef0df6022.jpeg",
};

let WhiteSaucePasta = {
  rateNumber: "4.5",
  reviewsNumber: "(420 reviews)",
  statValue: ["20 min", "15 min", "3 people"],
  tagLevel: "Intermediate",
  tagCountry: "Italian",
  title: "Creamy Garlic Pasta",
  description: "Rich white sauce pasta with crispy bacon bits and herbs",
  ingredientsListText: [
    "400g Fettuccine or Spaghetti",
    "2 cups heavy cream",
    "1/2 cup butter",
    "1 cup Parmesan cheese",
    "Crispy bacon bits",
    "3 cloves garlic, minced",
    "Fresh parsley",
    "Nutmeg (pinch)",
  ],
  instructionsListText: [
    "Cook pasta al dente.",
    "Melt butter in pan, add garlic and cook slightly.",
    "Add heavy cream and simmer for 5 mins.",
    "Stir in parmesan until melted and sauce thickens.",
    "Toss pasta in sauce.",
    "Top with crispy bacon and parsley.",
  ],
  nutritionValue: ["680 kcal", "18g", "52g", "45g", "1g", "650mg"],
  tipText: [
    "Don't let sauce boil too hard",
    "Add pasta water if sauce is too thick",
    "Fresh nutmeg makes a difference",
    "Serve on warm plates",
  ],
  image: "images/c987e47793-062e728ad4ccc343589c.png",
};

let foodArr = [
  HoneyGarlicSalmon,
  BeefTacos,
  MargheritaPizza,
  GrilledSteak,
  SpaghettiCarbonara,
  BeefLasagna,
  TomatoSoup,
  VeggieChowMein,
  ChickenFriedRice,
  FreshBaguetteSandwich,
  CaesarSalad,
  TacoSaladBowl,
  WhiteSaucePasta,
];

button.addEventListener("click" , function() {
    generateRandomRecipe() 
})


function generateRandomRecipe() {
    
let randomIndex = Math.random() * 13;
rateNumber.innerHTML = foodArr[Math.floor(randomIndex)].rateNumber;
reviewsNumber.innerHTML = foodArr[Math.floor(randomIndex)].reviewsNumber;
statValue.innerHTML = foodArr[Math.floor(randomIndex)].statValue;
rateNumber.innerHTML = foodArr[Math.floor(randomIndex)].rateNumber;
tagLevel.innerHTML = foodArr[Math.floor(randomIndex)].tagLevel;
tagCountry.innerHTML = foodArr[Math.floor(randomIndex)].tagCountry;
description.innerHTML = foodArr[Math.floor(randomIndex)].description;
title.innerHTML = foodArr[Math.floor(randomIndex)].title;
image.src = foodArr[Math.floor(randomIndex)].image;

let statValueArr = Array.from(statValue);
let nutritionValueArr = Array.from(nutritionValue);
let cookTimeText = foodArr[Math.floor(randomIndex)].statValue[1];
let ingredientsListTextBox = "";
let instructionsListTextBox = "";
let tipTextBox = "";
let cookTimeNumber = parseInt(cookTimeText);
let currentStatData = foodArr[Math.floor(randomIndex)].statValue;
let currentNutritionData = foodArr[Math.floor(randomIndex)].nutritionValue;

if (cookTimeNumber > 45) {
  warning.classList.replace("d-none", "d-flex");
} else {
  warning.classList.replace("d-flex", "d-none");
}

for (let i = 0; i < statValueArr.length; i++) {
  statValueArr[i].innerHTML = currentStatData[i];
}

for (let i = 0; i < nutritionValueArr.length; i++) {
  nutritionValueArr[i].innerHTML = currentNutritionData[i];
}

for (key in foodArr[Math.floor(randomIndex)].ingredientsListText) {
  ingredientsListTextBox += `<li class="food-section__ingredients-list-item d-flex">
                <span class="food-section__step-number d-flex">${
                  +key + 1
                }</span>
                <p class="food-section__ingredients-list-text">${
                  foodArr[Math.floor(randomIndex)].ingredientsListText[key]
                }</p>
            </li>`;
}
ingredientsListText.innerHTML = ingredientsListTextBox;

for (key in foodArr[Math.floor(randomIndex)].instructionsListText) {
  instructionsListTextBox += `<li class="food-section__instructions-list-item d-flex">
                <span class="food-section__step-number d-flex">${
                  +key + 1
                }</span>
                <p class="food-section__instructions-list-text">${
                  foodArr[Math.floor(randomIndex)].instructionsListText[key]
                }</p>
            </li>`;
}
instructionsListText.innerHTML = instructionsListTextBox;

for (key in foodArr[Math.floor(randomIndex)].tipText) {
  tipTextBox += `<li class="food-section__tip-card d-flex">       
        <span class="food-section__tip-icon">
           <svg class="svg-inline--fa fa-circle-check" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="circle-check" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM369 209L241 337c-9.4 9.4-24.6 9.4-33.9 0l-64-64c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l47 47L335 175c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9z"></path></svg>
        </span>
        <p class="food-section__tip-text">${
          foodArr[Math.floor(randomIndex)].tipText[key]
        }</p>
    </li>`;
}
tipText.innerHTML = tipTextBox;
}

generateRandomRecipe() 

// for (let i = 0; i < statValueArr.length; i++) {

//   for (key in foodArr[Math.floor(randomIndex)].statValue) {

//     statValueArr[i].innerHTML = foodArr[Math.floor(randomIndex)].statValue[key];

//     i++;

//   }

// }


let tabs = Array.from(document.querySelectorAll(".food-section__tab-item"))

let contents = [
    document.querySelector(".food-section__ingredients-list"),  
    document.querySelector(".food-section__instructions-list"),
    document.querySelector(".food-section__nutrition-list"),    
    document.querySelector(".food-section__tips-list")          

]
for (let i = 0; i < tabs.length; i++) {  
    tabs[i].addEventListener("click", function() {
        for (let j = 0; j < contents.length; j++) {
            if(contents[j]) {
                contents[j].classList.add("d-none"); 
            }
            tabs[j].classList.remove("food-section__tab-item--active");
        }
        if(contents[i]) {
            contents[i].classList.remove("d-none");
        }
        tabs[i].classList.add("food-section__tab-item--active");       
    });
}

for (let k = 1; k < contents.length; k++) {
    if(contents[k]) {
        contents[k].classList.add("d-none");
    }
}

navList.addEventListener("click" , function() {
dropList.classList.toggle("d-block");
})

window.addEventListener('resize', function() {
  dropList.classList.remove("d-block");
});