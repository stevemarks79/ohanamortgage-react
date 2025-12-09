import React, { useState, useEffect } from 'react';
import { CalculatorState, MonthlyPaymentData } from '../types';
import { DollarSign, Percent, Home, Building2 } from 'lucide-react';

const MortgageCalculator: React.FC = () => {
  const [values, setValues] = useState<CalculatorState>({
    propertyType: 'SFH',
    homePrice: 850000,
    downPayment: 170000,
    interestRate: 6.125, // Updated based on MND averages
    loanTerm: 30,
  });

  const [result, setResult] = useState<MonthlyPaymentData>({
    principalAndInterest: 0,
    taxes: 0,
    insurance: 0,
    hoa: 0,
    total: 0,
  });

  const calculateLoan = () => {
    const principal = values.homePrice - values.downPayment;
    const monthlyRate = values.interestRate / 100 / 12;
    const numberOfPayments = values.loanTerm * 12;

    // Principal & Interest Formula
    const pAndI = 
      (principal * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) /
      (Math.pow(1 + monthlyRate, numberOfPayments) - 1);

    // Property Tax: 0.3% of purchase price (Hawaii standard)
    const monthlyTaxes = (values.homePrice * 0.003) / 12;

    let monthlyInsurance = 0;
    let monthlyHOA = 0;

    if (values.propertyType === 'SFH') {
      // SFH Insurance: 0.15% of Purchase Price (Annual)
      monthlyInsurance = (values.homePrice * 0.0015) / 12;
      monthlyHOA = 0;
    } else {
      // Condo Insurance: $40 flat (walls-in)
      monthlyInsurance = 40;
      // Condo HOA: $400 + $50 per $100k purchase price
      monthlyHOA = 400 + (50 * (values.homePrice / 100000));
    }

    setResult({
      principalAndInterest: Math.round(pAndI),
      taxes: Math.round(monthlyTaxes),
      insurance: Math.round(monthlyInsurance),
      hoa: Math.round(monthlyHOA),
      total: Math.round(pAndI + monthlyTaxes + monthlyInsurance + monthlyHOA),
    });
  };

  useEffect(() => {
    calculateLoan();
  }, [values]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setValues({
      ...values,
      [name]: parseFloat(value) || 0,
    });
  };

  const setPropertyType = (type: 'SFH' | 'Condo') => {
    setValues({ ...values, propertyType: type });
  };

  return (
    <section id="calculator" className="py-20 bg-ohana-dark relative">
      <div className="absolute left-0 top-1/2 w-64 h-64 bg-ohana-aqua/5 rounded-full blur-3xl -translate-y-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-4">Calculate Your Payments</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Play with the numbers to see what your monthly investment might look like. 
            We've pre-loaded some Hawaiʻi-specific math for you!
          </p>
        </div>

        <div className="bg-ohana-card rounded-3xl shadow-2xl overflow-hidden border border-slate-800">
          <div className="grid md:grid-cols-2">
            
            {/* Input Section */}
            <div className="p-8 md:p-12 space-y-8">
              
              {/* Property Type Toggle */}
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-3">Property Type</label>
                <div className="grid grid-cols-2 gap-2 bg-ohana-dark p-1 rounded-xl border border-slate-700">
                  <button
                    onClick={() => setPropertyType('SFH')}
                    className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold transition-all ${values.propertyType === 'SFH' ? 'bg-ohana-aqua text-ohana-dark shadow-lg' : 'text-slate-400 hover:text-white'}`}
                  >
                    <Home size={16} />
                    Single Family
                  </button>
                  <button
                    onClick={() => setPropertyType('Condo')}
                    className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold transition-all ${values.propertyType === 'Condo' ? 'bg-ohana-purple text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
                  >
                    <Building2 size={16} />
                    Condo/Townhome
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">Home Price</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <DollarSign className="h-5 w-5 text-slate-500 group-focus-within:text-ohana-aqua" />
                  </div>
                  <input
                    type="number"
                    name="homePrice"
                    value={values.homePrice}
                    onChange={handleChange}
                    className="block w-full pl-10 pr-4 py-3 bg-ohana-dark border border-slate-700 rounded-xl text-white focus:ring-2 focus:ring-ohana-aqua focus:border-ohana-aqua transition-colors placeholder-slate-600"
                  />
                </div>
                <input 
                  type="range" 
                  name="homePrice" 
                  min="200000" 
                  max="2000000" 
                  step="5000"
                  value={values.homePrice} 
                  onChange={handleChange}
                  className="w-full mt-4 h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-ohana-aqua"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-2">Down Payment</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <DollarSign className="h-5 w-5 text-slate-500 group-focus-within:text-ohana-aqua" />
                    </div>
                    <input
                      type="number"
                      name="downPayment"
                      value={values.downPayment}
                      onChange={handleChange}
                      className="block w-full pl-10 pr-4 py-3 bg-ohana-dark border border-slate-700 rounded-xl text-white focus:ring-2 focus:ring-ohana-aqua focus:border-ohana-aqua transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-2">Interest Rate</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Percent className="h-4 w-4 text-slate-500 group-focus-within:text-ohana-aqua" />
                    </div>
                    <input
                      type="number"
                      name="interestRate"
                      step="0.01"
                      value={values.interestRate}
                      onChange={handleChange}
                      className="block w-full pl-10 pr-4 py-3 bg-ohana-dark border border-slate-700 rounded-xl text-white focus:ring-2 focus:ring-ohana-aqua focus:border-ohana-aqua transition-colors"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Results Section */}
            <div className="bg-gradient-to-br from-slate-900 to-black p-8 md:p-12 flex flex-col justify-center border-l border-slate-800">
              <div className="text-center mb-8">
                <p className="text-ohana-purple font-medium mb-1 uppercase tracking-wider text-sm">Estimated Monthly Payment</p>
                <div className="text-5xl md:text-6xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-ohana-aqua to-ohana-purple">
                  ${result.total.toLocaleString()}
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-ohana-aqua"></div>
                    <span className="text-slate-400">Principal & Interest</span>
                  </div>
                  <span className="font-bold text-white">${result.principalAndInterest.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-slate-800">
                   <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-ohana-pink"></div>
                    <span className="text-slate-400">Property Taxes (Est.)</span>
                  </div>
                  <span className="font-bold text-white">${result.taxes.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-slate-800">
                   <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <span className="text-slate-400">Home Insurance (Est.)</span>
                  </div>
                  <span className="font-bold text-white">${result.insurance.toLocaleString()}</span>
                </div>
                {result.hoa > 0 && (
                  <div className="flex justify-between items-center py-3 border-b border-slate-800 animate-in fade-in slide-in-from-top-2">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-ohana-purple"></div>
                      <span className="text-slate-400">HOA Fees (Est.)</span>
                    </div>
                    <span className="font-bold text-white">${result.hoa.toLocaleString()}</span>
                  </div>
                )}
              </div>

              <div className="mt-8">
                <a 
                  href="#process" 
                  className="block w-full text-center py-3 px-6 bg-ohana-pink rounded-xl font-bold text-white hover:bg-pink-500 transition-colors shadow-[0_0_20px_rgba(236,72,153,0.3)] hover:shadow-[0_0_30px_rgba(236,72,153,0.5)]"
                >
                  Get Official Quote
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default MortgageCalculator;