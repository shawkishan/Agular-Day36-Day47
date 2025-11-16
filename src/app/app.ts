import { User1 } from './user1/user1';
import { CommonModule, NgIf } from '@angular/common';


import { afterEveryRender, afterNextRender, Component, signal, ViewChild } from '@angular/core';
import { FormControl, FormGroup, FormsModule, NgForm, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { User } from './user/user';
import { Child } from './child/child';
import { Pipes } from './pipes/pipes';
import { Owmpipe } from './owmpipe/owmpipe';
import { Clifecycle } from './clifecycle/clifecycle';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule,FormsModule,NgIf,Child,Pipes,CommonModule,Owmpipe,Clifecycle],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  // Basic Reactive From Page setup 37

  // name=new FormControl();
  // pass=new FormControl();

  // display(){
  //   console.log(this.name.value,this.pass.value)
  // }
  // setvalu(){
  //   this.name.setValue('asad')
  //    this.pass.setValue('1234')
  // }

  //  form grouping in  Reactive From Page setup 38 -->

    //  profileForm = new FormGroup({
    //   name: new FormControl(),
    //   email: new FormControl(),
    //   password: new FormControl(),
    //  })
    //  onSubmit(){
    //   //console.log("on submit call")
    //   console.log(this.profileForm.value)
    //  }
    //  setValue(){
    //   this.profileForm.setValue({
    //     name:'ad',
    //     email:"wqrewr",
    //     password:113
    //   })
    //  }

    //  Reactive Forms Validation  39

    //  profileForm = new FormGroup({
    //   name: new FormControl('', [Validators.required]),
    //   email: new FormControl('',[Validators.required, Validators.maxLength(50),Validators.pattern('^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$')]),
    //   password: new FormControl('', [Validators.required, Validators.minLength(5)]),
    //  })
    //  SubmitData(){
    //   //console.log("on submit call")
    //   console.log(this.profileForm.value)
    //  }
    //  get name(){
    //   return this.profileForm.get('name')
    //  }
    //  get email(){
    //   return this.profileForm.get('email')
    //  }
    //  get password(){
    //   return this.profileForm.get('password')
    //  }

      //Template Driven Forms 40

      // userdetail:any;
      // adddetails(val:NgForm){
      //   console.log(val)
      //   this.userdetail=val
      // }

      // Template Driven Forms Validation 41

      //  pass data parent to child component 42

      // user="Bruse"

      // onuserchange(user:string){
      //   this.user=user
      // }

       // Reuse component user1 component  43

      //  users=['anil','saad','etwe','wetwete']

      //  pass data child to parent component 44

      // users:undefined|string[];

      // usershandle(users:string[]){
      //   console.log(users)
      //   this.users=users
      // }


      //  Pipes in Angular 45

      //Make Your Own Pipe in angular 46

      // component life cycle method  clifecycle 47
      // @ViewChild('clifecycle') Clifecycle:any
      // counter=0
      // constructor(){
      //   afterEveryRender(()=>{
      //     console.log("after re render",this.Clifecycle.counter);
      //   })
      //   afterNextRender(()=>{
      //      console.log("after next render",this.Clifecycle.counter);
      //   })
      // }
      // updatecounter(){
      //   this.counter++
      // }










     }








