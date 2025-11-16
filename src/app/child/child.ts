import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.html',
  styleUrl: './child.css',
})
export class Child {
@Output() getuser=new EventEmitter()
  users=['asad','asfag','asfa','asgdsh']
  // ngOnInit() {
  //   this.getuser.emit(this.users)
  // }
  LoadData() {
    this.getuser.emit(this.users)
  }

}
