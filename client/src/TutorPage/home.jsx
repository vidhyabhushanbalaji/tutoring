import { useState, useEffect, useRef } from 'react'


import axios from 'axios'
import { Link, useNavigate } from "react-router-dom"
import NavBar from '../NavBar'
import { supabase } from '../lib/supabase/client';
import { Edit, Save, Calendar1, BanknoteX, BookUser} from 'lucide-react'
import Unpaid from './HomePageElements/Unpaid'
import NextThreeLessons from './HomePageElements/NextThreeLessons'
import StudentList from './HomePageElements/StudentList'
import ThisWeek from './HomePageElements/ThisWeek'




function TutorHome({ data }){
    const nav = useNavigate()
    
    const [allStudents, setStudents] = useState([])
    const [unpaidLessons,setUnpaidLessons] = useState([])
    const [tutorFirstName, setTutorFirstName] =useState("") 
    const [tutorLastName, setTutorLastName] =useState("") 
    const [tutorEmail, setTutorEmail] =useState("") 
    const [editDetails, setEditDetails] = useState(false)
    const [nextLessons, setNextLessons] = useState([])
    const [thisWeek, setThisWeek] = useState([])
    const [mobileChoice, setMobileChoice] = useState("allStudents")
    const formatter = new Intl.NumberFormat('default', {style: 'currency', currency: 'GBP'});
    
    const newChanges = useRef({});
    
    let gotStudents = false;

    const getStudents = async()=>{
        console.log("here")
        console.log(data)
        setStudents(data.students)
        setUnpaidLessons(data.unpaid)
        setTutorFirstName(data.tutor.first_name)
        setTutorLastName(data.tutor.last_name)
        setTutorEmail(data.tutor.email)
        setNextLessons(data.next3)
        setThisWeek(data.thisWeek)
    }
    

    useEffect(()=> {
        if (!gotStudents){
            gotStudents = true;
            getStudents();}
    }, [])

    async function updateUser(){
        if (Object.keys(newChanges.current).length!= 0){
            axios.post(
              `/api/users/updateuser`,
                {
                "changes": newChanges.current})
                .then()
        newChanges.current= {};
    }
    }

    async function setLessonPaid(lessonID){
            await axios.post(
                `/api/updatelesson`,
                {"lessonid": lessonID,
                "changes": {paid:true}}
            ).then(res=> 
            {if (res.status == 200){
              alert(' I did it ')
            }
            }).catch(err =>
            {
                console.log("unsuccesful update attempt")
            }
            );
        };
    

    return(
          <div className="h-screen w-screen flex flex-col bg-gray-50 overflow-hidden">
              <NavBar />
          
          <div className='h-1/10'>
              <div className="pr-5 h-full w-full flex flex-row bg-blue-600 pb-2">
                  <div className="pl-4 pr-10 flex flex-col text-left h-full w-2/3">
                      <h1 className='text 2xl text-white' >Hi {tutorFirstName}!</h1>
                      <h3 className='text-white w-full min-w-fit'>Welcome to the tutor homepage!</h3>
                      
                  </div>

              
                  <div className="w-1/3 pl-2 flex flex-col text-left h-full pr-5 text-black overflow-y-auto overflow-x-auto">

                          
                      

                      {editDetails ? 
                          <>
                              <div className='flex flex-row justify-between text-left mt-1'>
                                  <h2 className='text-white'>Your Details:</h2>
                                  <button className='bg-green-300' onClick={()=>{updateUser(); setEditDetails(!editDetails)}}>
                                      <Save />
                                  </button>
                              </div>
                              
                              <input
                                  placeholder='First Name'
                                  value={tutorFirstName}
                                  onChange = {e => {
                                      setTutorFirstName(e.target.value)
                                      newChanges.current["first_name"]=e.target.value}}
                                  className='h-min text-medium m-px w-full rounded-md px-2 py-1 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-white dark:text-white'
                              />
                              
                              <input
                                  placeholder='Last Name'
                                  value={tutorLastName}
                                  onChange = {e => {
                                      setTutorLastName(e.target.value)
                                      newChanges.current["last_name"]=e.target.value}}
                                  className='text-medium m-px w-full rounded-md px-2 py-1 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-white dark:text-white'
                              />

                          </>

                        
                      : 
                          <>
                              <div className='hidden md:flex flex-row justify-between text-left mt-1'>
                                  <h2 className=' text-gray-100'>Your Details:</h2>
                                  <button onClick={()=>setEditDetails(!editDetails)} className='content-end'>
                                      <Edit />
                                  </button>
                              </div>
                              <h3 className='hidden md:flex text-white'>First Name: {tutorFirstName}</h3>
                              <h3 className=' hidden md:flex text-white'>Last Name: {tutorLastName}</h3>
                              
                          </>    
                      }
                      <h3 className='hidden md:flex text-white'>Email: {tutorEmail}</h3>
                      <p className='hidden md:flex pt-1 text-xs text-white'>Parents can see this when they view a linked student's page</p>

                  </div>

                  

              </div>
          </div>
        

        <div className="hidden md:flex flex-1 min-h-0 flex flex-row gap-4 md:p-4">

          <div className="flex flex-col w-1/3 h-full min-h-0 bg-white rounded-xl shadow-sm p-4">
            <StudentList allStudents={allStudents}/>
          </div>

          <div className="w-2/3 h-full min-h-0 flex flex-col gap-4">
          
          <div className='flex flex-row h-2/3'>
            
            <div className={`w-1/2 h-full rounded-xl bg-white mr-4 p-4`}>
                <ThisWeek thisWeek={thisWeek}/>
            </div>

            <div className={`flex flex-col w-1/2 h-full min-h-0 bg-white rounded-xl shadow-sm p-4`}>
              <NextThreeLessons nextLessons={nextLessons}/>
            </div>
          </div>

            <div className="h-1/3 min-h-0 bg-white rounded-xl shadow-sm p-4 hidden md:flex flex-col">
              <Unpaid unpaidLessons={unpaidLessons}/>
            </div>
          </div>
        </div>

        <div className='flex flex-col md:hidden w-screen'>
          
            <div className={`${(mobileChoice=="currentLessons") ? 'flex flex-col m-2' : 'hidden'}`}>
              <div className=''>
                    <NextThreeLessons nextLessons={nextLessons} className="mb-3"/>
              </div>
              <hr className=''/>
              <div className='pt overflow-y-auto'>
                  <ThisWeek thisWeek={thisWeek}/>
              </div>
            </div>

            <div className={`${(mobileChoice=="allStudents") ? 'flex flex-col m-2 overflow-y-auto' : 'hidden'}`}>
              <StudentList allStudents={allStudents}/>
            </div>

            <div className={`${(mobileChoice=="unpaid") ? 'flex flex-col m-2 overflow-y-auto' : 'hidden'}`}>
              <Unpaid unpaidLessons={unpaidLessons}/>
            </div>

            <div className='fixed bottom-0 left-0 right-0 flex flex-row justify-around border-t bg-blue-600 p-2'>
              <button 
                className ="bg-white border-none text-black content-end"
                onClick = {()=>setMobileChoice("currentLessons")}><Calendar1 /></button>
              <button 
                className ="bg-white border-none text-black content-end"
                onClick = {()=>setMobileChoice("allStudents")}><BookUser /></button>
              <button 
                className ="bg-white border-none text-black content-end"
                onClick = {()=>setMobileChoice("unpaid")}><BanknoteX /></button>
    
            </div>



        </div>


        <div>
          
        </div>

        
      </div>

    )
}

export default TutorHome;