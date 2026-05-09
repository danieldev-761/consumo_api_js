const searchBtn = document.getElementById("searchBtn");
const result = document.getElementById("result");

searchBtn.addEventListener("click", async () => {

    const cocktailName = document.getElementById("cocktailInput").value;

    const url = `https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${cocktailName}`;

    try{

        const response = await fetch(url);

        const data = await response.json();

        if(!data.drinks){
            result.innerHTML = `
                <p>Cocktail not found.</p>
            `;
            return;
        }

        const drink = data.drinks[0];

        let ingredients = "";

        for(let i = 1; i <= 15; i++){

            const ingredient = drink[`strIngredient${i}`];

            if(ingredient){
                ingredients += `
                    <li>${ingredient}</li>
                `;
            }
        }




        result.innerHTML = `
        
            <div class="card">

                <h2>${drink.strDrink}</h2>

                <img 
                    src="${drink.strDrinkThumb}" 
                    alt="${drink.strDrink}"
                >

                <h3>Ingredients</h3>

                <ul>
                    ${ingredients}
                </ul>

                <h3>Instructions</h3>

                <p>${drink.strInstructions}</p>

            </div>

        `;

    }catch(error){

        result.innerHTML = `
            <p>Error while using the API.</p>
        `;

        console.log(error);
    }

});