export default function ProductCard({ item }) {
  return (
    <div className="premium-card overflow-hidden group">
      <div className="relative h-64 bg-slate-50 flex items-center justify-center p-8 group-hover:bg-white transition-colors">
        <div className="absolute top-4 left-4 z-10">
          <span className="bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-teal-600 shadow-sm border border-teal-50">
            {item.category}
          </span>
        </div>
        <img 
          src={item.image} 
          alt={item.title} 
          className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-500 ease-out"
        />
      </div>
      
      <div className="p-6">
        <h3 className="text-lg font-bold text-slate-900 line-clamp-1 mb-2">
          {item.title}
        </h3>
        <p className="text-slate-500 text-[13px] line-clamp-2 h-10 mb-6 leading-relaxed font-medium">
          {item.description}
        </p>
        
        <div className="flex items-center justify-between pt-5 border-t border-slate-50">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Pricing</span>
            <span className="text-xl font-extrabold text-slate-900 tracking-tight">${item.price}</span>
          </div>
          
          <button className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center hover:bg-teal-600 hover:text-white transition-all transform hover:rotate-12">
             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
