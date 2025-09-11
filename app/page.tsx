import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-6 py-20 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start space-x-3 mb-6">
                <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-3 rounded-xl shadow-lg">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M2 18h1.5l1.5-6h14l1.5 6H22v2H2v-2zm3.5-4L4 18h16l-1.5-4H5.5zM7 8V6c0-2.21 1.79-4 4-4s4 1.79 4 4v2h2V6c0-3.31-2.69-6-6-6S5 2.69 5 6v2h2z"/>
                  </svg>
                </div>
                <span className="text-blue-300 font-semibold text-lg">ShoePro</span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                ก้าวสู่
                <span className="block bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  สไตล์ใหม่
                </span>
              </h1>
              
              <p className="text-xl text-blue-100 mb-8 leading-relaxed max-w-lg">
                ค้นพบคอลเลกชั่นรองเท้าระดับพรีเมียม ที่จะทำให้ทุกก้าวของคุณโดดเด่น
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  href="/products"
                  className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 font-semibold text-lg group"
                >
                  <span className="flex items-center space-x-2">
                    <span>เลือกซื้อเลย</span>
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/>
                    </svg>
                  </span>
                </Link>
                
                <Link
                  href="/login"
                  className="px-8 py-4 border-2 border-blue-300 text-blue-100 hover:bg-blue-600 hover:border-blue-600 rounded-xl transition-all duration-300 font-semibold text-lg"
                >
                  เข้าสู่ระบบ
                </Link>

                <Link href="/register" className="px-8 py-4 text-blue-200 hover:text-white transition-colors duration-300 font-semibold text-lg">
                  สมัครสมาชิก
                </Link>
              </div>
            </div>
            
            {/* Right Content - Placeholder for shoe image */}
            <div className="relative">
              <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
                <div className="aspect-square bg-gradient-to-br from-blue-200 to-purple-200 rounded-2xl flex items-center justify-center">
                  <svg className="w-32 h-32 text-slate-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M2 18h1.5l1.5-6h14l1.5 6H22v2H2v-2zm3.5-4L4 18h16l-1.5-4H5.5zM7 8V6c0-2.21 1.79-4 4-4s4 1.79 4 4v2h2V6c0-3.31-2.69-6-6-6S5 2.69 5 6v2h2zm4-6c-1.1 0-2 .9-2 2v2h4V4c0-1.1-.9-2-2-2z"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              ทำไมต้องเลือก ShoePro?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              เราคัดสรรรองเท้าคุณภาพสูงจากแบรนด์ดังทั่วโลก เพื่อให้คุณได้สวมใส่อย่างมั่นใจ
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: (
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 11H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2zm2-7h-1V2h-2v2H8V2H6v2H5c-1.1 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11z"/>
                  </svg>
                ),
                title: "คุณภาพระดับพรีเมียม",
                description: "รองเท้าทุกคู่ผ่านการคัดสรรอย่างเข้มงวด ใช้วัสดุชั้นเลิศ"
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                ),
                title: "รับประกันคุณภาพ",
                description: "รับประกันสินค้า 1 ปี พร้อมบริการหลังการขายที่เยี่ยม"
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"/>
                  </svg>
                ),
                title: "สไตล์หลากหลาย",
                description: "มีรองเท้าให้เลือกทุกสไตล์ ตั้งแต่สปอร์ตจนถึงออฟฟิศ"
              }
            ].map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-4 rounded-2xl shadow-lg mx-auto w-16 h-16 flex items-center justify-center mb-6 group-hover:shadow-xl group-hover:scale-105 transition-all duration-300">
                  <div className="text-white">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            พร้อมจะก้าวไปกับเราแล้วหรือยัง?
          </h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed">
            เริ่มต้นการเดินทางสู่สไตล์ใหม่ของคุณได้เลยวันนี้
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/products"
              className="px-10 py-4 bg-white text-blue-600 hover:bg-gray-50 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 font-bold text-lg group"
            >
              <span className="flex items-center space-x-2">
                <span>ช้อปเลย</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M7 18c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12L8.1 13h7.45c.75 0 1.41-.41 1.75-1.03L21.7 4H5.21l-.94-2H1zm16 16c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
                </svg>
              </span>
            </Link>
            
            <Link
              href="/register"
              className="px-10 py-4 border-2 border-white text-white hover:bg-white hover:text-blue-600 rounded-xl transition-all duration-300 font-bold text-lg"
            >
              สมัครสมาชิก
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "10,000+", label: "ลูกค้าพึงพอใจ" },
              { number: "500+", label: "รุ่นรองเท้า" },
              { number: "50+", label: "แบรนด์ชั้นนำ" },
              { number: "99.9%", label: "ความพึงพอใจ" }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-blue-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}