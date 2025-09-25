import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";

@Injectable({
    providedIn: 'root',
})
export class UserService {
    private skip = 0;
    private apiUrl = `https://dummyjson.com/users`; // Replace with your actual API URL
    private getApiUrl(): string {
        return `https://dummyjson.com/users?limit=10&skip=${this.skip}`; // Replace with your actual API URL
    }

    constructor(private http: HttpClient) {}

    // Get all users
    getUsers(skip: number): Observable<User[]> {
        this.skip = skip;
        console.log(this.getApiUrl());
        console.log(this.skip);
        return this.http.get<User[]>(this.getApiUrl());
    }

    // Get a single user by ID
    getUser(id: number): Observable<User> {
        return this.http.get<User>(`${this.apiUrl}/${id}`);
    }

    // Create a new user
    createUser(user: User): Observable<User> {
        return this.http.post<User>(this.apiUrl, user);
    }

    // Update an existing user
    updateUser(id: number, user: User): Observable<User> {
        return this.http.put<User>(`${this.apiUrl}/${id}`, user);
    }

    // Delete a user
    deleteUser(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}

export interface User {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
}   