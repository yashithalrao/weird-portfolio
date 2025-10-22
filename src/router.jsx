import React, { lazy } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import App from './App'

const Introduction = lazy(() => import('./pages/Introduction'))
const About = lazy(() => import('./pages/About')) // placeholder import; create later

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Introduction /> },
      { path: 'about', element: <About /> }, // will create About.jsx after this works
    ],
  },
])

export default router
