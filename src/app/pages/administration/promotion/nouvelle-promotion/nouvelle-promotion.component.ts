import { Component, OnInit } from '@angular/core';
import {IPromotion} from '../../../../model/promotion.model';
import {IAnneeAcademique} from '../../../../model/annee-academique.model';
import {NzMessageService, NzModalService} from 'ng-zorro-antd';
import {Router} from '@angular/router';
import {AuthService} from '../../../../auth/auth.service';
import {AnneeAcademiqueService} from '../../annee-academique/annee-academique.service';
import {PromotionService} from '../promotion.service';
import {NgForm} from '@angular/forms';
import * as moment from 'moment';

@Component({
  selector: 'app-nouvelle-promotion',
  templateUrl: './nouvelle-promotion.component.html',
  styleUrls: ['./nouvelle-promotion.component.css']
})
export class NouvellePromotionComponent implements OnInit {

  promotions: IPromotion[];
  anneeAcademiques: IAnneeAcademique[];
  promotion: IPromotion;


  constructor(private router: Router,
              public authService: AuthService,
              private ms: NzMessageService,
              private anneeAcademiqueService: AnneeAcademiqueService,
              private promotionService: PromotionService) { }

  ngOnInit(): void {

    this.promotion = {};
    this.promotions = [];
    this.onLoad();
  }



  onLoad()  {
    this.promotionService.query().subscribe(res => {
      this.promotions = res.body;
    }, error => {
      this.promotions = [];
      console.log(error.message);
    });
    this.anneeAcademiqueService.query().subscribe(resp => {
      this.anneeAcademiques = resp.body;
    }, error => {
      this.anneeAcademiques = [];
      console.log('error ', error);
    });
  }



  onSave(f: NgForm) {
    this.promotion = f.value;
    this.promotion.createdBy = this.authService.getConnectedUser().sub;
    this.promotion.createdDate = moment();
    this.promotion.lastModifiedBy = this.authService.getConnectedUser().sub;
    this.promotion.lastModifiedDate = moment();

    this.promotionService.create(this.promotion).
    subscribe(resp => {
      this.ms.success('Promotion enregistré avec succès');
      this.onLoad();
      this.onListPromotion();
      this.promotion = {};
    });
  }



  onSearch() {
   // this.loadingSearch = true;
    this.onLoad();
   // this.loadingSearch = false;
  }


  onListPromotion() {
    this.router.navigate(['liste-promotion']);
  }

}
