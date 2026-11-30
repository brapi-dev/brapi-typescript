// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as OptionsAPI from './options';
import * as AnalyticsAPI from './analytics';
import {
  Analytics,
  AnalyticsHistoryParams,
  AnalyticsHistoryResponse,
  AnalyticsRetrieveParams,
  AnalyticsRetrieveResponse,
} from './analytics';
import * as PositionsAPI from './positions';
import {
  PositionHistoryParams,
  PositionHistoryResponse,
  PositionRetrieveParams,
  PositionRetrieveResponse,
  Positions,
} from './positions';
import { APIPromise } from '../../../core/api-promise';
import { RequestOptions } from '../../../internal/request-options';

/**
 * Consulte contratos, cadeias EOD negociadas e histórico de opções.
 */
export class Options extends APIResource {
  positions: PositionsAPI.Positions = new PositionsAPI.Positions(this._client);
  analytics: AnalyticsAPI.Analytics = new AnalyticsAPI.Analytics(this._client);

  /**
   * Retorna as séries de opções de um vencimento, com dados do contrato (`symbol`,
   * `side`, `strike`, `optionStyle`) e a cotação do último pregão até `date`: OHLC,
   * bid, ask, volume e contratos em aberto.
   *
   * Use para montar uma tela de opções por vencimento, comparar calls e puts por
   * strike e filtrar séries por faixa de strike.
   *
   * A lista traz só séries com cotação nos 10 dias até `date`. Cada série traz a
   * cotação do seu último pregão nessa janela, que pode ser anterior a `date`.
   * Confira o campo `date` de cada série antes de usar o preço como atual.
   *
   * Nas séries de `DOL` e `WDO`, `referencePrice` pode vir preenchido com `close`,
   * `high` e `low` nulos, porque muitas séries não negociam no dia.
   *
   * Disponível no plano Pro. Sem token, aceita só `underlying=PETR4`.
   *
   * @example
   * ```ts
   * const response = await client.v2.options.chain({
   *   expirationDate: '2026-12-18',
   *   underlying: 'PETR4',
   * });
   * ```
   */
  chain(query: OptionChainParams, options?: RequestOptions): APIPromise<OptionChainResponse> {
    return this._client.get('/api/v2/options/chain', { query, ...options });
  }

  /**
   * Retorna as datas de vencimento de opções de um ativo subjacente: ação, ETF,
   * índice, `DOL` ou `WDO`. Por padrão, só vencimentos futuros.
   *
   * Use para montar um seletor de vencimento, listar vencimentos passados em um
   * backtest e escolher a data antes de consultar a
   * [cadeia de opções](https://brapi.dev/docs/opcoes/series).
   *
   * Passe `includeExpired=true` para incluir vencimentos passados.
   *
   * Disponível no plano Pro. Sem token, aceita só `underlying=PETR4`.
   *
   * @example
   * ```ts
   * const response = await client.v2.options.expirations({
   *   underlying: 'PETR4',
   * });
   * ```
   */
  expirations(
    query: OptionExpirationsParams,
    options?: RequestOptions,
  ): APIPromise<OptionExpirationsResponse> {
    return this._client.get('/api/v2/options/expirations', { query, ...options });
  }

  /**
   * Retorna o histórico diário de uma série de opção, identificada por `symbol` e
   * `expirationDate`: OHLC, bid, ask, negócios e volume por pregão.
   *
   * Use para montar gráficos de prêmio, fazer backtests e analisar a liquidez de uma
   * série.
   *
   * Se o mesmo `symbol` aparece duas vezes no vencimento, passe também `strike`.
   * Encontre a série na [cadeia de opções](https://brapi.dev/docs/opcoes/series).
   *
   * Séries fora do dinheiro passam dias sem negócio. Um pregão sem negócio não
   * aparece no histórico.
   *
   * Disponível no plano Pro. Sem token, aceita só `symbol` com prefixo `PETR`.
   *
   * @example
   * ```ts
   * const response = await client.v2.options.historical({
   *   expirationDate: '2026-12-18',
   *   symbol: 'PETRF783',
   * });
   * ```
   */
  historical(query: OptionHistoricalParams, options?: RequestOptions): APIPromise<OptionHistoricalResponse> {
    return this._client.get('/api/v2/options/historical', { query, ...options });
  }

