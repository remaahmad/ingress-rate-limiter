# Ingress Rate Limiter

A React + TypeScript simulation of an API Gateway Ingress Rate Limiter based on a Token Bucket algorithm.

## Features

* Token Bucket Rate Limiting
* HTTP 429 (Too Many Requests) Simulation
* Gateway Metrics Dashboard
* Request Distribution Across Replica Servers
* Throughput Monitoring
* Token Refill Mechanism

## Technologies Used

* React
* TypeScript
* Vite

## How It Works

1. Each incoming request consumes one token.
2. Requests are distributed across replica servers.
3. When tokens reach zero, additional requests are blocked.
4. Blocked requests receive an HTTP 429 response.
5. The bucket can be refilled using the Refill Bucket button.

## Dashboard Metrics

* Total Requests
* Blocked Requests
* Throughput
* Remaining Tokens
* Gateway Status
* Replica Server Statistics

## Project Purpose

This project simulates an API Gateway Ingress Rate Limiter used in distributed systems to protect backend services from traffic spikes and excessive requests.
