import React from 'react';
import { Download, Edit, Eye, FileText } from 'lucide-react';

export default function QuotationHeader({ activeTab, setActiveTab, generatePDF, isGenerating }) {
  return (
    <div className="bg-white shadow-md p-4 sticky top-0 z-50 print:hidden">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2">
          <FileText className="text-[#14b8a6]" />
          <span className="font-bold text-xl text-[#1f2937]">Quotation Builder</span>
        </div>
        
        <div className="flex gap-4">
          <button 
            onClick={() => setActiveTab('edit')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${activeTab === 'edit' ? 'bg-[#2563eb] text-white' : 'bg-[#f3f4f6] text-[#374151] hover:bg-gray-200'}`}
          >
            <Edit size={18} /> Edit Data
          </button>
          <button 
            onClick={() => setActiveTab('preview')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${activeTab === 'preview' ? 'bg-[#2563eb] text-white' : 'bg-[#f3f4f6] text-[#374151] hover:bg-gray-200'}`}
          >
            <Eye size={18} /> Preview
          </button>
          {activeTab === 'preview' && (
            <button 
              onClick={generatePDF}
              disabled={isGenerating}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#16a34a] text-white hover:bg-[#15803d] transition-colors shadow-sm"
            >
              {isGenerating ? 'Generating...' : <><Download size={18} /> Download PDF</>}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
