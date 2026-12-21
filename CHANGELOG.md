# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

## [0.19.2](https://github.com/apotdevin/thunderhub/compare/v0.19.1...v0.19.2) (2026-12-21)


### Bug Fixes

* stop enabling tapd global universe sync insert ([#794](https://github.com/apotdevin/thunderhub/issues/794)) ([619c3ff](https://github.com/apotdevin/thunderhub/commit/619c3ffc885f9a2dd2bc2a645ce58b71b327a478))

## [0.19.1](https://github.com/apotdevin/thunderhub/compare/v0.19.0...v0.19.1) (2026-10-22)


### Bug Fixes

* bump Node to 24.22.1 for October 2026 security releases ([#785](https://github.com/apotdevin/thunderhub/issues/785)) ([9213958](https://github.com/apotdevin/thunderhub/commit/9213958674cd923b48cb352ac5c26a641a2e1a96))
* **litd:** normalize hex-or-base64 credentials for the tapd client ([#773](https://github.com/apotdevin/thunderhub/issues/773)) ([cc8f5a9](https://github.com/apotdevin/thunderhub/commit/cc8f5a9f94908b4471aa1ab7704d9a76e511220a))

## [0.19.0](https://github.com/apotdevin/thunderhub/compare/v0.18.4...v0.19.0) (2026-08-28)


### Features

* disable Boltz swaps and show service notice ([#772](https://github.com/apotdevin/thunderhub/issues/772)) ([bfebdea](https://github.com/apotdevin/thunderhub/commit/bfebdea87e1b2586a405a9cc141a28971281810d))


### Bug Fixes

* base path url handling ([bf60991](https://github.com/apotdevin/thunderhub/commit/bf6099131e976b978cb7be9034dcfe5ef74e3803))
* **magma:** add referrer and verify seller asset-channel support [AMB-2708] ([#768](https://github.com/apotdevin/thunderhub/issues/768)) ([28d1aa3](https://github.com/apotdevin/thunderhub/commit/28d1aa376be860b517c395da32e8f0e5b89fea0f))


### Improvements

* invoice and payment search ([5e116d7](https://github.com/apotdevin/thunderhub/commit/5e116d7359398fc5323e5c8e3e13e9fcee8a9762))

## [0.18.4](https://github.com/apotdevin/thunderhub/compare/v0.18.3...v0.18.4) (2026-05-29)


### Bug Fixes

* **assets:** add native display formatting to trading distribution view [AMB-2611] ([#765](https://github.com/apotdevin/thunderhub/issues/765)) ([42a4501](https://github.com/apotdevin/thunderhub/commit/42a4501059c421f7177e51f1d3d864b97c87922f))
* update buy execution path to not build a route with too little final CLTV headroom ([#764](https://github.com/apotdevin/thunderhub/issues/764)) ([6616f2a](https://github.com/apotdevin/thunderhub/commit/6616f2a19cf92c82169a47207a5b51e75cd4acab))

## [0.18.3](https://github.com/apotdevin/thunderhub/compare/v0.18.2...v0.18.3) (2026-05-15)


### CI

* push flag change ([826dce3](https://github.com/apotdevin/thunderhub/commit/826dce3cf1ec7dd920a52dccdbf2a3ff99054e2a))

## [0.18.2](https://github.com/apotdevin/thunderhub/compare/v0.18.1...v0.18.2) (2026-05-15)


### Bug Fixes

* otp guardrails min secret bytes 10 ([#757](https://github.com/apotdevin/thunderhub/issues/757)) ([7d9d197](https://github.com/apotdevin/thunderhub/commit/7d9d19713af0dc67ec35d793da8023c68df08685))


### CI

* workflow trigger change ([269e46c](https://github.com/apotdevin/thunderhub/commit/269e46ca5b9262b97fa95e5a692063cc2651dd9b))

## [0.18.1](https://github.com/apotdevin/thunderhub/compare/v0.18.0...v0.18.1) (2026-05-14)


### Improvements

* **ci:** increase docker run timeout to 2hrs ([#759](https://github.com/apotdevin/thunderhub/issues/759)) ([e21c848](https://github.com/apotdevin/thunderhub/commit/e21c848515087541244ef9bb3b9bbf4e21ce7ea1))

## [0.18.0](https://github.com/apotdevin/thunderhub/compare/v0.17.0...v0.18.0) (2026-05-05)


### Features

* add fly.toml file ([#752](https://github.com/apotdevin/thunderhub/issues/752)) ([bd5dda7](https://github.com/apotdevin/thunderhub/commit/bd5dda71d3a5cb5b3769db1631048fa833fbc22f))
* multi-hop swaps with circular rebalancing ([#749](https://github.com/apotdevin/thunderhub/issues/749)) ([7e5fb5c](https://github.com/apotdevin/thunderhub/commit/7e5fb5cdebc8a902ab66ef71a790d41ffd1a2b10))
* show asset balance columns in pending asset channels table ([#740](https://github.com/apotdevin/thunderhub/issues/740)) ([295f6a9](https://github.com/apotdevin/thunderhub/commit/295f6a9a23b238520d4fd0c827d94f4133da8062))


### Bug Fixes

* **database:** postgres node-setup wizard query fails with SUBSTR on uuid ([#750](https://github.com/apotdevin/thunderhub/issues/750)) ([591e2ef](https://github.com/apotdevin/thunderhub/commit/591e2ef7770596c641a6578fb4550c9de2f54a2a))
* handle channel-open timeout gracefully and reflect in-progress orders ([#746](https://github.com/apotdevin/thunderhub/issues/746)) ([dfc0476](https://github.com/apotdevin/thunderhub/commit/dfc0476e8fa5756f65fd9602a095fc8c00e1419f))
* set asset_id to null for SALE magma orders ([#756](https://github.com/apotdevin/thunderhub/issues/756)) ([68d9146](https://github.com/apotdevin/thunderhub/commit/68d9146135dcb48a52bcd229ec1e524e309f91c4))
* **transactions:** format trade memo in invoice and payments cards ([#754](https://github.com/apotdevin/thunderhub/issues/754)) ([818e82e](https://github.com/apotdevin/thunderhub/commit/818e82e052a2653859edf48397c8011d438da626))


### Improvements

* correct instructions in `/node-setup` route [AMB-2557] ([#747](https://github.com/apotdevin/thunderhub/issues/747)) ([9f06296](https://github.com/apotdevin/thunderhub/commit/9f06296c440ebabf294615187c3091fa2f3abb95))
* disable mobile drag ([e0286fd](https://github.com/apotdevin/thunderhub/commit/e0286fd315702632fe6118d8d38b2e61a647a129))

## [0.17.0](https://github.com/apotdevin/thunderhub/compare/v0.16.2...v0.17.0) (2026-04-30)


### Features

* per-channel notes (inline editing in channels table) ([#744](https://github.com/apotdevin/thunderhub/issues/744)) ([f62b48f](https://github.com/apotdevin/thunderhub/commit/f62b48fa245b382dd07b3921cec5f91186069c00))


### Improvements

* default to buy side order form ([3b110fc](https://github.com/apotdevin/thunderhub/commit/3b110fc77ec7b60ea0bfa6714c2d7c6e8147e3bb))
* trading partner change ([fa1de4d](https://github.com/apotdevin/thunderhub/commit/fa1de4dd7fe44702f634c9534440e1aefe8d59bc))

## [0.16.2](https://github.com/apotdevin/thunderhub/compare/v0.16.1...v0.16.2) (2026-04-29)


### Improvements

* fix setup page login input ([#741](https://github.com/apotdevin/thunderhub/issues/741)) ([0953114](https://github.com/apotdevin/thunderhub/commit/095311402f8a780c17a0f6f92cc539bb256fd71a))

## [0.16.1](https://github.com/apotdevin/thunderhub/compare/v0.16.0...v0.16.1) (2026-04-28)


### Bug Fixes

* read TA channel cltv/fee from invoice route hint in rebalance ([#738](https://github.com/apotdevin/thunderhub/issues/738)) ([f5f3b9f](https://github.com/apotdevin/thunderhub/commit/f5f3b9f5a34b49dd461c2b94141a0d13df45238d))

## [0.16.0](https://github.com/apotdevin/thunderhub/compare/v0.15.5...v0.16.0) (2026-04-28)


### Features

* add BTC liquidity safeguard to asset trade flow ([#705](https://github.com/apotdevin/thunderhub/issues/705)) ([71454ca](https://github.com/apotdevin/thunderhub/commit/71454ca2680349acd45d20cc374be564a89d611a))
* add db nodes and switch in ui ([62ab375](https://github.com/apotdevin/thunderhub/commit/62ab3752907187201e957524f1abe188a7d12ff8))
* add precision parameter to asset minting ([#706](https://github.com/apotdevin/thunderhub/issues/706)) ([5553d9b](https://github.com/apotdevin/thunderhub/commit/5553d9b0b6f9950b8ad0e102b2cca56547834301))
* add tapd daemon info to advanced assets view ([#711](https://github.com/apotdevin/thunderhub/issues/711)) ([4063775](https://github.com/apotdevin/thunderhub/commit/4063775d2104eec360b403d7cec9a9ce2c6baabf))
* add taproot asset invoice creation ([#671](https://github.com/apotdevin/thunderhub/issues/671)) ([50302b8](https://github.com/apotdevin/thunderhub/commit/50302b82f458570ba31b3a26913c12446ff63038))
* add taproot assets page with list, send, receive ([#664](https://github.com/apotdevin/thunderhub/issues/664)) ([00f248a](https://github.com/apotdevin/thunderhub/commit/00f248a2eac4031eb6ed489f17db46576af63dc4))
* add trading offers section for taproot assets ([#667](https://github.com/apotdevin/thunderhub/issues/667)) ([72431bd](https://github.com/apotdevin/thunderhub/commit/72431bd1e2a633ab9bffc68656a26b30d794240e))
* add transfers, mint, burn, channels, universe management ([#665](https://github.com/apotdevin/thunderhub/issues/665)) ([581b301](https://github.com/apotdevin/thunderhub/commit/581b3014a57fb21cf0ab8012eb09d40f64838b5f))
* always create private channels for asset magma orders ([#714](https://github.com/apotdevin/thunderhub/issues/714)) ([72e3dc3](https://github.com/apotdevin/thunderhub/commit/72e3dc34f8516a1a8e491d84d86bcf28aabead63))
* bake super macaroon option ([5a6f067](https://github.com/apotdevin/thunderhub/commit/5a6f0675faaa2c56db9accd3cc9c3cba8b35c222))
* db initial setup ([1117879](https://github.com/apotdevin/thunderhub/commit/11178793b9003d1983991cb2205469ec2d3a13b8))
* display asset channel balances in channels tab ([#712](https://github.com/apotdevin/thunderhub/issues/712)) ([d611aaa](https://github.com/apotdevin/thunderhub/commit/d611aaa0be45014b409953cc68d4db982d0a6736))
* execute swaps ([0822483](https://github.com/apotdevin/thunderhub/commit/08224832827119f97cf7ba06dd6e5979cd276480))
* execute swaps ([#698](https://github.com/apotdevin/thunderhub/issues/698)) ([c3f7f91](https://github.com/apotdevin/thunderhub/commit/c3f7f918799c2daa5c486d013ea3950bbaea9d15))
* Filter Magma Orders by node [AMB-2522] ([#734](https://github.com/apotdevin/thunderhub/issues/734)) ([d0db288](https://github.com/apotdevin/thunderhub/commit/d0db288f86ddc5e8f46899956070086e0afb3a7b))
* guided steps ([#736](https://github.com/apotdevin/thunderhub/issues/736)) ([2864186](https://github.com/apotdevin/thunderhub/commit/286418631821dc25f79715c7b6b431f813761026))
* in-app payment for Magma orders ([#720](https://github.com/apotdevin/thunderhub/issues/720)) ([0bdcf33](https://github.com/apotdevin/thunderhub/commit/0bdcf331a2e304ead78322ce2ab06def6c6efc9c))
* node tables ([129d094](https://github.com/apotdevin/thunderhub/commit/129d094156fe457cea5c441b4a83795b16252db9))
* pending channels in trade preview and offer list ([#707](https://github.com/apotdevin/thunderhub/issues/707)) ([60c8455](https://github.com/apotdevin/thunderhub/commit/60c84554fcfab70a886f974885d9f50a6f9a407e))
* portfolio distribution card in assets tab (AMB-2390) ([#687](https://github.com/apotdevin/thunderhub/issues/687)) ([9fcdbea](https://github.com/apotdevin/thunderhub/commit/9fcdbea76604b004fa714dfc071c7e823b29ffbc))
* setup trading partner (trade magma) [AMB-2421] ([#697](https://github.com/apotdevin/thunderhub/issues/697)) ([09bf1be](https://github.com/apotdevin/thunderhub/commit/09bf1be58196f4863e9d68e6466e1fb75a367047))
* show Amboss Listed badge on supported assets (AMB-2409) ([#695](https://github.com/apotdevin/thunderhub/issues/695)) ([5743c74](https://github.com/apotdevin/thunderhub/commit/5743c741273b82605eb5b6eb35acd5f63f35da14))
* show pending Magma orders on Channels page ([#700](https://github.com/apotdevin/thunderhub/issues/700)) ([7537d6d](https://github.com/apotdevin/thunderhub/commit/7537d6dc4ba2b6d8daff238b24fbf0e59fc5ccbd))
* trader should sync to universe before buying channel [AMB-2447] ([#694](https://github.com/apotdevin/thunderhub/issues/694)) ([5a0497c](https://github.com/apotdevin/thunderhub/commit/5a0497c6968e6af172d16b3b618b5f372fec8b78))


### Bug Fixes

* allow Boltz WebSocket in Content-Security-Policy ([#676](https://github.com/apotdevin/thunderhub/issues/676)) ([67551f9](https://github.com/apotdevin/thunderhub/commit/67551f93bd7c55aca78148519ae9aeca3d0fd385))
* console errors ([3bcdfe9](https://github.com/apotdevin/thunderhub/commit/3bcdfe978d68ed33d2a338b107fa37a7a7d09fff))
* correct asset/BTC rate ticker order in trading UI ([#726](https://github.com/apotdevin/thunderhub/issues/726)) ([9d5585d](https://github.com/apotdevin/thunderhub/commit/9d5585d098595ad7dfb8e1ae0b758fe56286513f))
* derive pending channel count from getPendingChannels query ([#725](https://github.com/apotdevin/thunderhub/issues/725)) ([ce93af4](https://github.com/apotdevin/thunderhub/commit/ce93af472ad66b4d5b0bc6fd30501473509901d8))
* docker build drizzle ([#713](https://github.com/apotdevin/thunderhub/issues/713)) ([807c947](https://github.com/apotdevin/thunderhub/commit/807c94711a8f4c8a23f0ea90e3e06ca3840f3388))
* don't prefill the trading form input ([#719](https://github.com/apotdevin/thunderhub/issues/719)) ([492d94d](https://github.com/apotdevin/thunderhub/commit/492d94da5031067f790c7c3729f6951f04082d43))
* error message extraction ([a1abe69](https://github.com/apotdevin/thunderhub/commit/a1abe698fac7f84666637eb1553eeef8951b2f1f))
* group key check ([de35c86](https://github.com/apotdevin/thunderhub/commit/de35c86203b7796f0c54f8e6b6f8d7e67bdbadc3))
* handle decimal amounts in trade input ([#708](https://github.com/apotdevin/thunderhub/issues/708)) ([dab23b6](https://github.com/apotdevin/thunderhub/commit/dab23b6f2530716124f897eeb7f7bf5c7f8028d5))
* lnurl decoding in the browser ([2a9f61f](https://github.com/apotdevin/thunderhub/commit/2a9f61f5ed1ec766b449744883676310c6340269))
* login and asset amount ([56b0bc0](https://github.com/apotdevin/thunderhub/commit/56b0bc0380cd2b35b5c1bf55790a043f9e40ab67))
* magma condition ([5083a00](https://github.com/apotdevin/thunderhub/commit/5083a00de5ec7d9fdfc5593c867e0e1ab06d3863))
* move is_private into options for CreateManualOrderInput ([#723](https://github.com/apotdevin/thunderhub/issues/723)) ([6757237](https://github.com/apotdevin/thunderhub/commit/6757237d29330b9b661849d491b84708a332af59))
* patch tapd-api to make TLS cert optional ([#678](https://github.com/apotdevin/thunderhub/issues/678)) ([57d36ea](https://github.com/apotdevin/thunderhub/commit/57d36eaa28817eb74f09dc762a340cbea5bb7e6d))
* query ids for caching ([2cb5d9f](https://github.com/apotdevin/thunderhub/commit/2cb5d9fd15ef4d21f9e0a79512bf4b5e29ade9f0))
* respect word boundaries in toast messages ([#731](https://github.com/apotdevin/thunderhub/issues/731)) ([1686d27](https://github.com/apotdevin/thunderhub/commit/1686d27ec61fde279cfec88a2290b6f959bebe72))
* route trade payments through virtual SCID via payViaRoutes ([#710](https://github.com/apotdevin/thunderhub/issues/710)) ([2601319](https://github.com/apotdevin/thunderhub/commit/260131960771aec3ddc652515ac48dd3fa5c5060))
* schema fields ([94ab39c](https://github.com/apotdevin/thunderhub/commit/94ab39c0610f80d8ab325bfaa4082efef7ea7f0e))
* super macaroon bake ([17c0534](https://github.com/apotdevin/thunderhub/commit/17c0534118fb124902f3f57b3a5c126753a38921))
* tests ([cd6124b](https://github.com/apotdevin/thunderhub/commit/cd6124ba3e223227e7fa1b1f2511e0258a44e64a))
* trade url based on network ([38fa240](https://github.com/apotdevin/thunderhub/commit/38fa24061d774422f4210b82d0f07bd81cb01dd7))
* use asset precision for display ([8b63236](https://github.com/apotdevin/thunderhub/commit/8b63236ebd6983689493dd2ae10d6ad2fe53758e))
* use consistent asset id for trading offer selection ([#691](https://github.com/apotdevin/thunderhub/issues/691)) ([fa8e4fc](https://github.com/apotdevin/thunderhub/commit/fa8e4fcd9d187ca368b48da42ab2fa7edb567999))
* use explicit BTC route hint for asset-sale self-pay invoice ([#704](https://github.com/apotdevin/thunderhub/issues/704)) ([0430fee](https://github.com/apotdevin/thunderhub/commit/0430fee0e67beac6652abf56fabc0959a55fa564))


### Improvements

* add CODEOWNERS for release PR approval ([4f5e319](https://github.com/apotdevin/thunderhub/commit/4f5e3197b7beddd79a4e3f5596f638dadfd0023b))
* add sqlite config in docker compose ([#688](https://github.com/apotdevin/thunderhub/issues/688)) ([264fe0c](https://github.com/apotdevin/thunderhub/commit/264fe0c8795674c79df5207482f8d244343fc653))
* add ta setup guides ([d7d5132](https://github.com/apotdevin/thunderhub/commit/d7d51325fa2e5df2ea198a92c832a73790c05bfc))
* add TH instructions in Trading view [AMB-2415] ([#686](https://github.com/apotdevin/thunderhub/issues/686)) ([178c12d](https://github.com/apotdevin/thunderhub/commit/178c12dc48e6a91df03f99df5b0c05c2920a9a6f))
* address comments ([5911b60](https://github.com/apotdevin/thunderhub/commit/5911b60294056dbe657dd906d0ac58ae9a7c0c27))
* address comments ([f679451](https://github.com/apotdevin/thunderhub/commit/f679451a0f106320f97c2e27224af9485cbb89b1))
* amount type change ([509e66b](https://github.com/apotdevin/thunderhub/commit/509e66b51ea912b4d5c04e81865c800d26217d23))
* asset list toggles ([b7bf500](https://github.com/apotdevin/thunderhub/commit/b7bf500b69b1be56b0d48790a12ef88feb9c12b7))
* asset transactions changes ([2393f5c](https://github.com/apotdevin/thunderhub/commit/2393f5c4601b792f3a13cbf5501b8b3746877cf9))
* balance checks ([d813c21](https://github.com/apotdevin/thunderhub/commit/d813c215090e7727947ea93905ba8dc79cdda96a))
* bump lightning version ([f94d881](https://github.com/apotdevin/thunderhub/commit/f94d881f0ede04cb4ee1919038addd1b24d017f6))
* button prettier ([#701](https://github.com/apotdevin/thunderhub/issues/701)) ([28f2883](https://github.com/apotdevin/thunderhub/commit/28f2883838c71541155ea164268f3676b247f648))
* change lightning package ref ([e0b5f3d](https://github.com/apotdevin/thunderhub/commit/e0b5f3dd461ed5749d0d93cfc9ed3150642ed23f))
* change to mira theme ([93b8ee7](https://github.com/apotdevin/thunderhub/commit/93b8ee70e0655b50de253a0d0df0eedc4e5aaa45))
* changes ([82d230a](https://github.com/apotdevin/thunderhub/commit/82d230aff92eb5fbc4e48f6935dba74444a1bb31))
* **ci:** bump all GitHub Actions versions (AMB-2436) ([#683](https://github.com/apotdevin/thunderhub/issues/683)) ([211aa23](https://github.com/apotdevin/thunderhub/commit/211aa23bc09d75aa058cca844ee65a15d3b1e3a7))
* circular rebalance for TA channel sat reserve ([#732](https://github.com/apotdevin/thunderhub/issues/732)) ([4e41c32](https://github.com/apotdevin/thunderhub/commit/4e41c32dbead5601b512b370348fccd9921579ab))
* cleanup ([6d193c5](https://github.com/apotdevin/thunderhub/commit/6d193c59cd5b5d8f5b2be9274021a41323b569ae))
* cleanup query schema ([b4d6707](https://github.com/apotdevin/thunderhub/commit/b4d6707120a766246740376ba61cdaf5794286d1))
* cleanup stats view ([8e31941](https://github.com/apotdevin/thunderhub/commit/8e319411356be496b31bfa70f02d95b0223b7b79))
* connect db to login ([dbc0f22](https://github.com/apotdevin/thunderhub/commit/dbc0f223c1325bbc0e5e4540d859cd90edda3aa4))
* copy text cleanup ([8760a1c](https://github.com/apotdevin/thunderhub/commit/8760a1ca62c95df51fd1b3d18922293ba2ac88c9))
* docker changes ([#679](https://github.com/apotdevin/thunderhub/issues/679)) ([4a4bf86](https://github.com/apotdevin/thunderhub/commit/4a4bf864ac99e5dab874a12ccb80b5653f1109d7))
* dont push user to buy a new channel when its down [AMB-2495] ([#709](https://github.com/apotdevin/thunderhub/issues/709)) ([1cf7fc4](https://github.com/apotdevin/thunderhub/commit/1cf7fc4e9be899ec44c53eed3d436c7f4a498835))
* edit and delete db nodes ([c30eb47](https://github.com/apotdevin/thunderhub/commit/c30eb47a7544c42d00aee1655ac635265ff83d06))
* fix all `suggestCanonicalClasses` ([#722](https://github.com/apotdevin/thunderhub/issues/722)) ([ad84d48](https://github.com/apotdevin/thunderhub/commit/ad84d48b81c066238b55290b52765e8cd711b522))
* fix config fetching [AMB-2446] ([#689](https://github.com/apotdevin/thunderhub/issues/689)) ([65488cc](https://github.com/apotdevin/thunderhub/commit/65488cc56bea6b62158472f16290b878ccb8443a))
* fix prefill for trading channel input ([#715](https://github.com/apotdevin/thunderhub/issues/715)) ([cf4d044](https://github.com/apotdevin/thunderhub/commit/cf4d044603e2aedd39904c46766a8a42e6cdc485))
* generate types ([f3b8c5f](https://github.com/apotdevin/thunderhub/commit/f3b8c5f54bdc4662e6ec53fe8991e31c41776f77))
* handle db jwt auth ([87f4fe5](https://github.com/apotdevin/thunderhub/commit/87f4fe59fa217bb26210f05fb15821fa1585972b))
* improve amboss auth handling ([9893142](https://github.com/apotdevin/thunderhub/commit/9893142aa888239672918f345429a7fc46c9e1ba))
* improve error handling ([e24842f](https://github.com/apotdevin/thunderhub/commit/e24842f64fe213233a6b3d787fa51cf9f965ae7d))
* initial user and team tables ([c63ea0d](https://github.com/apotdevin/thunderhub/commit/c63ea0d76ffe956c4706d79b58bd24541ec6ac80))
* initial user setup ([90dfdae](https://github.com/apotdevin/thunderhub/commit/90dfdae4e30dc9337ccfcc332a3015b8a21f58e7))
* login improvements ([1dd5a98](https://github.com/apotdevin/thunderhub/commit/1dd5a98833339d86e65d48fe01334fdd5a488891))
* organize taproot asset views ([efb1e97](https://github.com/apotdevin/thunderhub/commit/efb1e9786afb34f7595b0a931cb8534df74cb8bb))
* portfolio widget ([ca3f379](https://github.com/apotdevin/thunderhub/commit/ca3f3793a73ba278ac9ed1a2013f325f7a1b9103))
* redirect to docs site for litd setup ([#685](https://github.com/apotdevin/thunderhub/issues/685)) ([2e84cd9](https://github.com/apotdevin/thunderhub/commit/2e84cd9463dfc7943c1d3387877feebd0911a4da))
* show access ids ([6a3de69](https://github.com/apotdevin/thunderhub/commit/6a3de692a052c52374393c2293465b0700f418ba))
* small changes ([5180bd4](https://github.com/apotdevin/thunderhub/commit/5180bd481c73e77db5224ffc2bc4183213e9e554))
* string number inputs and proof courier input ([1011040](https://github.com/apotdevin/thunderhub/commit/10110403fe72bb20f607413eb93d57df5d272348))
* switch buy/sell ([c9c08a0](https://github.com/apotdevin/thunderhub/commit/c9c08a006998c7bb097b600a68bc6fe4f4a781b9))
* ta send and receive dialog ([460cce9](https://github.com/apotdevin/thunderhub/commit/460cce916c5b85f90f938986b5abf1837489a0cd))
* **ui:** add a beta tag in Taproot Assets stuff ([#733](https://github.com/apotdevin/thunderhub/issues/733)) ([7a3cb0a](https://github.com/apotdevin/thunderhub/commit/7a3cb0a3d3c76f4220cf0d05bbe053503ee014a5))
* unify precision number display ([4bd4a52](https://github.com/apotdevin/thunderhub/commit/4bd4a52be3d7f56fe2313a4a2892a2f471be867c))
* update package lock ([e4b190e](https://github.com/apotdevin/thunderhub/commit/e4b190e6906e21a62258351653ae5847c57ce1f2))
* use url slug ([51f09e2](https://github.com/apotdevin/thunderhub/commit/51f09e2e235d57eaad262d890e2a61abf3bcac43))


### Refactoring

* organize ta queries and mutations ([0db206b](https://github.com/apotdevin/thunderhub/commit/0db206bec0647efbc7eacf910d72f91b516cb532))


### Docs

* add GraphQL codegen step to CLAUDE.md ([#677](https://github.com/apotdevin/thunderhub/issues/677)) ([f3ee54b](https://github.com/apotdevin/thunderhub/commit/f3ee54b34d0b479324d3e871edbc7c384179a647))


### Styling

* small border change ([595465b](https://github.com/apotdevin/thunderhub/commit/595465be002a023543e06dd3511a733507964384))
* small node switch badge color change ([615a386](https://github.com/apotdevin/thunderhub/commit/615a3861f5f9249e28a3fe21696f056614288f8f))


### CI

* move to release-please ([be3c39b](https://github.com/apotdevin/thunderhub/commit/be3c39bbd42d7498bab56ad52ee31b41783c9083))

### [0.15.5](https://github.com/apotdevin/thunderhub/compare/v0.15.4...v0.15.5) (2026-03-24)


### Features

* add litd as a backend provider ([#660](https://github.com/apotdevin/thunderhub/issues/660)) ([d3bc744](https://github.com/apotdevin/thunderhub/commit/d3bc744460f63723bc800486fa1f2e7f5b6ce80c))
* add litd docker dev environment ([#661](https://github.com/apotdevin/thunderhub/issues/661)) ([5024ca4](https://github.com/apotdevin/thunderhub/commit/5024ca450790b4882871c5090a1971b25be44dfe))
* add tapd GraphQL API ([#663](https://github.com/apotdevin/thunderhub/issues/663)) ([c7f5ea1](https://github.com/apotdevin/thunderhub/commit/c7f5ea1c50447c65c8b74d3728883273e445355a))
* add tapd server infrastructure and provider ([#662](https://github.com/apotdevin/thunderhub/issues/662)) ([81ed04e](https://github.com/apotdevin/thunderhub/commit/81ed04e557caab4b0d586fbff42c9e3f16c3cfb5))
* allow for other LN providers ([2cca730](https://github.com/apotdevin/thunderhub/commit/2cca73038348d896950624a8ce7f5aef7554be49))


### Docs

* add CLAUDE.md for Claude Code context ([#657](https://github.com/apotdevin/thunderhub/issues/657)) ([368fa01](https://github.com/apotdevin/thunderhub/commit/368fa01c957ea8a9c4e17f3011580fdd83f46aed))
* make CLAUDE.md agent-agnostic and add AGENTS.md symlink ([#666](https://github.com/apotdevin/thunderhub/issues/666)) ([72ff04e](https://github.com/apotdevin/thunderhub/commit/72ff04e390b4d43e7e24c9c095f2b2ea4db6e842))


### Improvements

* add `litd` in Dockerignore ([#670](https://github.com/apotdevin/thunderhub/issues/670)) ([aef8155](https://github.com/apotdevin/thunderhub/commit/aef81553dafccef685f2e8ee81d559b3561e167a))
* better error handling ([d70def4](https://github.com/apotdevin/thunderhub/commit/d70def463341d464fefdde6b72120253c75a24a4))
* cleanup sidebar sections ([121f12b](https://github.com/apotdevin/thunderhub/commit/121f12b31370fa73b3de21e7bbb41d64b8312fd8))
* fix two factor authentication ([#674](https://github.com/apotdevin/thunderhub/issues/674)) ([7723781](https://github.com/apotdevin/thunderhub/commit/7723781eca24dffccfeea99326c076cdc1643129))
* generate types ([#673](https://github.com/apotdevin/thunderhub/issues/673)) ([dbe7b1a](https://github.com/apotdevin/thunderhub/commit/dbe7b1afe75f9ad919909b4459a47bc154aed9b9))

### [0.15.4](https://github.com/apotdevin/thunderhub/compare/v0.15.2...v0.15.4) (2026-03-17)


### Features

* deposit and withdraw flows ([11921ef](https://github.com/apotdevin/thunderhub/commit/11921effe0012aa85d2c110400a8128540f2223c))


### Bug Fixes

* build pipeline ([b9a495f](https://github.com/apotdevin/thunderhub/commit/b9a495ffc019c6610428843ec353d60f49eb8579))


### CI

* actions version bumps ([8123134](https://github.com/apotdevin/thunderhub/commit/81231342adf12322d0df872c256013d580ea5235))


### Improvements

* **release:** 0.15.3 ([2e9b1f2](https://github.com/apotdevin/thunderhub/commit/2e9b1f23b2fd0a29ace7f732317c4b4140ce90e2))
* skip query when not expanded ([94b12c6](https://github.com/apotdevin/thunderhub/commit/94b12c6641059b70dd23f398b618d2d1321b3205))

### [0.15.3](https://github.com/apotdevin/thunderhub/compare/v0.15.2...v0.15.3) (2026-03-16)


### Bug Fixes

* build pipeline ([b9a495f](https://github.com/apotdevin/thunderhub/commit/b9a495ffc019c6610428843ec353d60f49eb8579))


### CI

* actions version bumps ([8123134](https://github.com/apotdevin/thunderhub/commit/81231342adf12322d0df872c256013d580ea5235))

### [0.15.2](https://github.com/apotdevin/thunderhub/compare/v0.15.1...v0.15.2) (2026-03-16)


### Features

* rework boltz swaps ([efcb28d](https://github.com/apotdevin/thunderhub/commit/efcb28d587b8ea7e0d36e501cce7fb5dd6fde2c4))


### Bug Fixes

* channel open error ([fd505a5](https://github.com/apotdevin/thunderhub/commit/fd505a59423042ef635aa719be01bce1ff7aaedf))


### Improvements

* buy inbound cleanup ([eeca153](https://github.com/apotdevin/thunderhub/commit/eeca15378af58ea051513028ace5d986989ec306))
* cleanup channels view ([9c72a21](https://github.com/apotdevin/thunderhub/commit/9c72a21bd7ff28150098d848678d4601c3adbe17))
* cleanup table stylings ([d6729d4](https://github.com/apotdevin/thunderhub/commit/d6729d44097cba614d233364e974c473b45f6d87))
* dependency updates ([9e2efb0](https://github.com/apotdevin/thunderhub/commit/9e2efb02c7f45f7dbf45bfac0e14a6218abb1dfc))
* deps audit ([6a3bef4](https://github.com/apotdevin/thunderhub/commit/6a3bef400f5734d3d5e954b47ccbc03ebd4d097c))
* expandable sidebar items ([026e905](https://github.com/apotdevin/thunderhub/commit/026e905b34ebc01e69a573aa5dac58a28e497ae0))
* font change ([555d4f9](https://github.com/apotdevin/thunderhub/commit/555d4f976b42aacca5c5b201bd618fa34cb34838))
* homepage cleanup ([1ae151c](https://github.com/apotdevin/thunderhub/commit/1ae151ccdf00c3cd9ba524886783f28a72105d19))
* homepage style changes ([018c033](https://github.com/apotdevin/thunderhub/commit/018c033aea35b0cf42397f69f7ca88969ac50a67))
* login view styling ([cc7999d](https://github.com/apotdevin/thunderhub/commit/cc7999dda0a7fc9f90117ca74bfef9f42d02f143))
* migrate to tailwind ([#655](https://github.com/apotdevin/thunderhub/issues/655)) ([89e3e4c](https://github.com/apotdevin/thunderhub/commit/89e3e4cfbcd0dc89d7fe32aee6397c597be6cc28))
* more styling changes ([cb676a4](https://github.com/apotdevin/thunderhub/commit/cb676a4b33822b72709dfd6e08dae54ec6519270))
* more views ([4f8e249](https://github.com/apotdevin/thunderhub/commit/4f8e249af78d0592d55a17208743c80aa348518d))
* page styling changes ([6b7577e](https://github.com/apotdevin/thunderhub/commit/6b7577e290ff83a106549dfde0a700d55db169ca))
* quick action changes ([6df966b](https://github.com/apotdevin/thunderhub/commit/6df966b22afa3a6f78c1533c425d541f009b76eb))
* sidebar events ([fdcd6da](https://github.com/apotdevin/thunderhub/commit/fdcd6dafaaa8b1ca2cb53ce63fa166e34c136a77))
* small cleanup ([7bf7b99](https://github.com/apotdevin/thunderhub/commit/7bf7b995f7ea253b4c928cc275f380fb12a848ac))
* stats page changes ([1f416e9](https://github.com/apotdevin/thunderhub/commit/1f416e950141f412e5c8cc2661783e649f601c9b))
* styles cleanup ([fd3387a](https://github.com/apotdevin/thunderhub/commit/fd3387ae4ef11c6a394f542df8636e304973d4e2))
* swap styling changes ([d7f7c34](https://github.com/apotdevin/thunderhub/commit/d7f7c343a3ed8b8dee7da1a6184b906116372bb9))
* themes changes ([0cacfaa](https://github.com/apotdevin/thunderhub/commit/0cacfaaf017f25099ac5743bbff7455b4e674f9f))

### [0.15.1](https://github.com/apotdevin/thunderhub/compare/v0.15.0...v0.15.1) (2026-02-20)


### Bug Fixes

* handle undefined objects ([d9dc4e2](https://github.com/apotdevin/thunderhub/commit/d9dc4e278fda74dfcba728433d94327f79841b7a))
* local access ([#646](https://github.com/apotdevin/thunderhub/issues/646)) ([25d5a06](https://github.com/apotdevin/thunderhub/commit/25d5a06d69fd9400a37db6c19af4cdba2c6f2e4a))


### Improvements

* dep cleanup ([7d3a211](https://github.com/apotdevin/thunderhub/commit/7d3a2111b8f222caf14b355bd386f8b37b588724))
* rename config env ([e3f3822](https://github.com/apotdevin/thunderhub/commit/e3f382292ced6355f6f74231092c6b6fa3761020))

## [0.15.0](https://github.com/apotdevin/thunderhub/compare/v0.14.6...v0.15.0) (2026-02-19)


### Features

* big cleanup and refactor ([#644](https://github.com/apotdevin/thunderhub/issues/644)) ([d94e7c3](https://github.com/apotdevin/thunderhub/commit/d94e7c341c9cce863eedb9b6430f881cf2846834))

### [0.14.6](https://github.com/apotdevin/thunderhub/compare/v0.14.5...v0.14.6) (2025-09-08)


### Refactoring

* transaction broadcast ([44c634c](https://github.com/apotdevin/thunderhub/commit/44c634c9ec70aafe3f1c7906e96e525b3f315356))

### [0.14.5](https://github.com/apotdevin/thunderhub/compare/v0.14.4...v0.14.5) (2025-09-08)


### Improvements

* try to connect to all sockets ([#640](https://github.com/apotdevin/thunderhub/issues/640)) ([a41d359](https://github.com/apotdevin/thunderhub/commit/a41d3592fe65c519c15a2672cf5f307270d5f7e6))

### [0.14.4](https://github.com/apotdevin/thunderhub/compare/v0.14.3...v0.14.4) (2025-09-05)


### Bug Fixes

* open channels ([bf80064](https://github.com/apotdevin/thunderhub/commit/bf80064be57431a80257ffc79bf919ebc1b97d9b))

### [0.14.3](https://github.com/apotdevin/thunderhub/compare/v0.14.2...v0.14.3) (2025-09-04)


### Bug Fixes

* claim boltz swap logic ([#637](https://github.com/apotdevin/thunderhub/issues/637)) ([521c027](https://github.com/apotdevin/thunderhub/commit/521c0271f0a3c99befbffcc6c8e767cd9f3e02d4))

### [0.14.2](https://github.com/apotdevin/thunderhub/compare/v0.14.1...v0.14.2) (2025-08-27)


### Improvements

* add info href ([3be3967](https://github.com/apotdevin/thunderhub/commit/3be39676b3279e1886c930795c2237fb19b3da7a))

### [0.14.1](https://github.com/apotdevin/thunderhub/compare/v0.14.0...v0.14.1) (2025-08-19)


### Bug Fixes

* open channel fee setting ([015664f](https://github.com/apotdevin/thunderhub/commit/015664f87d78f66a251efb5bcd4df13f96fe923f))

## [0.14.0](https://github.com/apotdevin/thunderhub/compare/v0.13.32...v0.14.0) (2025-08-19)


### Features

* add sync percentage display with progress bar ([#628](https://github.com/apotdevin/thunderhub/issues/628)) ([f6a9c56](https://github.com/apotdevin/thunderhub/commit/f6a9c56056b311d00e5e3d36954deaa5355e52ea))
* purchase liquidity ([#633](https://github.com/apotdevin/thunderhub/issues/633)) ([1ae2d1c](https://github.com/apotdevin/thunderhub/commit/1ae2d1c2a4fa34ff1c1e75ee97b4bac8d2760963))


### Improvements

* deprecate ghost addresses ([#630](https://github.com/apotdevin/thunderhub/issues/630)) ([2db1755](https://github.com/apotdevin/thunderhub/commit/2db175510088be7d052bb98915ea98b0736a09dd))
* run dep audit ([ff2454f](https://github.com/apotdevin/thunderhub/commit/ff2454fcfa3ecfbaaf175d3ac04571f9f62d4f79))
* small cleanup ([0e2f381](https://github.com/apotdevin/thunderhub/commit/0e2f38132a5947bbd321cfe1b9c1ae4d98e68300))


### Refactoring

* amboss login ([#631](https://github.com/apotdevin/thunderhub/issues/631)) ([a406dee](https://github.com/apotdevin/thunderhub/commit/a406dee802c902cc606c9f82bc2577d8431a4ab1))
* open channel ([#632](https://github.com/apotdevin/thunderhub/issues/632)) ([fd85be7](https://github.com/apotdevin/thunderhub/commit/fd85be780f79b13b6e6c0f6ee7ef0d0b539b3ba2))

### [0.13.32](https://github.com/apotdevin/thunderhub/compare/v0.13.31...v0.13.32) (2025-06-23)


### Bug Fixes

* linting ([72ff667](https://github.com/apotdevin/thunderhub/commit/72ff6679ba7ca222449c4a5ce9add963ca294180))


### Reverts

* Revert "chore: bump deps (#627)" ([4b8175e](https://github.com/apotdevin/thunderhub/commit/4b8175e1c7a0de5fc3cd89af03d7c7c63dc8a75c)), closes [#627](https://github.com/apotdevin/thunderhub/issues/627)


### Build

* buildx setup ([0a9ae34](https://github.com/apotdevin/thunderhub/commit/0a9ae34eb3b5b076c245c5fa866d9c24caba7a4d))


### Refactoring

* boltz query handling ([a63ee52](https://github.com/apotdevin/thunderhub/commit/a63ee5256bc5d1bc48111aa9bf26d6f45e5076e0))
* replace deprecated fields ([#619](https://github.com/apotdevin/thunderhub/issues/619)) ([828e267](https://github.com/apotdevin/thunderhub/commit/828e26721a92bb068b0c8f4d24c8edd403ce5aec))


### Improvements

* extra enum cleanup ([ca3046c](https://github.com/apotdevin/thunderhub/commit/ca3046c516b30a44381ad32378105cfd0d8bae80))
* small change ([a059cf9](https://github.com/apotdevin/thunderhub/commit/a059cf975460d1921da94a6d22736cd65a91ead1))

### [0.13.31](https://github.com/apotdevin/thunderhub/compare/v0.13.30...v0.13.31) (2024-05-21)


### Features

* Taproot swaps ([#611](https://github.com/apotdevin/thunderhub/issues/611)) ([96b5b84](https://github.com/apotdevin/thunderhub/commit/96b5b84dfa8c472189e39873704d3074c662196b))


### Bug Fixes

* error message ([6099f17](https://github.com/apotdevin/thunderhub/commit/6099f178a304a9cc011552d86e3388dc21e67570))


### Improvements

* remove swap backup ([de5bbf4](https://github.com/apotdevin/thunderhub/commit/de5bbf48119cbf69879e9e8695b652a64eb33c95))
* show ghost error to user ([#610](https://github.com/apotdevin/thunderhub/issues/610)) ([019c9a3](https://github.com/apotdevin/thunderhub/commit/019c9a3496d3e697ed7d38fce35ff9cb6520be76))
* udpate package lock ([d4439e6](https://github.com/apotdevin/thunderhub/commit/d4439e69b9214807758580be98eed73b334591bd))

### [0.13.30](https://github.com/apotdevin/thunderhub/compare/v0.13.29...v0.13.30) (2024-01-02)


### Bug Fixes

* Boltz swap claim transaction fees ([#600](https://github.com/apotdevin/thunderhub/issues/600)) ([f92a810](https://github.com/apotdevin/thunderhub/commit/f92a810b31db0d184ca3cb1e99b8916506300f00))


### Improvements

* extra error log ([#601](https://github.com/apotdevin/thunderhub/issues/601)) ([f68fabd](https://github.com/apotdevin/thunderhub/commit/f68fabdcfadb0911c95c57afe3237015e3931378))

### [0.13.29](https://github.com/apotdevin/thunderhub/compare/v0.13.28...v0.13.29) (2023-12-21)


### Improvements

* cleanup ([e0498a6](https://github.com/apotdevin/thunderhub/commit/e0498a6c91a5cd238c81153cfbab42b766ad625b))
* ghost button ([#596](https://github.com/apotdevin/thunderhub/issues/596)) ([5aad967](https://github.com/apotdevin/thunderhub/commit/5aad9670cf9b76e473ed377d203650186f5b3821))

### [0.13.28](https://github.com/apotdevin/thunderhub/compare/v0.13.27...v0.13.28) (2023-12-12)


### Features

* forward request sub ([#594](https://github.com/apotdevin/thunderhub/issues/594)) ([ccdf6cd](https://github.com/apotdevin/thunderhub/commit/ccdf6cd8ac3267109915ad1dbbab5f5a36c37f74))

### [0.13.27](https://github.com/apotdevin/thunderhub/compare/v0.13.26...v0.13.27) (2023-12-07)


### Improvements

* bump dep ([36907e5](https://github.com/apotdevin/thunderhub/commit/36907e53dda8256dd09455c17f919e9f26d83b14))
* downgrade next ([920869f](https://github.com/apotdevin/thunderhub/commit/920869f5e9cdcd8e99fa01265718a432e695b8ca))

### [0.13.26](https://github.com/apotdevin/thunderhub/compare/v0.13.25...v0.13.26) (2023-11-30)


### Bug Fixes

* linting ([0212be0](https://github.com/apotdevin/thunderhub/commit/0212be08e22e28e70a29cd68e51438c44ab3e2d1))


### Improvements

* downgrade docker node version ([#592](https://github.com/apotdevin/thunderhub/issues/592)) ([d66aca8](https://github.com/apotdevin/thunderhub/commit/d66aca8e229e882da46d8ee0715b4daf71aa9348))

### [0.13.25](https://github.com/apotdevin/thunderhub/compare/v0.13.24...v0.13.25) (2023-11-30)


### Features

* add nix flake ([#584](https://github.com/apotdevin/thunderhub/issues/584)) ([4e92870](https://github.com/apotdevin/thunderhub/commit/4e928702cf275c96d5ad51744494ef26816be6b6))


### Improvements

* bump deps ([2b1bf30](https://github.com/apotdevin/thunderhub/commit/2b1bf30029fa1cf85ffea99cc7163ed0e5a27e83))

### [0.13.24](https://github.com/apotdevin/thunderhub/compare/v0.13.23...v0.13.24) (2023-11-23)


### Improvements

* bump deps ([#582](https://github.com/apotdevin/thunderhub/issues/582)) ([0d0dae9](https://github.com/apotdevin/thunderhub/commit/0d0dae9fdeddd0170a5c007a5694446f2e2b2f02))


### Refactoring

* forwards api ([#583](https://github.com/apotdevin/thunderhub/issues/583)) ([8e51084](https://github.com/apotdevin/thunderhub/commit/8e51084167a4034e32f2ae3ac53b0e065f1ec068))

### [0.13.23](https://github.com/apotdevin/thunderhub/compare/v0.13.22...v0.13.23) (2023-09-12)


### Bug Fixes

* balance push ([#567](https://github.com/apotdevin/thunderhub/issues/567)) ([c5842a6](https://github.com/apotdevin/thunderhub/commit/c5842a6b06f26995ffd7080d916a39c298ccf6a9))

### [0.13.22](https://github.com/apotdevin/thunderhub/compare/v0.13.21...v0.13.22) (2023-09-07)


### Bug Fixes

* undefined type ([54cb94b](https://github.com/apotdevin/thunderhub/commit/54cb94b32595f13f82f2e4b2c39150a52dc29168))


### Improvements

* bump deps ([e1f232f](https://github.com/apotdevin/thunderhub/commit/e1f232f95bf1118d83c322bfed471616573fd6f2))
* extra logs ([6cd6d9c](https://github.com/apotdevin/thunderhub/commit/6cd6d9c2f2b0bc9a1c9b5201740beebda6944400))
* forwards changes ([48f62bb](https://github.com/apotdevin/thunderhub/commit/48f62bbaafd5ea809e4e280ca22fb76287773a66))

### [0.13.21](https://github.com/apotdevin/thunderhub/compare/v0.13.20...v0.13.21) (2023-08-19)


### Features

* dataloaders ([#561](https://github.com/apotdevin/thunderhub/issues/561)) ([bf1959f](https://github.com/apotdevin/thunderhub/commit/bf1959f4902aac493f714aec318c795220e2a02d))


### Bug Fixes

* channel table sorting fns ([#559](https://github.com/apotdevin/thunderhub/issues/559)) ([b7180a8](https://github.com/apotdevin/thunderhub/commit/b7180a8b0d2c8cb668183d051e0e22562a3dff8d))


### Improvements

* bump deps ([#560](https://github.com/apotdevin/thunderhub/issues/560)) ([d8b3ea8](https://github.com/apotdevin/thunderhub/commit/d8b3ea8b437d1b560639aeb066f9a005e8fc760a))
* change column sorting ([3d4bdad](https://github.com/apotdevin/thunderhub/commit/3d4bdad565fdb2434d01d177748c9b211b765772))

### [0.13.20](https://github.com/apotdevin/thunderhub/compare/v0.13.19...v0.13.20) (2023-07-25)


### Features

* add signet network ([#545](https://github.com/apotdevin/thunderhub/issues/545)) ([accdc5e](https://github.com/apotdevin/thunderhub/commit/accdc5e0ab659c3223745010af233161dfb0baf3))


### Bug Fixes

* new react table ([#538](https://github.com/apotdevin/thunderhub/issues/538)) ([edc7785](https://github.com/apotdevin/thunderhub/commit/edc77854f0cbfbb408011eb66b2ffbc3a016c6a1))
* update lightning package ([#537](https://github.com/apotdevin/thunderhub/issues/537)) ([ffb955c](https://github.com/apotdevin/thunderhub/commit/ffb955c20386337ba52b0c633331cf90aba85faf))


### Improvements

* improve channel open ([#550](https://github.com/apotdevin/thunderhub/issues/550)) ([f63af91](https://github.com/apotdevin/thunderhub/commit/f63af9115ce839aa32da6465518db81952c46984))
* run lint ([8a55db4](https://github.com/apotdevin/thunderhub/commit/8a55db4cb40ab2fcfea33977b4469b3513afb68a))

### [0.13.19](https://github.com/apotdevin/thunderhub/compare/v0.13.18...v0.13.19) (2023-05-26)


### Features

* add channel id to channel select dropdown ([#531](https://github.com/apotdevin/thunderhub/issues/531)) ([3ecf7c5](https://github.com/apotdevin/thunderhub/commit/3ecf7c5646d87fb2d9c0fc3b3bc17161ef8bbc1e))
* add post to keysend billboard on amboss page ([#522](https://github.com/apotdevin/thunderhub/issues/522)) ([6ea7d97](https://github.com/apotdevin/thunderhub/commit/6ea7d97ac8b41f6d10f9a80c16ebfb42f9721a89))
* make accounting years dynamically update ([#517](https://github.com/apotdevin/thunderhub/issues/517)) ([5d1b093](https://github.com/apotdevin/thunderhub/commit/5d1b0932d5aaa9cecc01810d5b7103e205a914fb))


### Improvements

* add auto format on save ([#524](https://github.com/apotdevin/thunderhub/issues/524)) ([86a3490](https://github.com/apotdevin/thunderhub/commit/86a3490c2dfc4360c02463ecd6ae6459f57938de))
* add config files to gitignore ([#523](https://github.com/apotdevin/thunderhub/issues/523)) ([22c32b2](https://github.com/apotdevin/thunderhub/commit/22c32b2b8d20bfc007da47725cbee8d7d0665a94))
* bump deps ([ab72b16](https://github.com/apotdevin/thunderhub/commit/ab72b1607f9e68c55653b8b0cf0c457c39a5d54d))
* change url ([e6f8177](https://github.com/apotdevin/thunderhub/commit/e6f81778d0e95162fd98a90b382960aa5f1db97c))


### CI

* add caching ([4b99ccf](https://github.com/apotdevin/thunderhub/commit/4b99ccfc8edc7d2ed70eccb037dd2e3ad24e3f0e))

### [0.13.18](https://github.com/apotdevin/thunderhub/compare/v0.13.17...v0.13.18) (2022-12-06)


### Improvements

* extra queries and changes ([cb61a50](https://github.com/apotdevin/thunderhub/commit/cb61a5073a0f67730704ffa55abb214fde8b0ec4))

### [0.13.17](https://github.com/apotdevin/thunderhub/compare/v0.13.16...v0.13.17) (2022-12-06)


### Features

* autofocus password input ([#492](https://github.com/apotdevin/thunderhub/issues/492)) ([c693fa1](https://github.com/apotdevin/thunderhub/commit/c693fa1d09222369ed7289c3075219df1dbcefe5))


### Bug Fixes

* balance calculation ([66735bd](https://github.com/apotdevin/thunderhub/commit/66735bd2e37ac091ce9c9611265f6a7dd4c77863))
* invalid message ([8157d60](https://github.com/apotdevin/thunderhub/commit/8157d60a22909faca0fd692490084cd5c8435db5))
* tooltip key in tx bar chart ([#491](https://github.com/apotdevin/thunderhub/issues/491)) ([ded19a1](https://github.com/apotdevin/thunderhub/commit/ded19a1d36f4911293a89937f0d2e09eeb45c912))
* wrong error handling ([f310785](https://github.com/apotdevin/thunderhub/commit/f310785b165d61f66c1ebea963aff972171dca9c))


### Docs

* extra scripts ([a53918e](https://github.com/apotdevin/thunderhub/commit/a53918e30d7d05df5dddbbc938edaff30e0fc8a2))


### Improvements

* balance changes ([acdf43d](https://github.com/apotdevin/thunderhub/commit/acdf43da20426869f445de5632fb8185c86f526f))
* improvements ([3c9fa41](https://github.com/apotdevin/thunderhub/commit/3c9fa41ab451f4db202eaff00e68b1a0d440e273))
* npm audit fix ([8635881](https://github.com/apotdevin/thunderhub/commit/8635881a8251518561e2ad178fbf7a8954bb6836))

### [0.13.16](https://github.com/apotdevin/thunderhub/compare/v0.13.15...v0.13.16) (2022-09-13)


### Features

* balances ([#476](https://github.com/apotdevin/thunderhub/issues/476)) ([29fb50a](https://github.com/apotdevin/thunderhub/commit/29fb50ab7ead26946ef01ef7e945b884d0daf85d))


### Bug Fixes

* import error ([383ebef](https://github.com/apotdevin/thunderhub/commit/383ebeffb782874a76efd8593da624ac69dab50e))


### Improvements

* bump deps ([#481](https://github.com/apotdevin/thunderhub/issues/481)) ([8778158](https://github.com/apotdevin/thunderhub/commit/87781588cdbc9e4eae6fa2f7ebc1c0b003beaa35))
* disable peer reconnection cron ([334dafb](https://github.com/apotdevin/thunderhub/commit/334dafb68434bd0f6e979e48203cca2f333a08c3))
* new view ([e2065e1](https://github.com/apotdevin/thunderhub/commit/e2065e1c888508ea780fdb7a6abcbf36532ee11c))

### [0.13.15](https://github.com/apotdevin/thunderhub/compare/v0.13.14...v0.13.15) (2022-07-28)


### Improvements

* bump deps ([#473](https://github.com/apotdevin/thunderhub/issues/473)) ([3f52833](https://github.com/apotdevin/thunderhub/commit/3f52833bcf422c9f80ee997e95c0af4d35a0fc12))
* prod schema file change ([2b036ab](https://github.com/apotdevin/thunderhub/commit/2b036ab39a1880d29f5b63ac1a211c19fc68b877))

### [0.13.14](https://github.com/apotdevin/thunderhub/compare/v0.13.13...v0.13.14) (2022-07-04)


### Improvements

* add nvmrc file and bump deps ([71b9e54](https://github.com/apotdevin/thunderhub/commit/71b9e54632161e446c301a971090648cefbc60b7))
* bump deps ([#463](https://github.com/apotdevin/thunderhub/issues/463)) ([eeb8ad4](https://github.com/apotdevin/thunderhub/commit/eeb8ad4d7bee622ccea85e69f7a55932f163514e))
* bump some dependencies ([3fce3be](https://github.com/apotdevin/thunderhub/commit/3fce3bedb5d3aeeba27c16f2687e9877a2bf7a7d))
* npm audit ([484e384](https://github.com/apotdevin/thunderhub/commit/484e3846d2a81583e3bab4d03f381b8ac8d8abbc))
* **release:** 0.13.13 ([00cecc4](https://github.com/apotdevin/thunderhub/commit/00cecc4cabc7e417ae64c05cbbabbdf490543fec))
* update node version ([f92a2ba](https://github.com/apotdevin/thunderhub/commit/f92a2bad56fcf076095e8ac6fe7d0a35ac3e935e))

### [0.13.12](https://github.com/apotdevin/thunderhub/compare/v0.13.11...v0.13.12) (2022-05-30)


### Improvements

* bump dependencies ([d4bce70](https://github.com/apotdevin/thunderhub/commit/d4bce70ee34acfe6b4238056e0c77704fe48cba4))
* default channel columns ([c95c16c](https://github.com/apotdevin/thunderhub/commit/c95c16ca2ccc6d9a39263c1bb85a95143551522b))


### Refactoring

* notifications ([8ffa13d](https://github.com/apotdevin/thunderhub/commit/8ffa13dba2915867f3e69f55dfd8b49dfa37b56a))

### [0.13.11](https://github.com/apotdevin/thunderhub/compare/v0.13.10...v0.13.11) (2022-05-05)


### Bug Fixes

* undefined channel info ([d91ad11](https://github.com/apotdevin/thunderhub/commit/d91ad1183e3ecfd59153cefee2acfac0ae1de5e9))


### CI

* github action ([4525874](https://github.com/apotdevin/thunderhub/commit/452587428775bc635de612837c418b01ebde00dc))


### Improvements

* bump deps ([2a65bb3](https://github.com/apotdevin/thunderhub/commit/2a65bb3caa7635f7ef42a04c0d3591900c588441))
* cleanup backup section ([19219d7](https://github.com/apotdevin/thunderhub/commit/19219d7c63900028c2bc0804ab678a2b1f04c825))
* instant redirect ([896ad1b](https://github.com/apotdevin/thunderhub/commit/896ad1be2c50a9ac154e6dc99db6077895659235))
* update package lock ([d6dca8c](https://github.com/apotdevin/thunderhub/commit/d6dca8c81f2dd1ac72fb16f36b910c138095b44d))

### [0.13.10](https://github.com/apotdevin/thunderhub/compare/v0.13.9...v0.13.10) (2022-04-04)


### CI

* docker image changes ([841960e](https://github.com/apotdevin/thunderhub/commit/841960e23f1023ce75c6ca776e2784f5cefba8c0))

### [0.13.9](https://github.com/apotdevin/thunderhub/compare/v0.13.8...v0.13.9) (2022-04-04)


### Improvements

* bump dependencies ([#432](https://github.com/apotdevin/thunderhub/issues/432)) ([862699f](https://github.com/apotdevin/thunderhub/commit/862699fdc6487d5d3e4cc562b87218a085c542ef))

### [0.13.8](https://github.com/apotdevin/thunderhub/compare/v0.13.7...v0.13.8) (2022-04-04)


### Bug Fixes

* base path controller ([7191263](https://github.com/apotdevin/thunderhub/commit/719126378e6e77afef7ab3bdbfe695f7bcd7869c))
* change pay out channels to pass channel id instead of node key and out prop name ([#428](https://github.com/apotdevin/thunderhub/issues/428)) ([55c1e28](https://github.com/apotdevin/thunderhub/commit/55c1e28518c3f6f4b3c8ddfb044028066766dc75))
* missing prop ([658b04e](https://github.com/apotdevin/thunderhub/commit/658b04e52ac27e105cfac7f8303fd0da15a8b486))


### Reverts

* Revert "Improve "group by date" functionality in charts (#415)" ([311a62d](https://github.com/apotdevin/thunderhub/commit/311a62d4d68b33a3ad8c7de3c64e271e07900bd7)), closes [#415](https://github.com/apotdevin/thunderhub/issues/415)


### Improvements

* bump dependencies ([#426](https://github.com/apotdevin/thunderhub/issues/426)) ([f8a0045](https://github.com/apotdevin/thunderhub/commit/f8a0045bf59638b6d909f65f9b3dee1424272a3f))
* self host fonts ([d119739](https://github.com/apotdevin/thunderhub/commit/d119739c56642327fdb7cfadab2307d566aa5fdc))

### [0.13.7](https://github.com/apotdevin/thunderhub/compare/v0.13.6...v0.13.7) (2022-02-23)


### Bug Fixes

* lnurl ([b6076b5](https://github.com/apotdevin/thunderhub/commit/b6076b58d9cc8147112f04dcbfe669a993e35568))


### Improvements

* add retry count to subs ([e5442d1](https://github.com/apotdevin/thunderhub/commit/e5442d1c21e443dcdfd30ca8217f76d00dc27d16))
* bump deps ([#407](https://github.com/apotdevin/thunderhub/issues/407)) ([bdfe248](https://github.com/apotdevin/thunderhub/commit/bdfe2482370cd199d09b6160c625841c00329cb0))
* bump deps ([#413](https://github.com/apotdevin/thunderhub/issues/413)) ([4f46fee](https://github.com/apotdevin/thunderhub/commit/4f46fee497bc10c9e99c5bde61cebe11073edec5))
* channel table changes ([b11ea68](https://github.com/apotdevin/thunderhub/commit/b11ea689e8f6351eb7c047eb5dcdfd2572bbafe9))
* cleanup ([bcea9bb](https://github.com/apotdevin/thunderhub/commit/bcea9bb62f9f28ca2c38d53cb63556aa6642d9e4))
* docker changes ([c88d3ed](https://github.com/apotdevin/thunderhub/commit/c88d3ede367e4314ee8513ddaa7b140d0761f61f))

### [0.13.6](https://github.com/apotdevin/thunderhub/compare/v0.13.5...v0.13.6) (2022-02-02)


### Bug Fixes

* invalid token redirect and error handling ([194dafb](https://github.com/apotdevin/thunderhub/commit/194dafb940500f8bccbc35f068495a82d8503fdb))


### Styling

* channel list button ([12f9d63](https://github.com/apotdevin/thunderhub/commit/12f9d6388d5543424fdb104f22b5e79238b285ec))


### Improvements

* auto backups ([b1a7dba](https://github.com/apotdevin/thunderhub/commit/b1a7dba752f0b4d2b929572432b61b1aff07a1f8))
* linting ([ca1c729](https://github.com/apotdevin/thunderhub/commit/ca1c7292a4a65b4fa1196626e618ca631e57d3af))
* notification aliases ([90e6f97](https://github.com/apotdevin/thunderhub/commit/90e6f97b153fe8ac803a72416a901bfc8ca066ed))

### [0.13.5](https://github.com/apotdevin/thunderhub/compare/v0.13.4...v0.13.5) (2022-01-31)


### Bug Fixes

* mutation account ([832644e](https://github.com/apotdevin/thunderhub/commit/832644e1cc7e23ef8de1a16133ebf3ae1a9d47ac))

### [0.13.4](https://github.com/apotdevin/thunderhub/compare/v0.13.3...v0.13.4) (2022-01-30)


### Improvements

* notification settings ([ee3f772](https://github.com/apotdevin/thunderhub/commit/ee3f772ff3fd080ba3175cd68d4e55814608f403))

### [0.13.3](https://github.com/apotdevin/thunderhub/compare/v0.13.2...v0.13.3) (2022-01-30)


### Improvements

* ws ([#394](https://github.com/apotdevin/thunderhub/issues/394)) ([5f0c140](https://github.com/apotdevin/thunderhub/commit/5f0c140046ffd32c6c1d524da453bc289e8190c0))

### [0.13.2](https://github.com/apotdevin/thunderhub/compare/v0.13.1...v0.13.2) (2022-01-30)


### Bug Fixes

* accounting report ([5b6dc40](https://github.com/apotdevin/thunderhub/commit/5b6dc4022f6e761f9f0fddc409a5803171994c9f))
* lnurl utility func ([3035b1a](https://github.com/apotdevin/thunderhub/commit/3035b1afd96f57fc8175c6d19f9e648e312248b7))
* move dev dependency ([af89bf4](https://github.com/apotdevin/thunderhub/commit/af89bf4270e49f3af973689274529318f3376d82))


### Improvements

* small ui change ([6d7171d](https://github.com/apotdevin/thunderhub/commit/6d7171dea9b28161bfa8736a0c201ffa7c82ce79))

### [0.13.1](https://github.com/apotdevin/thunderhub/compare/v0.13.0...v0.13.1) (2022-01-28)


### Bug Fixes

* next version error ([5dab190](https://github.com/apotdevin/thunderhub/commit/5dab1905406ab66de2ed752c87c3c22366a81903))

## [0.13.0](https://github.com/apotdevin/thunderhub/compare/v0.12.31...v0.13.0) (2022-01-28)


### Bug Fixes

* alias sorting ([36de6cd](https://github.com/apotdevin/thunderhub/commit/36de6cd664adf32bda8e23bf18ddbdce7b67629b))
* basePath ([f99f253](https://github.com/apotdevin/thunderhub/commit/f99f2530bf6b44287aa415f12773b7507e05e331))
* client urls ([80ff6bf](https://github.com/apotdevin/thunderhub/commit/80ff6bfb25b3a161bbb65e9a4d359b50ee2f8cd5))
* get node network ([eed5e50](https://github.com/apotdevin/thunderhub/commit/eed5e5072a2be066a0a70182e7b92da99982b4ed))
* github action ([ed234f2](https://github.com/apotdevin/thunderhub/commit/ed234f2fcf1e05f0164fdf51d2dacaf1ea00b998))
* mempool env var ([51a2f66](https://github.com/apotdevin/thunderhub/commit/51a2f663e87ba7b820653f11ff28447741cc349f))
* npm audit ([4eba4fd](https://github.com/apotdevin/thunderhub/commit/4eba4fd5a51da06f3b2554ebd46b6060dbda57ef))
* type error ([803f55e](https://github.com/apotdevin/thunderhub/commit/803f55e7a942b31210b07e2397f47a5159770fab))
* types ([24722d4](https://github.com/apotdevin/thunderhub/commit/24722d4f8444a4c8574913a186c207058bbc75db))
* undefined resolver types ([2b33b25](https://github.com/apotdevin/thunderhub/commit/2b33b2577a1d0b59ff37d368679b91be0d472e50))


### Docs

* extra script ([903df02](https://github.com/apotdevin/thunderhub/commit/903df0200f46784a8833824bf0895ac7bf4e415c))


### Improvements

* add 2fa ([8cef0ec](https://github.com/apotdevin/thunderhub/commit/8cef0ec3259778756ab940d85ec213ce72fa8770))
* add script ([38d98d8](https://github.com/apotdevin/thunderhub/commit/38d98d87cee5d5d6875ea4e5bd01aeb18cde8e04))
* bump ([71839a7](https://github.com/apotdevin/thunderhub/commit/71839a7b89c6c9cd021a613d238a53bbb3470eb8))
* bump deps ([bc16069](https://github.com/apotdevin/thunderhub/commit/bc1606979533e38f4c4d6671e4c323f29dae0793))
* bump deps ([f17a089](https://github.com/apotdevin/thunderhub/commit/f17a08964ecaeed9ce9e281062ab6e36d45b27f2))
* bump deps ([#370](https://github.com/apotdevin/thunderhub/issues/370)) ([4da0c0d](https://github.com/apotdevin/thunderhub/commit/4da0c0d17d710fb03638a390fd63656735e46bc8))
* bump deps ([#377](https://github.com/apotdevin/thunderhub/issues/377)) ([8469cc8](https://github.com/apotdevin/thunderhub/commit/8469cc8d23557029377a56baf6f11e05ade1cfe2))
* cleanup log ([74a8acd](https://github.com/apotdevin/thunderhub/commit/74a8acd3983e98300bb1bb382e7c0b9ab0e7ebbe))
* cleanup server urls ([0e241a7](https://github.com/apotdevin/thunderhub/commit/0e241a70657e1ebb8f52d0e1e1712d1cfb31024c))
* disable homepage transactions ([e092ece](https://github.com/apotdevin/thunderhub/commit/e092ece430b2297edddf3e6865ba79947dd817e2))
* improve logging ([aad9c79](https://github.com/apotdevin/thunderhub/commit/aad9c79391601a7b653560ab549d77271181ebdd))
* improve transaction performance ([105a69e](https://github.com/apotdevin/thunderhub/commit/105a69e21f31b2871a0dd440ff70ced0de513dea))
* migration ([a6ad30b](https://github.com/apotdevin/thunderhub/commit/a6ad30b599e774dc3e844b9cd57fad53f70474c2))
* npm audit fix ([88d27c2](https://github.com/apotdevin/thunderhub/commit/88d27c2e16a5e845e738f62f7dec56f9850db0f6))
* query headers ([10010db](https://github.com/apotdevin/thunderhub/commit/10010db7711fbc0a0635a29874f345468899abb6))
* small fixes ([4d4bee2](https://github.com/apotdevin/thunderhub/commit/4d4bee26cdad727918a832718d265f2bd6fb13e9))
* small fixes ([69e1a5c](https://github.com/apotdevin/thunderhub/commit/69e1a5cbb079467f97eed3b4b7057bf1b794c6c2))
* ui changes ([#380](https://github.com/apotdevin/thunderhub/issues/380)) ([348b872](https://github.com/apotdevin/thunderhub/commit/348b872be995fa3cd221cfb824a02a48ac1724ac))


### CI

* docker images ([f694448](https://github.com/apotdevin/thunderhub/commit/f69444845f998987b5b1716adce69fd2b7145f24))
* prod env on start ([6c953df](https://github.com/apotdevin/thunderhub/commit/6c953df82e90906e420907d8976bd9df660cd66d))
* remove tsc ([14eb0a3](https://github.com/apotdevin/thunderhub/commit/14eb0a3307a6b0d88fc5c8fd1eb4338b5dc7d821))
* standard release ([69eab42](https://github.com/apotdevin/thunderhub/commit/69eab42258ada2d636fec4bb7e2d39c411118bb9))

### [0.12.31](https://github.com/apotdevin/thunderhub/compare/v0.12.30...v0.12.31) (2021-10-31)


### Bug Fixes

* duplicate transactions ([#356](https://github.com/apotdevin/thunderhub/issues/356)) ([4815d86](https://github.com/apotdevin/thunderhub/commit/4815d86cbbc7923f544c2ab6fb5675a50c25e804))


### Improvements

* bump deps ([#355](https://github.com/apotdevin/thunderhub/issues/355)) ([0ad7800](https://github.com/apotdevin/thunderhub/commit/0ad780016fa3f6c8aa6bf3e236aacd9286901150))
* improve error logging ([16b3ced](https://github.com/apotdevin/thunderhub/commit/16b3cedfbe54c5abb96ffcf48495de917450bc75))

### [0.12.30](https://github.com/apotdevin/thunderhub/compare/v0.12.29...v0.12.30) (2021-10-04)


### Improvements

* social info ([#346](https://github.com/apotdevin/thunderhub/issues/346)) ([23e6323](https://github.com/apotdevin/thunderhub/commit/23e632314a20c47f75fbfef7d1457d976556ebf4))

### [0.12.29](https://github.com/apotdevin/thunderhub/compare/v0.12.28...v0.12.29) (2021-10-03)


### Improvements

* lightning address ([#345](https://github.com/apotdevin/thunderhub/issues/345)) ([1afae70](https://github.com/apotdevin/thunderhub/commit/1afae70edb6b6eeec77a88863c4ee70ba0534a0c))


### Styling

* units ([ba42ee0](https://github.com/apotdevin/thunderhub/commit/ba42ee0c4ae442cd95c245c58f4e6310387b62b9))

### [0.12.28](https://github.com/apotdevin/thunderhub/compare/v0.12.27...v0.12.28) (2021-09-28)


### Bug Fixes

* image url ([f6620a2](https://github.com/apotdevin/thunderhub/commit/f6620a2373faf1d3adce28c3631ff0c36cffcd29))

### [0.12.27](https://github.com/apotdevin/thunderhub/compare/v0.12.26...v0.12.27) (2021-09-28)


### Improvements

* boltz key ([bc09166](https://github.com/apotdevin/thunderhub/commit/bc091661cebd1c1f96e6be772a3e3e2e4c481b33))
* custom mempool url ([dbf2da3](https://github.com/apotdevin/thunderhub/commit/dbf2da3d0dcc89b802d2eb5f2c33d3d27b507161))

### [0.12.26](https://github.com/apotdevin/thunderhub/compare/v0.12.25...v0.12.26) (2021-09-28)


### Features

* amboss integration ([#341](https://github.com/apotdevin/thunderhub/issues/341)) ([094afad](https://github.com/apotdevin/thunderhub/commit/094afadad4cc2d13a1a103e7cd980c3dc81f0567))


### Bug Fixes

* query fetch policy ([da8507a](https://github.com/apotdevin/thunderhub/commit/da8507a85bcdd3f521bfbd2e35a6e57c4c78be03))


### Refactoring

* node balances ([4f8b20e](https://github.com/apotdevin/thunderhub/commit/4f8b20e1f0fd10b766bb172e5be2df434aead2bf))


### Improvements

* account balances changes ([#344](https://github.com/apotdevin/thunderhub/issues/344)) ([b74ad8a](https://github.com/apotdevin/thunderhub/commit/b74ad8ab6dd8b8bbefb21649c46bdf8e925f7cc9))
* amboss login ([bd6aa99](https://github.com/apotdevin/thunderhub/commit/bd6aa992b81e10369082ed0a9420c7e69fe4a252))
* bump deps ([#343](https://github.com/apotdevin/thunderhub/issues/343)) ([02e2a14](https://github.com/apotdevin/thunderhub/commit/02e2a14d0c7d97601951fbc3b28b74a510e3568b))
* change pay fn ([b1f150e](https://github.com/apotdevin/thunderhub/commit/b1f150e6e49a8def862d16de35b031547b91da01))
* change total balance card ([3c051fc](https://github.com/apotdevin/thunderhub/commit/3c051fc81184e56cd713317a4405507e34133d2e))
* remove log ([4ffde12](https://github.com/apotdevin/thunderhub/commit/4ffde127ae6799b1bb16f19c860b0b05ac4669fb))
* update dependencies ([82b1b22](https://github.com/apotdevin/thunderhub/commit/82b1b220e90f71ad18dbeb35f17e00ff1906a10f))

### [0.12.25](https://github.com/apotdevin/thunderhub/compare/v0.12.24...v0.12.25) (2021-09-08)


### Features

* add timeout_minutes to bos rebalance ([#316](https://github.com/apotdevin/thunderhub/issues/316)) ([f7cb1a1](https://github.com/apotdevin/thunderhub/commit/f7cb1a1b76ad736545cac9a60e61341a0da9f8ac))


### Docs

* move readme ([543c611](https://github.com/apotdevin/thunderhub/commit/543c61179c0d4669f14f3a422153dcdbc0e7c921))


### Improvements

* bump dependencies ([#325](https://github.com/apotdevin/thunderhub/issues/325)) ([5ee6b95](https://github.com/apotdevin/thunderhub/commit/5ee6b95c876fd93df29819d2c572f7b06305d621))
* bump deps ([464b059](https://github.com/apotdevin/thunderhub/commit/464b0595bdde0b1eaa6e22efdd830054a68fa615))
* change download file name ([042dd12](https://github.com/apotdevin/thunderhub/commit/042dd12e09f0797ce95f17b5e30a1b5c59842d2c))
* update dependencies ([#333](https://github.com/apotdevin/thunderhub/issues/333)) ([8b2650f](https://github.com/apotdevin/thunderhub/commit/8b2650ffbfb0e8787a15a2a032f4f1e01cc832d2))
* update min wumbo size ([6227291](https://github.com/apotdevin/thunderhub/commit/62272915504ec20a137f26e07de4f7fb78a76002))

### [0.12.24](https://github.com/apotdevin/thunderhub/compare/v0.12.23...v0.12.24) (2021-07-30)


### Bug Fixes

* graph margin ([#310](https://github.com/apotdevin/thunderhub/issues/310)) ([d3d49a1](https://github.com/apotdevin/thunderhub/commit/d3d49a18b8fe1a02e8c8b313e7403e176df0c14c))


### Improvements

* update dependencies ([#309](https://github.com/apotdevin/thunderhub/issues/309)) ([5bd02a7](https://github.com/apotdevin/thunderhub/commit/5bd02a734dcb160242bb6785c7a40ba0a0c45473))

### [0.12.23](https://github.com/apotdevin/thunderhub/compare/v0.12.22...v0.12.23) (2021-07-24)


### Bug Fixes

* **server:** updated ln markets to v1 api ([#305](https://github.com/apotdevin/thunderhub/issues/305)) ([ecb0e1c](https://github.com/apotdevin/thunderhub/commit/ecb0e1cf499d3276a332d5cf212a3cefd23905e8))


### Improvements

* forward resume ([#306](https://github.com/apotdevin/thunderhub/issues/306)) ([edc9042](https://github.com/apotdevin/thunderhub/commit/edc9042475211dd6a6702bbdc8151a47ce6cc398))
* toggle private hints ([#304](https://github.com/apotdevin/thunderhub/issues/304)) ([5a212db](https://github.com/apotdevin/thunderhub/commit/5a212db898aeb2a6c38c13dc2af2a4266bb7f0b4))
* update deps ([#307](https://github.com/apotdevin/thunderhub/issues/307)) ([ce74f60](https://github.com/apotdevin/thunderhub/commit/ce74f60d834d59fd1b9dfd412f5470c8da36e372))

### [0.12.22](https://github.com/apotdevin/thunderhub/compare/v0.12.21...v0.12.22) (2021-07-21)


### Bug Fixes

* undefined error ([6087e01](https://github.com/apotdevin/thunderhub/commit/6087e018eadd4503e6aec972b54f3f2f512a9610))
* updating all channels with a base fee of 0 now works [[#299](https://github.com/apotdevin/thunderhub/issues/299)] ([5c4221e](https://github.com/apotdevin/thunderhub/commit/5c4221e455b116bf27347351200b23f772cb16df))


### Improvements

* hex encoded create macaroon ([e858cdd](https://github.com/apotdevin/thunderhub/commit/e858cdd8205a97aada9712b231f363ecd08fc22d))

### [0.12.21](https://github.com/apotdevin/thunderhub/compare/v0.12.20...v0.12.21) (2021-07-04)


### Bug Fixes

* add dep ([bd8deda](https://github.com/apotdevin/thunderhub/commit/bd8deda5dc77f8ba2e98e76f9871903094da7f3e))


### Styling

* some grid styling ([b7b1f08](https://github.com/apotdevin/thunderhub/commit/b7b1f0829f8c02ee7e81c23909dc6e5ea71c8ddf))


### Improvements

* bump deps ([8e5f161](https://github.com/apotdevin/thunderhub/commit/8e5f161f986624c8fa599806b0f574e2d169a637))
* cleanup charts ([6c0c84c](https://github.com/apotdevin/thunderhub/commit/6c0c84c9608d99d8028b72b889beca899ad8d3a4))
* cleanup deps ([8a77e14](https://github.com/apotdevin/thunderhub/commit/8a77e14f13bafd33c1a9b63bc480083a55e2a5e2))
* cleanup some deps ([020fd1e](https://github.com/apotdevin/thunderhub/commit/020fd1ef20460a3ae5039606cfe75c391f8a4a3e))
* fixed spacing between heart and lightning emoji. ([#292](https://github.com/apotdevin/thunderhub/issues/292)) ([79e5ef1](https://github.com/apotdevin/thunderhub/commit/79e5ef1da0f1ac4773040f3cb9411c77fbb0a4a1))
* node channel balance ([14a2b6e](https://github.com/apotdevin/thunderhub/commit/14a2b6efe00ac5cc00dbb1148e1866707cd25802))

### [0.12.20](https://github.com/apotdevin/thunderhub/compare/v0.12.19...v0.12.20) (2021-06-21)


### Improvements

* bump deps ([acb96ff](https://github.com/apotdevin/thunderhub/commit/acb96ff3dfaf9e42e61e9d410239e953b76c4165))
* dash and settings ([d5ba08c](https://github.com/apotdevin/thunderhub/commit/d5ba08cf67746fa87ecd5250f38f0185f4731561))

### [0.12.19](https://github.com/apotdevin/thunderhub/compare/v0.12.18...v0.12.19) (2021-06-08)


### Improvements

* lnurl channel ([396074f](https://github.com/apotdevin/thunderhub/commit/396074fb7a696538167fd799fa3839f6181273a3))

### [0.12.18](https://github.com/apotdevin/thunderhub/compare/v0.12.17...v0.12.18) (2021-06-02)


### Improvements

* bump deps ([eb0783c](https://github.com/apotdevin/thunderhub/commit/eb0783c5efb2b7cf539369d511e2f4601fca496b))
* improve channel view ([ac6055e](https://github.com/apotdevin/thunderhub/commit/ac6055e8d892230d604c5fb54056097954c9eea0))
* improve error message ([6a8da2e](https://github.com/apotdevin/thunderhub/commit/6a8da2e6fe29b73d6363b2027845ca22031d8a39))
* update lock file ([4a63123](https://github.com/apotdevin/thunderhub/commit/4a631238b04596f1b7f4d4a2128be7ab5f422690))


### Styling

* open channel card ([f197af0](https://github.com/apotdevin/thunderhub/commit/f197af0d730a6cf8cac8a9fd3c1726dc461a9d8b))

### [0.12.17](https://github.com/apotdevin/thunderhub/compare/v0.12.16...v0.12.17) (2021-05-11)


### Improvements

* change explorer url ([545ba8c](https://github.com/apotdevin/thunderhub/commit/545ba8c7617e2a339a360af2bdda9dc87d0b2a3d))

### [0.12.16](https://github.com/apotdevin/thunderhub/compare/v0.12.15...v0.12.16) (2021-05-02)


### Bug Fixes

* loading when no channels ([1519986](https://github.com/apotdevin/thunderhub/commit/1519986d387981568886c158cf9d69b6680d233a))
* unit color ([e9f3190](https://github.com/apotdevin/thunderhub/commit/e9f3190830e7ffd22bf973f75ea3eaa3e782b57a))


### Refactoring

* payment modal ([7db0dec](https://github.com/apotdevin/thunderhub/commit/7db0decd19a548e541f5f063f07d2d93a55db352))


### Improvements

* unit toggle ([62d8db5](https://github.com/apotdevin/thunderhub/commit/62d8db5456e67aa3433946f8f4fa2335a944d5b6))

### [0.12.15](https://github.com/apotdevin/thunderhub/compare/v0.12.14...v0.12.15) (2021-04-24)


### Bug Fixes

* map keys ([9425ca4](https://github.com/apotdevin/thunderhub/commit/9425ca406bde4b5a1b05ff4210652a215add2385))


### Styling

* sat symbol move ([4bdc469](https://github.com/apotdevin/thunderhub/commit/4bdc46945100de922ec268b15fabef4e5822e9cd))


### Improvements

* bump dependencies ([83f9a7f](https://github.com/apotdevin/thunderhub/commit/83f9a7f24ba54a9e1bbfc3fe809ffdda4dfa1e84))
* half life notice ([90d810b](https://github.com/apotdevin/thunderhub/commit/90d810b6e6bfb7c22f0fa02d17bb73da4c8da3b6))
* transaction filters ([7e721e8](https://github.com/apotdevin/thunderhub/commit/7e721e8439a5dcaf8f8053d91494e5fa295f8cf6))

### [0.12.14](https://github.com/apotdevin/thunderhub/compare/v0.12.13...v0.12.14) (2021-04-14)


### Improvements

* add sat symbol ([77c7462](https://github.com/apotdevin/thunderhub/commit/77c7462430cf24988329d64f85e6c3d6c6d75807))

### [0.12.13](https://github.com/apotdevin/thunderhub/compare/v0.12.12...v0.12.13) (2021-04-10)


### Bug Fixes

* payment pagination ([53739fa](https://github.com/apotdevin/thunderhub/commit/53739fad5799b44fea2702e8ed710512764d61e6))
* pending channels and balance ([f980e3c](https://github.com/apotdevin/thunderhub/commit/f980e3c25628a08f0eedae45c4ec9063e42ebd0f))


### Improvements

* show invoice channel ([33b7c18](https://github.com/apotdevin/thunderhub/commit/33b7c1887f5fa0e3fe7e7a164d1dc1d967f60e2f))

### [0.12.12](https://github.com/apotdevin/thunderhub/compare/v0.12.11...v0.12.12) (2021-03-23)


### Improvements

* add mempool minimum ([0beb2f4](https://github.com/apotdevin/thunderhub/commit/0beb2f4667c2e6335d7bf95ce4146cf837d4f80b))

### [0.12.11](https://github.com/apotdevin/thunderhub/compare/v0.12.10...v0.12.11) (2021-03-23)


### Bug Fixes

* invoice status change ([cced708](https://github.com/apotdevin/thunderhub/commit/cced7085e3207f30d51df57d2cde8113ee190da1))


### Improvements

* show invoice messages ([cee5a4a](https://github.com/apotdevin/thunderhub/commit/cee5a4acbbf95bf718b33db70045dfcbd9f8ebe7))

### [0.12.10](https://github.com/apotdevin/thunderhub/compare/v0.12.9...v0.12.10) (2021-03-23)


### Refactoring

* forwards query ([449f8bc](https://github.com/apotdevin/thunderhub/commit/449f8bce8f2911892ca4190af2aa98e4dbe31b8f))

### [0.12.9](https://github.com/apotdevin/thunderhub/compare/v0.12.8...v0.12.9) (2021-03-19)


### Improvements

* add logout button to mobile ([4a681c1](https://github.com/apotdevin/thunderhub/commit/4a681c18191763329fce70643112ba3ab3cdb9e7))

### [0.12.8](https://github.com/apotdevin/thunderhub/compare/v0.12.7...v0.12.8) (2021-03-19)


### Bug Fixes

* 🐛 lnpay callback url ([dad0789](https://github.com/apotdevin/thunderhub/commit/dad078984b9985be5f72fe29b66aa47cf6ff718a))
* rebalance fees ([fde1092](https://github.com/apotdevin/thunderhub/commit/fde1092e7a716d5820f24677ed3613187b87fe50))


### Improvements

* 🔧 additional logging ([e7b07a5](https://github.com/apotdevin/thunderhub/commit/e7b07a5e4c3e5f3aa310f32a23b25c3b8f04d6c4))
* add 2021 for reports ([46e15a4](https://github.com/apotdevin/thunderhub/commit/46e15a4b12193efe43390f357be211470d053732))
* update dependencies ([d33a654](https://github.com/apotdevin/thunderhub/commit/d33a6543fc3ae06608fe3efc876fd70daa393657))

### [0.12.7](https://github.com/apotdevin/thunderhub/compare/v0.12.6...v0.12.7) (2021-02-03)


### Bug Fixes

* 🐛 bos node score ([e7cba59](https://github.com/apotdevin/thunderhub/commit/e7cba59d365cafe288726274fde09ff6f29db3e3))
* 🐛 callback with query string ([476db5d](https://github.com/apotdevin/thunderhub/commit/476db5d7551755581ada5521ebffaa81a003c548))

### [0.12.6](https://github.com/apotdevin/thunderhub/compare/v0.12.5...v0.12.6) (2021-01-25)


### Bug Fixes

* 🐛 chain balance type ([603dcac](https://github.com/apotdevin/thunderhub/commit/603dcacd027ed74419f4458168d6db8b1260d8ff))


### Refactoring

* ♻️ rebalance ([63d1449](https://github.com/apotdevin/thunderhub/commit/63d1449a09ddfca0efdf9c8a7279fd86347936a3))


### Improvements

* 🔧 add swap fee warning ([d51e3a4](https://github.com/apotdevin/thunderhub/commit/d51e3a4bdf55b6517f564f5357fda34940bd22f9))

### [0.12.5](https://github.com/apotdevin/thunderhub/compare/v0.12.4...v0.12.5) (2021-01-20)


### Bug Fixes

* 🐛 max int error ([d10b212](https://github.com/apotdevin/thunderhub/commit/d10b2120b59888366bbffde6f41682307254af38))
* 🐛 missing rebalance param ([3c8fb65](https://github.com/apotdevin/thunderhub/commit/3c8fb65975a8e1f65099c1177a500c90426503b4))
* 🐛 npm vulnerabilities ([118ac98](https://github.com/apotdevin/thunderhub/commit/118ac98916240e53e5b432b90eaa6003d05ee0e0))


### Styling

* 🎨 number formating ([83dc6a1](https://github.com/apotdevin/thunderhub/commit/83dc6a110226b509181beedf9346a6b13bcfadec))


### Improvements

* 🔧 update dependencies ([180614b](https://github.com/apotdevin/thunderhub/commit/180614be4f237e2f532dbcd1a020c33a17bc2faa))

### [0.12.4](https://github.com/apotdevin/thunderhub/compare/v0.12.3...v0.12.4) (2021-01-09)


### Bug Fixes

* 🐛 package lock ([7769e38](https://github.com/apotdevin/thunderhub/commit/7769e38df342511babdcd56a94f83354b5ce0c26))

### [0.12.3](https://github.com/apotdevin/thunderhub/compare/v0.12.2...v0.12.3) (2021-01-08)


### Refactoring

* ♻️ getChannels query ([9a5a210](https://github.com/apotdevin/thunderhub/commit/9a5a21032fb0aebbd907d248a174c6d056a2d03c))


### Improvements

* 🔧 add bos score to channels ([#207](https://github.com/apotdevin/thunderhub/issues/207)) ([e438f85](https://github.com/apotdevin/thunderhub/commit/e438f85ddf04d4b697cb6405891c5d9953454580))
* 🔧 revert nextjs version bump ([343f0e7](https://github.com/apotdevin/thunderhub/commit/343f0e79fd0d616bad30408f6b9fc84de9194914))
* 🔧 update dependencies ([0be677a](https://github.com/apotdevin/thunderhub/commit/0be677a4464e68499268c3049c5e5610da6bab11))

### [0.12.2](https://github.com/apotdevin/thunderhub/compare/v0.12.1...v0.12.2) (2020-12-25)


### Bug Fixes

* 🐛 boltz swap ([#196](https://github.com/apotdevin/thunderhub/issues/196)) ([f1c9e4c](https://github.com/apotdevin/thunderhub/commit/f1c9e4cf4143ff502d6e524fa8bc83e47447a24e))


### Improvements

* 🔧 enable tor proxy config ([#197](https://github.com/apotdevin/thunderhub/issues/197)) ([5bcfed1](https://github.com/apotdevin/thunderhub/commit/5bcfed1b248c060a10bc0461e9cd0b81fe5bf779))


### Refactoring

* ♻️ boltz resolvers ([#198](https://github.com/apotdevin/thunderhub/issues/198)) ([8b6cd40](https://github.com/apotdevin/thunderhub/commit/8b6cd40c74521b5213dbc8ecd0d57adb596598d1))

### [0.12.1](https://github.com/apotdevin/thunderhub/compare/v0.12.0...v0.12.1) (2020-12-20)


### CI

* 👷 add nextjs cache ([6312cfb](https://github.com/apotdevin/thunderhub/commit/6312cfbd9f5878bd9b034db8f99f83322237adf4))
* 👷 change branch ([5967b60](https://github.com/apotdevin/thunderhub/commit/5967b60930364783d304d9e0dd2fafe5f273233f))
* 👷 fix test workflow ([0ec651d](https://github.com/apotdevin/thunderhub/commit/0ec651d7b067ffdc351b364468570654fd888d27))


### Docs

* 📚️ add ci badge ([f27facd](https://github.com/apotdevin/thunderhub/commit/f27facd688f24e059c04865407292b562bb1431b))


### Improvements

* 🔧 add ci action ([#191](https://github.com/apotdevin/thunderhub/issues/191)) ([9bf28a0](https://github.com/apotdevin/thunderhub/commit/9bf28a07d6c34bbfc0b9839ac773e1e1f0c05eee))
* 🔧 add transaction link ([#192](https://github.com/apotdevin/thunderhub/issues/192)) ([a41a07f](https://github.com/apotdevin/thunderhub/commit/a41a07fe0ee1434a222be37b231bcc8097d33284))
* 🔧 allow zero fee changes ([#193](https://github.com/apotdevin/thunderhub/issues/193)) ([bd3b2d3](https://github.com/apotdevin/thunderhub/commit/bd3b2d304370ef2f823366921dde3cd0159b1740))
* 🔧 env vars in yaml config ([#194](https://github.com/apotdevin/thunderhub/issues/194)) ([a98b10c](https://github.com/apotdevin/thunderhub/commit/a98b10c3b76eae621f4b405a39a0e533b8b95cfd))
* 🔧 update dependencies ([1f5a577](https://github.com/apotdevin/thunderhub/commit/1f5a577235f32bbed0ab5ee61e12be1813f7e4da))

## [0.12.0](https://github.com/apotdevin/thunderhub/compare/v0.11.0...v0.12.0) (2020-12-16)


### ⚠ BREAKING CHANGES

* 💥 ♻️ basepath (#187)

### Features

* **server:** ✨ Add support for SSL Certificate provisioning via ZeroSSL ([#186](https://github.com/apotdevin/thunderhub/issues/186)) ([deca83c](https://github.com/apotdevin/thunderhub/commit/deca83c6453543e957cf2f2d0754949d37470d04))


### Bug Fixes

* 🐛 env vars ([e59aa2e](https://github.com/apotdevin/thunderhub/commit/e59aa2e11a43baf97bc78e50b5f7a81a9ae2cd1d))


### Refactoring

* 💥 ♻️ basepath ([#187](https://github.com/apotdevin/thunderhub/issues/187)) ([49cde99](https://github.com/apotdevin/thunderhub/commit/49cde99d69b780dc6a8883570b65d47226e81f6f))


### Improvements

* 🔧 add extra boltz logging ([d1fec2b](https://github.com/apotdevin/thunderhub/commit/d1fec2b92d8d780bb9c8149347ebc54156211ddc))
* 🔧 add no auth and logout url ([1dcea16](https://github.com/apotdevin/thunderhub/commit/1dcea164d52cf85dee69437cab650f71fbe98c72))
* 🔧 add push warning ([fc22eba](https://github.com/apotdevin/thunderhub/commit/fc22ebaa8ee794a533fd6e0393e39101a3291d14))
* 🔧 add score query ([7fa7cfc](https://github.com/apotdevin/thunderhub/commit/7fa7cfc3c27fd25e749ab885d99d7bd9786e8854))
* 🔧 add score query ([#185](https://github.com/apotdevin/thunderhub/issues/185)) ([4c39f79](https://github.com/apotdevin/thunderhub/commit/4c39f79cb3f77b5f26c2b95859a083e5d161dbb6))
* 🔧 bump dependencies ([c756432](https://github.com/apotdevin/thunderhub/commit/c756432dc3432d1200ebc03108b7a475e0b7ca61))
* 🔧 channel alias color ([0e09873](https://github.com/apotdevin/thunderhub/commit/0e09873dd10412bbcb45ef7a17a5225ea319044e))
* 🔧 dependency update ([eede62b](https://github.com/apotdevin/thunderhub/commit/eede62b2f26bd11f47778820b2a8bdbd52ca57f4))
* 🔧 extra sso logging and redirect ([92f2f13](https://github.com/apotdevin/thunderhub/commit/92f2f13ea7bb010a5ba339a776a98a3f46b5c5b6))
* 🔧 ssl cleanup ([#188](https://github.com/apotdevin/thunderhub/issues/188)) ([fc98d9d](https://github.com/apotdevin/thunderhub/commit/fc98d9ddca811bc52bbc98b2380de8128f788142))

## [0.11.0](https://github.com/apotdevin/thunderhub/compare/v0.10.5...v0.11.0) (2020-12-04)


### ⚠ BREAKING CHANGES

* 💥 ♻️ login and sso auth

### Bug Fixes

* 🐛 invisible header icon ([f7d6e46](https://github.com/apotdevin/thunderhub/commit/f7d6e4663d36707384871b4520e9436b42575583))
* 🐛 reuse lnd connection ([f2eff6c](https://github.com/apotdevin/thunderhub/commit/f2eff6c2e7f8ee6b18b2b69a972474427e80a4d4))


### Refactoring

* 💥 ♻️ login and sso auth ([ad480e1](https://github.com/apotdevin/thunderhub/commit/ad480e1740e5ccf05beadbbe2523c298308b4b6b))


### Improvements

* 🔧 change queries to mutations ([18911fd](https://github.com/apotdevin/thunderhub/commit/18911fd9f598dc15bd0670bcd4ff5d36962b0d64))
* 🔧 encrypted macaroon ([#173](https://github.com/apotdevin/thunderhub/issues/173)) ([e957b3c](https://github.com/apotdevin/thunderhub/commit/e957b3c5523dea2b4bfc4c24e134275495d2579d))
* 🔧 remove ssr queries ([a7f222f](https://github.com/apotdevin/thunderhub/commit/a7f222f57056b4dd1bf45aea33887a70ffb5c6fb))

### [0.10.5](https://github.com/apotdevin/thunderhub/compare/v0.10.4...v0.10.5) (2020-11-23)


### Bug Fixes

* 🐛 force close channel ([6478308](https://github.com/apotdevin/thunderhub/commit/6478308ad408da1a5f9f4b4b2fef03006f26a82e))
* 🐛 lnpay amounts ([c61296b](https://github.com/apotdevin/thunderhub/commit/c61296b82fb41987ef6b7518de0142f09768218a))

### [0.10.4](https://github.com/apotdevin/thunderhub/compare/v0.10.3...v0.10.4) (2020-11-19)


### Bug Fixes

* 🐛 docker node versions ([519b27f](https://github.com/apotdevin/thunderhub/commit/519b27f7e4cdc9f76ec5eca57a4a4bd25f403466))

### [0.10.3](https://github.com/apotdevin/thunderhub/compare/v0.10.2...v0.10.3) (2020-11-19)


### Improvements

* 🔧 add go to lnmarkets button ([caab3ca](https://github.com/apotdevin/thunderhub/commit/caab3ca95caa2c5b00222f7bc6012e16e5f8837f))
* 🔧 boltz ([9a0e607](https://github.com/apotdevin/thunderhub/commit/9a0e607754932e1af16eea4bd5d664f9aa73fbbb))
* 🔧 lnmarkets integration ([65bd0ef](https://github.com/apotdevin/thunderhub/commit/65bd0ef0c2aae25fbe5a3366033967f2b0227c9c))
* 🔧 typo ([c8156a0](https://github.com/apotdevin/thunderhub/commit/c8156a00cd5d7adfae37b97bc730b0283095ef86))
* 🔧 update deps ([f66471d](https://github.com/apotdevin/thunderhub/commit/f66471de6843c2c60e51baecf1c33e4bb6193f0b))

### [0.10.2](https://github.com/apotdevin/thunderhub/compare/v0.10.1...v0.10.2) (2020-11-15)


### Docs

* 📚️ node requirement ([6dbe481](https://github.com/apotdevin/thunderhub/commit/6dbe481835dca580b1b5f111b6d5105d1707c37c))


### Refactoring

* ♻️ forward channels ([05fd6b2](https://github.com/apotdevin/thunderhub/commit/05fd6b2573155131270a0e1a8596cde64dcc376e))
* ♻️ forward chart ([72860f3](https://github.com/apotdevin/thunderhub/commit/72860f334e5ddc9cfed20acbdc2c1f2e69ff3431))
* ♻️ forward charts ([eb99622](https://github.com/apotdevin/thunderhub/commit/eb99622136b09ba8b117492be3f6f85a23e81965))
* ♻️ forward query ([3e91519](https://github.com/apotdevin/thunderhub/commit/3e915192df0899852b18951edd7e62e5a24cc601))


### Improvements

* 🔧 add chord graph ([97ba42b](https://github.com/apotdevin/thunderhub/commit/97ba42beb97c66645a3afff68ec2a2743255d74f))
* 🔧 add forward table ([52d5c52](https://github.com/apotdevin/thunderhub/commit/52d5c524042f92af89078d5aff2c79c062d8cfe1))
* 🔧 cleanup forward view ([a183cc5](https://github.com/apotdevin/thunderhub/commit/a183cc5ab9af3373f05e7bf05e2646922c0d423e))
* 🔧 update deps ([272d0f2](https://github.com/apotdevin/thunderhub/commit/272d0f26cd9c98437edd09a0818e90c49ae2080e))

### [0.10.1](https://github.com/apotdevin/thunderhub/compare/v0.10.0...v0.10.1) (2020-11-08)


### Improvements

* 🔧 update deps ([65cf6fc](https://github.com/apotdevin/thunderhub/commit/65cf6fc74983b2b1c306edf90da2523905d2e5b5))
* 🔧 update node in docker images ([5fae679](https://github.com/apotdevin/thunderhub/commit/5fae6795d783d856ed368fc314a76d097c725c89))

## [0.10.0](https://github.com/apotdevin/thunderhub/compare/v0.9.17...v0.10.0) (2020-11-08)


### ⚠ BREAKING CHANGES

* 💥 🔧 drop support for lnd below 0.11.0

### Bug Fixes

* 🐛 close channel params ([8bc1cbc](https://github.com/apotdevin/thunderhub/commit/8bc1cbc5916ad72c3086242b6e53f99704014a69))


### Improvements

* 💥 🔧 drop support for lnd below 0.11.0 ([02f84a7](https://github.com/apotdevin/thunderhub/commit/02f84a71afb7ef6eb5fbcccbf525cf89062fa586))
* 🔧 add qr reader ([16c6b4e](https://github.com/apotdevin/thunderhub/commit/16c6b4e88e90c0e3db9420dd12e4ab32ece73191))
* 🔧 prefetch home ([531950c](https://github.com/apotdevin/thunderhub/commit/531950c4085f8022cc8afb435e95e5ad8f6aa3f5))
* 🔧 show channel close fee ([e7062cf](https://github.com/apotdevin/thunderhub/commit/e7062cff9ef1b1d6a11b017a93c5393d25b17028))
* 🔧 start with custom fee ([c1468ca](https://github.com/apotdevin/thunderhub/commit/c1468cae950845c91783343fc7629d8fdba59c62))
* 🔧 update bos dep ([bd9e224](https://github.com/apotdevin/thunderhub/commit/bd9e224c28542b76187d05b32937e1739e860b03))
* 🔧 update deps ([f963663](https://github.com/apotdevin/thunderhub/commit/f96366388c4924f28a7b09d9918fdd1f82f0e2f2))
* 🔧 update deps ([fa68205](https://github.com/apotdevin/thunderhub/commit/fa68205d12d04b8703d9d818646d2c7f8c697bd3))

### [0.9.17](https://github.com/apotdevin/thunderhub/compare/v0.9.16...v0.9.17) (2020-10-25)


### Bug Fixes

* 🐛 downgrade balanceofsatoshis ([6cb76d5](https://github.com/apotdevin/thunderhub/commit/6cb76d56ee182e8dfa81e917efed74951c61a983))

### [0.9.16](https://github.com/apotdevin/thunderhub/compare/v0.9.15...v0.9.16) (2020-10-21)


### Bug Fixes

* 🐛 missed version bump ([f6a9211](https://github.com/apotdevin/thunderhub/commit/f6a92111acdefe5c969f5d5fb9a6237366e216dd))


### Refactoring

* ♻️ close channel modal ([ed58344](https://github.com/apotdevin/thunderhub/commit/ed583441d3f96672c7909c71c754e9e3052ec225))
* ♻️ lnauth ([c226bce](https://github.com/apotdevin/thunderhub/commit/c226bcee55664026efcfe5fc8755f6d5728ce788))


### Improvements

* 🔧 add build tags ([ce37bc9](https://github.com/apotdevin/thunderhub/commit/ce37bc94c04ccba4b963c9759a414e3d207d123e))
* 🔧 update deps ([bf22a7f](https://github.com/apotdevin/thunderhub/commit/bf22a7f189fa84f149508042b2132e7598cd3e79))
* 🔧 update deps ([40cfcb7](https://github.com/apotdevin/thunderhub/commit/40cfcb7c538d907c3ab0cd99648661512e34867c))

### [0.9.14](https://github.com/apotdevin/thunderhub/compare/v0.9.13...v0.9.14) (2020-09-23)


### Improvements

* 🔧 pending graph ([6b0b8b9](https://github.com/apotdevin/thunderhub/commit/6b0b8b983a41fbf5d17a071f4bd20eb6710380d8))
* 🔧 pending htlcs ([cedd5b5](https://github.com/apotdevin/thunderhub/commit/cedd5b5bf0961ac38402c7e0d7cc483a287faea6))

### [0.9.13](https://github.com/apotdevin/thunderhub/compare/v0.9.11...v0.9.13) (2020-09-23)


### Bug Fixes

* 🐛 aes action ([c221c5c](https://github.com/apotdevin/thunderhub/commit/c221c5cc1cb774dec7640d145c331932856b88dc))
* 🐛 check lnurl tag ([01f0db8](https://github.com/apotdevin/thunderhub/commit/01f0db845660b69aa518d5d49488303ccf009d57))
* 🐛 typo ([34a1958](https://github.com/apotdevin/thunderhub/commit/34a1958fddffc16daeca8e7cecee3f4a7c0516ee))


### Improvements

* 🔧 add error handling ([8a2ac67](https://github.com/apotdevin/thunderhub/commit/8a2ac677c3128a8164ffa0eb50328b750b697391))
* 🔧 ln-url ([3ffc0fa](https://github.com/apotdevin/thunderhub/commit/3ffc0fac34d26b09276e29ca9f881351dd6ccfdd))
* **release:** 🚀 0.9.12 ([02cb697](https://github.com/apotdevin/thunderhub/commit/02cb697932949a53d7bf112e746248fdd1bbbc8c))


### Docs

* 📚️ update README ([b9199a4](https://github.com/apotdevin/thunderhub/commit/b9199a4c376251e32870661e1720465197fde5b2))

### [0.9.12](https://github.com/apotdevin/thunderhub/compare/v0.9.11...v0.9.12) (2020-09-20)


### Bug Fixes

* 🐛 npm audit ([5661c55](https://github.com/apotdevin/thunderhub/commit/5661c5513fd69f5212d81c79ecc17cc8cb255ce4))
* 🐛 npm audit ([d975949](https://github.com/apotdevin/thunderhub/commit/d9759494aa82ad84608d21b482c961f28ddf3354))


### Docs

* 📚️ update README ([c7b774b](https://github.com/apotdevin/thunderhub/commit/c7b774b6d198c135495f03ac7edca87560ae8e81))


### Refactoring

* ♻️ home account info ([0a4ebda](https://github.com/apotdevin/thunderhub/commit/0a4ebdac6de28afbdcb0b90bdc56dfb9832c393f))


### Improvements

* 🔧 account balance total ([eb5215e](https://github.com/apotdevin/thunderhub/commit/eb5215ea5094fff642cc35702c63abb9da5bf3b0))
* 🔧 proportional max value ([a62794f](https://github.com/apotdevin/thunderhub/commit/a62794f346352ae67f74a213c16adb2522a3403b))
* 🔧 update deps ([4abd9be](https://github.com/apotdevin/thunderhub/commit/4abd9be99dfa5eda6c9910fe5695b78c71bfc8c5))
* 🔧 update deps ([208ca8d](https://github.com/apotdevin/thunderhub/commit/208ca8dab8d4c978a6a0cad24c9870466c17e282))
* **release:** 🚀 0.9.11 ([f31c0b8](https://github.com/apotdevin/thunderhub/commit/f31c0b8dc123289af242e3d7f1b4004a8ab43874))

### [0.9.11](https://github.com/apotdevin/thunderhub/compare/v0.9.10...v0.9.11) (2020-09-12)


### Bug Fixes

* 🐛 forward report channels ([7dddb9a](https://github.com/apotdevin/thunderhub/commit/7dddb9a3d2bbf5c82d0412952ad85cc3c9014a6c))
* 🐛 rebalance dot color ([ba3f47e](https://github.com/apotdevin/thunderhub/commit/ba3f47e5da2c6314da7f86801569af6b6e6228fd))
* mtokens basefee ([#138](https://github.com/apotdevin/thunderhub/issues/138)) ([2f2da04](https://github.com/apotdevin/thunderhub/commit/2f2da04bb737f1b07196b707864129a7a083f5f5)), closes [#136](https://github.com/apotdevin/thunderhub/issues/136) [#137](https://github.com/apotdevin/thunderhub/issues/137)


### Improvements

* 🔧 add channel id to forward ([aeeeb5a](https://github.com/apotdevin/thunderhub/commit/aeeeb5a7fb45a5676cf0aaffc4ba3d3712342dd7))
* 🔧 more enter handlers ([567f817](https://github.com/apotdevin/thunderhub/commit/567f817f08e435ab225f5cba967e867c798ce119))

### [0.9.10](https://github.com/apotdevin/thunderhub/compare/v0.9.9...v0.9.10) (2020-08-31)


### Bug Fixes

* 🐛 fee health default value ([426a3b8](https://github.com/apotdevin/thunderhub/commit/426a3b84fceddc558ff92cdc31d7b8e0de4e4dba))


### Reverts

* Revert "chore: 🔧 debugging" ([af6d6ac](https://github.com/apotdevin/thunderhub/commit/af6d6ac11ce481f68834edfd4926cefee852aa20))


### Improvements

* 🔧 description for create invoice ([1750b71](https://github.com/apotdevin/thunderhub/commit/1750b71340b814684d29b2cbbabc9f3878ee4808))
* 🔧 expires at for invoice ([e0e6c3b](https://github.com/apotdevin/thunderhub/commit/e0e6c3b45d3f89094625d8c6e8e2a5cb0d455e5a))
* 🔧 invoice status ([6972b25](https://github.com/apotdevin/thunderhub/commit/6972b25529422ae51d11fe952249b8457ee8c304))

### [0.9.9](https://github.com/apotdevin/thunderhub/compare/v0.9.8...v0.9.9) (2020-08-31)


### Improvements

* 🔧 debugging ([70bb14e](https://github.com/apotdevin/thunderhub/commit/70bb14e5097a6644803d3dc3257c6e13ee9167be))

### [0.9.8](https://github.com/apotdevin/thunderhub/compare/v0.9.7...v0.9.8) (2020-08-27)


### Bug Fixes

* 🐛 bos rebalance ([9d45273](https://github.com/apotdevin/thunderhub/commit/9d45273c5c877aac2762ce2185ea2db9986ec6a7))


### Improvements

* 🔧 login enter ([5988231](https://github.com/apotdevin/thunderhub/commit/5988231bcf526499af731cae461499f89eeb56a3))

### [0.9.7](https://github.com/apotdevin/thunderhub/compare/v0.9.6...v0.9.7) (2020-08-25)


### Bug Fixes

* 🐛 query ssr and login redirect ([51eeef5](https://github.com/apotdevin/thunderhub/commit/51eeef595ee930dbd6230dee24ef23cb6667c39c))


### Improvements

* 🔧 update dependencies ([b11f85d](https://github.com/apotdevin/thunderhub/commit/b11f85d58a025c7d2597faf188f9e005ab743f77))

### [0.9.6](https://github.com/apotdevin/thunderhub/compare/v0.9.5...v0.9.6) (2020-08-20)


### Bug Fixes

* 🐛 center modal ([2a3b66b](https://github.com/apotdevin/thunderhub/commit/2a3b66b7ccf62b68e910504f611b703e33c126ae))
* 🐛 menu color ([9de0c31](https://github.com/apotdevin/thunderhub/commit/9de0c31316ce4189ca6830255a90f386af93a471))


### Improvements

* 🔧 bump dependencies ([7b50147](https://github.com/apotdevin/thunderhub/commit/7b5014770f1eba8ed869ba9a67c5c3c438aaf033))
* 🔧 style ([d29c8da](https://github.com/apotdevin/thunderhub/commit/d29c8da866663adeb62bfa45d20c302e9221089c))
* 🔧 transaction polling ([fa56089](https://github.com/apotdevin/thunderhub/commit/fa56089a506836cc18257f55a9476ae11d2eed0e))

### [0.9.5](https://github.com/apotdevin/thunderhub/compare/v0.9.4...v0.9.5) (2020-08-19)


### Bug Fixes

* 🐛 disable button ([a840b80](https://github.com/apotdevin/thunderhub/commit/a840b803fbe0279229d30cb7aa836f085ac2e849))


### Improvements

* 🔧 add bos pay ([dbcb4ef](https://github.com/apotdevin/thunderhub/commit/dbcb4ef57ce867eb65029ae0f0b7d88befcd6133))
* 🔧 bos rebalance changes ([fceecaf](https://github.com/apotdevin/thunderhub/commit/fceecafefa4991fbd70ef1055461e4c3801eaf37))
* 🔧 select-component ([#127](https://github.com/apotdevin/thunderhub/issues/127)) ([0f5d1db](https://github.com/apotdevin/thunderhub/commit/0f5d1db852b7c5cc5c8fb8f37d47c0ad26cf2346))
* 🔧 settings changes ([39c7f7a](https://github.com/apotdevin/thunderhub/commit/39c7f7adc66b7c9a8aa3d09f81c749268b03b12e))
* 🔧 update deps ([46b2361](https://github.com/apotdevin/thunderhub/commit/46b2361b182a30adae10ff8366416b1e7b64eef9))

### [0.9.4](https://github.com/apotdevin/thunderhub/compare/v0.9.3...v0.9.4) (2020-08-16)


### Bug Fixes

* 🐛 getnode request limiter ([5b68684](https://github.com/apotdevin/thunderhub/commit/5b6868401527b29523306fc291108bf4024f9cf3))
* 🐛 ignore generated files ([bdf09c2](https://github.com/apotdevin/thunderhub/commit/bdf09c2967fb9a718b47ea59e70aa1ba6fae155d))


### Styling

* 🎨 change titles ([319e299](https://github.com/apotdevin/thunderhub/commit/319e2993dd08d22c3c016209aad05caf0395c1ab))


### Refactoring

* ♻️ channel fees query ([3c2e24f](https://github.com/apotdevin/thunderhub/commit/3c2e24f815b17338ac5211b0847aae33df0f08b5))


### Improvements

* 🔧 add block time to closed channel ([d03ab06](https://github.com/apotdevin/thunderhub/commit/d03ab06cbd0aafd58d5f10c0723bed8272c182fc))
* 🔧 add details to channels ([5518c51](https://github.com/apotdevin/thunderhub/commit/5518c518661e5004dae694089656a05c7455dceb))
* 🔧 add sub bar to channel ([6038895](https://github.com/apotdevin/thunderhub/commit/60388950cef555394302ef70add604dc9844286c))
* 🔧 disable eslint from generator ([4834c20](https://github.com/apotdevin/thunderhub/commit/4834c209d301c376f4045e880dbbd572b3a4b5b7))
* 🔧 fix eslint ([#125](https://github.com/apotdevin/thunderhub/issues/125)) ([0fc0aed](https://github.com/apotdevin/thunderhub/commit/0fc0aed9db9653975eab939b6bdc2008b779323f))
* 🔧 mempool space for tx ([43a20cd](https://github.com/apotdevin/thunderhub/commit/43a20cdb9372137cc09f33d9cc968679db2c803d))
* 🔧 release changes ([4fd0f90](https://github.com/apotdevin/thunderhub/commit/4fd0f904a68cd03f4902fee95519fc3d75cf6e92))

### [0.9.3](https://github.com/apotdevin/thunderhub/compare/v0.9.2...v0.9.3) (2020-08-12)


### Bug Fixes

* 🐛 assets with base path ([e1bced2](https://github.com/apotdevin/thunderhub/commit/e1bced2c7b86184a37f519ad81dbebe6fbae64e6))

### [0.9.2](https://github.com/apotdevin/thunderhub/compare/v0.9.1...v0.9.2) (2020-08-09)


### Features

* ✨ add leaderboard ([#119](https://github.com/apotdevin/thunderhub/issues/119)) ([f985e51](https://github.com/apotdevin/thunderhub/commit/f985e51b98e8bb8e48bb21a720f8ee574d5ac356))


### Bug Fixes

* 🐛 ppm input value ([13fd79e](https://github.com/apotdevin/thunderhub/commit/13fd79e25ade25fc2add5f4b51dc882ca76c7f67))

### [0.9.1](https://github.com/apotdevin/thunderhub/compare/v0.9.0...v0.9.1) (2020-08-09)


### Bug Fixes

* 🐛 docker files ([e274e3d](https://github.com/apotdevin/thunderhub/commit/e274e3d57bdd286f2eaede7617eefe1b9c189823))
* 🐛 input add peer ([56998d0](https://github.com/apotdevin/thunderhub/commit/56998d0c90d967d5f6d647b01134d8125696f40f))


### Reverts

* Revert "chore: 🔧 update deps" ([46d6ac7](https://github.com/apotdevin/thunderhub/commit/46d6ac74f69d3cd2fd51ab70ac85e69747ef4da3))


### Improvements

* 🔧 update deps ([74d12f4](https://github.com/apotdevin/thunderhub/commit/74d12f4daa85a4b620aaa2435fb60c903ec90568))


### Docs

* 📚️ update readme ([7019720](https://github.com/apotdevin/thunderhub/commit/70197209e0db26f1cd6fb7d27bbda036bf38cb66))

## [0.9.0](https://github.com/apotdevin/thunderhub/compare/v0.8.14...v0.9.0) (2020-08-06)


### Bug Fixes

* 🐛 new chat on mobile ([c0053ae](https://github.com/apotdevin/thunderhub/commit/c0053ae642ea5c6a0a86577ae1998780e330c7b7))


### Docs

* 📚️ cleanup readme ([c48b074](https://github.com/apotdevin/thunderhub/commit/c48b074f9c577441abba205f193544fcba114dba))


### Refactoring

* ♻️ close channel modal ([151f931](https://github.com/apotdevin/thunderhub/commit/151f931bdfbb8f382713abe2ac5692a00742cec4))
* ♻️ node info context ([f60495e](https://github.com/apotdevin/thunderhub/commit/f60495edaa10bdd2cb8f5c8fad53e95f32670e26))


### Improvements

* 🔧 enable strict tsconfig ([#96](https://github.com/apotdevin/thunderhub/issues/96)) ([bc4415c](https://github.com/apotdevin/thunderhub/commit/bc4415cde7058edaab94a2c41606dba54dd9e4e3)), closes [#97](https://github.com/apotdevin/thunderhub/issues/97) [#100](https://github.com/apotdevin/thunderhub/issues/100)
* 🔧 more logging ([87f27d3](https://github.com/apotdevin/thunderhub/commit/87f27d39bd8bb1e9cd44f02b306c9043cada9830))
* 🔧 open channel push tokens ([db3b0d3](https://github.com/apotdevin/thunderhub/commit/db3b0d39b5cc83243744f39a5e7e967ebcc39883))
* 🔧 qrcode white padding ([82c052d](https://github.com/apotdevin/thunderhub/commit/82c052d0df7788e1bfbe35442d5eb27cd7280c16))
* 🔧 regenerate graphql ([d5b3486](https://github.com/apotdevin/thunderhub/commit/d5b3486d3b6c4055a19ad6c8f34d30c77dbf1f45))
* 🔧 remove client ([#111](https://github.com/apotdevin/thunderhub/issues/111)) ([581185e](https://github.com/apotdevin/thunderhub/commit/581185e6b033329baaa7d4585d4bcb0fa93e6c3a))
* 🔧 remove hodlhodl ([#113](https://github.com/apotdevin/thunderhub/issues/113)) ([c8a9869](https://github.com/apotdevin/thunderhub/commit/c8a9869062ea44b70bb796d1fcdab250de285e17))
* 🔧 sso and login help ([2de92be](https://github.com/apotdevin/thunderhub/commit/2de92be07461a57dab775bf384b1e9ddb001934e))
* 🔧 update deps ([97b12dd](https://github.com/apotdevin/thunderhub/commit/97b12dd5dfd44d5bd2fbe19a16c4816a6fb66326))
* 🔧 update standard version ([34d4586](https://github.com/apotdevin/thunderhub/commit/34d4586a41cfc772c83e4c2e23a4b4046048dea8))
* 🔧update deps ([e456944](https://github.com/apotdevin/thunderhub/commit/e456944f8a67c5c24361d9650105b06c7e1e1f1a))

### [0.8.14](https://github.com/apotdevin/thunderhub/compare/v0.8.13...v0.8.14) (2020-08-05)


### Bug Fixes

* 🐛 release-drafter ([1452669](https://github.com/apotdevin/thunderhub/commit/14526696e80b8a2fe297466856a13781596cd1bb))


### Improvements

* 🔧 change min htlc warnings ([c05f02a](https://github.com/apotdevin/thunderhub/commit/c05f02ac9cb80b1d157508a694a70dc576758de7))


### CI

* 👷 add release-drafter ([59a3983](https://github.com/apotdevin/thunderhub/commit/59a3983abbb60cc627512a4b7f60187d10fa2758))


### Docs

* 📚️ sign release ([dfc4227](https://github.com/apotdevin/thunderhub/commit/dfc42279e630b11bd56c163e13c86816a33c061c))

### [0.8.13](https://github.com/apotdevin/thunderhub/compare/v0.8.12...v0.8.13) (2020-07-16)


### Docs

* 📚️ update README ([27b5e83](https://github.com/apotdevin/thunderhub/commit/27b5e832b479afd3b2e7c4556c54b5f39a36e390))


### Improvements

* add lnd dir option to config ([#92](https://github.com/apotdevin/thunderhub/issues/92)) ([#93](https://github.com/apotdevin/thunderhub/issues/93)) ([56e6b96](https://github.com/apotdevin/thunderhub/commit/56e6b964c9a9cc7617e5a15b6c2c79a9d951d7ea))

### [0.8.12](https://github.com/apotdevin/thunderhub/compare/v0.8.11...v0.8.12) (2020-07-15)


### Bug Fixes

* 🐛 hash password change ([26cd42b](https://github.com/apotdevin/thunderhub/commit/26cd42bf7864d207b87320d4319ccd7b8684a065))


### Docs

* 📚️ update readme ([688d552](https://github.com/apotdevin/thunderhub/commit/688d5528470503a9e0f556bfd3d16af8e7b9b4d2))

### [0.8.11](https://github.com/apotdevin/thunderhub/compare/v0.8.10...v0.8.11) (2020-07-15)


### Features

* ✨ hash config passwords ([bf76e0b](https://github.com/apotdevin/thunderhub/commit/bf76e0baa0adf293ccfcc8939948b4bf9fc9808d))

### [0.8.10](https://github.com/apotdevin/thunderhub/compare/v0.8.9...v0.8.10) (2020-07-14)


### Bug Fixes

* 🐛 null checks ([d4e01f5](https://github.com/apotdevin/thunderhub/commit/d4e01f5cf0d86f2f65000dcae6185c0f5418b758))


### Improvements

* 🔧 qr code chain address ([9044c37](https://github.com/apotdevin/thunderhub/commit/9044c37e2bee621bc09e314dedc07813bf81d3a6))
* add FUNDING.yml ([#86](https://github.com/apotdevin/thunderhub/issues/86)) ([5bdb299](https://github.com/apotdevin/thunderhub/commit/5bdb299d85bd4e8e619ee245e4eef992147c1722))

### [0.8.9](https://github.com/apotdevin/thunderhub/compare/v0.8.8...v0.8.9) (2020-07-12)


### Styling

* 🎨 fix typo ([2bd0fdc](https://github.com/apotdevin/thunderhub/commit/2bd0fdc69b530a19cf877797b6d713a5f633d291))


### Improvements

* 🔧 bump deps ([f8c4e53](https://github.com/apotdevin/thunderhub/commit/f8c4e533883fd63be0447b68ea89e4a5ebb7979e))
* 🔧 renable payment report ([6a6faf4](https://github.com/apotdevin/thunderhub/commit/6a6faf4f7266124145f44e93d02a9ecdbaa4fd8b))
* 🔧 reset repo before update ([eee103a](https://github.com/apotdevin/thunderhub/commit/eee103a4f87b60907ecec72e316be96dbba82741))


### Refactoring

* ♻️ connect widget ([6be165c](https://github.com/apotdevin/thunderhub/commit/6be165c79cf6ab1e9a4455b0158e860f3d809960))
* ♻️ forward report ([5dd94af](https://github.com/apotdevin/thunderhub/commit/5dd94af06aad2b8cd13e04884bf4d47fb55978c2))
* ♻️ forward report ([77b597d](https://github.com/apotdevin/thunderhub/commit/77b597dd7ad2cbd5e7163bdd01ec6f54b75b7346))
* ♻️ tooltip ([3a52b00](https://github.com/apotdevin/thunderhub/commit/3a52b00e89f22226512ed59fe40b824548fe2e0a))
* ♻️ transaction report ([1c6c9db](https://github.com/apotdevin/thunderhub/commit/1c6c9dbedf95c33f25c2bdbdbe3015afb9ebb4fb))

### [0.8.8](https://github.com/apotdevin/thunderhub/compare/v0.8.7...v0.8.8) (2020-07-08)


### Improvements

* 🔧 change to mempool api for fees ([704b04c](https://github.com/apotdevin/thunderhub/commit/704b04c54243f80207b971ebb03d0677404202e1))
* 🔧 url to add peer ([1b45f57](https://github.com/apotdevin/thunderhub/commit/1b45f5718005902a89335f3067971135e79bbb93))

### [0.8.7](https://github.com/apotdevin/thunderhub/compare/v0.8.6...v0.8.7) (2020-07-05)


### Bug Fixes

* 🐛 incorrect asset url ([b2aaee3](https://github.com/apotdevin/thunderhub/commit/b2aaee378dac757ccc944d649c9d7c61294b08cd))


### Styling

* 🎨 hide intro homepage ([4d93c99](https://github.com/apotdevin/thunderhub/commit/4d93c9951ed6577a77d1a8a92e52873202c93fab))


### Improvements

* 🔧 add commit fee ([fdcf6d0](https://github.com/apotdevin/thunderhub/commit/fdcf6d00ff1b43e83d1ebea045f78e3793d10129))
* 🔧 sort by channel age ([3051fdd](https://github.com/apotdevin/thunderhub/commit/3051fdd5d5c46231d7b1d16b2fe6c007459f00be))

### [0.8.6](https://github.com/apotdevin/thunderhub/compare/v0.8.5...v0.8.6) (2020-06-29)


### Features

* ✨ recommended channels ([#77](https://github.com/apotdevin/thunderhub/issues/77)) ([83031a6](https://github.com/apotdevin/thunderhub/commit/83031a63bd2f0c4e5dd5a20b02dc268609dda048))

### [0.8.5](https://github.com/apotdevin/thunderhub/compare/v0.8.4...v0.8.5) (2020-06-27)


### Features

* ✨ balance from channel view ([830586b](https://github.com/apotdevin/thunderhub/commit/830586b6bd40b58b33d077b058bae5ce0ecde357))


### Docs

* 📚️ env file warning ([621564a](https://github.com/apotdevin/thunderhub/commit/621564a3c8b7cd818dff042de8994220b84c4f44))


### Improvements

* 🔧 balance sort by amount ([bf8ad5d](https://github.com/apotdevin/thunderhub/commit/bf8ad5d16db5d680ffb83806b6839402090d03f7))
* 🔧 channel sort by deviation ([76aacd3](https://github.com/apotdevin/thunderhub/commit/76aacd3c52a17effcb2fc782bfb6c340ae371c01))

### [0.8.4](https://github.com/apotdevin/thunderhub/compare/v0.8.3...v0.8.4) (2020-06-27)


### Features

* ✨ accounting ([#75](https://github.com/apotdevin/thunderhub/issues/75)) ([9a860ee](https://github.com/apotdevin/thunderhub/commit/9a860ee1412557f477c47ec083b44c16ace3b6cd))


### Docs

* 📚️ change default basepath ([ba7f93d](https://github.com/apotdevin/thunderhub/commit/ba7f93d23b1d58c558ada468d83d7f56b0fcdb67))


### Improvements

* 🔧 regenerate graphql ([4b9a568](https://github.com/apotdevin/thunderhub/commit/4b9a568e63b37004921fd5736b2ae5120ce16575))

### [0.8.3](https://github.com/apotdevin/thunderhub/compare/v0.8.2...v0.8.3) (2020-06-23)


### Docs

* 📚️ env file warning ([dffad10](https://github.com/apotdevin/thunderhub/commit/dffad10bf2a9a9020cee14ed6716477bb0afbd7d))


### Improvements

* 🔧 bars on channel view ([7b970e5](https://github.com/apotdevin/thunderhub/commit/7b970e549473f31bfc9c879e0ca6733e60cc02fb))
* 🔧 improve changelog ([cfbbceb](https://github.com/apotdevin/thunderhub/commit/cfbbceb1563a86bfb441d2b02dce0a51d0d4f138))

### [0.8.2](https://github.com/apotdevin/thunderhub/compare/v0.8.1...v0.8.2) (2020-06-23)


### Improvements

* 🔧 add more currencies ([dddf895](https://github.com/apotdevin/thunderhub/commit/dddf895f04b162b0fb5b2185e4765669a1d45c00))

### [0.8.1](https://github.com/apotdevin/thunderhub/compare/v0.8.0...v0.8.1) (2020-06-21)


### Bug Fixes

* 🐛 handle probe error ([a4a5902](https://github.com/apotdevin/thunderhub/commit/a4a5902dd20096005eb0d9c44ed42af2ed932bf8))

## [0.8.0](https://github.com/apotdevin/thunderhub/compare/v0.7.10...v0.8.0) (2020-06-20)


### Features

* ✨ advanced rebalance ([#71](https://github.com/apotdevin/thunderhub/issues/71)) ([f1b0fa5](https://github.com/apotdevin/thunderhub/commit/f1b0fa52a0ae2552ba864cf4bf0cba0a5f7d34ea))


### Bug Fixes

* 🐛 authentication error throw ([ce17743](https://github.com/apotdevin/thunderhub/commit/ce17743eb8d714b1656b96898d68f5ad9ef5b517))

### [0.7.10](https://github.com/apotdevin/thunderhub/compare/v0.7.9...v0.7.10) (2020-06-12)


### Bug Fixes

* 🐛 correct hop public key ([64e8f96](https://github.com/apotdevin/thunderhub/commit/64e8f96da449c00f8660e56146a09f0b77a97bdd))

### [0.7.9](https://github.com/apotdevin/thunderhub/compare/v0.7.8...v0.7.9) (2020-06-11)


### Bug Fixes

* 🐛 show all open chats ([79fde11](https://github.com/apotdevin/thunderhub/commit/79fde1120d565490a35709bf586528faa3ced6ba))


### Improvements

* 🔧 sso auth improvements ([7d5133a](https://github.com/apotdevin/thunderhub/commit/7d5133a39b54a6a01b522e544ae386360a30b6ca))

### [0.7.8](https://github.com/apotdevin/thunderhub/compare/v0.7.7...v0.7.8) (2020-06-10)


### Features

* ✨ more privacy configs ([c536981](https://github.com/apotdevin/thunderhub/commit/c536981c282918d75de24a7a1ba42232aaca29b4))
* ✨ value server accounts ([6535f06](https://github.com/apotdevin/thunderhub/commit/6535f06202bc9ac0b41b4f674ab71384d1f38020))
* details view ([d6f9e51](https://github.com/apotdevin/thunderhub/commit/d6f9e51ed0124ce34edd6e228d962ad313637586))


### Bug Fixes

* 🐛 correct partner fees ([e68894c](https://github.com/apotdevin/thunderhub/commit/e68894c8ca35f7b76a8e900ae8ab715c07e4cac0))


### Improvements

* 🔧 remove qr login ([47ee9c0](https://github.com/apotdevin/thunderhub/commit/47ee9c01274ca423da946f513375c6075f0af58b))

### [0.7.7](https://github.com/apotdevin/thunderhub/compare/v0.7.6...v0.7.7) (2020-06-10)


### Bug Fixes

* 🐛 remove null pointer ([9039868](https://github.com/apotdevin/thunderhub/commit/9039868dc7036d2453ee725b10d5560c9b051582))

### [0.7.6](https://github.com/apotdevin/thunderhub/compare/v0.7.5...v0.7.6) (2020-06-10)


### Bug Fixes

* 🐛 ignore verify error ([e121082](https://github.com/apotdevin/thunderhub/commit/e1210820cd5ef5243a10fe957e1140ee025e2ce5))

### [0.7.5](https://github.com/apotdevin/thunderhub/compare/v0.7.4...v0.7.5) (2020-06-09)


### Bug Fixes

* 🐛 admin check ([4852892](https://github.com/apotdevin/thunderhub/commit/48528920819fe1435d92de0772909a35bc55fc18))


### Improvements

* 🔧 update dependencies ([596d541](https://github.com/apotdevin/thunderhub/commit/596d541935aab20040861c247315c276b9d99a42))

### [0.7.4](https://github.com/apotdevin/thunderhub/compare/v0.7.3...v0.7.4) (2020-06-07)


### Features

* ✨ bake macaroons ([8c9607d](https://github.com/apotdevin/thunderhub/commit/8c9607d1e416e5c6ef057533b1e32349634c9a33))


### Improvements

* 🔧 home button optional on header ([db91699](https://github.com/apotdevin/thunderhub/commit/db91699df36ba5b0e732b090a42b8b418d488da4))
* 🔧 remove anys ([786d88f](https://github.com/apotdevin/thunderhub/commit/786d88f4149b4a793027de28d838b9036aabfdcd))

### [0.7.3](https://github.com/apotdevin/thunderhub/compare/v0.7.2...v0.7.3) (2020-06-07)


### Bug Fixes

* 🐛 type bugs ([287762c](https://github.com/apotdevin/thunderhub/commit/287762cbe49667331a67f943954aa090d3d549fe))

### [0.7.2](https://github.com/apotdevin/thunderhub/compare/v0.7.1...v0.7.2) (2020-06-06)


### Features

* ✨ probe route ([#63](https://github.com/apotdevin/thunderhub/issues/63)) ([91628db](https://github.com/apotdevin/thunderhub/commit/91628dbc5cc42090a65b9a18dc01a137c202fd9a))


### Bug Fixes

* fetch upstream before comparing ([#61](https://github.com/apotdevin/thunderhub/issues/61)) ([358dc37](https://github.com/apotdevin/thunderhub/commit/358dc3760ac1fee6a27f2dab2dc6047c27204539))

### [0.7.1](https://github.com/apotdevin/thunderhub/compare/v0.7.0...v0.7.1) (2020-06-06)


### Bug Fixes

* 🐛 partner fees in channel view ([6981b94](https://github.com/apotdevin/thunderhub/commit/6981b9453400b2afdd723c430217a25e47c2fea2))


### Improvements

* 🔧 change fee rate units ([33aa158](https://github.com/apotdevin/thunderhub/commit/33aa158f6b7c307f438485517d234c0a5609ea7e))
* 🔧 stat changes ([dff30e2](https://github.com/apotdevin/thunderhub/commit/dff30e21988697282f8248e3e0f15ce86344740a))

## [0.7.0](https://github.com/apotdevin/thunderhub/compare/v0.6.13...v0.7.0) (2020-06-05)


### Features

* ✨ stats view ([#54](https://github.com/apotdevin/thunderhub/issues/54)) ([009195c](https://github.com/apotdevin/thunderhub/commit/009195c86f8e377a5679f2d4c875f230086c1bc7))


### Bug Fixes

* 🐛 fee unit display and node info ([63611d4](https://github.com/apotdevin/thunderhub/commit/63611d415f0ea4c71a865f67d34d4424ed93c641))


### Improvements

* 🔧 change fetch default ([20197c2](https://github.com/apotdevin/thunderhub/commit/20197c221b96eaf27379b3794b571021033078db))

### [0.6.13](https://github.com/apotdevin/thunderhub/compare/v0.6.12...v0.6.13) (2020-05-31)


### Bug Fixes

* 🐛 remove header query ([a05d1d7](https://github.com/apotdevin/thunderhub/commit/a05d1d7c831aa0a739e83c480b246dd53e7a5729))

### [0.6.12](https://github.com/apotdevin/thunderhub/compare/v0.6.11...v0.6.12) (2020-05-31)


### Improvements

* 🔧 update deps ([9163f50](https://github.com/apotdevin/thunderhub/commit/9163f503d01a1cbf4d80fbba204b03cd3b0ee5f7))

### [0.6.11](https://github.com/apotdevin/thunderhub/compare/v0.6.10...v0.6.11) (2020-05-31)


### Bug Fixes

* 🐛 missing var ([b4ed3d7](https://github.com/apotdevin/thunderhub/commit/b4ed3d7334a2d07a889550143e7bfaf45b658548))

### [0.6.10](https://github.com/apotdevin/thunderhub/compare/v0.6.9...v0.6.10) (2020-05-31)


### Features

* ✨ support button and fixes ([#51](https://github.com/apotdevin/thunderhub/issues/51)) ([f65acbf](https://github.com/apotdevin/thunderhub/commit/f65acbffa11b3e46d24b61f1c682aea4bcef9cc0))

### [0.6.9](https://github.com/apotdevin/thunderhub/compare/v0.6.8...v0.6.9) (2020-05-30)


### Bug Fixes

* 🐛 fee unit ([c7cfdfa](https://github.com/apotdevin/thunderhub/commit/c7cfdfacca83bd81f7e2461f7e3a59c2e2daa6c7))


### Improvements

* 🔧 more bar types in channel view ([9c657a4](https://github.com/apotdevin/thunderhub/commit/9c657a416af730c502ca62f3f97600b1f4d1c555))

### [0.6.8](https://github.com/apotdevin/thunderhub/compare/v0.6.7...v0.6.8) (2020-05-26)


### Improvements

* 🔧 remove storybook and update deps ([c838056](https://github.com/apotdevin/thunderhub/commit/c838056551dfcb7cc8c2d0d5cb68e39ab240a904))

### [0.6.7](https://github.com/apotdevin/thunderhub/compare/v0.6.6...v0.6.7) (2020-05-26)


### Bug Fixes

* 🐛 correct auth ([4c679d0](https://github.com/apotdevin/thunderhub/commit/4c679d083aa90207ccccf99c59d7f2d37ca2cd5d))

### [0.6.6](https://github.com/apotdevin/thunderhub/compare/v0.6.5...v0.6.6) (2020-05-25)


### Bug Fixes

* 🐛 correct fee unit ([ca9a2cf](https://github.com/apotdevin/thunderhub/commit/ca9a2cfceef83aad855fd1d8b0304a080b9a72ae))
* 🐛 reset send message mutation ([60ad4b3](https://github.com/apotdevin/thunderhub/commit/60ad4b3bef8b2d672c036c3f69afbbc6b0accce8))

### [0.6.5](https://github.com/apotdevin/thunderhub/compare/v0.6.4...v0.6.5) (2020-05-23)


### Features

* ✨ channel ui manager ([35cf8db](https://github.com/apotdevin/thunderhub/commit/35cf8db27f5fe6bfb8a6be9b2a5eeb0753ebf248))

### [0.6.4](https://github.com/apotdevin/thunderhub/compare/v0.6.3...v0.6.4) (2020-05-23)


### Bug Fixes

* 🐛 channels with unfound nodes ([077e20d](https://github.com/apotdevin/thunderhub/commit/077e20d7dabf05b045d6a85f51c5b2d73cdf30ba))

### [0.6.3](https://github.com/apotdevin/thunderhub/compare/v0.6.2...v0.6.3) (2020-05-23)


### Features

* ✨ style changes ([#48](https://github.com/apotdevin/thunderhub/issues/48)) ([c2d2dc8](https://github.com/apotdevin/thunderhub/commit/c2d2dc8e36065633541c4f1454b089735cd25936))


### Bug Fixes

* 🐛 get sso without cert ([57e7fb8](https://github.com/apotdevin/thunderhub/commit/57e7fb86beb4baa0f49a3e0e4cf8123017476645))
* 🐛 logger format ([7d7ef56](https://github.com/apotdevin/thunderhub/commit/7d7ef5697f02c3db331189cec3c8b73eafbb1068))


### Improvements

* 🔧 improve logging ([414c20f](https://github.com/apotdevin/thunderhub/commit/414c20f053f12db4ebdb9e4b01dc9100644054b8))

### [0.6.2](https://github.com/apotdevin/thunderhub/compare/v0.6.1...v0.6.2) (2020-05-21)


### Bug Fixes

* 🐛 channel time offline ([c380485](https://github.com/apotdevin/thunderhub/commit/c3804851cf84da9a84c32f502e240d16d8a8f76b))


### Improvements

* 🔧 remove cors ([bd91df5](https://github.com/apotdevin/thunderhub/commit/bd91df5f009cbcbdd15a135099b8eee9976bf9e2))

### [0.6.1](https://github.com/apotdevin/thunderhub/compare/v0.6.4...v0.6.1) (2020-05-21)


### Bug Fixes

* 🐛 auth type ([2797e6e](https://github.com/apotdevin/thunderhub/commit/2797e6edf3d16c264736c43dc6a853a784d235cd))
* 🐛 logging and types ([4c74ed1](https://github.com/apotdevin/thunderhub/commit/4c74ed1536db9e91b9e27cc44c051fbd3b33df1e))
* catching getChannel callback error ([#46](https://github.com/apotdevin/thunderhub/issues/46)) ([caefd02](https://github.com/apotdevin/thunderhub/commit/caefd02234271bdeac5d2482064c3ae194688b0c))
* changed baseFee from Int to Float ([#43](https://github.com/apotdevin/thunderhub/issues/43)) ([9a1fb63](https://github.com/apotdevin/thunderhub/commit/9a1fb63641ff505252be9d6f8d4ae7ed1addab91))


### Improvements

* 🔧 add example env file ([0fb67c4](https://github.com/apotdevin/thunderhub/commit/0fb67c45b873a92aa4227c68ea90587d158ec64a))
* 🔧 conditional refresh cookie and logging ([43fedea](https://github.com/apotdevin/thunderhub/commit/43fedeab6eefc592a24098f25c8dfeec966edbbf))
* 🔧 format seconds ([b23f8c2](https://github.com/apotdevin/thunderhub/commit/b23f8c2299343a1f6c1874d376694fc126f53cbf))
* 🔧 home input styling and bug fix ([a2bf90a](https://github.com/apotdevin/thunderhub/commit/a2bf90a4b2a5d55d42ae8681887340c1d18087d0))
* 🔧 parse channel times to seconds ([66a35fe](https://github.com/apotdevin/thunderhub/commit/66a35fed92a1a492cafe1b5f77b2f13dfa655d5d))
* 🔧 upgrade node and circleci filter changes ([f91f177](https://github.com/apotdevin/thunderhub/commit/f91f177b9d84fe1bfd760553134f3772805660b8))

## [0.6.0](https://github.com/apotdevin/thunderhub/compare/v0.5.6...v0.6.0) (2020-05-19)


### Features

* ✨ server authentication ([#38](https://github.com/apotdevin/thunderhub/issues/38)) ([9d73c30](https://github.com/apotdevin/thunderhub/commit/9d73c30fb487bf913d16a3438841277063e0d01d))


### Improvements

* 🔧 eslint sort rule ([0394209](https://github.com/apotdevin/thunderhub/commit/0394209b80cac55a264a0339d806d715172c6166))
* 🔧 improve login process ([2c9be0b](https://github.com/apotdevin/thunderhub/commit/2c9be0b829a3511c7f06b3e34dc5cb4b8f3c2b2a))

### [0.5.6](https://github.com/apotdevin/thunderhub/compare/v0.5.5...v0.5.6) (2020-05-13)


### Features

* ✨ privacy settings ([#37](https://github.com/apotdevin/thunderhub/issues/37)) ([3d29616](https://github.com/apotdevin/thunderhub/commit/3d2961630020cdfc6163a8059389130f09a38d9e))


### Bug Fixes

* 🐛 docker images ([85c6a28](https://github.com/apotdevin/thunderhub/commit/85c6a28ce5eb3426da61facb8d9709f9b5b63d9c))


### Improvements

* 🔧 add docker scripts ([ef5c2d1](https://github.com/apotdevin/thunderhub/commit/ef5c2d16f444b4aa0146498044a5828aa51eb6b9))
* 🔧 move api folder ([b4ac4f5](https://github.com/apotdevin/thunderhub/commit/b4ac4f504faa4d96426077511a41e9ea7896d2b0))
* 🔧 update deps ([69555ab](https://github.com/apotdevin/thunderhub/commit/69555abfff4190a91311e00430c64b44a9f7cdb0))

### [0.5.5](https://github.com/apotdevin/thunderhub/compare/v0.5.4...v0.5.5) (2020-05-07)


### Features

* multi arch ([#36](https://github.com/apotdevin/thunderhub/issues/36)) ([32ad0c3](https://github.com/apotdevin/thunderhub/commit/32ad0c3302cbb57538d30f6712cecb94d1429295))

### [0.5.4](https://github.com/apotdevin/thunderhub/compare/v0.5.3...v0.5.4) (2020-05-07)


### Bug Fixes

* 🐛 eslint plugins ([aa39ab5](https://github.com/apotdevin/thunderhub/commit/aa39ab54710fd9dc6737a1ce4a01d471ffe2825e))
* 🐛 linting ([dc0e5d7](https://github.com/apotdevin/thunderhub/commit/dc0e5d7cd690bc37e0f6176ae676f4ce3e810430))
* 🐛 type error ([816306f](https://github.com/apotdevin/thunderhub/commit/816306f2cd921be5aafa2ed59d9b22a5718899d4))

### [0.5.3](https://github.com/apotdevin/thunderhub/compare/v0.5.2...v0.5.3) (2020-05-06)


### Bug Fixes

* 🐛 lint script and dockerfile ([9d2cbd3](https://github.com/apotdevin/thunderhub/commit/9d2cbd39a605c940c3d12d1ef780fe28503a5a58))

### [0.5.2](https://github.com/apotdevin/thunderhub/compare/v0.5.1...v0.5.2) (2020-05-06)


### Features

* ✨ switch to eslint ([#35](https://github.com/apotdevin/thunderhub/issues/35)) ([933ead8](https://github.com/apotdevin/thunderhub/commit/933ead86e9bbfb6553e64d884c04a72ac0218ce9))

### [0.5.1](https://github.com/apotdevin/thunderhub/compare/v0.5.0...v0.5.1) (2020-05-03)


### Improvements

* 🔧 upgrade dependencies ([a2267e7](https://github.com/apotdevin/thunderhub/commit/a2267e7ae0bdcf9026eb3cbcb0a43871d3eb8b09))

## [0.5.0](https://github.com/apotdevin/thunderhub/compare/v0.4.1...v0.5.0) (2020-05-03)


### Features

* ✨ add wallet version query and view ([ac577b5](https://github.com/apotdevin/thunderhub/commit/ac577b54380adf489c50d2965d29d1c538cb7908))


### Improvements

* 🔧 lnd 10 support ([82296f3](https://github.com/apotdevin/thunderhub/commit/82296f3fbb7c883677dd07a5650c8d68b9684eaf))
* 🔧 remove logger param ([dc4f329](https://github.com/apotdevin/thunderhub/commit/dc4f329ed3bcf9c6c639a6777e42a1e13b29e712))

### [0.4.1](https://github.com/apotdevin/thunderhub/compare/v0.4.0...v0.4.1) (2020-05-01)


### Bug Fixes

* 🐛 account settings ([b081e13](https://github.com/apotdevin/thunderhub/commit/b081e13d23442018d8b161f2de142f8e4e93bad7))

## [0.4.0](https://github.com/apotdevin/thunderhub/compare/v0.3.10...v0.4.0) (2020-05-01)

### [0.3.10](https://github.com/apotdevin/thunderhub/compare/v0.3.9...v0.3.10) (2020-05-01)


### Features

* chat integration ([#34](https://github.com/apotdevin/thunderhub/issues/34)) ([24c5109](https://github.com/apotdevin/thunderhub/commit/24c5109a06952a74dcab846da17547e7aa7983ed))


### Bug Fixes

* enable channel force close ([457546e](https://github.com/apotdevin/thunderhub/commit/457546e6765ba0bc7359a5ba15d92dcf8ba1a053))


### Improvements

* show all channel tabs ([b8ea159](https://github.com/apotdevin/thunderhub/commit/b8ea1597a07860cf048c7c68ab0fb1a5cc32af13))

### [0.3.9](https://github.com/apotdevin/thunderhub/compare/v0.3.8...v0.3.9) (2020-04-22)


### Features

* new home ([#28](https://github.com/apotdevin/thunderhub/issues/28)) ([85581cc](https://github.com/apotdevin/thunderhub/commit/85581cc992bb0c243dc6df63ef099ba773f4d55f))

### [0.3.8](https://github.com/apotdevin/thunderhub/compare/v0.3.7...v0.3.8) (2020-04-20)


### Bug Fixes

* correct balances ([2a4e3a3](https://github.com/apotdevin/thunderhub/commit/2a4e3a3834bbce61756ee1111b9fa21cba004e3b))

### [0.3.7](https://github.com/apotdevin/thunderhub/compare/v0.3.6...v0.3.7) (2020-04-20)


### Features

* keysend integration ([#27](https://github.com/apotdevin/thunderhub/issues/27)) ([b4473c5](https://github.com/apotdevin/thunderhub/commit/b4473c50bd5856b4b1fd95426626085757006c77))

### [0.3.6](https://github.com/apotdevin/thunderhub/compare/v0.3.5...v0.3.6) (2020-04-17)


### Improvements

* improve login ux ([b9f63c1](https://github.com/apotdevin/thunderhub/commit/b9f63c15248238f4c6e311dca504fd50417ce876))

### [0.3.5](https://github.com/apotdevin/thunderhub/compare/v0.3.4...v0.3.5) (2020-04-16)


### Bug Fixes

* type adjustments ([4947c36](https://github.com/apotdevin/thunderhub/commit/4947c363ab11e0f3738720e16b19dec2101e2297))


### Improvements

* styling small bugs and refactors ([3b8f4aa](https://github.com/apotdevin/thunderhub/commit/3b8f4aad6100f436d99f8ba774d5a0e2fa626af0))

### [0.3.4](https://github.com/apotdevin/thunderhub/compare/v0.3.3...v0.3.4) (2020-04-16)


### Improvements

* codegen and types for apollo ([a10edec](https://github.com/apotdevin/thunderhub/commit/a10edec4fec75cbcd8c864f6b5ce05a7f7fb57fd))
* increase yarn timeout ([6016c1f](https://github.com/apotdevin/thunderhub/commit/6016c1f737a4a4adaea606e522cdf7ed05579f65))

### [0.3.3](https://github.com/apotdevin/thunderhub/compare/v0.3.2...v0.3.3) (2020-04-16)


### Bug Fixes

* change dockerfile ([cd313fb](https://github.com/apotdevin/thunderhub/commit/cd313fbae233007b448b461bf153d70b8761fc4f))
* remove file import ([294780a](https://github.com/apotdevin/thunderhub/commit/294780ab02b99e75c9a95fe393d4a0c5ab19c6f4))


### Improvements

* basepath fixes ([758281b](https://github.com/apotdevin/thunderhub/commit/758281b7bc5017aa09aae4aaebfaeee8314d2f6a))
* changes and config for ssr and nextjs ([#26](https://github.com/apotdevin/thunderhub/issues/26)) ([83d9b20](https://github.com/apotdevin/thunderhub/commit/83d9b202050e889d7ae9a80d516b6b76ee9faafb))

### [0.3.2](https://github.com/apotdevin/thunderhub/compare/v0.3.1...v0.3.2) (2020-04-14)


### Improvements

* add seo head and fix env ([7c900be](https://github.com/apotdevin/thunderhub/commit/7c900be4d09a775e2b46a2b1264785c0ae20d29e))
* disabled strong password and link fixes ([115266b](https://github.com/apotdevin/thunderhub/commit/115266b264b0b613dc4690e2bce690e344d570aa))
* fix envs and add base path ([00c7851](https://github.com/apotdevin/thunderhub/commit/00c78513ec3611a7a3bb39732abfa35abcffbbe6))

### [0.3.1](https://github.com/apotdevin/thunderhub/compare/v0.2.2...v0.3.1) (2020-04-13)


### Bug Fixes

* dockerfile and small changes ([6aebc91](https://github.com/apotdevin/thunderhub/commit/6aebc9190889fcc1c0eb82585e61be26518edd66))

## [0.3.0](https://github.com/apotdevin/thunderhub/compare/v0.2.2...v0.3.0) (2020-04-12)

### Feature

- switch to nextjs ([aa60d61](https://github.com/apotdevin/thunderhub/commit/aa60d618f9a2f0471fbea69f5ccb0e671c27c813))

## [0.2.2](https://github.com/apotdevin/thunderhub/compare/v0.2.1...v0.2.2) (2020-04-09)

### Bug Fixes

- allow insecure headers for hodlhodl ([ad91160](https://github.com/apotdevin/thunderhub/commit/ad911602568ea438037cb0afa619304838947183))
