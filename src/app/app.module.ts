import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { IconsProviderModule } from './icons-provider.module';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {HTTP_INTERCEPTORS, HttpClient, HttpClientModule} from '@angular/common/http';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { fr_FR } from 'ng-zorro-antd/i18n';
import {CommonModule, registerLocaleData} from '@angular/common';
import fr from '@angular/common/locales/fr';
import { LayoutComponent } from './layout/layout/layout.component';
import {LayoutModule} from './layout/layout.module';
import {NgZorroAntdModule, NzIconModule} from 'ng-zorro-antd';
import {RouterModule} from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import {AuthInterceptorService} from './auth/auth-interceptor.service';
import {AuthGuard} from './auth/auth-guard';
import {AuthService} from './auth/auth.service';
import {LocalStorageService, SessionStorageService} from 'ng2-webstorage';
import {PagesModule} from './pages/pages.module';
import {ChartsModule} from 'ng2-charts';
import {TranslateLoader, TranslateModule} from '@ngx-translate/core';
import {TranslateHttpLoader} from '@ngx-translate/http-loader';
import {NgWizardConfig, NgWizardModule, THEME} from 'ng-wizard';
import {FormWizardModule} from 'angular-wizard-form/dist';
import {ArchwizardModule} from 'angular-archwizard';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';


export function HttpLoaderFactory(httpClient: HttpClient) {
  return new TranslateHttpLoader(httpClient);
}

const ngWizardConfig: NgWizardConfig = {
  theme: THEME.default,
  // cycleSteps: true
};

@NgModule({
  declarations: [
    AppComponent,
    LayoutComponent,
    LoginComponent
  ],
  imports: [
    CommonModule,
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    RouterModule,
    FormsModule,
    HttpClientModule,
    IconsProviderModule,
    NgZorroAntdModule,
    HttpClientModule,
    BrowserAnimationsModule,
    NzIconModule,
    PagesModule,
    ChartsModule,
    FormWizardModule,
    ArchwizardModule,
    NgWizardModule.forRoot(ngWizardConfig),
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient],
      },
    }),
    NgbModule

  ],
  providers: [{ provide: HTTP_INTERCEPTORS,
                useClass: AuthInterceptorService,
                 multi: true},
    SessionStorageService,
    LocalStorageService,
    AuthGuard,
    AuthService,
    AuthInterceptorService],
  bootstrap: [AppComponent]
})
export class AppModule { }
