import {authenticate} from '@loopback/authentication';
import {inject} from '@loopback/core';
import {
  Count,
  CountSchema,
  Filter,
  FilterExcludingWhere,
  repository,
  Where,
} from '@loopback/repository';
import {
  del,
  get,
  getModelSchemaRef,
  param,
  patch,
  post,
  put,
  requestBody,
  response,
} from '@loopback/rest';
import {SecurityBindings, UserProfile} from '@loopback/security';
import {Locks} from '../models';
import {LocksRepository} from '../repositories';

@authenticate('jwt')
export class LocksController {
  constructor(
    @repository(LocksRepository)
    public locksRepository : LocksRepository,
    @inject(SecurityBindings.USER)
    private currentUserProfile: UserProfile,
  ) {}

  @post('/locks')
  @response(200, {
    description: 'Locks model instance',
    content: {'application/json': {schema: getModelSchemaRef(Locks)}},
  })
  async create(
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Locks, {
            title: 'NewLocks',
            exclude: ['id'],
          }),
        },
      },
    })
    locks: Locks,
  ): Promise<Locks> {
    // Access JWT data
    console.log('Current user:', this.currentUserProfile);
    return this.locksRepository.create(locks);
  }

  @get('/locks/count')
  @response(200, {
    description: 'Locks model count',
    content: {'application/json': {schema: CountSchema}},
  })
  async count(
    @param.where(Locks) where?: Where<Locks>,
  ): Promise<Count> {
    return this.locksRepository.count(where);
  }

  @get('/locks')
  @response(200, {
    description: 'Array of Locks model instances',
    content: {
      'application/json': {
        schema: {
          type: 'array',
          items: getModelSchemaRef(Locks, {includeRelations: true}),
        },
      },
    },
  })
  async find(
    @param.filter(Locks) filter?: Filter<Locks>,
  ): Promise<Locks[]> {
    return this.locksRepository.find(filter);
  }

  @patch('/locks')
  @response(200, {
    description: 'Locks PATCH success count',
    content: {'application/json': {schema: CountSchema}},
  })
  async updateAll(
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Locks, {partial: true}),
        },
      },
    })
    locks: Locks,
    @param.where(Locks) where?: Where<Locks>,
  ): Promise<Count> {
    return this.locksRepository.updateAll(locks, where);
  }

  @authenticate.skip()
  @get('/locks/{id}')
  @response(200, {
    description: 'Locks model instance',
    content: {
      'application/json': {
        schema: getModelSchemaRef(Locks, {includeRelations: true}),
      },
    },
  })
  async findById(
    @param.path.string('id') id: number,
    @param.filter(Locks, {exclude: 'where'}) filter?: FilterExcludingWhere<Locks>
  ): Promise<Locks> {
    return this.locksRepository.findById(id, filter);
  }

  @patch('/locks/{id}')
  @response(204, {
    description: 'Locks PATCH success',
  })
  async updateById(
    @param.path.string('id') id: number,
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Locks, {partial: true}),
        },
      },
    })
    locks: Locks,
  ): Promise<void> {
    await this.locksRepository.updateById(id, locks);
  }

  @put('/locks/{id}')
  @response(204, {
    description: 'Locks PUT success',
  })
  async replaceById(
    @param.path.string('id') id: number,
    @requestBody() locks: Locks,
  ): Promise<void> {
    await this.locksRepository.replaceById(id, locks);
  }

  @del('/locks/{id}')
  @response(204, {
    description: 'Locks DELETE success',
  })
  async deleteById(@param.path.string('id') id: number): Promise<void> {
    await this.locksRepository.deleteById(id);
  }
}
