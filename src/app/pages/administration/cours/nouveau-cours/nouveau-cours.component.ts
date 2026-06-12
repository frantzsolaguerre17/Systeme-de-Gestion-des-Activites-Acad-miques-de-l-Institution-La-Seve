import { Component, OnInit } from '@angular/core';
import {ICours} from '../../../../model/cours.model';
import {Subscription} from 'rxjs';
import {IClasse} from '../../../../model/classe.model';
import {CoursService} from '../cours.service';
import {AuthService} from '../../../../auth/auth.service';
import {ClasseService} from '../../classe/classe.service';
import {Router} from '@angular/router';
import {FormControl, FormGroup, NgForm, Validators} from '@angular/forms';
import * as moment from 'moment';
import {NzMessageService} from 'ng-zorro-antd';

@Component({
  selector: 'app-nouveau-cours',
  templateUrl: './nouveau-cours.component.html',
  styleUrls: ['./nouveau-cours.component.css']
})
export class NouveauCoursComponent implements OnInit {

  cours: ICours[];
  cour: ICours;
  reqSub: Subscription;
  isSpining = false;
  clss: IClasse[];

  formCours: FormGroup;
  loginError;


  constructor(private coursService: CoursService,
              private authService: AuthService,
              private classeService: ClasseService,
              private router: Router,
              private ms: NzMessageService) { }


  ngOnInit(): void {
    this.loadClasse();
    this.onLoad();
    this.cour = {};
  }


  onLoad() {
    this.reqSub = this.coursService.query().subscribe(res => {
      this.cours = res.body;
    }, () => {
      this.cours = [];
    });
    /*this.reqSub = this.classeService.query().subscribe(resp => {
      this.clss = resp.body;
    });*/
  }



  onSave(form: NgForm) {
    this.isSpining = true;
    this.cour = form.value;
    this.cour.createdBy = this.authService.getConnectedUser().sub;
    this.cour.createdDate = moment();
    this.cour.lastModifiedBy = this.authService.getConnectedUser().sub;
    this.cour.lastModifiedDate = moment();
    this.cour.code = this.generateCode(this.cour.description);
    this.coursService.create(this.cour).subscribe(() => {
      // form.reset();
      this.onLoad();
      this.onListCours();
      this.cour = {};
      this.ms.success('Cours enregistré');
      console.log('COURS HERE ===>', this.cour.classes);
      this.isSpining = false;
      // this.onHideFormEditor();
    }, error => {
      if(error.status == '500'){
        this.loginError = 'Désolé, Cours Existe Déjà';
        error = this.loginError;
        this.ms.error(error);
      }else{
        this.loginError = 'Désolé, Cours N\'est pas enregistré';
        error = this.loginError;
        this.ms.error(error);
      }
 
      this.isSpining = false;
    //  this.ms.error('Cours N\'est pas enregistré', err.error.detail);
      console.log('ERROR HERE ===>', error.error.detail);

    });
  }




  private generateCode(desc: string): string {
    const rand = Math.floor(Math.random() * 99) + 1;
    return (desc.substr(0, 3) + '-' + rand).toUpperCase();
  }



  onListCours() {
    this.router.navigate(['liste-cours']);
  }



  loadClasse() {
    this.reqSub = this.classeService.query().finally(() => {

    }).subscribe(res => {
      this.clss = res.body;
      console.log('CLASSE', this.clss);
    }, error => {

    });
  }

}
