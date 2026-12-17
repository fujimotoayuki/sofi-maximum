# 22 SECの届出と株主（8-K、委任状、13G、13F、ETF、Form 144）

最終更新: 2026-12-17（JST、第3版で新規作成）。作成: Grok Bot。数字はすべて出典URLと日付つき。取得日は特記なければ2026-12-17（JST）。

元データ: SEC EDGARの提出一覧 https://data.sec.gov/submissions/CIK0001818874.json （2026-12-17取得）。各書類のURLは https://www.sec.gov/Archives/edgar/data/1818874/<受付番号>/<ファイル名> 。

## 1. 2026年の提出件数（2026-01-01〜2026-12-16、提出者がSoFi宛てのもの）
| 種類 | 件数 | メモ |
|---|---|---|
| Form 4（インサイダー売買） | 81 | 生データは _form4_2026.json |
| Form 144（売却予定の届出） | 37 | 直近: 2026-12-15付けで役員5人が計142,390株（約$1.74M）の売却予定を届出（EDGAR。Pinto 12,208、Rishel 43,019、Schuppenhauer 3,411、Keough 68,049、Lavet 15,703。すべて制限株の権利確定分。MarketBeatは4人・126,687株と集計）。例: CTO Jeremy Rishel 43,019株、Schuppenhauer 3,411株（一部は納税用）（StockTitan） |

- **2026-12-16 Form 4（8件、RSU権利確定＋納税控除）**: CEO Anthony Noto（12/8 ESPPで1,517.911株を$10.787で取得＋12/14 RSU 345,553株確定・納税控除186,428株@$12.74、保有12,436,979.911株）、CFO Christopher Lapointe（RSU 104,152株確定・納税控除58,980株@$12.74、保有1,915,462株）、ほかKeough・Rishel・Lavet・Pinto・Schuppenhauerの5名（12/15付Form 144と一致する納税売却@$12.222）および取締役Hele（RSU 1,323株確定）。**裁量による市場売却（Code S）は0件**（EDGAR 2026-12-16、https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001818874&type=4 ）。
| 8-K | 7 | 下の表 |
| 10-Q / 10-K | 3 / 1 | 10-K 2026-02-17、10-Q 05-07・08-06・11-05 |
| DEF 14A / DEFA14A / ARS | 1 / 2 / 1 | 委任状 2026-04-30 |
| Schedule 13G / 13G/A | 3 / 2 | 下の表 |
| S-3 / 424B | 2026年は新規なし | 既存のシェルS-3（登録番号333-289046、目論見書2025-07-29）を使って2025-12に増資 |

## 2. 8-Kの一覧（2026年）
| 提出日 | Item | 内容 |
|---|---|---|
| 01-05 | 8.01 | 2025-12-08の公募増資（1株$27.50、主幹事Goldman、BofA、Citi、Deutsche、Mizuho）で、引受団が**追加購入オプションを1/2に行使、1/5に完了**。**オプション込みの売出し合計は57,754,660株**（S-3 333-289046）。 https://www.sec.gov/Archives/edgar/data/1818874/000181887426000003/sofi-20260102.htm |
| 01-09 | 5.02 | 前GCのStephen Simcockが2025-12-31に退任、2026-01-05〜12-31は顧問（月$83,333.33＋COBRA補助） |
| 01-30 | 2.02 | Q4'25決算 |
| 04-29 | 2.02 | Q1'26決算 |
| 06-18 | 5.07 | 株主総会（6/17）の結果。取締役10人全員選任。**Tom Hutton（会長）は反対6,995万票と突出**（他は460万〜960万）。Say-on-Pay 賛成3.68億／反対2,049万。Deloitteの再任 賛成7.87億。ブローカー非投票は各候補4.106億 |
| 07-29 | 2.02 | Q2'26決算 |
| 10-27 | 2.02 | Q3'26決算 |
- 2026-12-11のDEFA14A: **Retail Voting Program**（個人株主が "取締役会の推奨どおりに投票する" という常設の指示を出せる仕組み。争いのある取締役選任などは除く）の案内メール・書面・サイトの見本。

## 3. 役員報酬（DEF 14A、2026-04-30、2025年度）
| 氏名・役職 | 給与 | 株式報酬 | 現金賞与 | その他 | 合計 |
|---|---|---|---|---|---|
| Anthony Noto（CEO） | $1,000,000 | $25,308,941 | $2,760,000 | $1,206,792 | **$30,275,733** |
| Christopher Lapointe（CFO） | 500,000 | 5,812,804 | 666,000 | — | 6,978,804 |
| Kelli Keough（EVP、Spend/Invest/Protect/Save） | 500,000 | 3,321,616 | 600,000 | — | 4,421,616 |
| Arun Pinto（CRO） | 500,000 | 2,906,402 | 642,000 | — | 4,048,402 |
| Jeremy Rishel（CTO） | 500,000 | 4,567,210 | 618,000 | — | 5,685,210 |
| Derek White（元Galileo CEO） | 380,769 | 4,152,021 | — | 15,375 | 4,548,165 |
- Notoの推移: 2023年 $18.26M → 2024年 $28.07M → 2025年 $30.28M。最高達成時のPSUの付与日価値は$25.75M。
- **CEOと従業員の報酬比は248倍**（従業員の中央値$122,109、サウスカロライナ州勤務。従業員数6,112人、2025-12-31）。
- 基本給は2024年から据え置き。年次賞与は財務3指標＋業務1指標で決まる。
- 出典: https://www.sec.gov/Archives/edgar/data/1818874/000181887426000032/sofi-20260430.htm （DEF 14A）

