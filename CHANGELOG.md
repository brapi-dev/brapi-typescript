# Changelog

## [1.14.0](https://github.com/brapi-dev/brapi-typescript/compare/v1.13.1...v1.14.0) (2027-01-01)


### Features

* **api:** add ROIC and EV/EBIT computed from stored indicators ([faf6826](https://github.com/brapi-dev/brapi-typescript/commit/faf6826344e104d0d561c810905e367673532502))
* **api:** add the Basel ratios of banks to financial data ([1369aa7](https://github.com/brapi-dev/brapi-typescript/commit/1369aa7a3e324527c89638a6519986bf4ff0587d))
* **api:** add the end date of the 12-month financial data ([4564503](https://github.com/brapi-dev/brapi-typescript/commit/45645032dfcd43306eb10ec7adfe68d008dc97f4))
* **api:** B3 trading calendar, market status and technical indicators ([c6b017e](https://github.com/brapi-dev/brapi-typescript/commit/c6b017e5c627b91b7c64d9a4fd68b27b4a6ba94b))
* **api:** classify the companies behind BDRs by sector ([7385de3](https://github.com/brapi-dev/brapi-typescript/commit/7385de3c5c0ed2911c37a57d6088247e98fce76b))
* **api:** filter news by update time ([4c57c0c](https://github.com/brapi-dev/brapi-typescript/commit/4c57c0c758dfc3bd8bc90e2c044286ee70db5541))
* **api:** filter statements by consolidation basis ([ff503f7](https://github.com/brapi-dev/brapi-typescript/commit/ff503f7f94ddae3250d28fd5db8edda2f0bcb226))
* **api:** give the conversion ratio of pure ticker changes ([84a088e](https://github.com/brapi-dev/brapi-typescript/commit/84a088efdf26baeb834d163285f1178f63d3231f))
* **api:** list the IRDM11 and RBRF11 fund mergers in ticker renames ([3185a08](https://github.com/brapi-dev/brapi-typescript/commit/3185a089730d0389a2d1244111dc2e71dc795088))
* **api:** one-time Pro trial requests for free accounts ([25b19d4](https://github.com/brapi-dev/brapi-typescript/commit/25b19d4c1077848f09812ac4abdcf91c8a9c8bbe))
* **api:** return the B3 sector classification ([574de47](https://github.com/brapi-dev/brapi-typescript/commit/574de47c290d6f603dcc0d826c43511b2d8a94fe))
* **api:** return the BDR ratio as a number ([73c2fb8](https://github.com/brapi-dev/brapi-typescript/commit/73c2fb8722eb00986f729dc55501a6b2747d14c4))
* **api:** return the ISIN in the ticker list and find tickers by ISIN ([4ca1b1b](https://github.com/brapi-dev/brapi-typescript/commit/4ca1b1b0e206b3adb3bd3d585bbfa41a565cee59))
* **api:** search funds without accents and show the NAV date in the list ([d3839aa](https://github.com/brapi-dev/brapi-typescript/commit/d3839aa91528caf11d15c88ae0bc79daeb8ca78e))
* **api:** tell if a BDR is of shares, a REIT or an ETF ([0102fcd](https://github.com/brapi-dev/brapi-typescript/commit/0102fcdd9b784be5d980cd757fac010d49e8eb2f))
* **api:** tell why a ticker is unknown in the resolve endpoint ([ac10245](https://github.com/brapi-dev/brapi-typescript/commit/ac1024582ffa2d5ccfb54f070ec1f990d58d41ac))
* **bulk:** full-history files for yearly Pro and Business ([e982d2d](https://github.com/brapi-dev/brapi-typescript/commit/e982d2da7b5f3dacd1571cd14e7f14f6a5228b0e))
* **bulk:** list the full-history file endpoints in the API spec ([d69d502](https://github.com/brapi-dev/brapi-typescript/commit/d69d50250b1a4948905fa71d11b1e0d88f6a7150))
* **cash-flow:** CAPEX from CVM investing line names ([bef8326](https://github.com/brapi-dev/brapi-typescript/commit/bef83266d82029f0f053bcf86aee7a17397a9511))
* **dividends:** return B3 subscription rights in dividends subscriptions ([f1a2237](https://github.com/brapi-dev/brapi-typescript/commit/f1a223702c91ed2b21b981e86a758e4ccc8748d9))
* **indexes:** IFIX and B3 index daily history from B3 ([5dea56d](https://github.com/brapi-dev/brapi-typescript/commit/5dea56d3d67e424af89b228d42ed486e9aeb472b))
* offer the full files in Parquet ([5e82f4e](https://github.com/brapi-dev/brapi-typescript/commit/5e82f4e6e8b2731a6576d153ab65746d51de8637))
* open derivatives of every listed company, from the notes of the annual statements ([b863bfe](https://github.com/brapi-dev/brapi-typescript/commit/b863bfe43282f3d220c37b651aabb155a2172325))
* **plans:** put the Business plan on sale ([81f6300](https://github.com/brapi-dev/brapi-typescript/commit/81f6300d9b2fd397339c9a9de074eed17ce47a66))
* store and return the daily NAV of each fund subclass ([8035ac5](https://github.com/brapi-dev/brapi-typescript/commit/8035ac5c67670a8cedd999246bc4bcbda5232399))


### Bug Fixes

* **api:** add the missing fields to the related news example ([b3437e0](https://github.com/brapi-dev/brapi-typescript/commit/b3437e0affde516d9884fa3423443dfc8228a658))
* **api:** fill the equity split for industrial balance sheets ([b6f22b6](https://github.com/brapi-dev/brapi-typescript/commit/b6f22b640a87181b90a0dd9f55d641699f1182e2))
* **api:** give no fund vacancy when an impossible building area decides it ([64076c5](https://github.com/brapi-dev/brapi-typescript/commit/64076c5bfc1c911a3b76a62d173cee849d0f2aa5))
* **api:** report price history for delisted tickers in coverage ([297c84f](https://github.com/brapi-dev/brapi-typescript/commit/297c84f0ea3b8a1794f10c5decccca43b832200d))
* **api:** return null for a FII vacancy that the same report contradicts ([7988cce](https://github.com/brapi-dev/brapi-typescript/commit/7988cce45f1e8cabfd064a1d646c79eba9cba6f9))
* **api:** say that total debt already includes debentures and leases ([ef47e2b](https://github.com/brapi-dev/brapi-typescript/commit/ef47e2b396147ba2a32150a0b8f714f376d76bf0))
* **api:** say what cleanEbit and cleanEbitda hold ([39e8252](https://github.com/brapi-dev/brapi-typescript/commit/39e8252d0acbb0a587edac487665fbbe605a0ab3))
* **api:** tell a stock without payouts from an unknown ticker ([09f8461](https://github.com/brapi-dev/brapi-typescript/commit/09f84614b272a5cf99cf4f5ceec2e5db1c9cd746))
* **etl:** drop supplier and loan splits filed as zero under a total ([cdbf260](https://github.com/brapi-dev/brapi-typescript/commit/cdbf260d897e663428f309f5a5b5d213142bae82))
* **etl:** set the status of closed funds from the CVM fund registry ([91e7f42](https://github.com/brapi-dev/brapi-typescript/commit/91e7f422c0e715763cf2d1d2eec88caf8df75951))
* type subscription warrants as warrant, not stock ([dabc543](https://github.com/brapi-dev/brapi-typescript/commit/dabc5437392513364ff16e90b94f6a9a6ad8cdd6))


### Chores

* **package:** add npm keywords ([#26](https://github.com/brapi-dev/brapi-typescript/issues/26)) ([c203a4b](https://github.com/brapi-dev/brapi-typescript/commit/c203a4b86fe02db96ddfd47557b120662d801352))


### Documentation

* **api:** define the FII dividend yield fields ([b867e4a](https://github.com/brapi-dev/brapi-typescript/commit/b867e4a55a3e3571953171739d2c9c2f3d76a4c4))
* **api:** explain the price and yield rules of stock statistics ([dda9ea6](https://github.com/brapi-dev/brapi-typescript/commit/dda9ea6d7491a980867695ec66204982c0f3f03b))
* **api:** point FII dividends docs to the quote route for splits and subscriptions ([99308d1](https://github.com/brapi-dev/brapi-typescript/commit/99308d111e613e3aed68438196909ed6a64b2188))
* **api:** replace expired option examples with contracts that return data ([16a13a9](https://github.com/brapi-dev/brapi-typescript/commit/16a13a986f61a7132e1234ca4c02c69d57626684))
* **api:** say that dividends subscriptions is always empty ([71caa3b](https://github.com/brapi-dev/brapi-typescript/commit/71caa3bc0e2f841c5bdea0c391b2f8cc44569d53))
* **api:** say that revenue-sources lookThrough covers ETFs ([77f1051](https://github.com/brapi-dev/brapi-typescript/commit/77f10514547e0ccb6cd0e3b189a140e880137d61))
* **api:** say when the PTAX stops and that updatedAtDate is UTC ([763280e](https://github.com/brapi-dev/brapi-typescript/commit/763280e14aa4eef356e1a9a3972101cb1ff2c6bb))
* **api:** state where an intraday series starts and what its bars hold ([d1dd512](https://github.com/brapi-dev/brapi-typescript/commit/d1dd5120c9e058e599b8de732209ec5b8734cd2b))

## [1.13.1](https://github.com/brapi-dev/brapi-typescript/compare/v1.13.0...v1.13.1) (2026-11-26)


### Documentation

* **funds:** point /funds/crowding to the monthly history route ([229a6fa](https://github.com/brapi-dev/brapi-typescript/commit/229a6fa2a033c850263a1943340bb08fc1d683ed))

## [1.13.0](https://github.com/brapi-dev/brapi-typescript/compare/v1.12.0...v1.13.0) (2026-11-25)


### Features

* **funds:** investors section on the ticker page — holders, buyers, sellers, insider trades ([970fec6](https://github.com/brapi-dev/brapi-typescript/commit/970fec6a971181bf006a2d5fab049b4b9d8f4c4d))
* **quotes:** find funds without a ticker by name in the carteira fields ([dc6af7a](https://github.com/brapi-dev/brapi-typescript/commit/dc6af7a25e4f1e18cbd70f7096ee2e835cd7d9aa))
* **web:** own pages for the two market maps ([c06fab7](https://github.com/brapi-dev/brapi-typescript/commit/c06fab787f3f09617466df3c6bdfe71003ddb5a3))

## [1.12.0](https://github.com/brapi-dev/brapi-typescript/compare/v1.11.0...v1.12.0) (2026-11-13)


### Features

* **funds:** fund and ETF holdings with look-through, holders and index composition ([59992db](https://github.com/brapi-dev/brapi-typescript/commit/59992dbb0e9ac87b3e4d311626f8e59bf46599f3))
* **funds:** holdings history, company holders lookup, SEC backfill, quote page section ([2c6c2d0](https://github.com/brapi-dev/brapi-typescript/commit/2c6c2d0da9a714289339b83368d848e4b0a4483d))
* **funds:** portfolio composition from fund manager pages ([c639b0a](https://github.com/brapi-dev/brapi-typescript/commit/c639b0a5014cffdfdff83aba2eb720c03fcc57a2))


### Bug Fixes

* **web:** show the 30-day usage window without a renewal date ([6de7bbe](https://github.com/brapi-dev/brapi-typescript/commit/6de7bbe925dadf449b2c8e59a6503cc8acd78694))

## [1.11.0](https://github.com/brapi-dev/brapi-typescript/compare/v1.10.0...v1.11.0) (2026-11-07)


### Features

* add a Fundos tab to /quotes for funds without a ticker, by CNPJ ([c1d75a0](https://github.com/brapi-dev/brapi-typescript/commit/c1d75a0281fd3c839029d4b20831c87b03c1876f))
* **api:** add a fund screener endpoint ([a7362bc](https://github.com/brapi-dev/brapi-typescript/commit/a7362bc0d754bff20f0995ed92db92ca9022e468))
* **api:** debenture codes, CNPJ and cnpjs filter in the earnings calendar ([81eeb4f](https://github.com/brapi-dev/brapi-typescript/commit/81eeb4fcfc542e5fef65357541358c80f29fe4dc))
* **api:** debentures list and profile endpoints ([607345e](https://github.com/brapi-dev/brapi-typescript/commit/607345e78fc68c8eb3b7dd8bacafb9e5c6f31725))
* **api:** earnings calendar for B3 companies ([8fba359](https://github.com/brapi-dev/brapi-typescript/commit/8fba359a467afff249babab6b77ebd9eb250ffbe))
* **api:** merge the CNPJ fund screener into /funds/screener?assetType=unlisted ([dc984bb](https://github.com/brapi-dev/brapi-typescript/commit/dc984bb59ca08ebbf11bfdabc150156fef29aa5c))
* **api:** show the consolidation basis of each statement period ([5c3b73a](https://github.com/brapi-dev/brapi-typescript/commit/5c3b73ae651298f795d5629bda68a38160c31102))
* **etl:** ETF balance sheets and income statements from FNET balancetes ([b1b72ef](https://github.com/brapi-dev/brapi-typescript/commit/b1b72ef20579889f3e198a1937ccc8a74bc274b4))
* **etl:** read BDR payouts from CVM RAD ([ea1b135](https://github.com/brapi-dev/brapi-typescript/commit/ea1b135e077a8e47815bc4f20413a64662be8390))
* **etl:** read the segment table again with the net revenue total ([fad2810](https://github.com/brapi-dev/brapi-typescript/commit/fad28104cc92e40f2d06cca86cf4a9cdf48c21ca))
* **etl:** split DVA third-party remuneration into interest, rents, and other ([22a5209](https://github.com/brapi-dev/brapi-typescript/commit/22a52099ff3ada9604207444807c54a97110db2e))
* **etl:** valuation indicators for BDRs with SEC statements ([c5f6545](https://github.com/brapi-dev/brapi-typescript/commit/c5f6545cae25ad24dac70f7ef555800b47f50ffc))
* **funds:** FIAGRO coverage endpoints and more monthly report fields ([4200b17](https://github.com/brapi-dev/brapi-typescript/commit/4200b1734c1f9f928dfa20e4eba197db73aac355))
* **news:** market and company news with AI summaries and articles ([8935103](https://github.com/brapi-dev/brapi-typescript/commit/89351031ff98b3f8b77495e156ad2662cd3ff4a4))
* revenue sources by activity for companies, BDRs, FIIs, funds, and ETFs ([b5206e5](https://github.com/brapi-dev/brapi-typescript/commit/b5206e581251c4a0320d614d4adc988f369389ad))
* **revenue-sources:** a review model ends label disputes when it keeps the first-pass labels ([5e1f202](https://github.com/brapi-dev/brapi-typescript/commit/5e1f202048a49223fcac03fd60c4f0c8aafeaaf4))
* **revenue-sources:** quarterly revenue by segment from CVM ITR filings ([26fbdad](https://github.com/brapi-dev/brapi-typescript/commit/26fbdadbd570acfaac06e6d41cfcc9cf35dc9b9d))
* **web:** debenture pages, the Debêntures tab and debentures in search ([0374d40](https://github.com/brapi-dev/brapi-typescript/commit/0374d408bc9001892c01789024063808412b78e0))


### Bug Fixes

* **api:** accept the etf asset type in fund dividends ([c46bec8](https://github.com/brapi-dev/brapi-typescript/commit/c46bec8dbb04d6dbf1f46d5c2b606668b63c3cc3))
* **api:** compute fund priceToNav with the close of the NAV day ([196461a](https://github.com/brapi-dev/brapi-typescript/commit/196461ac2b5dd8302f295badd652ce64b5c8be54))
* **api:** date the fund price by its own close ([64d16ac](https://github.com/brapi-dev/brapi-typescript/commit/64d16acb52fde65d0eab00daf0ef5852176ae50b))
* **api:** keep the 3-month revenue of a renamed segment ([5e2acda](https://github.com/brapi-dev/brapi-typescript/commit/5e2acdae1ef45cb0eb644b4921f91e0430056e48))
* **api:** point ETF and fund coverage to the fund endpoints ([e98bd85](https://github.com/brapi-dev/brapi-typescript/commit/e98bd85e537653a376279e9d17c22d762b8ed66a))
* **api:** read FII monthly reports in fund indicators and list ([b63421b](https://github.com/brapi-dev/brapi-typescript/commit/b63421b953b9782df47ae58ba9fe93e44cbe2604))
* **chat:** tell the AI chat that listingSegment NM is Novo Mercado ([01ef134](https://github.com/brapi-dev/brapi-typescript/commit/01ef13428d15736034ec22a9b6be80e81ef27f0c))
* **earnings-calendar:** keep past estimates scheduled, keep last tickers ([ad47538](https://github.com/brapi-dev/brapi-typescript/commit/ad475380701380d11aa3e2d57c187aecb576c191))
* **etl:** put payouts on the split-adjusted price basis ([88108df](https://github.com/brapi-dev/brapi-typescript/commit/88108df04a9dc98e63b9c9a7807404e4078c4ada))
* **funds:** tell fixed-income ETFs from equity ETFs ([6b343a4](https://github.com/brapi-dev/brapi-typescript/commit/6b343a4fdd19ff61de09c4f0603ca1cc11530e0b))
* **revenue-sources:** read each quarter with the segments of the period before ([ca4b025](https://github.com/brapi-dev/brapi-typescript/commit/ca4b025b2a2b33a953fbc2e0d499f7d304b9304f))


### Documentation

* **api:** mark the history open as nullable ([d7fa202](https://github.com/brapi-dev/brapi-typescript/commit/d7fa2022d1ea0bb0649ff2b1df562e9b0a8042dd))
* **api:** state the real referenceDate of the FII indicator history ([4cb1a14](https://github.com/brapi-dev/brapi-typescript/commit/4cb1a14952bf93116b90dc6bf438ca9a2eb23e0a))

## [1.10.0](https://github.com/brapi-dev/brapi-typescript/compare/v1.9.1...v1.10.0) (2026-10-23)


### Features

* add ETF fees from fund regulations ([cb15e4d](https://github.com/brapi-dev/brapi-typescript/commit/cb15e4d9ca826b867f8b933dbb336153b6fdbc3b))


### Bug Fixes

* **api:** date no-trade snapshots by session and keep the endDate session ([fd3e9e3](https://github.com/brapi-dev/brapi-typescript/commit/fd3e9e39302a39f6012a0719e77fbd36ec069264))
* support-reported data, billing and sign-in bugs ([cdead68](https://github.com/brapi-dev/brapi-typescript/commit/cdead68f43de0a922cbfaea23f2e9d33517d6575))

## [1.9.1](https://github.com/brapi-dev/brapi-typescript/compare/v1.9.0...v1.9.1) (2026-10-13)


### Bug Fixes

* **fii:** include announced future payments in /fii/dividends ([751266d](https://github.com/brapi-dev/brapi-typescript/commit/751266d415bd5781bfa610efc2e08c0d7f3c32b7))

## [1.9.0](https://github.com/brapi-dev/brapi-typescript/compare/v1.8.0...v1.9.0) (2026-10-07)


### Features

* **crypto:** persist daily history for available coins ([b2cf1bf](https://github.com/brapi-dev/brapi-typescript/commit/b2cf1bf96869ffd71b8bc377d62415e7c6e69097))
* **web:** market analysis workspace for /quotes and /quote/[ticker], with AI actions ([faad45c](https://github.com/brapi-dev/brapi-typescript/commit/faad45c11a28a9546ebd3682e5c785c702fc4d37))


### Bug Fixes

* **api:** preserve original ticker histories ([b3c2e2a](https://github.com/brapi-dev/brapi-typescript/commit/b3c2e2a91075fac447e0d1bdfe5db5f1a3067642))


### Documentation

* **api:** use Portuguese words for series codes and cross pairs ([9b6939b](https://github.com/brapi-dev/brapi-typescript/commit/9b6939b5d7ddb0e4314dd703f0ecea45a3421ed1))

## [1.8.0](https://github.com/brapi-dev/brapi-typescript/compare/v1.7.1...v1.8.0) (2026-10-02)


### Features

* **api:** publish insider transactions in API, pricing, chat, and MCP ([1393ee7](https://github.com/brapi-dev/brapi-typescript/commit/1393ee79b8faaf92929ee68769523a131ef5c501))

## [1.7.1](https://github.com/brapi-dev/brapi-typescript/compare/v1.7.0...v1.7.1) (2026-10-01)


### Bug Fixes

* **api:** reject unavailable crypto quotes and clarify response docs ([4ca70f6](https://github.com/brapi-dev/brapi-typescript/commit/4ca70f61eb48bfcb42a76c1bb91bbf90b844caf7))
* **api:** resolve AXIA share conversions without merging history ([953bb51](https://github.com/brapi-dev/brapi-typescript/commit/953bb51579d9094e1c8ee705167b0efaa0daf7de))
* **api:** use historical exchange rates for crypto prices ([3669890](https://github.com/brapi-dev/brapi-typescript/commit/3669890acf46c4472f77896d9e10da0035f6012d))

## [1.7.0](https://github.com/brapi-dev/brapi-typescript/compare/v1.6.0...v1.7.0) (2026-09-29)


### Features

* **sdk:** generate the TypeScript and Python SDKs with stlc ([1f6299e](https://github.com/brapi-dev/brapi-typescript/commit/1f6299ec5b3797f731c5f7be9efd179219a2aefe))

## [1.6.0](https://github.com/brapi-dev/brapi-typescript/compare/v1.5.0...v1.6.0) (2026-09-29)


### Features

* full API coverage and auth fix ([7f67fcc](https://github.com/brapi-dev/brapi-typescript/commit/7f67fcc50691a3738083b61b3a4f1e8cf2f570f3))

## 1.5.0 (2026-09-23)

Full Changelog: [v1.4.0...v1.5.0](https://github.com/brapi-dev/brapi-typescript/compare/v1.4.0...v1.5.0)

### Features

* **api:** api update ([4bc5de4](https://github.com/brapi-dev/brapi-typescript/commit/4bc5de435ff6127923dfc89c02d93a4a74176836))
* **api:** api update ([5f45a86](https://github.com/brapi-dev/brapi-typescript/commit/5f45a8650ea499dcbcf3f561427f0acf68bd7fe7))
* **api:** api update ([fad401f](https://github.com/brapi-dev/brapi-typescript/commit/fad401f042a1d8d94fcb308f55fadff38b3375a4))
* **api:** api update ([89e0ed5](https://github.com/brapi-dev/brapi-typescript/commit/89e0ed542b4a227fac546703463ac9832f555137))
* **api:** api update ([43eec39](https://github.com/brapi-dev/brapi-typescript/commit/43eec39ce6e2cdedd03a50673b2a862fd71833c0))
* **api:** api update ([f34d87f](https://github.com/brapi-dev/brapi-typescript/commit/f34d87f4c523563956ab52a4c7f302c3f069698a))
* **api:** api update ([24739c3](https://github.com/brapi-dev/brapi-typescript/commit/24739c37994c72c61f4cfcea3bdc8cc3066ae2c0))
* **api:** api update ([fdcbfce](https://github.com/brapi-dev/brapi-typescript/commit/fdcbfce0b8e4b2879f2ccd13042349494c11a6d8))
* **api:** api update ([ce0ed22](https://github.com/brapi-dev/brapi-typescript/commit/ce0ed22b5c394bb5ecc2efbd41ddac4b5cebdf85))
* **api:** api update ([837c83e](https://github.com/brapi-dev/brapi-typescript/commit/837c83e5403b176d7eea50a183499780e146fcb3))
* **stlc:** configurable CI runner and private-production-repo support in workflow templates ([2bc7dc6](https://github.com/brapi-dev/brapi-typescript/commit/2bc7dc6b25bc92651dc858541f91001f385b9da5))


### Bug Fixes

* **stlc:** stop hand-edited CI workflows from blocking seals and builds ([072806f](https://github.com/brapi-dev/brapi-typescript/commit/072806f05caf7820b5b804d1e0a29b7853f0cb18))


### Chores

* **internal:** codegen related update ([602c4d1](https://github.com/brapi-dev/brapi-typescript/commit/602c4d1ac58243cce40b36c713c6063e42e200cc))


### Documentation

* **mcp:** link to the published local code execution docs ([0f61cfd](https://github.com/brapi-dev/brapi-typescript/commit/0f61cfda4a5b5c3666161dc979b9578ac4ef97eb))

## 1.4.0 (2026-07-11)

Full Changelog: [v1.3.0...v1.4.0](https://github.com/brapi-dev/brapi-typescript/compare/v1.3.0...v1.4.0)

### Features

* **api:** api update ([3794140](https://github.com/brapi-dev/brapi-typescript/commit/379414081641b3d861fbbd7a04cb4537032ed42a))
* **api:** api update ([60d3317](https://github.com/brapi-dev/brapi-typescript/commit/60d331746bff1a95e2aca80f96e4ab6f94e65591))


### Bug Fixes

* **ci:** bump @arethetypeswrong/cli to ^0.18.0 and run CI workflows on Node 24 ([4b96f43](https://github.com/brapi-dev/brapi-typescript/commit/4b96f435e88320a9e5bdab0825828f5b2ef55413))

## 1.3.0 (2026-06-23)

Full Changelog: [v1.2.1...v1.3.0](https://github.com/brapi-dev/brapi-typescript/compare/v1.2.1...v1.3.0)

### Features

* **api:** api update ([0703142](https://github.com/brapi-dev/brapi-typescript/commit/07031421bd1f81ac6dc21ecba607fceb81822caa))


### Bug Fixes

* **client:** send content-type header for requests with an omitted optional body ([8fcb3f6](https://github.com/brapi-dev/brapi-typescript/commit/8fcb3f65e97decc540e94e65b05232f510bf9266))

## 1.2.1 (2026-06-02)

Full Changelog: [v1.2.0...v1.2.1](https://github.com/brapi-dev/brapi-typescript/compare/v1.2.0...v1.2.1)

### Bug Fixes

* use npm publish instead of yarn publish ([c13c699](https://github.com/brapi-dev/brapi-typescript/commit/c13c6997d0043df0641bb028d92e08c893fb7aed))

## 1.2.0 (2026-05-28)

Full Changelog: [v1.1.1...v1.2.0](https://github.com/brapi-dev/brapi-typescript/compare/v1.1.1...v1.2.0)

### Features

* **api:** api update ([fdab6ee](https://github.com/brapi-dev/brapi-typescript/commit/fdab6eea1e7da145d1f13c3f31b71eac56c1874d))
* **api:** api update ([0dceeff](https://github.com/brapi-dev/brapi-typescript/commit/0dceeff4032a4bf37648de730003b365cad6d9fa))


### Chores

* **internal:** codegen related update ([157d513](https://github.com/brapi-dev/brapi-typescript/commit/157d5138aba519100de4d9ab330d54c2b1668575))

## 1.1.1 (2026-05-18)

Full Changelog: [v1.1.0...v1.1.1](https://github.com/brapi-dev/brapi-typescript/compare/v1.1.0...v1.1.1)

### Chores

* update SDK settings ([a5d40f5](https://github.com/brapi-dev/brapi-typescript/commit/a5d40f5647d60e775e8171b7939dc4d3af13683c))

## 1.1.0 (2026-05-14)

Full Changelog: [v1.0.5...v1.1.0](https://github.com/brapi-dev/brapi-typescript/compare/v1.0.5...v1.1.0)

### Features

* **api:** api update ([d5f6e30](https://github.com/brapi-dev/brapi-typescript/commit/d5f6e300331af191998587f3c8fb022556b687a4))
* **api:** api update ([0485af4](https://github.com/brapi-dev/brapi-typescript/commit/0485af41c8bf93d23ceb5ea96c0d467200bfa653))
* **api:** api update ([f7373a9](https://github.com/brapi-dev/brapi-typescript/commit/f7373a96ee85060dc9a62538287db34a8f2403c2))
* **api:** api update ([925a8c7](https://github.com/brapi-dev/brapi-typescript/commit/925a8c7f7e4225ee3b5d1852f1c3286a65d89acf))
* **api:** api update ([2aaba0a](https://github.com/brapi-dev/brapi-typescript/commit/2aaba0aca81958fcea63f9e143267db9c1c0145e))


### Bug Fixes

* **client:** avoid memory leak with abort signals ([8d95d6f](https://github.com/brapi-dev/brapi-typescript/commit/8d95d6fd20b0c692206731b9130df6a49ef9e217))
* **client:** avoid removing abort listener too early ([13b9922](https://github.com/brapi-dev/brapi-typescript/commit/13b99225a929f1cfc968313464df754b9f64b9fb))
* **docs/contributing:** correct pnpm link command ([1a93d46](https://github.com/brapi-dev/brapi-typescript/commit/1a93d46145de5605b9b1fc088f5ba998626246d0))


### Chores

* **client:** do not parse responses with empty content-length ([8d77067](https://github.com/brapi-dev/brapi-typescript/commit/8d770677b7685b6b5115eec2a678f05bab13b5fd))
* **client:** restructure abort controller binding ([940d1c2](https://github.com/brapi-dev/brapi-typescript/commit/940d1c22aec74bbb2394953b189c57eda013baff))
* **internal/client:** fix form-urlencoded requests ([4767da4](https://github.com/brapi-dev/brapi-typescript/commit/4767da44630b6bb2ca454d103f4098ab1c57561e))
* **internal:** avoid type checking errors with ts-reset ([fccc6b5](https://github.com/brapi-dev/brapi-typescript/commit/fccc6b5f06cb7463889b71d0792e3af84b069ff2))
* **internal:** codegen related update ([25622be](https://github.com/brapi-dev/brapi-typescript/commit/25622bef08cc36641fc89b6e8f7351008faaa16f))
* **internal:** codegen related update ([08f509e](https://github.com/brapi-dev/brapi-typescript/commit/08f509e2c2ae158a3a1fd13baef3684e66f131bc))
* **internal:** codegen related update ([c933231](https://github.com/brapi-dev/brapi-typescript/commit/c933231bafcaf35d797589346fb3c6eda0b00669))
* **internal:** codegen related update ([f717a67](https://github.com/brapi-dev/brapi-typescript/commit/f717a676e60e7b4194274b295a9a796ef6def9a8))
* **internal:** codegen related update ([0355b44](https://github.com/brapi-dev/brapi-typescript/commit/0355b442c06b7e38af155e0306a12b5b9885d6a2))
* **internal:** codegen related update ([4b7c5c4](https://github.com/brapi-dev/brapi-typescript/commit/4b7c5c4c51665d9e4176eeada4a670fc842c0e84))
* **internal:** codegen related update ([4f9d430](https://github.com/brapi-dev/brapi-typescript/commit/4f9d430ea9c20845e0eac9f719fff3d728e564ec))
* **internal:** move stringifyQuery implementation to internal function ([a538d3e](https://github.com/brapi-dev/brapi-typescript/commit/a538d3e7e21e10015da9e09005b75f898a006b31))
* **internal:** remove mock server code ([3ed6269](https://github.com/brapi-dev/brapi-typescript/commit/3ed6269f28554ca012cd8470afd7f1d99a30b33c))
* update mock server docs ([fde3193](https://github.com/brapi-dev/brapi-typescript/commit/fde31931e0c13f8bdca6aca52062c87e0c0d6aab))

## 1.0.5 (2026-01-24)

Full Changelog: [v1.0.4...v1.0.5](https://github.com/brapi-dev/brapi-typescript/compare/v1.0.4...v1.0.5)

### Chores

* **ci:** upgrade `actions/github-script` ([1d1641d](https://github.com/brapi-dev/brapi-typescript/commit/1d1641d9e01f01f5071de6e1540d406d8e9cd5d0))

## 1.0.4 (2026-01-17)

Full Changelog: [v1.0.3...v1.0.4](https://github.com/brapi-dev/brapi-typescript/compare/v1.0.3...v1.0.4)

### Chores

* **internal:** update `actions/checkout` version ([740b3a4](https://github.com/brapi-dev/brapi-typescript/commit/740b3a4eb465b3c686fed3df3c275c3f45f26606))
* **internal:** upgrade babel, qs, js-yaml ([8ae2bf9](https://github.com/brapi-dev/brapi-typescript/commit/8ae2bf9d5f1a41c36bed34aa2c14b0ad6bd642e2))

## 1.0.3 (2026-01-09)

Full Changelog: [v1.0.2...v1.0.3](https://github.com/brapi-dev/brapi-typescript/compare/v1.0.2...v1.0.3)

### Chores

* break long lines in snippets into multiline ([0ad21db](https://github.com/brapi-dev/brapi-typescript/commit/0ad21db412ef19e1bfaa289dade2d847841e4340))
* **internal:** codegen related update ([7f1e27e](https://github.com/brapi-dev/brapi-typescript/commit/7f1e27ee7cef8d6e1d85c6aef27aa59b8b15c3c9))

## 1.0.2 (2025-12-06)

Full Changelog: [v1.0.1...v1.0.2](https://github.com/brapi-dev/brapi-typescript/compare/v1.0.1...v1.0.2)

### Bug Fixes

* **mcp:** correct code tool API endpoint ([3636679](https://github.com/brapi-dev/brapi-typescript/commit/36366799dad7f5a62f180ee45b8d29ddb2bc97b9))
* **mcp:** return correct lines on typescript errors ([a7de3af](https://github.com/brapi-dev/brapi-typescript/commit/a7de3af9c12146db80825f048665b0f790a4e97b))


### Chores

* **client:** fix logger property type ([58cbf2e](https://github.com/brapi-dev/brapi-typescript/commit/58cbf2ed8a97df727a51bdb289c191b53d159744))
* **internal:** codegen related update ([f05de88](https://github.com/brapi-dev/brapi-typescript/commit/f05de886faf783d91d88324f921687aa017fe9bf))
* **internal:** codegen related update ([09b7725](https://github.com/brapi-dev/brapi-typescript/commit/09b7725e970113b0675dfc0528db0a0e85eb3acb))
* **internal:** upgrade eslint ([a423cce](https://github.com/brapi-dev/brapi-typescript/commit/a423cce6c9b79931933169053d52f55f2a3bfc41))

## 1.0.1 (2025-10-12)

Full Changelog: [v1.0.0...v1.0.1](https://github.com/brapi-dev/brapi-typescript/compare/v1.0.0...v1.0.1)

### Chores

* update SDK settings ([eb8d73a](https://github.com/brapi-dev/brapi-typescript/commit/eb8d73ad45a7527564843816a53bbc9cbc4819d8))
* update SDK settings ([922cfbc](https://github.com/brapi-dev/brapi-typescript/commit/922cfbce48f412ca53e1c9098ca69eedb12d7c5d))

## 1.0.0 (2025-10-12)

Full Changelog: [v0.0.1...v1.0.0](https://github.com/brapi-dev/brapi-typescript/compare/v0.0.1...v1.0.0)

### Chores

* update SDK settings ([551afe3](https://github.com/brapi-dev/brapi-typescript/commit/551afe39d139c11f6e6ace580ed8faa06217a073))
* update SDK settings ([14efeb5](https://github.com/brapi-dev/brapi-typescript/commit/14efeb558642ad68760ce354f10d6f37a1df7f68))
