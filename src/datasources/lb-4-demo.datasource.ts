import {inject, lifeCycleObserver, LifeCycleObserver} from '@loopback/core';
import {juggler} from '@loopback/repository';

const config = {
  name: 'lb4demo',
  connector: 'postgresql',
  url: '',
  host: 'localhost',
  port: 5432,
  user: process.env.DB_USER ?? 'postgres',
  password: process.env.DB_PASSWORD ?? 'postgres@123',
  database: 'lb4demo'
};

// Observe application's life cycle to disconnect the datasource when
// application is stopped. This allows the application to be shut down
// gracefully. The `stop()` method is inherited from `juggler.DataSource`.
// Learn more at https://loopback.io/doc/en/lb4/Life-cycle.html
@lifeCycleObserver('datasource')
export class Lb4DemoDataSource extends juggler.DataSource
  implements LifeCycleObserver {
  static dataSourceName = 'lb4demo';
  static readonly defaultConfig = config;

  constructor(
    @inject('datasources.config.lb4demo', {optional: true})
    dsConfig: object = config,
  ) {
    super(dsConfig);
  }
}
