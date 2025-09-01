import React from 'react'
import Menu from '../components/menu/Menu'
import Bannar from '../components/bannar/Bannar'
import Work from '../components/work/Work'
import Hadar from '../components/hedar/Hadar'
import Ourwork from '../components/ourwork/Ourwork'
import Features from '../components/features/Features'
import Testimonials from '../components/testimonials/Testimonials'
import Faq from '../components/faq/Faq'
import Contac from '../components/contac/Contac'
import Blog from '../components/blog/Blog'


function Home() {
  return (
   <>
     <Menu/>
     <Bannar/>
     <Work/>
     <Hadar/>
     <Ourwork/>
     <Features/>
     <Testimonials/>
     <Faq/>
     <Contac/>
     <Blog/>
   </>
  )
}

export default Home