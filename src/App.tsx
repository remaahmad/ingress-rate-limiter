import { useState } from 'react';
import './App.css';
import type { ServerNode } from './types';

function App() {
  const MAX_TOKENS = 10;

  const [tokens, setTokens] = useState(MAX_TOKENS);
  const [totalRequests, setTotalRequests] = useState(0);
  const [blockedRequests, setBlockedRequests] = useState(0);
  const [currentServer, setCurrentServer] = useState(0);

  const [servers, setServers] = useState<ServerNode[]>([
    { id: 'Replica A', requests: 12, status: 'online' },
    { id: 'Replica B', requests: 8, status: 'online' },
    { id: 'Replica C', requests: 5, status: 'online' },
  ]);

  const sendRequest = () => {
    if (tokens === 0) {
      setBlockedRequests(prev => prev + 1);
      return;
    }

    const nextServers = [...servers];

    nextServers[currentServer].requests += 1;

    setServers(nextServers);

    setCurrentServer((currentServer + 1) % servers.length);

    setTokens(prev => prev - 1);
    setTotalRequests(prev => prev + 1);
  };

  const refillBucket = () => {
    setTokens(MAX_TOKENS);
  };

  const tokenPercentage = (tokens / MAX_TOKENS) * 100;

  return (
    <div className="container">
      <h1>Ingress Rate Limiter Dashboard</h1>

      <div className="dashboard">

        <div className="card">
          <h2>Gateway Metrics</h2>

          <p>Total Requests: {totalRequests}</p>
          <p>Blocked Requests: {blockedRequests}</p>
          <p>Throughput: {totalRequests} req/s</p>

          <div className="status online">
            Gateway Status: ONLINE
          </div>

          <h3>Remaining Tokens</h3>

          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${tokenPercentage}%` }}
            />
          </div>

          <p>
            {tokens}/{MAX_TOKENS}
          </p>

          <button onClick={sendRequest}>
            Send Request
          </button>

          <button
            className="reset-btn"
            onClick={refillBucket}
          >
            Refill Bucket
          </button>

          {tokens === 0 && (
            <div className="alert">
              HTTP 429 - Too Many Requests
            </div>
          )}
        </div>

        <div className="card">
          <h2>Replica Servers</h2>

          <table>
            <thead>
              <tr>
                <th>Server</th>
                <th>Requests</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {servers.map(server => (
                <tr key={server.id}>
                  <td>{server.id}</td>
                  <td>{server.requests}</td>
                  <td>{server.status}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <p className="routing">
            Routing Algorithm: Round Robin
          </p>
        </div>

      </div>
    </div>
  );
}

export default App;