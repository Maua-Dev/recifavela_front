import './App.css'
import { Route, Routes } from "react-router-dom";
import WelcomeDevs from "./pages/WelcomeDevs";
import TestRRD from "./pages/TestRRD";

export default function App() {

  return (
    <Routes>
      <Route path="/" element={<WelcomeDevs />}/>
      <Route path="/test-rrd" element={<TestRRD />}/>
    </Routes>
  )
}
