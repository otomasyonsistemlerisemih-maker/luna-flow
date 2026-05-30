'use client';

import { useState, useEffect } from 'react';

interface SizeGuideDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

type CategoryTab = 'TOPS' | 'BOTTOMS' | 'DRESSES';
type MeasurementUnit = 'INCHES' | 'CM';

interface MeasurementRow {
  size: string;
  field1: string;
  field2: string;
  field3: string;
}

const MEASUREMENT_CHARTS: Record<CategoryTab, Record<MeasurementUnit, { headers: string[]; rows: MeasurementRow[] }>> = {
  TOPS: {
    INCHES: {
      headers: ['SIZE', 'CHEST', 'LENGTH', 'SLEEVE'],
      rows: [
        { size: 'S', field1: '42"', field2: '27"', field3: '32"' },
        { size: 'M', field1: '44"', field2: '28"', field3: '33"' },
        { size: 'L', field1: '46"', field2: '29"', field3: '34"' },
        { size: 'XL', field1: '48"', field2: '30"', field3: '35"' },
      ]
    },
    CM: {
      headers: ['SIZE', 'CHEST', 'LENGTH', 'SLEEVE'],
      rows: [
        { size: 'S', field1: '107 cm', field2: '69 cm', field3: '81 cm' },
        { size: 'M', field1: '112 cm', field2: '71 cm', field3: '84 cm' },
        { size: 'L', field1: '117 cm', field2: '74 cm', field3: '86 cm' },
        { size: 'XL', field1: '122 cm', field2: '76 cm', field3: '89 cm' },
      ]
    }
  },
  BOTTOMS: {
    INCHES: {
      headers: ['SIZE', 'WAIST', 'INSEAM', 'OUTSEAM'],
      rows: [
        { size: 'S', field1: '28-30"', field2: '30"', field3: '40"' },
        { size: 'M', field1: '30-32"', field2: '31"', field3: '41.5"' },
        { size: 'L', field1: '32-34"', field2: '32"', field3: '43"' },
        { size: 'XL', field1: '34-36"', field2: '33"', field3: '44.5"' },
      ]
    },
    CM: {
      headers: ['SIZE', 'WAIST', 'INSEAM', 'OUTSEAM'],
      rows: [
        { size: 'S', field1: '71-76 cm', field2: '76 cm', field3: '102 cm' },
        { size: 'M', field1: '76-81 cm', field2: '79 cm', field3: '105 cm' },
        { size: 'L', field1: '81-86 cm', field2: '81 cm', field3: '109 cm' },
        { size: 'XL', field1: '86-91 cm', field2: '84 cm', field3: '113 cm' },
      ]
    }
  },
  DRESSES: {
    INCHES: {
      headers: ['SIZE', 'BUST', 'WAIST', 'TOTAL LENGTH'],
      rows: [
        { size: 'S', field1: '34"', field2: '26"', field3: '33"' },
        { size: 'M', field1: '36"', field2: '28"', field3: '34"' },
        { size: 'L', field1: '38"', field2: '30"', field3: '35"' },
        { size: 'XL', field1: '40"', field2: '32"', field3: '36"' },
      ]
    },
    CM: {
      headers: ['SIZE', 'BUST', 'WAIST', 'TOTAL LENGTH'],
      rows: [
        { size: 'S', field1: '86 cm', field2: '66 cm', field3: '84 cm' },
        { size: 'M', field1: '91 cm', field2: '71 cm', field3: '86 cm' },
        { size: 'L', field1: '97 cm', field2: '76 cm', field3: '89 cm' },
        { size: 'XL', field1: '102 cm', field2: '81 cm', field3: '91 cm' },
      ]
    }
  }
};

