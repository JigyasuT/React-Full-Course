import React from 'react'
import Products from './components/Products'
import {BrowserRouter as Router, Routes,Route} from 'react-router-dom'
import PaymentSuccess from './components/PaymentSuccess'
const App = () => {
  return (
     <Router> 
            <Routes>
               <Route  path='/' element={<Products/>} />
               <Route path='/paymentSuccess' element={<PaymentSuccess/>} />
            </Routes>
      </Router>
  )
}

export default App