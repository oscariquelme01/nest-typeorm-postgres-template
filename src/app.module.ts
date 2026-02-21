import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'

import { ExampleModule } from './example/example.module'
import { DATABASE_CONFIG } from './db/infrastructure/typeorm-config'

@Module({
  imports: [ExampleModule, TypeOrmModule.forRoot(DATABASE_CONFIG)],
})
export class AppModule {}
