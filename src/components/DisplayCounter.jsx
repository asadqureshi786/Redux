import React from 'react'
import { useSelector } from 'react-redux'

export default function DisplayCounter() {
  
  const count  = useSelector(store=> store.counter)

  return (
    <div className='text-center' >Counter Current Value {count}</div>
  )
}
