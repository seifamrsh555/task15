const productRow = document.querySelector("main .row")

function displayProduct (data) {
    const products = data.products

    products.forEach((p) => {
        productRow.innerHTML +=
            `
                <div class="col-12 md:col-6 lg:col-4 ">
                <div class="product bg-info bg-20 rounded overflow-hidden w-100 h-100">
                     <img class = "w-100 " src="${p.images[0]}" alt="">
                    <div class="content d-flex flex-column gap-5 p-5">
                        <h3 class="mb-0">${p.title}</h3>
                        <p class="mb-0">${p.description}</p>
                        <span>$${p.price}</span>
                        <button onclick = " getProductId (${p.id})" class="btn">view product </button>
                    </div>
                </div>
            </div>

`

    })
}


function getProduct() {
    fetch('https://dummyjson.com/products')
        .then(res => res.json())
        .then((data) => {
            displayProduct(data)
        });


}
getProduct()


function getProductId (id) {
    localStorage.setItem ("productId" , JSON.stringify(id) )

}


