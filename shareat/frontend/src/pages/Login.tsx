import React from 'react'
import { useForm } from 'react-hook-form'
import axios from 'axios'

export default function Login(){
  const { register, handleSubmit } = useForm()
  const onSubmit = async (data:any) => {
    try {
      const res = await axios.post(import.meta.env.VITE_API_URL + '/auth/login', data)
      console.log(res.data)
    } catch (err){ console.error(err) }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
      <form onSubmit={handleSubmit(onSubmit)} className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4 text-green-700">Login</h2>
        <input {...register('email')} placeholder="Email" className="w-full p-2 border rounded mb-2" />
        <input {...register('password')} type="password" placeholder="Password" className="w-full p-2 border rounded mb-4" />
        <button className="w-full bg-green-600 text-white p-2 rounded">Sign in</button>
      </form>
    </div>
  )
}
