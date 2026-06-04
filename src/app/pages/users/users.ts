import { Component, OnInit, signal } from '@angular/core';
import { User, UserService } from '../../core/services/user';

@Component({
  selector: 'app-users',
  imports: [],
  templateUrl: './users.html',
  styleUrl: './users.scss',
})
export class Users implements OnInit {

  users = signal<User[]>([]);

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.userService.getUsers().subscribe({
      next: (data) => {
        this.users.set(data);
      },
      error: (err) => {
        console.error('Users error:', err);
      }
    });
  }
}