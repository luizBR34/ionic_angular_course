import { Component, OnInit } from '@angular/core';
import {
  IonHeader,
  IonTitle,
  IonToolbar,
  IonLabel,
  IonContent,
  IonList,
  IonItem,
  IonAvatar,
} from '@ionic/angular/standalone';
import { Recipe } from './recipe.model';
import { CommonModule } from '@angular/common';
import { RecipesService } from './recipes.service';

@Component({
  selector: 'app-recipes',
  templateUrl: './recipes.page.html',
  styleUrls: ['./recipes.page.scss'],
  imports: [
    IonHeader,
    IonTitle,
    IonToolbar,
    IonContent,
    IonItem,
    IonAvatar,
    IonList,
    IonLabel,
    CommonModule,
  ],
})
export class RecipesPage implements OnInit {
  recipes: Recipe[] = [];

  constructor(private recipesService: RecipesService) {}

  ngOnInit() {
    this.recipes = this.recipesService.allRecipes;
  }
}
