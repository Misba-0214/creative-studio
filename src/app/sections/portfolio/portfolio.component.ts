import { Component } from '@angular/core';

@Component({
  selector: 'app-portfolio',
  templateUrl: './portfolio.component.html',
  styleUrls: ['./portfolio.component.css']
})
export class PortfolioComponent {
 portfolioItems = [
  { 
    title: 'E-commerce Website', 
    category: 'Web Design', 
    images: ['assets/imgs/e11.png','assets/imgs/e21.png'],
    rating: 4,
    date: new Date(2025, 10, 1)
  },
  { 
    title: 'Corporate Landing Page', 
    category: 'Web Design', 
    images: ['assets/imgs/c1.png','assets/imgs/c2.png'],
    rating: 5,
    date: new Date(2025, 8, 5)
  },
  { 
    title: 'Marketing Website', 
    category: 'Web Design', 
    images: ['assets/imgs/a3.png','assets/imgs/a1.png'],
    rating: 5,
    date: new Date(2025, 10, 12)
  },
  { 
    title: 'Brand Identity', 
    category: 'Branding', 
    images: ['assets/imgs/a4.png','assets/imgs/a2.png'],
    rating: 5,
    date: new Date(2025, 9, 15)
  },
  { 
    title: 'Product Packaging', 
    category: 'Branding', 
    images: ['assets/imgs/a7.png','assets/imgs/a8.png'],
    rating: 4,
    date: new Date(2025, 7, 22)
  },
  { 
    title: 'Logo Redesign', 
    category: 'Branding', 
    images: ['assets/imgs/a5.png','assets/imgs/a6.png'],
    rating: 4,
    date: new Date(2025, 8, 28)
  },
  { 
    title: 'Mobile App UI', 
    category: 'UI/UX', 
    images: ['assets/imgs/a10.png','assets/imgs/a9.png'],
    rating: 3,
    date: new Date(2025, 8, 20)
  },
  { 
    title: 'Dashboard Design', 
    category: 'UI/UX', 
    images: ['assets/imgs/b1.png','assets/imgs/b2.png'],
    rating: 4,
    date: new Date(2025, 9, 10)
  },
  { 
    title: 'Portfolio App Prototype', 
    category: 'UI/UX', 
    images: ['assets/imgs/b3.png','assets/imgs/b4.png'],
    rating: 4,
    date: new Date(2025, 10, 5)
  }
];

  selectedItem: any = null;

  categories = ['All', 'Web Design', 'Branding', 'UI/UX'];
  selectedCategory = 'All';
  showAlert: boolean = false;

 getStars(n: number) {
  return Array.from({ length: n }, (_, i) => i); // [0,1,2,...,n-1]
}
getEmptyStars(n: number) {
  return Array.from({ length: 5 - n }, (_, i) => i);
}

selectCategory(cat: string) {
  this.selectedCategory = cat;
  this.showAlert = true;
}



  get filteredItems() {
    if (this.selectedCategory === 'All') return this.portfolioItems;
    return this.portfolioItems.filter(item => item.category === this.selectedCategory);
  }

  selectItem(item: any) {
    this.selectedItem = item;
  }
}
