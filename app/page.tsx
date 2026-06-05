import { client } from '@/lib/sanity';
import Image from 'next/image';
import Banner from '@/components/Banner';

interface Product {
  _id: string;
  title: string;
  price: number;
  imageUrl: string;
}

export default async function Home() {
  const products: Product[] = await client.fetch(`
    *[_type == "product"]{
      _id,
      "title": store.title,
      "price": store.priceRange.minVariantPrice,
      "imageUrl": store.previewImageUrl
    }
  `);

  return (
    <main className="min-h-screen bg-white">
      {/* 輪播 Banner */}
      <Banner />

      {/* 產品列表 */}
      <section className="px-4 md:px-10 py-20">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
          {products.map((product) => (
            <div key={product._id} className="group relative flex flex-col transition-all duration-300">
              <div className="overflow-hidden bg-gray-100 aspect-3/4">
                {product.imageUrl && (
                  <Image 
                    src={product.imageUrl} 
                    alt={product.title} 
                    width={600} 
                    height={800} 
                    className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105" 
                  />
                )}
              </div>
              
              <div className="mt-4 flex flex-col grow">
                <h2 className="font-semibold text-sm uppercase tracking-tight leading-tight">
                  {product.title}
                </h2>
                <p className="text-gray-500 text-sm mt-1">HKD {product.price}</p>
              </div>

              <button className="mt-4 w-full bg-black text-white py-3 text-[10px] font-bold tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                View Details
              </button>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}