  /**
   * Retorna, para cada ativo subjacente, a volatilidade implícita de 30 dias no
   * último pregão e onde ela está na faixa das últimas 52 semanas.
   *
   * Use para saber se as opções de um ativo estão caras ou baratas em relação ao
   * último ano, antes de vender ou comprar volatilidade.
   *
   * `iv` é a volatilidade implícita no dinheiro para 30 dias corridos, anualizada em
   * 365 dias corridos (não em 252 dias úteis), em decimal. Ela interpola os dois
   * vencimentos em volta de 30 dias e usa só séries com negócio no dia, perto do
   * dinheiro. Vencimentos com poucas séries negociadas ficam de fora. Pregão sem
   * dados suficientes não tem valor e fica fora da janela.
   *
   * `high` e `low` são a maior e a menor mediana de 3 pregões seguidos na janela,
   * para que um único pregão fora da curva não vire máximo ou mínimo. `ivRank` =
   * `(iv - low) / (high - low)`, limitado de 0 a 1. `ivPercentile` é a parte dos
   * outros pregões da janela com IV menor que a de hoje. Os dois vêm `null` com
   * menos de 180 pregões na janela ou quando o último valor do ativo está mais de 7
   * dias atrás do último pregão calculado; `reason` diz o motivo. `windowDays` diz
   * quantos pregões a janela tem.
   *
   * Disponível no plano Pro. Sem token, aceita só `underlying=PETR4`.
   *
   * @example
   * ```ts
   * const response = await client.v2.options.ivRank({
   *   underlying: 'PETR4,VALE3',
   * });
   * ```
   */
  ivRank(query: OptionIvRankParams, options?: RequestOptions): APIPromise<OptionIvRankResponse> {
    return this._client.get('/api/v2/options/iv-rank', { query, ...options });
  }

  /**
   * Retorna os preços de exercício das séries negociadas de um vencimento, em ordem
   * crescente. Filtre por `call` ou `put` com `side`.
   *
   * Use para montar um seletor de strike sem baixar a cadeia inteira.
   *
   * Este passo é opcional: a
   * [cadeia de opções](https://brapi.dev/docs/opcoes/series) também aceita
   * `minStrike` e `maxStrike`.
   *
   * Disponível no plano Pro. Sem token, aceita só `underlying=PETR4`.
   *
   * @example
   * ```ts
   * const response = await client.v2.options.strikes({
   *   expirationDate: '2026-12-18',
   *   underlying: 'PETR4',
   * });
   * ```
   */
  strikes(query: OptionStrikesParams, options?: RequestOptions): APIPromise<OptionStrikesResponse> {
    return this._client.get('/api/v2/options/strikes', { query, ...options });
  }
}

export interface OptionSeries {
  /**
   * Lote padrão de negociação. Em geral, 100 nas opções sobre ações.
   */
  allocationRoundLot: number | null;

  /**
   * Data de vencimento, no formato YYYY-MM-DD.
   */
  expirationDate: string;

  /**
   * Data do primeiro pregão da série, no formato YYYY-MM-DD.
   */
  firstTradeDate: string;

  /**
   * Data do último pregão da série, no formato YYYY-MM-DD.
   */
  lastTradeDate: string;

  /**
   * Mercado da opção: `equity` para ação ou ETF, `index` para índice, `currency`
   * para DOL e WDO.
   */
  market: 'equity' | 'index' | 'currency';

  /**
   * `american` permite exercício até o vencimento. `european` permite exercício só
   * no vencimento. Nulo quando o cadastro da série não informa o estilo.
   */
  optionStyle: 'american' | 'european' | null;

  /**
   * `call` (opção de compra) ou `put` (opção de venda).
   */
  side: 'call' | 'put';

  /**
   * Preço de exercício da opção.
   */
  strike: number | null;

  /**
   * Código da série de opção. Ex.: PETRF783.
   */
  symbol: string;

  /**
   * Ativo subjacente da opção. Ex.: PETR4.
   */
  underlyingSymbol: string | null;
}

export interface OptionChainResponse {
  /**
   * Último pregão com dados até a data pedida, no formato YYYY-MM-DD.
   */
  date: string;

