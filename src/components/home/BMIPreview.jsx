import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import SectionHeading from '../common/SectionHeading.jsx'
import FormInput from '../forms/FormInput.jsx'
import PrimaryButton from '../common/PrimaryButton.jsx'
import ArrowLink from '../common/ArrowLink.jsx'
import BMIScale from '../sections/BMIScale.jsx'
import { calculateBMI, classifyBMI, validateBMIInputs } from '../../utils/bmi.js'

/** Section K — functional BMI calculator preview (controlled form) */
export default function BMIPreview() {
  const [form, setForm] = useState({ height: '', weight: '' })
  const [errors, setErrors] = useState({})
  const [bmi, setBmi] = useState(null)
  const category = classifyBMI(bmi) // derived value — no extra state needed

  function handleChange(event) {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validateBMIInputs(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setBmi(null)
      return
    }
    setBmi(calculateBMI(form.height, form.weight))
  }

  return (
    <section className="bg-coal py-24 lg:py-32" aria-label="BMI calculator preview">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col justify-between gap-10 lg:col-span-5">
          <SectionHeading
            index="10"
            eyebrow="Tools"
            title={['Know your', 'numbers.']}
            description="A quick Body Mass Index check. BMI is a screening measure, not a diagnosis — it does not distinguish muscle from fat."
            size="md"
          />
          <ArrowLink to="/bmi-calculator">Open the full calculator</ArrowLink>
        </div>

        <div className="border border-line bg-ink p-6 sm:p-10 lg:col-span-6 lg:col-start-7">
          <form onSubmit={handleSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
            <FormInput label="Height" name="height" type="number" inputMode="decimal" placeholder="178" suffix="cm" value={form.height} onChange={handleChange} error={errors.height} />
            <FormInput label="Weight" name="weight" type="number" inputMode="decimal" placeholder="76" suffix="kg" value={form.weight} onChange={handleChange} error={errors.weight} />
            <PrimaryButton type="submit" fullWidth className="sm:col-span-2">
              Calculate BMI
            </PrimaryButton>
          </form>

          <div className="mt-8 border-t border-line pt-8" aria-live="polite">
            <AnimatePresence mode="wait">
              {bmi ? (
                <motion.div key="result" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  <div className="flex items-end justify-between gap-6">
                    <div>
                      <p className="eyebrow text-muted">Your BMI</p>
                      <p className="font-display text-7xl font-extrabold leading-none text-white">{bmi}</p>
                    </div>
                    <p className="pb-2 text-right font-display text-2xl font-bold uppercase" style={{ color: category.color }}>
                      {category.label}
                    </p>
                  </div>
                  <BMIScale bmi={bmi} className="mt-8" />
                </motion.div>
              ) : (
                <motion.p key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-[15px] text-muted">
                  Enter your height and weight to see your result.
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
