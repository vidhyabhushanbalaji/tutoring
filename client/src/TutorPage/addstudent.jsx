import { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import axios from 'axios'



function AddStudent(){
    const nav = useNavigate()  
    const [desc, setDesc] = useState('')
    const [price, setPrice] = useState(0.00)


    async function handleSubmit(event){
        event.preventDefault();
        if(desc===""){
            alert("Enter a description for this")
            
        }
        else{
            await axios.post(`/api/users/addclient/`,
                {newStudent:
                    {description: desc, 
                    default_price: price}})
            .then(res=> {
                console.log(res)
                const clientstudentID = res.data.clientlink
                console.log("got id of"+clientstudentID)
                const navlocation = '/student/'+clientstudentID
                console.log(navlocation)
                nav(navlocation)}
            ).catch(err =>
                {console.log("unsuccesful add attempt")
                setDesc("")
                setPrice(0)})
            }
        }

    return(
        <div className='w-[70vw] max-w-md'>
            <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
                <div className='flex flex-col gap-4'>
                <h2 className='text-gray-500 text-2xl font-semibold gap-4'>Add a new tutoring student</h2>
                <input name ="description"
                    placeholder = "Description for your new tutoring client"
                    value = {desc}
                    onChange = {e => setDesc(e.target.value)}
                    className='w-full text-base px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400'/>

                <p className='text-xs gap-4'>Note: you can link a parent to this student in the next page</p>    
                
                <div className='flex flex-col gap-1'>
                    <label className='text-base font-medium text-gray-700'>
                        Default Lesson price:
                    </label>
                </div>
                    <div className="flex items-center border border-gray-300 rounded overflow-hidden focus-within:ring-2 focus-within:ring-blue-400">
                    <span className="px-3 py-2 bg-gray-100 text-gray-600 border-r border-gray-300">£</span>
                    <input name = "price" 
                            placeholder = "Default price for a lesson"
                            value = {price}
                            onChange = {e => {if (!isNaN(e.target.value)){setPrice(e.target.value)}}}
                            className='w-full px-3 py-2 outline-none'
                    />
                    </div>
                </div>

                <br/>            


                <button className='mt-2 w-full py-2 px-4 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded transition-colors'>Add new tutoring role</button>
            </form>
        </div>
    )
}
export default AddStudent;

