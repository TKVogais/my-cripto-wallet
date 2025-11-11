import axios from 'axios';

export class CoinGeckoClient {
  private readonly baseUrl = 'https://api.coingecko.com/api/v3';
  private readonly apiKey = process.env.COINGECKO_API_KEY; // 👈 vem do .env

  private readonly client = axios.create({
    baseURL: this.baseUrl,
    timeout: 15000,
    headers: {
      ...(process.env.COINGECKO_API_KEY
        ? { 'x-cg-demo-api-key': process.env.COINGECKO_API_KEY }
        : {}), // só adiciona o header se existir
    },
  });

  async fetchMarketData(page = 1, perPage = 100) {
    try {
      const { data } = await this.client.get('/coins/markets', {
        params: {
          vs_currency: 'usd',
          order: 'market_cap_desc',
          per_page: perPage,
          page,
          sparkline: false,
        },
      });

      return data;
    } catch (error: any) {
      console.error('❌ Erro ao buscar dados de mercado CoinGecko:');

      if (error.code === 'ECONNABORTED') {
        console.error('⏰ Timeout ao conectar na API CoinGecko.');
      } else if (error.response) {
        console.error(`🌐 Status ${error.response.status}: ${error.response.statusText}`);

        if (error.response.status === 403) {
          console.error('🚫 Acesso negado — provavelmente API key inválida ou ausente.');
        }

        if (error.response.status === 429) {
          console.error('⚠️ Limite de requisições atingido (rate limit).');
        }
      } else {
        console.error(error.message);
      }

      // Retry simples (espera 2s e tenta novamente)
      await new Promise(r => setTimeout(r, 2000));
      return this.retryMarketData(page, perPage);
    }
  }

  private async retryMarketData(page: number, perPage: number) {
    try {
      const { data } = await this.client.get('/coins/markets', {
        params: {
          vs_currency: 'usd',
          order: 'market_cap_desc',
          per_page: perPage,
          page,
          sparkline: false,
        },
      });
      return data;
    } catch (error: any) {
      console.error('🚨 Falha no retry também:', error.message);
      return [];
    }
  }
}
