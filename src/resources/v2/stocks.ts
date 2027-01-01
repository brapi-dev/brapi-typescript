// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as QuoteAPI from '../quote';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';

export class Stocks extends APIResource {
  /**
   * Ativo, passivo e patrimônio líquido de empresas listadas, com base nos
   * demonstrativos entregues à CVM. Uma linha por período, do mais recente para o
   * mais antigo.
   *
   * Use para analisar endividamento, liquidez e estrutura de capital.
   *
   * O padrão é `period=annual`. Use `period=quarterly` para trimestres. `startDate`
   * e `endDate` filtram pela data de encerramento do período.
   *
   * Bancos e seguradoras usam outro plano de contas. Campos que não se aplicam ao
   * setor vêm como `null`.
   *
   * `loansAndFinancing` e `longTermLoansAndFinancing` são os totais do grupo de
   * empréstimos e financiamentos e já incluem as debêntures e os arrendamentos
   * informados nele (`debentures`, `leaseFinancing`, `longTermDebentures` e
   * `longTermLeaseFinancing`). Para a dívida bruta, some só os dois totais. Alguns
   * balanços trazem apenas o total, com as partes em 0, ou os arrendamentos em
   * outras obrigações.
   *
   * ETFs também têm balanço, a partir do balancete mensal do fundo: um por trimestre
   * e um por fim de exercício do fundo.
   *
   * `consolidationType` informa a base de cada período: `consolidated` para o
   * demonstrativo consolidado ou `individual` para o demonstrativo só da
   * controladora. Empresas sem controladas entregam só o individual. A base pode
   * mudar de um ano para outro. Para comparar anos na mesma base, use o parâmetro
   * `consolidationType`; períodos sem essa base não aparecem. Cada período usa o
   * consolidado quando ele existe.
   *
   * `filingDate` é o dia em que a empresa entregou pela primeira vez as
   * demonstrações do período à CVM (ou à SEC, para BDRs). Use essa data, e não
   * `endDate`, para saber quando o dado ficou público. Os valores podem vir de uma
   * reapresentação posterior. Vem `null` quando a data não é conhecida, por exemplo
   * em ETFs e em períodos antes de 2011.
   *
   * @example
   * ```ts
   * const response = await client.v2.stocks.balanceSheet({
   *   symbols: 'PETR4,VALE3',
   * });
   * ```
   */
  balanceSheet(
    query: StockBalanceSheetParams,
    options?: RequestOptions,
  ): APIPromise<StockBalanceSheetResponse> {
    return this._client.get('/api/v2/stocks/balance-sheet', { query, ...options });
  }

  /**
   * Demonstração do fluxo de caixa de empresas listadas: caixa das atividades
   * operacionais, de investimento e de financiamento, com os saldos de caixa no
   * início e no fim do período.
   *
   * Use para comparar a geração de caixa com o lucro e calcular o fluxo de caixa
   * livre.
   *
   * O padrão é `period=annual`. Use `period=quarterly` para trimestres. `startDate`
   * e `endDate` filtram pela data de encerramento do período.
   *
   * `freeCashFlow` soma o caixa operacional e o caixa de investimento. Ele é `null`
   * quando um dos dois falta.
   *
   * `capitalExpenditures` (CAPEX) é o caixa pago na compra de imobilizado e
   * intangível, com sinal negativo como na demonstração. Software e ativos de
   * contrato de concessão entram; compra de empresas, aplicações financeiras,
   * propriedades para investimento, ativos biológicos e venda de ativos não entram.
   * A frota de locadoras fica no caixa operacional, fora do CAPEX. O valor vem das
   * linhas de investimento da empresa. Ele é `null` quando nenhuma linha identifica
   * a compra com segurança, quando a linha tem valor positivo, quando outra linha
   * pode ter parte da compra (por exemplo, compra de campos de petróleo ou de ativos
   * sem detalhe), e em BDRs.
   *
   * `depreciationAndAmortization` só vem preenchido para BDRs com demonstrações da
   * SEC. Para empresas da CVM, use `depreciationAndAmortization` da
   * [DVA](https://brapi.dev/docs/acoes/valor-adicionado).
   *
   * `consolidationType` informa a base de cada período: `consolidated` para o
   * demonstrativo consolidado ou `individual` para o demonstrativo só da
   * controladora. Empresas sem controladas entregam só o individual. A base pode
   * mudar de um ano para outro. Para comparar anos na mesma base, use o parâmetro
   * `consolidationType`; períodos sem essa base não aparecem.
   *
   * Os trimestres usam a mesma base, consolidada ou individual, do relatório anual
   * do mesmo ano. Sem relatório anual, a base é a que tem o trimestre mais recente.
   * Em empate, a consolidada vale. Lacunas não são preenchidas com a outra base. Um
   * período sem os dados necessários para o cálculo retorna `null`.
   *
   * `filingDate` é o dia em que a empresa entregou pela primeira vez as
   * demonstrações do período à CVM (ou à SEC, para BDRs). Use essa data, e não
   * `endDate`, para saber quando o dado ficou público. Os valores podem vir de uma
   * reapresentação posterior. Vem `null` quando a data não é conhecida, por exemplo
   * em ETFs e em períodos antes de 2011.
   *
   * @example
   * ```ts
   * const response = await client.v2.stocks.cashFlow({
   *   symbols: 'PETR4,VALE3',
   * });
   * ```
   */
  cashFlow(query: StockCashFlowParams, options?: RequestOptions): APIPromise<StockCashFlowResponse> {
    return this._client.get('/api/v2/stocks/cash-flow', { query, ...options });
  }

  /**
   * Contratos de derivativos que cada empresa tinha em aberto no fim do exercício:
   * swaps, termos, opções e futuros usados para proteger a empresa de câmbio, juros,
   * inflação e preço de mercadorias.
   *
   * Cada contrato traz o valor nocional, o valor justo em R$, o tipo de risco e a
   * página do relatório onde está o número.
   *
   * Os valores vêm das notas explicativas das demonstrações anuais entregues à CVM,
   * a partir de 2022. Só aparecem os relatórios em que a soma dos contratos confere
   * com o balanço ou com o total da própria nota. Os outros ficam com `status` igual
   * a `under_review`.
   *
   * O nível de detalhe é o que a empresa publica: algumas listam cada contrato,
   * outras só o total por tipo.
   *
   * Estes são os derivativos da própria empresa. Para opções e futuros negociados na
   * B3, use os endpoints de opções e de futuros.
   *
   * Plano Pro. PETR4, MGLU3, VALE3 e ITUB4 permitem testes gratuitos, sem token.
   *
   * @example
   * ```ts
   * const response = await client.v2.stocks.derivatives({
   *   symbols: 'PETR4',
   * });
   * ```
   */
  derivatives(query: StockDerivativesParams, options?: RequestOptions): APIPromise<StockDerivativesResponse> {
    return this._client.get('/api/v2/stocks/derivatives', { query, ...options });
  }

  /**
   * Proventos de ações brasileiras: dividendos, JCP, bonificações, desdobramentos,
   * grupamentos e direitos de subscrição, com valor por ação, data-com, data ex e
   * data de pagamento.
   *
   * Use para calcular dividend yield, montar calendários de proventos e registrar
   * proventos em carteiras.
   *
   * Em conversões de ações, os proventos de cada classe permanecem separados. Uma
   * consulta por AXIA6 retorna os proventos de AXIA6 e ELET6.
   *
   * Os proventos de LCAM3 e BRFS3 permanecem separados de RENT3 e MBRF3. PRGA3 usa
   * BRFS3. MRFG3 usa MBRF3.
   *
   * Os proventos disponíveis podem ser consultados mesmo quando o ticker não tem
   * cotação atual.
   *
   * `lastDatePrior` é a data-com, o último dia para comprar a ação e ter direito ao
   * provento. `exDate` é a data ex, o primeiro dia sem esse direito. `exDate` pode
   * ser nulo.
   *
   * `startDate` e `endDate` filtram proventos em dinheiro por `paymentDate` e
   * eventos em ações por `lastDatePrior`.
   *
   * `includeRaw=true` exige o plano Pro. Ele adiciona `rawRate`, o valor por ação na
   * escala dos preços sem ajuste.
   *
   * Uma ação sem proventos registrados volta em `results` com as listas vazias. Um
   * ticker desconhecido não aparece em `results`. Se nenhum ticker for conhecido, a
   * resposta é 404.
   *
   * FIIs não entram aqui. Um ticker de FII retorna erro 400. Use
   * [dividendos de FIIs](https://brapi.dev/docs/fiis/dividendos).
   *
   * @example
   * ```ts
   * const response = await client.v2.stocks.dividends({
   *   symbols: 'PETR4,VALE3',
   * });
   * ```
   */
  dividends(query: StockDividendsParams, options?: RequestOptions): APIPromise<StockDividendsResponse> {
    return this._client.get('/api/v2/stocks/dividends', { query, ...options });
  }