  /**
   * Vencimento consultado, no formato YYYY-MM-DD.
   */
  expirationDate: string;

  /**
   * Data e hora da requisição em ISO 8601.
   */
  requestedAt: string;

  /**
   * Séries do vencimento. Cada uma traz a cotação do seu último pregão até `date`.
   */
  series: Array<OptionChainResponse.Series>;

  /**
   * Tempo de processamento, em milissegundos.
   */
  took: number;

  /**
   * Sempre `true`: a lista traz só séries com cotação nos 10 dias até `date`.
   */
  tradedOnly: true;

  /**
   * Ativo subjacente consultado, em maiúsculas.
   */
  underlying: string;
}

export namespace OptionChainResponse {
  export interface Series {
    /**
     * Lote padrão de negociação. Em geral, 100 nas opções sobre ações.
     */
    allocationRoundLot: number | null;

    /**
     * Melhor oferta de venda no fechamento.
     */
    ask: number | null;

    /**
     * Preço médio.
     */
    average: number | null;

    /**
     * Melhor oferta de compra no fechamento.
     */
    bid: number | null;

    /**
     * Preço de fechamento.
     */
    close: number | null;

    /**
     * Data do pregão, em timestamp Unix (segundos).
     */
    date: number;

    /**
     * Data de vencimento, no formato YYYY-MM-DD.
     */
    expirationDate: string;

    /**
     * Volume financeiro, em reais.
     */
    financialVolume: number | null;

    /**
     * Data do primeiro pregão da série, no formato YYYY-MM-DD.
     */
    firstTradeDate: string;

    /**
     * Preço máximo.
     */
    high: number | null;

    /**
     * Data do último pregão da série, no formato YYYY-MM-DD.
     */
    lastTradeDate: string;

    /**
     * Preço mínimo.
     */
    low: number | null;

    /**
     * Mercado da opção: `equity` para ação ou ETF, `index` para índice, `currency`
     * para DOL e WDO.
     */
    market: 'equity' | 'index' | 'currency';

    /**
     * Preço de abertura.
     */
    open: number | null;

    /**
     * Contratos em aberto na série, na última apuração até a data pedida.
     */
    openInterest: number | null;

    /**
     * Variação de contratos em aberto desde a apuração anterior.
     */
    openInterestChange: number | null;

    /**
     * Data da apuração usada, no formato YYYY-MM-DD. Pode ser anterior à data do
     * pregão.
     */
    openInterestDate: string | null;

    /**
     * `american` permite exercício até o vencimento. `european` permite exercício só
     * no vencimento. Nulo quando o cadastro da série não informa o estilo.
     */
    optionStyle: 'american' | 'european' | null;

    /**
     * Preço de referência do pregão.
     */
    referencePrice: number | null;

    /**
     * `call` (opção de compra) ou `put` (opção de venda).
     */
    side: 'call' | 'put';

    /**
     * Preço de exercício da opção.
     */
    strike: number | null;

    /**
     * Código da série de opção. Ex.: PETRF783.
     */
    symbol: string;

    /**
     * Número de negócios.
     */
    trades: number | null;

    /**
     * Ativo subjacente da opção. Ex.: PETR4.
     */
    underlyingSymbol: string | null;

    /**
     * Número de contratos negociados.
     */
    volume: number | null;
  }
}

export interface OptionExpirationsResponse {
  /**
   * Datas de vencimento em ordem crescente, no formato YYYY-MM-DD.
   */
  expirations: Array<string>;

  /**
   * Data e hora da requisição em ISO 8601.
   */
  requestedAt: string;

  /**
   * Tempo de processamento, em milissegundos.
   */
  took: number;

  /**
   * Sempre `true`: a lista vem das séries negociadas.
   */
  tradedOnly: true;

  /**
   * Ativo subjacente consultado, em maiúsculas.
   */
  underlying: string;
}

export interface OptionHistoricalResponse {
  /**
   * Dados da série e `history`, com um ponto por pregão no intervalo pedido.
   */
  option: OptionHistoricalResponse.Option;

  /**
   * Data e hora da requisição em ISO 8601.
   */
  requestedAt: string;

