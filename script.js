// let heroes = [];

// // Fetch JSON
// fetch('data.json')
//     .then(res => res.json())
//     .then(data => {
//         heroes = data.superheroes;
//     });

// // Search functionality
// document.getElementById('searchBox').addEventListener('input', (e) => {
//     const value = e.target.value.toLowerCase().trim();

//     const hero = heroes.find(h => h.name.toLowerCase() === value);

//     if (hero) {
//         showHero(hero);
//         document.getElementById('message').textContent = "";
//     } else {
//         clearCard();
//         document.getElementById('message').textContent = "No superhero data available";
//     }
// });

// // Show hero
// function showHero(hero) {
//     const img = document.getElementById('heroImage');
//     const name = document.getElementById('heroName');
//     const power = document.getElementById('heroPower');
//     const abilitiesList = document.getElementById('heroAbilities');

//     img.classList.remove('skeleton');
//     name.classList.remove('skeleton');
//     power.classList.remove('skeleton');

//     img.src = hero.image;
//     name.textContent = hero.name;
//     power.textContent = "Superpower: " + hero.superpower;

//     abilitiesList.innerHTML = "";
//     hero.abilities.forEach(a => {
//         const li = document.createElement('li');
//         li.textContent = a;
//         abilitiesList.appendChild(li);
//     });
// }

// // Clear card
// function clearCard() {
//     document.getElementById('heroImage').src = "";
//     document.getElementById('heroName').textContent = "";
//     document.getElementById('heroPower').textContent = "";
//     document.getElementById('heroAbilities').innerHTML = "";
// }


// // Step 1: Create empty array
// let heroes = [];

// // Step 2: Load JSON file
// fetch("data.json")
//   .then(function(response) {
//     return response.json(); // convert to JS object
//   })
//   .then(function(data) {
//     heroes = data.superheroes; // store data
//   });


// // Step 3: When user types in search box
// document.getElementById("searchBox").addEventListener("input", function() {

//   let searchText = this.value.toLowerCase(); // get input

//   let found = false; // to check if hero exists

//   // Step 4: Loop through all heroes
//   for (let i = 0; i < heroes.length; i++) {

//     if (heroes[i].name.toLowerCase() === searchText) {

//       displayHero(heroes[i]); // show hero
//       document.getElementById("message").textContent = "";
//       found = true;
//       break;
//     }
//   }

//   // Step 5: If not found
//   if (!found) {
//     clearCard();
//     document.getElementById("message").textContent = "No superhero data available";
//   }

// });


// // Step 6: Function to show hero
// function displayHero(hero) {

//   document.getElementById("heroImage").src = hero.image;
//   document.getElementById("heroName").textContent = hero.name;
//   document.getElementById("heroPower").textContent = hero.superpower;

//   let list = document.getElementById("heroAbilities");
//   list.innerHTML = ""; // clear old data

//   // add abilities one by one
//   for (let i = 0; i < hero.abilities.length; i++) {
//     let li = document.createElement("li");
//     li.textContent = hero.abilities[i];
//     list.appendChild(li);
//   }
// }


// // Step 7: Clear card if not found
// function clearCard() {
//   document.getElementById("heroImage").src = "";
//   document.getElementById("heroName").textContent = "";
//   document.getElementById("heroPower").textContent = "";
//   document.getElementById("heroAbilities").innerHTML = "";
// }


//Lets connect JSON and searchbox as well as CSS
let heroes;

async function loadHeroes() {
  const response = await fetch("data.json");
  const data = await response.json();
  heroes = data.superheroes;
}

loadHeroes();

let button = document.getElementById("searchBtn");

button.addEventListener("click", function () {
  let searchText = document.querySelector("#searchBox").value.toLowerCase();

  for (let i = 0; i < heroes.length; i++) {
    if (heroes[i].name.toLowerCase() === searchText) {
      document.getElementById("heroImage").src = heroes[i].image;
      document.getElementById("heroName").textContent = heroes[i].name;
      document.getElementById("heroPower").textContent = "Superpower: " + heroes[i].superpower;

      let list = document.getElementById("heroAbilities");
      list.innerHTML = "";

      for (let j = 0; j < heroes[i].abilities.length; j++) {
        let li = document.createElement("li");
        li.textContent = heroes[i].abilities[j];
        list.appendChild(li);
      }
      document.getElementById("message").textContent = "";
      return;
    }
  }
  document.getElementById("message").textContent = "No superhero data available";
}
);  