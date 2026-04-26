import { NextResponse } from 'next/server';
import { db } from '../../../lib/db';

interface HealthCheckResponse {
  status: 'ok' | 'error';
  timestamp: string;
  database: {
    status: 'connected' | 'disconnected';
    latency: number;
  };
}

export async function GET(): Promise<NextResponse<HealthCheckResponse>> {
  const startTime = Date.now();
  
  try {
    // Simple database connectivity check
    await db.$queryRaw`SELECT 1`;
    
    const latency = Date.now() - startTime;
    
    const response: HealthCheckResponse = {
      status: 'ok',
      timestamp: new Date().toISOString(),
      database: {
        status: 'connected',
        latency
      }
    };
    
    return NextResponse.json(response, { 
      status: 200,
      headers: {
        'Cache-Control': 'no-store, max-age=0',
        'Content-Type': 'application/json'
      }
    });
    
  } catch (error) {
    const latency = Date.now() - startTime;
    
    const response: HealthCheckResponse = {
      status: 'error',
      timestamp: new Date().toISOString(),
      database: {
        status: 'disconnected',
        latency
      }
    };
    
    return NextResponse.json(response, { 
      status: 500,
      headers: {
        'Cache-Control': 'no-store, max-age=0',
        'Content-Type': 'application/json'
      }
    });
  }
}
