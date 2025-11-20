import React from 'react'
import { useSelector } from 'react-redux'

export default function Header() {
  const count = useSelector(store=> store.counter);
  return (
    <div className='mt-15'>
        <div className='text-center text-3xl font-bold'  >Header Counter {count} </div>
    {/* <p>lorem1</p> */}
    </div>
  )
}
