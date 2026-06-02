require('dotenv').config(); // 👈 This links your .env file to your code
const { Telegraf } = require('telegraf');

const BOT_TOKEN = process.env.BOT_TOKEN; 
const ADMIN_GROUP_ID = process.env.ADMIN_GROUP_ID;

// Quick sanity check to make sure your .env variables are loading
if (!BOT_TOKEN || !ADMIN_GROUP_ID) {
  console.error("❌ Error: BOT_TOKEN or ADMIN_GROUP_ID is missing in your .env file!");
  process.exit(1);
}

const bot = new Telegraf(BOT_TOKEN);
const ADMIN_GROUP_ID = -1003847184413;
// Welcome message
bot.start((ctx) => {
  if (ctx.chat.type !== 'private') return;
  ctx.reply("👋 Welcome! Send me your ideas, comments, or suggestions. Your identity will be kept 100% anonymous.");
});

// Handle incoming text suggestions
bot.on('text', async (ctx) => {
  if (ctx.chat.type !== 'private') return;

  try {
    // Re-route text to the admin group anonymously
    await ctx.telegram.sendMessage(
      ADMIN_GROUP_ID,
      `💡 **New Anonymous Suggestion:**\n\n${ctx.message.text}`,
      { parse_mode: 'Markdown' }
    );
    await ctx.reply("✨ Thank you! Your suggestion has been delivered anonymously to the admins.");
  } catch (error) {
    console.error("Failed to route suggestion:", error);
    await ctx.reply("❌ Something went wrong while delivering your message.");
  }
});

// Handle rich media (Photos/Voice notes) anonymously
bot.on(['photo', 'voice', 'video', 'document'], async (ctx) => {
  if (ctx.chat.type !== 'private') return;

  try {
    const mediaType = ctx.message.photo ? 'Photo' : ctx.message.voice ? 'Voice Note' : 'Media';
    await ctx.telegram.sendMessage(ADMIN_GROUP_ID, `📁 **New Anonymous ${mediaType}:**`);
    
    // Safely copies the media without revealing the sender
    await ctx.telegram.copyMessage(ADMIN_GROUP_ID, ctx.chat.id, ctx.message.message_id);
    await ctx.reply("✨ Your media file has been delivered anonymously.");
  } catch (error) {
    console.error("Failed to route media:", error);
    await ctx.reply("❌ Failed to deliver your media.");
  }
});

bot.launch().then(() => console.log('🚀 Anonymous Suggestion Bot is live!'));

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));