import { Injectable } from '@angular/core';
import { getString, setString, hasKey } from '@nativescript/core/application-settings';
import { environment } from '../environment';

const USERNAME_KEY = 'username';
const API_URL_KEY  = 'apiUrl';

@Injectable({ providedIn: 'root' })
export class SettingsService {
  get username(): string {
    return getString(USERNAME_KEY, '');
  }
  set username(v: string) {
    setString(USERNAME_KEY, v || '');
  }

  get apiBaseUrl(): string {
    return hasKey(API_URL_KEY) ? getString(API_URL_KEY)! : environment.defaultApiBaseUrl;
  }
  set apiBaseUrl(v: string) {
    setString(API_URL_KEY, v || environment.defaultApiBaseUrl);
  }
}