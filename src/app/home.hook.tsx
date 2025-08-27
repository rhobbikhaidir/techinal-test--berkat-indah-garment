import { ListRoadMapItem } from '@/model/types';

const useHome = () => {
    const listRoadMap: ListRoadMapItem[] = [
        {
            id: 1,
            title: 'Q1',
            description: 'Q1 ipsum dolor sit amet consectetur, adipisicing elit. Quis amet illo, eligendi eos unde exercitationem molestias'
        },
        {
            id: 2,
            title: 'Q2',
            description: 'Q2 ipsum dolor sit amet consectetur, adipisicing elit. Quis amet illo, eligendi eos unde exercitationem molestias'
        },
        {
            id: 3,
            title: 'Q3',
            description: 'Q3 ipsum dolor sit amet consectetur, adipisicing elit. Quis amet illo, eligendi eos unde exercitationem molestias'
        },
        {
            id: 4,
            title: 'Q4',
            description: 'Q4 ipsum dolor sit amet consectetur, adipisicing elit. Quis amet illo, eligendi eos unde exercitationem molestias'
        }
    ]

    return {
        listRoadMap
    }
}

export default useHome