import { Writable } from 'node:stream';
import { renderToPipeableStream } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { HelmetProvider } from 'react-helmet-async';
import App from './App';

export function render(url) {
  return new Promise((resolve, reject) => {
    const helmetContext = {};
    const chunks = [];

    const writable = new Writable({
      write(chunk, _encoding, callback) {
        chunks.push(Buffer.from(chunk));
        callback();
      },
    });

    writable.on('finish', () => {
      resolve({
        html: Buffer.concat(chunks).toString('utf8'),
        helmet: helmetContext.helmet,
      });
    });

    const { pipe } = renderToPipeableStream(
      <HelmetProvider context={helmetContext}>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </HelmetProvider>,
      {
        onAllReady() {
          pipe(writable);
        },
        onError(error) {
          reject(error);
        },
      }
    );
  });
}
