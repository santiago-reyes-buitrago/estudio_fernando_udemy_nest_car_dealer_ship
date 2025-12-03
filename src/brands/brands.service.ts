import {Injectable, NotFoundException} from '@nestjs/common';
import {CreateBrandDto} from './dto/create-brand.dto';
import {UpdateBrandDto} from './dto/update-brand.dto';
import {Brand} from "./entities/brand.entity";
import {v4 as uuid} from 'uuid';

@Injectable()
export class BrandsService {
    private brands: Brand[] = [
        // {
        // id: uuid(),
        // name: 'Toyota',
        // createdAt: new Date().getTime(),
        // updatedAt: new Date().getTime()
        // }
    ];

    create(createBrandDto: CreateBrandDto) {
        const brand = {id: uuid(),createdAt: new Date().getTime(),
            updatedAt: new Date().getTime(), ...createBrandDto
        };
        this.brands.push(brand);
        return brand;
    }

    findAll() {
        if (!this.brands.length) throw new NotFoundException(`Brands not found`);
        return this.brands;
    }

    findOne(id: string) {
        const brand = this.brands.find(brand => brand.id === id);
        if (!brand) throw new NotFoundException(`Brand with id ${id} not found`);
        return brand;
    }

    update(id: string, updateBrandDto: UpdateBrandDto) {
        let brand = this.findOne(id);
        const index = this.brands.findIndex(brand => brand.id === id);
        brand = {...brand, ...updateBrandDto, updatedAt: new Date().getTime()};
        this.brands[index] = brand;

        return brand;
    }

    remove(id: string) {
        const brand = this.findOne(id);
        this.brands = this.brands.filter(brand => brand.id !== id);
        return brand;
    }

    fillBrandsWithSeed(brandSeed: Brand[]){
        this.brands = brandSeed;
        console.log(`Brands filled with seed successfully`)
    }
}
