import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private apiKey = '1c1f36ffa7644143ab7b8fdf1f044e80';
  constructor(private http: HttpClient) {}  

  getProducts() {
    return this.http.get(`https://api.rawg.io/api/games?key=${this.apiKey}`);
  }
  getProductDetails(id: number) {
    return this.http.get(`https://api.rawg.io/api/games/${id}?key=${this.apiKey}`);
  }

}