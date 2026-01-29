import React from 'react';

export interface Product {
  id: string;
  title: string;
  imageUrl: string;
  price: number;
  originalPrice?: number;
  tags?: string[];
}

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
      {/* 商品图片 */}
      <div className="relative aspect-square bg-gray-100">
        <img 
          src={product.imageUrl} 
          alt={product.title} 
          className="w-full h-full object-cover"
        />
        {/* 标签 */}
        {product.tags && product.tags.length > 0 && (
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {product.tags.map((tag, index) => (
              <span key={index} className="bg-[#E1251B] text-white text-[10px] px-1.5 py-0.5 rounded-sm">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* 商品信息 */}
      <div className="p-2">
        {/* 标题 */}
        <h3 className="text-sm text-gray-800 line-clamp-2 min-h-[40px] mb-2">
          {product.title}
        </h3>

        {/* 价格 */}
        <div className="flex items-baseline">
          <span className="text-[#E1251B] text-xs">¥</span>
          <span className="text-[#E1251B] text-lg font-bold mr-2">{product.price}</span>
          {product.originalPrice && (
            <span className="text-gray-400 text-xs line-through">¥{product.originalPrice}</span>
          )}
        </div>
      </div>
    </div>
  );
};
