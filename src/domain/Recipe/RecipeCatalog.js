

export class Recipes{
    constructor(recipes = [], ingredients = []){
        this.recipes = recipes;
        this.ingredients = ingredients;
    }

    findRecipeById(id){
        return this.recipes.find((recipe) => recipe.id === id);
    }
    findIngredientById(id){

    }

    searchRecipes(query){
        
    }

}