'use client'; 

import { useEffect, useState } from 'react';

type Product = {
    p_id: string;
    name: string;
    description: string;
    price: number;
    imageUrl: string;
    category: {
        cge_name: string;
    };
};

type Category = {
    cge_name: string;
};

export default function ProductsPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [selectedCategory, setSelectedCategory] = useState<string>('ทั้งหมด');
    const [categories, setCategories] = useState<Category[]>([]);

    useEffect(() =>{
        fetch('/api/categories')
        .then(res => res.json())
        .then(data => setCategories([{ cge_name: 'ทั้งหมด' }, ...data]))
    }, [])

    useEffect(() => {
        let url = '/api/products';
        if (selectedCategory && selectedCategory !== 'ทั้งหมด'){
            url = `/api/products?category=${selectedCategory}`;
        }
        fetch(url)
            .then((res) => res.json())
            .then((data) => setProducts(data))
            .catch(error => console.error("Error fetching products: ", error));
    }, [selectedCategory])

    return (
        <div className='min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-100'>
            {/* Header Section */}
            <div className='bg-white shadow-sm border-b border-gray-200'>
                <div className='max-w-7xl mx-auto px-6 py-8'>
                    <div className='flex items-center space-x-4 mb-6'>
                        <div className='bg-gradient-to-br from-blue-500 to-indigo-600 p-3 rounded-xl shadow-lg'>
                            <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M2 18h1.5l1.5-6h14l1.5 6H22v2H2v-2zm3.5-4L4 18h16l-1.5-4H5.5zM7 8V6c0-2.21 1.79-4 4-4s4 1.79 4 4v2h2V6c0-3.31-2.69-6-6-6S5 2.69 5 6v2h2z"/>
                            </svg>
                        </div>
                        <div>
                            <h1 className='text-4xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent'>
                                คอลเลกชั่นรองเท้า
                            </h1>
                            <p className='text-gray-600 mt-1'>ค้นพบรองเท้าสุดเท่ที่เหมาะกับคุณ</p>
                        </div>
                    </div>
                    
                    {/* Filter Section */}
                    <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2">
                            <svg className="w-5 h-5 text-gray-500" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M10 18h4v-2h-4v2zM3 6v2h18V6H3zm3 7h12v-2H6v2z"/>
                            </svg>
                            <label className="text-gray-700 font-medium">หมวดหมู่:</label>
                        </div>
                        <select
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white text-gray-800 font-medium min-w-[200px]"
                        >
                            {categories.map((category) => (
                                <option key={category.cge_name} value={category.cge_name}>
                                    {category.cge_name}
                                </option>
                            ))}
                        </select>
                        <div className="flex items-center text-sm text-gray-500 ml-4">
                            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-medium">
                                {products.length} รายการ
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Products Grid */}
            <div className='max-w-7xl mx-auto px-6 py-8'>
                {products.length === 0 ? (
                    <div className="text-center py-16">
                        <div className="bg-gray-100 rounded-full p-8 w-32 h-32 mx-auto mb-6 flex items-center justify-center">
                            <svg className="w-16 h-16 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M2 18h1.5l1.5-6h14l1.5 6H22v2H2v-2z"/>
                            </svg>
                        </div>
                        <h3 className="text-xl font-semibold text-gray-600 mb-2">ไม่พบสินค้าในหมวดหมู่นี้</h3>
                        <p className="text-gray-500">ลองเลือกหมวดหมู่อื่นดูสิ</p>
                    </div>
                ) : (
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
                        {products.map((product) => (
                            <div key={product.p_id} className='bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group border border-gray-100'>
                                {/* Image Container */}
                                <div className='relative overflow-hidden bg-gradient-to-br from-gray-50 to-blue-50'>
                                    <img 
                                        src={product.imageUrl} 
                                        alt={product.name} 
                                        className='w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500' 
                                    />
                                    <div className="absolute top-4 left-4">
                                        <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-gray-700 shadow-md">
                                            {product.category.cge_name}
                                        </span>
                                    </div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                </div>
                                
                                {/* Content */}
                                <div className='p-6'>
                                    <div className="flex items-start justify-between mb-3">
                                        <h2 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors line-clamp-1">
                                            {product.name}
                                        </h2>
                                        <div className="flex items-center space-x-1 ml-2">
                                            <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 24 24">
                                                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                                            </svg>
                                            <span className="text-xs text-gray-500">4.8</span>
                                        </div>
                                    </div>
                                    
                                    <p className='text-gray-600 text-sm leading-relaxed mb-4 line-clamp-2'>
                                        {product.description}
                                    </p>
                                    
                                    <div className="flex items-center justify-between">
                                        <div className="flex flex-col">
                                            <span className='text-2xl font-bold text-green-600'>
                                                ฿{product.price.toLocaleString()}
                                            </span>
                                            <span className="text-xs text-gray-500">รวม VAT แล้ว</span>
                                        </div>
                                        
                                        <div className="flex space-x-2">
                                            <button className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
                                                <svg className="w-5 h-5 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                                                </svg>
                                            </button>
                                            <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 font-medium text-sm">
                                                เพิ่มลงตะกร้า
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}