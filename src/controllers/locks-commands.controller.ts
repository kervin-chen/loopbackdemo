import {authenticate} from '@loopback/authentication';
import {
  Count,
  CountSchema,
  Filter,
  repository,
  Where,
} from '@loopback/repository';
import {
  del,
  get,
  getModelSchemaRef,
  getWhereSchemaFor,
  param,
  patch,
  post,
  requestBody,
} from '@loopback/rest';
import {
  Commands,
  Locks,
} from '../models';
import {LocksRepository} from '../repositories';

@authenticate('jwt')
export class LocksCommandsController {
  constructor(
    @repository(LocksRepository) protected locksRepository: LocksRepository,
  ) { }

  @get('/locks/{id}/commands', {
    responses: {
      '200': {
        description: 'Array of Locks has many Commands',
        content: {
          'application/json': {
            schema: {type: 'array', items: getModelSchemaRef(Commands)},
          },
        },
      },
    },
  })
  async find(
    @param.path.number('id') id: number,
    @param.query.object('filter') filter?: Filter<Commands>,
  ): Promise<Commands[]> {
    return this.locksRepository.commands(id).find(filter);
  }

  @post('/locks/{id}/commands', {
    responses: {
      '200': {
        description: 'Locks model instance',
        content: {'application/json': {schema: getModelSchemaRef(Commands)}},
      },
    },
  })
  async create(
    @param.path.number('id') id: typeof Locks.prototype.id,
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Commands, {
            title: 'NewCommandsInLocks',
            exclude: ['id'],
            optional: ['locksId']
          }),
        },
      },
    }) commands: Omit<Commands, 'id'>,
  ): Promise<Commands> {
    return this.locksRepository.commands(id).create(commands);
  }

  @patch('/locks/{id}/commands', {
    responses: {
      '200': {
        description: 'Locks.Commands PATCH success count',
        content: {'application/json': {schema: CountSchema}},
      },
    },
  })
  async patch(
    @param.path.number('id') id: number,
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Commands, {partial: true}),
        },
      },
    })
    commands: Partial<Commands>,
    @param.query.object('where', getWhereSchemaFor(Commands)) where?: Where<Commands>,
  ): Promise<Count> {
    return this.locksRepository.commands(id).patch(commands, where);
  }

  @del('/locks/{id}/commands', {
    responses: {
      '200': {
        description: 'Locks.Commands DELETE success count',
        content: {'application/json': {schema: CountSchema}},
      },
    },
  })
  async delete(
    @param.path.number('id') id: number,
    @param.query.object('where', getWhereSchemaFor(Commands)) where?: Where<Commands>,
  ): Promise<Count> {
    return this.locksRepository.commands(id).delete(where);
  }
}
