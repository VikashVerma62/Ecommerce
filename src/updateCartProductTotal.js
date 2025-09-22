import { getCartProductFromLS } from "./getCartProducts";

export const updateCartProductTotal=()=>{


    let productSubTotal = document.querySelector(".productSubTotal");
  let productFinalTotal = document.querySelector(".productFinalTotal");


    let intialValue=0;
    let localCartProduct=getCartProductFromLS();
    let totalProductPrice=localCartProduct.reduce((accum,currElem)=>{
    let productPrice=parseInt(currElem.price);
    return accum+productPrice;
    },intialValue)
    // console.log(totalProductPrice)


     productSubTotal.textContent = `₹${totalProductPrice}`;
  productFinalTotal.textContent = `₹${totalProductPrice + 50}`;
}