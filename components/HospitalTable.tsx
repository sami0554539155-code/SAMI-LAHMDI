import React from 'react';
import { Hospital, CoverageStatus } from '../types';

interface StatusBadgeProps {
  status: CoverageStatus;
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const baseClasses = "px-3 py-1 text-sm font-semibold rounded-full inline-block print-badge";
  let statusClasses = "";

  switch (status) {
    case CoverageStatus.Included:
      statusClasses = "bg-green-100 text-green-800";
      break;
    case CoverageStatus.NotIncluded:
      statusClasses = "bg-red-100 text-red-800";
      break;
    case CoverageStatus.NotFound:
      statusClasses = "bg-yellow-100 text-yellow-800";
      break;
  }

  return <span className={`${baseClasses} ${statusClasses}`}>{status}</span>;
};


interface HospitalTableProps {
  hospitals: Hospital[];
}

const getBaseName = (name: string): string => {
  if (name.includes('الحمادي')) return 'الحمادي';
  if (name.includes('الحبيب')) return 'الحبيب';
  if (name.includes('فقيه')) return 'فقيه';
  if (name.includes('السعودي الالماني')) return 'السعودي الالماني';
  if (name.includes('دلة')) return 'دلة';
  if (name.includes('الاسرة الدولي')) return 'الاسرة الدولي';
  if (name.includes('بخش')) return 'بخش';
  if (name.includes('بقشان')) return 'بقشان';
  return name;
};

const HospitalTable: React.FC<HospitalTableProps> = ({ hospitals }) => {
  return (
    <div className="overflow-x-auto">
      <table id="hospital-table" className="min-w-full bg-white rounded-lg shadow-md print-table">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-6 py-3 text-right text-xs font-bold text-gray-600 uppercase tracking-wider">
              الاسم العربي
            </th>
            <th className="px-6 py-3 text-right text-xs font-bold text-gray-600 uppercase tracking-wider">
              المنطقة
            </th>
            <th className="px-6 py-3 text-right text-xs font-bold text-gray-600 uppercase tracking-wider">
              المدينة
            </th>
            <th className="px-6 py-3 text-center text-xs font-bold text-gray-600 uppercase tracking-wider">
              الفئة A
            </th>
            <th className="px-6 py-3 text-center text-xs font-bold text-gray-600 uppercase tracking-wider">
              الفئة B
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {hospitals.map((hospital, index) => {
            const previousHospital = index > 0 ? hospitals[index - 1] : null;
            const showSeparator = previousHospital && getBaseName(hospital.name) !== getBaseName(previousHospital.name);

            return (
              <React.Fragment key={index}>
                {showSeparator && (
                  <tr className="no-print">
                    <td colSpan={5} className="h-3 bg-slate-50"></td>
                  </tr>
                )}
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {hospital.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {hospital.region || '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {hospital.city || '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <StatusBadge status={hospital.coverageA} />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <StatusBadge status={hospital.coverageB} />
                  </td>
                </tr>
              </React.Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default HospitalTable;