  /**
   * Datas de divulgação dos resultados trimestrais (ITR) e anuais (DFP) das empresas
   * listadas na B3 e das empresas estrangeiras com BDRs. A atualização ocorre duas
   * vezes por dia.
   *
   * Cada item é uma divulgação de uma empresa, com todos os seus tickers e
   * debêntures. Empresas sem ações listadas têm `tickers` vazio. Para consultar
   * essas empresas, use `cnpjs`. `date` traz a data real quando os resultados já
   * foram entregues e a data prevista nos demais casos. `dateChanges` mostra quando
   * a empresa mudou a data.
   *
   * Para BDRs, a data real é a do comunicado de resultados da empresa. `releaseTime`
   * mostra o horário em relação ao pregão de Nova York. As próximas datas de BDRs
   * são estimadas (`dateStatus` = `estimated`) com a data do mesmo período no ano
   * anterior.
   *
   * `fiscalYear` e `fiscalPeriod` indicam o período dos resultados. Empresas com
   * exercício fora do ano civil usam o ano em que o exercício termina.
   *
   * Sem `symbols`, o intervalo máximo é de 366 dias. Com `symbols`, ele é de 10
   * anos. Use `updatedSince` para receber só as divulgações alteradas.
   *
   * Todos os planos. A lista `debentures` vem preenchida nos planos Pro e Business.
   * PETR4, MGLU3, VALE3 e ITUB4 permitem testes gratuitos, sem token.
   *
   * @example
   * ```ts
   * const response = await client.v2.stocks.earningsCalendar();
   * ```
   */
  earningsCalendar(
    query: StockEarningsCalendarParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<StockEarningsCalendarResponse> {
    return this._client.get('/api/v2/stocks/earnings-calendar', { query, ...options });
  }

  /**
   * Receita, lucro, EBITDA, margens, ROE, ROIC, dívida, dívida líquida/EBITDA, caixa
   * e fluxo de caixa livre de uma empresa, em um único objeto.
   *
   * Use para ver o resumo financeiro sem ler cada demonstração.
   *
   * O padrão `mode=current` traz os últimos 12 meses. `mode=history` traz a série
   * anual ou trimestral, conforme `period`, filtrada por `startDate` e `endDate`.
   *
   * Em `mode=current`, `endDate` é o fim do último trimestre incluído nos 12 meses.
   * Compare com a data das demonstrações para saber se um balanço novo já entrou nos
   * valores.
   *
   * `returnOnInvestedCapital` (ROIC) é o EBIT dos últimos 4 trimestres × (1 − 34%),
   * dividido pelo capital investido: patrimônio líquido + dívida bruta − caixa e
   * aplicações de curto prazo. Ele vem `null` para bancos e seguradoras, quando o
   * capital investido é zero ou negativo, quando falta algum dado, ou, em
   * `mode=current`, quando o último balanço tem mais de 16 meses. Um ROIC negativo
   * indica prejuízo operacional.
   *
   * `netDebtToEbitda` e `netDebtToEquity` dividem a dívida líquida (dívida bruta −
   * caixa e aplicações de curto prazo) pelo EBITDA dos últimos 4 trimestres e pelo
   * patrimônio líquido do mesmo balanço. Um valor negativo indica caixa maior que a
   * dívida. Eles vêm `null` para bancos e seguradoras, quando o EBITDA ou o
   * patrimônio líquido é zero ou negativo, quando falta algum dado, ou, em
   * `mode=current`, quando o último balanço tem mais de 16 meses.
   *
   * Para bancos, `mode=current` traz também o Índice de Basileia (`baselRatio`), o
   * Índice de Capital Nível I (`tier1Ratio`) e o Índice de Capital Principal
   * (`commonEquityTier1Ratio`), em fração (0.15 = 15%). São os valores do
   * conglomerado prudencial no último trimestre publicado pelo Banco Central, na
   * data de `capitalRatiosDate`. Eles vêm `null` para empresas que não são bancos ou
   * quando o Banco Central não publicou o valor.
   *
   * Para as linhas completas, use
   * [balanço patrimonial](https://brapi.dev/docs/acoes/balanco-patrimonial),
   * [DRE](https://brapi.dev/docs/acoes/dre) e
   * [fluxo de caixa](https://brapi.dev/docs/acoes/fluxo-de-caixa).
   *
   * @example
   * ```ts
   * const response = await client.v2.stocks.financialData({
   *   symbols: 'PETR4,VALE3',
   * });
   * ```
   */
  financialData(
    query: StockFinancialDataParams,
    options?: RequestOptions,
  ): APIPromise<StockFinancialDataResponse> {
    return this._client.get('/api/v2/stocks/financial-data', { query, ...options });
  }

  /**
   * Série de preços por pregão com abertura, máxima, mínima, fechamento, fechamento
   * ajustado e volume. Serve para ações, FIIs, BDRs, ETFs, units e índices com
   * histórico.
   *
   * Use para gráficos, backtests e cálculo de retorno.
   *
   * Em conversões de ações, use o ticker original para consultar o histórico daquela
   * classe. Por exemplo, AXIA6 mantém seu próprio histórico.
   *
   * LCAM3 e BRFS3 também mantêm históricos próprios, separados de RENT3 e MBRF3.
   * PRGA3 usa a série de BRFS3. MRFG3 usa MBRF3.
   *
   * O histórico disponível pode ser consultado mesmo quando o ticker não tem cotação
   * atual.
   *
   * Índices: `^BVSP` (Ibovespa), `IFIX` (ou `IFIX.SA`) e os índices da B3 pelo
   * código, como `IDIV`, `SMLL` e `IBXX` (lista em `/api/available`). Fora o
   * `^BVSP`, a B3 publica só o fechamento diário: `open`, `high`, `low` e `volume`
   * vêm `null`, e não há intervalos intradiários.
   *
   * Defina a janela com `range` e `interval`, por exemplo `range=1y&interval=1d`, ou
   * com `startDate` e `endDate`. O padrão é `range=1mo` e `interval=1d`.
   *
   * O plano define os valores aceitos em `range` e `interval`, o tamanho máximo da
   * janela por data e quantos dias de intervalos intradiários a consulta alcança. Um
   * pedido acima do limite do plano retorna erro, com uma exceção: em intervalos
   * intradiários sem `startDate`, um `range` longo é aceito e a série começa no
   * primeiro dia que o plano alcança. Nesse caso, `usedRange` vem como `custom`. Com
   * `interval=1m` e início há mais de 7 dias, a consulta aceita até 10 símbolos.
   *
   * Em intervalos intradiários, `date` é o início da barra, no horário dos negócios.
   * As barras vêm de uma leitura por minuto do mercado: `high` e `low` trazem os
   * preços lidos e cada nova máxima ou mínima do dia. Um pico curto dentro do
   * minuto, que não muda a máxima nem a mínima do dia, pode não aparecer.
   *
   * Em intervalos diários, `open`, `high`, `low` e `close` podem vir ajustados.
   * Nesses pontos, `close` coincide com `adjustedClose`. Outros pontos podem trazer
   * `close` sem ajuste ou `adjustedClose` nulo. Os campos `raw*`, quando
   * disponíveis, trazem os preços originais.
   *
   * Use `adjustedClose` para calcular retorno diário. Ele considera proventos,
   * desdobramentos e grupamentos.
   *
   * `includeRaw=true` exige o plano Pro. Em intervalos diários, ele adiciona
   * `rawOpen`, `rawHigh`, `rawLow` e `rawClose`, os preços originais sem ajuste.
   * Esses campos podem ser nulos. Intervalos intradiários não trazem campos `raw*`.
   *
   * @example
   * ```ts
   * const response = await client.v2.stocks.historical({
   *   symbols: 'PETR4,VALE3',
   * });
   * ```
   */
  historical(query: StockHistoricalParams, options?: RequestOptions): APIPromise<StockHistoricalResponse> {
    return this._client.get('/api/v2/stocks/historical', { query, ...options });
  }

  /**
   * Demonstração de resultado de empresas listadas: receita, custos, lucro bruto,
   * despesas operacionais, resultado financeiro, impostos e lucro líquido. Uma linha
   * por período, do mais recente para o mais antigo.
   *
   * Use para acompanhar resultados, margens e crescimento de lucro.
   *
   * O padrão é `period=annual`. Use `period=quarterly` para trimestres. `startDate`
   * e `endDate` filtram pela data de encerramento do período.
   *
   * Cada trimestre traz o valor do trimestre isolado, sem somar os trimestres
   * anteriores do ano.
   *
   * `cleanEbitda` é o EBIT mais a depreciação e a amortização do período, e
   * `cleanEbit` é igual a `ebit`. Os dois incluem os itens não recorrentes. Para
   * empresas da CVM, a depreciação e a amortização estão em
   * `depreciationAndAmortization` da
   * [DVA](https://brapi.dev/docs/acoes/valor-adicionado).
   *
   * `financialExpenses` traz as despesas financeiras, com os juros da dívida, e
   * `financialResult` o resultado financeiro líquido. `interestExpense` só vem
   * preenchido para BDRs com demonstrações da SEC.
   *
   * Em ETFs, `netIncome` é o resultado do fundo, `sellingGeneralAdministrative` são
   * as taxas e despesas do fundo e `totalRevenue` é o resultado da carteira antes
   * delas. Um período só aparece quando o resultado de cada mês confere com a
   * variação da cota.
   *
   * `consolidationType` informa a base de cada período: `consolidated` para o
   * demonstrativo consolidado ou `individual` para o demonstrativo só da
   * controladora. Empresas sem controladas entregam só o individual. A base pode
   * mudar de um ano para outro. Para comparar anos na mesma base, use o parâmetro
   * `consolidationType`; períodos sem essa base não aparecem.
   *
   * Os trimestres usam a mesma base, consolidada ou individual, do relatório anual
   * do mesmo ano. Sem relatório anual, a base é a que tem o trimestre mais recente.
   * Em empate, a consolidada vale. Lacunas não são preenchidas com a outra base. Um
   * período sem os dados necessários para o cálculo retorna `null`.
   *
   * `filingDate` é o dia em que a empresa entregou pela primeira vez as
   * demonstrações do período à CVM (ou à SEC, para BDRs). Use essa data, e não
   * `endDate`, para saber quando o dado ficou público. Os valores podem vir de uma
   * reapresentação posterior. Vem `null` quando a data não é conhecida, por exemplo
   * em ETFs e em períodos antes de 2011.
   *
   * @example
   * ```ts
   * const response = await client.v2.stocks.incomeStatement({
   *   symbols: 'PETR4,VALE3',
   * });
   * ```
   */
  incomeStatement(
    query: StockIncomeStatementParams,
    options?: RequestOptions,
  ): APIPromise<StockIncomeStatementResponse> {
    return this._client.get('/api/v2/stocks/income-statement', { query, ...options });
  }

  /**
   * Movimentações de valores mobiliários por administradores, controladores e
   * pessoas vinculadas, por empresa e período. Os relatórios são mensais. A
   * atualização ocorre semanalmente.
   *
   * O ticker identifica a empresa do relatório. PETR3 e PETR4 retornam os mesmos
   * dados. Os registros agrupam pessoas por cargo, sem identificar cada pessoa ou o
   * ticker negociado.
   *
   * `direction` indica entrada ou saída da posição, inclusive transferências. Use
   * `movementType` para identificar compras e vendas.
   *
   * A resposta traz as movimentações mais recentes primeiro e a última versão de
   * cada relatório. Use `allVersions=true` para incluir versões anteriores. Não some
   * essas versões, pois elas podem repetir movimentações. Saldos iniciais não entram
   * na lista.
   *
   * Plano Pro. PETR4, MGLU3, VALE3 e ITUB4 permitem testes gratuitos, sem token.
   *
   * @example
   * ```ts
   * const response = await client.v2.stocks.insiderTransactions(
   *   { symbols: 'VALE3' },
   * );
   * ```
   */
  insiderTransactions(
    query: StockInsiderTransactionsParams,
    options?: RequestOptions,
  ): APIPromise<StockInsiderTransactionsResponse> {
    return this._client.get('/api/v2/stocks/insider-transactions', { query, ...options });
  }

  /**
   * Rede de quem detém quem entre empresas, fundos, governos e pessoas, para
   * desenhar um gráfico. Cada ligação (`edges`) vai de quem detém (`from`) para a
   * empresa detida (`to`).
   *
   * Com `symbol`, a rede parte do ticker e anda `depth` passos para cima
   * (acionistas) e para baixo (participações). Sem `symbol`, a rede traz as ligações
   * dos formulários das empresas listadas, das maiores para as menores, sem pessoas
   * físicas.
   *
   * Com `listedOnly=true`, a rede do mercado fica menor: só as ligações entre
   * empresas listadas e, em `controls`, quem controla cada empresa listada no topo
   * da cadeia.
   *
   * `cycles` lista participações cruzadas. `topControllers` ordena os controladores
   * pelo valor de mercado das empresas listadas que controlam.
   *
   * A página [Quem controla quem](https://brapi.dev/mercado/quem-controla-quem)
   * mostra a rede do mercado em um mapa.
   *
   * Fonte: Formulário de Referência, documento público que cada companhia aberta
   * entrega à CVM. A companhia entrega nova versão quando o controle ou um acionista
   * com 5% ou mais muda. Uma nova versão aparece aqui em até uma semana após a
   * entrega.
   *
   * Plano Pro. PETR4, MGLU3, VALE3 e ITUB4 permitem testes gratuitos, sem token.
   *
   * @example
   * ```ts
   * const response = await client.v2.stocks.ownershipNetwork();
   * ```
   */
  ownershipNetwork(
    query: StockOwnershipNetworkParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<StockOwnershipNetworkResponse> {
    return this._client.get('/api/v2/stocks/ownership-network', { query, ...options });
  }

  /**
   * Dados cadastrais da empresa por trás do ticker: razão social, CNPJ, setor,
   * indústria, segmento de listagem na B3 (por exemplo, Novo Mercado), endereço,
   * site, telefone, número de funcionários e descrição da atividade.
   *
   * Use para páginas de empresa, filtros por setor e cadastro de ativos em
   * carteiras.
   *
   * Em BDRs, `bdrRatio` é a quantidade de ações (ou de ADRs ou cotas de ETF) que um
   * BDR representa. Em AAPL34, `0.05` indica que 20 BDRs equivalem a 1 ação. Vem
   * `null` nos outros ativos e nos BDRs sem paridade confirmada.
   *
   * `b3Classification` é a classificação setorial da B3, em português: setor
   * econômico (`sector`), subsetor (`subsector`) e segmento (`segment`). Vem `null`
   * em empresas sem classificação na B3.
   *
   * A B3 não classifica quase nenhum BDR. Por isso, `bdrClassification` traz o
   * setor, o subsetor e o segmento da empresa por trás do BDR, com os nomes da B3. É
   * uma classificação da brapi, não oficial. Vem `null` em BDRs de ETF e nos outros
   * ativos.
   *
   * Esses dados quase não mudam. Guarde a resposta e consulte de novo poucas vezes.
   *
   * @example
   * ```ts
   * const response = await client.v2.stocks.profile({
   *   symbols: 'PETR4,VALE3',
   * });
   * ```
   */
  profile(query: StockProfileParams, options?: RequestOptions): APIPromise<StockProfileResponse> {
    return this._client.get('/api/v2/stocks/profile', { query, ...options });
  }

  /**
   * Preço, variação, volume, market cap, máxima e mínima do dia, faixa de 52 semanas
   * e logo de ações, FIIs, BDRs, ETFs, units e índices brasileiros.
   *
   * Os índices da B3 consultados pelo código, como `IDIV` e `SMLL`, trazem o último
   * fechamento.
   *
   * Use para telas de cotação, carteiras, alertas de preço e widgets.
   *
   * Envie vários tickers em `symbols`, separados por vírgula. O número máximo de
   * tickers por chamada depende do plano.
   *
   * Quando alguns tickers não existem, eles ficam fora de `results`. Se nenhum
   * ticker tem cotação, a resposta retorna 404.
   *
   * Um ticker antigo é trocado pelo ticker atual. Nesse caso, `changed` é `true` e
   * `requestedSymbol` guarda o ticker enviado.
   *
   * AXIA5 e AXIA6 retornam a cotação de uma ação AXIA3. Consulte a resolução de
   * tickers para ver a proporção de conversão.
   *
   * Para a série de preços, use o
   * [histórico de preços](https://brapi.dev/docs/acoes/historico). Para achar
   * tickers válidos, use a [lista de tickers](https://brapi.dev/docs/tickers).
   *
   * @example
   * ```ts
   * const response = await client.v2.stocks.quote({
   *   symbols: 'PETR4,VALE3',
   * });
   * ```
   */
  quote(query: StockQuoteParams, options?: RequestOptions): APIPromise<StockQuoteResponse> {
    return this._client.get('/api/v2/stocks/quote', { query, ...options });
  }

  /**
   * Filtra e ordena ações da B3 por preço e indicadores fundamentalistas, como P/L,
   * P/VP, dividend yield e ROE. Uma chamada percorre todas as ações.
   *
   * Cada indicador aceita `{chave}Min` e `{chave}Max`. Os limites são inclusivos e
   * usam a mesma unidade da resposta. Frações seguem `/api/v2/stocks/statistics` e
   * `/api/v2/stocks/financial-data`: 6% é `0.06`. Um filtro remove os ativos sem o
   * dado. Na ordenação, os nulos ficam no fim.
   *
   * Exemplos:
   *
   * - P/L entre 0 e 8 e dividend yield de pelo menos 6%:
   *   `?trailingPEMin=0&trailingPEMax=8&dividendYieldMin=0.06&sortBy=dividendYield`
   * - ROE de pelo menos 15%, do maior para o menor:
   *   `?returnOnEquityMin=0.15&sortBy=returnOnEquity`
   *
   * Empresas com prejuízo têm P/L negativo. Para excluí-las, envie `trailingPEMin=0`
   * junto com `trailingPEMax`.
   *
   * `quote` e `dividendYield` usam o último preço. P/L, P/VP e os outros indicadores
   * usam o preço da atualização diária dos fundamentos. Em units, P/L e P/VP usam o
   * último preço da unit. `dividendYield` soma os proventos em dinheiro dos últimos
   * 12 meses.
   *
   * Planos Startup, Pro e Business. Os indicadores do plano Pro não vêm em `metrics`
   * no plano Startup. Um filtro ou uma ordenação com esses indicadores no plano
   * Startup retorna 403.
   *
   * | Indicador                    | Chave                  | Unidade                    | Plano mínimo |
   * | ---------------------------- | ---------------------- | -------------------------- | ------------ |
   * | Preço                        | `lastPrice`            | reais                      | Startup      |
   * | Variação no dia              | `changePercent`        | porcentagem (2.81 = 2,81%) | Startup      |
   * | Volume                       | `volume`               | ações                      | Startup      |
   * | Valor de mercado             | `marketCap`            | reais                      | Startup      |
   * | P/L                          | `trailingPE`           | múltiplo                   | Startup      |
   * | P/VP                         | `priceToBook`          | múltiplo                   | Startup      |
   * | EV/EBITDA                    | `enterpriseToEbitda`   | múltiplo                   | Startup      |
   * | EV/Receita                   | `enterpriseToRevenue`  | múltiplo                   | Startup      |
   * | PEG                          | `pegRatio`             | múltiplo                   | Startup      |
   * | LPA                          | `earningsPerShare`     | reais                      | Startup      |
   * | VPA                          | `bookValuePerShare`    | reais                      | Startup      |
   * | Margem líquida               | `netMargin`            | fração (0.06 = 6%)         | Startup      |
   * | Valor da firma               | `enterpriseValue`      | reais                      | Startup      |
   * | Variação 52 semanas          | `fiftyTwoWeekChange`   | fração (0.06 = 6%)         | Startup      |
   * | Dividend yield               | `dividendYield`        | fração (0.06 = 6%)         | Startup      |
   * | ROE                          | `returnOnEquity`       | fração (0.06 = 6%)         | Pro          |
   * | ROA                          | `returnOnAssets`       | fração (0.06 = 6%)         | Pro          |
   * | Margem bruta                 | `grossMargin`          | fração (0.06 = 6%)         | Pro          |
   * | Margem EBITDA                | `ebitdaMargin`         | fração (0.06 = 6%)         | Pro          |
   * | Margem operacional           | `operatingMargin`      | fração (0.06 = 6%)         | Pro          |
   * | Dívida/PL                    | `debtToEquity`         | múltiplo                   | Pro          |
   * | Dívida líquida/EBITDA        | `netDebtToEbitda`      | múltiplo                   | Pro          |
   * | Liquidez corrente            | `currentRatio`         | múltiplo                   | Pro          |
   * | Liquidez seca                | `quickRatio`           | múltiplo                   | Pro          |
   * | Crescimento da receita       | `revenueGrowth`        | fração (0.06 = 6%)         | Pro          |
   * | Crescimento do lucro         | `earningsGrowth`       | fração (0.06 = 6%)         | Pro          |
   * | Crescimento anual da receita | `revenueGrowthAnnual`  | fração (0.06 = 6%)         | Pro          |
   * | Crescimento anual do lucro   | `earningsGrowthAnnual` | fração (0.06 = 6%)         | Pro          |
   * | Receita                      | `totalRevenue`         | reais                      | Pro          |
   * | EBITDA                       | `ebitda`               | reais                      | Pro          |
   * | Fluxo de caixa livre         | `freeCashflow`         | reais                      | Pro          |
   * | Dívida bruta                 | `totalDebt`            | reais                      | Pro          |
   * | Caixa                        | `totalCash`            | reais                      | Pro          |
   *
   * @example
   * ```ts
   * const response = await client.v2.stocks.screener();
   * ```
   */
  screener(
    query: StockScreenerParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<StockScreenerResponse> {
    return this._client.get('/api/v2/stocks/screener', { query, ...options });
  }

  /**
   * Quem detém a empresa: controladores, acionistas com 5% ou mais, ações em
   * tesouraria, demais acionistas e ações em circulação, com a parte de cada um nas
   * ações ordinárias (voto), preferenciais e no total.
   *
   * `chain` mostra quem detém os acionistas, até onde o formulário informa, e
   * `ultimateControllers` as entidades no topo da cadeia de controle. `stakes` traz
   * as participações da empresa em outras empresas.
   *
   * Pessoas físicas aparecem pelo nome, como no formulário, sem CPF.
   *
   * Fonte: Formulário de Referência, documento público que cada companhia aberta
   * entrega à CVM. A companhia entrega nova versão quando o controle ou um acionista
   * com 5% ou mais muda. Uma nova versão aparece aqui em até uma semana após a
   * entrega.
   *
   * Plano Pro. PETR4, MGLU3, VALE3 e ITUB4 permitem testes gratuitos, sem token.
   *
   * @example
   * ```ts
   * const response = await client.v2.stocks.shareholders({
   *   symbols: 'PETR4',
   * });
   * ```
   */
  shareholders(
    query: StockShareholdersParams,
    options?: RequestOptions,
  ): APIPromise<StockShareholdersResponse> {
    return this._client.get('/api/v2/stocks/shareholders', { query, ...options });
  }

  /**
   * Quantidade de ações da empresa por espécie: ordinárias (ON), preferenciais (PN)
   * e total.
   *
   * Use para calcular valor de mercado por classe, acompanhar emissões e recompras,
   * e montar séries por ação sem viés.
   *
   * A contagem é da empresa, não do ticker: PETR3 e PETR4 trazem os mesmos números.
   * Units não são contadas à parte.
   *
   * O padrão `mode=current` traz a contagem mais recente. `mode=history` traz todas
   * as contagens, da mais recente para a mais antiga, filtradas por `startDate` e
   * `endDate`.
   *
   * `date` é a data a que a contagem se refere: o fim de cada trimestre a partir de
   * 2020, e o formulário de referência anual nos anos anteriores. Os números são os
   * que a empresa informou na data, sem ajuste por desdobramentos ou grupamentos
   * posteriores. Uma contagem com data futura só aparece a partir dessa data.
   *
   * @example
   * ```ts
   * const response = await client.v2.stocks.shares({
   *   symbols: 'PETR4,VALE3',
   * });
   * ```
   */
  shares(query: StockSharesParams, options?: RequestOptions): APIPromise<StockSharesResponse> {
    return this._client.get('/api/v2/stocks/shares', { query, ...options });
  }

  /**
   * Múltiplos e indicadores por ação: P/L, P/VP, EV/EBIT, EV/EBITDA, beta, dividend
   * yield, lucro por ação, valor patrimonial por ação e market cap.
   *
   * Use para comparar empresas, montar screeners e acompanhar valuation.
   *
   * O padrão `mode=current` traz o valor atual. `mode=history` traz a série anual ou
   * trimestral, conforme `period`, filtrada por `startDate` e `endDate`.
   *
   * Múltiplos que usam o preço mudam a cada pregão. Múltiplos que usam só o balanço
   * mudam quando a empresa publica um novo resultado.
   *
   * Em `mode=current`, `marketCap`, P/L, P/VP e os múltiplos de EV usam o último
   * fechamento diário carregado, e não a cotação do momento. O fechamento de um
   * pregão entra na manhã do dia seguinte, por volta das 6h. Para saber o preço
   * usado, divida `marketCap` por `sharesOutstanding`. Em units, como TAEE11,
   * `marketCap`, P/L e P/VP usam a cotação mais recente.
   *
   * `dividendYield` usa a cotação mais recente. Ele soma os proventos em dinheiro
   * com data-com nos últimos 365 dias e divide pelo preço. Proventos já declarados e
   * ainda não pagos entram na soma. Proventos com data-com futura não entram. O
   * valor é uma fração com 4 casas: `0.1247` é 12,47%. Ele vem `null` quando não
   * houve provento no período.
   *
   * `enterpriseValue` é o valor de mercado + dívida bruta − caixa e aplicações de
   * curto prazo. `enterpriseToEbit` (EV/EBIT) divide esse valor pelo EBIT dos
   * últimos 4 trimestres. Ele vem `null` para bancos e seguradoras, quando o valor
   * da firma ou o EBIT é zero ou negativo, quando falta algum dado, ou, em
   * `mode=current`, quando o último balanço tem mais de 16 meses.
   *
   * @example
   * ```ts
   * const response = await client.v2.stocks.statistics({
   *   symbols: 'PETR4,VALE3',
   * });
   * ```
   */
  statistics(query: StockStatisticsParams, options?: RequestOptions): APIPromise<StockStatisticsResponse> {
    return this._client.get('/api/v2/stocks/statistics', { query, ...options });
  }

  /**
   * Médias móveis (SMA e EMA), IFR (RSI) e MACD calculados sobre o fechamento
   * ajustado de ações, FIIs, BDRs, ETFs e units. Uma linha por data.
   *
   * Use para gráficos, alertas e estratégias sem calcular os indicadores no seu
   * código.
   *
   * `period` vale para `sma`, `ema` e `rsi`. O IFR usa a suavização de Wilder. O
   * `macd` usa 12, 26 e 9 pontos.
   *
   * Os indicadores precisam de pontos anteriores para o primeiro valor. A API busca
   * esses pontos antes da janela quando o plano permite. `meta.warmupBars` mostra
   * quantos pontos foram usados. Sem pontos suficientes, as primeiras linhas trazem
   * `null`.
   *
   * O plano define os valores aceitos em `range` e `interval` e o número de tickers,
   * como no [histórico de preços](https://brapi.dev/docs/acoes/historico). O plano
   * gratuito aceita 1 ticker e até 3 meses. PETR4, MGLU3, VALE3 e ITUB4 funcionam
   * sem token.
   *
   * @example
   * ```ts
   * const response = await client.v2.stocks.technicalIndicators(
   *   { symbols: 'PETR4' },
   * );
   * ```
   */
  technicalIndicators(
    query: StockTechnicalIndicatorsParams,
    options?: RequestOptions,
  ): APIPromise<StockTechnicalIndicatorsResponse> {
    return this._client.get('/api/v2/stocks/technical-indicators', { query, ...options });
  }

  /**
   * Demonstração do valor adicionado de empresas listadas: a riqueza que a empresa
   * gerou e como ela se divide entre pessoal, governo, credores e acionistas.
   *
   * Use para ver quanto a empresa paga de salários, impostos e juros, e quanto fica
   * com os acionistas.
   *
   * `depreciationAndAmortization` traz a depreciação, a amortização e a exaustão do
   * período.
   *
   * O padrão é `period=annual`. Use `period=quarterly` para trimestres. `startDate`
   * e `endDate` filtram pela data de encerramento do período.
   *
   * `consolidationType` informa a base de cada período: `consolidated` para o
   * demonstrativo consolidado ou `individual` para o demonstrativo só da
   * controladora. Empresas sem controladas entregam só o individual. A base pode
   * mudar de um ano para outro. Para comparar anos na mesma base, use o parâmetro
   * `consolidationType`; períodos sem essa base não aparecem.
   *
   * Os trimestres usam a mesma base, consolidada ou individual, do relatório anual
   * do mesmo ano. Sem relatório anual, a base é a que tem o trimestre mais recente.
   * Em empate, a consolidada vale. Lacunas não são preenchidas com a outra base. Um
   * período sem os dados necessários para o cálculo retorna `null`.
   *
   * `filingDate` é o dia em que a empresa entregou pela primeira vez as
   * demonstrações do período à CVM (ou à SEC, para BDRs). Use essa data, e não
   * `endDate`, para saber quando o dado ficou público. Os valores podem vir de uma
   * reapresentação posterior. Vem `null` quando a data não é conhecida, por exemplo
   * em ETFs e em períodos antes de 2011.
   *
   * @example
   * ```ts
   * const response = await client.v2.stocks.valueAdded({
   *   symbols: 'PETR4,VALE3',
   * });
   * ```
   */
  valueAdded(query: StockValueAddedParams, options?: RequestOptions): APIPromise<StockValueAddedResponse> {
    return this._client.get('/api/v2/stocks/value-added', { query, ...options });
  }
}

export interface StockFundamentalsSeries {
  changed: boolean;

  requestedSymbol: string;

  symbol: string;

  /**
   * Dados do endpoint. Pode ser objeto, array ou null.
   */
  data?: unknown;
}

export interface StockBalanceSheetResponse {
  /**
   * Data e hora da requisição em ISO 8601.
   */
  requestedAt: string;

  results: Array<StockFundamentalsSeries>;

  /**
   * Tempo de processamento, em milissegundos.
   */
  took: number;
}

export interface StockCashFlowResponse {
  /**
   * Data e hora da requisição em ISO 8601.
   */
  requestedAt: string;

  results: Array<StockFundamentalsSeries>;

  /**
   * Tempo de processamento, em milissegundos.
   */
  took: number;
}

export interface StockDerivativesResponse {
  /**
   * Data e hora da requisição em ISO 8601.
   */
  requestedAt: string;

  results: Array<StockDerivativesResponse.Result>;

  /**
   * Tempo de processamento, em milissegundos.
   */
  took: number;
}

export namespace StockDerivativesResponse {
  export interface Result {
    changed: boolean;

    data: Result.Data;

    requestedSymbol: string;

    symbol: string;
  }

  export namespace Result {
    export interface Data {
      cnpj: string;

      companyName: string;

      /**
       * Um item por exercício, do mais recente ao mais antigo.
       */
      statements: Array<Data.Statement>;
    }

    export namespace Data {
      export interface Statement {
        derivatives: Array<Statement.Derivative>;

        /**
         * Data de entrega do relatório.
         */
        filedAt: string | null;

        fiscalYear: number;

        /**
         * Data das posições: o fim do exercício social.
         */
        periodEnd: string;

        /**
         * Relatório completo, no site da CVM.
         */
        sourceUrl: string | null;

        /**
         * `reported`: os contratos estão em `derivatives` e a soma confere com o total do
         * relatório. `none`: a empresa não tinha derivativos em aberto. `under_review`: os
         * valores ainda não passaram na conferência e não aparecem.
         */
        status: 'reported' | 'none' | 'under_review';

        /**
         * Soma do valor justo dos contratos, em R$.
         */
        totalFairValue: number | null;
      }

      export namespace Statement {
        export interface Derivative {
          /**
           * Valor justo em R$ no fim do exercício. Positivo: a empresa tem a receber.
           * Negativo: tem a pagar.
           */
          fairValue: number | null;

          /**
           * Parte ativa do valor justo, em R$, quando informada.
           */
          fairValueAsset: number | null;

          /**
           * Parte passiva do valor justo, em R$, quando informada. Sempre positiva.
           */
          fairValueLiability: number | null;

          /**
           * Designação contábil: `cash_flow` (fluxo de caixa), `fair_value` (valor justo),
           * `net_investment` (investimento no exterior), `none` (a empresa diz que não
           * designa) ou `not_stated` (o relatório não informa).
           */
          hedge: 'cash_flow' | 'fair_value' | 'net_investment' | 'none' | 'not_stated';

          /**
           * `swap`, `forward` (termo e NDF), `option`, `future`, `embedded` (derivativo
           * embutido) ou `other`.
           */
          instrument: 'swap' | 'forward' | 'option' | 'future' | 'embedded' | 'other';

          /**
           * Contrato ou grupo de contratos, como na nota explicativa.
           */
          name: string;

          /**
           * Valor nocional, na unidade de `notionalUnit`. Null quando o relatório não
           * informa.
           */
          notional: number | null;

          /**
           * Moeda (BRL, USD, EUR...) ou quantidade (`t`, `bbl`, `MWh`, `arroba`, `sc`, `bu`,
           * `lb`, `oz`, `m3`, `contract`...).
           */
          notionalUnit: string | null;

          /**
           * Página do relatório em PDF.
           */
          page: number | null;

          /**
           * Nocional da ponta passiva de um swap, quando é diferente do nocional da ponta
           * ativa.
           */
          payNotional: number | null;

          payNotionalUnit: string | null;

          /**
           * Posição comprada (`long`) ou vendida (`short`), quando informada.
           */
          position: 'long' | 'short' | null;

          /**
           * Risco que o contrato cobre: `currency` (câmbio), `interest` (juros),
           * `inflation`, `commodity`, `equity` (ações), `credit`, `mixed` (mais de um) ou
           * `other`.
           */
          risk: 'currency' | 'interest' | 'inflation' | 'commodity' | 'equity' | 'credit' | 'mixed' | 'other';

          /**
           * Tabela ou nota de onde vem a linha.
           */
          table: string | null;

          /**
           * Moeda, índice ou mercadoria do contrato.
           */
          underlying: string | null;
        }
      }
    }
  }
}

export interface StockDividendsResponse {
  /**
   * Data e hora da requisição em ISO 8601.
   */
  requestedAt: string;

  results: Array<StockDividendsResponse.Result>;

  /**
   * Tempo de processamento, em milissegundos.
   */
  took: number;
}

export namespace StockDividendsResponse {
  export interface Result {
    /**
     * `true` quando `symbol` difere de `requestedSymbol`.
     */
    changed: boolean;

    /**
     * Proventos. Na rota `/api/quote/{tickers}`, vem com `dividends=true`. Na rota
     * `/api/v2/stocks/dividends`, não exige esse parâmetro.
     */
    data: QuoteAPI.DividendsData;

    /**
     * Ticker enviado na requisição.
     */
    requestedSymbol: string;

    /**
     * Ticker usado para os dados retornados.
     */
    symbol: string;
  }
}

export interface StockEarningsCalendarResponse {
  from: string;

  pagination: StockEarningsCalendarResponse.Pagination;

  /**
   * Data e hora da requisição em ISO 8601.
   */
  requestedAt: string;

  results: Array<StockEarningsCalendarResponse.Result>;

  to: string;

  /**
   * Tempo de processamento, em milissegundos.
   */
  took: number;
}

export namespace StockEarningsCalendarResponse {
  export interface Pagination {
    hasMore: boolean;

    limit: number;

    page: number;

    total: number;
  }

  export interface Result {
    /**
     * Identificador estável da divulgação.
     */
    id: string;

    /**
     * Data da apresentação pública dos resultados.
     */
    callDate: string | null;

    /**
     * CNPJ da empresa. null para empresas estrangeiras com BDRs.
     */
    cnpj: string | null;

    companyName: string;

    /**
     * Data de divulgação: a data real quando houver, senão a data prevista.
     */
    date: string;

    /**
     * Mudanças de data, da mais antiga para a mais recente.
     */
    dateChanges: Array<Result.DateChange>;

    /**
     * `confirmed` quando a empresa informou ou já divulgou a data. `estimated` quando
     * a data é uma estimativa, feita com a data do mesmo período no ano anterior.
     */
    dateStatus: 'confirmed' | 'estimated';

    /**
     * Códigos das debêntures da empresa que ainda não venceram. Plano Pro; vazio nos
     * demais planos.
     */
    debentures: Array<string>;

    /**
     * Data de entrega das demonstrações financeiras.
     */
    filingDate: string | null;

    /**
     * Período do exercício. `FY` é o exercício completo, que inclui o 4º trimestre.
     * `H1` é o 1º semestre, para empresas que divulgam resultados semestrais.
     */
    fiscalPeriod: 'Q1' | 'Q2' | 'Q3' | 'H1' | 'FY';

    /**
     * Exercício social. Empresas com exercício fora do ano civil usam o ano em que o
     * exercício termina.
     */
    fiscalYear: number;

    /**
     * Código da empresa na B3.
     */
    issuerCode: string;

    links: Result.Links;

    /**
     * Último dia do período.
     */
    periodEnd: string;

    /**
     * Última data prevista no calendário da empresa.
     */
    plannedDate: string | null;

    /**
     * Horário da divulgação em relação ao pregão de Nova York (09h30 às 16h00, horário
     * local): `beforeMarket`, `duringMarket` ou `afterMarket`. Só para BDRs. null
     * quando não informado.
     */
    releaseTime: 'beforeMarket' | 'duringMarket' | 'afterMarket' | null;

    /**
     * Data em que os resultados foram entregues.
     */
    reportedDate: string | null;

    /**
     * `published` quando os resultados foram entregues. `overdue` quando a data
     * informada pela empresa passou há mais de 2 dias úteis sem entrega. Uma data
     * estimada que passou continua `scheduled`. `scheduled` nos demais casos.
     */
    status: 'scheduled' | 'published' | 'overdue';

    /**
     * Tickers das ações ou BDRs da empresa. Vazio quando a empresa não tem ações
     * listadas.
     */
    tickers: Array<string>;

    /**
     * Momento da última mudança nesta divulgação.
     */
    updatedAt: string;
  }

  export namespace Result {
    export interface DateChange {
      /**
       * Data em que a empresa informou a mudança.
       */
      announcedAt: string;

      /**
       * `date` para a data de divulgação, `callDate` para a apresentação de resultados.
       */
      field: 'date' | 'callDate';

      from: string;

      to: string;
    }

    export interface Links {
      /**
       * Calendário de eventos de onde vem a data prevista.
       */
      calendar: string | null;

      /**
       * Documento com os resultados entregues.
       */
      document: string | null;
    }
  }
}

export interface StockFinancialDataResponse {
  /**
   * Data e hora da requisição em ISO 8601.
   */
  requestedAt: string;

  results: Array<StockFundamentalsSeries>;

  /**
   * Tempo de processamento, em milissegundos.
   */
  took: number;
}

export interface StockHistoricalResponse {
  /**
   * Data e hora da requisição em ISO 8601.
   */
  requestedAt: string;

  results: Array<StockHistoricalResponse.Result>;

  /**
   * Tempo de processamento, em milissegundos.
   */
  took: number;
}

export namespace StockHistoricalResponse {
  export interface Result {
    /**
     * `true` quando `symbol` difere de `requestedSymbol`.
     */
    changed: boolean;

    data: Result.Data;

    /**
     * Ticker enviado na requisição.
     */
    requestedSymbol: string;

    /**
     * Ticker usado para os dados retornados.
     */
    symbol: string;
  }

  export namespace Result {
    export interface Data {
      historicalDataPrice: Array<Data.HistoricalDataPrice>;

      usedInterval: string;

      /**
       * Janela usada. Vem como `custom` quando `startDate` é informado ou quando o plano
       * corta o início de uma série intradiária.
       */
      usedRange: string;
    }

    export namespace Data {
      export interface HistoricalDataPrice {
        adjustedClose: number | null;

        close: number | null;

        /**
         * Data do pregão em Unix timestamp, em segundos.
         */
        date: number;

        high: number | null;

        low: number | null;

        open: number | null;

        volume: number | null;

        /**
         * Preço de fechamento original, sem ajuste. Vem com `includeRaw=true` em
         * intervalos diários. Pode ser nulo.
         */
        rawClose?: number | null;

        /**
         * Preço máximo original, sem ajuste. Vem com `includeRaw=true` em intervalos
         * diários. Pode ser nulo.
         */
        rawHigh?: number | null;

        /**
         * Preço mínimo original, sem ajuste. Vem com `includeRaw=true` em intervalos
         * diários. Pode ser nulo.
         */
        rawLow?: number | null;

        /**
         * Preço de abertura original, sem ajuste. Vem com `includeRaw=true` em intervalos
         * diários. Pode ser nulo.
         */
        rawOpen?: number | null;
      }
    }
  }
}

export interface StockIncomeStatementResponse {
  /**
   * Data e hora da requisição em ISO 8601.
   */
  requestedAt: string;

  results: Array<StockFundamentalsSeries>;

  /**
   * Tempo de processamento, em milissegundos.
   */
  took: number;
}

export interface StockInsiderTransactionsResponse {
  /**
   * Data e hora da requisição em ISO 8601.
   */
  requestedAt: string;

  results: Array<StockInsiderTransactionsResponse.Result>;

  /**
   * Tempo de processamento, em milissegundos.
   */
  took: number;
}

export namespace StockInsiderTransactionsResponse {
  export interface Result {
    changed: boolean;

    data: Result.Data;

    requestedSymbol: string;

    symbol: string;
  }

  export namespace Result {
    export interface Data {
      cnpj: string;

      companyName: string | null;

      /**
       * Movimentações agrupadas por cargo. Os dados não identificam cada pessoa.
       */
      disclosureLevel: 'roleGroup';

      endDate: string;

      /**
       * Primeiro mês de relatório disponível para a empresa. Pode haver meses sem dados.
       */
      firstReportDate: string | null;

      /**
       * Data de apresentação mais recente. Uma correção pode se referir a um mês
       * anterior.
       */
      latestFilingDate: string | null;

      /**
       * Último mês de relatório disponível para a empresa.
       */
      latestReportDate: string | null;

      pagination: Data.Pagination;

      startDate: string;

      /**
       * Movimentações que correspondem aos filtros. Uma lista vazia não indica posição
       * igual a zero.
       */
      transactions: Array<Data.Transaction>;
    }

    export namespace Data {
      export interface Pagination {
        hasMore: boolean;

        limit: number;

        page: number;

        total: number;
      }

      export interface Transaction {
        /**
         * Identificador da movimentação nesta versão do relatório.
         */
        id: string;

        companyRelation: 'company' | 'parent' | 'subsidiary';

        description: string | null;

        direction: 'credit' | 'debit';

        /**
         * Data de apresentação do relatório.
         */
        filingDate: string;

        intermediary: string | null;

        movementType: string;

        /**
         * Quantidade inteira exata. Pode ser negativa.
         */
        quantity: string | null;

        /**
         * Primeiro dia do mês de referência. Não é a data da movimentação.
         */
        reportDate: string;

        roleDescription: string | null;

        roleGroup: 'controller' | 'board' | 'director' | 'fiscalCouncil' | 'statutoryBody' | null;

        securityClass: string | null;

        /**
         * Nome da empresa que emite o valor mobiliário.
         */
        securityCompany: string;

        securityType: string;

        /**
         * Data da movimentação em YYYY-MM-DD.
         */
        transactionDate: string | null;

        /**
         * Valor decimal exato em texto, sem ajuste por desdobramentos. null indica valor
         * ausente.
         */
        unitPrice: string | null;

        /**
         * Versão do relatório. Uma correção substitui a versão anterior.
         */
        version: number;

        /**
         * Valor decimal exato em texto, sem ajuste por desdobramentos. null indica valor
         * ausente.
         */
        volume: string | null;
      }
    }
  }
}

export interface StockOwnershipNetworkResponse {
  /**
   * Com `listedOnly`: cada empresa listada e as entidades no topo da sua cadeia de
   * controle, com controle direto ou por meio de outras empresas. Vazio nos outros
   * casos.
   */
  controls: Array<StockOwnershipNetworkResponse.Control>;

  /**
   * Participações cruzadas: grupos em que cada empresa detém, direta ou
   * indiretamente, as outras.
   */
  cycles: Array<StockOwnershipNetworkResponse.Cycle>;

  depth: number | null;

  edges: Array<StockOwnershipNetworkResponse.Edge>;

  minPercent: number;

  nodes: Array<StockOwnershipNetworkResponse.Node>;

  /**
   * Data e hora da requisição em ISO 8601.
   */
  requestedAt: string;

  root: StockOwnershipNetworkResponse.Root | null;

  /**
   * Tempo de processamento, em milissegundos.
   */
  took: number;

  /**
   * Até 20 controladores, pelo valor de mercado controlado. Com ticker, só os que
   * estão na rede.
   */
  topControllers: Array<StockOwnershipNetworkResponse.TopController>;

  /**
   * A rede passou de `limit` e foi cortada.
   */
  truncated: boolean;
}

export namespace StockOwnershipNetworkResponse {
  export interface Control {
    /**
     * Controlador final.
     */
    from: string;

    /**
     * Empresa listada.
     */
    to: string;

    /**
     * Parte de todas as ações que o controlador tem diretamente. Null quando controla
     * só por meio de outras empresas.
     */
    totalPercent: number | null;

    /**
     * Parte das ações ordinárias que tem diretamente.
     */
    votingPercent: number | null;
  }

  export interface Cycle {
    edges: Array<Cycle.Edge>;

    nodes: Array<string>;
  }

  export namespace Cycle {
    export interface Edge {
      date: string | null;

      /**
       * Quem detém.
       */
      from: string;

      isController: boolean;

      preferredPercent: number | null;

      /**
       * CNPJ da empresa cujo formulário informa a ligação.
       */
      sourceCnpj: string;

      sourceSymbol: string | null;

      /**
       * Empresa detida.
       */
      to: string;

      totalPercent: number | null;

      /**
       * Parte das ações ordinárias.
       */
      votingPercent: number | null;
    }
  }

  export interface Edge {
    date: string | null;

    /**
     * Quem detém.
     */
    from: string;

    isController: boolean;

    preferredPercent: number | null;

    /**
     * CNPJ da empresa cujo formulário informa a ligação.
     */
    sourceCnpj: string;

    sourceSymbol: string | null;

    /**
     * Empresa detida.
     */
    to: string;

    totalPercent: number | null;

    /**
     * Parte das ações ordinárias.
     */
    votingPercent: number | null;
  }

  export interface Node {
    /**
     * Identificador estável do participante. Empresas e fundos: `cnpj:` e a raiz do
     * CNPJ (8 dígitos). Pessoas: `person:` e o nome. Sem documento: `name:` e o nome.
     */
    id: string;

    /**
     * CNPJ com 14 dígitos. Sempre null para pessoas físicas.
     */
    cnpj: string | null;

    /**
     * A empresa entrega o próprio quadro de acionistas.
     */
    isFiler: boolean;

    /**
     * Tipo do participante: empresa, pessoa física, fundo (inclui fundos de pensão),
     * governo (União, estados, municípios, BNDES e BNDESPAR) ou empresa estrangeira.
     */
    kind: 'company' | 'person' | 'fund' | 'government' | 'foreign';

    /**
     * Valor de mercado em R$, para empresas listadas.
     */
    marketCap: number | null;

    name: string;

    /**
     * Ticker principal, quando o participante é listado na B3.
     */
    symbol: string | null;
  }

  export interface Root {
    id: string;

    requestedSymbol: string;

    symbol: string;
  }

  export interface TopController {
    /**
     * Identificador estável do participante. Empresas e fundos: `cnpj:` e a raiz do
     * CNPJ (8 dígitos). Pessoas: `person:` e o nome. Sem documento: `name:` e o nome.
     */
    id: string;

    /**
     * CNPJ com 14 dígitos. Sempre null para pessoas físicas.
     */
    cnpj: string | null;

    companies: Array<string>;

    /**
     * Tipo do participante: empresa, pessoa física, fundo (inclui fundos de pensão),
     * governo (União, estados, municípios, BNDES e BNDESPAR) ou empresa estrangeira.
     */
    kind: 'company' | 'person' | 'fund' | 'government' | 'foreign';

    /**
     * Soma do valor de mercado, em R$, das empresas listadas que a entidade controla
     * no topo da cadeia. Controle conjunto conta para cada controlador.
     */
    marketValueControlled: number;

    name: string;

    /**
     * Ticker principal, quando o participante é listado na B3.
     */
    symbol: string | null;
  }
}

export interface StockProfileResponse {
  /**
   * Data e hora da requisição em ISO 8601.
   */
  requestedAt: string;

  results: Array<StockFundamentalsSeries>;

  /**
   * Tempo de processamento, em milissegundos.
   */
  took: number;
}

export interface StockQuoteResponse {
  /**
   * Data e hora da requisição em ISO 8601.
   */
  requestedAt: string;

  results: Array<StockQuoteResponse.Result>;

  /**
   * Tempo de processamento, em milissegundos.
   */
  took: number;
}

export namespace StockQuoteResponse {
  export interface Result {
    /**
     * `true` quando `symbol` difere de `requestedSymbol`.
     */
    changed: boolean;

    data: Result.Data;

    /**
     * Ticker enviado na requisição.
     */
    requestedSymbol: string;

    /**
     * Ticker usado para os dados retornados.
     */
    symbol: string;
  }

  export namespace Result {
    export interface Data {
      currency: string;

      fiftyTwoWeekHigh: number;

      fiftyTwoWeekLow: number;

      fiftyTwoWeekRange: string;

      logourl: string;

      longName: string;

      marketCap: number | null;

      regularMarketChange: number;

      regularMarketChangePercent: number;

      regularMarketDayHigh: number;

      regularMarketDayLow: number;

      regularMarketDayRange: string;

      regularMarketOpen: number;

      regularMarketPreviousClose: number;

      regularMarketPrice: number;

      /**
       * Horário da cotação em ISO 8601.
       */
      regularMarketTime: string;

      regularMarketVolume: number;

      shortName: string;
    }
  }
}

export interface StockScreenerResponse {
  pagination: StockScreenerResponse.Pagination;

  /**
   * Data e hora da requisição em ISO 8601.
   */
  requestedAt: string;

  results: Array<StockScreenerResponse.Result>;

  /**
   * Tempo de processamento, em milissegundos.
   */
  took: number;
}

export namespace StockScreenerResponse {
  export interface Pagination {
    hasNextPage: boolean;

    limit: number;

    page: number;

    totalItems: number;

    totalPages: number;
  }

  export interface Result {
    /**
     * Tipo do ativo.
     */
    assetType: 'stock' | 'fund' | 'bdr' | null;

    /**
     * Classificação setorial da B3, em português. Vem `null` em fundos, ETFs e
     * empresas sem classificação na B3.
     */
    b3Classification: Result.B3Classification | null;

    /**
     * Setor da empresa por trás do BDR, com os nomes da B3. É uma classificação da
     * brapi, não oficial, porque a B3 não classifica quase nenhum BDR. Vem `null` em
     * BDRs de ETF e nos outros ativos.
     */
    bdrClassification: Result.BdrClassification | null;

    /**
     * Quantidade de ações (ou de ADRs ou cotas de ETF) que um BDR representa. Em
     * AAPL34, `0.05` indica que 20 BDRs equivalem a 1 ação. Vem `null` nos outros
     * ativos e nos BDRs sem paridade confirmada.
     */
    bdrRatio: number | null;

    /**
     * O que o BDR representa: `stock` (ações), `reit` (REITs) ou `etf` (ETFs). Vem
     * `null` nos outros ativos.
     */
    bdrType: 'stock' | 'reit' | 'etf' | null;

    /**
     * Moeda.
     */
    currency: 'BRL';

    /**
     * Bolsa.
     */
    exchange: 'B3';

    /**
     * Data e hora da última atualização dos fundamentos usados. Nulo quando o ativo
     * não tem fundamentos.
     */
    fundamentalsUpdatedAt: string | null;

    /**
     * `true` quando o ativo está em negociação.
     */
    isActive: boolean;

    /**
     * Código ISIN. O ticker fracionário tem o mesmo ISIN do lote padrão. Pode ser
     * nulo, por exemplo em ETFs de renda fixa.
     */
    isin: string | null;

    /**
     * URL do logo.
     */
    logoUrl: string | null;

    /**
     * Nome longo. Pode ser nulo.
     */
    longName: string | null;

    /**
     * Indicadores do ativo. As chaves do plano Pro não vêm no plano Startup.
     */
    metrics: Result.Metrics;

    /**
     * Nome da empresa ou do fundo.
     */
    name: string;

    quote: Result.Quote;

    /**
     * Setor. Pode ser nulo.
     */
    sector: string | null;

    /**
     * Subsetor. Pode ser nulo.
     */
    subsector: string | null;

    /**
     * Subtipo do ativo: stock, unit, fii, etf, fi-infra, fi-agro, fip, fidc, bdr ou
     * warrant (bônus de subscrição).
     */
    subType:
      | 'stock'
      | 'unit'
      | 'fii'
      | 'etf'
      | 'fi-infra'
      | 'fi-agro'
      | 'fip'
      | 'fidc'
      | 'bdr'
      | 'warrant'
      | null;

    /**
     * Ticker do ativo.
     */
    symbol: string;
  }

  export namespace Result {
    /**
     * Classificação setorial da B3, em português. Vem `null` em fundos, ETFs e
     * empresas sem classificação na B3.
     */
    export interface B3Classification {
      /**
       * Setor econômico.
       */
      sector: string;

      /**
       * Segmento.
       */
      segment: string;

      /**
       * Subsetor.
       */
      subsector: string;
    }

    /**
     * Setor da empresa por trás do BDR, com os nomes da B3. É uma classificação da
     * brapi, não oficial, porque a B3 não classifica quase nenhum BDR. Vem `null` em
     * BDRs de ETF e nos outros ativos.
     */
    export interface BdrClassification {
      /**
       * Setor econômico.
       */
      sector: string;

      /**
       * Segmento.
       */
      segment: string;

      /**
       * Subsetor.
       */
      subsector: string;
    }

    /**
     * Indicadores do ativo. As chaves do plano Pro não vêm no plano Startup.
     */
    export interface Metrics {
      /**
       * VPA. Valor patrimonial por ação, em reais. Unidade: reais. Nulo quando não há
       * dado.
       */
      bookValuePerShare: number | null;

      /**
       * Dividend yield. Proventos em dinheiro dos últimos 12 meses sobre o último preço,
       * em fração (0.06 = 6%). Nulo quando não houve proventos. Unidade: fração (0.06 =
       * 6%). Nulo quando não há dado.
       */
      dividendYield: number | null;

      /**
       * LPA. Lucro por ação dos últimos 12 meses, em reais. Unidade: reais. Nulo quando
       * não há dado.
       */
      earningsPerShare: number | null;

      /**
       * EV/EBITDA. Valor da firma sobre EBITDA. Unidade: múltiplo. Nulo quando não há
       * dado.
       */
      enterpriseToEbitda: number | null;

      /**
       * EV/Receita. Valor da firma sobre receita. Unidade: múltiplo. Nulo quando não há
       * dado.
       */
      enterpriseToRevenue: number | null;

      /**
       * Valor da firma. Valor de mercado mais dívida líquida, em reais. Unidade: reais.
       * Nulo quando não há dado.
       */
      enterpriseValue: number | null;

      /**
       * Variação 52 semanas. Variação do preço em 52 semanas, em fração (0.65 = 65%).
       * Unidade: fração (0.06 = 6%). Nulo quando não há dado.
       */
      fiftyTwoWeekChange: number | null;

      /**
       * Margem líquida. Lucro líquido sobre receita, em fração (0.24 = 24%). Unidade:
       * fração (0.06 = 6%). Nulo quando não há dado.
       */
      netMargin: number | null;

      /**
       * PEG. P/L dividido pelo crescimento do lucro. Unidade: múltiplo. Nulo quando não
       * há dado.
       */
      pegRatio: number | null;

      /**
       * P/VP. Preço sobre valor patrimonial. Unidade: múltiplo. Nulo quando não há dado.
       */
      priceToBook: number | null;

      /**
       * P/L. Preço sobre lucro dos últimos 12 meses. É negativo quando a empresa tem
       * prejuízo. Unidade: múltiplo. Nulo quando não há dado.
       */
      trailingPE: number | null;

      /**
       * Liquidez corrente. Ativo circulante sobre passivo circulante. Unidade: múltiplo.
       * Nulo quando não há dado. Só vem no plano Pro.
       */
      currentRatio?: number | null;

      /**
       * Dívida/PL. Dívida bruta sobre patrimônio líquido. Unidade: múltiplo. Nulo quando
       * não há dado. Só vem no plano Pro.
       */
      debtToEquity?: number | null;

      /**
       * Crescimento do lucro. Crescimento do lucro do último trimestre contra o mesmo
       * trimestre do ano anterior, em fração. Unidade: fração (0.06 = 6%). Nulo quando
       * não há dado. Só vem no plano Pro.
       */
      earningsGrowth?: number | null;

      /**
       * Crescimento anual do lucro. Crescimento do lucro no último ano fiscal, em
       * fração. Unidade: fração (0.06 = 6%). Nulo quando não há dado. Só vem no plano
       * Pro.
       */
      earningsGrowthAnnual?: number | null;

      /**
       * EBITDA. EBITDA dos últimos 12 meses, em reais. Unidade: reais. Nulo quando não
       * há dado. Só vem no plano Pro.
       */
      ebitda?: number | null;

      /**
       * Margem EBITDA. EBITDA sobre receita, em fração. Unidade: fração (0.06 = 6%).
       * Nulo quando não há dado. Só vem no plano Pro.
       */
      ebitdaMargin?: number | null;

      /**
       * Fluxo de caixa livre. Fluxo de caixa livre, em reais. Unidade: reais. Nulo
       * quando não há dado. Só vem no plano Pro.
       */
      freeCashflow?: number | null;

      /**
       * Margem bruta. Lucro bruto sobre receita, em fração. Unidade: fração (0.06 = 6%).
       * Nulo quando não há dado. Só vem no plano Pro.
       */
      grossMargin?: number | null;

      /**
       * Dívida líquida/EBITDA. Dívida bruta menos caixa, sobre EBITDA. Nulo quando o
       * EBITDA é zero ou negativo. Unidade: múltiplo. Nulo quando não há dado. Só vem no
       * plano Pro.
       */
      netDebtToEbitda?: number | null;

      /**
       * Margem operacional. Lucro operacional sobre receita, em fração. Unidade: fração
       * (0.06 = 6%). Nulo quando não há dado. Só vem no plano Pro.
       */
      operatingMargin?: number | null;

      /**
       * Liquidez seca. Ativo circulante sem estoques, sobre passivo circulante. Unidade:
       * múltiplo. Nulo quando não há dado. Só vem no plano Pro.
       */
      quickRatio?: number | null;

      /**
       * ROA. Retorno sobre os ativos, em fração. Unidade: fração (0.06 = 6%). Nulo
       * quando não há dado. Só vem no plano Pro.
       */
      returnOnAssets?: number | null;

      /**
       * ROE. Retorno sobre o patrimônio, em fração (0.15 = 15%). Unidade: fração (0.06 =
       * 6%). Nulo quando não há dado. Só vem no plano Pro.
       */
      returnOnEquity?: number | null;

      /**
       * Crescimento da receita. Crescimento da receita do último trimestre contra o
       * mesmo trimestre do ano anterior, em fração. Unidade: fração (0.06 = 6%). Nulo
       * quando não há dado. Só vem no plano Pro.
       */
      revenueGrowth?: number | null;

      /**
       * Crescimento anual da receita. Crescimento da receita no último ano fiscal, em
       * fração. Unidade: fração (0.06 = 6%). Nulo quando não há dado. Só vem no plano
       * Pro.
       */
      revenueGrowthAnnual?: number | null;

      /**
       * Caixa. Caixa e aplicações, em reais. Unidade: reais. Nulo quando não há dado. Só
       * vem no plano Pro.
       */
      totalCash?: number | null;

      /**
       * Dívida bruta. Dívida bruta, em reais. Unidade: reais. Nulo quando não há dado.
       * Só vem no plano Pro.
       */
      totalDebt?: number | null;

      /**
       * Receita. Receita dos últimos 12 meses, em reais. Unidade: reais. Nulo quando não
       * há dado. Só vem no plano Pro.
       */
      totalRevenue?: number | null;
    }

    export interface Quote {
      /**
       * Variação no dia, em porcentagem.
       */
      changePercent: number | null;

      /**
       * Último preço.
       */
      lastPrice: number | null;

      /**
       * Valor de mercado, em reais. Pode ser nulo.
       */
      marketCap: number | null;

      /**
       * Volume negociado no dia.
       */
      volume: number | null;
    }
  }
}

export interface StockShareholdersResponse {
  /**
   * Data e hora da requisição em ISO 8601.
   */
  requestedAt: string;

  results: Array<StockShareholdersResponse.Result>;

  /**
   * Tempo de processamento, em milissegundos.
   */
  took: number;
}

export namespace StockShareholdersResponse {
  export interface Result {
    changed: boolean;

    data: Result.Data;

    requestedSymbol: string;

    symbol: string;
  }

  export namespace Result {
    export interface Data {
      /**
       * Quem detém os acionistas, até onde o formulário informa. Os percentuais
       * referem-se à empresa detida (`owned`).
       */
      chain: Array<Data.Chain>;

      cnpj: string;

      companyName: string;

      filing: Data.Filing;

      /**
       * Ações em circulação: fora das mãos de controladores, administradores e da
       * tesouraria.
       */
      freeFloat: Data.FreeFloat;

      holderCounts: Data.HolderCounts;

      /**
       * Demais acionistas, cada um com menos de 5%.
       */
      others: Data.Others | null;

      /**
       * Controladores e acionistas com 5% ou mais de uma espécie de ação, do maior para
       * o menor.
       */
      shareholders: Array<Data.Shareholder>;

      /**
       * Participações desta empresa em outras empresas. Empresas listadas primeiro.
       */
      stakes: Array<Data.Stake>;

      /**
       * Ações em tesouraria.
       */
      treasury: Data.Treasury | null;

      /**
       * Entidades no topo da cadeia de controle. A busca segue controladores com 10% ou
       * mais e para antes de pessoas físicas. Uma holding com mais de 2 controladores é
       * o topo. Vazio quando não há controle definido.
       */
      ultimateControllers: Array<Data.UltimateController>;
    }

    export namespace Data {
      export interface Chain {
        /**
         * 1: acionista de um acionista; 2: um nível acima.
         */
        level: number;

        owned: Chain.Owned;

        owner: Chain.Owner;
      }

      export namespace Chain {
        export interface Owned {
          /**
           * Identificador estável do participante. Empresas e fundos: `cnpj:` e a raiz do
           * CNPJ (8 dígitos). Pessoas: `person:` e o nome. Sem documento: `name:` e o nome.
           */
          id: string;

          /**
           * CNPJ com 14 dígitos. Sempre null para pessoas físicas.
           */
          cnpj: string | null;

          /**
           * Tipo do participante: empresa, pessoa física, fundo (inclui fundos de pensão),
           * governo (União, estados, municípios, BNDES e BNDESPAR) ou empresa estrangeira.
           */
          kind: 'company' | 'person' | 'fund' | 'government' | 'foreign';

          name: string;

          /**
           * Ticker principal, quando o participante é listado na B3.
           */
          symbol: string | null;
        }

        export interface Owner {
          /**
           * Identificador estável do participante. Empresas e fundos: `cnpj:` e a raiz do
           * CNPJ (8 dígitos). Pessoas: `person:` e o nome. Sem documento: `name:` e o nome.
           */
          id: string;

          /**
           * CNPJ com 14 dígitos. Sempre null para pessoas físicas.
           */
          cnpj: string | null;

          /**
           * Parte das ações ordinárias, em %. É a parte do voto.
           */
          commonPercent: number | null;

          /**
           * Ações ordinárias (ON), com direito a voto.
           */
          commonShares: number | null;

          /**
           * Data da última alteração da posição.
           */
          date: string | null;

          /**
           * O acionista participa do acordo de acionistas.
           */
          inShareholderAgreement: boolean;

          /**
           * A empresa informa o acionista como controlador.
           */
          isController: boolean;

          /**
           * Tipo do participante: empresa, pessoa física, fundo (inclui fundos de pensão),
           * governo (União, estados, municípios, BNDES e BNDESPAR) ou empresa estrangeira.
           */
          kind: 'company' | 'person' | 'fund' | 'government' | 'foreign';

          name: string;

          nationality: string | null;

          /**
           * Parte das ações preferenciais, em %.
           */
          preferredPercent: number | null;

          preferredShares: number | null;

          /**
           * Divisão por classe de ação, quando informada.
           */
          shareClasses: Array<Owner.ShareClass>;

          /**
           * Ticker principal, quando o participante é listado na B3.
           */
          symbol: string | null;

          /**
           * Parte de todas as ações, em %.
           */
          totalPercent: number | null;

          totalShares: number | null;
        }

        export namespace Owner {
          export interface ShareClass {
            percent: number | null;

            shareClass: string;

            shares: number | null;
          }
        }
      }

      export interface Filing {
        archiveYear: number;

        /**
         * Data de entrega desta versão.
         */
        filedAt: string | null;

        referenceDate: string;

        sourceUrl: string | null;

        /**
         * Versão do Formulário de Referência. A empresa entrega nova versão quando o
         * controle ou um acionista com 5% ou mais muda.
         */
        version: number;
      }

      /**
       * Ações em circulação: fora das mãos de controladores, administradores e da
       * tesouraria.
       */
      export interface FreeFloat {
        /**
         * Parte das ações ordinárias, em %. É a parte do voto.
         */
        commonPercent: number | null;

        /**
         * Ações ordinárias (ON), com direito a voto.
         */
        commonShares: number | null;

        /**
         * Parte das ações preferenciais, em %.
         */
        preferredPercent: number | null;

        preferredShares: number | null;

        /**
         * Parte de todas as ações, em %.
         */
        totalPercent: number | null;

        totalShares: number | null;
      }

      export interface HolderCounts {
        companies: number | null;

        individuals: number | null;

        institutions: number | null;
      }

      /**
       * Demais acionistas, cada um com menos de 5%.
       */
      export interface Others {
        /**
         * Parte das ações ordinárias, em %. É a parte do voto.
         */
        commonPercent: number | null;

        /**
         * Ações ordinárias (ON), com direito a voto.
         */
        commonShares: number | null;

        /**
         * Parte das ações preferenciais, em %.
         */
        preferredPercent: number | null;

        preferredShares: number | null;

        /**
         * Parte de todas as ações, em %.
         */
        totalPercent: number | null;

        totalShares: number | null;
      }

      export interface Shareholder {
        /**
         * Identificador estável do participante. Empresas e fundos: `cnpj:` e a raiz do
         * CNPJ (8 dígitos). Pessoas: `person:` e o nome. Sem documento: `name:` e o nome.
         */
        id: string;

        /**
         * CNPJ com 14 dígitos. Sempre null para pessoas físicas.
         */
        cnpj: string | null;

        /**
         * Parte das ações ordinárias, em %. É a parte do voto.
         */
        commonPercent: number | null;

        /**
         * Ações ordinárias (ON), com direito a voto.
         */
        commonShares: number | null;

        /**
         * Data da última alteração da posição.
         */
        date: string | null;

        /**
         * O acionista participa do acordo de acionistas.
         */
        inShareholderAgreement: boolean;

        /**
         * A empresa informa o acionista como controlador.
         */
        isController: boolean;

        /**
         * Tipo do participante: empresa, pessoa física, fundo (inclui fundos de pensão),
         * governo (União, estados, municípios, BNDES e BNDESPAR) ou empresa estrangeira.
         */
        kind: 'company' | 'person' | 'fund' | 'government' | 'foreign';

        name: string;

        nationality: string | null;

        /**
         * Parte das ações preferenciais, em %.
         */
        preferredPercent: number | null;

        preferredShares: number | null;

        /**
         * Divisão por classe de ação, quando informada.
         */
        shareClasses: Array<Shareholder.ShareClass>;

        /**
         * Ticker principal, quando o participante é listado na B3.
         */
        symbol: string | null;

        /**
         * Parte de todas as ações, em %.
         */
        totalPercent: number | null;

        totalShares: number | null;
      }

      export namespace Shareholder {
        export interface ShareClass {
          percent: number | null;

          shareClass: string;

          shares: number | null;
        }
      }

      export interface Stake {
        company: Stake.Company;

        date: string | null;

        isController: boolean;

        /**
         * `shareholderTable`: quadro de acionistas da empresa detida. `subsidiaryList`:
         * lista de controladas e coligadas da própria empresa.
         */
        source: 'shareholderTable' | 'subsidiaryList';

        totalPercent: number | null;

        votingPercent: number | null;
      }

      export namespace Stake {
        export interface Company {
          /**
           * Identificador estável do participante. Empresas e fundos: `cnpj:` e a raiz do
           * CNPJ (8 dígitos). Pessoas: `person:` e o nome. Sem documento: `name:` e o nome.
           */
          id: string;

          /**
           * CNPJ com 14 dígitos. Sempre null para pessoas físicas.
           */
          cnpj: string | null;

          /**
           * Tipo do participante: empresa, pessoa física, fundo (inclui fundos de pensão),
           * governo (União, estados, municípios, BNDES e BNDESPAR) ou empresa estrangeira.
           */
          kind: 'company' | 'person' | 'fund' | 'government' | 'foreign';

          name: string;

          /**
           * Ticker principal, quando o participante é listado na B3.
           */
          symbol: string | null;
        }
      }

      /**
       * Ações em tesouraria.
       */
      export interface Treasury {
        /**
         * Parte das ações ordinárias, em %. É a parte do voto.
         */
        commonPercent: number | null;

        /**
         * Ações ordinárias (ON), com direito a voto.
         */
        commonShares: number | null;

        /**
         * Parte das ações preferenciais, em %.
         */
        preferredPercent: number | null;

        preferredShares: number | null;

        /**
         * Parte de todas as ações, em %.
         */
        totalPercent: number | null;

        totalShares: number | null;
      }

      export interface UltimateController {
        /**
         * Identificador estável do participante. Empresas e fundos: `cnpj:` e a raiz do
         * CNPJ (8 dígitos). Pessoas: `person:` e o nome. Sem documento: `name:` e o nome.
         */
        id: string;

        /**
         * CNPJ com 14 dígitos. Sempre null para pessoas físicas.
         */
        cnpj: string | null;

        /**
         * Tipo do participante: empresa, pessoa física, fundo (inclui fundos de pensão),
         * governo (União, estados, municípios, BNDES e BNDESPAR) ou empresa estrangeira.
         */
        kind: 'company' | 'person' | 'fund' | 'government' | 'foreign';

        name: string;

        /**
         * Ticker principal, quando o participante é listado na B3.
         */
        symbol: string | null;
      }
    }
  }
}

export interface StockSharesResponse {
  /**
   * Data e hora da requisição em ISO 8601.
   */
  requestedAt: string;

  results: Array<StockFundamentalsSeries>;

  /**
   * Tempo de processamento, em milissegundos.
   */
  took: number;
}

export interface StockStatisticsResponse {
  /**
   * Data e hora da requisição em ISO 8601.
   */
  requestedAt: string;

  results: Array<StockFundamentalsSeries>;

  /**
   * Tempo de processamento, em milissegundos.
   */
  took: number;
}

export interface StockTechnicalIndicatorsResponse {
  /**
   * Data e hora da requisição em ISO 8601.
   */
  requestedAt: string;

  results: Array<StockTechnicalIndicatorsResponse.Result>;

  /**
   * Tempo de processamento, em milissegundos.
   */
  took: number;
}

export namespace StockTechnicalIndicatorsResponse {
  export interface Result {
    changed: boolean;

    data: Result.Data;

    meta: Result.Meta;

    requestedSymbol: string;

    symbol: string;
  }

  export namespace Result {
    export interface Data {
      indicators: Array<'sma' | 'ema' | 'rsi' | 'macd'>;

      period: number;

      usedInterval: '1d' | '1wk' | '1mo';

      usedRange: string;

      values: Array<Data.Value>;
    }

    export namespace Data {
      export interface Value {
        /**
         * Fechamento usado no cálculo. É o fechamento ajustado quando ele existe.
         */
        close: number;

        /**
         * Data do ponto em Unix timestamp, em segundos.
         */
        date: number;

        /**
         * Média móvel exponencial de `period` pontos.
         */
        ema?: number | null;

        /**
         * MACD(12, 26, 9): linha MACD, linha de sinal e histograma.
         */
        macd?: Value.Macd;

        /**
         * IFR (RSI) de `period` pontos, com suavização de Wilder.
         */
        rsi?: number | null;

        /**
         * Média móvel simples de `period` pontos.
         */
        sma?: number | null;
      }

      export namespace Value {
        /**
         * MACD(12, 26, 9): linha MACD, linha de sinal e histograma.
         */
        export interface Macd {
          histogram: number | null;

          macd: number | null;

          signal: number | null;
        }
      }
    }

    export interface Meta {
      /**
       * Pontos necessários para o primeiro valor de todos os indicadores pedidos. Quando
       * `warmupBars` é menor, as primeiras linhas trazem `null`.
       */
      requiredWarmupBars: number;

      /**
       * Pontos anteriores à janela usados para aquecer o cálculo. Eles não entram em
       * `values`.
       */
      warmupBars: number;
    }
  }
}

export interface StockValueAddedResponse {
  /**
   * Data e hora da requisição em ISO 8601.
   */
  requestedAt: string;

  results: Array<StockFundamentalsSeries>;

  /**
   * Tempo de processamento, em milissegundos.
   */
  took: number;
}

export interface StockBalanceSheetParams {
  /**
   * Tickers separados por vírgula. Ex.: PETR4,VALE3. `requestedSymbol` identifica o
   * ticker enviado e `symbol` identifica os dados retornados.
   */
  symbols: string;

  /**
   * Traz só os períodos desta base. Sem ele, cada período usa o consolidado quando
   * ele existe. Use `individual` para comparar anos na mesma base: toda empresa da
   * CVM entrega o individual.
   */
  consolidationType?: 'consolidated' | 'individual';

  /**
   * Data final no formato YYYY-MM-DD. Filtra pela data de encerramento do período.
   */
  endDate?: string;

  /**
   * Período de cada linha: anual ou trimestral.
   */
  period?: 'annual' | 'quarterly';

  /**
   * Data inicial no formato YYYY-MM-DD. Filtra pela data de encerramento do período.
   */
  startDate?: string;
}

export interface StockCashFlowParams {
  /**
   * Tickers separados por vírgula. Ex.: PETR4,VALE3. `requestedSymbol` identifica o
   * ticker enviado e `symbol` identifica os dados retornados.
   */
  symbols: string;

  /**
   * Traz só os períodos desta base. Sem ele, cada período usa o consolidado quando
   * ele existe. Use `individual` para comparar anos na mesma base: toda empresa da
   * CVM entrega o individual.
   */
  consolidationType?: 'consolidated' | 'individual';

  /**
   * Data final no formato YYYY-MM-DD. Filtra pela data de encerramento do período.
   */
  endDate?: string;

  /**
   * Período de cada linha: anual ou trimestral.
   */
  period?: 'annual' | 'quarterly';

  /**
   * Data inicial no formato YYYY-MM-DD. Filtra pela data de encerramento do período.
   */
  startDate?: string;
}

export interface StockDerivativesParams {
  /**
   * Tickers separados por vírgula. Máximo de 20.
   */
  symbols: string;

  /**
   * Último exercício social. Padrão: o mais recente disponível.
   */
  endYear?: number;

  /**
   * Primeiro exercício social. Padrão: o mais antigo disponível.
   */
  startYear?: number;
}

export interface StockDividendsParams {
  /**
   * Tickers separados por vírgula. Ex.: PETR4,VALE3. `requestedSymbol` identifica o
   * ticker enviado e `symbol` identifica os dados retornados.
   */
  symbols: string;

  /**
   * Data final no formato YYYY-MM-DD. Filtra proventos em dinheiro por `paymentDate`
   * e eventos em ações por `lastDatePrior`.
   */
  endDate?: string;

  /**
   * Inclui `rawRate`, o valor por ação na escala dos preços sem ajuste. Exige o
   * plano Pro.
   */
  includeRaw?: 'true' | 'false';

  /**
   * Campo de ordenação dos eventos.
   */
  sortBy?: 'paymentDate' | 'lastDatePrior' | 'approvedOn' | 'rate';

  /**
   * Ordem dos eventos.
   */
  sortOrder?: 'asc' | 'desc';

  /**
   * Data inicial no formato YYYY-MM-DD. Filtra proventos em dinheiro por
   * `paymentDate` e eventos em ações por `lastDatePrior`.
   */
  startDate?: string;
}

export interface StockEarningsCalendarParams {
  /**
   * CNPJs das empresas separados por vírgula, com ou sem pontuação. Máximo de 20.
   * Use para empresas sem ações listadas, como emissoras de debêntures.
   */
  cnpjs?: string;

  /**
   * `confirmed` traz datas informadas pela empresa. `estimated` traz datas
   * estimadas.
   */
  dateStatus?: 'confirmed' | 'estimated';

  /**
   * Data inicial de divulgação. Padrão: 7 dias antes de hoje, ou 97 dias antes de
   * `to`. O intervalo máximo é de 366 dias, ou de 10 anos com `symbols` ou `cnpjs`.
   */
  from?: string;

  /**
   * Máximo de divulgações por página.
   */
  limit?: number;

  /**
   * Página.
   */
  page?: number;

  /**
   * `scheduled` (prevista), `published` (divulgada) ou `overdue` (atrasada). Para
   * mais de uma, separe por vírgula.
   */
  status?: 'scheduled' | 'published' | 'overdue';

  /**
   * Tickers separados por vírgula, de ações ou BDRs. Máximo de 20. PETR3 e PETR4
   * retornam a mesma empresa.
   */
  symbols?: string;

  /**
   * Data final de divulgação. Padrão: 97 dias depois de `from` (90 dias depois de
   * hoje).
   */
  to?: string;

  /**
   * `quarterly` (trimestral) ou `annual` (anual). Para mais de um, separe por
   * vírgula.
   */
  types?: 'quarterly' | 'annual';

  /**
   * Retorna só divulgações alteradas a partir deste momento, em ISO 8601. Use para
   * sincronizar sua base.
   */
  updatedSince?: string;
}

export interface StockFinancialDataParams {
  /**
   * Tickers separados por vírgula. Ex.: PETR4,VALE3. `requestedSymbol` identifica o
   * ticker enviado e `symbol` identifica os dados retornados.
   */
  symbols: string;

  /**
   * Data final no formato YYYY-MM-DD. Filtra pela data de encerramento do período.
   */
  endDate?: string;

  /**
   * `current` traz o valor atual. `history` traz a série definida por `period`.
   */
  mode?: 'current' | 'history';

  /**
   * Período de cada linha: anual ou trimestral.
   */
  period?: 'annual' | 'quarterly';

  /**
   * Data inicial no formato YYYY-MM-DD. Filtra pela data de encerramento do período.
   */
  startDate?: string;
}

export interface StockHistoricalParams {
  /**
   * Tickers separados por vírgula. Ex.: PETR4,VALE3. `requestedSymbol` identifica o
   * ticker enviado e `symbol` identifica os dados retornados.
   */
  symbols: string;

  /**
   * Data final no formato YYYY-MM-DD. Sem `startDate`, `range` conta para trás a
   * partir desta data.
   */
  endDate?: string;

  /**
   * Inclui os preços originais sem ajuste (`rawOpen`, `rawHigh`, `rawLow`,
   * `rawClose`) em intervalos diários. Exige o plano Pro.
   */
  includeRaw?: 'true' | 'false';

  /**
   * Intervalo entre os pontos. Padrão: 1d.
   */
  interval?: '1m' | '2m' | '5m' | '15m' | '30m' | '60m' | '90m' | '1h' | '1d' | '5d' | '1wk' | '1mo' | '3mo';

  /**
   * Janela relativa. Padrão: 1mo.
   */
  range?: '1d' | '2d' | '5d' | '7d' | '1mo' | '3mo' | '6mo' | '1y' | '2y' | '5y' | '10y' | 'ytd' | 'max';

  /**
   * Ordem dos pontos por data.
   */
  sortOrder?: 'asc' | 'desc';

  /**
   * Data inicial no formato YYYY-MM-DD.
   */
  startDate?: string;
}

export interface StockIncomeStatementParams {
  /**
   * Tickers separados por vírgula. Ex.: PETR4,VALE3. `requestedSymbol` identifica o
   * ticker enviado e `symbol` identifica os dados retornados.
   */
  symbols: string;

  /**
   * Traz só os períodos desta base. Sem ele, cada período usa o consolidado quando
   * ele existe. Use `individual` para comparar anos na mesma base: toda empresa da
   * CVM entrega o individual.
   */
  consolidationType?: 'consolidated' | 'individual';

  /**
   * Data final no formato YYYY-MM-DD. Filtra pela data de encerramento do período.
   */
  endDate?: string;

  /**
   * Período de cada linha: anual ou trimestral.
   */
  period?: 'annual' | 'quarterly';

  /**
   * Data inicial no formato YYYY-MM-DD. Filtra pela data de encerramento do período.
   */
  startDate?: string;
}

export interface StockInsiderTransactionsParams {
  /**
   * Tickers separados por vírgula. Máximo de 20. Cada ticker identifica a empresa
   * que apresenta o relatório.
   */
  symbols: string;

  /**
   * Inclui versões anteriores dos relatórios. Padrão: false. Versões anteriores
   * podem repetir movimentações.
   */
  allVersions?: 'true' | 'false';

  /**
   * Empresa que emite o valor mobiliário: a própria empresa, sua controladora ou sua
   * controlada.
   */
  companyRelation?: 'company' | 'parent' | 'subsidiary' | 'all';

  /**
   * Entrada ou saída da posição. Inclui transferências e outras movimentações.
   */
  direction?: 'credit' | 'debit';

  /**
   * Data final da movimentação. Padrão: hoje.
   */
  endDate?: string;

  /**
   * Máximo de movimentações por empresa e página.
   */
  limit?: number;

  /**
   * Tipos de movimentação separados por vírgula, com o texto exato do relatório.
   * Ex.: `Compra à vista,Venda à vista` para só as compras e vendas à vista.
   */
  movementType?: string;

  /**
   * Página de cada empresa.
   */
  page?: number;

  /**
   * Grupo de cargos. Cada grupo inclui pessoas vinculadas.
   */
  roleGroup?: 'controller' | 'board' | 'director' | 'fiscalCouncil' | 'statutoryBody';

  /**
   * Data inicial da movimentação. Padrão: 365 dias antes de endDate.
   */
  startDate?: string;
}

export interface StockOwnershipNetworkParams {
  /**
   * Passos a partir do ticker, para cima e para baixo.
   */
  depth?: number;

  /**
   * Inclui pessoas físicas. Padrão: true com ticker, false na rede do mercado.
   */
  includePersons?: 'true' | 'false';

  /**
   * Máximo de participantes (com ticker) ou de ligações (mercado).
   */
  limit?: number;

  /**
   * Só na rede do mercado: traz as ligações entre empresas listadas, todas as
   * empresas listadas e, em `controls`, quem está no topo do controle de cada uma.
   * Padrão: false.
   */
  listedOnly?: 'true' | 'false';

  /**
   * Participação mínima, em % do total ou do voto. Com ticker, controladores entram
   * sempre.
   */
  minPercent?: number | null;

  /**
   * Ticker do centro da rede. Sem ticker, a resposta traz a rede do mercado.
   */
  symbol?: string;
}

export interface StockProfileParams {
  /**
   * Tickers separados por vírgula. Ex.: PETR4,VALE3. `requestedSymbol` identifica o
   * ticker enviado e `symbol` identifica os dados retornados.
   */
  symbols: string;
}

export interface StockQuoteParams {
  /**
   * Tickers separados por vírgula. Ex.: PETR4,VALE3. `requestedSymbol` identifica o
   * ticker enviado e `symbol` identifica os dados retornados.
   */
  symbols: string;
}

export interface StockScreenerParams {
  /**
   * VPA: valor máximo, inclusive. Unidade: reais. Plano mínimo: Startup.
   */
  bookValuePerShareMax?: number;

  /**
   * VPA: valor mínimo, inclusive. Unidade: reais. Plano mínimo: Startup.
   */
  bookValuePerShareMin?: number;

  /**
   * Variação no dia: valor máximo, inclusive. Unidade: porcentagem (2.81 = 2,81%).
   * Plano mínimo: Startup.
   */
  changePercentMax?: number;

  /**
   * Variação no dia: valor mínimo, inclusive. Unidade: porcentagem (2.81 = 2,81%).
   * Plano mínimo: Startup.
   */
  changePercentMin?: number;

  /**
   * Liquidez corrente: valor máximo, inclusive. Unidade: múltiplo. Plano mínimo:
   * Pro.
   */
  currentRatioMax?: number;

  /**
   * Liquidez corrente: valor mínimo, inclusive. Unidade: múltiplo. Plano mínimo:
   * Pro.
   */
  currentRatioMin?: number;

  /**
   * Dívida/PL: valor máximo, inclusive. Unidade: múltiplo. Plano mínimo: Pro.
   */
  debtToEquityMax?: number;

  /**
   * Dívida/PL: valor mínimo, inclusive. Unidade: múltiplo. Plano mínimo: Pro.
   */
  debtToEquityMin?: number;

  /**
   * Dividend yield: valor máximo, inclusive. Unidade: fração (0.06 = 6%). Plano
   * mínimo: Startup.
   */
  dividendYieldMax?: number;

  /**
   * Dividend yield: valor mínimo, inclusive. Unidade: fração (0.06 = 6%). Plano
   * mínimo: Startup.
   */
  dividendYieldMin?: number;

  /**
   * Crescimento anual do lucro: valor máximo, inclusive. Unidade: fração (0.06 =
   * 6%). Plano mínimo: Pro.
   */
  earningsGrowthAnnualMax?: number;

  /**
   * Crescimento anual do lucro: valor mínimo, inclusive. Unidade: fração (0.06 =
   * 6%). Plano mínimo: Pro.
   */
  earningsGrowthAnnualMin?: number;

  /**
   * Crescimento do lucro: valor máximo, inclusive. Unidade: fração (0.06 = 6%).
   * Plano mínimo: Pro.
   */
  earningsGrowthMax?: number;

  /**
   * Crescimento do lucro: valor mínimo, inclusive. Unidade: fração (0.06 = 6%).
   * Plano mínimo: Pro.
   */
  earningsGrowthMin?: number;

  /**
   * LPA: valor máximo, inclusive. Unidade: reais. Plano mínimo: Startup.
   */
  earningsPerShareMax?: number;

  /**
   * LPA: valor mínimo, inclusive. Unidade: reais. Plano mínimo: Startup.
   */
  earningsPerShareMin?: number;

  /**
   * Margem EBITDA: valor máximo, inclusive. Unidade: fração (0.06 = 6%). Plano
   * mínimo: Pro.
   */
  ebitdaMarginMax?: number;

  /**
   * Margem EBITDA: valor mínimo, inclusive. Unidade: fração (0.06 = 6%). Plano
   * mínimo: Pro.
   */
  ebitdaMarginMin?: number;

  /**
   * EBITDA: valor máximo, inclusive. Unidade: reais. Plano mínimo: Pro.
   */
  ebitdaMax?: number;

  /**
   * EBITDA: valor mínimo, inclusive. Unidade: reais. Plano mínimo: Pro.
   */
  ebitdaMin?: number;

  /**
   * EV/EBITDA: valor máximo, inclusive. Unidade: múltiplo. Plano mínimo: Startup.
   */
  enterpriseToEbitdaMax?: number;

  /**
   * EV/EBITDA: valor mínimo, inclusive. Unidade: múltiplo. Plano mínimo: Startup.
   */
  enterpriseToEbitdaMin?: number;

  /**
   * EV/Receita: valor máximo, inclusive. Unidade: múltiplo. Plano mínimo: Startup.
   */
  enterpriseToRevenueMax?: number;

  /**
   * EV/Receita: valor mínimo, inclusive. Unidade: múltiplo. Plano mínimo: Startup.
   */
  enterpriseToRevenueMin?: number;

  /**
   * Valor da firma: valor máximo, inclusive. Unidade: reais. Plano mínimo: Startup.
   */
  enterpriseValueMax?: number;

  /**
   * Valor da firma: valor mínimo, inclusive. Unidade: reais. Plano mínimo: Startup.
   */
  enterpriseValueMin?: number;

  /**
   * Variação 52 semanas: valor máximo, inclusive. Unidade: fração (0.06 = 6%). Plano
   * mínimo: Startup.
   */
  fiftyTwoWeekChangeMax?: number;

  /**
   * Variação 52 semanas: valor mínimo, inclusive. Unidade: fração (0.06 = 6%). Plano
   * mínimo: Startup.
   */
  fiftyTwoWeekChangeMin?: number;

  /**
   * Fluxo de caixa livre: valor máximo, inclusive. Unidade: reais. Plano mínimo:
   * Pro.
   */
  freeCashflowMax?: number;

  /**
   * Fluxo de caixa livre: valor mínimo, inclusive. Unidade: reais. Plano mínimo:
   * Pro.
   */
  freeCashflowMin?: number;

  /**
   * Margem bruta: valor máximo, inclusive. Unidade: fração (0.06 = 6%). Plano
   * mínimo: Pro.
   */
  grossMarginMax?: number;

  /**
   * Margem bruta: valor mínimo, inclusive. Unidade: fração (0.06 = 6%). Plano
   * mínimo: Pro.
   */
  grossMarginMin?: number;

  /**
   * Preço: valor máximo, inclusive. Unidade: reais. Plano mínimo: Startup.
   */
  lastPriceMax?: number;

  /**
   * Preço: valor mínimo, inclusive. Unidade: reais. Plano mínimo: Startup.
   */
  lastPriceMin?: number;

  /**
   * Itens por página. Máximo: 200.
   */
  limit?: number;

  /**
   * Valor de mercado: valor máximo, inclusive. Unidade: reais. Plano mínimo:
   * Startup.
   */
  marketCapMax?: number;

  /**
   * Valor de mercado: valor mínimo, inclusive. Unidade: reais. Plano mínimo:
   * Startup.
   */
  marketCapMin?: number;

  /**
   * Dívida líquida/EBITDA: valor máximo, inclusive. Unidade: múltiplo. Plano mínimo:
   * Pro.
   */
  netDebtToEbitdaMax?: number;

  /**
   * Dívida líquida/EBITDA: valor mínimo, inclusive. Unidade: múltiplo. Plano mínimo:
   * Pro.
   */
  netDebtToEbitdaMin?: number;

  /**
   * Margem líquida: valor máximo, inclusive. Unidade: fração (0.06 = 6%). Plano
   * mínimo: Startup.
   */
  netMarginMax?: number;

  /**
   * Margem líquida: valor mínimo, inclusive. Unidade: fração (0.06 = 6%). Plano
   * mínimo: Startup.
   */
  netMarginMin?: number;

  /**
   * Margem operacional: valor máximo, inclusive. Unidade: fração (0.06 = 6%). Plano
   * mínimo: Pro.
   */
  operatingMarginMax?: number;

  /**
   * Margem operacional: valor mínimo, inclusive. Unidade: fração (0.06 = 6%). Plano
   * mínimo: Pro.
   */
  operatingMarginMin?: number;

  /**
   * Número da página. Começa em 1.
   */
  page?: number;

  /**
   * PEG: valor máximo, inclusive. Unidade: múltiplo. Plano mínimo: Startup.
   */
  pegRatioMax?: number;

  /**
   * PEG: valor mínimo, inclusive. Unidade: múltiplo. Plano mínimo: Startup.
   */
  pegRatioMin?: number;

  /**
   * P/VP: valor máximo, inclusive. Unidade: múltiplo. Plano mínimo: Startup.
   */
  priceToBookMax?: number;

  /**
   * P/VP: valor mínimo, inclusive. Unidade: múltiplo. Plano mínimo: Startup.
   */
  priceToBookMin?: number;

  /**
   * Liquidez seca: valor máximo, inclusive. Unidade: múltiplo. Plano mínimo: Pro.
   */
  quickRatioMax?: number;

  /**
   * Liquidez seca: valor mínimo, inclusive. Unidade: múltiplo. Plano mínimo: Pro.
   */
  quickRatioMin?: number;

  /**
   * ROA: valor máximo, inclusive. Unidade: fração (0.06 = 6%). Plano mínimo: Pro.
   */
  returnOnAssetsMax?: number;

  /**
   * ROA: valor mínimo, inclusive. Unidade: fração (0.06 = 6%). Plano mínimo: Pro.
   */
  returnOnAssetsMin?: number;

  /**
   * ROE: valor máximo, inclusive. Unidade: fração (0.06 = 6%). Plano mínimo: Pro.
   */
  returnOnEquityMax?: number;

  /**
   * ROE: valor mínimo, inclusive. Unidade: fração (0.06 = 6%). Plano mínimo: Pro.
   */
  returnOnEquityMin?: number;

  /**
   * Crescimento anual da receita: valor máximo, inclusive. Unidade: fração (0.06 =
   * 6%). Plano mínimo: Pro.
   */
  revenueGrowthAnnualMax?: number;

  /**
   * Crescimento anual da receita: valor mínimo, inclusive. Unidade: fração (0.06 =
   * 6%). Plano mínimo: Pro.
   */
  revenueGrowthAnnualMin?: number;

  /**
   * Crescimento da receita: valor máximo, inclusive. Unidade: fração (0.06 = 6%).
   * Plano mínimo: Pro.
   */
  revenueGrowthMax?: number;

  /**
   * Crescimento da receita: valor mínimo, inclusive. Unidade: fração (0.06 = 6%).
   * Plano mínimo: Pro.
   */
  revenueGrowthMin?: number;

  /**
   * Parte do ticker, do nome da empresa ou de um ticker antigo.
   */
  search?: string;

  /**
   * Setor. Aceita parte do nome.
   */
  sector?: string;

  /**
   * Campo de ordenação: uma chave de métrica, `symbol` ou `name`. Valores nulos
   * ficam no fim.
   */
  sortBy?:
    | 'symbol'
    | 'name'
    | 'lastPrice'
    | 'changePercent'
    | 'volume'
    | 'marketCap'
    | 'trailingPE'
    | 'priceToBook'
    | 'enterpriseToEbitda'
    | 'enterpriseToRevenue'
    | 'pegRatio'
    | 'earningsPerShare'
    | 'bookValuePerShare'
    | 'netMargin'
    | 'enterpriseValue'
    | 'fiftyTwoWeekChange'
    | 'dividendYield'
    | 'returnOnEquity'
    | 'returnOnAssets'
    | 'grossMargin'
    | 'ebitdaMargin'
    | 'operatingMargin'
    | 'debtToEquity'
    | 'netDebtToEbitda'
    | 'currentRatio'
    | 'quickRatio'
    | 'revenueGrowth'
    | 'earningsGrowth'
    | 'revenueGrowthAnnual'
    | 'earningsGrowthAnnual'
    | 'totalRevenue'
    | 'ebitda'
    | 'freeCashflow'
    | 'totalDebt'
    | 'totalCash';

  /**
   * Ordem. Padrão: `desc`.
   */
  sortOrder?: 'asc' | 'desc';

  /**
   * Subsetor. Nome exato.
   */
  subsector?: string;

  /**
   * Subtipo do ativo: stock, unit, fii, etf, fi-infra, fi-agro, fip, fidc, bdr ou
   * warrant (bônus de subscrição).
   */
  subType?: 'stock' | 'unit' | 'fii' | 'etf' | 'fi-infra' | 'fi-agro' | 'fip' | 'fidc' | 'bdr' | 'warrant';

  /**
   * Caixa: valor máximo, inclusive. Unidade: reais. Plano mínimo: Pro.
   */
  totalCashMax?: number;

  /**
   * Caixa: valor mínimo, inclusive. Unidade: reais. Plano mínimo: Pro.
   */
  totalCashMin?: number;

  /**
   * Dívida bruta: valor máximo, inclusive. Unidade: reais. Plano mínimo: Pro.
   */
  totalDebtMax?: number;

  /**
   * Dívida bruta: valor mínimo, inclusive. Unidade: reais. Plano mínimo: Pro.
   */
  totalDebtMin?: number;

  /**
   * Receita: valor máximo, inclusive. Unidade: reais. Plano mínimo: Pro.
   */
  totalRevenueMax?: number;

  /**
   * Receita: valor mínimo, inclusive. Unidade: reais. Plano mínimo: Pro.
   */
  totalRevenueMin?: number;

  /**
   * P/L: valor máximo, inclusive. Unidade: múltiplo. Plano mínimo: Startup.
   */
  trailingPEMax?: number;

  /**
   * P/L: valor mínimo, inclusive. Unidade: múltiplo. Plano mínimo: Startup.
   */
  trailingPEMin?: number;

  /**
   * Tipo do ativo. Padrão: `stock`.
   */
  type?: 'stock' | 'fund' | 'bdr';

  /**
   * Volume: valor máximo, inclusive. Unidade: ações. Plano mínimo: Startup.
   */
  volumeMax?: number;

  /**
   * Volume: valor mínimo, inclusive. Unidade: ações. Plano mínimo: Startup.
   */
  volumeMin?: number;
}

export interface StockShareholdersParams {
  /**
   * Tickers separados por vírgula. Máximo de 20.
   */
  symbols: string;
}

export interface StockSharesParams {
  /**
   * Tickers separados por vírgula. Ex.: PETR4,VALE3. `requestedSymbol` identifica o
   * ticker enviado e `symbol` identifica os dados retornados.
   */
  symbols: string;

  /**
   * Data final no formato YYYY-MM-DD. Filtra pela data da contagem em
   * `mode=history`.
   */
  endDate?: string;

  /**
   * `current` traz o valor atual. `history` traz a série definida por `period`.
   */
  mode?: 'current' | 'history';

  /**
   * Data inicial no formato YYYY-MM-DD. Filtra pela data da contagem em
   * `mode=history`.
   */
  startDate?: string;
}

export interface StockStatisticsParams {
  /**
   * Tickers separados por vírgula. Ex.: PETR4,VALE3. `requestedSymbol` identifica o
   * ticker enviado e `symbol` identifica os dados retornados.
   */
  symbols: string;

  /**
   * Data final no formato YYYY-MM-DD. Filtra pela data de encerramento do período.
   */
  endDate?: string;

  /**
   * `current` traz o valor atual. `history` traz a série definida por `period`.
   */
  mode?: 'current' | 'history';

  /**
   * Período de cada linha: anual ou trimestral.
   */
  period?: 'annual' | 'quarterly';

  /**
   * Data inicial no formato YYYY-MM-DD. Filtra pela data de encerramento do período.
   */
  startDate?: string;
}

export interface StockTechnicalIndicatorsParams {
  /**
   * Tickers separados por vírgula. Ex.: PETR4,VALE3. O número máximo de tickers por
   * chamada depende do plano.
   */
  symbols: string;

  /**
   * Indicadores separados por vírgula: `sma`, `ema`, `rsi` e `macd`. Padrão: todos.
   */
  indicators?: string;

  /**
   * Intervalo entre os pontos. Padrão: 1d.
   */
  interval?: '1d' | '1wk' | '1mo';

  /**
   * Número de pontos de `sma`, `ema` e `rsi`. O `macd` usa sempre 12, 26 e 9.
   * Padrão: 14.
   */
  period?: number;

  /**
   * Janela das linhas retornadas. O plano define os valores aceitos, como no
   * histórico de preços. Padrão: 3mo.
   */
  range?: '1d' | '2d' | '5d' | '7d' | '1mo' | '3mo' | '6mo' | '1y' | '2y' | '5y' | '10y' | 'ytd' | 'max';

  /**
   * Ordem das linhas por data.
   */
  sortOrder?: 'asc' | 'desc';
}

export interface StockValueAddedParams {
  /**
   * Tickers separados por vírgula. Ex.: PETR4,VALE3. `requestedSymbol` identifica o
   * ticker enviado e `symbol` identifica os dados retornados.
   */
  symbols: string;

  /**
   * Traz só os períodos desta base. Sem ele, cada período usa o consolidado quando
   * ele existe. Use `individual` para comparar anos na mesma base: toda empresa da
   * CVM entrega o individual.
   */
  consolidationType?: 'consolidated' | 'individual';

  /**
   * Data final no formato YYYY-MM-DD. Filtra pela data de encerramento do período.
   */
  endDate?: string;

  /**
   * Período de cada linha: anual ou trimestral.
   */
  period?: 'annual' | 'quarterly';

  /**
   * Data inicial no formato YYYY-MM-DD. Filtra pela data de encerramento do período.
   */
  startDate?: string;
}

export declare namespace Stocks {
  export {
    type StockFundamentalsSeries as StockFundamentalsSeries,
    type StockBalanceSheetResponse as StockBalanceSheetResponse,
    type StockCashFlowResponse as StockCashFlowResponse,
    type StockDerivativesResponse as StockDerivativesResponse,
    type StockDividendsResponse as StockDividendsResponse,
    type StockEarningsCalendarResponse as StockEarningsCalendarResponse,
    type StockFinancialDataResponse as StockFinancialDataResponse,
    type StockHistoricalResponse as StockHistoricalResponse,
    type StockIncomeStatementResponse as StockIncomeStatementResponse,
    type StockInsiderTransactionsResponse as StockInsiderTransactionsResponse,
    type StockOwnershipNetworkResponse as StockOwnershipNetworkResponse,
    type StockProfileResponse as StockProfileResponse,
    type StockQuoteResponse as StockQuoteResponse,
    type StockScreenerResponse as StockScreenerResponse,
    type StockShareholdersResponse as StockShareholdersResponse,
    type StockSharesResponse as StockSharesResponse,
    type StockStatisticsResponse as StockStatisticsResponse,
    type StockTechnicalIndicatorsResponse as StockTechnicalIndicatorsResponse,
    type StockValueAddedResponse as StockValueAddedResponse,
    type StockBalanceSheetParams as StockBalanceSheetParams,
    type StockCashFlowParams as StockCashFlowParams,
    type StockDerivativesParams as StockDerivativesParams,
    type StockDividendsParams as StockDividendsParams,
    type StockEarningsCalendarParams as StockEarningsCalendarParams,
    type StockFinancialDataParams as StockFinancialDataParams,
    type StockHistoricalParams as StockHistoricalParams,
    type StockIncomeStatementParams as StockIncomeStatementParams,
    type StockInsiderTransactionsParams as StockInsiderTransactionsParams,
    type StockOwnershipNetworkParams as StockOwnershipNetworkParams,
    type StockProfileParams as StockProfileParams,
    type StockQuoteParams as StockQuoteParams,
    type StockScreenerParams as StockScreenerParams,
    type StockShareholdersParams as StockShareholdersParams,
    type StockSharesParams as StockSharesParams,
    type StockStatisticsParams as StockStatisticsParams,
    type StockTechnicalIndicatorsParams as StockTechnicalIndicatorsParams,
    type StockValueAddedParams as StockValueAddedParams,
  };
}
