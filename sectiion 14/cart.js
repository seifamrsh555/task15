const logIn = document.getElementById("log-in");

logIn.addEventListener("click", (e) => {
    e.preventDefault();

    Swal.fire({
        title: "Do you Have account?",
        text: "log-In first !",
        icon: "question"
    });
});


const cart = JSON.parse(localStorage.getItem("cart")) || [];
const ShowProduct = document.querySelector(" main .container")

function displayProduct () {
    cart.forEach ((c) => { 
            ShowProduct.innerHTML += 
    
    `
          <div class="product d-flex  gap-9 align-items-center bg-info bg-20 p-4 rounded-5" >
                    <img class="w-25" src="${c.imageUrl}" alt="">
                    <div class = "m-4 ">
                    <h2 class = "fs-lg" > ${c.title}</h2>
                    <P>${c.description}</P>
                    <span>$${c.price}</span>
                    </div>
            

                </div>
    `
    cart.push(ShowProduct)
    })
}
displayProduct()