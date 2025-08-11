import { kafka } from "./config/kafka";

const consumer = kafka.consumer({ groupId: 'email-consumers' });

async function startEmailConsumer() {
  await consumer.connect();
  await consumer.subscribe({ topic: 'emails', fromBeginning: false });

  await consumer.run({
    autoCommit: false,
    eachMessage: async ({ topic, partition, message }) => {
      try {
        console.log(`[${topic}] Partição ${partition} | Offset ${message.offset}`);

        const value = message.value?.toString();
        const { to, subject, body } = JSON.parse(value || '{}');

        console.log(`Enviando email para: ${to}`);
        console.log(`Assunto: ${subject}`);
        console.log(`Corpo: ${body}\n`);

        // Simula envio
        await new Promise((resolve) => setTimeout(resolve, 3000));

        // Faz commit manual desse offset
        await consumer.commitOffsets([
          {
            topic,
            partition,
            // sempre commitar offset+1
            offset: (Number(message.offset) + 1).toString(),
          },
        ]);

      } catch (error) {
        console.error(`❌ Erro ao processar mensagem:`, error);
        // se der erro, não faz commit para tentar novamente
      }
    },
  });
}

startEmailConsumer().catch(console.error);