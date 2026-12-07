import { useEffect, useState } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { TopBar } from './components/ui.jsx'
import { lessons } from './data/lessons.js'
import { itemStatuses, loadProgress, saveProgress } from './lib/progress.js'
import Home from './pages/Home.jsx'
import Lesson from './pages/Lesson.jsx'
import Quiz from './pages/Quiz.jsx'
import Result from './pages/Result.jsx'

const lessonIds = lessons.map((l) => l.id)

export default function App() {
  const [progress, setProgressState] = useState(loadProgress)
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  const setProgress = (next) => {
    setProgressState(next)
    saveProgress(next)
  }
  const status = itemStatuses(lessonIds, progress)

  return (
    <>
      <TopBar doneCount={status.doneCount} total={status.total} />
      <main>
        <Routes>
          <Route path="/" element={<Home status={status} />} />
          <Route
            path="/lesson/:id"
            element={<Lesson status={status} progress={progress} setProgress={setProgress} />}
          />
          <Route path="/quiz" element={<Quiz progress={progress} setProgress={setProgress} />} />
          <Route path="/result" element={<Result />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  )
}
