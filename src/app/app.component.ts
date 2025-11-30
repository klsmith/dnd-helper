import {Component} from '@angular/core';
import {IsActiveMatchOptions, RouterLink, RouterLinkActive, RouterOutlet} from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {

  readonly routerLinkActiveOptions: IsActiveMatchOptions = {
    queryParams: 'ignored',
    paths: "subset",
    fragment: "exact",
    matrixParams: "ignored",
  };

  navOptions = [
    {display: 'Game', route: '/game'},
    {display: 'Character Sheet', route: '/sheet'},
    {display: 'Cole\'s Character Sheet', route: '/coles-sheet'}
  ]

}
