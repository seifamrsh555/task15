const productID = localStorage.getItem("productId")
function getProduct() {

    if (productID) {
        fetch(`https://dummyjson.com/products/${productID}`)
            .then(res => res.json())
            .then(console.log);

    }

}
getProduct()