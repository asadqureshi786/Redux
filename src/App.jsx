import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Header from './components/Header'
import DisplayCounter from './components/DisplayCounter'
import Controls from './components/Controls'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='container max-w-full  px-50'>
  <div className='flex justify-center items-center gap-5 flex-col' >
      <Header/>
      <DisplayCounter/>
      <Controls/>
      
  </div>
    </div>
  )
}

export default App
