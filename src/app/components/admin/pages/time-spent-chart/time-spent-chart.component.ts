import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
declare var google: any;

@Component( {
  selector: 'app-time-spent-chart',
  templateUrl: './time-spent-chart.component.html',
  styleUrls: ['./time-spent-chart.component.css']
} )




export class TimeSpentChartComponent implements AfterViewInit {

  @ViewChild( 'pieChart' ) pieChart: ElementRef


  drawChart=() => {

    /*const data=google.visualization.arrayToDataTable( [
      ['Task', 'Hours per Day'],
      ['Work', 11],
      ['Eat', 2],
      ['Commute', 2],
      ['Watch TV', 2],
      ['Sleep', 7]
    ] );

    const options={
      title: 'My Daily Activities',
      legend: { position: 'top' }
    };

    const chart=new google.visualization.PieChart( this.pieChart.nativeElement );

    chart.draw( data, options );*/






    const data=google.visualization.arrayToDataTable( [
      ['Student Roll No', 'Height', 'Weight'],
      ['1', 80, 40], ['2', 55, 30], ['3', 68, 34], ['4', 80, 40], ['5', 54, 27],
      ['6', 70, 35], ['7', 85, 42], ['8', 78, 40], ['9', 70, 35], ['10', 58, 28],
      ['11', 90, 45], ['12', 65, 33], ['13', 88, 50], ['14', 82, 41], ['15', 65, 30],
      ['16', 86, 43], ['17', 45, 30], ['18', 62, 30], ['19', 84, 42], ['20', 75, 40],
      ['21', 82, 41], ['22', 75, 40], ['23', 58, 30], ['24', 70, 35], ['25', 85, 40]

    ] );

    const options={
      title: 'Students Height and Weight',
      legend: { position: 'bottom' }
    };

    const chart=new google.visualization.Histogram( this.pieChart.nativeElement );

    chart.draw( data, options );

  }

  ngAfterViewInit() {
    google.charts.load( 'current', { 'packages': ['corechart'] } );
    google.charts.setOnLoadCallback( this.drawChart );
  }
}



/*
export class TimeSpentChartComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}*/
