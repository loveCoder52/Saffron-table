import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Menu from './pages/Menu'
import Reservation from './pages/Reservation'
import Layout from './layouts/Layout'
export default function App(){return <Layout><Routes><Route path="/" element={<Home/>}/><Route path="/menu" element={<Menu/>}/><Route path="/reservation" element={<Reservation/>}/></Routes></Layout>}
