// fetch("https://pokeapi.co/api/v2/pokemon/pikachu").then((response)=>{
//     if (!response.ok){
//         throw new Error("Could not find the pokemon");
        
//     }
//     // console.log(response)
//    return response.json()
    
// }).then((response)=>{
//     console.log(response)
// })
// .catch((e)=>{
//     console.error(e)
// })


// let url ="https://pokeapi.co/api/v2/pokemon/pikachu";

const fetchData = async()=>{
try{
    let pokemonName = document.getElementById("pokemonName").value.toLowerCase();

    const value = await fetch (`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);
    if(!value.ok){
        throw new Error("There is no pokemon of this name");
        
    }
    const v = await value.json();
    const pokemonSprite =v.sprites.front_default;
    let imageElement = document.getElementById('pokemonSprite')
    imageElement.src =pokemonSprite;
   console.log(v)
    
} catch(error){
    console.log(error)
}
}

fetchData()
