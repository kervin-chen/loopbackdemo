import {Entity, hasMany, model, property} from '@loopback/repository';
import {Commands} from './commands.model';

@model()
export class Locks extends Entity {
  @property({
    type: 'number',
    id: true,
    generated: true,
  })
  id?: number;

  @property({
    type: 'string',
    required: true,
  })
  lockMac: string;

  @property({
    type: 'string',
    required: true,
  })
  devicetype: string;

  @property({
    type: 'object',
  })
  info?: object;

  @hasMany(() => Commands, {keyTo: 'lockId'})
  commands: Commands[];

  constructor(data?: Partial<Locks>) {
    super(data);
  }
}

export interface LocksRelations {
  // describe navigational properties here
}

export type LocksWithRelations = Locks & LocksRelations;
