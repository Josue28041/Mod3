import { createReducer, on } from '@ngrx/store';
import { Item } from '../models/item.model';
import * as Actions from './actions';

export interface AppState {
  favorites: Item[];
  nowReading: Item[];
}

export const initialState: AppState = {
  favorites: [],
  nowReading: []
};

function toggle(arr: Item[], item: Item): Item[] {
  return arr.some(x => x.id === item.id)
    ? arr.filter(x => x.id !== item.id)
    : [...arr, item];
}

export const appReducer = createReducer(
  initialState,
  on(Actions.toggleFavorite, (state, { item }) => ({
    ...state,
    favorites: toggle(state.favorites, item)
  })),
  on(Actions.readNow, (state, { item }) => ({
    ...state,
    nowReading: state.nowReading.some(x => x.id === item.id) ? state.nowReading : [item, ...state.nowReading]
  })),
  on(Actions.clearReadNow, (state) => ({ ...state, nowReading: [] }))
);