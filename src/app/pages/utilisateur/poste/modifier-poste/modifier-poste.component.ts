import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import * as moment from 'moment';
import { NzMessageService } from 'ng-zorro-antd';
import { Subscription } from 'rxjs';
import { AuthService } from 'src/app/auth/auth.service';
import { IPoste, Poste } from 'src/app/model/poste.model';
import { PosteService } from '../poste.service';

@Component({
  selector: 'app-modifier-poste',
  templateUrl: './modifier-poste.component.html',
  styleUrls: ['./modifier-poste.component.css']
})
export class ModifierPosteComponent implements OnInit {

  reqSub: Subscription;
  poste: IPoste;
  isSpinning = false;
  idPoste;

 // sections: ISection[];

  constructor(private actRoute: ActivatedRoute,
    private posteService: PosteService,
    private router: Router,
    private authService: AuthService,
    private ms: NzMessageService) { }

  ngOnInit(): void {
    //this.searchPosteId();
    this.onLoad();
  }


  // Search Poste Id
  searchPosteId() {
    this.idPoste = this.actRoute.snapshot.paramMap.get('id');

    this.isSpinning = true;
    this.reqSub = this.posteService.find(this.idPoste).finally(() => {
    }).subscribe(res => {
      this.poste = res.body;
      this.isSpinning = false;

    }, error => {
      console.log('ERROR HERE =>', error);
    });
  }



   // Switch to List Poste
   onSwitchToListPoste() {
    this.router.navigate(['liste-poste']);
  }



  // Submit Update Poste
  onSubmitUpdatePoste(posteUpdateForm: NgForm) {
    this.isSpinning = true;
    const tmpPoste: IPoste = posteUpdateForm.value;
    tmpPoste.lastModifiedBy = this.authService.getConnectedUser().sub;
    tmpPoste.lastModifiedDate = moment();
    tmpPoste.createdBy = this.authService.getConnectedUser().sub;
    tmpPoste.createdDate = moment();
  //  tmpPoste.nom = posteUpdateForm.value.nom;
  //  tmpPoste.description = posteUpdateForm.value.description;
   // tmpPoste.permission = posteUpdateForm.value.permission;
    this.reqSub = this.posteService.update(tmpPoste).finally(() => {
    }).subscribe(res => {
      this.ms.success('Poste Modifié');
      this.onSwitchToListPoste();
      this.isSpinning = false;
    }, error => {
      this.ms.error('Erreur, Poste Non Modifié');
      console.log('ERROR HERE =>', error);
    });
  }


  onLoad() {
    this.posteService.find(this.actRoute.snapshot.paramMap.get('id'))
    .subscribe(resp => {
      this.poste = resp.body;
    }, error => {
      this.router.navigate(['poste']);
    });
  }



}
