import React from 'react'
import "./Plans.css"
import { FaArrowRight } from "react-icons/fa";
import { FaCheck } from "react-icons/fa";



const Plans = () => {

     const renderPlansData = plansData.map(plan => {
        return(
            <div className='card' key={plan.id}>
                 <div className='bg-header flex between'>
                    <div>
                        <strong>{plan.title}</strong>
                        <h5 className='mt-1'>
                            {plan.price}
                            <small>/{plan.unit}</small>
                        </h5>
                    </div>
                    <a href="#" className='icon-container black-inverse rotating self-start'><FaArrowRight /></a>
                     </div>
                     <ul>
                         {plan.features.map(list=>{
                            return(
                                <li className='feature flex gap-1 mt-1'
                                 style={{opacity:list.included ? 1: 0.1}} key={list.id}>
                                    <span className='check'>{<FaCheck />}</span>
                                    {list.label}
                                </li>
                            )
                         })}
                     </ul>
            </div>
        )
     })

  return (
       <section>
           <div className="wrapper p-block-9">
               <div className='flex between gap-4'>
               <div>
                   <span className='sub-text overlay-text' datatype='Pricing Table'> Pricing Table</span>
                   <h2>
                    My<span className='green-text'> Pricing MOdel</span>
                   </h2>
               </div>
                    <a href="#" className='btn self-end'> Get Started </a>
               </div>
               <div className='flex mt-5 gap-5'>
               {renderPlansData}
                    
               </div>
           </div>
       </section>
  )
}

export default Plans








const plansData=[
    {
        id: 1,
        title: 'Hourly',
        price: '80$',
        unit: 'hour',
        features: [
            {id:1,label: 'lorem', included:true },
            {id:2,label: 'lorem',included:true},
            {id:3,label: 'lorem',included:true},
            {id:4,label: 'lorem',included:true},
            {id:5,label: 'lorem',included:false},
            {id:6,label: 'lorem',included:false},
            {id:7,label: 'lorem',included:false},
            {id:8,label: 'lorem',included:false}
        ]
    },
    {
        id: 2,
        title: 'Monthly',
        price: '240$',
        unit: 'month',
        features: [
            {id:1,label: 'lorem', included:true },
            {id:2,label: 'lorem',included:true},
            {id:3,label: 'lorem',included:true},
            {id:4,label: 'lorem',included:true},
            {id:5,label: 'lorem',included:true},
            {id:6,label: 'lorem',included:true},
            {id:7,label: 'lorem',included:false},
            {id:8,label: 'lorem',included:false}
        ]
    },
    {
        id: 3,
        title: 'yearly',
        price: '500$',
        unit: 'year',
        features: [
            {id:1,label: 'lorem', included:true },
            {id:2,label: 'lorem',included:true},
            {id:3,label: 'lorem',included:true},
            {id:4,label: 'lorem',included:true},
            {id:5,label: 'lorem',included:true},
            {id:6,label: 'lorem',included:true},
            {id:7,label: 'lorem',included:true},
            {id:8,label: 'lorem',included:true}
        ]
    }

]