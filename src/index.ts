import { Client } from "discord.js";
import { config } from "./config.js";

const client = new Client({
	intents: [],
});

client.login(config.DISCORD_TOKEN);
