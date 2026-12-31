'use client'

import { useState } from 'react'

const example = ['5','10','9','90']
const formatter = new Intl.NumberFormat('ms-MY', {maximumFractionDigits: 2})
const percent = (n: number) => formatter.format(n) + '%'

export default function RateCalculator() {
  const [values, setValues] = useState(example)
  const [a,b,c,d] = values.map(Number)
  const valid = values.every(v => /^[0-9]{1,8}$/.test(v)) && b > 0 && d > 0 && a <= b && c <= d
  return (
    <section className="bg-slate-900 border border-slate-700 rounded-2xl p-5 sm:p-7 space-y-5" aria-label="Kalkulator kekerapan">
      {['A','B'].map((letter, i) => (
        <fieldset key={letter} className="min-w-0">
          <legend className="text-cyan-300 font-semibold">Sampel {letter}</legend>
          <div className="grid sm:grid-cols-2 gap-3">
            {['Bilangan kejadian', 'Jumlah pemerhatian'].map((label,j) => {
              const k=i*2+j
              return <label key={label} className="text-slate-300">{label}
                <input type="text" inputMode="numeric" maxLength={8} autoComplete="off" aria-label={label+' '+letter}
                  className="block mt-1 w-full min-w-0 rounded-lg p-3 text-xl text-white bg-slate-950 border border-slate-600 focus:border-cyan-300"
                  value={values[k]} onChange={e=>setValues(values.map((v,n)=>n===k?e.target.value:v))} />
              </label>
            })}
          </div>
        </fieldset>
      ))}
      <div role="status" aria-live="polite" className="border-t border-slate-700 pt-4">
        {valid ? <>
          <dl className="grid grid-cols-2 gap-3">
            {[['Kadar A',percent(100*a/b)],['Kadar B',percent(100*c/d)],['Kadar gabungan',percent(100*(a+c)/(b+d))],['Purata dua kadar',percent(50*(a/b+c/d))]].map(([label,result])=>(
              <div key={label}><dt className="text-sm text-slate-300">{label}</dt><dd className="font-bold text-2xl text-cyan-200">{result}</dd></div>
            ))}
          </dl>
          <p className="mt-3">Gabungan ialah {a+c} kejadian dalam {b+d} pemerhatian.</p>
        </> : <p className="text-amber-300">Masukkan nombor bulat daripada 0 hingga 99,999,999. Jumlah pemerhatian mesti melebihi sifar dan sekurang-kurangnya sama dengan bilangan kejadian.</p>}
      </div>
      <button type="button" onClick={()=>setValues(example)} className="rounded-lg py-3 px-5 bg-cyan-300 font-bold text-slate-950">Guna semula contoh</button>
    </section>
  )
}
