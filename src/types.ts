export interface ServerNode {
  id: string;
  requests: number;
  status: 'online' | 'offline';
}

export interface GatewayMetrics {
  totalRequests: number;
  blockedRequests: number;
  remainingTokens: number;
  throughput: number;
}