import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders, HttpResponse} from '@angular/common/http';
import {IEleveParAnneeAcademique} from '../../../model/eleve-par-annee-academique.model';
import {API_URL} from '../../../constant';
import {Observable} from 'rxjs';
import {map} from 'rxjs/operators';
import * as moment from 'moment';
import {IDataDTO} from "../../acceuil/dataDTO";
import {Report} from "../../../model/report";
import {StringResult} from "../../../model/stringResult";

type EntityResponseType = HttpResponse<IEleveParAnneeAcademique>;
type EntityArrayResponseType = HttpResponse<IEleveParAnneeAcademique[]>;

@Injectable({
  providedIn: 'root'
})
export class EleveparanneeacademiqueService {

  public resourceUrl = API_URL + 'api/eleve-par-annee-academiques';
  public resourceUrl2 = API_URL + 'api/eleve-par-annee-academiques';
  public resourceUrl3 = API_URL;
  constructor(protected http: HttpClient) {}


  create(eleveParAnneeAcademique: IEleveParAnneeAcademique): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(eleveParAnneeAcademique);
    return this.http
      .post<IEleveParAnneeAcademique>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }



  update(eleveParAnneeAcademique: IEleveParAnneeAcademique): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(eleveParAnneeAcademique);
    return this.http
      .put<IEleveParAnneeAcademique>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }



  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<IEleveParAnneeAcademique>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
  }



  query(): Observable<EntityArrayResponseType> {
    return this.http
      .get<IEleveParAnneeAcademique[]>(this.resourceUrl, {observe: 'response' })
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }



  delete(id: number): Observable<HttpResponse<any>> {
    return this.http.delete<any>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }



  getAllByEleveByParam(classes: number[], code: string, nom: string, prenom: string,  modalites: string[],
                       anneeAcademiques: number[] ): Observable<EntityArrayResponseType> {
    console.log('CODE LA ===>', code + ' ' +
                'CLASSES LA ===>', classes + ' ' +
                'NOM AN ===>', nom + ' ' +
                'PRENOM AN ===>', prenom + ' ' +
                'MODALITE A ===>', modalites +
                'ANNEE ACADEMIQUE AN ===>', anneeAcademiques);
    return this.http
      .get<IEleveParAnneeAcademique[]>(this.resourceUrl + '/params?classes=' + classes
        + '&code=' + code
        + '&nom=' + nom
        + '&prenom=' + prenom
        + '&modalites=' + modalites
        + '&anneeAcademiques=' + anneeAcademiques , {observe: 'response'})
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }




  getAllByIdEleve(id): Observable<EntityArrayResponseType> {
    return this.http
      .get<IEleveParAnneeAcademique[]>(this.resourceUrl + '/get-all-by-id-eleve?id=' + id
        , {observe: 'response'})
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }



  getAllCourantEleve(): Observable<EntityArrayResponseType> {
    return this.http
      .get<IEleveParAnneeAcademique[]>(this.resourceUrl + '/courant'
        , {observe: 'response'})
      .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
  }


  getChartData() {
    return this.http.get<IDataDTO[]>(this.resourceUrl2 + '/chart', { observe: 'response' });
  }


  public printEleve = (report: Report): Observable<StringResult> => {
    const data = JSON.stringify(report);
    const urlSend = this.resourceUrl3 + 'api/printEleve';
    return this.http.post<StringResult>(urlSend, data,
      {headers: new HttpHeaders({'Content-type' : 'application/json'})});
      window.open(urlSend, '_blank');
  }


  public downLoadFile(data: HttpResponse<Blob>, type: string) {
    console.log({data});
    console.log('data', data.body);
    const blob = new Blob([data.body], {type: type});
    const url = window.URL.createObjectURL(blob);
    window.open(url, '', '', true).print();
  }




 // public downLoadFile(data: HttpResponse<Blob>, type: string) {
 // console.log({data});
 //   console.log('data', data.body);
 //   const blob = new Blob([data.body], {type: type});
 //   const url = window.URL.createObjectURL(blob);
 //  window.open(url, '', '', true).print();
 // }

  public print(id): Observable<HttpResponse<Blob>> {
    return this.http.post<Blob>(`${this.resourceUrl}/print`, id, {
      observe: 'response',
      responseType: 'blob' as 'json'
    });
  }



  protected convertDateFromClient(eleveParAnneeAcademique: IEleveParAnneeAcademique): IEleveParAnneeAcademique {
    const copy: IEleveParAnneeAcademique = Object.assign({}, eleveParAnneeAcademique, {
      createdDate:
        eleveParAnneeAcademique.createdDate != null && eleveParAnneeAcademique.createdDate.isValid()
          ? eleveParAnneeAcademique.createdDate.toJSON()
          : null,
      lastModifiedDate:
        eleveParAnneeAcademique.lastModifiedDate != null && eleveParAnneeAcademique.lastModifiedDate.isValid()
          ? eleveParAnneeAcademique.lastModifiedDate.toJSON()
          : null
    });
    return copy;
  }



  protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
    if (res.body) {
      res.body.createdDate = res.body.createdDate != null ? moment(res.body.createdDate) : null;
      res.body.lastModifiedDate = res.body.lastModifiedDate != null ? moment(res.body.lastModifiedDate) : null;
    }
    return res;
  }



  protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
    if (res.body) {
      res.body.forEach((eleveParAnneeAcademique: IEleveParAnneeAcademique) => {
        eleveParAnneeAcademique.createdDate =
          eleveParAnneeAcademique.createdDate != null ? moment(eleveParAnneeAcademique.createdDate) : null;
        eleveParAnneeAcademique.lastModifiedDate =
          eleveParAnneeAcademique.lastModifiedDate != null ? moment(eleveParAnneeAcademique.lastModifiedDate) : null;
      });
    }
    return res;
  }}
