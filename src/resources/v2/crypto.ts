// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';

/**
 * Obtenha cotações em tempo real e dados históricos de criptomoedas, disponíveis em diversas moedas de referência.
 */
export class Crypto extends APIResource {
  /**
   * Cotação de uma ou mais criptomoedas, com preço, variação, máxima, mínima e
   * volume de 24 horas. O preço vem na moeda de `currency`, com BRL como padrão.
   *
   * Use para mostrar preços de cripto, montar carteiras e gerar gráficos.
   *
   * Peça várias moedas em `coin`, como `coin=BTC,ETH,SOL`. Para o histórico, passe
   * `range` ou `interval`, como `range=1mo&interval=1d`. A resposta traz os pontos
   * em `historicalDataPrice` e o período aplicado em `usedRange` e `usedInterval`.
   * Intervalos curtos limitam o período.
   *
   * O histórico diário aceita `startDate` e `endDate` no formato YYYY-MM-DD, com
   * `interval=1d` ou sem intervalo. Use datas sem `range`. Sem data inicial, o
   * período é de 30 dias até a data final. As datas são inclusivas. `usedRange` vem
   * como `custom` em consultas por data. `range=max&interval=1d` retorna todos os
   * dias disponíveis, sem limite de 1.000 pontos. O histórico diário inclui somente
   * dias completos em UTC. A primeira data depende da criptomoeda. Se a cotação
   * atual estiver indisponível, os campos de cotação usam o último dia completo
   * disponível. Nesse caso, a variação e o volume também correspondem a esse dia em
   * UTC. Confira a data em `regularMarketTime`.
   *
   * Cripto negocia 24 horas por dia. A variação é uma janela móvel de 24 horas. O
   * histórico usa o câmbio diário da data de fechamento em UTC. Em dias sem cotação
   * de câmbio, usa a última cotação disponível até essa data. Todos os preços de um
   * ponto usam esse câmbio. Moedas vinculadas ao dólar usam paridade de 1:1 com USD.
   * A conversão histórica aceita BRL, USD, EUR, GBP, JPY, CHF, CAD, AUD, DKK, NOK e
   * SEK. Sem câmbio histórico disponível, os preços do ponto vêm como `null`. O
   * campo `currencyRateFromUSD` informa o câmbio atual, não o câmbio de cada ponto
   * histórico. `marketCap` vem sempre como 0.
   *
   * Uma sigla indisponível retorna 400, inclusive em chamadas com várias siglas. Uma
   * cotação ausente ou inválida retorna 503.
   *
   * Veja as siglas em
   * [listar criptomoedas](https://brapi.dev/docs/criptomoedas/available). Planos
   * Startup, Pro e Business. Os períodos e intervalos aceitos dependem do plano.
   *
   * @example
   * ```ts
   * const crypto = await client.v2.crypto.retrieve();
   * ```
   */
  retrieve(
    query: CryptoRetrieveParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<CryptoRetrieveResponse> {
    return this._client.get('/api/v2/crypto', { query, ...options });
  }

  /**
   * Lista as siglas de criptomoedas que a
   * [cotação de criptomoedas](https://brapi.dev/docs/criptomoedas) aceita.
   *
   * Use para montar seletores e validar siglas antes da chamada.
   *
   * `coins` é uma lista de siglas. Passe cada sigla no parâmetro `coin` da cotação.
   * Filtre com `search`. Planos Startup, Pro e Business.
   *
   * @example
   * ```ts
   * const response = await client.v2.crypto.listAvailable();
   * ```
   */
  listAvailable(
    query: CryptoListAvailableParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<CryptoListAvailableResponse> {
    return this._client.get('/api/v2/crypto/available', { query, ...options });
  }
}

export interface CryptoRetrieveResponse {
  coins: Array<CryptoRetrieveResponse.Coin>;

  /**
   * Data e hora da requisição em ISO 8601.
   */
  requestedAt: string;

  /**
   * Tempo de processamento, em milissegundos.
   */
  took: number;
}

export namespace CryptoRetrieveResponse {
  export interface Coin {
    coin: string;

    coinName: string;

    currency: string;

    currencyRateFromUSD: number;

    marketCap: number;

    regularMarketChange: number;

    regularMarketChangePercent: number;

    regularMarketDayHigh: number;

    regularMarketDayLow: number;

    regularMarketDayRange: string;

    regularMarketPrice: number;

    regularMarketTime: string;

    regularMarketVolume: number;

    coinImageUrl?: string;

    historicalDataPrice?: Array<Coin.HistoricalDataPrice>;

    usedInterval?: string;

    usedRange?: string;

    validIntervals?: Array<string>;

    validRanges?: Array<string>;
  }

  export namespace Coin {
    export interface HistoricalDataPrice {
      adjustedClose: number | null;

      close: number | null;

      date: number;

      high: number | null;

      low: number | null;

      open: number | null;

      volume: number | null;
    }
  }
}

export interface CryptoListAvailableResponse {
  coins: Array<string>;
}

export interface CryptoRetrieveParams {
  /**
   * Siglas das criptomoedas, separadas por vírgula. Ex.: BTC,ETH.
   */
  coin?: string;

  /**
   * Moeda da cotação, como BRL, USD ou EUR. Padrão: BRL.
   */
  currency?: string;

  /**
   * Data final inclusiva do histórico diário no formato YYYY-MM-DD. Padrão: hoje.
   */
  endDate?: string;

  /**
   * Intervalo entre os pontos do histórico, como 1h ou 1d. Padrão: 1d.
   */
  interval?: string;

  /**
   * Período do histórico, como 5d, 1mo ou 1y. Padrão: 1mo quando há histórico.
   */
  range?: string;

  /**
   * Data inicial do histórico diário no formato YYYY-MM-DD. Use sem range.
   */
  startDate?: string;
}

export interface CryptoListAvailableParams {
  /**
   * Texto buscado na sigla da criptomoeda.
   */
  search?: string;
}

export declare namespace Crypto {
  export {
    type CryptoRetrieveResponse as CryptoRetrieveResponse,
    type CryptoListAvailableResponse as CryptoListAvailableResponse,
    type CryptoRetrieveParams as CryptoRetrieveParams,
    type CryptoListAvailableParams as CryptoListAvailableParams,
  };
}
