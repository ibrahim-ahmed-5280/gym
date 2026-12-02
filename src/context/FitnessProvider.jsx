import { useCallback, useMemo } from 'react'
import { FitnessContext } from './contexts.js'
import useLocalStorage from '../hooks/useLocalStorage.js'
import { startOfWeek, toISODate, uid } from '../utils/helpers.js'

/**
 * FitnessProvider — shared fitness data for the whole app.
 * Every piece of state is persisted with the useLocalStorage custom hook.
 *
 *  favorites    saved exercises from the Workout Library
 *  bookings     demo coaching sessions created on /booking
 *  workoutLog   { 'YYYY-MM-DD': { minutes, type } } — powers dashboard charts
 *  goals        editable fitness goals
 *  enrollments  programs the member joined
 *  membership   selected plan from the demo registration flow
 *  activity     recent activity feed
 */

const TYPES = ['Strength', 'HIIT', 'Boxing', 'Mobility', 'Cardio']

/** Deterministic DEMO history for the previous 8 weeks (clearly labelled in the UI) */
function createDemoLog() {
  const log = {}
  const thisMonday = startOfWeek(new Date())
  for (let week = 1; week <= 8; week += 1) {
    for (let day = 0; day < 7; day += 1) {
      const seed = (week * 7 + day * 3) % 10
      if (seed < 5) {
        const date = new Date(thisMonday)
        date.setDate(date.getDate() - week * 7 + day)
        log[toISODate(date)] = { minutes: 35 + ((week * 13 + day * 11) % 45), type: TYPES[(week + day) % TYPES.length], demo: true }
      }
    }
  }
  return log
}

const DEFAULT_GOALS = [
  { id: 'sessions', label: 'Sessions this month', current: 9, target: 16, unit: '', step: 1 },
  { id: 'deadlift', label: 'Deadlift target', current: 120, target: 160, unit: 'kg', step: 5 },
  { id: 'cardio', label: 'Cardio minutes / week', current: 70, target: 150, unit: 'min', step: 10 },
  { id: 'water', label: 'Daily water', current: 2, target: 3, unit: 'L', step: 0.5 },
]

export default function FitnessProvider({ children }) {
  const [favorites, setFavorites] = useLocalStorage('ironcore:favorites', [])
  const [bookings, setBookings] = useLocalStorage('ironcore:bookings', [])
  const [workoutLog, setWorkoutLog] = useLocalStorage('ironcore:workoutLog', createDemoLog)
  const [goals, setGoals] = useLocalStorage('ironcore:goals', DEFAULT_GOALS)
  const [enrollments, setEnrollments] = useLocalStorage('ironcore:enrollments', [])
  const [membership, setMembership] = useLocalStorage('ironcore:membership', null)
  const [activity, setActivity] = useLocalStorage('ironcore:activity', [])

  const logActivity = useCallback(
    (text, type = 'info') => setActivity((prev) => [{ id: uid('act'), text, type, at: new Date().toISOString() }, ...prev].slice(0, 25)),
    [setActivity],
  )

  /* ---------- Favourites ---------- */
  const isFavorite = useCallback((id) => favorites.some((f) => f.id === id), [favorites])

  const toggleFavorite = useCallback(
    (exercise) => {
      const exists = favorites.some((f) => f.id === exercise.id)
      setFavorites((prev) =>
        exists
          ? prev.filter((f) => f.id !== exercise.id)
          : [...prev, { id: exercise.id, name: exercise.name, muscle: exercise.muscle, equipment: exercise.equipment, sets: exercise.sets, reps: exercise.reps }],
      )
      logActivity(exists ? `Removed ${exercise.name} from saved exercises` : `Saved ${exercise.name}`, 'favorite')
      return !exists
    },
    [favorites, setFavorites, logActivity],
  )

  /* ---------- Bookings ---------- */
  const addBooking = useCallback(
    (booking) => {
      const record = { ...booking, id: uid('bk'), status: 'confirmed', createdAt: new Date().toISOString() }
      setBookings((prev) => [record, ...prev])
      logActivity(`Booked a session with ${booking.trainerName} on ${booking.date} at ${booking.time}`, 'booking')
      return record
    },
    [setBookings, logActivity],
  )

  const cancelBooking = useCallback(
    (id) => {
      setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status: 'cancelled' } : b)))
      logActivity('Cancelled a coaching session', 'cancel')
    },
    [setBookings, logActivity],
  )

  /* ---------- Workout log ---------- */
  const toggleWorkoutDay = useCallback(
    (isoDate, type = 'Strength') => {
      const done = Boolean(workoutLog[isoDate])
      setWorkoutLog((prev) => {
        const next = { ...prev }
        if (next[isoDate]) delete next[isoDate]
        else next[isoDate] = { minutes: 50, type }
        return next
      })
      logActivity(done ? `Unmarked workout on ${isoDate}` : `Completed a ${type} workout`, 'workout')
    },
    [workoutLog, setWorkoutLog, logActivity],
  )

  /* ---------- Goals ---------- */
  const updateGoal = useCallback(
    (id, direction) =>
      setGoals((prev) =>
        prev.map((g) => (g.id === id ? { ...g, current: Math.max(0, Math.round((g.current + g.step * direction) * 10) / 10) } : g)),
      ),
    [setGoals],
  )

  /* ---------- Programs & membership ---------- */
  const isEnrolled = useCallback((programId) => enrollments.some((e) => e.programId === programId), [enrollments])

  const enroll = useCallback(
    (program) => {
      setEnrollments((prev) => (prev.some((e) => e.programId === program.id) ? prev : [...prev, { programId: program.id, title: program.title, at: new Date().toISOString() }]))
      logActivity(`Enrolled in ${program.title}`, 'program')
    },
    [setEnrollments, logActivity],
  )

  const leaveProgram = useCallback(
    (programId) => setEnrollments((prev) => prev.filter((e) => e.programId !== programId)),
    [setEnrollments],
  )

  const selectMembership = useCallback(
    (details) => {
      setMembership({ ...details, startedAt: new Date().toISOString() })
      logActivity(`Started the ${details.planName} membership (demo)`, 'membership')
    },
    [setMembership, logActivity],
  )

  const resetDemoData = useCallback(() => {
    setWorkoutLog(createDemoLog())
    setGoals(DEFAULT_GOALS)
    setActivity([])
  }, [setWorkoutLog, setGoals, setActivity])

  const value = useMemo(
    () => ({
      favorites, isFavorite, toggleFavorite,
      bookings, addBooking, cancelBooking,
      workoutLog, toggleWorkoutDay,
      goals, updateGoal,
      enrollments, isEnrolled, enroll, leaveProgram,
      membership, selectMembership, setMembership,
      activity, logActivity, resetDemoData,
    }),
    [favorites, isFavorite, toggleFavorite, bookings, addBooking, cancelBooking, workoutLog, toggleWorkoutDay, goals, updateGoal, enrollments, isEnrolled, enroll, leaveProgram, membership, selectMembership, setMembership, activity, logActivity, resetDemoData],
  )

  return <FitnessContext.Provider value={value}>{children}</FitnessContext.Provider>
}
