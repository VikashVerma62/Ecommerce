import product from "../api/product.json";
import { fetchQuantityFromCartLS } from "./fetchQuantityFromCartLS.js";
import { getCartProductFromLS } from "./getCartProducts";
import { incrementDecrement } from "./incrementDecrement.js";
import { removeProductFromCart } from "./removeProductFromCart.js";
import { updateCartProductTotal } from "./updateCartProductTotal.js";


let cartProducts=getCartProductFromLS();

let filterProducts = product.filter((curProd) => {
  return cartProducts.some((curElem) => curElem.id === curProd.id);
});
console.log(filterProducts)

const cartElement=document.querySelector("#productCartContainer");
const templateContainer=document.querySelector("#productCartTemplate");



  const showCartProduct=(curProd)=>{
    filterProducts.forEach((curProd)=>{
   const { category, id, image, name, stock, price } = curProd;
 let productClone=document.importNode(templateContainer.content,true);




 const isActualData=fetchQuantityFromCartLS(id, price);

 




   productClone.querySelector("#cardValue").setAttribute("id", `card${id}`);
  productClone.querySelector(".category").textContent = category;
  productClone.querySelector(".productName").textContent = name;
    productClone.querySelector(".productImage").src = image;
    productClone.querySelector(".productQuantity").textContent=isActualData.quantity;
    productClone.querySelector(".productPrice").textContent=isActualData.price;


   productClone
      .querySelector(".stockElement")
      .addEventListener("click", (event) => {
        incrementDecrement(event, id, stock, price);
      });

    productClone.querySelector(".remove-to-cart-button").addEventListener('click',()=>removeProductFromCart(id))


 cartElement.append(productClone);
    })

}





// -----------------------------------------------------
// Showing the cartProducts
// --------------------------------------------------------
showCartProduct();

// -----------------------------------------------------
// calculating the card total in our cartProducts page
// --------------------------------------------------------
updateCartProductTotal();