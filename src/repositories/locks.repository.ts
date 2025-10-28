import {inject, Getter} from '@loopback/core';
import {DefaultCrudRepository, repository, HasManyRepositoryFactory} from '@loopback/repository';
import {Lb4DemoDataSource} from '../datasources';
import {Locks, LocksRelations, Commands} from '../models';
import {CommandsRepository} from './commands.repository';

export class LocksRepository extends DefaultCrudRepository<
  Locks,
  typeof Locks.prototype.id,
  LocksRelations
> {

  public readonly commands: HasManyRepositoryFactory<Commands, typeof Locks.prototype.id>;

  constructor(
    @inject('datasources.lb4demo') dataSource: Lb4DemoDataSource, @repository.getter('CommandsRepository') protected commandsRepositoryGetter: Getter<CommandsRepository>,
  ) {
    super(Locks, dataSource);
    this.commands = this.createHasManyRepositoryFactoryFor('commands', commandsRepositoryGetter,);
    this.registerInclusionResolver('commands', this.commands.inclusionResolver);
  }
}
