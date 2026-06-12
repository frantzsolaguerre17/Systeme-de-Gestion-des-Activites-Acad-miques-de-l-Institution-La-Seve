import { Component, OnInit } from '@angular/core';
import {EleveService} from '../../eleve.service';
import {AnneeAcademiqueService} from '../../../administration/annee-academique/annee-academique.service';
import {EleveparanneeacademiqueService} from '../eleveparanneeacademique.service';
import {PromotionService} from '../../../administration/promotion/promotion.service';
import {ClasseService} from '../../../administration/classe/classe.service';
import {AuthService} from '../../../../auth/auth.service';
import {NgForm} from '@angular/forms';
import {IEleveParAnneeAcademique} from '../../../../model/eleve-par-annee-academique.model';
import {IEleve} from '../../../../model/eleve.model';
import {IAnneeAcademique} from '../../../../model/annee-academique.model';
import {IPromotion} from '../../../../model/promotion.model';
import {IClasse} from '../../../../model/classe.model';
import {NzMessageService} from 'ng-zorro-antd';

@Component({
  selector: 'app-eleveparanneeacademique',
  templateUrl: './eleveparanneeacademique.component.html',
  styleUrls: ['./eleveparanneeacademique.component.css']
})
export class EleveparanneeacademiqueComponent implements OnInit {

  eleveParAnneeAcademique: IEleveParAnneeAcademique;
  eleveParAnneeAcademiques: IEleveParAnneeAcademique[];
  eleves: IEleve[];
  anneeAcademiques: IAnneeAcademique[];
  promotions: IPromotion[];
  classes: IClasse[];



  constructor(private eleveParAnneeAcademiqueService: EleveparanneeacademiqueService,
              private eleveService: EleveService,
              private anneeacademiqueService: AnneeAcademiqueService,
              private promotionService: PromotionService,
              private classeService: ClasseService,
              private authSevice: AuthService,
              private ms: NzMessageService) { }



  ngOnInit(): void {
    this.eleveParAnneeAcademiques = [];
    this.eleveParAnneeAcademique = {};
    this.onLoadAll();
  }




  onLoadAll() {
    this.eleveParAnneeAcademiqueService.query().subscribe(resp => {
      this.eleveParAnneeAcademiques = resp.body;
    }, error => {
      this.eleveParAnneeAcademiques = [];
      console.log('errror in load annee academique');
    });
    this.eleveService.query().subscribe(resp => {
      this.eleves = resp.body;
    });
    this.anneeacademiqueService.query().subscribe(resp => {
      this.anneeAcademiques = resp.body;
    });
    this.promotionService.query().subscribe(resp => {
      this.promotions = resp.body;
    });
    this.classeService.query().subscribe(resp => {
      this.classes = resp.body;
    });
  }





  onSave(f: NgForm) {
   // this.loadingForm = true;
    this.eleveParAnneeAcademique = f.value;
    this.eleveParAnneeAcademiqueService.create(this.eleveParAnneeAcademique).subscribe(
      resp => {
        this.eleveParAnneeAcademique = {};
        // this.loadingForm = false;
        this.ms.success('Eleve Enregistré');

      }, error => {
      this.ms.success('Désolé , Eleve N\'est pas Enregistré');
      console.log('ERROR HERE', error);
    });
  }



  onSearch(data: NgForm) {
   // this.loadingSearch = true;
    this.onLoadAll();
   // this.loadingSearch = false;

  }

}
