declare module "cors" {
  import type { RequestHandler } from "express";

  type CorsOptions = {
    origin?: boolean | string | RegExp | Array<string | RegExp>;
    methods?: string | string[];
    allowedHeaders?: string | string[];
  };

  function cors(options?: CorsOptions): RequestHandler;
  export default cors;
}

declare module "better-sqlite3" {
  namespace Database {
    type Statement = {
      get(...params: unknown[]): unknown;
      all(...params: unknown[]): unknown[];
      run(...params: unknown[]): { changes: number; lastInsertRowid: number | bigint };
    };
  }

  class Database {
    constructor(filename: string);
    prepare(sql: string): Database.Statement;
    exec(sql: string): this;
    pragma(source: string): unknown;
    close(): void;
  }

  export = Database;
}
