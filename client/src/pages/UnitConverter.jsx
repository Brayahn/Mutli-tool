import { useState, useMemo } from 'react';

const CATEGORIES = {
  Length: {
    units: ['Meters', 'Kilometers', 'Miles', 'Feet', 'Inches', 'Centimeters'],
    toBase: { Meters: 1, Kilometers: 1000, Miles: 1609.344, Feet: 0.3048, Inches: 0.0254, Centimeters: 0.01 },
  },
  Weight: {
    units: ['Kilograms', 'Grams', 'Pounds', 'Ounces', 'Milligrams'],
    toBase: { Kilograms: 1, Grams: 0.001, Pounds: 0.453592, Ounces: 0.0283495, Milligrams: 0.000001 },
  },
  Temperature: {
    units: ['Celsius', 'Fahrenheit', 'Kelvin'],
    convert: (value, from, to) => {
      let celsius;
      if (from === 'Celsius') celsius = value;
      else if (from === 'Fahrenheit') celsius = (value - 32) * (5 / 9);
      else celsius = value - 273.15;

      if (to === 'Celsius') return celsius;
      if (to === 'Fahrenheit') return celsius * (9 / 5) + 32;
      return celsius + 273.15;
    },
  },
};

export default function UnitConverter() {
  const [category, setCategory] = useState('Length');
  const [fromUnit, setFromUnit] = useState('Meters');
  const [toUnit, setToUnit] = useState('Kilometers');
  const [value, setValue] = useState('1');

  const cat = CATEGORIES[category];

  // Reset units when category changes
  const handleCategoryChange = (newCat) => {
    setCategory(newCat);
    setFromUnit(CATEGORIES[newCat].units[0]);
    setToUnit(CATEGORIES[newCat].units[1]);
    setValue('1');
  };

  const result = useMemo(() => {
    const num = parseFloat(value);
    if (isNaN(num)) return '';

    if (cat.convert) {
      return cat.convert(num, fromUnit, toUnit).toPrecision(8).replace(/\.?0+$/, '');
    }

    const baseValue = num * cat.toBase[fromUnit];
    const converted = baseValue / cat.toBase[toUnit];
    return converted.toPrecision(8).replace(/\.?0+$/, '');
  }, [value, fromUnit, toUnit, cat]);

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Unit Converter</h1>

      {/* Category tabs */}
      <div className="flex gap-1 mb-4 p-1 rounded-lg bg-gray-800">
        {Object.keys(CATEGORIES).map((c) => (
          <button
            key={c}
            onClick={() => handleCategoryChange(c)}
            className={`flex-1 py-2 text-sm rounded-md font-medium transition-colors ${
              c === category
                ? 'bg-indigo-600 text-white'
                : 'text-gray-400 hover:text-gray-200'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* From */}
      <div className="p-4 rounded-lg bg-gray-800 border border-gray-700 mb-2">
        <label className="block text-xs text-gray-500 mb-1">From</label>
        <div className="flex gap-2">
          <input
            type="number"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="flex-1 px-3 py-2 rounded-md bg-gray-900 border border-gray-700 text-sm focus:outline-none focus:border-indigo-500"
          />
          <select
            value={fromUnit}
            onChange={(e) => setFromUnit(e.target.value)}
            className="px-3 py-2 rounded-md bg-gray-900 border border-gray-700 text-sm focus:outline-none focus:border-indigo-500"
          >
            {cat.units.map((u) => (
              <option key={u} value={u}>{u}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Swap arrow */}
      <div className="flex justify-center my-1">
        <button
          onClick={() => { setFromUnit(toUnit); setToUnit(fromUnit); }}
          className="p-1.5 rounded-md hover:bg-gray-800 text-gray-500 hover:text-gray-300 transition-colors"
        >
          ⇅
        </button>
      </div>

      {/* To */}
      <div className="p-4 rounded-lg bg-gray-800 border border-gray-700">
        <label className="block text-xs text-gray-500 mb-1">To</label>
        <div className="flex gap-2">
          <div className="flex-1 px-3 py-2 rounded-md bg-gray-900 border border-gray-700 text-sm font-mono">
            {result || '—'}
          </div>
          <select
            value={toUnit}
            onChange={(e) => setToUnit(e.target.value)}
            className="px-3 py-2 rounded-md bg-gray-900 border border-gray-700 text-sm focus:outline-none focus:border-indigo-500"
          >
            {cat.units.map((u) => (
              <option key={u} value={u}>{u}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
