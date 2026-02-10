let productssec = document.querySelector(".cards")
console.log(productssec)

function abc(url) {
   
    productssec.innerHTML = ""

    let request = new XMLHttpRequest()
    request.open("GET", url, true)
    request.onload = () => {
        
        if (request.readyState == 4 && request.status == 200) {
            let response = JSON.parse(request.responseText)
            
            let products = response.products;
            products.forEach((ele) => {
                productssec.innerHTML += `
                    <div class="card">
                        <img src="${ele.thumbnail}">
                        <h2> ${ele.title}</h2>
                        <p>${ele.description} </p>
                        <p>price ${ele.price}$</p>
                    </div>
                    `
            })
        }
    }
    request.send();
}
abc("https://dummyjson.com/products")

let x = document.querySelector("input")
x.addEventListener("input", () => {
    let value = x.value;
    let search = `https://dummyjson.com/products/search?q=${value}`
    abc(search)
})
let categoriessec=document.querySelector(".categories")
let res= new XMLHttpRequest();
res.open("GET","https://dummyjson.com/products/categories",true)
res.onload=()=>{
if(res.readyState==4 && res.status==200){
let datajson=JSON.parse(res.responseText)
datajson.map((g)=>{
    let slug=g.slug
    let url=`https://dummyjson.com/products/category/${slug}`
categoriessec.innerHTML+=`
<span class="catagory" onclick="abc('${url}')"> 
${g.name}</span>

`
})
}
}
res.send()




