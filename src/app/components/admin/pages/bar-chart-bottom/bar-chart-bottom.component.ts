import { AfterViewInit, OnInit, Component, ElementRef, ViewChild } from '@angular/core';
import { HttpClient } from "@angular/common/http";


declare var google: any;

@Component( {
  selector: 'app-bar-chart-bottom',
  templateUrl: './bar-chart-bottom.component.html',
  styleUrls: ['./bar-chart-bottom.component.css']
} )




export class BarChartBottomComponent implements OnInit, AfterViewInit {

  @ViewChild( 'barChart' ) pieChart: ElementRef

  selectedGroup: any;
  products: any=[];
  chartData: any=[];

  constructor( private httpClient: HttpClient ) { }


  groups=[{
    "id": 1,
    "name": "Today"
  },
  {
    "id": 2,
    "name": "Yesterday"
  },
  {
    "id": 3,
    "name": "Last Week"
  },
  {
    "id": 4,
    "name": "Last Month"
  },
  {
    "id": 5,
    "name": "All"
  }];


  ngOnInit() {
    this.httpClient.get( "assets/data4.json" ).subscribe( data => {
      this.products=data;
    } )
  }

  getVal() {
    var dataUrl="";
    this.products=[];
    if ( this.selectedGroup.id==1 ) {
      dataUrl="assets/data4.json";
    } else if ( this.selectedGroup.id==2 ) {
      dataUrl="assets/data4.json";
    } else if ( this.selectedGroup.id==3 ) {
      dataUrl="assets/data4.json";
    } else if ( this.selectedGroup.id==4 ) {
      dataUrl="assets/data4.json";
    } else if ( this.selectedGroup.id==5 ) {
      dataUrl="assets/data4.json";
    }

    this.httpClient.get( dataUrl ).subscribe( data2 => {
      this.products=data2;
      google.charts.setOnLoadCallback( this.drawChart );
    } );
  }


  drawChart=() => {
    this.chartData=this.products;
    var keys=Object.keys( this.chartData[0] );
    var rk=[];
    this.chartData.forEach( function ( item, x, y ) {
      let pk=Object.values( item );
      rk.push( pk );
    } );

    var data=google.visualization.arrayToDataTable( [
      keys,
      ...rk
    ] );

    var options={

      chart: {
        title: 'Functional Area Usage',
        subtitle: ' '
      },
      bars: 'horizontal',
      colors: ['red'],
      axes: {
        x: {
          distance: { label: 'COUNT' },
        }
      }
    };



    const chart=new google.charts.Bar( this.pieChart.nativeElement );
    chart.draw( data, google.charts.Bar.convertOptions( options ) );

  }

  ngAfterViewInit() {
    google.charts.load( 'current', { 'packages': ['bar'] } );
    google.charts.setOnLoadCallback( this.drawChart );
  }
}



