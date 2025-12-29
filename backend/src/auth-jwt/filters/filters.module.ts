import { Module, Provider } from '@nestjs/common';
import { APP_FILTER } from '@nestjs/core';
import { ExceptionsFilter } from './exceptions/exceptions.filter';

const ExceptionsFilterCustomProvider: Provider = {
    provide: APP_FILTER,
    useClass: ExceptionsFilter
}

@Module({
    providers: [
        ExceptionsFilterCustomProvider
    ]
})
export class FiltersModule { }
