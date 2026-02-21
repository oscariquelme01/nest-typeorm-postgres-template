export interface ExampleDTO {
  foo: string
  bar: string
}

export interface IExampleProvider {
  makeRequest<T>(path: string, method: string, body: object): Promise<T>
}

export const EXAMPLE_PROVIDER = 'EXAMPLE_PROVIDER'
