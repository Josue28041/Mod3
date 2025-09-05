import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Item } from '../models/item.model';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { SettingsService } from './settings.service';

@Injectable({ providedIn: 'root' })
export class ApiService {
  constructor(private http: HttpClient, private settings: SettingsService) {}

  search(q: string): Observable<Item[]> {
    const base = this.settings.apiBaseUrl.replace(/\/$/, '');
    const url  = `${base}/api/items?q=${encodeURIComponent(q || '')}`;
    return this.http.get<{count:number, items:Item[]}>(url).pipe(map(r => r.items));
  }
}