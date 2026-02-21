import { IExampleProvider } from '../domain/example-provider.interface'
import { Injectable } from '@nestjs/common'


@Injectable()
export class ExampleAdapater implements IExampleProvider {
  async makeRequest<T>(
    path: string,
    method: string,
    body: object = {}
  ): Promise<T> {
    const response = await fetch(path, { method: method, body: JSON.stringify(body)})

    // Or whatever generic response you might want!
    return await response.json() as T

  }
}
