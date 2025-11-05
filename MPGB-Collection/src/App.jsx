import { useState } from 'react'

import './index.css'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="flex items-center justify-center min-h-screen">
        <h1 className="font-italic underline font-poppins mt-40">
          MPGB Collection  </h1>
      </div>
    </>
  )
}

export default App
