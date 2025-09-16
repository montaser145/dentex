export default function HomeHero() {
  return (
    <section aria-label="home-hero" className="bg-white relative overflow-hidden min-h-screen" dir="rtl">
      {/* الشكل الأزرق الأساسي */}
      <div
        className="absolute"
        style={{
          left: '-70px',
          top: '-31px',
          width: '1200px',
          height: '900px',
          backgroundImage: 'url("/7.svg")',
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center',
          transform: 'rotate(360deg)',
          opacity: 1,
          zIndex: 1
        }}
      ></div>

      {/* صورة الأسنان */}
      <div
        className="absolute"
        style={{
          left: '20px',
          top: '40%',
          transform: 'translateY(-50%)',
          width: '450px',
          height: '450px',
          backgroundImage: 'url("/9.svg")',
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center',
          zIndex: 2,
          filter: 'drop-shadow(0 10px 30px rgba(0,0,0,0.1))'
        }}
      ></div>

      {/* الأسهم تحت الأسنان */}
      <div className="absolute flex items-center justify-center gap-4" style={{
        left: '10px',
        top: '75%',
        width: '400px',
        zIndex: 3
      }}>
        {/* السهم الأيسر */}
        <div className="w-10 h-10 bg-[#033B8C] rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform shadow-lg">
          <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" className="w-6 h-6">
            <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
          </svg>
        </div>
        
        {/* النقاط الوسطى */}
        <div className="flex gap-2">
          <div className="w-3 h-3 bg-white rounded-full border-2 border-[#033B8C]"></div>
          <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
          <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
        </div>
        
        {/* السهم الأيمن */}
        <div className="w-10 h-10 bg-[#033B8C] rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform shadow-lg">
          <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" className="w-6 h-6">
            <path d="M8.59 16.59L10 18l6-6-6-6-1.41 1.41L13.17 12z"/>
          </svg>
        </div>
      </div>

      {/* الأشكال الثلاثة على الجانب الأيسر */}
      {/* SVG الأول - في الأعلى */}
      <div 
        className="absolute" 
        style={{
          left: '50px',
          top: '120px',
          width: '80px',
          height: '80px',
          backgroundImage: 'url("/svg1.svg")',
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center',
          zIndex: 4,
          opacity: 0.9
        }}
      ></div>

      {/* SVG الثاني - في المنتصف */}
      <div 
        className="absolute" 
        style={{
          left: '40px',
          top: '50%',
          transform: 'translateY(-50%)',
          width: '100px',
          height: '100px',
          backgroundImage: 'url("/svg2.svg")',
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center',
          zIndex: 4,
          opacity: 0.9
        }}
      ></div>

      {/* SVG الثالث - في الأسفل */}
      <div 
        className="absolute" 
        style={{
          left: '60px',
          bottom: '150px',
          width: '90px',
          height: '90px',
          backgroundImage: 'url("/svg3.svg")',
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center',
          zIndex: 4,
          opacity: 0.9
        }}
      ></div>

      {/* خطوط منحنية رمادية - عناصر زخرفية */}
      
      <svg className="absolute" style={{
      left: '0',
      top: '0',
      width: '0%',
      height: '0%',
      zIndex: 1,
      pointerEvents: 'none'
      }}>
      {/* خط منحني يسار */}
        <path 
          d="M 0 200 Q 300 400 100 800 Q 50 900 0 1000" 
          stroke="#FFFFFF" 
          strokeOpacity="0.3"
          strokeWidth="3" 
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        
        {/* خط منحني سفلي */}
        <path 
          d="M 200 1000 Q 400 800 600 900 Q 800 850 1000 1000" 
          stroke="#FFFFFF" 
          strokeOpacity="0.3"
          strokeWidth="3" 
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        
        {/* منحنيات زخرفية إضافية */}
        <path 
          d="M 50 100 Q 200 300 150 500" 
          stroke="#D1D5DB" 
          strokeOpacity="0.3"
          strokeWidth="2" 
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>

      {/* صورة الخلفية في الزاوية العلوية */}
      <div 
        className="absolute bg-cover bg-center" 
        style={{
          right: '0',
          top: '0',
          width: '420px',
          height: '380px',
          backgroundImage: 'url("/3.svg")',
          zIndex: 3,
          borderRadius: '0 0 0 80px'
        }}
      ></div>
      
      {/* النص في المنطقة البيضاء */}
      <div className="absolute z-10" style={{
        right: '50px',
        top: '50%',
        transform: 'translateY(-50%)',
        width: '600px'
      }}>
        <div className="flex flex-col text-right">
          {/* العنوان الرئيسي */}
          <h1 className="font-bold text-2xl md:text-3xl lg:text-4xl leading-tight text-[#033B8C] mb-8">
            اهلاً بكم في شركة <span className="text-[#033B8C]">DENTEX</span>
          </h1>
          
          {/* فقرة الوصف */}
          <p className="font-normal text-lg md:text-xl leading-relaxed text-gray-700 text-right mb-8">
            التسويق الإلكتروني: ويعرف أيضا باسم التسويق الرقمي أو التسويق عبر الشبكة، ويشمل جميع الأساليب والممارسات ذات الصلة بعالم التسويق عبر شبكة الإنترنت، وتحسين التجارة الإلكترونية. ويشمل جميع الأساليب والممارسات ذات الصلة بعالم التسويق عبر شبكة الإنترنت، وتحسين التجارة الإلكترونية.
          </p>
          
          {/* أيقونات وسائل التواصل الاجتماعي */}
          <div className="flex items-center gap-4 justify-start" dir="rtl">
            {/* زر "قم بالاتصال الآن" */}
            <button className="bg-[#033B8C] text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
              قم بالاتصال الآن
            </button>
            
            {/* أيقونة واتساب */}
            <div className="w-12 h-12 bg-[#25D366] rounded-lg flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
              <svg viewBox="0 0 24 24" fill="white" className="w-7 h-7">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.893 3.488"/>
              </svg>
            </div>
            
            {/* أيقونة انستجرام */}
            <div className="w-12 h-12 bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 rounded-lg flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
              <svg viewBox="0 0 24 24" fill="white" className="w-7 h-7">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </div>
            
            {/* أيقونة فيسبوك */}
            <div className="w-12 h-12 bg-[#1877F2] rounded-lg flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
              <svg viewBox="0 0 24 24" fill="white" className="w-7 h-7">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}