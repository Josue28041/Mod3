import { Component } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { Item } from '../../models/item.model';
import { Store } from '@ngrx/store';
import { AppState } from '../../store/reducer';
import * as Actions from '../../store/actions';
import { Observable } from 'rxjs';
import { selectNowReading } from '../../store/selectors';

@Component({
  selector: 'ns-home',
  templateUrl: './home.component.html'
})
export class HomeComponent {
  query = '';
  results: Item[] = [];
  nowReading$: Observable<Item[]> = this.store.select(selectNowReading);

  constructor(private api: ApiService, private store: Store<AppState>) {}

  onSearch() {
    this.api.search(this.query).subscribe(items => this.results = items);
  }

  toggleFav(item: Item) {
    this.store.dispatch(Actions.toggleFavorite({ item }));
  }

  readNow(item: Item) {
    this.store.dispatch(Actions.readNow({ item }));
  }
}