  /**
   * Tempo de processamento, em milissegundos.
   */
  took: number;
}

export namespace OptionHistoricalResponse {
  /**
   * Dados da série e `history`, com um ponto por pregão no intervalo pedido.
   */
  export interface Option extends OptionsAPI.OptionSeries {
    /**
     * Um ponto por pregão no intervalo pedido.
     */
    history: Array<Option.History>;
  }

  export namespace Option {
    export interface History {
      /**
       * Melhor oferta de venda no fechamento.
       */
      ask: number | null;

      /**
       * Preço médio.
       */
      average: number | null;

      /**
       * Melhor oferta de compra no fechamento.
       */
      bid: number | null;

      /**
       * Preço de fechamento.
       */
      close: number | null;

      /**
       * Data do pregão, em timestamp Unix (segundos).
       */
      date: number;

      /**
       * Volume financeiro, em reais.
       */
      financialVolume: number | null;

      /**
       * Preço máximo.
       */
      high: number | null;

      /**
       * Preço mínimo.
       */
      low: number | null;

      /**
       * Preço de abertura.
       */
      open: number | null;

      /**
       * Preço de referência do pregão.
       */
      referencePrice: number | null;

      /**
       * Número de negócios.
       */
      trades: number | null;

      /**
       * Número de contratos negociados.
       */
      volume: number | null;
    }
  }
}

export interface OptionIvRankResponse {
  /**
   * Data e hora da requisição em ISO 8601.
   */
  requestedAt: string;

  results: Array<OptionIvRankResponse.Result>;

  /**
   * Tempo de processamento, em milissegundos.
   */
  took: number;
}

export namespace OptionIvRankResponse {
  export interface Result {
    /**
     * Último pregão com IV calculada, YYYY-MM-DD.
     */
    date: string | null;

    /**
     * Maior IV da janela, pela mediana de 3 pregões seguidos.
     */
    high: number | null;

    /**
     * IV de 30 dias no último pregão, anualizada em 365 dias corridos, em decimal.
     */
    iv: number | null;

    /**
     * Parte dos outros pregões da janela com IV menor que a de `date`, de 0 a 1.
     * `null` quando `reason` não é `null`.
     */
    ivPercentile: number | null;

    /**
     * (iv - low) / (high - low), limitado de 0 a 1. `null` quando `reason` não é
     * `null`.
     */
    ivRank: number | null;

    /**
     * Menor IV da janela, pela mediana de 3 pregões seguidos.
     */
    low: number | null;

    /**
     * Por que `ivRank` vem `null`: `not_available` (dado ainda não publicado),
     * `no_data` (sem IV para o ativo), `insufficient_history` (menos de 180 pregões na
     * janela) ou `stale` (o último valor do ativo está mais de 7 dias atrás do último
     * pregão calculado).
     */
    reason: 'not_available' | 'no_data' | 'insufficient_history' | 'stale' | null;

    /**
     * Ativo subjacente.
     */
    underlying: string;

    /**
     * Pregões com IV calculada nas 52 semanas que terminam em `date`.
     */
    windowDays: number;

    /**
     * Primeiro pregão da janela com IV calculada.
     */
    windowStart: string | null;

    /**
     * IV diária da janela. Só com `history=true`.
     */
    history?: Array<Result.History>;
  }

  export namespace Result {
    export interface History {
      /**
       * Pregão, YYYY-MM-DD.
       */
      date: string;

      /**
       * IV de 30 dias no fechamento do pregão, anualizada em 365 dias corridos, em
       * decimal.
       */
      iv: number;
    }
  }
}

export interface OptionStrikesResponse {
  /**
   * Vencimento consultado, no formato YYYY-MM-DD.
   */
  expirationDate: string;

  /**
   * Data e hora da requisição em ISO 8601.
   */
  requestedAt: string;

  /**
   * Lado filtrado: `call`, `put` ou `null` sem filtro.
   */
  side: 'call' | 'put' | null;

  /**
   * Preços de exercício em ordem crescente.
   */
  strikes: Array<number>;

  /**
   * Tempo de processamento, em milissegundos.
   */
  took: number;

  /**
   * Sempre `true`: os strikes vêm das séries negociadas.
   */
  tradedOnly: true;

