import './App.css'
import Counter from './counter'
import DisplayProduit from './displayproduit'
import { Route, Routes } from 'react-router'

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<DisplayProduit/>}/>
        <Route path="/produit/:id" element={<ProduitDetail/>}/>
      </Routes>

    </>
  )
}

export default App
