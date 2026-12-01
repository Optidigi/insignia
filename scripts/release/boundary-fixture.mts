// Synthetic HTTP boundary objects; no network.
import { EventEmitter } from 'node:events';
import type { IncomingHttpHeaders } from 'node:http';
export class SyntheticOwnerResponse extends EventEmitter {
  statusCode = 200;
  headers: IncomingHttpHeaders = { 'content-type': 'application/json' };
  complete = true;
  destroy() {}
}
export class SyntheticOwnerRequest extends EventEmitter {
  end: (bytes: Buffer) => unknown = () => {};
  destroy() {}
}
