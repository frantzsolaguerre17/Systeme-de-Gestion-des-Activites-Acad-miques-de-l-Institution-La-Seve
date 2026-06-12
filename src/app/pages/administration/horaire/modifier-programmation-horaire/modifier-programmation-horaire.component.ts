import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd';
import { Subscription } from 'rxjs';
import { AuthService } from 'src/app/auth/auth.service';
import { Groupe } from 'src/app/model/groupe.model';
import { ProgrammationHoraireService } from '../programmation-horaire/programmation-horaire.service';
import * as moment from 'moment';
import { NgForm } from '@angular/forms';
import { IClasse } from 'src/app/model/classe.model';
import { IAnneeAcademique } from 'src/app/model/annee-academique.model';
import { ClasseService } from '../../classe/classe.service';
import { AnneeAcademiqueService } from '../../annee-academique/annee-academique.service';

@Component({
  selector: 'app-modifier-programmation-horaire',
  templateUrl: './modifier-programmation-horaire.component.html',
  styleUrls: ['./modifier-programmation-horaire.component.css']
})
export class ModifierProgrammationHoraireComponent implements OnInit {

  reqSub: Subscription;
  programmationHoraire: Groupe;
  isSpinning = false;
  idProgrammationH;

  classes: IClasse[];
  anneeAcademiques: IAnneeAcademique[];


  constructor(private actRoute: ActivatedRoute,
    private programmationHoraireService: ProgrammationHoraireService,
    private classeService: ClasseService,
    private anneeAcademiqueService: AnneeAcademiqueService,
    private router: Router,
    private authService: AuthService,
    private ms: NzMessageService) { }


  ngOnInit(): void {
    this.searchProgrammationHoraireId();
    this.loadAllAnneeAcademique();
    this.loadAllClasse();
  }


  // Search Programmation Horaire Id
  searchProgrammationHoraireId() {
    this.idProgrammationH = this.actRoute.snapshot.paramMap.get('id');

    this.isSpinning = true;
    this.reqSub = this.programmationHoraireService.find(this.idProgrammationH).finally(() => {
    }).subscribe(res => {
      this.programmationHoraire = res.body;
      this.isSpinning = false;

    }, error => {
      console.log('ERROR HERE =>', error);
    });
  }



   // Switch to List Programation Horaire
   onSwitchToListProgrammationH() {
    this.router.navigate(['liste-programmation-cours']);
  }



  // Submit Update Programmation Horaire
  onSubmitUpdateProgrammationHoraire(programmationHoraireUpdateForm: NgForm) {
    this.isSpinning = true;
    const tmpProgrammationH: Groupe = programmationHoraireUpdateForm.value;
    tmpProgrammationH.lastModifiedBy = this.authService.getConnectedUser().sub;
    tmpProgrammationH.lastModifiedDate = moment();
    tmpProgrammationH.createdBy = this.authService.getConnectedUser().sub;
    tmpProgrammationH.createdDate = moment();

    tmpProgrammationH.description = programmationHoraireUpdateForm.value.description;
    tmpProgrammationH.classe = programmationHoraireUpdateForm.value.classe;
    tmpProgrammationH.anneeAcademique = programmationHoraireUpdateForm.value.anneeAcademique;

    this.reqSub = this.programmationHoraireService.update(tmpProgrammationH).finally(() => {
    }).subscribe(res => {
      this.ms.success('Programmation Horaire Modifié');
      this.onSwitchToListProgrammationH();
      this.isSpinning = false;
    }, error => {
      this.ms.error('Erreur, Programmation Horaire Non Modifié');
    });
  }


  // Load All Classes
  loadAllClasse() {
    this.isSpinning = true;
    // if (this.authService.isSuperAdmin()) {
    this.reqSub = this.classeService.query().finally(() => {
    }).subscribe(res => {
      this.classes = res.body;
      this.isSpinning = false;

    }, error => {
      console.log('ERROR HERE', error);
    });
    //  }
  }


   // Load All Annee Academiques
   loadAllAnneeAcademique() {
    this.isSpinning = true;
    // if (this.authService.isSuperAdmin()) {
    this.reqSub = this.anneeAcademiqueService.query().finally(() => {
    }).subscribe(res => {
      this.anneeAcademiques = res.body;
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
