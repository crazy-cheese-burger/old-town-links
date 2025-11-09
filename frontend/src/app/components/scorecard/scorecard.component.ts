import { Component, OnInit, AfterViewInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import * as L from 'leaflet';
import { AuthService } from '../../services/auth.service';
import { AnalyticsService } from '../../services/analytics.service';

interface Hole {
  id: string;
  streetRef: string;
  lat?: number;
  lon?: number;
  par: number;
  difficulty: number;
  notes: string;
  score?: number;
}

@Component({
  selector: 'app-scorecard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './scorecard.component.html',
  styleUrls: ['./scorecard.component.css']
})
export class ScorecardComponent implements OnInit, AfterViewInit {
  private map!: L.Map;
  private markers: L.Marker[] = [];
  private authService = inject(AuthService);
  private analyticsService = inject(AnalyticsService);

  playerName: string = '';
  userId: string = '';

  holes: Hole[] = [
    {
      id: 'A',
      streetRef: 'Sherwood & LaPorte',
      lat: 40.5871,
      lon: -105.0862,
      par: 3,
      difficulty: 2,
      notes: 'Tree‑lawn short putt, slight left bank'
    },
    {
      id: 'B',
      streetRef: 'Cherry and Sherwood',
      lat: 40.5865,
      lon: -105.0855,
      par: 3,
      difficulty: 2,
      notes: 'SE corner, moderate slope'
    }
  ];

  ngOnInit(): void {
    // Track anonymous user
    this.authService.user$.subscribe(user => {
      if (user) {
        this.userId = user.uid;
        console.log('User ID:', this.userId, 'Anonymous:', user.isAnonymous);
      }
    });

    // Track scorecard view
    this.analyticsService.logScorecardView();
  }

  ngAfterViewInit(): void {
    this.initMap();
    this.fixLeafletIconPath();
  }

  private fixLeafletIconPath(): void {
    // Fix Leaflet default marker icon path issue in Angular
    const iconRetinaUrl = 'assets/marker-icon-2x.png';
    const iconUrl = 'assets/marker-icon.png';
    const shadowUrl = 'assets/marker-shadow.png';
    const iconDefault = L.icon({
      iconRetinaUrl,
      iconUrl,
      shadowUrl,
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      tooltipAnchor: [16, -28],
      shadowSize: [41, 41]
    });
    L.Marker.prototype.options.icon = iconDefault;
  }

  private initMap(): void {
    // Initialize map centered on Old Town Fort Collins
    this.map = L.map('map').setView([40.5853, -105.0844], 16);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '© OpenStreetMap'
    }).addTo(this.map);

    // Add markers for all holes
    this.holes.forEach(hole => {
      if (hole.lat && hole.lon) {
        this.addMarker(hole);
      }
    });
  }

  private addMarker(hole: Hole): void {
    if (!hole.lat || !hole.lon) return;

    const marker = L.marker([hole.lat, hole.lon]).addTo(this.map);
    marker.bindPopup(
      `<strong>Hole ${hole.id}</strong><br>
       ${hole.streetRef}<br>
       Par ${hole.par} • Difficulty ${hole.difficulty}<br>
       ${hole.notes}`
    );

    marker.on('click', () => {
      this.map.setView([hole.lat!, hole.lon!], 18);
    });

    this.markers.push(marker);
  }

  updateScore(hole: Hole, event: Event): void {
    const target = event.target as HTMLTableCellElement;
    const value = target.textContent?.trim();
    const score = value ? parseInt(value, 10) : undefined;
    hole.score = score;

    // Track score entry
    if (score !== undefined) {
      this.analyticsService.logScoreEntered(hole.id, score);
    }

    // Check if all scores are entered
    const allScoresEntered = this.holes.every(h => h.score !== undefined);
    if (allScoresEntered) {
      this.analyticsService.logScorecardCompleted(this.getTotalScore(), this.getTotalPar());
    }
  }

  onPlayerNameChange(): void {
    if (this.playerName.trim()) {
      this.analyticsService.logPlayerNameSet(this.playerName);
    }
  }

  getTotalScore(): number {
    return this.holes.reduce((sum, hole) => sum + (hole.score || 0), 0);
  }

  getTotalPar(): number {
    return this.holes.reduce((sum, hole) => sum + hole.par, 0);
  }
}
