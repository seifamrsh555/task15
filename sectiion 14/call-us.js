const logIn = document.getElementById("log-in");
logIn.addEventListener("click", (e) => {
    e.preventDefault();

    Swal.fire({
        title: "Do you Have account?",
        text: "log-In first !",
        icon: "question"
    });
});