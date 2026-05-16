import {Property, PrimaryKey} from '@mikro-orm/decorators/es';
import {v4 as uuidv4} from 'uuid';

export abstract class baseEntity{
    @PrimaryKey({type: 'uuid'})
    'id': string = uuidv4();

    @Property({type: 'date'})
    'createdAt': Date = new Date();

    @Property({type: 'date', onUpdate: ()=> new Date()})
    'updatedAt': Date = new Date()
}