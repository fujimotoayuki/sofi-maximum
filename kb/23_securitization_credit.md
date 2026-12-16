# 23 信用の質の長期推移と証券化（ABS）

最終更新: 2026-12-17（JST、第3版で新規作成）。作成: Grok Bot。数字はすべて出典URLと日付つき。取得日は特記なければ2026-12-17（JST）。

## 1. 個人ローンの償却率（年率）— 2024年より前の空白を埋めた
SoFiの個人ローンは公正価値（FV）で保有。下の数字は10-Q／10-Kの "annualized ratio of net charge-offs to average loans outstanding" または "Annualized net charge-off rates on personal loans"。
| 期間 | 個人ローン | 学生ローン | クレジットカード | FVモデルの想定デフォルト率（個人／学生） | 出典 |
|---|---|---|---|---|---|
| 2020年通期 | 2.29% | 0.09% | — | — | 10-K FY2022（比較表） |
| 2021年通期 | 0.99% | 0.32% | — | — | 同上 |
| Q1'21 | 1.69% | 0.33% | — | — | 10-Q Q1'22（比較） |
| Q2'21 | 1.20% | 0.22% | — | — | 10-Q Q2'22（比較） |
| Q3'21 | 0.60% | 0.35% | — | — | 10-Q Q3'22（比較） |
| Q1'22 | 1.04% | 0.27% | 8.74% | — | https://www.sec.gov/Archives/edgar/data/1818874/000181887422000071/sofi-20220331.htm |
| Q2'22 | 1.25% | 0.28% | 11.39% | — | https://www.sec.gov/Archives/edgar/data/1818874/000181887422000185/sofi-20220630.htm |
| Q3'22 | 1.95% | 0.33% | 11.25% | — | https://www.sec.gov/Archives/edgar/data/1818874/000181887422000241/sofi-20220930.htm |
| 2022年通期 | 1.86%（償却額$88.5M、平均残高$4.77B） | 0.31% | — | — | https://www.sec.gov/Archives/edgar/data/1818874/000181887423000018/sofi-20221231.htm |
| Q1'23 | 2.97% | 0.34% | — | 4.6% ／ 0.4% | https://www.sec.gov/Archives/edgar/data/1818874/000181887423000095/sofi-20230331.htm |
| Q2'23 | 2.94% | 0.42% | — | 4.6% ／ 0.5% | https://www.sec.gov/Archives/edgar/data/1818874/000181887423000144/sofi-20230630.htm |
| Q3'23 | 3.44% | 0.38% | — | 4.6% ／ 0.5% | https://www.sec.gov/Archives/edgar/data/1818874/000181887423000173/sofi-20230930.htm |
| Q4'23 | 3.98% | 0.59% | — | 4.76% ／ 0.61% | https://www.sec.gov/Archives/edgar/data/1818874/000181887424000026/sofi-20231231.htm |
| Q1'24 | 3.5% | — | — | 4.8%（個人） | https://www.sec.gov/Archives/edgar/data/1818874/000181887424000121/sofi-20240331.htm |
| Q1'26 | 延滞ローン売却を含めて3.03%（前期比+23bp） | — | — | — | Q1電話会議（Fool） |
| Q3'26 | **延滞ローン売却の影響を除いた推計で3.4%**（前年比-80bp、前期比-30bp）。90日延滞率0.42% | 0.63% | — | — | Q3公式書き起こし |
- Q4'22は四半期の比率が見つからなかった（通期の償却額$88.5Mから9か月分$42.4Mを引くと、Q4の償却額は約$46.1Mと計算できる。比率は未計算）。
- **読み方**: 2021年（コロナ給付の時期）の0.6〜1.7%から、2023年末の約4%まで上がり、その後3%台で安定。2024年Q2以降の数字は18_earnings_archive.mdと_quarterly_metrics.csv。
- Muddy Watersは "延滞ローンの売却で償却率を低く見せている、実質6.1%" と主張（28を参照）。SoFiは2026年に延滞ローン売却を "含む" 数字と "除く" 推計の両方を出すようになった。

