import { useNavigate } from "react-router-dom"

function Unpaid({unpaidLessons}){
    const formatter = new Intl.NumberFormat('default', {style: 'currency', currency: 'GBP'});
    const nav = useNavigate()
    return(
        <>
            <div className="flex flex-row justify-between items-center mb-2 shrink-0">
                <h3 className="text-sm font-semibold text-gray-800">Unpaid lessons (only complete shown): {unpaidLessons.length}</h3>
                <h3 className="text-sm font-semibold text-red-600">
                    Total unpaid: {formatter.format(unpaidLessons.reduce((acc, cur) => cur.price + acc, 0))}
                </h3>
            </div>
            <div className="flex-1 min-h-0 overflow-y-auto">
            <table className="w-full text-sm text-left">
                <thead className="border-b border-gray-200 text-xs text-gray-500 uppercase bg-white">
                <tr>
                    <th className="py-1 font-medium">Client</th>
                    <th className="py-1 font-medium">Lesson</th>
                    <th className="py-1 font-medium">Time</th>
                    <th className="py-1 font-medium text-right">Price</th>
                </tr>
                </thead>
                <tbody>
                {unpaidLessons.map(({ clientlink, client_links, lessontime, price, title, lessonid }) => (
                    <tr
                    key={lessonid}
                    onClick={() => nav(`/student/${clientlink}/lesson/${lessonid}`)}
                    className="cursor-pointer hover:bg-red-50 border-b border-gray-50"
                    >
                    <td className="py-2 text-gray-700">{client_links.description}</td>
                    <td className="py-2 text-gray-700">{title}</td>
                    <td className="py-2 text-gray-500">{(new Date(lessontime).toUTCString().slice(0, -7))}</td>
                    <td className="py-2 text-right font-medium text-red-600">{formatter.format(price)}</td>
                    </tr>
                ))}
                </tbody>
            </table>
            </div>
        </>
    )
}
export default Unpaid;