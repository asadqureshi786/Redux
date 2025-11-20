import React from 'react'
import { useDispatch } from 'react-redux'

export default function Controls() {
  const dispatch = useDispatch();

    const handleIncreament = ()=>{
        dispatch({type : 'INCREAMENT'});
    }
    const handleDecreament = ()=>{
        dispatch({type : 'DECREAMENT'});
    }

  return (
    <div className='flex gap-3'>
         <button onClick={handleIncreament} type='button' className='cursor-pointer text-sm rounded-md bg-pink-700 text-white px-4 py-2 w-fit' >+1</button>
         <button onClick={handleDecreament} type='button' className='cursor-pointer text-sm rounded-md bg-pink-900 text-white px-4 py-2 w-fit' >-1</button>
      </div>
  )
}
