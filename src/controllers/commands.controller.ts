import {authenticate} from '@loopback/authentication';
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
import {Commands} from '../models';
import {CommandsRepository} from '../repositories';

type FilterWithoutOrder<T extends object> = Omit<Filter<T>, 'order'>;

@authenticate('jwt')
export class CommandsController {
  constructor(
    @repository(CommandsRepository)
    public commandsRepository : CommandsRepository,
  ) {}

  @post('/commands')
  @response(200, {
    description: 'Commands model instance',
    content: {'application/json': {schema: getModelSchemaRef(Commands)}},
  })
  async create(
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Commands, {
            title: 'NewCommands',
            exclude: ['id'],
          }),
        },
      },
    })
    commands: Omit<Commands, 'id'>,
  ): Promise<Commands> {
    return this.commandsRepository.create(commands);
  }

  @get('/commands/count')
  @response(200, {
    description: 'Commands model count',
    content: {'application/json': {schema: CountSchema}},
  })
  async count(
    @param.where(Commands) where?: Where<Commands>,
  ): Promise<Count> {
    return this.commandsRepository.count(where);
  }

  @get('/commands')
  @response(200, {
    description: 'Array of Commands model instances',
    content: {
      'application/json': {
        schema: {
          type: 'array',
          items: getModelSchemaRef(Commands, {includeRelations: true}),
        },
      },
    },
  })
  async find(
    @param.filter(Commands, {exclude: ['order']}) filter?: FilterWithoutOrder<Commands>,
  ): Promise<Commands[]> {
    return this.commandsRepository.find(filter);
  }

  @patch('/commands')
  @response(200, {
    description: 'Commands PATCH success count',
    content: {'application/json': {schema: CountSchema}},
  })
  async updateAll(
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Commands, {partial: true}),
        },
      },
    })
    commands: Commands,
    @param.where(Commands) where?: Where<Commands>,
  ): Promise<Count> {
    return this.commandsRepository.updateAll(commands, where);
  }

  @get('/commands/{id}')
  @response(200, {
    description: 'Commands model instance',
    content: {
      'application/json': {
        schema: getModelSchemaRef(Commands, {includeRelations: true}),
      },
    },
  })
  async findById(
    @param.path.number('id') id: number,
    @param.filter(Commands, {exclude: 'where'}) filter?: FilterExcludingWhere<Commands>
  ): Promise<Commands> {
    return this.commandsRepository.findById(id, filter);
  }

  @patch('/commands/{id}')
  @response(204, {
    description: 'Commands PATCH success',
  })
  async updateById(
    @param.path.number('id') id: number,
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Commands, {partial: true}),
        },
      },
    })
    commands: Commands,
  ): Promise<void> {
    await this.commandsRepository.updateById(id, commands);
  }

  @put('/commands/{id}')
  @response(204, {
    description: 'Commands PUT success',
  })
  async replaceById(
    @param.path.number('id') id: number,
    @requestBody() commands: Commands,
  ): Promise<void> {
    await this.commandsRepository.replaceById(id, commands);
  }

  @del('/commands/{id}')
  @response(204, {
    description: 'Commands DELETE success',
  })
  async deleteById(@param.path.number('id') id: number): Promise<void> {
    await this.commandsRepository.deleteById(id);
  }
}
