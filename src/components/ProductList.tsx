import React from 'react';
import { ProductCard, Product } from './ProductCard';

const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    title: '日式极简白瓷茶壶 家用耐高温',
    imageUrl: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=minimalist%20white%20ceramic%20teapot%2C%20studio%20lighting&image_size=square',
    price: 129,
    originalPrice: 199,
    tags: ['新品', '特价']
  },
  {
    id: '2',
    title: '人体工学办公椅 透气网布',
    imageUrl: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=modern%20ergonomic%20office%20chair%2C%20grey%20fabric%2C%20white%20background&image_size=square',
    price: 899,
    originalPrice: 1299,
    tags: ['热销']
  },
  {
    id: '3',
    title: '全棉舒适纯色T恤 多色可选',
    imageUrl: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=organic%20cotton%20t-shirt%20in%20beige%2C%20folded%2C%20studio%20lighting&image_size=square',
    price: 59,
    tags: ['限时购']
  },
  {
    id: '4',
    title: '无线降噪蓝牙耳机 超长续航',
    imageUrl: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=wireless%20noise%20cancelling%20headphones%2C%20black%2C%20product%20photography&image_size=square',
    price: 299,
    originalPrice: 399,
  },
  {
    id: '5',
    title: '智能运动手表 黑色真皮表带',
    imageUrl: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=smart%20watch%20with%20leather%20strap%2C%20close%20up&image_size=square',
    price: 1299,
    originalPrice: 1599,
    tags: ['新品']
  },
  {
    id: '6',
    title: '天然楠竹切菜板 防霉抗菌',
    imageUrl: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=bamboo%20cutting%20board%20with%20vegetables%2C%20bright%20lighting&image_size=square',
    price: 49,
    originalPrice: 79,
  }
];

export const ProductList: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen pt-[130px] pb-8 px-2">
      <div className="grid grid-cols-2 gap-2">
        {MOCK_PRODUCTS.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      
      {/* 底部加载更多提示 */}
      <div className="text-center text-gray-400 text-xs py-6">
        已经到底了，没有更多商品了
      </div>
    </div>
  );
};
