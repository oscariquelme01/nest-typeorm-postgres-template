import { TypeORMBaseRepository } from 'src/db/infrastructure/typeorm-base.repository'
import { Example } from '../domain/example.entity'
import { ExamplesRepository } from '../domain/example.repository.interface'

export class TypeORMSessionsRepository
  extends TypeORMBaseRepository<Example>
  implements ExamplesRepository {}
