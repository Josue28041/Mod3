import { createAction, props } from '@ngrx/store';
import { Item } from '../models/item.model';

export const toggleFavorite = createAction('[Items] Toggle Favorite', props<{ item: Item }>());
export const readNow        = createAction('[Items] Read Now', props<{ item: Item }>());
export const clearReadNow   = createAction('[Items] Clear Read Now');