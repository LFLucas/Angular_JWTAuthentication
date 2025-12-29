import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-verified-page',
  standalone: false,
  templateUrl: './verified-page.component.html',
  styleUrl: './verified-page.component.sass',
})
export class VerifiedPageComponent implements OnInit{
  
  private readonly route: ActivatedRoute = inject(ActivatedRoute)
  public verified: boolean = false
  
  ngOnInit(): void {
    const verified = this.route.snapshot.queryParamMap.get('verified')
    this.verified = verified ? verified === 'true' : false
  }

}
