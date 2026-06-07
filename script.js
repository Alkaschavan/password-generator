const btnel = document.querySelector(".btn");
const inputel = document.getElementById("input");
const copyicon = document.querySelector(".fa-copy");
const alertcontainer = document.querySelector(".alert-container");

let password = "";

/* ---------------- CREATE PASSWORD ---------------- */
btnel.addEventListener("click", () => {
    createpassword();
});

function createpassword() {
    const chars =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+~`|}{[]:;?><,./-=";

    password = "";

    for (let i = 0; i < 14; i++) {
        const randomIndex = Math.floor(Math.random() * chars.length);
        password += chars[randomIndex];
    }

    inputel.value = password;
}

/* ---------------- COPY PASSWORD ---------------- */
copyicon.addEventListener("click", () => {

    // if empty → do nothing
    if (!inputel.value) return;

    copypassword();

    showAlert(password +" Copied!");
});

function copypassword() {
    inputel.select();
    inputel.setSelectionRange(0, 9999);
    navigator.clipboard.writeText(inputel.value);
}

/* ---------------- ALERT FUNCTION ---------------- */
function showAlert(message) {
    alertcontainer.innerText = message;
    alertcontainer.classList.add("active");

    setTimeout(() => {
        alertcontainer.classList.remove("active");
    }, 2000);
}