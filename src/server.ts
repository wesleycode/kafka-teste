import Fastify from 'fastify';
import { sendEmail } from './producer';

const fastify = Fastify({ logger: true });

fastify.post('/send-email', async (request, reply) => {
    const { to, subject, body } = request.body as any;

    try {
        await sendEmail(to, subject, body);
        return { status: 'Email enfileirado com sucesso!' };
    } catch (error) {
        fastify.log.error(error);
        reply.status(500).send({ error: 'Falha ao enfileirar email' });
    }
});

const start = async () => {
    try {
        await fastify.listen({ port: 3000, host: '0.0.0.0' });
        console.log('Server running on http://localhost:3000');
    } catch (err) {
        fastify.log.error(err);
        process.exit(1);
    }
};

start();