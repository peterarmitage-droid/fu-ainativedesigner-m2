import type { Payload } from '../types';
import high from './high_confidence.json';
import low from './low_confidence.json';
import none from './no_result.json';
import error from './error.json';
import approval from './awaiting_approval.json';

export const fixtures = {
  high_confidence: high as Payload,
  low_confidence: low as Payload,
  no_result: none as Payload,
  error: error as Payload,
  awaiting_approval: approval as Payload,
};
