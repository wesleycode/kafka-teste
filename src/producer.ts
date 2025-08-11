import { kafka } from "./config/kafka";

const producer = kafka.producer();

export async function sendEmail(to: string, subject: string, body: string) {
  await producer.connect();
  await producer.send({
    topic: 'emails',
    messages: [
      {
        value: JSON.stringify({ to, subject, body })
      }
    ]
  });
  await producer.disconnect();
}