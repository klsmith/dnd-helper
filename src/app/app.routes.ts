import {Routes} from '@angular/router';
import {GameViewComponent} from './game-view/game-view.component';
import {CharacterSheetComponent} from './character-sheet/character-sheet.component';

export const routes: Routes = [
  {path: '', pathMatch: 'full', redirectTo: 'game'},
  {path: 'game', component: GameViewComponent},
  {path: 'sheet', component: CharacterSheetComponent},
];
