import { useState } from 'react'


function Dashboard() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
    
      </div>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count  {count}
        </button>
        <p>
          Edit <code>DASHBOARD</code>
        </p>
      </div>
       
    </>
  )
}

export default Dashboard
