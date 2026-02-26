import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Auth from './pages/Auth/Auth'
import RoutesLayout from "./pages/routes/Routes";
import './App.css'

function App() {

  return (
  <Router>
    <Routes>
      <Route path="/" element={<Auth />} />
      <Route path="/main/*" element={<RoutesLayout />} />
    </Routes>

    </Router>
  )
}

export default App
