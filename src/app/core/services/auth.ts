import { Service, signal } from '@angular/core';
import { User } from '../models/user.model';

const USER_KEY = 'users';
const CURRENT_KEY = 'currentUser';

@Service()
export class Auth {
    currentUser = signal<User | null>(this.readCurrentUser());
    
    register(user: User): boolean {
        const users = this.readUsers();
        const existingUser = users.find((u) => u.idNumber === user.idNumber || u.username === user.username || u.phoneNumber === user.phoneNumber);
        if (existingUser) {
            return false; // User already exists
        }
        users.push(user);
        localStorage.setItem(USER_KEY, JSON.stringify(users));
        this.setCurrentUser(user);
        return true;
    }

    login(username: string, phoneNumber: string): boolean {
        const foundUser = this.readUsers().find(
            (u) => u.username === username && u.phoneNumber === phoneNumber
        );
        if (foundUser) {
            this.setCurrentUser(foundUser);
            return true;
        }
        return false;
    }

    logout(): void {
        localStorage.removeItem(CURRENT_KEY);
        this.currentUser.set(null);
    }

    isLoggedIn(): boolean {
        return this.currentUser() !== null;
    }

    usernameExists(username: string): boolean {
        return this.readUsers().some((u) => u.username === username);
    }

    phoneNumberExists(phoneNumber: string): boolean {
        return this.readUsers().some((u) => u.phoneNumber === phoneNumber);
    }

    private readUsers(): User[] {
        const usersJson = localStorage.getItem(USER_KEY);
        return usersJson ? JSON.parse(usersJson) : [];
    }

    private readCurrentUser(): User | null {
        const currentUserJson = localStorage.getItem(CURRENT_KEY);
        return currentUserJson ? JSON.parse(currentUserJson) : null;
    }

    private setCurrentUser(user: User): void {
        localStorage.setItem(CURRENT_KEY, JSON.stringify(user));
        this.currentUser.set(user);
    }
}
