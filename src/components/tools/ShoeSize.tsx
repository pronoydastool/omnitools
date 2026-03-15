import { useState } from 'react';

const sizeCharts = {
  men: [
    { us: '6', uk: '5.5', eu: '39', cm: '24' },
    { us: '7', uk: '6.5', eu: '40', cm: '25' },
    { us: '8', uk: '7.5', eu: '41', cm: '26' },
    { us: '9', uk: '8.5', eu: '42', cm: '27' },
    { us: '10', uk: '9.5', eu: '43', cm: '28' },
    { us: '11', uk: '10.5', eu: '44', cm: '29' },
    { us: '12', uk: '11.5', eu: '45', cm: '30' },
  ],
  women: [
    { us: '5', uk: '3', eu: '35', cm: '22' },
    { us: '6', uk: '4', eu: '36', cm: '23' },
    { us: '7', uk: '5', eu: '37', cm: '24' },
    { us: '8', uk: '6', eu: '38', cm: '25' },
    { us: '9', uk: '7', eu: '39', cm: '26' },
    { us: '10', uk: '8', eu: '40', cm: '27' },
  ]
};

export default function ShoeSize() {
  const [gender, setGender] = useState<'men' | 'women'>('men');
  const [selectedSize, setSelectedSize] = useState(sizeCharts.men[2]);

  return (
    <div className="space-y-6">
      <div className="flex justify-center gap-2">
        {['men', 'women'].map(g => (
          <button
            key={g}
            onClick={() => {
              setGender(g as 'men' | 'women');
              setSelectedSize(sizeCharts[g as 'men' | 'women'][2]);
            }}
            className={`px-6 py-2 rounded-xl text-sm font-bold capitalize transition-colors ${gender === g ? 'bg-indigo-600 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-500'}`}
          >
            {g}
          </button>
        ))}
      </div>

      <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
        <label className="block text-xs text-zinc-500 uppercase tracking-wider mb-4">Select US Size</label>
        <div className="grid grid-cols-4 gap-2">
          {sizeCharts[gender].map(size => (
            <button
              key={size.us}
              onClick={() => setSelectedSize(size)}
              className={`p-3 rounded-xl text-sm font-bold border-2 transition-all ${selectedSize.us === size.us ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600' : 'border-transparent bg-zinc-50 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'}`}
            >
              {size.us}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'UK', value: selectedSize.uk },
          { label: 'EU', value: selectedSize.eu },
          { label: 'CM', value: selectedSize.cm },
        ].map(item => (
          <div key={item.label} className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 text-center shadow-sm">
            <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1">{item.label}</div>
            <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">{item.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
