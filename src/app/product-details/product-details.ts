import { ChangeDetectorRef, Component } from '@angular/core';
import { ApiService } from '../api-service';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-product-details',
  imports: [CommonModule],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails {

  product: any;
   price: string = '';
  id: number = 0;
  constructor(private apiservice:ApiService,private cdr: ChangeDetectorRef,private route:ActivatedRoute) {}
  ngOnInit() {
    this.id = this.route.snapshot.params['id'];
    this.apiservice.getProductDetails(this.id).subscribe((data: any) => {
      this.product = data;
        this.price = (Math.random() * (59.99 - 9.99) + 9.99).toFixed(2);
      this.cdr.detectChanges();
    });
  }
}
