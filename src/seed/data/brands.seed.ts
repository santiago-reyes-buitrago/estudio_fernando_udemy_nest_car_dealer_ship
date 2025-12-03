import {v4 as uuid} from 'uuid';
import {Brand} from "../../brands/entities/brand.entity";

export const brandsSeed: Brand[] = [
    {
        id: uuid(),
        createdAt: new Date().getTime(),
        updatedAt: new Date().getTime(),
        name: 'Volvo'
    },
    {
        id: uuid(),
        createdAt: new Date().getTime(),
        updatedAt: new Date().getTime(),
        name: 'Toyota'
    },
    {
        id: uuid(),
        createdAt: new Date().getTime(),
        updatedAt: new Date().getTime(),
        name: 'Honda'
    },
    {
        id: uuid(),
        createdAt: new Date().getTime(),
        updatedAt: new Date().getTime(),
        name: 'Tesla'
    },

]