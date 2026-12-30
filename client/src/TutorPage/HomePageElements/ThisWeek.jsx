import { Link, useNavigate } from "react-router-dom"

function ThisWeek({thisWeek}){
    const formatter = new Intl.NumberFormat('default', {style: 'currency', currency: 'GBP'});
    const nav = useNavigate()

    return(
        <>
            <h3 className="text-lg font-semibold text-gray-800">This Week</h3>
            <span className='text-xs font-semibold'>Total this week: {formatter.format(thisWeek.reduce((acc, cur) => cur.price + acc, 0))} <br></br>(including unpaid and incomplete lessons)</span>
            <div className="min-h-0 h-4/5 overflow-y-auto space-y-2">
            {thisWeek.map(({ clientlink, client_links, lessontime, price, title, lessonid }) => (
                <div
                key={lessonid}
                onClick={() => nav(`/student/${clientlink}/lesson/${lessonid}`)}
                className="cursor-pointer rounded-lg border border-gray-100 hover:border-blue-200 hover:bg-blue-50 px-3 py-2"
                >
                <div className="flex justify-between">
                    <div>
                    <p className="text-gray-800">{client_links.description}</p>
                    <p className="text-sm text-gray-500">{title}</p>
                    </div>
                    <span className="text-sm font-medium text-gray-700">{formatter.format(price)}</span>
                </div>
                <p className="text-xs text-gray-400 mt-1">
                    {(new Date(lessontime).toUTCString().slice(0, -7))}
                </p>
                </div>
            ))}
            </div>
        </>
    )

}
export default ThisWeek;