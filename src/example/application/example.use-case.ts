import { Injectable, Inject, Logger } from '@nestjs/common'
import {
  EXAMPLE_PROVIDER,
  type ExampleDTO,
  type IExampleProvider,
} from '../domain/example-provider.interface'

@Injectable()
export class ExampleUseCase {
  private readonly logger = new Logger(ExampleUseCase.name)

  constructor(
    @Inject(EXAMPLE_PROVIDER)
    private readonly exampleProvider: IExampleProvider
  ) {}

  execute(dto: ExampleDTO) {
    this.logger.log('Example use case log')
    this.exampleProvider.makeRequest<{foo: string}>('/', 'GET', { foo: dto.foo })

    return { success: true, dto: dto }
  }
}
