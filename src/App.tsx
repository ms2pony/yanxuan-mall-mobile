import React from 'react';
import { TopNav } from './components/TopNav';
import { FilterBar } from './components/FilterBar';
import { ProductList } from './components/ProductList';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <TopNav />
      <FilterBar />
      <ProductList />
    </div>
  );
}

export default App;
