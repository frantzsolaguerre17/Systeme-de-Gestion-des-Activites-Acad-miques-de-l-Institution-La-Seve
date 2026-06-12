import { Component, OnInit } from '@angular/core';
import {Subscription} from 'rxjs';
import {Classe, IClasse} from '../../../../model/classe.model';
import {AnneeAcademique, IAnneeAcademique} from '../../../../model/annee-academique.model';
import {ActivatedRoute, Router} from '@angular/router';
import {ClasseService} from '../../classe/classe.service';
import {AuthService} from '../../../../auth/auth.service';
import {NzMessageService} from 'ng-zorro-antd';
import {AnneeAcademiqueService} from '../annee-academique.service';
import {NgForm} from '@angular/forms';
import * as moment from 'moment';

@Component({
  selector: 'app-modifier-annee-academique',
  templateUrl: './modifier-annee-academique.component.html',
  styleUrls: ['./modifier-annee-academique.component.css']
})
export class ModifierAnneeAcademiqueComponent implements OnInit {

  reqSub: Subscription;
  anneeacademique: IAnneeAcademique;
  isSpinning = false;
  idAnneeAcademique;

  constructor(private actRoute: ActivatedRoute,
              private anneeAcademiqueService: AnneeAcademiqueService,
              private router: Router,
              private authService: AuthService,
              private ms: NzMessageService) { }

  ngOnInit(): void {
    this.searchAnneeAcademiqueId();
  }


  // Search AnneeAcademique Id
  searchAnneeAcademiqueId() {
    this.idAnneeAcademique = this.actRoute.snapshot.paramMap.get('id');

    this.isSpinning = true;
    this.reqSub = this.anneeAcademiqueService.find(this.idAnneeAcademique).finally(() => {
    }).subscribe(res => {
      this.anneeacademique = res.body;
      this.isSpinning = false;

    }, error => {
      console.log('ERROR HERE =>', error);
    });
  }



  // Switch to List Annee Academique
  onSwitchToListAnneeAcademique() {
    this.router.navigate(['liste-annee-academique']);
  }



  // Submit Update Annee Academique
  onSubmitUpdateAnneeAcademique(anneeAcademiqueUpdateForm: NgForm) {
    this.isSpinning = true;
    const tmpAnneeAcademique: AnneeAcademique = anneeAcademiqueUpdateForm.value;
    tmpAnneeAcademique.lastModifiedBy = this.authService.getConnectedUser().sub;
    tmpAnneeAcademique.lastModifiedDate = moment();
    tmpAnneeAcademique.createdBy = this.authService.getConnectedUser().sub;
    tmpAnneeAcademique.createdDate = moment();

    tmpAnneeAcademique.description = anneeAcademiqueUpdateForm.value.description;
    tmpAnneeAcademique.statut = anneeAcademiqueUpdateForm.value.statut;
    this.reqSub = this.anneeAcademiqueService.update(tmpAnneeAcademique).finally(() => {
    }).subscribe(res => {
      this.ms.success('Annee Academique Modifié');
      this.onSwitchToListAnneeAcademique();
      this.isSpinning = false;
    }, error => {
      this.ms.error('Erreur, Annee Academique Non Modifié');
    });
  }

}
