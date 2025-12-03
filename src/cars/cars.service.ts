import {BadRequestException, Injectable, NotFoundException} from '@nestjs/common';
import {Car} from './car.interface';
import {v4 as uuid} from 'uuid';
import {CreateCarDto} from './dto/create-car.dto';
import {UpdateCarDto} from './dto/update-car.dto';

@Injectable()
export class CarsService {
    private cars: Car[] = [
        // {
        //     id: uuid(),
        //     brand: 'Toyota',
        //     model: 'Corolla'
        // },
        // {
        //     id: uuid(),
        //     brand: 'Honda',
        //     model: 'Civic'
        // },
        // {
        //     id: uuid(),
        //     brand: 'Jeep',
        //     model: 'Cheroki'
        // }
    ];

    findAll() {
        return this.cars;
    }

    findById(id: string) {
        const car = this.cars.find(car => car.id === id);
        if (!car)
            throw new NotFoundException(`Car with id ${id} not found`);
        return car;
    }

    create(createCarDto: CreateCarDto) {
        this.cars.push({
            id: uuid(), ...createCarDto
        });
        return createCarDto;
    }

    update(id: string, updateCarDto: UpdateCarDto) {
        let carDB = this.findById(id);
        this.cars = this.cars.map(car => {
                if (car.id === id) {
                    carDB = {...carDB, ...updateCarDto, id,}
                    return carDB;
                }
                return car;
            }
        );
        return carDB;
    }

    destroy(id: string) {
        const carDB = this.findById(id);
        this.cars.splice(this.cars.findIndex(car => car === carDB), 1);
        return;
    }

    fillCarsWithSeed(carsSeed: Car[]){
        this.cars = carsSeed;
        console.log(`Cars filled with seed successfully`)
    }

}
