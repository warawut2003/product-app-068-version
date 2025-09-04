import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-slate-900 via-gray-900 to-slate-900 shadow-lg border-b border-gray-700">
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-2 rounded-lg shadow-md group-hover:shadow-xl transition-all duration-300">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M2 18h1.5l1.5-6h14l1.5 6H22v2H2v-2zm3.5-4L4 18h16l-1.5-4H5.5zM7 8V6c0-2.21 1.79-4 4-4s4 1.79 4 4v2h2V6c0-3.31-2.69-6-6-6S5 2.69 5 6v2h2zm4-6c-1.1 0-2 .9-2 2v2h4V4c0-1.1-.9-2-2-2z"/>
                <path d="M8 10h8l-1 4H9l-1-4z"/>
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                ShoePro
              </h1>
              <p className="text-xs text-gray-400 font-medium">Premium Footwear</p>
            </div>
          </Link>
          
          <div className="flex space-x-8">
            <Link 
              href="/products" 
              className="flex items-center space-x-2 px-4 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-gray-800 transition-all duration-300 group"
            >
              <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
              <span className="font-medium">รองเท้าทั้งหมด</span>
            </Link>
            
            <Link 
              href="/products/add" 
              className="flex items-center space-x-2 px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 group font-medium"
            >
              <svg className="w-5 h-5 group-hover:rotate-90 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
              </svg>
              <span>เพิ่มสินค้า</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}