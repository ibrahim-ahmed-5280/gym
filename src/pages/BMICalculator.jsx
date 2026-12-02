import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Info, RotateCcw } from 'lucide-react'
import PageHeader from '../components/sections/PageHeader.jsx'
import BMIScale from '../components/sections/BMIScale.jsx'
import FormInput from '../components/forms/FormInput.jsx'
import SegmentedControl from '../components/forms/SegmentedControl.jsx'
import PrimaryButton from '../components/common/PrimaryButton.jsx'
import SecondaryButton from '../components/common/SecondaryButton.jsx'
import { Reveal } from '../components/animations/Reveal.jsx'
import useDocumentTitle from '../hooks/useDocumentTitle.js'
import { BMI_CATEGORIES, calculateBMI, classifyBMI, healthyWeightRange, validateBMIInputs } from '../utils/bmi.js'
import { cn } from '../utils/helpers.js'

const EMPTY = { height: '', weight: '', feet: '', inches: '', pounds: '' }

/**
 * BMI Calculator — a controlled form with validation, unit switching,
 * conditional rendering of the result and a reset action.
 */
export default function BMICalculator() {
  useDocumentTitle('BMI Calculator')
  const [units, setUnits] = useState('metric')
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [result, setResult] = useState(null) // { bmi, heightCm }

  // Derived values (computed during render — no extra state)
  const category = result ? classifyBMI(result.bmi) : null
  const range = result ? healthyWeightRange(result.heightCm) : null

  function handleChange(event) {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  function switchUnits(next) {
    setUnits(next)
    setForm(EMPTY)
    setErrors({})
    setResult(null)
  }

  function handleSubmit(event) {
    event.preventDefault()
    let heightCm = form.height
    let weightKg = form.weight

    if (units === 'imperial') {
      // Convert imperial inputs to metric before validating
      const inches = Number(form.feet || 0) * 12 + Number(form.inches || 0)
      heightCm = form.feet === '' ? '' : String(Math.round(inches * 2.54))
      weightKg = form.pounds === '' ? '' : String(Math.round(Number(form.pounds) * 0.453592 * 10) / 10)
    }

    const found = validateBMIInputs({ height: heightCm, weight: weightKg })
    const mapped = units === 'imperial'
      ? { ...(found.height && { feet: 'Enter a height between 3′4″ and 8′2″.' }), ...(found.weight && { pounds: 'Enter a weight between 66 and 660 lb.' }) }
      : found
    setErrors(mapped)
    if (Object.keys(mapped).length > 0) {
      setResult(null)
      return
    }
    setResult({ bmi: calculateBMI(heightCm, weightKg), heightCm: Number(heightCm) })
  }

  function handleReset() {
    setForm(EMPTY)
    setErrors({})
    setResult(null)
  }

  return (
    <>
      <PageHeader
        crumbs={[{ label: 'BMI Calculator' }]}
        eyebrow="Health tools"
        title={['BMI', 'calculator.']}
        description="Body Mass Index is a quick screening measure that compares weight to height. It is not a diagnosis and does not measure body fat directly."
      />

      <section className="bg-ink py-16 lg:py-24">
        <div className="container-x grid gap-6 lg:grid-cols-12">
          {/* Form */}
          <div className="border border-line bg-coal p-6 sm:p-10 lg:col-span-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-display text-3xl font-extrabold uppercase text-white">Your measurements</h2>
              <SegmentedControl
                label="Units"
                value={units}
                onChange={switchUnits}
                options={[
                  { value: 'metric', label: 'Metric' },
                  { value: 'imperial', label: 'Imperial' },
                ]}
              />
            </div>
            <form onSubmit={handleSubmit} noValidate className="mt-8 grid gap-5">
              {units === 'metric' ? (
                <>
                  <FormInput label="Height" name="height" type="number" inputMode="decimal" suffix="cm" placeholder="e.g. 178" value={form.height} onChange={handleChange} error={errors.height} hint="Between 100 and 250 cm" />
                  <FormInput label="Weight" name="weight" type="number" inputMode="decimal" suffix="kg" placeholder="e.g. 76" value={form.weight} onChange={handleChange} error={errors.weight} hint="Between 30 and 300 kg" />
                </>
              ) : (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <FormInput label="Height (ft)" name="feet" type="number" inputMode="numeric" suffix="ft" placeholder="5" value={form.feet} onChange={handleChange} error={errors.feet} />
                    <FormInput label="Height (in)" name="inches" type="number" inputMode="numeric" suffix="in" placeholder="10" value={form.inches} onChange={handleChange} />
                  </div>
                  <FormInput label="Weight" name="pounds" type="number" inputMode="decimal" suffix="lb" placeholder="e.g. 168" value={form.pounds} onChange={handleChange} error={errors.pounds} />
                </>
              )}
              <div className="mt-2 grid gap-3 sm:grid-cols-[1fr_auto]">
                <PrimaryButton type="submit" fullWidth>
                  Calculate
                </PrimaryButton>
                <SecondaryButton onClick={handleReset} icon={RotateCcw}>
                  Reset
                </SecondaryButton>
              </div>
            </form>
          </div>

          {/* Result */}
          <div className="relative overflow-hidden border border-line bg-coal p-6 sm:p-10 lg:col-span-7" aria-live="polite">
            <AnimatePresence mode="wait">
              {result ? (
                <motion.div key={result.bmi} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
                  <p className="eyebrow text-muted">Your result</p>
                  <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
                    <p className="font-display text-[clamp(6rem,14vw,10rem)] font-extrabold leading-[0.8] text-white">{result.bmi}</p>
                    <div className="pb-2 text-right">
                      <p className="flex items-center justify-end gap-2 font-display text-3xl font-extrabold uppercase text-white">
                        <span className="h-3 w-3" style={{ backgroundColor: category.color }} aria-hidden="true" />
                        {category.label}
                      </p>
                      <p className="text-sm text-muted">Adult classification (WHO)</p>
                    </div>
                  </div>
                  <BMIScale bmi={result.bmi} className="mt-10" />
                  <div className="mt-10 grid gap-6 border-t border-line pt-8 sm:grid-cols-2">
                    <div>
                      <p className="eyebrow text-muted">Healthy weight range</p>
                      <p className="mt-2 font-display text-3xl font-bold text-white">
                        {range[0]}–{range[1]} kg
                      </p>
                      <p className="text-xs text-muted">For a height of {result.heightCm} cm (BMI 18.5–24.9)</p>
                    </div>
                    <p className="text-[15px] leading-relaxed text-muted">{category.advice}</p>
                  </div>
                </motion.div>
              ) : (
                <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex h-full min-h-[320px] flex-col justify-between">
                  <p className="eyebrow text-muted">Your result</p>
                  <p className="font-display text-[clamp(6rem,14vw,10rem)] font-extrabold leading-[0.8] text-white/10" aria-hidden="true">
                    00.0
                  </p>
                  <div>
                    <BMIScale />
                    <p className="mt-6 text-[15px] text-muted">Enter your measurements and press Calculate.</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Classification table */}
          <div className="border border-line lg:col-span-5">
            <table className="w-full text-left">
              <caption className="border-b border-line bg-coal px-5 py-4 text-left font-display text-xl font-bold uppercase text-white">Adult BMI categories</caption>
              <thead className="text-[11px] uppercase tracking-[0.16em] text-muted">
                <tr>
                  <th scope="col" className="px-5 py-3 font-semibold">Category</th>
                  <th scope="col" className="px-5 py-3 font-semibold">BMI range</th>
                </tr>
              </thead>
              <tbody>
                {BMI_CATEGORIES.map((c) => {
                  const current = category?.id === c.id
                  return (
                    <tr key={c.id} className={cn('border-t border-line', current && 'bg-surface')}>
                      <th scope="row" className="px-5 py-4 text-[15px] font-medium text-white">
                        <span className="flex items-center gap-3">
                          <span className="h-2.5 w-2.5 shrink-0" style={{ backgroundColor: c.color }} aria-hidden="true" />
                          {c.label}
                          {current && <span className="bg-lime px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-ink">You</span>}
                        </span>
                      </th>
                      <td className="px-5 py-4 text-[15px] tabular-nums text-muted">{c.max === Infinity ? `${c.min} and above` : `${c.min} – ${(c.max - 0.1).toFixed(1)}`}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {/* Education */}
          <Reveal className="border border-line bg-coal p-6 sm:p-10 lg:col-span-7">
            <h2 className="flex items-center gap-3 font-display text-3xl font-extrabold uppercase text-white">
              <Info className="h-6 w-6 text-lime" aria-hidden="true" /> Understanding BMI
            </h2>
            <div className="mt-6 grid gap-8 sm:grid-cols-2">
              <div>
                <h3 className="eyebrow mb-3 text-lime">What it tells you</h3>
                <p className="text-[15px] leading-relaxed text-muted">
                  BMI gives a quick, inexpensive indication of whether a person&apos;s weight is in a range associated with lower or higher health risk across large populations.
                </p>
              </div>
              <div>
                <h3 className="eyebrow mb-3 text-lime">What it doesn&apos;t</h3>
                <p className="text-[15px] leading-relaxed text-muted">
                  It does not distinguish muscle from fat, and ignores age, sex, ethnicity and fat distribution. Muscular athletes often score as “overweight”.
                </p>
              </div>
            </div>
            <p className="mt-8 border-t border-line pt-6 text-sm text-muted">
              BMI is a screening measure, not a diagnosis. These categories apply to adults only. For personal health advice, please speak to a qualified healthcare professional.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
