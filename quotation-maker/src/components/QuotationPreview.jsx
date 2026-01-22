import React, { forwardRef } from 'react';
import { SAFETY_FEATURES, OPTIONAL_FEATURES, TERMS_PREPARATORY, TERMS_CONDITIONS_1 } from '../constants';
import { numberToWords } from '../utils/quotationUtils';

const PageContainer = ({ children, pageNum, totalPages = 7, isGenerating, data }) => (
  <div className={`pdf-page relative bg-white mx-auto ${isGenerating ? '' : 'shadow-xl mb-8'} print:shadow-none print:mb-0`}
       style={{ 
         width: '210mm', 
         height: '296mm', // Reduced slightly from 297mm to prevent overflow and blank pages
         padding: '15mm 20mm', // Symmetrical Padding
         boxSizing: 'border-box', 
         overflow: 'hidden',
         pageBreakAfter: pageNum < totalPages ? 'always' : 'auto'
       }}>
    
    {/* Watermark */}
    <div className="absolute top-0 left-0 w-full h-full z-0 flex items-center justify-center pointer-events-none overflow-hidden">
      <svg
        width="600"
        height="200"
        viewBox="0 0 450 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-[190mm] h-auto opacity-[0.35] -rotate-45"
        style={{ marginLeft: '-20mm' }}
      >
        <g transform="translate(10, 10)">
          <path d="M20 30L45 80L70 30H55L45 55L35 30H20Z" fill="#1f2937" />
          <path d="M45 30L70 80L95 30H80L70 55L60 30H45Z" fill="#14b8a6" />
          <path d="M45 15L70 15L57.5 5L45 15Z" fill="#14b8a6" />
        </g>
        <g transform="translate(130, 25)">
          <text x="0" y="50" fontFamily="'Segoe UI', Arial, sans-serif" fontWeight="800" fontSize="48" fill="#1f2937" letterSpacing="-1.5">WELCOME</text>
          <text x="2" y="82" fontFamily="'Segoe UI', Arial, sans-serif" fontWeight="600" fontSize="20" fill="#14b8a6" letterSpacing="6.5">ELEVATOR</text>
        </g>
      </svg>
    </div>

    {/* Header */}
    <div className="relative z-10 flex flex-col items-center border-b-2 border-[#1e293b] pb-2 mb-4">
      <svg width="450" height="120" viewBox="0 0 450 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="mb-2 w-96 h-auto">
        <g transform="translate(10, 10)">
          <path d="M20 30L45 80L70 30H55L45 55L35 30H20Z" fill="#1f2937" />
          <path d="M45 30L70 80L95 30H80L70 55L60 30H45Z" fill="#14b8a6" />
          <path d="M45 15L70 15L57.5 5L45 15Z" fill="#14b8a6" />
        </g>
        <g transform="translate(130, 25)">
          <text x="0" y="50" fontFamily="'Segoe UI', Arial, sans-serif" fontWeight="800" fontSize="48" fill="#1f2937" letterSpacing="-1.5">WELCOME</text>
          <text x="2" y="82" fontFamily="'Segoe UI', Arial, sans-serif" fontWeight="600" fontSize="20" fill="#14b8a6" letterSpacing="6.5">ELEVATOR</text>
        </g>
      </svg>

      {pageNum === 1 && (
        <div className="text-center -mt-1 mb-2">
          <p className="text-sm font-bold text-[#14b8a6]">बस एक टच और मंजिल पास - वेलकम लिफ्ट</p>
          <p className="text-[10px] font-semibold text-[#6b7280] tracking-widest uppercase">YOUR DESTINATION, JUST ONE TOUCH AWAY - WELCOME LIFT</p>
        </div>
      )}

      {pageNum === 1 && (
        <div className="text-center text-[9px] mt-2 text-[#4b5563] font-medium leading-tight">
          <p>349, Apple square, Varachha, Surat, Gujarat 395011</p>
          <p>Email: info@welcomeelevator.com | Web: www.welcomeelevator.com</p>
          <p className="mt-1 font-bold">BRANCHES: JABALPUR / INDORE / BHOPAL / GWALIOR / KHARGON</p>
        </div>
      )}
    </div>

    {pageNum <= 4 && (
      <div className="relative z-10 flex justify-between mb-4 text-xs font-bold border-b border-[#e5e7eb] pb-2">
         <p>ESTIMATE NO.: <span className="font-normal">{data.meta.estimateNo}</span></p>
         <p>DATE: <span className="font-normal">{new Date(data.meta.date).toLocaleDateString()}</span></p>
      </div>
    )}

    {/* Content */}
    <div className="relative z-10 flex-grow flex flex-col h-[225mm]">
      {children}
    </div>

    {/* Footer */}
    <div className="absolute z-10 bottom-[15mm] left-[20mm] right-[20mm]">
      <div className="border-t border-[#d1d5db] pt-2 flex justify-between items-end text-[10px] text-[#6b7280]">
         {pageNum < 7 ? (
           <>
             <div>
               <div className="font-bold text-black mb-4">Authorized Signatory</div>
               <div className="border-t border-black w-24"></div>
             </div>
            <div className="text-center font-bold text-[#9ca3af]">
                (PAGE {pageNum})
             </div>
             <div className="text-right">
               <div className="font-bold text-black mb-4">CLIENT'S SIGNATURE</div>
               <div className="border-t border-black w-24 ml-auto"></div>
             </div>
           </>
         ) : (
            <div className="w-full text-center font-bold text-[#9ca3af]">(PAGE {pageNum})</div>
         )}
      </div>
    </div>
  </div>
);

