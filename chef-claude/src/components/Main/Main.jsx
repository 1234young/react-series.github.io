
import { useState } from "react";
import './Main.css'

export default function Main() {
   const [ingredients, setIngredients] = useState([])
    
    const ingredientsListItems = ingredients.map(ingredient => (
      <li key={ingredient}>{ingredient}</li>
    ))

    function addIngredient(formData) {
        const newIngredient = formData.get("ingredient")
        setIngredients(prevIngredients => [...prevIngredients, newIngredient])
    }

  return (
    <>
    <section>
      <div className="content">
        <h2>Welcome to Chef Claude's Culinary Delights!</h2>
        <p >Discover delicious recipes and cooking tips.</p>
      </div>

      <main className="add-ingredient-form">
        <form action={addIngredient} >  
            <input type="text" placeholder="e.g ginger"  aria-label="Add ingredient" name="ingredient"/>
            <button type="submit" >Add Ingredient</button>
        </form>
      </main>

      <div className="ingredient-list">
        <ul>
          {ingredientsListItems}
        </ul>
      </div>

      {ingredients.length > 0 && 
        <div className="ingredients-section">
        <div className="on-hand">
          <h2>Ingredients on hand:</h2>
          <ul className="ingredients-list" aria-live="polite">{ingredientsListItems}</ul>
        </div>
        
        { ingredients.length > 3 && <div className="get-recipe-container">
          <div>      
           <h3>Ready for a recipe?</h3>
           <p>Generate a recipe from your list of ingredients.</p>
          </div>
          <button>Get a recipe</button>
        </div>}
      </div>}
    </section> 
    </>
    
  )
}

