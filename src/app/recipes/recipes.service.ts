import { Injectable } from '@angular/core';
import { Recipe } from './recipe.model';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class RecipesService {
  private recipes = new BehaviorSubject<Recipe[]>([
    {
      id: 'r1',
      title: 'Spaghetti Carbonara',
      imageUrl:
        'https://www.allrecipes.com/thmb/a_0W8yk_LLCtH-VPqg2uLD9I5Pk=/0x512/filters:no_upscale():max_bytes(150000):strip_icc()/11973-spaghetti-carbonara-ii-DDMFS-4x3-6edea51e421e4457ac0c3269f3be5157.jpg',
      ingredients: ['Spaghetti', 'Eggs', 'Pancetta', 'Parmesan Cheese'],
    },
    {
      id: 'r2',
      title: 'Chicken Curry',
      imageUrl:
        'https://feastwithsafiya.com/wp-content/uploads/2022/03/chicken-curry-recipe.jpg',
      ingredients: ['Chicken', 'Curry Powder', 'Coconut Milk', 'Onions'],
    },
  ]);

  get allRecipes() {
    return this.recipes.asObservable();
  }

  getRecipe(recipeId: string): Recipe {
    const recipe = this.recipes.value.find((recipe) => recipe.id === recipeId);

    if (!recipe) {
      throw new Error('Recipe not found');
    }

    return { ...recipe };
  }

  deleteRecipe(recipeId: string) {
    const updated = this.recipes.value.filter((recipe) => recipe.id !== recipeId);
    this.recipes.next(updated);
  }
}
