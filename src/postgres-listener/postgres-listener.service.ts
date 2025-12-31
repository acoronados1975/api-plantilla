import { Injectable, OnModuleInit, OnModuleDestroy, Logger } from '@nestjs/common';
import { Client } from 'pg';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class PostgresListenerService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(PostgresListenerService.name);
  private client: Client;
  private readonly PG_CHANNEL = 'canal_n8n_insercion';
  //private readonly N8N_WEBHOOK_URL = 'http://localhost:5679/webhook-test/845431ec-feea-40b0-9314-ec67dea29b98';
  //private readonly N8N_WEBHOOK_URL = 'https://hydroelectric-unjuridical-freda.ngrok-free.dev/webhook-test/845431ec-feea-40b0-9314-ec67dea29b98';
  private readonly N8N_WEBHOOK_URL = 'https://hydroelectric-unjuridical-freda.ngrok-free.dev/webhook-test/279a078f-8e56-4696-8fd7-029bf129ae13';

  private reconnectDelayMs = 5000;

  constructor(private readonly httpService: HttpService) {
    this.client = this.createClient();
  }

  onModuleInit() {
    this.startListening().catch(err => this.logger.error(err.message));
  }

  async onModuleDestroy() {
    await this.client.end();
    this.logger.log('Conexión a PostgreSQL cerrada.');
  }

  private createClient(): Client {
    return new Client({
      host: process.env.DEV_POSTGRES_HOST,
      user: process.env.DEV_POSTGRES_USER,
      password: process.env.DEV_POSTGRES_PASSWORD,
      database: process.env.DEV_POSTGRES_NAME,
      port: Number(process.env.DEV_POSTGRES_PORT || 5432),
    });
  }

  private async startListening() {
    try {
      await this.client.connect();
      this.logger.log(`Conectado a PostgreSQL. Escuchando canal: ${this.PG_CHANNEL}`);

      // Escucha de notificaciones
      await this.client.query(`LISTEN ${this.PG_CHANNEL}`);
      this.client.on('notification', (msg) => this.handleNotification(msg));

      // Reconexión automática si ocurre un error
      this.client.on('error', async (err) => {
        this.logger.error('Error en PostgreSQL: ' + err.message);
        await this.reconnect();
      });

    } catch (error) {
      this.logger.error('Error al conectar o escuchar PostgreSQL: ' + error.message);
      setTimeout(() => this.startListening(), this.reconnectDelayMs);
    }
  }

  private async reconnect() {
    try {
      await this.client.end().catch(() => {});
      this.client = this.createClient();
      await this.startListening();
    } catch (err) {
      this.logger.error('Error al reconectar PostgreSQL: ' + err.message);
      setTimeout(() => this.reconnect(), this.reconnectDelayMs);
    }
  }

  private async handleNotification(msg: { channel: string; payload: string }) {
    let payload: any;
    try {
      payload = msg.payload ? JSON.parse(msg.payload) : {};
    } catch (e) {
      this.logger.error('Error al parsear el payload JSON: ' + e.message);
      payload = { raw: msg.payload };
    }

    if (!payload || Object.keys(payload).length === 0) {
      this.logger.warn('Payload vacío, no se llama a n8n');
      return;
    }

    this.logger.debug(`Notificación recibida en ${msg.channel}: ${JSON.stringify(payload)}`);
    await this.callN8NWebhook(payload);
  }

  private async callN8NWebhook(payload: any) {
    const maxRetries = 5;
    let attempt = 0;

    while (attempt < maxRetries) {
      try {
        const response$ = this.httpService.post(this.N8N_WEBHOOK_URL, {
          eventType: 'postgres_insert',
          data: payload,
          receivedAt: new Date().toISOString(),
        });
        const response = await firstValueFrom(response$);
        this.logger.log(`Webhook n8n llamado correctamente. Status: ${response.status}`);
        return;
      } catch (error) {
        attempt++;
        const delayMs = 2000 * attempt; // backoff incremental
        this.logger.warn(`Error llamando al webhook (intento ${attempt}): ${error.message}. Reintentando en ${delayMs}ms`);
        await new Promise(res => setTimeout(res, delayMs));
      }
    }

    this.logger.error('No se pudo llamar al webhook después de varios intentos.');
  }
}
