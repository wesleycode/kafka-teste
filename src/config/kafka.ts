import { Kafka } from 'kafkajs';

export const kafka = new Kafka({
    clientId: 'email-service',
    brokers: ['localhost:29092'],
    retry: {
        initialRetryTime: 300,
        retries: 10
    }
});