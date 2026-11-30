// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';

/**
 * Ferramentas auxiliares para descobrir ativos disponíveis e verificar a saúde da API.
 */
export class Market extends APIResource {
  /**
   * Dias úteis sem pregão no mercado de ações da B3 em um ano: feriados nacionais,
   * dias sem pregão definidos pela bolsa e pregões com horário reduzido.
   *
   * Use para saber se uma data tem pregão, contar dias úteis e agendar rotinas.
   *
   * Fins de semana não entram na lista. Uma data fora da lista, de segunda a sexta,
   * tem pregão. Na Quarta-feira de Cinzas a negociação começa às 13h, e
   * `sessionStart` traz esse horário.
   *
   * Não exige token. Para saber se o mercado está aberto agora, use o
   * [status do mercado](https://brapi.dev/docs/mercado/status).
   *
   * @example
   * ```ts
   * const response = await client.v2.market.calendar();
   * ```
   */
  calendar(
    query: MarketCalendarParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<MarketCalendarResponse> {
    return this._client.get('/api/v2/market/calendar', { query, ...options });
  }

  /**
   * Mostra se o mercado de ações da B3 está aberto agora, a fase do pregão e os
   * próximos horários de abertura e de fechamento.
   *
   * Use para exibir "mercado aberto" ou "mercado fechado" e para decidir quando
   * atualizar cotações.
   *
   * Os horários seguem a grade da B3 para o mercado à vista: pré-abertura às 9h45,
   * negociação a partir das 10h e call de fechamento nos 5 minutos finais. Quando os
   * Estados Unidos estão em horário de verão, o pregão termina às 17h. No resto do
   * ano, ele termina às 18h. O after-market não entra no status.
   *
   * Não exige token. Para a lista de feriados, use o
   * [calendário de pregões](https://brapi.dev/docs/mercado/calendario).
   *
   * @example
   * ```ts
   * const response = await client.v2.market.status();
   * ```
   */
  status(
    query: MarketStatusParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<MarketStatusResponse> {
    return this._client.get('/api/v2/market/status', { query, ...options });
  }
}

export interface MarketCalendarResponse {
  /**
   * Data e hora da requisição em ISO 8601.
   */
  requestedAt: string;

  results: Array<MarketCalendarResponse.Result>;

  /**
   * Tempo de processamento, em milissegundos.
   */
  took: number;

  year: number;
}

export namespace MarketCalendarResponse {
  export interface Result {
    /**
     * Data no formato YYYY-MM-DD.
     */
    date: string;

    name: string;

    /**
     * Início da negociação no horário de Brasília em `partial_session`. Nulo nos
     * outros tipos.
     */
    sessionStart: string | null;

    /**
     * `national_holiday`: feriado nacional. `exchange_holiday`: dia sem pregão
     * definido pela bolsa. `partial_session`: pregão com horário reduzido.
     */
    type: 'national_holiday' | 'exchange_holiday' | 'partial_session';
  }
}

export interface MarketStatusResponse {
  /**
   * Data atual no horário de Brasília (YYYY-MM-DD).
   */
  date: string;

  /**
   * Indica se o mercado de ações aceita negócios agora, na negociação ou no call de
   * fechamento.
   */
  isOpen: boolean;

  /**
   * Indica se hoje tem pregão.
   */
  isTradingDay: boolean;

  /**
   * Próximo fim do pregão, após o call de fechamento, em ISO 8601 com o fuso de
   * Brasília.
   */
  nextClose: string;

  /**
   * Próximo início da negociação em ISO 8601, com o fuso de Brasília.
   */
  nextOpen: string;

  /**
   * Fase atual: `pre_opening` (pré-abertura), `trading` (negociação), `closing_call`
   * (call de fechamento) ou `closed` (fechado).
   */
  phase: 'pre_opening' | 'trading' | 'closing_call' | 'closed';

  /**
   * Data e hora da requisição em ISO 8601.
   */
  requestedAt: string;

  timezone: 'America/Sao_Paulo';

  /**
   * Tempo de processamento, em milissegundos.
   */
  took: number;
}

export interface MarketCalendarParams {
  /**
   * Ano do calendário, de 2000 até dois anos à frente. Padrão: ano atual.
   */
  year?: number | null;
}

export interface MarketStatusParams {
  /**
   * Formato da resposta. Só aceita json.
   */
  format?: 'json';
}

export declare namespace Market {
  export {
    type MarketCalendarResponse as MarketCalendarResponse,
    type MarketStatusResponse as MarketStatusResponse,
    type MarketCalendarParams as MarketCalendarParams,
    type MarketStatusParams as MarketStatusParams,
  };
}
