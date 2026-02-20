import React from 'react'
import groupImg from '../../assets/Img/groupImage.png'
import { Button } from '../ui/button'
import { ArrowRight } from 'lucide-react'

export default function CTASection() {
  return (
    <section className='flex items-center justify-between gap-20 pt-10 mb-20' >

        <img src={groupImg} alt="group img" />

        <div className='flex flex-col items-start gap-8' >
            <h3 className='text-4xl font-medium'>Become a Co-op Coordinator</h3>
            <p className='text-2xl text-gray-600 ' >Join our growing KTA+ community by becoming a Co-op Coordinator. Help organize local learning groups, connect families with shared goals, and create meaningful educational experiences rooted in faith, collaboration, and growth.</p>
            <Button className="py-6 px-8! cursor-pointer" >Learn More & Apply <ArrowRight/></Button>
        </div>


    </section>
  )
}
