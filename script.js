const URL = "https://fakestoreapi.com/products";

async function getProducts() {
  let response = await fetch(URL);
  let data = await response.json();
  console.log(data);

  for (let product of data) {
    let cardElement = document.createElement("div");
    cardElement.setAttribute("class", "col-4 p-3");
    let card = `<div class="card" >
              <img src="${product.image}" class="card-img-top" alt="..." style = "height: 250px"/>
              <div class="card-body">
                <h5 class="card-title">${product.title}</h5>
                <p class="card-text">${product.description}</p>
                <p class="card-text">${product.price}</p>
                <a href="#" class="btn btn-primary">BUY NOW</a>
              </div>`;
    cardElement.innerHTML = card;
    let productRow = document.getElementById("product_list");
    productRow.insertAdjacentElement("beforeend", cardElement);
  }
}

getProducts();