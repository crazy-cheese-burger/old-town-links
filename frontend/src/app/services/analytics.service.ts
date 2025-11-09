import { Injectable, inject } from '@angular/core';
import { Analytics, logEvent } from '@angular/fire/analytics';

@Injectable({
  providedIn: 'root'
})
export class AnalyticsService {
  private analytics: Analytics | null = null;

  constructor() {
    try {
      this.analytics = inject(Analytics);
    } catch (error) {
      console.warn('Analytics not available');
    }
  }

  logScorecardView() {
    if (this.analytics) {
      logEvent(this.analytics, 'scorecard_view');
    }
  }

  logScoreEntered(holeId: string, score: number) {
    if (this.analytics) {
      logEvent(this.analytics, 'score_entered', {
        hole_id: holeId,
        score: score
      });
    }
  }

  logPlayerNameSet(playerName: string) {
    if (this.analytics) {
      logEvent(this.analytics, 'player_name_set', {
        has_name: playerName.length > 0
      });
    }
  }

  logScorecardCompleted(totalScore: number, totalPar: number) {
    if (this.analytics) {
      logEvent(this.analytics, 'scorecard_completed', {
        total_score: totalScore,
        total_par: totalPar,
        score_vs_par: totalScore - totalPar
      });
    }
  }
}
