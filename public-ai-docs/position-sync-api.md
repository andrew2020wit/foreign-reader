# Position sync API

A guide for AI agents that create a server of position sync for [Foreign Reader](https://andrew2020wit.github.io/foreign-reader/), a web
application for reading books in a foreign language.

The app has no server of its own: everything is kept in the browser. Position sync is optional and off by default. With it, a user who reads the same book on
several devices continues from the furthest place. The user needs their own server, and it has **only one endpoint**.

The client in the app: [sync-position.service.ts](../sync-service/sync-position.service.ts), the class `SyncPositionService`. The sync works only
when it is turned on in the settings and the server URL is not empty.

## Request

```http
GET {server URL}/api/book/position?bookId=1731143343145&position=120
```

| Parameter | Type | Description |
| --- | --- | --- |
| `bookId` | String | The id of the book, URL-encoded. Often a number, but it can be any text |
| `position` | Integer, 0 or more | The current paragraph on this device: its `id` in the [book](json-book-format.md), which is also its index |

- The request has no body, no own headers, no cookies and no authorization.
- `{server URL}` is what the user has entered in the settings. The app only adds the path to it.

## Response

Status `200` and JSON:

```json
{ "blockId": 150 }
```

`blockId` is the furthest known position of this book, a number. It is never less than `position` from the request.

With any other status, or without a connection, the user sees the message "The position could not be synced" and goes on reading.

## What the server does

It keeps one number for each `bookId`, the furthest position:

1. Find the saved position of `bookId`.
2. If it is bigger than `position`, return the saved one and change nothing.
3. Otherwise, also when the book is new, save `position` and return it.

| Saved | Request | Saved after it | Response |
| --- | --- | --- | --- |
| nothing | `position=120` | 120 | `{ "blockId": 120 }` |
| 120 | `position=150` | 150 | `{ "blockId": 150 }` |
| 150 | `position=40` | 150 | `{ "blockId": 150 }` |

So this `GET` changes data. It is safe to repeat it, but its response must not be cached.

The comparison and the saving must be one atomic operation if requests can run in parallel. In SQL it is one statement, for example in SQLite:

```sql
INSERT INTO positions (book_id, position) VALUES (?, ?)
ON CONFLICT (book_id) DO UPDATE SET position = MAX(position, excluded.position)
RETURNING position;
```

## What the app does

- It sends the request only when the user presses the sync button or the key `5` on the page of a book, and when they add or remove a bookmark. There are no requests
  while scrolling or when a book is opened.
- It shows the received position in a message. If `blockId` is missing, is not a whole number or is not a paragraph of the book, the app shows an error
  and stays at the same paragraph.
- If `blockId` is bigger than the sent position and than the current one, the book goes to this paragraph. Otherwise it stays: the app never moves back.

## Requirements for the server

- **CORS is necessary**: the app is on another site. Send `Access-Control-Allow-Origin: https://andrew2020wit.github.io` (without a path and a slash
  at the end) or `*`, also with errors.
- **HTTPS is necessary** for a server on another computer: the app is opened by HTTPS, and browsers block its requests to `http://` addresses.
  `http://localhost` is an exception in Chrome and Firefox, but not in every browser, so do not rely on it in Safari. A phone cannot reach the `localhost` of a computer.
- Send `Content-Type: application/json` and `Cache-Control: no-store`.
- Answer `OPTIONS` too. The request is a simple one and does not need it, but a browser can ask for permission before a request to a local network.
- Check the parameters: `bookId` is not empty and has a reasonable length, `position` is an integer, 0 or more. Answer `400` if they are wrong.
- Keep the data in a file or a database, so that it stays after a restart.

### Access

The app cannot send a password or a token. If the server is open to the Internet, add a long random part to its address and refuse all other paths:

- Server URL in the settings: `https://sync.example.com/k3v9x7q2m8`
- The app requests: `https://sync.example.com/k3v9x7q2m8/api/book/position?bookId=…&position=…`

With different random parts one server can also keep positions of several users: then the key of a record is the user and `bookId`.

### Good to know

- The saved position never becomes smaller. To read a book again from the beginning, its record must be deleted on the server. The app has no request for that, so
  tell the user how to do it, or make a command or a page.
- **The id of a book must be the same on all devices.** A book from a `.txt`, `.epub` or `.fb2` file gets a new id at each import. The user must
  import it on one device, export it to a `.book.json` file and import this file on the others.
- If a book is edited so that its paragraphs get other numbers, the old position points to another place.

## Example

A complete server for Node.js without other packages. Positions are kept in a JSON file. Save as `sync-server.mjs` and run `node sync-server.mjs`:

```js
import { existsSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';

const port = Number(process.env.PORT ?? 3003);
const host = process.env.HOST ?? '127.0.0.1';
const secretPath = process.env.SECRET_PATH ?? ''; // for example `/k3v9x7q2m8`
const dataFile = process.env.DATA_FILE ?? 'positions.json';
const allowedOrigin = process.env.ALLOWED_ORIGIN ?? 'https://andrew2020wit.github.io';
const maxBookIdLength = 500;

const positions = new Map(existsSync(dataFile) ? Object.entries(JSON.parse(readFileSync(dataFile, 'utf8'))) : []);

// The functions below are synchronous, so two requests cannot change the data at the same time
function savePositions() {
  const temporaryFile = `${dataFile}.tmp`;

  writeFileSync(temporaryFile, JSON.stringify(Object.fromEntries(positions), null, 2));
  renameSync(temporaryFile, dataFile);
}

function syncPosition(bookId, position) {
  const savedPosition = positions.get(bookId);

  if (savedPosition !== undefined && savedPosition >= position) {
    return savedPosition;
  }

  positions.set(bookId, position);
  savePositions();

  return position;
}

function handle(request) {
  const { pathname, searchParams } = new URL(request.url, 'http://localhost');

  if (pathname !== `${secretPath}/api/book/position`) {
    return { status: 404, body: { error: 'Not found' } };
  }

  if (request.method === 'OPTIONS') {
    return { status: 204 };
  }

  if (request.method !== 'GET') {
    return { status: 405, body: { error: 'Only GET is supported' } };
  }

  const bookId = searchParams.get('bookId')?.trim() ?? '';
  const position = searchParams.get('position') ?? '';

  if (!bookId || bookId.length > maxBookIdLength || !/^\d{1,9}$/.test(position)) {
    return { status: 400, body: { error: 'Wrong bookId or position' } };
  }

  return { status: 200, body: { blockId: syncPosition(bookId, Number(position)) } };
}

createServer((request, response) => {
  let result;

  try {
    result = handle(request);
  } catch (error) {
    console.error(error);
    result = { status: 500, body: { error: 'Server error' } };
  }

  response.writeHead(result.status, {
    'Access-Control-Allow-Origin': allowedOrigin,
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Cache-Control': 'no-store',
    'Content-Type': 'application/json',
  });
  response.end(result.body && JSON.stringify(result.body));
}).listen(port, host, () => console.log(`http://${host}:${port}${secretPath}`));
```

It listens only on this computer. For other devices put it behind a server with HTTPS, for example Caddy or nginx.

## Check the server

The position must not go back, so the last command must return 150 again:

```sh
curl -i "http://localhost:3003/api/book/position?bookId=test&position=120"
curl -i "http://localhost:3003/api/book/position?bookId=test&position=150"
curl -i "http://localhost:3003/api/book/position?bookId=test&position=40"
```

The responses must have the header `Access-Control-Allow-Origin`. Delete the record `test` after the check.

## How to connect the app

1. Open Settings, Sync.
2. Turn on "Sync the reading position".
3. Enter "Server URL": **with `http://` or `https://` and without `/api/book/position`**, for example `http://localhost:3003`. An address without the
   protocol is not saved. A slash at the end does not matter.
4. Press "Apply". The page is reloaded.
5. Open a book and press the sync button or `5`. The message "Position: …" means that it works.

Do the same on each device.
