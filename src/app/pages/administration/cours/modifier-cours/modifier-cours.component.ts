import { Component, OnInit } from '@angular/core';
import {Cours, ICours} from '../../../../model/cours.model';
import {IClasse} from '../../../../model/classe.model';
import {ActivatedRoute, Router} from '@angular/router';
import {CoursService} from '../cours.service';
import {ClasseService} from '../../classe/classe.service';
import {NzMessageService} from 'ng-zorro-antd';
import * as moment from 'moment';
import {AuthService} from '../../../../auth/auth.service';

@Component({
  selector: 'app-modifier-cours',
  templateUrl: './modifier-cours.component.html',
  styleUrls: ['./modifier-cours.component.css']
})
export class ModifierCoursComponent implements OnInit {

  cours: ICours;
  classes: IClasse[];
  isSpinning = false;

  constructor(private router: Router,
              private actRoute: ActivatedRoute,
              private coursService: CoursService,
              private ms: NzMessageService,
              private authService: AuthService,
              private classeService: ClasseService) { }


  ngOnInit(): void {
    this.classeService.query().subscribe(resp => {
      this.classes = resp.body;
      this.coursService.find(this.actRoute.snapshot.paramMap.get('id')).
      subscribe(success => {
        this.cours = success.body;
      }, error => {
        this.router.navigate(['liste-cours']);
      });
    }, error => {
     // this.onShowList();
    });
  }


  onUpdate(form) {
    this.isSpinning = true;
    const c: Cours = form.value;
    c.lastModifiedBy = this.authService.getConnectedUser().sub;
    c.lastModifiedDate = moment();
    c.createdBy = this.authService.getConnectedUser().sub;
    c.createdDate = moment();

    this.coursService.update(c).subscribe(() => {
      this.isSpinning = false;
      this.ms.success('Cours modifié');
      this.onShowList();
    }, err => {
      this.isSpinning = false;
      this.ms.error('Cours N\'est pas modifié');
      console.log('REASON HERE ===>', err);
    });
  }


  onShowList() {
    this.router.navigate(['liste-cours']);
  }

  compareWithEntity(param1: any, param2: any): boolean{
    if (param1 && param2){
      return  param1.id === param2.id;
    }else {
      return false;
    }
  }

}
