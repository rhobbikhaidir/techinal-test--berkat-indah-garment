import { ListRoadMapItem } from "@/model/types";
import { useState } from "react";

function MobileQuarter({ list }: { list: ListRoadMapItem[]; }) {
    const [year, setYear] = useState('2025');
    const [active, setActive] = useState<number | null>(1);
    const findQuarter = (item: ListRoadMapItem) => {
        let formatClass = 'left-[120px] -top-[30px]'
        switch (item.title) {
            case 'Q2':
                formatClass = 'left-[200px] top-[100px]'
                break;
            case 'Q3':
                formatClass = 'right-[200px] top-[100px]'
                break;
            case 'Q4':
                formatClass = 'right-[120px] -top-[30px]'
                break;
            default:
        }
        return formatClass;
    }

    return (
        <div className="flex flex-col items-center  w-[720px] h-[720px] pt-20">
            <h1 className=" text-xl font-bold px-5">Drx</h1>
            <h1 className=" text-xl font-bold px-5">RoadMap</h1>

            <select value={year} onChange={(e) => setYear(e.target.value)} className="mt-2 border rounded px-2 py-1">
                <option value="2024">2024</option>
                <option value="2025">2025</option>
            </select>
            <div className=" relative flex flex-col items-center min-h-full min-w-full">
                {list.map((item) => (
                    <div className={` absolute flex flex-col items-center w-[200px] ${findQuarter(item)}`} key={item.id}>
                        <div className={`poly-mobile cursor-pointer flex items-center justify-center font-bold ${item.id === active ? 'bg-gray-300' : 'bg-gray-100'}` } onClick={() => setActive(item.id)} >
                            {item.title}
                        </div>
                       {item.id === active && <div className={`w-[2px] h-30 bg-gray-500 `} />}
                        {item.id === active &&
                            <div className="flex flex-col items-center">
                                <h1 className="font-semibold">{item.title}</h1>
                                <h1 className="text-sm text-center">{item.description}</h1>
                            </div>}
                    </div>
                ))}
            </div>
        </div>
    )
}


export default MobileQuarter;