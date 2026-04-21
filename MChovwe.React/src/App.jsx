import React from 'react'
import { BrowserRouter, Route, Routes} from 'react-router-dom'
import Home from './Pages/Home/Home'
import About from './Pages/About/About'
import Search from './Pages/Search/Search'
import Layout from './Layout'
import Para from './Pages/About/Para'


const App = () => {
  return (
    <BrowserRouter>
    <Routes>
      <Route element={<Layout/>} children={[
          <Route path="/" element={<Home/>}/>,
      <Route path="/about" element={<About/>}/>,
      <Route path='/para/:id' element={<Para/>}/>,
      <Route path='/search' element={<Search/>}/>
      ]} />
    
      {/* <Route path="/search" element={<Search/>}/> */}
      {/* <Route path="/contact" element={<Contact/>}/> */}
      {/* <Route path="/404page" element={<Page404/>}/> */}
    </Routes>
    </BrowserRouter>
  )
}

export default App