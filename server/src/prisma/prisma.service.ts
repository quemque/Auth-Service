import { Inject, Injectable, OnModuleDestroy } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'

import { createDb, type Db } from './db.js'

@Injectable()
export class PrismaService implements OnModuleDestroy {
	readonly db: Db

	constructor(@Inject(ConfigService) config: ConfigService) {
		this.db = createDb(config.getOrThrow<string>('POSTGRES_URI'))
	}

	get orm() {
		return this.db.orm
	}

	async onModuleDestroy() {
		await this.db.close()
	}
}
