import {authenticate} from '@loopback/authentication';
import {
  repository,
} from '@loopback/repository';
import {
  get,
  getModelSchemaRef,
  param,
} from '@loopback/rest';
import {
  Commands,
  Locks,
} from '../models';
import {CommandsRepository} from '../repositories';

@authenticate('jwt')
export class CommandsLocksController {
  constructor(
    @repository(CommandsRepository)
    public commandsRepository: CommandsRepository,
  ) { }

  @get('/commands/{id}/locks', {
    responses: {
      '200': {
        description: 'Locks belonging to Commands',
        content: {
          'application/json': {
            schema: getModelSchemaRef(Locks),
          },
        },
      },
    },
  })
  async getLocks(
    @param.path.number('id') id: typeof Commands.prototype.id,
  ): Promise<Locks> {
    return this.commandsRepository.locks(id);
  }
}
