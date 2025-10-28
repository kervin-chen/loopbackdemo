import {inject, Getter} from '@loopback/core';
import {DefaultCrudRepository, repository, BelongsToAccessor} from '@loopback/repository';
import {Lb4DemoDataSource} from '../datasources';
import {Commands, CommandsRelations, Locks} from '../models';
import {LocksRepository} from './locks.repository';

export class CommandsRepository extends DefaultCrudRepository<
  Commands,
  typeof Commands.prototype.id,
  CommandsRelations
> {

  public readonly locks: BelongsToAccessor<Locks, typeof Commands.prototype.id>;

  constructor(
    @inject('datasources.lb4demo') dataSource: Lb4DemoDataSource, @repository.getter('LocksRepository') protected locksRepositoryGetter: Getter<LocksRepository>,
  ) {
    super(Commands, dataSource);
    this.locks = this.createBelongsToAccessorFor('locks', locksRepositoryGetter,);
    this.registerInclusionResolver('locks', this.locks.inclusionResolver);
  }
}
