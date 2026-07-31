let previousPrice = null;
let previousNickname = null;

async function updateNickname(client, coin, price) {
  try {
    let emoji = "⚪";

    if (previousPrice !== null) {
      if (price > previousPrice) {
        emoji = "🟢";
      } else if (price < previousPrice) {
        emoji = "🔴";
      }
    }

    previousPrice = price;

    const nickname = `${emoji} ${coin.symbol} $${price.toFixed(coin.decimals)}`;

    // Skip if nickname hasn't changed
    if (nickname === previousNickname) {
      console.log("⏭ Nickname unchanged.");
      return;
    }

    previousNickname = nickname;

    for (const guild of client.guilds.cache.values()) {
      const me = guild.members.me;

      if (!me) continue;

      await me.setNickname(nickname);

      console.log(`✅ ${guild.name} → ${nickname}`);
    }
  } catch (error) {
    console.error("Nickname Update Error:", error.message);
  }
}

module.exports = {
  updateNickname,
};