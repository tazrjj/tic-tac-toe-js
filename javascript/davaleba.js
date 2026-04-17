let products = [
  "Lenovo Legion 5",
  "Acer Nitro 5",
  "Samsung Galaxy s23",
  "Iphone 17",
  "xiaomi redmi T14",
  "Apple watch 8",
  "Samsung Galaxy Watch",
];

// admin
// viewAllProducts() -> Read
// addNewProduct() -> Create
// updateProduct() -> Update
// deleteProduct() -> Delete

function viewAllProducts(isUpdating = false) {
  if (products.length <= 0) {
    alert("No Products Found!");
    console.warn("No Products Found!");
    return;
  }

  let productsList = "";

  for (let i = 0; i < products.length; i++) {
    // 0: Lenovo Legion 5
    // 1: Lenovo Legion 5
    productsList += `${i + 1}: ${products[i]},`;
    console.log(`${i + 1}: ${products[i]}`);
  }

  if (!isUpdating) {
    alert(productsList.replaceAll(",", "\n"));
  } else {
    return productsList.replaceAll(",", "\n");
  }
}

function addNewProduct() {
  let newProduct = prompt(
    "Input the products name, that you want to be added in products list",
  );

  if (!newProduct && newProduct.length <= 0) {
    alert("new product's name is required");
    console.error("new product's name is required");
  }

  products.push(newProduct);
  alert("Product added successfully!");
}

function updateProduct() {
  let allProducts = viewAllProducts(true);

  let productId =
    Number(
      prompt(
        allProducts + `\n\n` + "Input Product Id, That You Want To Update:",
      ),
    ) - 1;

  if (typeof productId === "number" && products[productId]) {
    let updatedValue;

    do {
      updatedValue = prompt("Input New Product Name:");

      if (updatedValue === "stop") {
        return;
      }

      if (updatedValue.length < 2) {
        alert("Product name should be more than 2 characters");
        console.warn("Product name should be more than 2 characters");
      }
    } while (
      !updatedValue ||
      updatedValue === null ||
      (updatedValue.length < 2 && updatedValue !== "stop")
    );

    console.log(updatedValue);
    if (updatedValue !== "stop") {
      products[productId] = updatedValue;
      alert("Product Updated Successfully!");
    }
  } else {
    alert("Product That You Have Requested Could Not Be Found!");
    console.error("Product That You Have Requested Could Not Be Found!");
  }
}

function deleteProduct() {
  let allProducts = viewAllProducts(true);

  let productId =
    Number(
      prompt(
        allProducts + `\n\n` + "Input Product Id, That You Want To Delete:",
      ),
    ) - 1;

  if (typeof productId === "number" && products[productId]) {
    products.splice(productId, 1);

    alert("Product Deleted Successfully!");
  } else {
    alert("Product That You Have Requested Could Not Be Found!");
    console.error("Product That You Have Requested Could Not Be Found!");
  }
}

// user
// viewAllProducts()
// searchProduct()
// addToCart()
// removeFromCart()
// clearCart()
let cart = [];
function searchProduct() {
  if (searchProduct) {
    let searched = prompt("Searched product: ");
    if (products.includes(searched)) {
      confirm(`${searched}, არის მარაგში`);
    } else {
      confirm(`${searched}, არ არის მარაგში`);
    }
  }
}
function addToCart() {
  if (addToCart) {
    let choice = 0;
    while (choice != "stop") {
      choice = prompt("Enter product number or stop: ");
      if (!isNaN(choice) && choice) {
        cart.push(products[choice -1]);
        confirm(cart.join(" - "));
      }
    }
  }
}
function clearCart(){
  if(clearCart){
    let yesOrNo = prompt(`Clear you cart? yes/no: ${cart}`)
    if(yesOrNo === "yes"){
      cart.splice(0,cart.length)
    }else{
      alert("okay")
    }
  }
}
function removeFromCart(){
  if(removeFromCart){
    let index1 = +prompt("Enter index: ")
    cart.splice(index1,1)
  }
}
