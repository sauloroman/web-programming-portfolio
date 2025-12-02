import React from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { HomePage } from '../pages/home/HomePage'
import { Unit1Page } from '../pages/unit-1/Unit1Page'
import { Unit2Page } from '../pages/unit-2/Unit2Page'
import { Unit3Page } from '../pages/unit-3/Unit3Page'
import { Unit4Page } from '../pages/unit-4/Unit4Page'
import { FinalProject } from '../pages/final-project/FinalProject'

export const AppRouter: React.FC = () => {
  return (
    <BrowserRouter>
        <Routes>
            <Route path='/' element={<HomePage />} />
            <Route path='/unidad-1' element={<Unit1Page />} />
            <Route path='/unidad-2' element={<Unit2Page />} />
            <Route path='/unidad-3' element={<Unit3Page />} />
            <Route path='/unidad-4' element={<Unit4Page />} />
            <Route path='/proyecto-final' element={<FinalProject />} />
            <Route path='/*' element={<Navigate to={'/'} />} />
        </Routes>
    </BrowserRouter>
  )
}
