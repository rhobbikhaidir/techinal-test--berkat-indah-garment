import { ListRoadMapItem } from '@/model/types';
import React, { useState } from 'react'

const useHome = () => {
    const [active, setActive] = useState<number | null>(1);

    const listRoadMap: ListRoadMapItem[] = [
        {
            id: 1,
            title: 'Q1',
            quarter: 'Q1',
            x: '0',
            y: '30px',
            h: '40',
            subtitle: ' Lorem ipsum dolor sit, amet consectetur adipisicing elit. Molestias sint magnam, enim eum debitis ex eligendi?',
            description: 'Q1 ipsum dolor sit amet consectetur, adipisicing elit. Quis amet illo, eligendi eos unde exercitationem molestias'
        },
        {
            id: 2,
            title: 'Q2',
            quarter: 'Q2',
            x: '140px',
            y: '100px',
            h: '40',
            subtitle: ' Lorem ipsum dolor sit, amet consectetur adipisicing elit. Molestias sint magnam, enim eum debitis ex eligendi?',
            description: 'Q2 ipsum dolor sit amet consectetur, adipisicing elit. Quis amet illo, eligendi eos unde exercitationem molestias'
        },
        {
            id: 3,
            title: 'Q3',
            quarter: 'Q3',
            x: '140px',
            y: '100px',
            h: '50',
            subtitle: ' Lorem ipsum dolor sit, amet consectetur adipisicing elit. Molestias sint magnam, enim eum debitis ex eligendi?',
            description: 'Q3 ipsum dolor sit amet consectetur, adipisicing elit. Quis amet illo, eligendi eos unde exercitationem molestias'
        },
        {
            id: 4,
            title: 'Q4',
            quarter: 'Q4',
            x: '0',
            y: '30px',
            h: '40',
            subtitle: ' Lorem ipsum dolor sit, amet consectetur adipisicing elit. Molestias sint magnam, enim eum debitis ex eligendi?',
            description: 'Q4 ipsum dolor sit amet consectetur, adipisicing elit. Quis amet illo, eligendi eos unde exercitationem molestias'
        }
    ]

    return {
        active,
        setActive,
        listRoadMap
    }
}

export default useHome