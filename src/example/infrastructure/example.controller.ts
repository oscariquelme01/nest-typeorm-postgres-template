import { Body, Controller, Post } from '@nestjs/common'
import { ExampleUseCase } from '../application/example.use-case'
import type { ExampleDTO } from '../domain/example-provider.interface'

@Controller('example')
export class ExampleController {
  constructor(private readonly exampleUseCase: ExampleUseCase) {}

  @Post('')
  example(@Body() body: ExampleDTO) {
    return this.exampleUseCase.execute(body)
  }
}
