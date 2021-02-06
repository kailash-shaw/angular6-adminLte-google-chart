import { AfterViewInit, OnInit, Component, ElementRef, ViewChild } from '@angular/core';
import { HttpClient } from "@angular/common/http";



declare var google: any;


@Component( {
  selector: 'app-line-chart',
  templateUrl: './line-chart.component.html',
  styleUrls: ['./line-chart.component.css']
} )



export class LineChartComponent implements OnInit, AfterViewInit {

  @ViewChild( 'pieChart' ) pieChart: ElementRef

  selectedGroup: any;

  products: any=[];
  chartData: any=[];

  constructor( private httpClient: HttpClient ) { }


  groups=[{
    "id": 1,
    "name": "Year",
    "items": "Yearly"
  },
  {
    "id": 2,
    "name": "Month",
    "items": "Monthly"
  },
  {
    "id": 3,
    "name": "Day",
    "items": "Daily"
  }];

  ngOnInit() {
    this.httpClient.get( "assets/data.json" ).subscribe( data => {
      this.products=data;
    } )
  }

  getVal() {

    var dataUrl="";
    this.products=[];

    if ( this.selectedGroup.name=='Year' ) {
      dataUrl="assets/data.json";
    } else if ( this.selectedGroup.name=='Month' ) {
      dataUrl="assets/data1.json";
    } else if ( this.selectedGroup.name=='Day' ) {
      dataUrl="assets/data2.json";
    }

    this.httpClient.get( dataUrl ).subscribe( data2 => {
      this.products=data2;
      google.charts.setOnLoadCallback( this.drawChart );
    } );
  }


  drawChart=() => {

    this.chartData=this.products;

    var data=new google.visualization.DataTable();

    var keys=Object.keys( this.chartData[0] );
    keys.forEach( function ( item, x, y ) {
      if ( x==0 ) {
        data.addColumn( 'string', item );
      } else {
        data.addColumn( 'number', item );
      }

    } );


    var rk=[];
    this.chartData.forEach( function ( item, x, y ) {
      let pk=Object.values( item );
      rk.push( pk );
    } );


    data.addRows( [
      ...rk
    ] );


    var options={
      chart: {
        title: 'Functional Area Usage Trend',
        subtitle: ''
      },
      colors: ['red', 'black', 'green', 'yellow', 'blue'],
      // hAxis: {
      //   title: 'Time'
      // },
      vAxis: {
        title: 'Count'
      },
      backgroundColor: '#ccccc'
    };


    const chart=new google.charts.Line( this.pieChart.nativeElement );
    chart.draw( data, google.charts.Line.convertOptions( options ) );

  }

  ngAfterViewInit() {
    google.charts.load( 'current', { 'packages': ['line'] } );
    google.charts.setOnLoadCallback( this.drawChart );
  }
}

