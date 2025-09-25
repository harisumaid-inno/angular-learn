import { Component, signal } from "@angular/core";
import { NgFor } from "@angular/common"
import { FormsModule } from "@angular/forms";

@Component({
    selector:"user-list",
    templateUrl:'./app.component.html',
    imports: [NgFor, FormsModule]
})

export class UserList{
    list = signal(["Haris","Umaid","John"]);
    username = ""
    title = signal("Initial Title");
}
