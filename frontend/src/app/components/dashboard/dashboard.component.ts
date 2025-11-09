import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  user: any = null;
  apiData: any = null;
  loading = false;
  error = '';

  private authService = inject(AuthService);
  private apiService = inject(ApiService);
  private router = inject(Router);

  ngOnInit() {
    this.authService.user$.subscribe(user => {
      this.user = user;
    });
    this.loadData();
  }

  loadData() {
    this.loading = true;
    this.error = '';

    this.apiService.getData().subscribe({
      next: (data) => {
        this.apiData = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load data from API';
        this.loading = false;
        console.error('API Error:', err);
      }
    });
  }

  async logout() {
    try {
      await this.authService.logout();
      this.router.navigate(['/login']);
    } catch (error) {
      console.error('Logout error:', error);
    }
  }
}