## 4. 5%超の大株主の届出（Schedule 13G、2026年）
| 提出日 | 届出者 | 基準日 | 株数 | 比率 |
|---|---|---|---|---|
| 01-21 | JPMorgan Chase & Co. | 2025-12-31 | 64,981,867 | 5.1% |
| 02-04 | JPMorgan Chase & Co.（13G/A） | 2026-01-30 | 47,207,186 | **3.7%（5%割れ）** |
| 03-27 | The Vanguard Group（13G/A No.3） | 2026-03-13 | 0 | 0%（2026-01-12のVanguardの組織再編で、保有はVanguard Capital Management などに移った） |
| 04-27 | BlackRock, Inc. | 2026-03-31 | 64,797,945 | 5.1% |
| 04-30 | Vanguard Capital Management | 2026-03-31 | 68,207,763 | 5.34% |

## 5. 13Fの上位保有者（2026-09-30時点、InsiderSet集計）
- 集計: **906機関、報告額合計$9.94B**。新規33、全売却1（InsiderSet。https://www.insiderset.com/stocks/SOFI/institutional-ownership ）。別の集計では915機関が発行済み株の49.96%（Business Quant、2026-12-12）、919機関・6.48億株（19を参照）。集計元によって差がある。
| 順位 | 機関 | 株数 | 報告額（9/30） | ポートフォリオ比 |
|---|---|---|---|---|
| 1 | Blackrock, Inc. | 72,921,290 | $1,146,322,676 | 0.02% |
| 2 | Vanguard Capital Management Llc | 57,923,122 | $910,551,478 | 0.02% |
| 3 | Vanguard Portfolio Management Llc | 49,734,348 | $781,823,951 | 0.04% |
| 4 | Ubs Group Ag | 29,790,740 | $468,310,432 | 0.08% |
| 5 | Goldman Sachs Group Inc | 29,768,158 | $467,955,447 | 0.05% |
| 6 | State Street Corp | 28,891,396 | $454,172,745 | 0.01% |
| 7 | Morgan Stanley | 26,205,439 | $411,949,544 | 0.02% |
| 8 | Geode Capital Management, Llc | 23,080,758 | $361,743,710 | 0.02% |
| 9 | D. E. Shaw & Co., Inc. | 20,570,879 | $323,374,218 | 0.20% |
| 10 | Dimensional Fund Advisors Lp | 9,999,347 | $157,209,424 | 0.03% |
| 11 | Bank Of America Corp | 9,998,217 | $157,171,980 | 0.01% |
| 12 | Marshall Wace, Llp | 9,632,455 | $151,422,193 | 0.14% |
| 13 | Millennium Management Llc | 8,469,924 | $133,147,205 | 0.10% |
| 14 | Voloridge Investment Management, Llc | 8,273,035 | $130,052,110 | 0.59% |
| 15 | Vanguard Fiduciary Trust Co | 8,220,278 | $129,222,770 | 0.03% |
| 16 | Northern Trust Corp | 7,763,320 | $122,039,391 | 0.01% |
| 17 | Citigroup Inc | 7,144,542 | $112,312,200 | 0.05% |
| 18 | Susquehanna International Group, Llp | 6,677,320 | $104,967,470 | 0.10% |
| 19 | Charles Schwab Investment Management Inc | 6,634,380 | $104,292,453 | 0.01% |
| 20 | Wells Fargo & Company/Mn | 5,790,757 | $91,030,704 | 0.02% |
| 21 | Harvest Portfolios Group Inc. | 5,654,398 | $88,887,137 | 1.12% |
| 22 | Sumitomo Mitsui Trust Group, Inc. | 5,647,053 | $88,771,673 | 0.05% |
| 23 | Healthcare Of Ontario Pension Plan Trust Fund | 5,593,763 | $87,933,954 | 0.14% |
| 24 | Royal Bank Of Canada | 4,754,654 | $85,252,000 | 0.01% |
| 25 | Mitsubishi Ufj Asset Management Co., Ltd. | 5,277,509 | $82,962,441 | 0.04% |
- 上位10機関で発行済み株の約24.5%（stockanalysis系の集計、2026-12-16の検索結果）。
- 日本勢: **三井住友トラスト 564.7万株**、**三菱UFJアセットマネジメント 527.8万株**。

## 6. ETFの保有（2026年12月）
- **161本の米国ETF**がSOFIを保有。平均の組入比率0.27%。最大保有額はVTI（約$540.77M、ファンドの0.03%）。組入比率が最大の分散型ETFはSTBQ（Amplify Stablecoin Technology、3.69%）、FINX 3.39%、BUZZ 2.82%、NUMG 1.81%。単一銘柄型のSOFA 6.05%（Snowball Analytics https://snowball-analytics.com/tools/etf-exposure/sofi ）。
- SoFi自身が運用するETF: **THTA（SoFi Enhanced Yield ETF）** 12月の分配$0.13102（年率10.00%、30日SEC利回り3.72%）、**SFYI（SoFi Social 50 Income ETF）** 11月の分配$0.47454（年率2.00%）（StockTitan https://www.stocktitan.net/news/SOFI/ ）。
