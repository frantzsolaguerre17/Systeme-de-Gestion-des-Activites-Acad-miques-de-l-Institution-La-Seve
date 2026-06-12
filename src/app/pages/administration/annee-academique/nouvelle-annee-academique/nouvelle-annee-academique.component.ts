import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NzMessageService, NzModalService } from 'ng-zorro-antd';
import { AuthService } from 'src/app/auth/auth.service';
import { IAnneeAcademique } from 'src/app/model/annee-academique.model';
import { AnneeAcademiqueService } from '../annee-academique.service';
import * as moment from 'moment';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-nouvelle-annee-academique',
  templateUrl: './nouvelle-annee-academique.component.html',
  styleUrls: ['./nouvelle-annee-academique.component.css']
})
export class NouvelleAnneeAcademiqueComponent implements OnInit {

  isSpinning = false;
  anneeAcademique: IAnneeAcademique;
  anneeAcademiques: IAnneeAcademique[];
  anneeAcad: IAnneeAcademique;

  countNumber: number;

   loginError;

  constructor(private router: Router,
    private authService: AuthService,
    private ms: NzMessageService,
    private anneeAcademiqueService: AnneeAcademiqueService) { }

  ngOnInit(): void {
    this.anneeAcademiques = [];
    this.anneeAcademique = {};
  }


  onSubmitFormAnneeAcademique(fAnneeAcademique: NgForm) {
    this.isSpinning = true;
    const formAnneeAcademique: IAnneeAcademique = fAnneeAcademique.value;
    formAnneeAcademique.createdBy = this.authService.getConnectedUser().sub;
    formAnneeAcademique.createdDate = moment();
    formAnneeAcademique.lastModifiedBy = this.authService.getConnectedUser().sub;
    formAnneeAcademique.lastModifiedDate = moment();
    formAnneeAcademique.description = fAnneeAcademique.value.description;
    formAnneeAcademique.statut = fAnneeAcademique.value.statut;

    this.anneeAcademiqueService.create(formAnneeAcademique).finally(() => {
    }).subscribe(res => {
      this.isSpinning = false;
      this.ms.success('Annee Academique enregistré avec succès');
      this.onListAnneeAcademique();
      this.onLoad();
   
    }, error => {

      if(error.status == '500'){
        this.loginError = 'Désolé, Annee Academique Existe Déjà';
        error = this.loginError;
        this.ms.error(error);
      }else{
        this.loginError = 'Désolé, Annee Academique N\'est pas enregistré';
        error = this.loginError;
        this.ms.error(error);
      }

      //this.ms.error('Désolé, Annee Academique N\'est pas enregistré', error.detail);
      this.isSpinning = false;
      console.log('ERROR HERE', error);
    });
  }


  onLoad() {
    this.isSpinning = true;
    this.anneeAcademiqueService.query().
    subscribe(res => {
    this.anneeAcademiques = res.body;
    this.isSpinning = false;
    this.countNumber = this.anneeAcademiques.length;
    }, error => {
      this.anneeAcademiques = [];
    });
  }
  

  onListAnneeAcademique() {
    this.router.navigate(['liste-annee-academique']);
    // console.log('MANUFACTURER DATA', this.manufacturer);
  }

}
