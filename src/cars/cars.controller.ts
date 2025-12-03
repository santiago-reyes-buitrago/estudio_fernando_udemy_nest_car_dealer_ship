import {Body, Controller, Delete, Get, Param, ParseUUIDPipe, Patch, Post} from '@nestjs/common';
import {CarsService} from './cars.service';
import {CreateCarDto} from './dto/create-car.dto';
import {UpdateCarDto} from './dto/update-car.dto';

@Controller('cars')
export class CarsController {

    constructor(
        private readonly cars: CarsService
    ) {
    }

    @Get()
    getAllCars() {
        return this.cars.findAll();
    }

    @Get(':id')
    getFindCarByID(@Param('id', ParseUUIDPipe) id: string) {
        return {car: this.cars.findById(id)};
    }

    @Post()
    postCar(@Body() createCarDto: CreateCarDto) {
        return this.cars.create(createCarDto);
    }

    @Patch(':id')
    patchCar(@Param('id', ParseUUIDPipe) id: string, @Body() updateCarDto: UpdateCarDto) {
        return this.cars.update(id, updateCarDto);
    }

    @Delete(':id')
    deleteCar(@Param('id', ParseUUIDPipe) id: string) {
        return this.cars.destroy(id);
    }

}
