import Image from 'next/image'
import React from 'react'
import { Button } from '../ui/button'

type Props = {}

const NavBar = (props: Props) => {
  return (
    <nav className='flex items-center justify-between p-6 px-14'>
        <div className='flex items-center gap-3'>
            <Image
                src="/Vector.png"
                width={40}
                height={40}
                alt='Logo'
            />
            <h1 className='text-3xl'>BotBuzz</h1>
        </div>
        <section className='p-2 px-10 border rounded-[30px] border-gray-500'>
            <Button variant="ghost">FAQ</Button>
            <Button variant="ghost">Pricing</Button>
            <Button variant="ghost">Sign in</Button>
        </section>
        <Button variant="primary">Get Started</Button>
    </nav>
  )
}

export default NavBar