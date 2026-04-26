interface LogEntry {
  timestamp: string;
  level: 'info' | 'warn' | 'error';
  message: string;
  metadata?: Record<string, unknown>;
}

class Logger {
  private formatLog(level: LogEntry['level'], message: string, metadata?: Record<string, unknown>): LogEntry {
    return {
      timestamp: new Date().toISOString(),
      level,
      message,
      metadata
    };
  }

  info(message: string, metadata?: Record<string, unknown>): void {
    const logEntry = this.formatLog('info', message, metadata);
    console.log(JSON.stringify(logEntry));
  }

  warn(message: string, metadata?: Record<string, unknown>): void {
    const logEntry = this.formatLog('warn', message, metadata);
    console.warn(JSON.stringify(logEntry));
  }

  error(message: string, metadata?: Record<string, unknown>): void {
    const logEntry = this.formatLog('error', message, metadata);
    console.error(JSON.stringify(logEntry));
  }
}

// Export singleton instance
export const logger = new Logger();
