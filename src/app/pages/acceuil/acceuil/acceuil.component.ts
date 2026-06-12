import {Component, OnDestroy, OnInit} from '@angular/core';
import {Chart, ChartDataSets, ChartOptions, ChartType, RadialChartOptions} from 'chart.js';
import {Color, Label, MultiDataSet, SingleDataSet} from 'ng2-charts';
import {EleveparanneeacademiqueService} from '../../eleve/eleveparanneeacademique/eleveparanneeacademique.service';

@Component({
  selector: 'app-acceuil',
  templateUrl: './acceuil.component.html',
  styleUrls: ['./acceuil.component.css']
})
export class AcceuilComponent implements OnInit, OnDestroy{

 /* reactiveLoop = true;
  public barChartOptions: any = {
    scaleShowVerticalLines: false,
    responsive: true
  };

  public barChartLabels: string[] = [];
  public barChartType: string;
  public barChartLegend: boolean;

  public garconData: number[] = [];
  public filleData: number[] = [];
  public TotalData: number[] = [];

  public barChartData: any[] = [
    { data: this.garconData, label: 'Gacon' },
    { data: this.filleData, label: 'Fille' },
    { data: this.TotalData, label: 'Total' }
  ];*/

  LineChart = [];


  // Bar
  public barChartOptions: ChartOptions = {
    responsive: true,
  };
  public barChartLabels: Label[] = ['2014-2015', '2015-2016', '2016-2017', '2017-2018', '2018-2019', '2019-2020', '2020-2021'];
  public barChartType: ChartType = 'bar';
  public barChartLegend = true;
  public barChartPlugins = [];

  public barChartData: ChartDataSets[] = [
    {data: [65, 59, 80, 81, 70, 75, 60], label: 'Nombre inscription par annee academique'},
    {data: [28, 48, 40, 19, 86, 27, 90], label: 'Nombre de garcon par annee academique'}
  ];

  public barChartColors: Color[] = [
    {
      // hoverBackgroundColor: 'green',
      // color: 'green',
      borderColor: 'black',
      backgroundColor: '#546E7A',
    },
  ];



  // Pie
 /* public pieChartOptions: ChartOptions = {
    responsive: true,
  };
  public pieChartLabels: Label[] = [['Download', 'Sales'], ['In', 'Store', 'Sales'], 'Mail Sales'];
  public pieChartData: SingleDataSet = [300, 500, 100];
  public pieChartType: ChartType = 'pie';
  public pieChartLegend = true;
  public pieChartPlugins = [];
*/




  // Line
  /*public lineChartData: ChartDataSets[] = [
    { data: [65, 59, 80, 81, 56, 55, 40], label: 'Series A' },
  ];
  public lineChartLabels: Label[] = ['January', 'February', 'March', 'April', 'May', 'June', 'July'];
  public lineChartOptions: (ChartOptions & { annotation: any }) = {
    responsive: true,
  };
  public lineChartColors: Color[] = [
    {
      borderColor: 'black',
      backgroundColor: 'rgba(255,0,0,0.3)',
    },
  ];
  public lineChartLegend = true;
  public lineChartType = 'line';
  public lineChartPlugins = [];
*/




  // Doughnut
 /* public doughnutChartLabels: Label[] = ['Download Sales', 'In-Store Sales', 'Mail-Order Sales'];
  public doughnutChartData: MultiDataSet = [
    [350, 450, 100],
    [50, 150, 120],
    [250, 130, 70],
  ];
  public doughnutChartType: ChartType = 'doughnut';
*/




  // Radar
 /* public radarChartOptions: RadialChartOptions = {
    responsive: true,
  };
  public radarChartLabels: Label[] = ['Eating', 'Drinking', 'Sleeping', 'Designing', 'Coding', 'Cycling', 'Running'];

  public radarChartData: ChartDataSets[] = [
    { data: [65, 59, 90, 81, 56, 55, 40], label: 'Series A' },
    { data: [28, 48, 40, 19, 96, 27, 100], label: 'Series B' }
  ];
  public radarChartType: ChartType = 'radar';*/



  // PolarArea
  /*public polarAreaChartLabels: Label[] = ['Download Sales', 'In-Store Sales', 'Mail Sales', 'Telesales', 'Corporate Sales'];
  public polarAreaChartData: SingleDataSet = [300, 500, 100, 40, 120];
  public polarAreaLegend = true;

  public polarAreaChartType: ChartType = 'polarArea';*/




   // Bubble
  /*public bubbleChartOptions: ChartOptions = {
    responsive: true,
    scales: {
      xAxes: [{
        ticks: {
          min: 0,
          max: 30,
        }
      }],
      yAxes: [{
        ticks: {
          min: 0,
          max: 30,
        }
      }]
    }
  };
  public bubbleChartType: ChartType = 'bubble';
  public bubbleChartLegend = true;

  public bubbleChartData: ChartDataSets[] = [
    {
      data: [
        { x: 10, y: 10, r: 10 },
        { x: 15, y: 5, r: 15 },
        { x: 26, y: 12, r: 23 },
        { x: 7, y: 8, r: 8 },
      ],
      label: 'Series A',
    },
  ];*/




  // scatter
 /* public scatterChartOptions: ChartOptions = {
    responsive: true,
  };

  public scatterChartData: ChartDataSets[] = [
    {
      data: [
        { x: 1, y: 1 },
        { x: 2, y: 3 },
        { x: 3, y: -2 },
        { x: 4, y: 4 },
        { x: 5, y: -3, r: 20 },
      ],
      label: 'Series A',
      pointRadius: 10,
    },
  ];
  public scatterChartType: ChartType = 'scatter';*/

constructor(private eleveparanneeacademiqueService: EleveparanneeacademiqueService) {
 // this.onLoad();
  // this.reactiveLoop = true;
  }


  ngOnInit() {
    this.barChartType = 'bar';
    this.barChartLegend = true;
    this.onLoad();
  }


  ngOnDestroy(): void {
   // this.reactiveLoop = false;
  }

  onLoad() {
    this.eleveparanneeacademiqueService.getChartData().subscribe(resp => {
      // const dataToShow: [];
      console.log('LAAAA', resp.body);

    }, error => {
      console.log(error);
    });
  }

}
