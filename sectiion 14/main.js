const logIn = document.getElementById("log-in");

logIn.addEventListener("click", (e) => {
    e.preventDefault();

    Swal.fire({
        title: "Do you Have account?",
        text: "log-In first !",
        icon: "question"
    });
});


//vars
const products = [
  {
    id: 1,
    title: "Wireless Headphones",
    price: 299.99,
    description: "Over-ear active noise-canceling headphones with 30-hour battery life and high-resolution audio.",
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    title: "Ergonomic Mechanical Keyboard",
    price: 129.50,
    description: "RGB backlit mechanical keyboard featuring tactile brown switches and a wrist rest for long typing sessions.",
    imageUrl: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    title: "Minimalist Smartwatch",
    price: 199.00,
    description: "Sleek fitness and health tracker with heart rate monitoring, sleep analysis, and water resistance up to 50 meters.",
    imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    title: "Portable  Speaker",
    price: 79.99,
    description: "Rugged waterproof outdoor speaker delivering rich bass and 360-degree sound for up to 12 hours.",
    imageUrl: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80"
  }
];

//selectors 

const productsRow = document.querySelector(".products-section .row")
const cart = []

//functions 
function DisplayProduct () {
    products.forEach((p , i) => {
        productsRow.innerHTML += 

`
       <div class="col-12 md:col-6 lg:col-4 ">
                <div class="product bg-info bg-20 rounded overflow-hidden w-100 h-100">
                    <img class = "w-100 " src="${p.imageUrl}" alt="">
                    <div class="content d-flex flex-column gap-5 p-5">
                        <h3 class="mb-0">${p.title}</h3>
                        <p class="mb-0">${p.description}</p>
                        <span>$${p.price}</span>
                        <button onclick = "findCart(${p.id})" class="btn">Buy-Now</button>
                    </div>
                </div>
            </div>

`
    })
}
DisplayProduct()

function findCart(id) {
  const findProduct = products.find( (p) => p.id == id )
     cart.push(findProduct)
     localStorage.setItem( "cart" ,  JSON.stringify(cart))
    console.log(cart)
}
