const axios = require("axios");

let lastPrice = null;

// CoinGecko
async function getCoinGeckoPrice(coinId) {
  const url = `https://api.coingecko.com/api/v3/simple/price?ids=${coinId}&vs_currencies=usd`;

  const { data } = await axios.get(url, {
    timeout: 5000,
  });

  if (!data[coinId]) return null;

  return data[coinId].usd;
}

// Binance
async function getBinancePrice(symbol) {
  const url = `https://api.binance.com/api/v3/ticker/price?symbol=${symbol}`;

  const { data } = await axios.get(url, {
    timeout: 5000,
  });

  return Number(data.price);
}

// Main Function
async function getCoinPrice(coin) {
  try {
    const price = await getCoinGeckoPrice(coin.id);

    lastPrice = price;

    console.log("✅ CoinGecko");

    return price;
  } catch (err) {
    console.log("⚠ CoinGecko Failed");

    try {
      const price = await getBinancePrice(coin.binanceSymbol);

      lastPrice = price;

      console.log("✅ Binance");

      return price;
    } catch (err) {
      console.log("⚠ Binance Failed");

      if (lastPrice !== null) {
        console.log("🟡 Using Cached Price");
        return lastPrice;
      }

      return null;
    }
  }
}

module.exports = {
  getCoinPrice,
};