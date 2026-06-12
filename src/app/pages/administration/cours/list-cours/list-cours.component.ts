import {Component, OnDestroy, OnInit} from '@angular/core';
import {ICours} from '../../../../model/cours.model';
import {Subscription} from 'rxjs';
import {IClasse} from '../../../../model/classe.model';
import {CoursService} from '../cours.service';
import {AuthService} from '../../../../auth/auth.service';
import {Router} from '@angular/router';
import {ClasseService} from '../../classe/classe.service';
import {NgForm} from "@angular/forms";

@Component({
  selector: 'app-list-cours',
  templateUrl: './list-cours.component.html',
  styleUrls: ['./list-cours.component.css']
})
export class ListCoursComponent implements OnInit, OnDestroy {

  cours: ICours[];
  cour: ICours;

  reqSub: Subscription;
  isSpining = false;
  classes: IClasse[];



  constructor(private coursService: CoursService, private authService: AuthService,
              private classeService: ClasseService, private router: Router) { }

  ngOnInit(): void {

    this.onLoad();
    this.cour = {};
  }


  ngOnDestroy() {
    if (this.reqSub) {
      this.reqSub.unsubscribe();
    }
  }


  onDelete(id: number) {
    console.log(id);
    if (confirm(`Are you sure to delete this object ?`)) {
      this.isSpining = true;
      this.coursService.delete(id)
        .subscribe(res => {
          this.isSpining = false;
          this.onLoad();
        }, err => {
          this.isSpining = false;
         // this.toast('danger', err.error.detail);
        });
    }
  }


  onLoad() {
    this.reqSub = this.coursService.query().subscribe(res => {
      this.cours = res.body;
    }, () => {
      this.cours = [];
    });
    this.classeService.query().subscribe(resp => {
      this.classes = resp.body;
    });
  }



  onSearch(f: NgForm) {
    const v = f.value;
    if (v.code === undefined) {
      v.code = '';
    }
    if (v.description === undefined) {
      v.description = '';
    }
    this.isSpining = true;
    this.reqSub = this.coursService.getAllByParams(
      v.code, v.description
    ).subscribe(res => {
      this.cours = res.body;
      this.isSpining = false;
    }, () => {
      this.cours = [];
      this.isSpining = false;
    });
  }



  onUpdate(id) {
    this.router.navigate(['modifier-cours', id]);
  }

  onNewCours() {
    this.router.navigate(['nouveau-cours']);
  }


}
