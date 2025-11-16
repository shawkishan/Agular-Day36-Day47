import { Component, Input, input } from '@angular/core';

@Component({
  selector: 'app-clifecycle',
  imports: [],
  templateUrl: './clifecycle.html',
  styleUrl: './clifecycle.css',
})
export class Clifecycle {
@Input() counter=0
  name="wejf"
  constructor(){
    console.log("kishn");
    this.name="sit"
  }
  ngOnInit(){
    console.log("ng oninit");
    this.name='sam'
  }
  ngOnDestroy(){
    console.log("Destroy")
  }
  ngOnChanges(){
    //console.log("ng value change");

  }

}
