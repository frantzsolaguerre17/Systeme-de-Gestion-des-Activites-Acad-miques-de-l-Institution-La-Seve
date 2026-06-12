import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd';
import { Subscription } from 'rxjs';
import { AuthService } from 'src/app/auth/auth.service';
import { IClasse } from 'src/app/model/classe.model';
import { ISection } from 'src/app/model/section.model';
import { SectionService } from '../../section/section.service';
import { ClasseService } from '../classe.service';
import * as moment from 'moment';

@Component({
  selector: 'app-nouvelle-classe',
  templateUrl: './nouvelle-classe.component.html',
  styleUrls: ['./nouvelle-classe.component.css']
})
export class NouvelleClasseComponent implements OnInit {

  req: Subscription;
  isSpinning = false;
  countNumber: number;

  isLoading = false;

  visible = false;
  clas: IClasse;

  searchValue = '';

  classes: IClasse[];
  classe: IClasse;
  sections: ISection[];

  loginError;

  constructor(private router: Router,
    private authService: AuthService,
    private ms: NzMessageService,
    private classeService: ClasseService,
    private sectionService: SectionService) { }

  ngOnInit(): void {
    this.onLoad();

    this.classe = {};
  }



  onLoad() {
    this.classeService.query().subscribe(res => {
      this.classes = res.body;
      this.countNumber = this.classes.length;
    }, error => {
      this.classes = [];
    });
    this.sectionService.query().subscribe(resp => {
      this.sections = resp.body;
    }, error => {
      console.log(error);
    });
  }



  onSave(form: NgForm) {
    this.isLoading = true;
    this.classe = form.value;
    this.classe.createdBy = this.authService.getConnectedUser().sub;
    this.classe.createdDate = moment();
    this.classe.lastModifiedBy = this.authService.getConnectedUser().sub;
    this.classe.lastModifiedDate = moment();
    this.classe.code = this.genarateCode(this.classe.nom);
     //this.loading = true;
    this.classeService.create(this.classe).subscribe(resp => {
      this.ms.success('Classe enregistré avec succès');
      this.onListeClasse();
      this.onLoad();
      this.classe = {};
      this.isLoading = false;
    }, error => {

      if(error.status == '500'){
        this.loginError = 'Désolé, Classe Existe Déjà';
        error = this.loginError;
        this.ms.error(error);
      }else{
        this.loginError = 'Désolé, Classe N\'est pas enregistré';
        error = this.loginError;
        this.ms.error(error);
      }


     // this.ms.error('Désolé, Classe N\'est pas enregistré');
      this.isLoading = false;
    });
    console.log(this.classe);
  }



  genarateCode(nom: string): string {
    const rand = Math.floor(Math.random() * 999) + 1;
    return nom.substr(0, 3) + '-' + rand;
  }


  onListeClasse() {
    this.router.navigate(['liste-classe']);
  }

}