  /**
   * Ativo subjacente consultado, em maiúsculas.
   */
  underlying: string;
}

export interface OptionChainParams {
  /**
   * Data de vencimento, no formato YYYY-MM-DD. Veja os vencimentos em
   * `/expirations`.
   */
  expirationDate: string;

  /**
   * Ticker do ativo subjacente: ação, ETF, índice, `DOL` ou `WDO`.
   */
  underlying: string;

  /**
   * Data do pregão, no formato YYYY-MM-DD. Padrão: último pregão disponível.
   */
  date?: string;

  /**
   * Strike máximo.
   */
  maxStrike?: number | null;

  /**
   * Strike mínimo.
   */
  minStrike?: number | null;

  /**
   * Filtra por `call` ou `put`. Sem o filtro, retorna os dois.
   */
  side?: 'call' | 'put';
}

export interface OptionExpirationsParams {
  /**
   * Ticker do ativo subjacente: ação, ETF, índice, `DOL` ou `WDO`.
   */
  underlying: string;

  /**
   * `true` inclui vencimentos passados. Padrão: `false`, só vencimentos futuros.
   */
  includeExpired?: 'true' | 'false';
}

export interface OptionHistoricalParams {
  /**
   * Data de vencimento da série, no formato YYYY-MM-DD.
   */
  expirationDate: string;

  /**
   * Código da série de opção.
   */
  symbol: string;

  /**
   * Data final, no formato YYYY-MM-DD. Padrão: hoje.
   */
  endDate?: string;

  /**
   * Ordem por data: `asc` do mais antigo ao mais recente, `desc` do mais recente ao
   * mais antigo.
   */
  sortOrder?: 'asc' | 'desc';

  /**
   * Data inicial, no formato YYYY-MM-DD. Padrão: 12 meses atrás.
   */
  startDate?: string;

  /**
   * Preço de exercício. Use quando o mesmo `symbol` aparece mais de uma vez no
   * vencimento.
   */
  strike?: number | null;
}

export interface OptionIvRankParams {
  /**
   * Um ou mais tickers do ativo subjacente, separados por vírgula. Máximo: 20.
   */
  underlying: string;

  /**
   * `true` inclui a IV diária da janela em `history`. Padrão: `false`.
   */
  history?: 'true' | 'false';
}

export interface OptionStrikesParams {
  /**
   * Data de vencimento, no formato YYYY-MM-DD. Veja os vencimentos em
   * `/expirations`.
   */
  expirationDate: string;

  /**
   * Ticker do ativo subjacente: ação, ETF, índice, `DOL` ou `WDO`.
   */
  underlying: string;

  /**
   * Filtra por `call` ou `put`. Sem o filtro, retorna os dois.
   */
  side?: 'call' | 'put';
}

Options.Positions = Positions;
Options.Analytics = Analytics;

export declare namespace Options {
  export {
    type OptionSeries as OptionSeries,
    type OptionChainResponse as OptionChainResponse,
    type OptionExpirationsResponse as OptionExpirationsResponse,
    type OptionHistoricalResponse as OptionHistoricalResponse,
    type OptionIvRankResponse as OptionIvRankResponse,
    type OptionStrikesResponse as OptionStrikesResponse,
    type OptionChainParams as OptionChainParams,
    type OptionExpirationsParams as OptionExpirationsParams,
    type OptionHistoricalParams as OptionHistoricalParams,
    type OptionIvRankParams as OptionIvRankParams,
    type OptionStrikesParams as OptionStrikesParams,
  };

  export {
    Positions as Positions,
    type PositionRetrieveResponse as PositionRetrieveResponse,
    type PositionHistoryResponse as PositionHistoryResponse,
    type PositionRetrieveParams as PositionRetrieveParams,
    type PositionHistoryParams as PositionHistoryParams,
  };

  export {
    Analytics as Analytics,
    type AnalyticsRetrieveResponse as AnalyticsRetrieveResponse,
    type AnalyticsHistoryResponse as AnalyticsHistoryResponse,
    type AnalyticsRetrieveParams as AnalyticsRetrieveParams,
    type AnalyticsHistoryParams as AnalyticsHistoryParams,
  };
}
