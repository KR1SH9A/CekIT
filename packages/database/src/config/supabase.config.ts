import {DatabaseConfig} from './database.config.ts';

export class SupabaseConfig implements DatabaseConfig{

    public getConnectionString(): string{
        const url = process.env.DBCONN_STRING;
        if(!url){
            throw new Error("The DB String is missing, error from supabaseconfig.");
        }
        return url;
     }

     public isProduction(): boolean{
        return process.env.NODE_ENV === 'production';
     }

     public dbMaxPool(): number{
        const maxPool = process.env.DB_MAXPOOL;
        if(!maxPool || maxPool<1){
            throw new Error("invalid max pool configuration, error from supabaseconfig");
        }
        return Number(maxPool || 20);
     }

      public dbMinPool(): number{
        const minPool = process.env.DB_MINPOOL;
        if(!minPool || minPool<1){
            throw new Error("invalid min pool configuration, error from supabaseconfig");
        }
        return Number(process.env.DB_MINPOOL || 1);
     }

}