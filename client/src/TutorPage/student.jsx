import {BrowserRouter as Router, Link, Route, Routes, useParams} from "react-router-dom"
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase/client';
import axios from 'axios'
import CurrLesson from "./CurrLesson";
import CreateLesson from "./CreateLesson";
import NavBar from "../NavBar";
import UpperDetails from "./UpperDetails";
import { Loader } from 'lucide-react';
import Modal from '../Modal'



function Student(){
    const nav = useNavigate()  
    const [studentDetails, setSD] = useState({})
    const [price, setPrice]=useState("")
    const [lessons, setLessons] = useState([])
    const [currLesson, setCurrLesson] = useState(-1)
    const [loadingOpen, setLoadingOpen] = useState(true)
    const [newLessonDetails, setNewLessonDetails] = useState({})
    const [showLesson, setShowLesson] = useState(false)
    const [showUpper, setShowUpper] = useState(true)
    
    useEffect(()=> {
        if (!gotLessons){
            gotLessons = true;
            getLessons();}
        }, [])

    let params = useParams()
    const clientlink  = params.clientlink;
    const lesson = params.lesson;
    
    let gotLessons = false;

        

    const getLessons = async()=>{
        try{
        await axios.post(
            `/api/studentdetail`, {
                clientlink: clientlink,
                }).then(res =>{
            setSD(res.data.details)
            setPrice(res.data.details.default_price)
            setLessons(res.data.lessons)
            setLoadingOpen(false)
            if (lesson){
                setCurrLesson(lesson);
                setShowLesson(true);}
        })}
        catch{
            console.log("error")
        }
    }

    function updateList(changedLesson){
        const newLessons = []
        for (let lesson of lessons){
            if (lesson.lessonid==changedLesson.lessonid){
                newLessons.push({...lesson, "title": changedLesson.title, "lessontime":changedLesson.lessontime, "paid": changedLesson.paid})
            }
            else{
                newLessons.push(lesson)
            }
        }
        setLessons(newLessons)
    }

    function addIntoList(newLesson){
        const newTime = (new Date(newLesson.lessontime)).getTime()
        const newLessons = []
        var count = 0
        while ((count<lessons.length) && (newTime < (new Date(lessons[count].lessontime).getTime()))){
            newLessons.push(lessons[count++])
        }
        newLessons.push(newLesson)
        while(count<lessons.length){
            newLessons.push(lessons[count++])
        }
        setLessons(newLessons)
        setNewLessonDetails(newLesson)
        setCurrLesson(newLesson.lessonid)
        setShowLesson(true)
    }

    function removeFromLessons(lessonID){
        const newLessons = lessons.filter((lesson)=>{return(lesson.lessonid!=lessonID)})
        setLessons(newLessons)
        setCurrLesson(-1)
    }

    function LessonArea(currLesson){
        if (currLesson==-1){
            return(
                <>
                    <button onClick={() => setShowLesson(false)} className="md:hidden p-3 text-blue-600">
                        ← Back to lessons
                    </button>
                    <CreateLesson 
                        default_price={studentDetails.default_price} 
                        clientlink={clientlink} 
                        onAdd={(newLesson)=>{addIntoList(newLesson)}}
                    />
                </>
            )
        
        }
        else if (currLesson==-2){
            return(
                <>
                        <h2>Total Number of Lessons : {lessons.length}</h2>
                        <h2>Unpaid Lessons: {lessons.filter((lesson)=>(!lesson.paid)).length}</h2>
                        <table className="w-full text-sm text-left rtl:text-right text-body">
                            <thead className="border-b">
                                <th>lessontime</th>
                                <th>title</th>
                                <th>price</th>
                                <th>lessonid</th>
                            </thead>
                            <tbody>
                                {lessons.filter((lesson)=>(!lesson.paid)).map(({ lessontime, title, price, lessonid }) =>(
                                <tr onClick={() => {setCurrLesson(lessonid); setShowLesson(true);}}>
                                    <th>{(new Date(lessontime).toUTCString().slice(0,-7))}</th>
                                    <th>{title}</th>
                                    <th>{price}</th>
                                    <th>{lessonid}</th>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                </>
            )
        }

        else{
                return(
                    <>
                    <button onClick={() => setShowLesson(false)} className="md:hidden p-3 text-blue-600">
                        ← Back to lessons
                    </button>
                    <CurrLesson 
                        lessonID={currLesson} 
                        clientlink={clientlink} 
                        lessons={lessons} 
                        changeLesson={(changedLesson)=>{updateList(changedLesson)}}
                        removeLesson={(lessonID)=>{removeFromLessons(lessonID)}}
                        details = {newLessonDetails}
                        clearDetails={()=>{setNewLessonDetails({})}}
                        default_price={studentDetails.default_price} 
                        onAdd={(newLesson)=>{addIntoList(newLesson)}}
                    />

                    </>
                
                )
            }
    }

    



    return (
        <>
            
            <div id="full-screen" className="h-dvh w-screen flex flex-col overflow-hidden">
                <div onClick={()=>setShowUpper(!showUpper)}>
                    <NavBar userType = "tutor"/>
                </div>
                
                <div id="upper details" className={`${showUpper ? 'shrink-0 max-h-[30dvh] overflow-y-auto w-full bg-blue-600': 'hidden'}`}>
                    <UpperDetails
                                details = {studentDetails}
                                clientlink={clientlink} 
                                title={studentDetails.description} 
                                price = {studentDetails.default_price}
                                start = {new Date(studentDetails.start).toUTCString().slice(0,-13)}
                                setPriceChange = {(new_price)=>{setPrice(new_price);}}
                    />
                    

                </div>
                

                <div className="flex-1 min-h-0 md:h-4/5 h-screen flex bg-gray-50">

                        <div className={`${showLesson ? 'hidden' : 'flex'} md:flex flex-col md:max-w-60 w-full pt-4 px-4`}>
                            <div className={`flex flex-col max-w-1/5 w-full min-h-0 p-4`}>
                                <h2 className="font-semibold">Lessons</h2>
                                <button 
                                    onClick={()=>{setCurrLesson(-1); setShowLesson(true)}}
                                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg shadow-sm mb-3"
                                >
                                    <span className="text-lg">+</span> Add a new lesson
                                </button>
                            </div>
                            <div className="flex-1 min-h-0 overflow-y-auto">
                                {lessons.length===0 ? 
                                    (<p className="text-black text-center">
                                        Add your first lesson!
                                    </p>) 
                                    : 
                                    (
                                        lessons.map(({ lessontime, title, lessonid }) =>(
                                            <div 
                                                onClick={() => {setCurrLesson(lessonid); setShowLesson(true);}} 
                                                key={lessonid}
                                                className={`w-full cursor-pointer rounded-lg border border-gray-300 p-3 my-2 transition-colors
                                                ${currLesson===lessonid ?
                                                    'bg-gray-200'
                                                    :"hover:translate-y-0.5"
                                                }`}>
                                                    <b>{title}</b>
                                                    <p>{(new Date(lessontime).toUTCString().slice(0,-7))}</p>
                                            </div>

                                    )))
                                    
                                    }
                                
                            
                            </div>
                        </div>
                        <div className={`${showLesson ? 'block' : 'hidden'} md:block flex-1 min-w-0 min-h-0 overflow-auto m-3 md:m-5 border`}>
                            {LessonArea(currLesson)}
                        </div>
                </div>
                    
            </div>
            <Modal open={loadingOpen} onClose={()=>{setLoadingOpen(false)}}>
                <h1>Loading</h1>
                <Loader className="animate-bounce" size={300}/>
            </Modal>
            


        </>
    )
}

export default Student;