## 2. FVマーク（帳簿価格の元本比）の推移
| 時点 | 個人ローン | 学生ローン | 住宅ローン | 出典 |
|---|---|---|---|---|
| 2025年（MWが引用） | 106.4 | — | — | MWレポート 2026-03-17 |
| Q1'26 | 105.4%（-27bp） | 105.2%（-40bp） | — | Fool Q1書き起こし |
| Q2'26 | 104.7%（-71bp） | （書き起こしは "14.4%" と誤記。前期比-85bp） | — | 公式Q2書き起こし |
| Q3'26 | **103.3%（約-140bp）** | **101.9%（約-240bp）** | 101.5%（約-330bp） | 公式Q3書き起こし |
- Q3は "higher discount rate" が主因で、FVマークの影響は**$800M超のマイナス、ヘッジ益でほぼ相殺**。

## 3. 証券化（SCLP = SoFi Consumer Loan Program、無担保の個人ローンABS）2026年
| 案件 | 時期 | 規模・構造 | 格付け | 出典 |
|---|---|---|---|---|
| SCLP 2026-1 | Fitchのプレセール 2026-01-13 | 裁量型（discrete）の案件 | Fitch（＋Morningstar DBRS、19を参照） | https://www.fitchratings.com/research/structured-finance/sofi-consumer-loan-program-2026-1-trust-us-abs-13-01-2026 |
| SCLP 2026-2 | Fitchが格付け 2026-05-07（URLの日付表記は日-月-年） | — | クラスA AAA(sf)〜C A(sf)（S&Pの比較表） | https://www.fitchratings.com/research/structured-finance/fitch-rates-sofi-consumer-loan-program-2026-2-trust-07-05-2026 |
| SCLP 2026-3 | Fitchのプレセール 2026-06-17 | — | A AAA／B AA／C A（S&P比較表） | https://www.fitchratings.com/research/structured-finance/fitch-expects-to-rate-sofi-consumer-loan-program-2026-3-trust-presale-issued-17-06-2026 |
| **SCLP 2026-C** | S&Pのプレセール 2026-08-10、**クロージング2026-08-19** | 当初の貸付プール**約$500M**（統計カットオフ2026-07-19）。クラスA〜Eの5本（構成比68.6%／7.9%／7.3%／8.0%／4.3%）。劣後比率 A 27.60%、B 19.65%、C 12.35%、D 4.30%。当初OC 3.80%→目標8.05%、準備金0.48%。**S&Pの想定累積デフォルト率8.9%**。プールのローンは、SoFiから**forward flowで買った参加売り手（LPBの買い手）が保有していたもの**を含む | クラスA AAA(sf)／B AA(sf)／C A(sf)／E BB(sf)（予備。Dの格付けは今回の抜粋で未確認） | https://www.spglobal.com/ratings/en/regulatory/article/-/view/type/HTML/id/3608727 |
| **SCLP 2026-4** | 2026-09-23クロージング予定 | **$460M**。主幹事J.P. Morgan。借り手の所得が以前より高い | S&P、Fitch | Asset Securitization Report 2026-09-16 https://asreport.americanbanker.com/news/sofis-latest-consumer-loan-abs-raising-460-million-has-higher-earners |
- ポイント: **2026-Cは「SoFiのLPBで売ったローンを、買い手側の参加売り手がもう一度証券化する」構造**。MWが "LPBは偽装された借入。SoFiが5%のリスク保持を負っている" と主張したのはこの種の構造（28を参照）。SoFi Bankはスポンサー兼サービサー。
- 過去案件との比較（S&P表）: 2019〜2021年の案件はクラスAの劣後18〜22.5%。2026-Cは27.60%と厚い（OCが薄いぶん劣後で補う設計）。
- 毎月の延滞・損失（10-D）は今回も未取得。
