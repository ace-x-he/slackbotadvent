import { App } from "@slack/bolt";
import { config } from "dotenv";
config();

const app = new App({
  token: process.env.SLACK_BOT_TOKEN!,
  signingSecret: process.env.SLACK_SIGNING_SECRET!
});
(async () => {
app.event('member_joined_channel', async ({ event, say }) => {
    if (event.channel === process.env.CHANNEL_ID)
        await say('why are you here, talk to <@U0B81H8SQVC>');
});
app.command('/table-flip', async ({ command, ack, say }) => {
    await ack();
    if (command.channel_id === process.env.CHANNEL_ID)
        await say('done');
});
app.message(':pensive-wobble:', async ({ message, say }) => {
    if (message.channel === process.env.CHANNEL_ID)
        await say(':blunder-67:');
});
await app.start(process.env.PORT || 3000);
app.logger.info('Bot started');
})();