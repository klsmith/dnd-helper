import {Routes} from '@angular/router';
import {GameViewComponent} from './game-view/game-view.component';
import {CharacterSheetComponent} from './character-sheet/character-sheet.component';
import {ColesCharacterSheetComponent} from './coles-character-sheet/coles-character-sheet.component';

export const routes: Routes = [
  {path: '', pathMatch: 'full', redirectTo: 'game'},
  {path: 'game', component: GameViewComponent},
  {path: 'sheet', component: CharacterSheetComponent},
  {path: 'coles-sheet', component: ColesCharacterSheetComponent},
];
