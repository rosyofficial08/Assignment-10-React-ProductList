import React from 'react'
import { navLinks } from '../data/navbarData'



function Navbar() {


    return (
        <nav className='bg-slate-800 text-white p-4 shadow-md fixed-top'>
            <div className='max-w-6xl mx-auto flex justify-between items-center'>

                <h1 className='text-2xl font-bold'><span className='text-3xl'>🛒</span>SmartKart</h1>
                <div>
                    <input type='text' placeholder='type your product' className='border-1 w-60 p-1 mt-2'></input>
                    <button className='hover:text-blue-600 p-2'>Search</button>
                </div>

                <ul className='flex gap-4'>

                    {
                        navLinks.map(data => (
                            <li key={data.id}>
                                <a href='' className='hover:text-blue-600'>{data.name}</a>
                            </li>
                        ))
                    }

                   

                </ul>
            </div>
        </nav>

    )
}

export default Navbar