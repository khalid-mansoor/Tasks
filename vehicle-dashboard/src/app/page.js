"use client";

import { useProducts } from '@/hooks/useProducts';
import ProductCard from '@/components/ProductCard';
import ProductTable from '@/components/ProductTable';

export default function ListingPage() {
  const {
    items,
    loading,
    error,
    search,
    setSearch,
    sortBy,
    setSortBy,
    viewMode,
    setViewMode,
    currentPage,
    setCurrentPage,
    totalPages,
    startIndex,
    endIndex,
    totalCount
  } = useProducts(8);

  if (loading) {
    return (
      <div className="flex flex-col gap-5 justify-center items-center min-h-[70vh]">
        <div className="w-14 h-14 border-4 border-teal-100 border-t-teal-600 rounded-full animate-spin"></div>
        <p className="text-sm font-bold text-slate-400 tracking-widest uppercase">Fetching Inventory...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-24 text-center">
        <div className="bg-white p-12 rounded-[40px] shadow-xl border border-red-50 inline-block">
          <div className="w-20 h-20 bg-red-50 text-red-500 rounded-3xl flex items-center justify-center mx-auto mb-8">
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h2 className="text-3xl font-black text-slate-900 mb-4">Sync Error</h2>
          <p className="text-slate-500 mb-10 max-w-sm mx-auto font-medium">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="accent-gradient text-white px-12 py-4 rounded-2xl font-bold shadow-lg shadow-teal-100 hover:scale-105 transition-all"
          >
            Retry Sync
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1400px] mx-auto px-6 sm:px-10 py-16">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 mb-20">
        <div className="space-y-4">

          <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-[0.9]">
            Nexus<span className="text-teal-500">.</span>Listing
          </h1>
          <p className="text-lg text-slate-500 font-medium max-w-xl">
            Managing <span className="text-slate-900 font-bold">{totalCount} global assets</span> with real-time analytics.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-5 items-center">
          <div className="flex bg-white p-1.5 rounded-2xl shadow-sm border border-slate-200">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-5 py-2.5 rounded-xl text-[11px] font-bold uppercase tracking-widest transition-all ${viewMode === 'grid' ? 'accent-gradient text-white shadow-md' : 'text-slate-400 hover:text-slate-600'}`}
            >
              Gallery
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`px-5 py-2.5 rounded-xl text-[11px] font-bold uppercase tracking-widest transition-all ${viewMode === 'table' ? 'accent-gradient text-white shadow-md' : 'text-slate-400 hover:text-slate-600'}`}
            >
              Dataset
            </button>
          </div>

          <div className="relative group w-full sm:min-w-[400px]">
            <svg className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Query inventory ID..."
              className="w-full pl-14 pr-6 py-5 bg-white border-2 border-slate-100 rounded-3xl focus:border-teal-500 transition-all outline-none text-sm font-bold shadow-sm"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      {items.length === 0 ? (
        <div className="text-center py-48 bg-white rounded-[60px] border-2 border-dashed border-slate-100">
          <p className="text-xl font-bold text-slate-300 uppercase tracking-widest animate-pulse">Null Set / Modify Query</p>
        </div>
      ) : (
        <>
          <div className="transition-all duration-500">
            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
                {items.map((item) => <ProductCard key={item.id} item={item} />)}
              </div>
            ) : (
              <ProductTable items={items} />
            )}
          </div>

          {/* Pagination */}
          <div className="mt-24 flex flex-col md:flex-row items-center justify-between gap-12 bg-white p-8 rounded-[40px] shadow-sm border border-slate-100">
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-teal-600 uppercase tracking-widest mb-1">Current Sync</span>
              <span className="text-slate-900 font-extrabold">{startIndex} - {endIndex} <span className="text-slate-300 font-normal mx-2">of</span> {totalCount} Records</span>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-teal-50 hover:text-teal-600 transition-all disabled:opacity-30"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              <div className="flex gap-2">
                {[...Array(totalPages)].map((_, i) => (
                  <button
                    key={i + 1}
                    onClick={() => setCurrentPage(i + 1)}
                    className={`w-12 h-12 rounded-2xl text-sm font-black transition-all ${currentPage === i + 1 ? 'accent-gradient text-white shadow-lg shadow-teal-100' : 'text-slate-400 hover:bg-slate-50'
                      }`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-teal-50 hover:text-teal-600 transition-all disabled:opacity-30"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
