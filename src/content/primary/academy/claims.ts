// Claim registry: key lesson facts and the evidence behind them (see CONTENT_SOURCES.md).
import type { Claim } from '../../../core/types';
import { READ5_CLAIMS } from './read5src';
import { MATH5_CLAIMS } from './math5src';
import { MATH6_CLAIMS } from './math6src';
import { PED6_CLAIMS } from './ped6src';
import { RU5_CLAIMS } from './ru5src';
import { UZ5_CLAIMS } from './uz5src';
import { PED5_CLAIMS } from './ped5src';
import { PSY5_CLAIMS } from './psy5src';

export const CLAIMS: Claim[] = [...READ5_CLAIMS, ...MATH5_CLAIMS, ...RU5_CLAIMS, ...UZ5_CLAIMS, ...PED5_CLAIMS, ...PSY5_CLAIMS, ...MATH6_CLAIMS, ...PED6_CLAIMS];
