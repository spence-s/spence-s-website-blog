import {config} from '@kosmic/config';
import {KosmicDB} from '@kosmic/db';
import type {DB as Database} from './generated.ts';

export const {db, pool, dialect} = new KosmicDB<Database>({
  poolConfig: config.db?.pg,
});
