require("dotenv").config();
require("./server");

const { Client, GatewayIntentBits } = require("discord.js");

const config = require("./config/config");
const { getCoinPrice } = require("./services/priceService");
const { updateNickname } = require("./services/nicknameService");

const client = new Client({
  intents: [GatewayIntentBits.Guilds],
});

client.once("ready", async () => {
  console.log("=================================");
  console.log(`✅ Logged in as ${client.user.tag}`);
  console.log(`🆔 Bot ID: ${client.user.id}`);
  console.log("🚀 HBAR Price Bot is Online!");
  console.log("=================================");

  async function updatePrice() {
    try {
      // Get HBAR price
      const price = await getCoinPrice(config.COINS.HBAR);

      if (!price) {
        console.log("❌ Failed to fetch HBAR price.");
        return;
      }

      const now = new Date().toLocaleTimeString();

console.log(
  `[${now}] 💰 ${config.COINS.HBAR.symbol}: $${price.toFixed(
    config.COINS.HBAR.decimals
  )}`
);

      // Update bot nickname
      await updateNickname(client, config.COINS.HBAR, price);
    } catch (error) {
      console.error("Update Error:", error.message);
    }
  }

  // Run immediately when bot starts
  await updatePrice();

  // Run every configured interval
  setInterval(updatePrice, config.PRICE_UPDATE_INTERVAL);
});

client.login(process.env.BOT_TOKEN);