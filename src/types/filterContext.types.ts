export interface IFilterContext {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  selectedMinPrice: number;
  setSelectedMinPrice: (price: number) => void;
  selectedMaxPrice: number;
  setSelectedMaxPrice: (price: number) => void;
}
