import { Component, OnInit } from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {NzModalService} from 'ng-zorro-antd';
import {AuthService} from '../../auth/auth.service';
import {TranslateService} from '@ngx-translate/core';
import {DatePipe} from "@angular/common";

@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.css']
})
export class LayoutComponent implements OnInit {

  isCollapsed = false;
  connectedUseer;
  radioValue = 'A';

 // let myDate : Date = new Date() ;

  myDate = new Date();

  isActive = false;
  collapsed = false;
  showMenu: string;
  pushRightClass: string;
  userAuth: string;
  prenomUser = '';
  right: string[];
  reactiveLoop = true;

  constructor(private router: Router,
              public authService: AuthService,
              private modal: NzModalService,
              public activedRoute: ActivatedRoute,
              public translate: TranslateService) {

    // this.myDate = this.datePipe.transform(this.myDate, 'dd-MM-yyyy');

  }

  ngOnInit(): void {
    this.getConnectedUser();
    this.pushRightClass = 'push-right';
    this.userAuth = this.authService.getTokenInfo().sub;
   // this.getPermission(['professeur']);
  }

  onLogOut() {
    this.modal.confirm({
      nzTitle: 'Voulez vous vraiment deconnecter ?',
      nzOkText: 'Oui',
      nzOnOk: () => this.switchOnLogin(),
      nzCancelText: 'Annuler',
      nzOnCancel: () => console.log('annuler')
    });
  }


  switchOnLogin() {
    this.authService.clearToken().subscribe(
     res => {
        this.authService.removeAutentticationToken();
    }
    );
    this.router.navigate(['login']);
  }


  getConnectedUser(){
   this.connectedUseer = this.authService.getConnectedUser().sub;
   this.prenomUser = this.authService.getPoste().toLocaleUpperCase();

   console.log('USER NAME=====>', this.connectedUseer);
   console.log('USER RIGHTS=====>', this.authService.getRights().toString());
  }


  getPermission(permission: string[]): boolean {
    let stat = false;
    this.right = this.authService.getRights();
    for (let i = 0; i < permission.length; i++) {
      for (let j = 0; j < this.right.length; j++) {
       // console.log('LES PERMISSIONS SONT ICI OK ===>', this.right.toString());

        if (permission[i] === this.right[j]) {
         // console.log('PERMISSION DE [I]', permission[i]);
          stat = true;
         // console.log('PERMISSIONNNNNNN', this.right);

          return stat;

        }
      }
    }
    return false;
  }
}
