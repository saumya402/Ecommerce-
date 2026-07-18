import axios from 'axios';
import React from 'react'

export const UserOrders = () => {
  const getItems = async()=>{
    const token = localStorage.getItem("token");
    const res =  await axios.get("https://node5.onrender.com/item",{
      headers : {
        "Authorization" : `Bearer ${token}`
      }
    })
  }
  return (
    <div>
        <h1>User Orders</h1>
    </div>
  )
}
