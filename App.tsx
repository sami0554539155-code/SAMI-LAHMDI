import React, { useState } from 'react';
import { Hospital, CoverageStatus } from './types';
import HospitalTable from './components/HospitalTable';
import { PrinterIcon } from './components/icons';

// Inform TypeScript about the global variables from the CDN scripts
declare global {
  interface Window {
    jspdf: any;
    html2canvas: any;
  }
}

const App: React.FC = () => {
  const [isPrinting, setIsPrinting] = useState(false);

  // Data has been updated and verified against the new source list provided by the user.
  // The alphabetical sort has been removed to maintain grouping by hospital brand.
  const hospitalData: Hospital[] = [
    // 1. مستشفى الحمادي (Verified, Unchanged)
    { name: 'مستشفى الحمادي (النزهة)', region: 'الرياض', city: 'الرياض', coverageA: CoverageStatus.Included, coverageB: CoverageStatus.Included },
    { name: 'مستشفى الحمادي (السويدي)', region: 'الرياض', city: 'الرياض', coverageA: CoverageStatus.Included, coverageB: CoverageStatus.Included },
    
    // 2. مجموعة الدكتور سليمان الحبيب (Updated with new data)
    { name: 'مجمع محمد علي الحبيب الطبي', region: 'المجمعة', city: 'المجمعة', coverageA: CoverageStatus.Included, coverageB: CoverageStatus.Included },
    { name: 'شركة مجموعة د/ سليمان الحبيب للخدمات الطبيه', region: 'الرياض', city: 'الرياض', coverageA: CoverageStatus.Included, coverageB: CoverageStatus.NotIncluded },
    { name: 'مستشفى الدكتور سليمان الحبيب (بريدة)', region: 'القصيم', city: 'بريدة', coverageA: CoverageStatus.Included, coverageB: CoverageStatus.Included },
    { name: 'مستشفى الدكتور سليمان الحبيب (الريان)', region: 'الرياض', city: 'الرياض', coverageA: CoverageStatus.Included, coverageB: CoverageStatus.Included },
    { name: 'مستشفى الغرب التخصصي للرعاية الطبية', region: 'الرياض', city: 'الرياض', coverageA: CoverageStatus.Included, coverageB: CoverageStatus.Included },
    { name: 'مستشفى الدكتور سليمان الحبيب للنساء والولادة', region: 'الرياض', city: 'الرياض', coverageA: CoverageStatus.Included, coverageB: CoverageStatus.Included },
    { name: 'مستشفى شركة صحة السويدي الطبية', region: 'الرياض', city: 'الرياض', coverageA: CoverageStatus.NotIncluded, coverageB: CoverageStatus.NotIncluded },
    { name: 'مجمع الحبيب الطبي العام', region: 'القصيم', city: 'بريدة', coverageA: CoverageStatus.Included, coverageB: CoverageStatus.Included },
    { name: 'مستشفى شركة صحة الشرق الطبية المحدودة (الخبر)', region: 'الشرقية', city: 'الخبر', coverageA: CoverageStatus.NotIncluded, coverageB: CoverageStatus.NotIncluded },
    { name: 'د.سليمان الحبيب شركة المركز الأولية للرعاية الصحية', region: 'الرياض', city: 'الرياض', coverageA: CoverageStatus.Included, coverageB: CoverageStatus.Included },
    { name: 'مجمع صحة العليا الطبي', region: 'الرياض', city: 'الرياض', coverageA: CoverageStatus.NotIncluded, coverageB: CoverageStatus.NotIncluded },
    { name: 'مركز د.سليمان الحبيب الطبي (المدينة الرقمية)', region: 'الرياض', city: 'الرياض', coverageA: CoverageStatus.Included, coverageB: CoverageStatus.Included },

    // 3. مستشفى فقيه (Verified, Unchanged)
    { name: 'مستشفى الدكتور سليمان فقيه', region: 'مكة المكرمة', city: 'جدة', coverageA: CoverageStatus.Included, coverageB: CoverageStatus.Included },

    // 4. مستشفى السعودي الالماني (Updated with new data)
    { name: 'مستشفى السعودي الالماني (الرياض)', region: 'الرياض', city: 'الرياض', coverageA: CoverageStatus.NotIncluded, coverageB: CoverageStatus.NotIncluded },
    { name: 'مستشفى السعودي الالماني (جدة)', region: 'مكة المكرمة', city: 'جدة', coverageA: CoverageStatus.Included, coverageB: CoverageStatus.Included },
    { name: 'مستشفى السعودي الالماني (حائل)', region: 'حائل', city: 'حائل', coverageA: CoverageStatus.NotIncluded, coverageB: CoverageStatus.NotIncluded },
    { name: 'مستشفى السعودي الالماني (الدمام)', region: 'الشرقية', city: 'الدمام', coverageA: CoverageStatus.Included, coverageB: CoverageStatus.Included },
    { name: 'مستشفى السعودي الالماني (عسير)', region: 'عسير', city: 'أبها', coverageA: CoverageStatus.Included, coverageB: CoverageStatus.Included },
    { name: 'مستشفى السعودي الالماني (المدينة)', region: 'المدينة المنورة', city: 'المدينة المنورة', coverageA: CoverageStatus.Included, coverageB: CoverageStatus.Included },
    { name: 'مستشفى السعودي الالماني (عرعر)', region: 'الحدود الشمالية', city: 'عرعر', coverageA: CoverageStatus.Included, coverageB: CoverageStatus.Included },

    // 5. مستشفى دلة (Verified, Unchanged)
    { name: 'مستشفى دلة (النخيل)', region: 'الرياض', city: 'الرياض', coverageA: CoverageStatus.Included, coverageB: CoverageStatus.Included },
    { name: 'مستشفى دلة (نمار)', region: 'الرياض', city: 'الرياض', coverageA: CoverageStatus.Included, coverageB: CoverageStatus.NotIncluded },

    // 6. مستشفى الاسرة الدولي (Updated with new data)
    { name: 'مستشفى الاسرة الدولي (جدة)', region: 'مكة المكرمة', city: 'جدة', coverageA: CoverageStatus.Included, coverageB: CoverageStatus.Included },

    // 7. مستشفى بخش (Updated with new data)
    { name: 'مستشفى سعيد بخش (جدة)', region: 'مكة المكرمة', city: 'جدة', coverageA: CoverageStatus.Included, coverageB: CoverageStatus.Included },
    { name: 'مجمع مراكز سعيد بخش الطبية (جدة)', region: 'مكة المكرمة', city: 'جدة', coverageA: CoverageStatus.Included, coverageB: CoverageStatus.Included },

    // 8. مستشفى بقشان (Verified, Unchanged)
    { name: 'مستشفى بقشان العام', region: 'مكة المكرمة', city: 'جدة', coverageA: CoverageStatus.Included, coverageB: CoverageStatus.Included },
  ];

  const handlePrint = async () => {
    setIsPrinting(true);
    const { jsPDF } = window.jspdf;
    const html2canvas = window.html2canvas;

    const table = document.getElementById('hospital-table');
    if (!table) {
      console.error('The table element to print was not found.');
      setIsPrinting(false);
      return;
    }

    try {
      const canvas = await html2canvas(table, {
        scale: 2, // Higher scale for better quality
        useCORS: true,
        backgroundColor: '#ffffff', // Ensure background is white for capture
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'pt',
        format: 'a4',
      });
      
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const canvasRatio = canvas.width / canvas.height;
      
      let imgWidth = pdfWidth - 40; // Margin
      let imgHeight = imgWidth / canvasRatio;

      // Fit to page height if it overflows
      if (imgHeight > pdfHeight - 40) {
        imgHeight = pdfHeight - 40;
        imgWidth = imgHeight * canvasRatio;
      }
      
      const x = (pdfWidth - imgWidth) / 2;
      const y = (pdfHeight - imgHeight) / 2;

      pdf.addImage(imgData, 'PNG', x, y, imgWidth, imgHeight);
      pdf.save('قائمة_تغطية_المستشفيات.pdf');
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("حدث خطأ أثناء إنشاء ملف PDF. الرجاء المحاولة مرة أخرى.");
    } finally {
      setIsPrinting(false);
    }
  };


  return (
    <div className="bg-slate-100 min-h-screen p-4 sm:p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8 flex justify-between items-center flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              مقارنة تغطية المستشفيات
            </h1>
            <p className="text-slate-500 mt-1">
              جدول يوضح حالة التغطية التأمينية للمستشفيات المطلوبة بين الفئة A والفئة B.
            </p>
          </div>
          <button
            onClick={handlePrint}
            disabled={isPrinting}
            className="no-print bg-blue-600 text-white font-bold py-2 px-5 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-300 flex items-center gap-2 disabled:bg-blue-400 disabled:cursor-not-allowed"
          >
            {isPrinting ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>جاري إنشاء PDF...</span>
              </>
            ) : (
              <>
                <PrinterIcon className="h-5 w-5" />
                <span>طباعة (PDF)</span>
              </>
            )}
          </button>
        </header>

        <main>
          <HospitalTable hospitals={hospitalData} />
        </main>

        <footer className="text-center mt-12 text-sm text-gray-500 no-print">
          <p>تم إنشاؤها بواسطة مهندس واجهة أمامية خبير في React و Gemini.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;