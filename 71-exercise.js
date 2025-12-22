




// fetch('https://fakestoreapi.com/products/1')
//             .then(res=>res.json())            
//             .then(json=>console.log(json))

const fetchData = async()=>{

    for (let i = 1; i < 21; i++) {
        
        

    const data = await  fetch(`https://fakestoreapi.com/products/${i}`);
     const rdata = await data.json();
     console.log(rdata)
    
    console.log(rdata.image)
              
        let card = ` <div class="card" ">
  <img src="${rdata.image}"class="card-img-top" alt="image">
  <div class="card-body">
    <h5 class="card-title">${rdata.title}</h5>
    <p class="card-text">
    Price : ${rdata.price}  <br>
     Rating: ${rdata.rating.rate}</p>
     <button class="buy">Buy Now </button>
      <button class="cancel"> Cancel </button
  </div>`

  document.querySelector(".box").innerHTML += card;
    }
     
     
}
        fetchData()

  