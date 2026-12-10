import assert from 'node:assert/strict';
import { after, test } from 'node:test';
import { promisify } from 'util';
import * as cheerio from 'cheerio';
import handler from 'serve-handler';
import http from 'http';
import supertest from 'supertest';

const uri = process.env.URI;
function isValidUri(value) {
  return /^https?:\/\//.test(value);
}

export const testRedirects = isValidUri(uri);
let server;
after(() => server && server.close());

function _uri(_server) {
  return `http://localhost:${_server.address().port}`;
}

/**
 * This file works in 2 modes.
 * For unit tests, it starts a local server on a free port
 * and returns the URI for testing. The server gets stopped at the end of the
 * test suite.
 *
 * For integration testing a running instance
 * (could be local, stage, production), set the environment variable URI
 * to the base URI the tests should hit, and that will be used instead.
 */
async function getUri() {
  /* istanbul ignore if */
  if (isValidUri(uri)) {
    return uri;
  }
  if (server) {
    return _uri(server);
  }
  // process.chdir(`${__dirname}/../public`);
  // @TODO: port __dirname
  process.chdir(`public`);
  server = http.createServer(handler);
  const listen = promisify(server.listen.bind(server));
  await listen();
  return _uri(server);
}

export async function request() {
  const baseUri = await getUri();
  return supertest(baseUri);
}

export function testUri(
  uriPath,
  { description = "", selectors = [], match = [], code = 200 } = {}
) {
  test(description || uriPath, async () => {
    const req = await request();
    const res = await req.get(uriPath).expect(code);
    if (res.headers["content-type"].includes("text/html")) {
      const $ = cheerio.load(res.text);
      selectors.forEach(selector => {
        assert.ok(
          $(selector).length > 0,
          `Path ${uriPath} missing selector ${selector}`
        );
      });
    }

    match.forEach(_match => {
      assert.ok(
        res.text.includes(_match),
        `Path ${uriPath} missing text ${_match}`
      );
    });
  });
}
