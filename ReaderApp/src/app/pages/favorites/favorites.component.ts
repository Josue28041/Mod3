import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { AppState } from '../../store/reducer';
import { Observable } from 'rxjs';
import { Item } from '../../models/item.model';
import { selectFavorites } from '../../store/selectors';
import * as Actions from '../../store/actions';

@Component({
  selector: 'ns-favorites',
  templateUrl: './favorites.component.html'
})
export class FavoritesComponent {
  favorites$: Observable<Item[]> = this.store.select(selectFavorites);

  constructor(private store: Store<AppState>) {}

  readNow(item: Item) {
    this.store.dispatch(Actions.readNow({ item }));
  }
}