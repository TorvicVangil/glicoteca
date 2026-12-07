import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider, createBrowserRouter } from 'react-router'
import { App } from './App'
import { Home } from './pages/Home'
import { EmergencyPage } from './pages/emergency/EmergencyPage'
import { GlossaryPage } from './pages/glossary/GlossaryPage'
import { LearnIndex } from './pages/learn/LearnIndex'
import { LessonPage } from './pages/learn/LessonPage'
import { CardPage } from './pages/card/CardPage'
import { CompanionPage } from './pages/companion/CompanionPage'
import { FoodsPage } from './pages/foods/FoodsPage'
import { NotebookPage } from './pages/notebook/NotebookPage'
import { QuizIndex } from './pages/quiz/QuizIndex'
import { TrainerPage } from './pages/trainer/TrainerPage'
import { QuizPlay } from './pages/quiz/QuizPlay'
import { SimIOB } from './pages/sim/SimIOB'
import { SimIndex } from './pages/sim/SimIndex'
import { SimMeal } from './pages/sim/SimMeal'
import { SimPreBolus } from './pages/sim/SimPreBolus'
import { SimRule15 } from './pages/sim/SimRule15'
import './styles/index.css'

const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/aprender', element: <LearnIndex /> },
      { path: '/aprender/:lessonId', element: <LessonPage /> },
      { path: '/simulador', element: <SimIndex /> },
      { path: '/simulador/refeicao', element: <SimMeal /> },
      { path: '/simulador/pre-bolus', element: <SimPreBolus /> },
      { path: '/simulador/empilhamento', element: <SimIOB /> },
      { path: '/simulador/regra-dos-15', element: <SimRule15 /> },
      { path: '/quiz', element: <QuizIndex /> },
      { path: '/quiz/:quizId', element: <QuizPlay /> },
      { path: '/glossario', element: <GlossaryPage /> },
      { path: '/caderneta', element: <NotebookPage /> },
      { path: '/treino', element: <TrainerPage /> },
      { path: '/alimentos', element: <FoodsPage /> },
      { path: '/cartao', element: <CardPage /> },
      { path: '/acompanhante', element: <CompanionPage /> },
      { path: '/emergencia', element: <EmergencyPage /> },
      { path: '*', element: <Home /> },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
