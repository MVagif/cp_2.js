let apiURL = "https://www.course-api.com/javascript-store-products";

function fetchProductsThen() {
  fetch(apiURL)
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      console.log("Products loaded using .then():");
      data.forEach(function (item) {
        console.log(item.fields.name);
      });
    })
    .catch(function (error) {
      handleError(error);
    });
}


async function fetchProductsAsync() {
  try {
    let response = await fetch(apiURL);
    let products = await response.json();
    displayProducts(products);
  } catch (error) {
    handleError(error);
  }
}


function displayProducts(products) {
  let container = document.getElementById("product-container");
  container.innerHTML = ""; 

  for (let i = 0; i < 5; i++) {
    let product = products[i].fields;
    let name = product.name;
    let price = (product.price / 100).toFixed(2);
    let image = product.image[0].url;

    let card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
      <img src="${image}" alt="${name}">
      <h3>${name}</h3>
      <p>$${price}</p>
    `;

    container.appendChild(card);
  }
}


function handleError(error) {
  console.error("An error occurred: " + error.message);
}


fetchProductsThen();
fetchProductsAsync();