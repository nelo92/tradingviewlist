export const LIST_DEFAULT_NAME = "DEFAULT";

export const TRADINGVIEW_SYMBOL_LINK = 'https://fr.tradingview.com/chart/?symbol=';
export const TRADINGVIEW_SYMBOL_LINK_SEP = ":";
export const TRADINGVIEW_EXCHANGE_BINANCE = 'BINANCE';

// https://fr.tradingview.com/chart/?symbol=BINANCE:BTCUSDT
// https://fr.tradingview.com/chart/?symbol=BINANCE%3ABTCUSDT

export const PRICE_NOT_AVAILABLE = 'n/a';

export const BINANCE_API = 'https://api.binance.com/api/v3/ticker/price?symbol=';

export const BYBIT_API = 'https://api.bybit.com/v5/market/tickers?category=spot&symbol=';

export const YAHOO_API = 'https://query1.finance.yahoo.com/v8/finance/chart/';

// API tradingview exemple :
// https://api.binance.com/api/v3/ticker/price?symbol=BTCUSDT
// {
//   "symbol": "BTCUSDT",
//   "price": "107234.52000000"
// }

// API BYBIT
//api.bybit.com/v5/market/tickers?category=spot&symbol=BTCUSDT
// {
//   "retCode": 0,
//   "retMsg": "OK",
//   "result": {
//     "category": "spot",
//     "list": [
//       {
//         "symbol": "BTCUSDT",
// ...
//         "lastPrice": "60503.1",
// ...
// }

// API YAHHOO
// https://query1.finance.yahoo.com/v8/finance/chart/NVDA

// {
//   "chart": {
//     "result": [
//       {
//         "meta": {
//           "currency": "USD",
//           "symbol": "NVDA",
// ...
//           "regularMarketPrice": 192.53,
// ...
