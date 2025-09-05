import { createFeatureSelector, createSelector } from '@ngrx/store';
import { AppState } from './reducer';

export const selectApp        = createFeatureSelector<AppState>('app');
export const selectFavorites  = createSelector(selectApp, s => s.favorites);
export const selectNowReading = createSelector(selectApp, s => s.nowReading);