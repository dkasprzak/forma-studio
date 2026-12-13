// Local stand-in for the Claude API. Records request bodies and never
// connects to the internet. Markers in the answers select the response.
import { createServer } from 'node:http';

const port = Number(process.argv[2]);
const requests = [];

const brief = {
  brief: 'Odpowiedź z lokalnego serwera testowego. <b>To nie jest HTML</b>',
  needs: ['Potrzeba z modelu'],
  topics: ['Temat z modelu'],
  documents: ['Dokument z modelu'],
  nextSteps: ['Krok z modelu'],
};

function send(response, status, body) {
  response.writeHead(status, { 'Content-Type': 'application/json' });
  response.end(JSON.stringify(body));
}

createServer(async (request, response) => {
  if (request.method === 'GET') return send(response, 200, requests);

  let text = '';
  for await (const chunk of request) text += chunk;
  requests.push(JSON.parse(text));

  if (text.includes('SCENARIUSZ-BLAD')) {
    const error = { type: 'api_error', message: 'Simulated failure' };
    return send(response, 500, { type: 'error', error });
  }
  const refused = text.includes('SCENARIUSZ-ODMOWA');
  return send(response, 200, {
    id: 'msg_test',
    type: 'message',
    role: 'assistant',
    model: 'claude-opus-5-5',
    content: refused ? [] : [{ type: 'text', text: JSON.stringify(brief) }],
    stop_reason: refused ? 'refusal' : 'end_turn',
    stop_sequence: null,
    usage: { input_tokens: 1, output_tokens: 1 },
  });
}).listen(port, '127.0.0.1');
