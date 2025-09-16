import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { MyHeader } from './components/MyHeader'
import { PersList } from './components/PersList'
import { persons } from './data'

function App() {
  const [pers, setPers] = useState(persons)


  return (
    <>
        <div className='container-fluid'>
        <div className="main">
          <MyHeader />

          {pers.length!=0 && <PersList pers={pers} setPers={setPers} />}
        </div>
      
    </div>
    </>
  )
}

export default App
