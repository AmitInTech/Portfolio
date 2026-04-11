import React from 'react'
import './Education.css'
import { RiGraduationCapFill } from "react-icons/ri";
import { BsFillSuitcaseLgFill } from "react-icons/bs";



const Education = () => {

    const Card= (props) => {
        return(
            <div className='card design'>
                <div className='flex gap-1 border-btn p-bottom-1'>
                    <div className='icon-container green-inverse'>
                        {props.icon}
                    </div>
                    <h3>{props.title}</h3>
                </div>
                <div className='mt-2'>
                  {props.item.map(education =>{
                    return(
                        <div className='flex between mt-2 key={education.id}'>
                            <div>
                                <span className='sub-text'>{education.institute}</span>
                                <p>{education.field}</p>
                            </div>
                            <div className='list'>{education.Date}</div>
                        </div>
                    )
                  })}
                </div>

             </div>
        )
    }
    
  return (
    <section>
         <div className=" wrapper p-block-9 border-btn">
            <div className='text-center'>
                 <span className="sub-text overlay-text middle" datatype="Education & Work">Education & Work</span>
            <h2> My <span className='green-text'> Academic &<br/> Professional </span> Journey</h2>
            </div>
           <div className='flex gap-5 mt-5'> 
               <Card item= {education} title="Education" icon={<RiGraduationCapFill />}/>
               <Card item= {addEducation} title="Additional Educational" icon={< RiGraduationCapFill/>
}/>
            </div>

         </div>
    </section>
  )
}

export default Education




const education=[
    {
        id:1,
        institute: 'Chhtrapati Shahuji Maharaj University',
        field:'BCA',
        Date: '2020- 2023'
    },

    {
        id:2,
        institute: 'Dev Samaj Vidya Niketan Sr. Sec. School',
        field:'12th',
        Date: '2019-2020'
    },

    {
        id:3,
        institute: 'Dev Samaj Vidya Niketan Sr. Sec. School',
        field:'10th',
        Date: '2017-2018'
    }


]

const addEducation= [
    {
        id:1,
        institute: 'Ducat institute',
        field:'Java FullStack',
        Date: '2022-2023'
    },

    {
        id:2,
        institute: 'Prepration',
        field:'Government Exams',
        Date: '2023-2025'
    },
]