import React from 'react';

export default function QuotationForm({ data, handleInputChange, handleInputBlur, handleSpecChange, handleSpecBlur, totals }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in">
      
      {/* Page 1: Client Info */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-[#e5e7eb]">
        <h3 className="text-lg font-bold text-[#1f2937] mb-4 flex items-center gap-2 border-b pb-2">
          <span className="bg-[#dbeafe] text-[#2563eb] w-6 h-6 flex items-center justify-center rounded text-sm">1</span> 
          Client Details (Page 1)
        </h3>
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#6b7280] uppercase mb-1">Estimate No.</label>
              <input type="text" value={data.meta.estimateNo} onChange={(e) => handleInputChange('meta', 'estimateNo', e.target.value)} onBlur={() => handleInputBlur('meta', 'estimateNo')} className="w-full p-2 border border-[#d1d5db] rounded focus:ring-2 ring-[#3b82f6] outline-none uppercase" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#6b7280] uppercase mb-1">Date</label>
              <input type="date" value={data.meta.date} onChange={(e) => handleInputChange('meta', 'date', e.target.value)} className="w-full p-2 border border-[#d1d5db] rounded focus:ring-2 ring-[#3b82f6] outline-none" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#6b7280] uppercase mb-1">Client Name</label>
            <input type="text" value={data.client.name} onChange={(e) => handleInputChange('client', 'name', e.target.value)} onBlur={() => handleInputBlur('client', 'name')} className="w-full p-2 border border-[#d1d5db] rounded focus:ring-2 ring-[#3b82f6] outline-none uppercase" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#6b7280] uppercase mb-1">Phone</label>
            <input type="text" value={data.client.phone} onChange={(e) => handleInputChange('client', 'phone', e.target.value)} className="w-full p-2 border border-[#d1d5db] rounded focus:ring-2 ring-[#3b82f6] outline-none" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#6b7280] uppercase mb-1">Address</label>
            <textarea value={data.client.address} onChange={(e) => handleInputChange('client', 'address', e.target.value)} onBlur={() => handleInputBlur('client', 'address')} className="w-full p-2 border border-[#d1d5db] rounded focus:ring-2 ring-[#3b82f6] outline-none h-16 uppercase" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#6b7280] uppercase mb-1">Site Address</label>
            <input type="text" value={data.client.siteAddress} onChange={(e) => handleInputChange('client', 'siteAddress', e.target.value)} onBlur={() => handleInputBlur('client', 'siteAddress')} className="w-full p-2 border border-[#d1d5db] rounded focus:ring-2 ring-[#3b82f6] outline-none uppercase" />
          </div>
        </div>
      </div>

      {/* Page 4: Pricing */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-[#e5e7eb]">
        <h3 className="text-lg font-bold text-[#1f2937] mb-4 flex items-center gap-2 border-b pb-2">
          <span className="bg-[#dbeafe] text-[#2563eb] w-6 h-6 flex items-center justify-center rounded text-sm">4</span> 
          Pricing (Page 4)
        </h3>
        <div className="space-y-3">
           <div>
            <label className="block text-xs font-semibold text-[#6b7280] uppercase mb-1">Unit Price (₹)</label>
            <input type="number" value={data.price.basePrice} onChange={(e) => handleInputChange('price', 'basePrice', e.target.value)} className="w-full p-2 border border-[#d1d5db] rounded focus:ring-2 ring-[#3b82f6] outline-none" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#6b7280] uppercase mb-1">Quantity</label>
            <input type="number" value={data.price.quantity} onChange={(e) => handleInputChange('price', 'quantity', e.target.value)} className="w-full p-2 border border-[#d1d5db] rounded focus:ring-2 ring-[#3b82f6] outline-none" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#6b7280] uppercase mb-1">GST %</label>
            <input type="number" value={data.price.gstPercent} onChange={(e) => handleInputChange('price', 'gstPercent', e.target.value)} className="w-full p-2 border border-[#d1d5db] rounded focus:ring-2 ring-[#3b82f6] outline-none" />
          </div>
          <div className="bg-[#f9fafb] p-4 rounded mt-4 border border-[#e5e7eb]">
            <div className="flex justify-between text-sm mb-1">
              <span>Subtotal:</span>
              <span>₹ {totals.subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm mb-1">
              <span>GST ({data.price.gstPercent}%):</span>
              <span>₹ {totals.gst.toLocaleString()}</span>
            </div>
            <div className="flex justify-between font-bold text-lg mt-2 pt-2 border-t border-[#d1d5db]">
              <span>Total:</span>
              <span>₹ {totals.total.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Page 2: Specs */}
      <div className="col-span-1 md:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-[#e5e7eb]">
        <h3 className="text-lg font-bold text-[#1f2937] mb-4 flex items-center gap-2 border-b pb-2">
          <span className="bg-[#dbeafe] text-[#2563eb] w-6 h-6 flex items-center justify-center rounded text-sm">2</span> 
          Technical Specifications (Page 2)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {data.specs.map((spec) => (
            <div key={spec.id}>
              <label className="block text-xs font-semibold text-[#6b7280] mb-1 truncate">{spec.label}</label>
              <input 
                type="text" 
                value={spec.value}
                onChange={(e) => handleSpecChange(spec.id, e.target.value)}
                onBlur={() => handleSpecBlur(spec.id)}
                className="w-full p-2 border border-[#d1d5db] rounded text-sm focus:ring-2 ring-[#3b82f6] outline-none uppercase"
              />
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
