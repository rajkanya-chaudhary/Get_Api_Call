import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Users } from './service/users';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('api-call-service');
  users:any;
  constructor(private userService:Users){

  }
  ngOnInit(){
    this.userService.getUsers().subscribe((data:any)=>{
     this.users=data
     console.log(this.users);
    })
  }
}
