'use client'

import { MoreVertical, X } from 'lucide-react'
import React, { useState } from 'react'

type Props = {
    products: any[]
}

const ProductsGRid = ({ products }: Props) => {
    const [toggle, setToggle] = useState(false)
    return (
        <div className='min-h-screen bg-white'>
            <header className='sticky top-0 z-10 bg-white'>
                <div className='container mx-auto px-4 py-4 flex justify-between items-center'>
                    <button className='p-2' onClick={() => setToggle(!toggle)}>
                        {toggle ? (
                            <X className='h-6 w-6 font-bold' />
                        ) : (<MoreVertical className='h-6 w-6' />
                        )}
                        <span className='sr-only'></span>
                    </button>
                </div>
            </header>
        </div>

    )
}

export default ProductsGRid