import { Link, useNavigate } from "react-router-dom"

function NextThreeLessons({nextLessons}){
    const formatter = new Intl.NumberFormat('default', {style: 'currency', currency: 'GBP'});
    const nav = useNavigate()
    return(
        <>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Your next lessons</h3>
            <div className="min-h-0 overflow-y-auto space-y-2">
            {nextLessons.map(({ clientlink, client_links, lessontime, price, title, lessonid }) => (
                <div
                key={lessonid}
                onClick={() => nav(`/student/${clientlink}/lesson/${lessonid}`)}
                className="cursor-pointer rounded-lg border border-gray-100 hover:border-blue-200 hover:bg-blue-50 px-3 py-2"
                >
                <div className="flex justify-between">
                    <div>
                    <p className="font-medium text-gray-800">{client_links.description}</p>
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
export default NextThreeLessons;