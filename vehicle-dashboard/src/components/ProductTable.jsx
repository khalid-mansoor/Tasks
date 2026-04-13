export default function ProductTable({ items }) {
  return (
    <div className="w-full bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-900 border-b border-slate-800">
            <tr>
              <th className="px-8 py-6 text-[11px] font-bold uppercase tracking-widest text-teal-400">Inventory Product</th>
              <th className="px-8 py-6 text-[11px] font-bold uppercase tracking-widest text-teal-400">Section</th>
              <th className="px-8 py-6 text-[11px] font-bold uppercase tracking-widest text-teal-400">Status</th>
              <th className="px-8 py-6 text-[11px] font-bold uppercase tracking-widest text-teal-400 text-right">Price</th>
              <th className="px-8 py-6 text-[11px] font-bold uppercase tracking-widest text-teal-400 text-center">Manage</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {items.map((item) => (
              <tr key={item.id} className="group hover:bg-teal-50/30 transition-colors">
                <td className="px-8 py-5">
                  <div className="flex items-center gap-5">
                    <div className="w-12 h-12 bg-slate-50 rounded-xl flex-shrink-0 flex items-center justify-center p-2 border border-slate-100 group-hover:bg-white transition-colors">
                      <img src={item.image} alt="" className="max-h-full max-w-full object-contain mix-blend-multiply" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900">{item.title}</div>
                      <div className="text-[10px] text-teal-600 font-bold uppercase tracking-widest">REF-{item.id}99</div>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-5">
                  <span className="text-[11px] font-bold uppercase text-slate-500 bg-slate-100 px-3 py-1 rounded-md">
                    {item.category}
                  </span>
                </td>
                <td className="px-8 py-5">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-teal-500 shadow-[0_0_10px_rgba(20,184,166,0.5)]"></div>
                    <span className="text-[12px] font-bold text-slate-900">Verified</span>
                  </div>
                </td>
                <td className="px-8 py-5 text-right">
                  <span className="text-md font-extrabold text-slate-900 tracking-tight">${item.price}</span>
                </td>
                <td className="px-8 py-5">
                  <div className="flex justify-center gap-4">
                    <button className="text-[11px] font-bold text-teal-600 hover:text-teal-700 underline decoration-2 underline-offset-4">Edit</button>
                    <button className="text-[11px] font-bold text-red-500 hover:text-red-600 underline decoration-2 underline-offset-4">Remove</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
