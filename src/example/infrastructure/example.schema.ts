import { EntitySchema } from 'typeorm'
import { Example } from '../domain/example.entity'
import { APP_MODULES } from 'src/common/app-constants'
import BaseSchema from 'src/db/infrastructure/typeorm-base.schema'

const SessionsSchema = new EntitySchema<Example>({
  name: APP_MODULES.EXAMPLE,
  tableName: APP_MODULES.EXAMPLE,
  columns: {
    ...BaseSchema,
    foo: {
      type: String,
    },
  },
})

export default SessionsSchema
