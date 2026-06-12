import {Component, OnInit} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit{
  isCollapsed = false;

  ngOnInit(): void {
  }

  constructor(private  translates: TranslateService) {
    translates.addLangs(['English', 'Español', 'Français', 'kreyol']);
    translates.setDefaultLang('Français');

    const browserLang = translates.getBrowserLang();
    translates.use(browserLang.match(/English|Français|Kreyol|Español/) ? browserLang : 'Français');

  }
}