const QuotationPreview = forwardRef(({ data, totals, isGenerating }, ref) => {
  return (
    <div className="bg-[#f9fafb] p-8 rounded-lg overflow-auto flex flex-col items-center">
      {/* Wrapper div must be strictly sized for accurate PDF capture */}
      <div id="quotation-container" ref={ref} style={{ width: '210mm' }}>
        
        {/* PAGE 1 */}
        <PageContainer pageNum={1} isGenerating={isGenerating} data={data}>

          <div className="border-2 border-[#1f2937] p-4 mb-4 text-xs">
            <div className="grid grid-cols-[80px_1fr] gap-1 mb-1">
              <span className="font-bold">CLIENT:</span>
              <span className="font-bold">{data.client.name}</span>
            </div>
            <div className="grid grid-cols-[80px_1fr] gap-1 mb-1">
              <span className="font-bold">ADDRESS:</span>
              <span>{data.client.address}</span>
            </div>
            <div className="grid grid-cols-[80px_1fr] gap-1">
              <span className="font-bold">PHONE:</span>
              <span>{data.client.phone}</span>
            </div>
          </div>

          <div className="mb-4 text-xs">
            <span className="font-bold mb-1 border-b border-black inline-block pb-1">INSTALLATION SITE ADDRESS:</span>
            <p>{data.client.siteAddress}</p>
          </div>

          <div className="mb-6 text-xs">
            <p className="font-bold">SUB: INSTALLATION OF 1 NOS PASSENGER ELEVATOR ({data.specs.find(s => s.id === 2)?.value})</p>
          </div>

          <div className="text-sm space-y-4 mb-8 text-justify leading-relaxed font-serif">
            <p>Dear Sir,</p>
            <p>We are pleased to submit our quotation herewith our proposed technical specifications and commercial details.</p>
            <p>We take most pleasure in providing you with further information and will consider it an honor to call on you for any further clarifications or discussions as agreed upon on a mutually convenient date and time.</p>
            <p>Looking forward to a positive response from you and receiving your valuable order at the earliest. We In the meantime, assure you of our best attention and services at all time.</p>
            <p>Thanking You,<br/>Sincerely Yours</p>
          </div>
        </PageContainer>

        {/* PAGE 2 */}
        <PageContainer pageNum={2} isGenerating={isGenerating} data={data}>
          <div className="text-center mb-4">
            <h3 className="font-bold text-base border-b border-black inline-block pb-1">TECHNICAL SPECIFICATIONS</h3>
          </div>
          <div className="w-full">
            <table className="w-full text-[10px] border-collapse border border-[#9ca3af]">
              <tbody>
                {data.specs.map((spec, index) => (
                  <tr key={spec.id} className="border-b border-[#d1d5db]">
                    <td className="p-1.25 border-r border-[#d1d5db] font-bold w-10 text-center">{index + 1}.</td>
                    <td className="p-1.25 border-r border-[#d1d5db] font-semibold w-1/3 uppercase">{spec.label}</td>
                    <td className="p-1.25 uppercase">{spec.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </PageContainer>

        {/* PAGE 3 */}
        <PageContainer pageNum={3} isGenerating={isGenerating} data={data}>
          <div className="mb-6">
            <h3 className="font-bold text-sm border-b-2 border-[#1f2937] inline-block mb-4 pb-1">FEATURES AND SAFETY</h3>
            <table className="w-full text-[10px] border-collapse border border-[#9ca3af]">
              <tbody>
                {SAFETY_FEATURES.map((feat, i) => (
                  <tr key={i} className="border-b border-[#d1d5db]">
                    <td className="p-1.5 border-r border-[#d1d5db] w-10 text-center">{i + 1}.</td>
                    <td className="p-1.5 border-r border-[#d1d5db] uppercase">{feat}</td>
                    <td className="p-1.5 text-center font-bold">YES</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div>
            <h3 className="font-bold text-sm border-b-2 border-[#1f2937] inline-block mb-4 pb-1">OPTIONAL FEATURES</h3>
            <table className="w-full text-[10px] border-collapse border border-[#9ca3af]">
              <tbody>
                {OPTIONAL_FEATURES.map((feat, i) => (
                  <tr key={i} className="border-b border-[#d1d5db]">
                    <td className="p-1.5 border-r border-[#d1d5db] w-10 text-center">{i + 1}.</td>
                    <td className="p-1.5 border-r border-[#d1d5db] uppercase">{feat.name}</td>
                    <td className="p-1.5 text-center font-bold">{feat.available}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </PageContainer>

        {/* PAGE 4 */}
        <PageContainer pageNum={4} isGenerating={isGenerating} data={data}>
          <h3 className="font-bold text-base mb-2">1. PRICE:</h3>
          <table className="w-full text-xs border-collapse border border-black mb-6">
            <thead className="bg-[#f3f4f6]">
              <tr>
                <th className="border border-black p-1.5 text-left w-10">NO.</th>
                <th className="border border-black p-1.5 text-left">NAME OF EQUIPMENT</th>
                <th className="border border-black p-1.5 text-right w-24">UNIT PRICE</th>
                <th className="border border-black p-1.5 text-center w-12">QTY</th>
                <th className="border border-black p-1.5 text-right w-24">TOTAL VALUE</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-black p-2 align-top text-center">1.</td>
                <td className="border border-black p-2">
                  <p className="font-bold mb-1">{data.specs.find(s=>s.id===2)?.value} ELEVATOR</p>
                  <p className="text-[10px] text-[#4b5563] leading-tight">S.S TEXTURE CABIN (304) 18 GAUGE JINDAL S.S CENTER OPENING BIG VISION GLASS DOOR</p>
                  <p className="text-[10px] text-[#4b5563] mt-1">(AUTOMATIC M.R.L)</p>
                </td>
                <td className="border border-black p-2 text-right">₹ {parseFloat(data.price.basePrice).toLocaleString()}</td>
                <td className="border border-black p-2 text-center">{data.price.quantity}</td>
                <td className="border border-black p-2 text-right">₹ {totals.subtotal.toLocaleString()}</td>
              </tr>
              <tr>
                <td className="border border-black p-1.5" colSpan="4">
                  <div className="text-right font-bold text-[10px]">GST ({data.price.gstPercent}%) EXTRA</div>
                </td>
                <td className="border border-black p-1.5 text-right text-[10px]">₹ {totals.gst.toLocaleString()}</td>
              </tr>
              <tr className="bg-[#f9fafb]">
                <td className="border border-black p-2" colSpan="4">
                  <div className="text-right font-bold text-sm">TOTAL <span className="text-[9px] font-normal italic ml-1">(Inclusive of Taxes)</span></div>
                </td>
                <td className="border border-black p-2 text-right font-bold text-sm">₹ {totals.total.toLocaleString()}</td>
              </tr>
            </tbody>
          </table>

          {/* Amount in Words */}
          <div className="mb-6 font-bold text-xs border border-black p-2 bg-[#f3f4f6]">
            AMOUNT IN WORDS: {numberToWords(totals.total)}
          </div>

          <div className="text-[10px] mb-4 text-justify leading-tight">
            <p>The price of the quotation is/are executive of indirect taxes levied by state government or center government or any authority. If any additional indirect taxes or any variation in rates shall be levied on the execution of this work contract or on the complete installation as a whole shall be charged extra at the prevailing rate and shall be payable by you on demand in addition to the contract value.</p>
          </div>

          <div className="mb-4">
            <h4 className="font-bold text-sm border-b border-black inline-block mb-2 pb-1">PAYMENT TERMS:</h4>
            <ul className="list-disc pl-4 text-[14px] font-semibold space-y-1">
              <li>70% of contract value advance bearing no interest.</li>
              <li>20% of contract against intimation of readiness of material at our work, but before dispatch.</li>
              <li>10% of contract value against commencement of lift erection.</li>
            </ul>
          </div>

          <div className="mt-4 border p-2 bg-[#f9fafb] inline-block w-full">
            <h4 className="font-bold text-xs mb-1">BANK DETAILS:</h4>
            <div className="grid grid-cols-[100px_1fr] text-[10px] gap-y-0.5">
              <span className="font-semibold">ACCOUNT NAME:</span> <span>WELCOME ELEVATOR</span>
              <span className="font-semibold">BANK NAME:</span> <span>HDFC BANK</span>
              <span className="font-semibold">ACCOUNT NO:</span> <span>492816XXXXX</span>
              <span className="font-semibold">IFSC CODE:</span> <span>HDFC0002XXXX</span>
            </div>
          </div>
        </PageContainer>

        {/* PAGE 5 */}
        <PageContainer pageNum={5} isGenerating={isGenerating} data={data}>
          <h3 className="font-bold text-sm text-center border-b border-black mb-4 pb-1">PREPARATORY WORK CLIENT AGREES TO</h3>
          <ul className="list-disc pl-4 text-[10px] space-y-2 text-justify leading-snug">
            {TERMS_PREPARATORY.map((term, i) => (
              <li key={i}>{term}</li>
            ))}
          </ul>
        </PageContainer>

        {/* PAGE 6 */}
        <PageContainer pageNum={6} isGenerating={isGenerating} data={data}>
          <h3 className="font-bold text-sm text-center border-b border-black mb-4 pb-1">TERMS & CONDITIONS OF THE CONTRACT</h3>
          <div className="text-[10px] text-justify space-y-3 leading-snug">
             {TERMS_CONDITIONS_1.map((p, i) => (
               <p key={i}>{p}</p>
             ))}
          </div>
        </PageContainer>

        {/* PAGE 7 */}
        <PageContainer pageNum={7} isGenerating={isGenerating} data={data}>
           <div className="text-[10px] text-justify space-y-4 leading-snug mb-8">
            <p>After submitting the building drawing with all details of elevator well (shaft) status, water drain out status, and machine room status by the client within 15 days from the date of order, WELCOME ELEVATOR will submit a General Arrangement Drawing (GAD). The GAD should be returned to us duly approved by you within the next 15 days, with settlements of all required details.</p>
             
            <p className="border-t pt-2"><strong>WARRANTY:</strong> WELCOME ELEVATOR guarantees the material and workmanship for a period of 15 months from the date of initial supply of materials or 12 months from the date of completion of each elevator, whichever is earlier, against any manufacturing defects.</p>
             <p><strong>ARBITRATION:</strong> All disputes, controversies or differences which may arise between the parties out of or in relation to or in connection with this works contract shall be settled by arbitration in Indore jurisdiction.</p>
            <p><strong>CANCELLATION:</strong> In the event of cancellation of the contract due to any reason whatsoever, the following compensation schedule will be followed: 25% if cancelled after 30 days, 45% if after 30-90 days, 85% if after 90 days.</p>
          </div>

          <div className="mt-auto mb-16 border-t-2 border-black pt-8">
            <div className="flex justify-between items-start mb-12">
              <div className="text-center w-1/3">
                <p className="font-bold text-sm mb-12">WELCOME ELEVATOR</p>
                <div className="border-t border-black mx-4"></div>
                <p className="text-[10px] mt-1">AUTHORIZED SIGNATORY</p>
              </div>
              <div className="text-center w-1/3">
                <p className="font-bold text-sm mb-12">THE CLIENT</p>
                <div className="border-t border-black mx-4"></div>
                <p className="text-[10px] mt-1">AUTHORIZED SIGNATORY</p>
              </div>
            </div>
            <div className="text-center text-[10px] font-bold text-[#4b5563]">
              (THIS CONTRACT IS SUBJECT TO INDORE JURISDICTION)
            </div>
          </div>
        </PageContainer>
        
      </div>
    </div>
  );
});

export default QuotationPreview;
