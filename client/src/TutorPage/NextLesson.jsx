import { useState, useEffect } from 'react'
import axios from 'axios'
import { Loader } from 'lucide-react';


function NextLesson({default_price, clientlink, current_time, onAdd}){
    // 604800000 is number of milliseconds in a week
    const [time, setTime] = useState(()=>(new Date(((new Date(current_time)).getTime()+604800000)).toISOString().slice(0,16)))
    // update with default price
    const [price, setPrice] = useState(default_price)
    const [paid, setPaid] = useState(false)
    const [title, setTitle] = useState('')
    const [complete, setComplete] = useState(false)
    const [loadingOpen, setLoadingOpen] = useState(false)
    const formatter = new Intl.NumberFormat('default', {style: 'currency', currency: 'GBP'});

    async function handleSubmit(event){
        event.preventDefault();
        setLoadingOpen(true)
        axios.post(`/api/addlesson`,
        {newLesson:
            {"lessontime": time,
            "title": title,
            "price": price,
            "paid": paid,
            "clientlink": clientlink,
            "complete": false}}).then(res=> 
            {if (res.status == 200){
                console.log("added")
                onAdd({lessonid: res.data.lessonID, lessontime: time, price: price, title: title, paid: paid, complete: complete})
            }
            
            }).catch(err =>
            {
                console.log("unsuccesful entry attempt");
            }
            );
    }

    return(
        <div className='w-screen px-2 m-2'>
            <div className="flex flex-col">
            <p className='justify-center h-min w-full text-white text-2xl bg-blue-600 rounded-xl text-left border-black p-4 mb-4'>New Lesson:</p>
            <form onSubmit={handleSubmit} className='px-4'>

                <div className="flex flex-col gap-4 pt-4">
                    <input 
                        className = "w-full text-4xl md:text-6xl h-auto font-semibold bg-white border border-gray-300 bg-white"
                        name ="title"
                        placeholder = "Title for the new session"
                        maxLength="127"
                        value = {title}
                        onChange = {e =>{
                            setTitle(e.target.value);
                            }}
                        ></input> 

                    

                        <div className="flex flex-col md:flex-row pt-4 gap-4">
                        <div className='flex md:w-1/3'>
                            <div className='w-full flex flex-col'>
                                <span className='text-left'>Lesson Date and Time</span>
                                <input 
                                name ="date"
                                className="rounded-md border border-gray-400 bg-white"
                                placeholder = "session date YYYY-MM-DD"
                                type="datetime-local"
                                value = {time}
                                onChange = {(e) => {
                                    setTime(e.target.value);
                                    }}/>

                            </div>
                        </div>
                        <div className='flex md:w-1/3'>
                            <div className='flex flex-col'>
                                <span className='text-left'>Lesson Price</span>
                                <div className='flex flex-row w-full'>
                                    <span className='text-xl mr-1'>£</span>
                                    <input 
                                    name ="price"
                                    className="rounded-md border border-gray-400 bg-white w-fit"
                                    placeholder = "price"
                                    value = {price}
                                    onChange = {(e) => {
                                        if(!isNaN(e.target.value)){
                                            setPrice(e.target.value);
                                            }
                                        else{
                                            alert("price has to be a number only")
                                        }    
                                    }}/>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

                    <div className="flex flex-row gap-4 py-4 mb-10">
                        <label className={`flex-1 flex items-center justify-center gap-2 rounded-lg font-medium cursor-pointer border transition-colors p-5 text-xl ${paid ? 'bg-green-100 border-green-300 text-green-800' : 'bg-gray-200 text-gray-500'}`}>
                            paid?
                            <input name ="paid"
                                type="checkbox"
                                checked = {paid}
                                onChange = {e => {
                                    setPaid(!paid);
                                    }}
                            />
                        </label>

                    </div>
            <div className=''></div>
            <button className="bg-blue-600 w-5/6 text-white text-xl ml-5">
              Add this lesson!
            </button>
          </form>
          
        </div>
    </div>
    )
    

}
export default NextLesson;