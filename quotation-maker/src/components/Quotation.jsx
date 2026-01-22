import React, { useState, useEffect, useRef } from 'react';
import html2pdf from 'html2pdf.js';
import { DEFAULT_DATA } from '../constants';
import QuotationHeader from './QuotationHeader';
import QuotationForm from './QuotationForm';
import QuotationPreview from './QuotationPreview';

export default function QuotationApp() {
  const [activeTab, setActiveTab] = useState('edit');
  const [data, setData] = useState(() => {
    try {
      const savedData = localStorage.getItem('quotation_data');
      return savedData ? JSON.parse(savedData) : DEFAULT_DATA;
    } catch (error) {
      console.error('Error loading data from localStorage:', error);
      return DEFAULT_DATA;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('quotation_data', JSON.stringify(data));
    } catch (error) {
      console.error('Error saving data to localStorage:', error);
    }
  }, [data]);

  const [isGenerating, setIsGenerating] = useState(false);
  const previewContainerRef = useRef(null);

  const handleInputChange = (section, field, value) => {
    setData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const handleInputBlur = (section, field) => {
    setData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: prev[section][field].toUpperCase()
      }
    }));
  };

  const handleSpecChange = (id, value) => {
    const upperValue = value.toUpperCase();

    let newSpecs = data.specs.map(spec =>
      spec.id === id ? { ...spec, value: value } : spec
    );

    // Auto-calculate logic for "No. of Openings" (id: 5)
    if (id === 5) {
      // 1. Calculate Count
      // value examples: "G+1+2", "G+1", "B+G+1+2"
      // We count segments separated by '+'
      const segments = upperValue.split('+').filter(s => s.trim() !== '');
      const count = segments.length;

      if (count > 0) {
        const countStr = count.toString().padStart(2, '0'); // "03", "04"
        const formattedValue = `${countStr} (${upperValue})`;

        // 2. Calculate Rise: (Count - 1) * 3 meters
        const riseValue = Math.max(0, (count - 1) * 3);
        const riseStr = `${riseValue} MTRS`;

        newSpecs = newSpecs.map(spec => {
          if (spec.id === 8) return { ...spec, value: formattedValue }; // No. of Openings (Count)
          if (spec.id === 9) return { ...spec, value: formattedValue }; // No. of Stops
          if (spec.id === 10) return { ...spec, value: riseStr };       // Total Rise
          return spec;
        });
      }
    }

    // Auto-calculate logic for "Type of Elevator" (id: 2) -> "Load" (id: 3)
    if (id === 2) {
      // Extract number from string like "6-PASSENGERS", "8 PAX", "6"
      const match = upperValue.match(/\d+/);
      if (match) {
        const passengers = parseInt(match[0], 10);
        // Metric approximation based on user input: 6 pax = 520kg
        // Ratio = 520 / 6 = 86.666...
        if (passengers > 0) {
          const calculatedWeight = Math.round(passengers * (520 / 6));
          const weightStr = `${calculatedWeight} KG`;
          
          newSpecs = newSpecs.map(spec => 
            spec.id === 3 ? { ...spec, value: weightStr } : spec
          );
        }
      }
    }

    setData(prev => ({ ...prev, specs: newSpecs }));
  };

  const handleSpecBlur = (id) => {
    setData(prev => ({
      ...prev,
      specs: prev.specs.map(spec =>
        spec.id === id ? { ...spec, value: spec.value.toUpperCase() } : spec
      )
    }));
  };

  const calculateTotal = () => {
    const base = parseFloat(data.price.basePrice) || 0;
    const qty = parseFloat(data.price.quantity) || 1;
    const subtotal = base * qty;
    const gst = subtotal * (data.price.gstPercent / 100);
    const total = subtotal + gst;
    return { subtotal, gst, total };
  };

  const totals = calculateTotal();

  const generatePDF = () => {
    setIsGenerating(true);
    
    // Slight delay to allow state update to remove margins before capture
    setTimeout(() => {
      const element = previewContainerRef.current;
      
      const opt = {
        margin: 0,
        filename: `Quotation_${data.client.name.replace(/ /g, '_')}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { 
          scale: 2, 
          useCORS: true, 
          logging: false,
          scrollY: 0,
          windowWidth: 794 // 210mm at 96 DPI approx. Matches A4 width.
        },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
        pagebreak: { mode: 'css' }
      };

      html2pdf().from(element).set(opt).save().then(() => {
        setIsGenerating(false);
      });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-[#f3f4f6] font-sans text-[#1f2937]">
      
      <QuotationHeader
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        generatePDF={generatePDF}
        isGenerating={isGenerating}
      />

      <div className="max-w-7xl mx-auto p-6">
        
        {/* --- EDIT MODE --- */}
        {activeTab === 'edit' && (
          <QuotationForm
            data={data}
            handleInputChange={handleInputChange}
            handleInputBlur={handleInputBlur}
            handleSpecChange={handleSpecChange}
            handleSpecBlur={handleSpecBlur}
            totals={totals}
          />
        )}

        {/* --- PREVIEW MODE --- */}
        <div className={activeTab === 'preview' ? 'block' : 'hidden'}>
          <QuotationPreview
            ref={previewContainerRef}
            data={data}
            totals={totals}
            isGenerating={isGenerating}
          />
        </div>

      </div>
    </div>
  );
}