import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Table from './components/Table'
import AddLaborant from './components/AddLaborant'
import ReportTable from './components/ReportTable'
import AddReport from './components/AddReport'
import UpdateLaborant from './components/UpdateLaborant'
import UpdateReport from './components/UpdateReport'

function App() {

  return (
    <div>
      
      <Navbar />
      <Routes>
        <Route path="/" element={<Table />} />
        <Route path="/Add" element={<AddLaborant />} />
        <Route path="/laborant/:id/reports" element={<ReportTable />} />
        <Route path="/laborant/:id/add-report" element={<AddReport />} />
        <Route path="/laborant/:id/update-laborant" element={<UpdateLaborant />} />
        <Route path="/laborant/:id/reports/:reportId" element={<UpdateReport />} />

      </Routes>
    </div>
  )
}

export default App
