import {belongsTo, Entity, model, property} from '@loopback/repository';
import {Locks} from './locks.model';

@model()
export class Commands extends Entity {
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
  command: string;

  @property({
    type: 'string',
    required: true,
  })
  commandCode: string;

  @property({
    type: 'object',
  })
  response?: object;

  @belongsTo(() => Locks, {keyFrom: 'lockId', keyTo: 'id'})
  locksId: number;

  constructor(data?: Partial<Commands>) {
    super(data);
  }
}

export interface CommandsRelations {
  // describe navigational properties here
}

export type CommandsWithRelations = Commands & CommandsRelations;
