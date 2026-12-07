import React , { useEffect , useState }from 'react';
import { Link } from 'react-router-dom';
import ProductCard from './ProductCard';
import { useProductFilterStore } from '../../../Store/useProductFilterStore';
import { useProductStore } from '../../../Store/useProductStore';
import { useSearchParams } from 'react-router-dom';

export default function ProductGrid() {
  const { viewMode } = useProductFilterStore();
  const [searchParams , setSearchParams] = useSearchParams();
  const { shopCatalogProducts } = useProductStore();


  var currentPage = Number(searchParams.get('page') || 1);



  const changePage = (page) => {
    const params = new URLSearchParams(searchParams);
    currentPage = page ;
    params.set('page', page);
    setSearchParams(params);
  }

  

  return (
    <div className="space-y-8">
      {/* Products Grid / List */}
      <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
        {shopCatalogProducts.data.map((product) => (
          <Link key={product.id} to={`/shop/${product.slug}`}>
            <ProductCard product={product} />
          </Link>
        ))}
      </div>

      {/* Load More Button */}
      <div className="flex flex-col items-center justify-center space-y-4 pt-6">
        <button className="bg-indigo-50 hover:bg-[#3525cd] text-[#3525cd] hover:text-white px-8 py-3.5 rounded-xl font-bold text-xs transition-all duration-300 shadow-sm cursor-pointer">
          Load More Products (Showing 6 of 18)
        </button>

        {/* Pagination Numbers */}
        <div className="flex items-center gap-1.5 pt-2">
          
          {Array.from({ length: Math.ceil( shopCatalogProducts.totalProducts / 6) }).map((_,idx) =>(
            <button key={idx} className={`w-9 h-9 rounded-lg border text-xs font-bold flex items-center justify-center ${
                          currentPage === idx + 1
                            ? 'bg-[#3525cd] text-white border-[#3525cd]'
                            : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                        }`}
            onClick={()=> changePage(idx + 1)}
            >{ idx + 1 }</button>
          ))}
          

        </div>
      </div>
    </div>
  );
}