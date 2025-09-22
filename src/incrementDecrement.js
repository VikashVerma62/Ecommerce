import { getCartProductFromLS } from "./getCartProducts";
import { updateCartProductTotal } from "./updateCartProductTotal";

export const incrementDecrement=(event,id,stock,price)=>{

      const currentCardElement = document.querySelector(`#card${id}`);
  const productQuantity = currentCardElement.querySelector(".productQuantity");
  const productPrice = currentCardElement.querySelector(".productPrice");

  let quantity=1;
  let localStoragePrice=0;




  let localCartProduct=getCartProductFromLS();
  let existingProd=localCartProduct.find((curprod)=>curprod.id===id)
  if(existingProd){
    quantity=existingProd.quantity;
    localStoragePrice=existingProd.price;
  }else{
    localCartProduct=price;
    price=price;
  }
  if (event.target.className === "cartIncrement") {
    if (quantity < stock) {
      quantity += 1;
    } else if (quantity === stock) {
      quantity = stock;
      localStoragePrice=stock*price;
    }
  }


   if (event.target.className === "cartDecrement") {
    if (quantity > 1) {
      quantity -= 1;
    }
  }

  localStoragePrice=price*quantity;
  localStoragePrice=Number(localStoragePrice.toFixed(2))

   let updatedCart = { id, quantity, price: localStoragePrice};

    updatedCart = localCartProduct.map((curProd) => {
      return curProd.id === id ? updatedCart : curProd;
    });
    // console.log(updatedCart);

    localStorage.setItem("cartProductLS", JSON.stringify(updatedCart));


    
  //   also we need to reflect the changes on the screen too
  productQuantity.innerText = quantity;
  productPrice.innerText = localStoragePrice;

  updateCartProductTotal();

}