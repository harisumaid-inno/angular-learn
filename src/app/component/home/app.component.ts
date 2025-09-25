import { Component } from '@angular/core';
import { ProfilePhoto } from "../profile-pic/app.component";
import { UserList } from '../userlist/app.component';
import { ApiCallComponent } from '../api-call/app.component';

@Component({
    selector: 'home',
    templateUrl: './app.component.html',
    imports: [ProfilePhoto, UserList, ApiCallComponent]
})
export class HomeComponent {
    title = 'Home Page';
} 