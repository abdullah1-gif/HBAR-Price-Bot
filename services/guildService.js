const fs = require("fs");
const path = require("path");

const file = path.join(__dirname, "../database/guilds.json");

function getGuilds() {
    return JSON.parse(fs.readFileSync(file));
}

function saveGuilds(guilds) {
    fs.writeFileSync(file, JSON.stringify(guilds, null, 2));
}

function addGuild(guild) {

    const guilds = getGuilds();

    const exists = guilds.find(g => g.guildId === guild.guildId);

    if (exists) return;

    guilds.push(guild);

    saveGuilds(guilds);

}

module.exports = {
    getGuilds,
    addGuild
};