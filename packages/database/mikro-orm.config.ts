//working on the database schema and connection with mikro-orm
import * as entities from './src/entities/base-entitiy';
import {SupabaseConfig} from './src/config/supabase.config';
import {Migrator} from '@mikro-orm/migrations';
import {defineConfig, PostgreSqlDriver} from '@mikro-orm/postgresql'

const config = new SupabaseConfig();

export const getMikroORMConfig = () => {
    return defineConfig({
        driver: PostgreSqlDriver,
        clientUrl: config.getConnectionString(),

        driverOptions:{
            connection:{
                ssl: config.isProduction() ? { rejectUnauthorized: false } : false,
            },
        },

        entities: Object.values(entities),
        extensions: [Migrator], 

        migrations: {
      path: './dist/migrations',
      pathTs: './migrations',
      transactional: true,
      disableForeignKeys: false,
    },

    pool: {
        min: config.dbMinPool(),
        max: config.dbMaxPool(),
    },

    debug: !config.isProduction(),

    })
    

}

export default getMikroORMConfig();