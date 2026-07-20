import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { RemoveFromCart } from '../redux/CartSlice';

export const Cart = () => {
  const state = useSelector((state) => state)
  const dispatch = useDispatch();
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-xl p-6">
        <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
          Shopping Cart
        </h1>

        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-blue-500 text-white">
              <th className="p-3 border">ID</th>
              <th className="p-3 border">Product Name</th>
              <th className="p-3 border">Price</th>
              <th className="p-3 border">Quantity</th>
            </tr>
          </thead>

          <tbody>
            {state.cart.cart.map((s) => (
              <tr
                key={s.id}
                className="text-center hover:bg-gray-100 transition"
              >
                <td className="border p-3">{s.id}</td>
                <td className="border p-3">{s.name}</td>
                <td className="border p-3 font-semibold text-green-600">
                  ₹{s.price}
                </td>
                <td className="border p-3 font-semibold text-green-600">
                  {s.Quantity}
                </td>
                 <td className="px-6 py-4">
                                                        <button onClick={() => { dispatch(RemoveFromCart(s)) }} className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition cursor-pointer">
                                                            Remove Item
                                                        </button>
                                                    </td>
              </tr>
            ))}
          </tbody>
        </table>

        {state.cart.cart.length === 0 && (
          <p className="text-center text-gray-500 mt-6">
            Your cart is empty.
          </p>
        )}
      </div>
    </div>
  )
}