import { Component, OnInit } from '@angular/core';
import {IClasse} from "../../../model/classe.model";
import {ActivatedRoute, Router} from "@angular/router";
import {ClasseService} from "../../administration/classe/classe.service";
import {AuthService} from "../../../auth/auth.service";
import {NzMessageService} from "ng-zorro-antd";
import {ProfesseurService} from "../professeur.service";
import {IProfesseur} from "../../../model/professeur.model";
import {Subscription} from "rxjs";

@Component({
  selector: 'app-detail-information-professeur',
  templateUrl: './detail-information-professeur.component.html',
  styleUrls: ['./detail-information-professeur.component.css']
})
export class DetailInformationProfesseurComponent implements OnInit {

  reqSub: Subscription;
  professeur: IProfesseur;
  isSpinning = false;
  idProfesseur;

  constructor(private actRoute: ActivatedRoute,
              private professeurService: ProfesseurService,
              private router: Router,
              private authService: AuthService) { }

  ngOnInit(): void {

    this.searchProfesseurId();
  }


  // Search Professeur Id
  searchProfesseurId() {
    this.idProfesseur = this.actRoute.snapshot.paramMap.get('id');

    this.isSpinning = true;
    this.reqSub = this.professeurService.find(this.idProfesseur).finally(() => {
    }).subscribe(res => {
      this.professeur = res.body;
      this.isSpinning = false;

    }, error => {
      console.log('ERROR HERE =>', error);
    });
  }


  // Switch to List Professeur
  onSwitchToListClasse() {
    this.router.navigate(['liste-professeur']);
  }



}
