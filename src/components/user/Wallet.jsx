import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { depositAction, withdrawAction } from '../redux/BankSlice'

export const Wallet = () => {
    const dispatch = useDispatch()
    const [DepAmt, setDepAmt] = useState(0)
    const [WithAmt, setWithAmt] = useState(0)
    const DepoistHandler = () => {
        Í
        dispatch(depositAction(Number(DepAmt)))
    }
    const WithdrawHandler = () => {
        dispatch(withdrawAction(Number(WithAmt)))
    }
    return (
        <div>
            <h1 className='text-xl text-red-500'>Wallet</h1>
            <div>
                <label>DEPOSIT AMOUNT</label>
                <input type='text' className='border-1' onChange={(event) => { setDepAmt(event.target.value) }}></input>
            </div>
            <div>
                <button onClick={DepoistHandler} className='border-2 text-green-500'>DEPOSIT</button>
            </div>
            <div>
                <label>WITHDRAW AMOUNT</label>
                <input type='text' className='border-1' onChange={(event) => { setWithAmt(event.target.value) }}></input>
            </div>
            <div>
                <button onClick={WithdrawHandler} className='border-2 text-green-500'>WithDraw</button>
            </div>
        </div>
    )
}
