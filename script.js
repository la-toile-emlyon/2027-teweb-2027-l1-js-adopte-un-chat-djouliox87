const cardsContainer = document.querySelector(".cards");
const adoptedCount = document.querySelector("adopted-count");
const cats = [
  {
    name: "Billy",
    age: 3,
    isAdopted: false,
    picture: "https://placecats.com/300/300",
  },
  {
    name: "Lucky",
    age: 1,
    isAdopted: false,
    picture: "https://placecats.com/300/301",
  },
  {
    name: "Symba",
    age: 4,
    isAdopted: false,
    picture: "https://placecats.com/300/302",
  },
  {
    name: "Léo",
    age: 2,
    isAdopted: false,
    picture: "https://placecats.com/300/303",
  },
  {
    name: "Milo",
    age: 1,
    isAdopted: false,
    picture: "https://placecats.com/300/304",
  },
  {
    name: "Charly",
    age: 6,
    isAdopted: false,
    picture: "https://placecats.com/300/305",
  },
];

// Écris ton code sous cette ligne
function createCard(cat) {
  const card = document.createElement("figure");
  card.classList.add("card");

  const cardImg = document.createElement("img");
  cardImg.classList.add("card-img");
  cardImg.src = cat.picture;
  cardImg.alt = cat.name;
  card.appendChild(cardImg);

  const cardBody = document.createElement("figcaption");
  cardBody.classList.add("card-body");

  const cardTitle = document.createElement("h2");
  cardTitle.classList.add("card-title");
  cardTitle.textContent = cat.name;
  cardBody.appendChild(cardTitle);

  const unit = cat.age <= 1 ? "an" : "ans";
  const paragraphe = document.createElement("p");
  paragraphe.classList.add("card-age");
  paragraphe.textContent = `${cat.age} ${unit}`;
  cardBody.appendChild(paragraphe);
  card.appendChild(cardBody);
  const cardButton = document.createElement("button")
  cardButton.classList.add("card-button")
  cardButton.textContent = "Adopter"
  cardBody.appendChild(cardButton);

  cardButton.addEventListener("click", () => {
  // les 4 changements de l'étape 7
  cardButton.addEventListener("click", () => {
  cat.isAdopted = true;                 
  card.classList.add("adopted");        
  cardButton.textContent = "Adopté ✓";  
  cardButton.disabled = true;           
});
});
  return card;

}
  cats.forEach((cat) => {
  const card = createCard(cat); 
  cardsContainer.appendChild(card);  
});

function updateAdoptedCount() {
  const adoptedCats = cats.filter((cat) => cat.isAdopted);
}
updateAdoptedCount()