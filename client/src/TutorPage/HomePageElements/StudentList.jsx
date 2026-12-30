import { Link} from "react-router-dom"
import { Plus } from 'lucide-react'
import { useState } from 'react'

import Modal from '../../Modal'
import AddStudent from '../addstudent'

function StudentList({allStudents}){
    const formatter = new Intl.NumberFormat('default', {style: 'currency', currency: 'GBP'});
    const [addStudentOpen, setAddStudentOpen] = useState(false)

    return(
        <>
            <button
              onClick={() => setAddStudentOpen(true)}
              className="w-full flex items-center justify-center gap-1 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 rounded-lg shadow-sm mb-3"
            >
              <Plus size={16} /> Add a student
            </button>

            <div className="flex-1 min-h-0 overflow-y-auto">
              <ul className="space-y-2">
                {allStudents.map(({ clientlink, description, default_price, start }) => (
                  <li key={clientlink} className="rounded-lg hover:bg-gray-50 border border-gray-100 p-3 transition-colors">
                    <Link to={`../student/${clientlink}`}>
                      <h2 className="font-medium text-gray-800">{description}</h2>
                      <div className="flex justify-between text-xs text-gray-500 mt-1">
                        <span>Default: {formatter.format(default_price)}</span>
                        <span>Since {(new Date(start).toUTCString().slice(5, -13))}</span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <Modal open={addStudentOpen} onClose={() => setAddStudentOpen(false)} className='w-screen max-w-md mx-4 p-6 bg-white rounded-lg shadow-lg'>
                <AddStudent />
            </Modal>
        </>
    )

}
export default StudentList;