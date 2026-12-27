import { hostname } from 'node:os'
import {Pool} from 'pg'

const config = {
  user: "postgres",
  password: "Claymore",
  host: "localhost",
  port: 5000,
  database: "tododb"
}

export const pool = new Pool(config)

/*
  Transforms, 'postgres://DBuser:secret@DBHost:#####/myDB', into
  config = {
    user: 'DBuser',
    password: 'secret',
    host: 'DBHost',
    port: '#####',
    database: 'myDB',
    ssl: true
  }
*/