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
import { AppRoutingModule } from '../app-routing.module';

@Component({
  selector: 'app-recipes',
  templateUrl: './recipes.page.html',
  styleUrls: ['./recipes.page.scss'],
  standalone: false,
})
export class RecipesPage implements OnInit {
  recipes: Recipe[] = [];

  constructor(private recipesService: RecipesService) {}

  ngOnInit() {
    this.recipesService.allRecipes.subscribe((recipes) => {
      this.recipes = recipes;
    });
  }
}
