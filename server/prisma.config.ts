import {
	defineConfig as ormConfig,
	postgres18,
	postgresDriver
} from '@prisma/orm-postgres/config'
import dotenv from 'dotenv'
import { expand } from 'dotenv-expand'
import { definePrismaConfig } from 'prisma/config'

expand(dotenv.config())

export default definePrismaConfig({
	skills: {
		agents: ['claude', 'cursor', 'agents', 'devin']
	},
	orm: ormConfig({
		contract: {
			path: './src/prisma/contract.prisma',
			requiredCapabilities: [...postgres18, ...postgresDriver]
		},
		db: {
			connection: process.env['POSTGRES_URI']!
		}
	})
})
