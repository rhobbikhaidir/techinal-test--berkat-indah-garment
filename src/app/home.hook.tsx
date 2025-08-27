import { ListRoadMapItem } from '@/model/types';
import React, { useState } from 'react'

const useHome = () => {
    const [active, setActive] = useState<number | null>(1);

    const listRoadMap: ListRoadMapItem[] = [
        {
            id: 1,
            title: 'Q1',
            subtitle: ' Lorem ipsum dolor sit, amet consectetur adipisicing elit. Molestias sint magnam, enim eum debitis ex eligendi?',
            description: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quis amet illo, eligendi eos unde exercitationem molestias rem, ipsam, aperiam recusandae impedit vero tenetur. Odio, illum. Laudantium, repellat. Est, excepturi ratione!'
        },
        {
            id: 2,
            title: 'Q2',
            subtitle: ' Lorem ipsum dolor sit, amet consectetur adipisicing elit. Molestias sint magnam, enim eum debitis ex eligendi?',
            description: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quis amet illo, eligendi eos unde exercitationem molestias rem, ipsam, aperiam recusandae impedit vero tenetur. Odio, illum. Laudantium, repellat. Est, excepturi ratione!'
        },
        {
            id: 3,
            title: 'Q3',
            subtitle: ' Lorem ipsum dolor sit, amet consectetur adipisicing elit. Molestias sint magnam, enim eum debitis ex eligendi?',
            description: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quis amet illo, eligendi eos unde exercitationem molestias rem, ipsam, aperiam recusandae impedit vero tenetur. Odio, illum. Laudantium, repellat. Est, excepturi ratione!'
        },
        {
            id: 4,
            title: 'Q4',
            subtitle: ' Lorem ipsum dolor sit, amet consectetur adipisicing elit. Molestias sint magnam, enim eum debitis ex eligendi?',
            description: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quis amet illo, eligendi eos unde exercitationem molestias rem, ipsam, aperiam recusandae impedit vero tenetur. Odio, illum. Laudantium, repellat. Est, excepturi ratione!'
        }
    ]

    return {
        active,
        setActive,
        listRoadMap
    }
}

export default useHome