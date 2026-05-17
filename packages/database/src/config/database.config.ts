export interface DatabaseConfig{
    getConnectionString(): string,
    isProduction(): boolean,
    dbMaxPool(): number,
    dbMinPool(): number
}