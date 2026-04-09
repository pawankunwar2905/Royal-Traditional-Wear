




let cart = [];

function addToCart(img){
  cart.push(img);
  updateCart();
}

function updateCart(){
  let countBox = document.getElementById("count");
  if(!countBox) return;

  countBox.innerText = cart.length;

  let html = "";
  cart.forEach(item=>{
    html += `<img src="${item}" class="cart-img m-2">`;
  });

  document.getElementById("cartItems").innerHTML = html || "No items";
}

function toggleCart(){
  document.getElementById("cartBox").classList.toggle("active");
}





const products = [
  { img:"poshak1.jpeg", title:"Rani Pink Poshak", desc:"Elegant", price:33800 },
  { img:"poshak2.jpeg", title:"Yellow Poshak", desc:"Traditional", price:27000 }
];

let html = "";
products.forEach(p=>{
  html += `
  <div class="col-md-4 mb-4">
    <div class="card">
      <img src="images/${p.img}">
      <div class="card-body text-center">
        <h6>${p.title}</h6>
        <p>${p.desc}</p>
        <p>₹${p.price}</p>
        <button onclick="addToCart('images/${p.img}')" class="btn btn-primary">
          Add to Cart
        </button>
      </div>
    </div>
  </div>`;
});

document.getElementById("shopProducts").innerHTML = html;




// SWITCH FORMS
function showSignup(){
  document.getElementById("loginForm").style.display="none";
  document.getElementById("signupForm").style.display="block";
}

function showLogin(){
  document.getElementById("signupForm").style.display="none";
  document.getElementById("loginForm").style.display="block";
}

// EMAIL CHECK
function isValidEmail(email){
  return /^[^ ]+@[^ ]+\.[a-z]{2,3}$/.test(email);
}

// LOGIN VALIDATION
function validateLogin(){
  let email = document.getElementById("loginEmail").value;
  let pass = document.getElementById("loginPass").value;

  document.getElementById("loginEmailError").innerText="";
  document.getElementById("loginPassError").innerText="";

  if(email==""){
    document.getElementById("loginEmailError").innerText="Email required";
    return;
  }

  if(!isValidEmail(email)){
    document.getElementById("loginEmailError").innerText="Invalid email";
    return;
  }

  if(pass==""){
    document.getElementById("loginPassError").innerText="Password required";
    return;
  }

  if(pass.length<6){
    document.getElementById("loginPassError").innerText="Min 6 characters";
    return;
  }

  alert("Login Successful ✅");
}

// SIGNUP VALIDATION
function validateSignup(){
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let pass = document.getElementById("password").value;

  document.getElementById("nameError").innerText="";
  document.getElementById("emailError").innerText="";
  document.getElementById("passError").innerText="";

  if(name==""){
    document.getElementById("nameError").innerText="Name required";
    return;
  }

  if(email==""){
    document.getElementById("emailError").innerText="Email required";
    return;
  }

  if(!isValidEmail(email)){
    document.getElementById("emailError").innerText="Invalid email";
    return;
  }

  if(pass==""){
    document.getElementById("passError").innerText="Password required";
    return;
  }

  if(pass.length<6){
    document.getElementById("passError").innerText="Min 6 characters";
    return;
  }

  alert("Signup Successful 🎉");
}




// Wait till page loads
document.addEventListener("DOMContentLoaded", function () {

  const form = document.querySelector(".contact-form");
  const nameInput = form.querySelector('input[type="text"]');
  const emailInput = form.querySelector('input[type="email"]');
  const phoneInput = form.querySelector('input[type="tel"]');
  const messageInput = form.querySelector("textarea");
  const button = form.querySelector("button");

  button.addEventListener("click", function (e) {
    e.preventDefault(); // form submit stop

    let name = nameInput.value.trim();
    let email = emailInput.value.trim();
    let phone = phoneInput.value.trim();
    let message = messageInput.value.trim();

    // Email regex
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Phone regex (10 digits)
    let phonePattern = /^[0-9]{10}$/;

    // Validation
    if (name === "") {
      alert("Please enter your name");
      return;
    }

    if (!emailPattern.test(email)) {
      alert("Please enter valid email");
      return;
    }

    if (!phonePattern.test(phone)) {
      alert("Please enter valid 10-digit phone number");
      return;
    }

    if (message === "") {
      alert("Please enter your message");
      return;
    }

    // Success message
    alert("Message Sent Successfully ✅");

    // Redirect to index.html
    window.location.href = "index.html";
  });

});
