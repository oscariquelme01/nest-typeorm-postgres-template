import { Module } from '@nestjs/common'
import { ExampleUseCase } from './application/example.use-case'
import { ExampleAdapater } from './infrastructure/example.adapter'
import { ExampleController } from './infrastructure/example.controller'
import { EXAMPLE_PROVIDER } from './domain/example-provider.interface'

@Module({
  controllers: [ExampleController],
  providers: [
    {
      provide: EXAMPLE_PROVIDER,
      useClass: ExampleAdapater,
    },
    ExampleUseCase,
  ],
})
export class ExampleModule {}
