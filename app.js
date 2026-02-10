let inputfname = document.querySelector(".name")
let pfname = document.querySelector(".pname")
inputfname.addEventListener("input", () => {
    let value = inputfname.value;
    let wordRegex = /^[A-Z][a-z]{2,10}$/
    let x = wordRegex.test(value)

    if (x) {
        pfname.innerHTML = `<p class="pg">valid name</p>`

    }
    else {
        pfname.innerHTML = `<p class="pr">firstname must start with capital letter</p>
<p class="pr">only letters</p>
<p class="pr">have no space</p>
<p class="pr">more than 2 letters</p>`
    }
})
let inputlname = document.querySelector(".lastname")
let plname = document.querySelector(".plname")
inputlname.addEventListener("input", () => {
    let valuel = inputlname.value;
    let lastRegex = /^[A-Z][a-z]{2,10}$/
    let y = lastRegex.test(valuel)

    if (y) {
        plname.innerHTML = `<p class="pg">valid name</p>`

    }
    else {
        plname.innerHTML = `<p class="pr">lastname must start with capital letter</p>
<p class="pr">only letters</p>
<p class="pr">have no space</p>
<p class="pr">more than 2 letters</p>`
    }
})

let phone = document.querySelector(".phone")
let pforphone = document.querySelector(".pp")
phone.addEventListener("input", () => {
    let valueforphone = phone.value;
    let numRegex = /^(01)[0125]\d{8}$/
    let z = numRegex.test(valueforphone)
    if (z) {
        pforphone.innerHTML = `<p class="pg">valid number</p>`

    }

    else {
        pforphone.innerHTML = `<p class="pr">phone number must start with 010 or 011 or 015 or 012</p>
<p class="pr">only 11 digit</p>
<p class="pr">have no space</p>
`
    }

});
let email = document.querySelector(".email")
let pforemail = document.querySelector(".pe")
email.addEventListener("input", () => {
    let valueforemail = email.value;
    let emailRegex = /^[a-z]\w{2,30}(@gmail.com)$/
    let w = emailRegex.test(valueforemail)
    if (w) {
        pforemail.innerHTML = `<p class="pg">valid email</p>`

    }

    else {
        pforemail.innerHTML = `<p class="pr">email must start with small letter
</p>
<p class="pr">have only letters, numbers, and special chars beginning</p>
<p class="pr">have no space</p>
`
    }

});
let birth = document.querySelector(".birth");
let pforbirth = document.querySelector(".pb");

birth.addEventListener("input", () => {

    let valueforbirth = birth.value;

    let birthRegex = /^\d{2}\/\d{2}\/\d{4}$/;

    let b = birthRegex.test(valueforbirth);

    if (b) {
        pforbirth.innerHTML = `<p class="pg">valid birthdate</p>`;
    }
    else {
        pforbirth.innerHTML = `
      <p class="pr">birthdate must be with this form YYYY/mm/dd</p>
    `;
    }

});
let password = document.querySelector(".password");
let pforpassword = document.querySelector(".ppass");

password.addEventListener("input", () => {

  let valueforpass = password.value;
  let passRegex = /^[A-Za-z\d]{8}$/;

  let p = passRegex.test(valueforpass);

  if (p) {
    pforpassword.innerHTML = `<p class="pg">valid password</p>`;
  } 
  else {
    pforpassword.innerHTML = `
      <p class="pr">password must include 8 characters</p>
      <p class="pr">Characters letters and digits</p>
      <p class="pr">have no space</p>
    `;
  }

});
let confirmpass = document.querySelector(".confirmpassword");
let pforconfirm = document.querySelector(".pcpass");

confirmpass.addEventListener("input", () => {

  if (confirmpass.value === password.value && confirmpass.value !== "") {
    pforconfirm.innerHTML = `<p class="pg">password confirmed</p>`;
  } 
  else {
    pforconfirm.innerHTML = `<p class="pr">password not matched</p>`;
  }

});
let form = document.querySelector("form");

/* flags */
let fnameValid = false;
let lnameValid = false;
let phoneValid = false;
let emailValid = false;
let birthValid = false;
let passValid = false;
let confirmValid = false;


fnameValid = true;     
lnameValid = true;
phoneValid = true;
emailValid = true;
birthValid = true;
passValid = true;
confirmValid = true;

/* submit */
form.addEventListener("submit", (n)=>{

    if(fnameValid && lnameValid && phoneValid &&
       emailValid && birthValid && passValid && confirmValid){

        window.location.href = "./p/";   
    }
    else{
        n.preventDefault();  
        alert("Please fill the form correctly");
    }

});
