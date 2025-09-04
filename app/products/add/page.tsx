'use client';

import { useState, useEffect, FormEvent } from 'react';

type Category = {
    cgr_id: string;
    cge_name: string;
};

export default function AddPage() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [newCategoryName, setNewCategoryName] = useState('');
    const [categoryMessage, setCategoryMessage] = useState('');

    const [productForm, setProductForm] = useState({
        name: '',
        description: '',
        price: 0,
        catagoryId: '',
        imageUrl: '',
    });
    const [productMessage, setProductMessage] = useState('');
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            const res = await fetch('/api/categories');
            if (res.ok) {
                const data = await res.json();
                setCategories(data);
            } else {
                console.error("Failed to fetch categories");
            }
        } catch (error) {
            console.error("Error fetching categories: ", error);
        }
    };

    const handleAddCategory = async (e: FormEvent) => {
        e.preventDefault();
        setCategoryMessage('กำลังเพิ่มประเภทสินค้า...');

        try {
            const res = await fetch('/api/categories', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ cge_name: newCategoryName }),
            });

            if (res.ok) {
                setCategoryMessage('เพิ่มประเภทสินค้าสำเร็จ!');
                setNewCategoryName('');
                fetchCategories();
            } else {
                const errorData = await res.json();
                setCategoryMessage(`ข้อผิดพลาด: ${errorData.error}`);
            }
        } catch (error) {
            setCategoryMessage('เกิดข้อผิดพลาดในการเชื่อมต่อ');
            console.error("Error adding category:", error);
        }
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setImageFile(file);
            
            // Create preview
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleAddProduct = async (e: FormEvent) => {
        e.preventDefault();
        setProductMessage('กำลังเพิ่มสินค้า...');

        if (!imageFile) {
            setProductMessage('กรุณาเลือกรูปภาพสินค้า');
            return;
        }

        try {
            const imageFormData = new FormData();
            imageFormData.append('file', imageFile);
            const uploadRes = await fetch('/api/upload', {
                method: 'POST',
                body: imageFormData,
            });

            if (!uploadRes.ok) {
                const errorData = await uploadRes.json();
                setProductMessage(`ข้อผิดพลาดในการอัปโหลดรูปภาพ: ${errorData.error}`);
                return;
            }

            const uploadResult = await uploadRes.json();
            const imageUrl = uploadResult.imageUrl;

            const productData = { ...productForm, imageUrl: imageUrl };
            
            const productRes = await fetch('/api/products', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(productData),
            });

            if (productRes.ok) {
                setProductMessage('เพิ่มสินค้าสำเร็จ!');
                setProductForm({
                    name: '',
                    description: '',
                    price: 0,
                    catagoryId: '',
                    imageUrl: '',
                });
                setImageFile(null);
                setImagePreview(null);
            } else {
                const errorData = await productRes.json();
                setProductMessage(`ข้อผิดพลาดในการเพิ่มสินค้า: ${errorData.error}`);
            }
        } catch (error) {
            setProductMessage('เกิดข้อผิดพลาดในการเชื่อมต่อ');
            console.error("Error adding product:", error);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-100 py-8">
            <div className="max-w-6xl mx-auto px-6">
                {/* Header */}
                <div className="text-center mb-10">
                    <div className="flex items-center justify-center space-x-3 mb-4">
                        <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-3 rounded-xl shadow-lg">
                            <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                            </svg>
                        </div>
                        <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                            เพิ่มสินค้าใหม่
                        </h1>
                    </div>
                    <p className="text-gray-600 text-lg">จัดการสินค้าและหมวดหมู่รองเท้าของคุณ</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Add Category Form */}
                    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                        <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-6">
                            <div className="flex items-center space-x-3">
                                <div className="bg-white/20 p-2 rounded-lg">
                                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M10 4H4c-1.11 0-2 .89-2 2v12c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2h-8l-2-2z"/>
                                    </svg>
                                </div>
                                <h2 className="text-2xl font-bold text-white">เพิ่มหมวดหมู่ใหม่</h2>
                            </div>
                        </div>
                        
                        <div className="p-6">
                            <form onSubmit={handleAddCategory} className="space-y-6">
                                <div>
                                    <label htmlFor="newCategory" className="block text-sm font-semibold text-gray-700 mb-2">
                                        ชื่อหมวดหมู่รองเท้า
                                    </label>
                                    <input
                                        type="text"
                                        id="newCategory"
                                        value={newCategoryName}
                                        onChange={(e) => setNewCategoryName(e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                                        placeholder="เช่น รองเท้าผ้าใบ, รองเท้าบู๊ท, รองเท้าแตะ"
                                        required
                                    />
                                </div>
                                
                                <button
                                    type="submit"
                                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-2"
                                >
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                                    </svg>
                                    <span>เพิ่มหมวดหมู่</span>
                                </button>
                                
                                {categoryMessage && (
                                    <div className={`p-4 rounded-xl text-center font-medium ${
                                        categoryMessage.includes('สำเร็จ') 
                                            ? 'bg-green-50 text-green-800 border border-green-200' 
                                            : 'bg-red-50 text-red-800 border border-red-200'
                                    }`}>
                                        {categoryMessage}
                                    </div>
                                )}
                            </form>

                            {/* Categories List */}
                            {categories.length > 0 && (
                                <div className="mt-8">
                                    <h3 className="text-lg font-semibold text-gray-800 mb-4">หมวดหมู่ที่มีอยู่</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {categories.map((category) => (
                                            <span key={category.cgr_id} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                                                {category.cge_name}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Add Product Form */}
                    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                        <div className="bg-gradient-to-r from-green-500 to-teal-600 p-6">
                            <div className="flex items-center space-x-3">
                                <div className="bg-white/20 p-2 rounded-lg">
                                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M2 18h1.5l1.5-6h14l1.5 6H22v2H2v-2zm3.5-4L4 18h16l-1.5-4H5.5z"/>
                                    </svg>
                                </div>
                                <h2 className="text-2xl font-bold text-white">เพิ่มรองเท้าใหม่</h2>
                            </div>
                        </div>
                        
                        <div className="p-6">
                            <form onSubmit={handleAddProduct} className="space-y-6">
                                <div>
                                    <label htmlFor="productName" className="block text-sm font-semibold text-gray-700 mb-2">
                                        ชื่อรองเท้า
                                    </label>
                                    <input
                                        type="text"
                                        id="productName"
                                        value={productForm.name}
                                        onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                                        placeholder="เช่น Nike Air Max 270"
                                        required
                                    />
                                </div>

                                <div>
                                    <label htmlFor="productDescription" className="block text-sm font-semibold text-gray-700 mb-2">
                                        รายละเอียด
                                    </label>
                                    <textarea
                                        id="productDescription"
                                        value={productForm.description}
                                        onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all resize-none"
                                        rows={4}
                                        placeholder="อธิบายรายละเอียดของรองเท้า เช่น วัสดุ สี ขนาด คุณสมบัติพิเศษ"
                                        required
                                    />
                                </div>

                                <div>
                                    <label htmlFor="productPrice" className="block text-sm font-semibold text-gray-700 mb-2">
                                        ราคา (บาท)
                                    </label>
                                    <div className="relative">
                                        <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500">฿</span>
                                        <input
                                            type="number"
                                            id="productPrice"
                                            value={productForm.price}
                                            onChange={(e) => setProductForm({ ...productForm, price: parseFloat(e.target.value) || 0 })}
                                            className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                                            placeholder="0.00"
                                            min="0"
                                            step="0.01"
                                            required
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="productCategory" className="block text-sm font-semibold text-gray-700 mb-2">
                                        หมวดหมู่
                                    </label>
                                    <select
                                        id="productCategory"
                                        value={productForm.catagoryId}
                                        onChange={(e) => setProductForm({ ...productForm, catagoryId: e.target.value })}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                                        required
                                    >
                                        <option value="">-- เลือกหมวดหมู่ --</option>
                                        {categories.map((category) => (
                                            <option key={category.cgr_id} value={category.cgr_id}>
                                                {category.cge_name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* Image Upload */}
                                <div>
                                    <label htmlFor="productImage" className="block text-sm font-semibold text-gray-700 mb-2">
                                        รูปภาพสินค้า
                                    </label>
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-center w-full">
                                            <label htmlFor="productImage" className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-xl cursor-pointer bg-gray-50 hover:bg-gray-100 transition-all">
                                                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                                    <svg className="w-8 h-8 mb-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 48 48">
                                                        <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                                    </svg>
                                                    <p className="mb-2 text-sm text-gray-500">
                                                        <span className="font-semibold">คลิกเพื่ออัปโหลด</span> หรือลาก-วาง
                                                    </p>
                                                    <p className="text-xs text-gray-500">PNG, JPG หรือ JPEG</p>
                                                </div>
                                                <input
                                                    id="productImage"
                                                    type="file"
                                                    className="hidden"
                                                    accept="image/*"
                                                    onChange={handleImageChange}
                                                    required
                                                />
                                            </label>
                                        </div>

                                        {imagePreview && (
                                            <div className="relative">
                                                <img
                                                    src={imagePreview}
                                                    alt="Preview"
                                                    className="w-full h-48 object-cover rounded-xl shadow-md"
                                                />
                                                <div className="absolute top-2 right-2">
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            setImageFile(null);
                                                            setImagePreview(null);
                                                        }}
                                                        className="p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                                                    >
                                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                                            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
                                                        </svg>
                                                    </button>
                                                </div>
                                            </div>
                                        )}

                                        {imageFile && (
                                            <div className="text-sm text-gray-600 bg-blue-50 p-3 rounded-lg border border-blue-200">
                                                <div className="flex items-center space-x-2">
                                                    <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
                                                        <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
                                                    </svg>
                                                    <span className="font-medium">ไฟล์ที่เลือก:</span>
                                                    <span>{imageFile.name}</span>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 text-white font-semibold py-3 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-2"
                                >
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M2 18h1.5l1.5-6h14l1.5 6H22v2H2v-2z"/>
                                    </svg>
                                    <span>เพิ่มสินค้า</span>
                                </button>
                                
                                {productMessage && (
                                    <div className={`p-4 rounded-xl text-center font-medium ${
                                        productMessage.includes('สำเร็จ') 
                                            ? 'bg-green-50 text-green-800 border border-green-200' 
                                            : 'bg-red-50 text-red-800 border border-red-200'
                                    }`}>
                                        {productMessage}
                                    </div>
                                )}
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}