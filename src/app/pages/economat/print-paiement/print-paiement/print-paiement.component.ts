import { Component, OnInit } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-print-paiement',
  templateUrl: './print-paiement.component.html',
  styleUrls: ['./print-paiement.component.css']
})
export class PrintPaiementComponent implements OnInit {

  frameContentData: any = '<html></html>';

  constructor(private domSan: DomSanitizer) { }

  ngOnInit(): void {
  }



print(data: any){
  const frame = document.getElementById('frame-print') as HTMLIFrameElement;
 // this.frameContentData = this.domSan.bypassSecurityTrustHtml(this.generateHtmlData())
}



generateHtmlData(params: any): string {
  return `
  <!doctype html>
   <html lang="en">
   <head>
   </head>
   <body>
       
    </body>

   </html>
   `
  }

}
