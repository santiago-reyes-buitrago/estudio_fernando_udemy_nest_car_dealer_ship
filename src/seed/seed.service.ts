import { Injectable } from '@nestjs/common';
import {carsSeed} from "./data/cars.seed";
import {brandsSeed} from "./data/brands.seed";
import {BrandsService} from "../brands/brands.service";
import {CarsService} from "../cars/cars.service";

@Injectable()
export class SeedService {

    constructor(
    private readonly brandsService:BrandsService,
    private readonly carsService:CarsService
    ) {}


    populateDB(){

        this.brandsService.fillBrandsWithSeed(brandsSeed)
        this.carsService.fillCarsWithSeed(carsSeed)
        return `Seed executed successfully`
    }
}
