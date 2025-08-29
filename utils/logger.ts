type LogLevel = 'info' | 'warn' | 'error' | 'debug';

interface LogMessage {
    component: string;
    message: string;
    data?: any;
    error?: Error | unknown;
}

class Logger {
    private static formatMessage({ component, message, data, error }: LogMessage): string {
        const timestamp = new Date().toISOString();
        let logMessage = `[${timestamp}] [${component}] ${message}`;

        if (data) {
            logMessage += ` | Data: ${JSON.stringify(data)}`;
        }

        if (error) {
            const errorMessage = error instanceof Error ? error.message : String(error);
            logMessage += ` | Error: ${errorMessage}`;
        }

        return logMessage;
    }

    static info(component: string, message: string, data?: any) {
        console.log(this.formatMessage({ component, message, data }));
    }

    static warn(component: string, message: string, data?: any) {
        console.warn(this.formatMessage({ component, message, data }));
    }

    static error(component: string, message: string, error?: Error | unknown, data?: any) {
        console.error(this.formatMessage({ component, message, error, data }));
    }

    static debug(component: string, message: string, data?: any) {
        if (__DEV__) {
            console.debug(this.formatMessage({ component, message, data }));
        }
    }
}

export default Logger;