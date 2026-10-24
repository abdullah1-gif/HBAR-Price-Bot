let previousPrice = null;
let previousNickname = null;

async function updateNickname(client, coin, price) {
  try {
    const nickname = `${coin.symbol} $${price.toFixed(coin.decimals)}`;

    if (nickname === previousNickname) {
      console.log("Nickname unchanged.");
      return;
    }

    previousNickname = nickname;
    previousPrice = price;

    for (const guild of client.guilds.cache.values()) {
      try {
        const me = guild.members.me;

        if (!me) {
          console.log(`Bot member not found in ${guild.name}`);
          continue;
        }

        await me.setNickname(nickname);

        console.log(`${guild.name} -> ${nickname}`);
      } catch (error) {
        console.error(
          `Failed to update nickname in ${guild.name}:`,
          error.message
        );
      }
    }
  } catch (error) {
    console.error("Nickname Update Error:", error.message);
  }
}

module.exports = {
  updateNickname,
};