import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  selectedMood: string = '';
  recipes: any[] = [];
  selectedRecipe: any = null;

  moodRecipes: any = {
    lazy: [
      {
        name: "Maggi",
        ingredients: ["Maggi packet", "Water", "Masala"],
        steps: [
          "Boil water",
          "Add Maggi noodles",
          "Add masala",
          "Cook for 2 minutes"
        ]
      }
    ],

    energetic: [
      {
        name: "Paneer Tikka",
        ingredients: ["Paneer", "Curd", "Spices"],
        steps: [
          "Marinate paneer",
          "Grill for 10 minutes",
          "Serve hot"
        ]
      }
    ],

    stressed: [
      {
        name: "Chocolate Cake",
        ingredients: ["Flour", "Cocoa powder", "Sugar", "Eggs"],
        steps: [
          "Mix ingredients",
          "Bake at 180°C",
          "Cool and serve"
        ]
      }
    ],

    romantic: [
      {
        name: "Pasta Alfredo",
        ingredients: ["Pasta", "Cream", "Garlic", "Cheese"],
        steps: [
          "Boil pasta",
          "Prepare sauce",
          "Mix and serve"
        ]
      }
    ],

    sad: [
      {
        name: "Pizza",
        ingredients: ["Base", "Cheese", "Sauce", "Veggies"],
        steps: [
          "Spread sauce",
          "Add toppings",
          "Bake",
          "Serve hot"
        ]
      }
    ]
  };

  selectMood(mood: string) {
    this.selectedMood = mood;
    this.recipes = this.moodRecipes[mood];
    this.selectedRecipe = null;
  }

  viewRecipe(recipe: any) {
    this.selectedRecipe = recipe;
  }
}