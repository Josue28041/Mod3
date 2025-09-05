import { Component, OnInit } from '@angular/core';
import { SettingsService } from '../../services/settings.service';

@Component({
  selector: 'ns-settings',
  templateUrl: './settings.component.html'
})
export class SettingsComponent implements OnInit {
  username = '';
  apiUrl = '';

  constructor(private settings: SettingsService) {}

  ngOnInit() {
    this.username = this.settings.username || '';
    this.apiUrl = this.settings.apiBaseUrl || '';
  }

  save() {
    this.settings.username = this.username;
    this.settings.apiBaseUrl = this.apiUrl;
  }
}