

//selectors
const productContainer = document.querySelector("section")


//vars
const productID = localStorage.getItem("productId")

// functions 

function DisplayProduct (data){
   productContainer.innerHTML = 
   `
      <div class="row align-items-center g-5">

            <div class="col-md-6">
                <img src=${data.images[0]}
                    class="img-fluid rounded-4 shadow"
                    alt="Wireless Headphones">
            </div>

            <div class="col-md-6">

                <span class="badge bg-success mb-3">In Stock</span>

                <h1 class="fw-bold mb-3">${data.title}</h1>

                <div class="text-warning fs-5 mb-3">
                    ★★★★★
                    <span class="text-muted fs-6">(120 Reviews)</span>
                </div>

                <h2 class="text-primary fw-bold mb-3">$${data.price}</h2>

                <p class="text-secondary">
                  ${data.description}
                </p>

                <hr>


                <div class="d-flex align-items-center gap-3 my-4">
                    <label for="quantity" class="fw-bold">Quantity:</label>

                    <input type="number" id="quantity"
                        class="form-control"
                        value="1" min="1" max="10"
                        style="width: 80px;">
                </div>

                <div class="d-flex gap-3">
                    <button class="btn btn-primary btn-lg">
                        Add To Cart
                    </button>

                    <button class="btn btn-outline-dark btn-lg">
                        Buy Now
                    </button>
                </div>

            </div>
        </div>
   
   `
}



function getProduct() {
    if (productID) {
        fetch(`https://dummyjson.com/products/${productID}`)
            .then(res => res.json())
            .then((data) => DisplayProduct(data));

    }

}
getProduct()