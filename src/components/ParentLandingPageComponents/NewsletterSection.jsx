import React from 'react'
import { Button } from '../ui/button'

export default function NewsletterSection() {
  return (
    <section className='bg-secondary/50 flex flex-col items-center rounded-2xl py-30 justify-center text-center' >
        <p className='font-medium text-lg' >Get the latest news, resources, and program updates straight to yur inbox.</p>
        <div className='flex mt-8 items-center gap-4'>
            <input type="text" placeholder='Enter your email' className='py-3 px-3 focus:outline-none  w-96 border border-primary rounded-md placeholder:text-stone-500 bg-white text-primary ' />
            <Button className="px-6! cursor-pointer py-6" >
                Subscribe
            </Button>
        </div>
    </section>
  )
}