export default function SizeGuideDrawer({ isOpen, onClose }: SizeGuideDrawerProps) {
  const [activeTab, setActiveTab] = useState<CategoryTab>('TOPS');
  const [activeUnit, setActiveUnit] = useState<MeasurementUnit>('INCHES');

  // Lock background scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const chart = MEASUREMENT_CHARTS[activeTab][activeUnit];

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      
      {/* Dark blur backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Drawer Container Panel */}
      <div className="relative w-full max-w-md h-full bg-luna-white dark:bg-luna-black p-6 flex flex-col shadow-2xl transform transition-transform duration-300 ease-out translate-x-0 border-l border-luna-gray-200/50 dark:border-zinc-800/80 z-50 text-luna-black dark:text-white">
        
        {/* Header Section */}
        <div className="flex items-center justify-between border-b border-luna-gray-200/50 dark:border-zinc-800 pb-5">
          <span className="font-bold tracking-widest text-xs uppercase">
            SIZE GUIDE
          </span>
          <button
            onClick={onClose}
            className="p-2 -mr-2 text-luna-black dark:text-white hover:opacity-75 focus:outline-none"
            aria-label="Close size guide"
          >
            <svg className="w-5 h-5 stroke-[1.5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Dynamic Category Tabs */}
        <div className="flex justify-between items-center border-b border-luna-gray-100 dark:border-zinc-900 py-4">
          <div className="flex space-x-6">
            {(['TOPS', 'BOTTOMS', 'DRESSES'] as CategoryTab[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`text-[10px] font-bold tracking-widest uppercase relative pb-1.5 focus:outline-none ${
                  activeTab === tab 
                    ? 'text-luna-black dark:text-white' 
                    : 'text-luna-gray-400 dark:text-zinc-600'
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-luna-black dark:bg-white" />
                )}
              </button>
            ))}
          </div>

          {/* Inches/CM Toggle Switch */}
          <div className="flex border border-luna-black/10 dark:border-luna-white/10 p-0.5 bg-luna-gray-50 dark:bg-zinc-900">
            {(['INCHES', 'CM'] as MeasurementUnit[]).map((unit) => (
              <button
                key={unit}
                onClick={() => setActiveUnit(unit)}
                className={`px-3 py-1 text-[9px] font-bold tracking-wider uppercase transition-all focus:outline-none ${
                  activeUnit === unit
                    ? 'bg-luna-black text-white dark:bg-white dark:text-black'
                    : 'text-luna-gray-400 dark:text-zinc-500'
                }`}
              >
                {unit}
              </button>
            ))}
          </div>
        </div>

        {/* Measurement Table */}
        <div className="py-6 flex-grow overflow-y-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-luna-gray-100 dark:border-zinc-900">
                {chart.headers.map((header) => (
                  <th key={header} className="pb-3 text-luna-gray-400 font-bold tracking-wider uppercase text-[10px]">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-luna-gray-100 dark:divide-zinc-900/50">
              {chart.rows.map((row) => (
                <tr key={row.size} className="hover:bg-luna-gray-50/30 dark:hover:bg-zinc-900/30 transition-colors">
                  <td className="py-4 font-bold text-luna-black dark:text-white">{row.size}</td>
                  <td className="py-4 text-luna-gray-600 dark:text-zinc-300 font-medium">{row.field1}</td>
                  <td className="py-4 text-luna-gray-600 dark:text-zinc-300 font-medium">{row.field2}</td>
                  <td className="py-4 text-luna-gray-600 dark:text-zinc-300 font-medium">{row.field3}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Fit Assistant Editorial Section */}
        <div className="border-t border-luna-gray-200/50 dark:border-zinc-800 pt-6 mt-auto">
          <div className="bg-luna-gray-50 dark:bg-zinc-900/60 p-4 border-l-2 border-luna-gold">
            <span className="text-[10px] font-bold tracking-widest text-luna-gold uppercase block mb-1.5">
              FIT ASSISTANT
            </span>
            <p className="text-2xs text-luna-gray-600 dark:text-zinc-300 leading-relaxed font-semibold mb-3">
              FIT NOTE: Our garments are engineered with an intentional oversized streetwear drape featuring dropped shoulders. For a standard tailored fit, we recommend sizing down one full size.
            </p>
            <p className="text-[10px] text-luna-gray-400 dark:text-zinc-500 font-bold uppercase">
              Model is 5&apos;7&quot; / 170cm wearing size M.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
