import { Component, OnInit } from '@angular/core';
import {Subscription} from 'rxjs';
import {ActivatedRoute, Router} from '@angular/router';
import {ClasseService} from '../classe.service';
import {AuthService} from '../../../../auth/auth.service';
import {NzMessageService} from 'ng-zorro-antd';
import {Classe, IClasse} from '../../../../model/classe.model';
import * as moment from 'moment';
import {NgForm} from '@angular/forms';
import {SectionService} from '../../section/section.service';
import {ISection} from '../../../../model/section.model';


@Component({
  selector: 'app-modifier-classe',
  templateUrl: './modifier-classe.component.html',
  styleUrls: ['./modifier-classe.component.css']
})
export class ModifierClasseComponent implements OnInit {

  reqSub: Subscription;
  classe: IClasse;
  isSpinning = false;
  idClasse;

  sections: ISection[];



  constructor(private actRoute: ActivatedRoute,
              private classeService: ClasseService,
              private sectionService: SectionService,
              private router: Router,
              private authService: AuthService,
              private ms: NzMessageService) { }

  ngOnInit(): void {
    this.searchClasseId();
    this.loadAllSection();
  }



  // Search Classe Id
  searchClasseId() {
    this.idClasse = this.actRoute.snapshot.paramMap.get('id');

    this.isSpinning = true;
    this.reqSub = this.classeService.find(this.idClasse).finally(() => {
    }).subscribe(res => {
      this.classe = res.body;
      this.isSpinning = false;

    }, error => {
      console.log('ERROR HERE =>', error);
    });
  }



  // Switch to List Classe
  onSwitchToListClasse() {
    this.router.navigate(['liste-classe']);
  }



  // Submit Update Classse
  onSubmitUpdateClasse(classeUpdateForm: NgForm) {
    this.isSpinning = true;
    const tmpClasse: Classe = classeUpdateForm.value;
    tmpClasse.lastModifiedBy = this.authService.getConnectedUser().sub;
    tmpClasse.lastModifiedDate = moment();
    tmpClasse.createdBy = this.authService.getConnectedUser().sub;
    tmpClasse.createdDate = moment();
    tmpClasse.code = classeUpdateForm.value.code;
    tmpClasse.nom = classeUpdateForm.value.nom;
    tmpClasse.section.nom = classeUpdateForm.value.section.nom;
    this.reqSub = this.classeService.update(tmpClasse).finally(() => {
    }).subscribe(res => {
      this.ms.success('Classe Modifié');
      this.onSwitchToListClasse();
      this.isSpinning = false;
    }, error => {
      this.ms.error('Erreur, Classe Non Modifié');
      console.log('ERROR HERE =>', error);
    });
  }

  // Load All Section
  loadAllSection() {
    this.isSpinning = true;
    // if (this.authService.isSuperAdmin()) {
    this.reqSub = this.sectionService.query().finally(() => {
    }).subscribe(res => {
      this.sections = res.body;
      this.isSpinning = false;

    }, error => {
      console.log('ERROR HERE', error);
    });
    //  }
  }


  compareWithEntity(param1: any, param2: any): boolean{
    if(param1 && param2){
      return  param1.id === param2.id;
    }else {
      return false;
    }
  }

}
