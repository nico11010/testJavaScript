class Product {
  constructor(title, description, price, thumbnail, code, stock) {
    this.title = title;
    this.description = description;
    this.price = price;
    this.thumbnail = thumbnail;
    this.code = code;
    this.stock = stock;
  }
}

class ProductManager {
  constructor() {
    this.products = JSON.parse(localStorage.getItem("products")) || [];

    let maxID = 0;

    for (const p of this.products) {
      if (p.id > maxID) {
        maxID = p.id;
      }
    }

    this.productID = maxID + 1;
  }

  addProduct(product) {
    if (
      typeof product.title !== "string" ||
      product.title.trim() === "" ||
      typeof product.description !== "string" ||
      product.description.trim() === "" ||
      typeof product.price !== "string" ||
      product.price.trim() === "" ||
      isNaN(Number(product.price)) ||
      typeof product.thumbnail !== "string" ||
      product.thumbnail.trim() === "" ||
      typeof product.code !== "string" ||
      product.code.trim() === "" ||
      isNaN(Number(product.code)) ||
      typeof product.stock !== "string" ||
      product.stock.trim() === "" ||
      isNaN(Number(product.stock))
    ) {
      console.log("Hay campos invalidos o vacios");
      return;
    }

    product.price = Number(product.price);
    product.code = Number(product.code);
    product.stock = Number(product.stock);

    for (const p of this.products) {
      if (p.code === product.code) {
        console.log("codigo de producto ya existente");
        return;
      }
    }

    product.id = this.productID;

    this.products.push(product);

    this.productID++;

    localStorage.setItem("products", JSON.stringify(this.products));
  }

  getProducts() {
    return this.products;
  }
}

const manager = new ProductManager();
const form = document.getElementById("productData");
const container = document.getElementById("listProducts");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = document.getElementById("title");
    const description = document.getElementById("description");
    const price = document.getElementById("price");
    const thumbnail = document.getElementById("thumbnail");
    const code = document.getElementById("code");
    const stock = document.getElementById("stock");

    const product = new Product(
      title.value,
      description.value,
      price.value,
      thumbnail.value,
      code.value,
      stock.value
    );

    manager.addProduct(product);

    form.reset();

    console.log(manager.products);
  });
}

if (container) {
  const listProduct = manager.getProducts();

  container.innerHTML = "";

  for (const p of listProduct) {
    const card = document.createElement("div");
    card.classList.add("card");
    card.style.width = "18rem";

    const cardBody = document.createElement("div");
    cardBody.classList.add("card-body");

    const title = document.createElement("h5");
    title.classList.add("card-title");
    title.textContent = p.title;
    title.style.fontSize = "1.5rem";

    const description = document.createElement("h6");
    description.classList.add("card-subtitle", "mb-2", "text-muted");
    description.textContent = p.description;

    const price = document.createElement("p");
    price.classList.add("card-text");
    price.textContent = p.price;

    const thumbnail = document.createElement("p");
    thumbnail.classList.add("card-text");
    thumbnail.textContent = p.thumbnail;

    const code = document.createElement("p");
    code.classList.add("card-text");
    code.textContent = p.code;

    const stock = document.createElement("p");
    stock.classList.add("card-text");
    stock.textContent = p.stock;

    cardBody.appendChild(title);
    cardBody.appendChild(description);
    cardBody.appendChild(price);
    cardBody.appendChild(thumbnail);
    cardBody.appendChild(code);
    cardBody.appendChild(stock);

    card.appendChild(cardBody);
    container.appendChild(card);
  }
}
