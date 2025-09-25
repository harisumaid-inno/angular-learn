import { JsonPipe, NgFor } from "@angular/common";
import { Component, inject, signal, OnDestroy } from "@angular/core";
import { UserService } from "../../services/User.service";
import { BehaviorSubject, Subscription, switchMap, filter } from "rxjs";

@Component({
    selector:"api-call",
    templateUrl: "./app.component.html",
    imports: [NgFor],
    providers: [UserService]
})

export class ApiCallComponent implements OnDestroy {
    private userService = inject(UserService);
    private subscription?: Subscription;
    private skipSubject = new BehaviorSubject<number | null>(null);
    users = signal<{firstName: string, lastName: string, email: string}[]>([]);

    constructor() {
        // Set up the subscription once
        this.subscription = this.skipSubject.pipe(
            // Filter out the initial null value
            filter(skip => skip !== null),
            switchMap(skip => this.userService.getUsers(skip))
        ).subscribe({
            next: (data: any) => {
                this.users.set(data.users);
            },
            error: (error) => {
                console.error('Error fetching users:', error);
            }
        });
    }

    makeApiCall() {
        // Just update the skip value, which will trigger the API call
        const currentSkip = this.skipSubject.value ?? 0;
        if(false){
            return;
        }
        this.skipSubject.next(currentSkip + 10);
    }

    ngOnDestroy(): void {
        if (this.subscription) {
            this.subscription.unsubscribe();
        }
    }
} 