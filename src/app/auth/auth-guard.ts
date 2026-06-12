import {ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree} from '@angular/router';
import {Injectable} from '@angular/core';
import {AuthService} from './auth.service';
import {Observable} from 'rxjs';

@Injectable()
export class AuthGuard implements CanActivate {

  constructor(private router: Router,
              private authService: AuthService) {

  }

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {

    console.log(state.url.replace(/\//g, ''));
    const pathReq = state.url.replace(/\//g, '');

    if (this.authService.getToken() && !this.authService.isTokenExpired()) {
        this.authService.getTokenInfo();
        return true;
    } else {
      this.router.navigate(['/login'], {queryParams: {returnUrl: state.url}});
      return false;
    }
  }



  canActivateChild(childRoute: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean> | Promise<boolean> | boolean {
    if (this.authService.getToken() && !this.authService.isTokenExpired()) {
      return this.getPermission(state.url);
    } else {
      this.router.navigate(['login']);
      return false;
    }
  }



  getPermissionRight(permission: string[]): boolean {
    let stat = false;
    for (let i = 0; i < permission.length; i++) {
      for (let j = 0; j < this.authService.getRights().length; j++) {
        if (permission[i] === this.authService.getRights()[j]) {
          stat =  true;
          return stat;
        }
      }
    }
    return false;
  }



  getPermission(path: string): boolean {
    let data = false;
    if ((path === '/liste-classe' || path.startsWith('/modifier-classe'))
      && this.getPermissionRight(['classe']) === true) {
      data = true;
   } else if (path === 'liste-eleve' && this.getPermissionRight(['inscription']) === true) {
      data = true;
    } /* else if (path.startsWith('/etudiant/paiement') && this.getPermissionRight(['paiement']) === true) {
      data = true;
    } else if ((path === '/moyenne' || path === '/note' || path === '/note/saisie-note' || path.startsWith('/note/update_note/'))
      && this.getPermissionRight(['bulletin']) === true) {
      data = true;
    } else if (path.startsWith('/audit-detail/transaction-banque') && this.getPermissionRight(['audit']) === true) {
      data = true;
    } else if ((path === '/note/releve' || path === '/note/saisir_note_par_groupe' || path === 'note/saisie-note')
      && this.getPermissionRight(['releveNote']) === true) {
      data = true;
    } else if (path === '/professeurpeople' && this.getPermissionRight(['professeur']) === true) {
      data = true;
    } else if ((path.startsWith('/professeur/progemmation-cours/detail/') || path === '/professeur/progemmation-cours')
      && this.getPermissionRight(['horaire']) === true) {
      data = true;
    } else if ((path === '/cours' || path.startsWith('/cours/edit')) && this.getPermissionRight(['cours']) === true) {
      data = true;
    } else if ((path === '/departement' || path.startsWith('/departement/edit')) && this.getPermissionRight(['departement']) === true) {
      data = true;
    } else if ((path === '/option-discipline' || path.startsWith('/option-discipline/edit'))
      && this.getPermissionRight(['discipline']) === true) {
      data = true;
    } else if (path === '/salle' && this.getPermissionRight(['salle']) === true) {
      data = true;
    } else if ((path === '/modalite' || path.startsWith('/modalite/edit/modalite-paiement/'))
      && this.getPermissionRight(['modalite']) === true) {
      data = true;
    } else if (path === '/annee-academique' && this.getPermissionRight(['anneeAcademique']) === true) {
      data = true;
    } else if (path === '/promotion' && this.getPermissionRight(['promotion']) === true) {
      data = true;
    } else if (path === '/app/session' && this.getPermissionRight(['sessionUniversite']) === true) {
      data = true;
    } else if ((path === '/utilisateur' || path.startsWith('/utilisateur/info') ) && this.getPermissionRight(['utilisateur']) === true) {
      data = true;
    } else if ((path === '/poste' || path.startsWith('/poste/edit')) && this.getPermissionRight(['poste']) === true) {
      data = true;
    } else if (path === '/utilisateur/profile') {
      data = true;
    } else if ( path.startsWith('/etudiant/inscription/detail') &&  this.getPermissionRight(['inscription']) === true) {
      data = true;
    } else if ( path.startsWith('/portail/etudiant') || path.startsWith('/portail/professeur')) {
      data = true;
    } */else {
      this.router.navigate(['not-found']);
    }
    return data;
  }

}

