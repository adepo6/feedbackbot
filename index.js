
// const { Telegraf } = require('telegraf');

// // ==========================================
// // CONFIGURATION (Paste your real values here)
// // ==========================================


// // Safety check to ensure placeholders were replaced
// if (BOT_TOKEN.includes("YOUR_ACTUAL")) {
//   console.error("❌ Error: Please paste your real bot token inside the quotes on line 6!");
//   process.exit(1);
// }

// const bot = new Telegraf(BOT_TOKEN);

// // ==========================================
// // DEBUGGING MIDDLEWARE
// // ==========================================
// // This prints incoming activity directly to your terminal window
// bot.use(async (ctx, next) => {
//   if (ctx.message) {
//     console.log(`📥 [Incoming] Message from User ID ${ctx.from.id} in Chat Type: ${ctx.chat.type}`);
//   }
//   return next();
// });

// // ==========================================
// // BOT COMMANDS & LOGIC
// // ==========================================

// // Welcome message for users opening a Private Message (PM) with the bot
// bot.start((ctx) => {
//   if (ctx.chat.type !== 'private') return; // Guard clause: Ignore if typed in a public group
  
//   ctx.reply(
//     "👋 **ሰላም ዉድ የ AASTU choir አባላት እንኳን ወደ ሃሳብ መስጫ ሳጥን በደህና መጡ !**\n\n" +
//     "ሃሳባችሁብ በነጻነት መስጠት ወደምችሉበት ቦታ መጥታቿል  እንኳን ደስ አላቹ , ያላችሁን ማኒኛውንም ሃሳብ፣ አስተያየት፣ እንዲደርግ የሚትፈሊጉትንም ነገር እንዲሁም ቅሬታም ካላቹ በጌታ ፍቅር አስቀምጡልን እንወዳችኋለን"   +
//     "Your identity will be kept **100% anonymous**, and your message will be forwarded straight to the LEADERS",
//     { parse_mode: 'Markdown' }
//   );
// });

// // Handle incoming text suggestions
// bot.on('text', async (ctx) => {
//   if (ctx.chat.type !== 'private') return;

//   try {
//     // Send the anonymized message to the admin group
//     await ctx.telegram.sendMessage(
//       ADMIN_GROUP_ID,
//       `💡 **New Anonymous Suggestion:**\n\n${ctx.message.text}`,
//       { parse_mode: 'Markdown' }
//     );

//     // Confirm receipt to the user
//     await ctx.reply("✨ Thank you! Your suggestion has been delivered anonymously to choir leadres"
                      
//     );
//     console.log(`✅ Successfully routed text suggestion to admin group.`);
//   } catch (error) {
//     console.error("❌ Failed to route text suggestion:", error);
//     await ctx.reply("❌ Oops! Something went wrong while delivering your message. Please make sure the bot is added to the admin group.");
//   }
// });

// // Handle rich media suggestions (Photos, Voice notes, Videos, and Documents)
// bot.on(['photo', 'voice', 'video', 'document'], async (ctx) => {
//   if (ctx.chat.type !== 'private') return;

//   try {
//     // Identify the type of media for the admin notification
//     let mediaType = 'Media File';
//     if (ctx.message.photo) mediaType = 'Photo';
//     if (ctx.message.voice) mediaType = 'Voice Note';
//     if (ctx.message.video) mediaType = 'Video';
//     if (ctx.message.document) mediaType = 'Document';

//     // 1. Alert the admins that media has arrived
//     await ctx.telegram.sendMessage(
//       ADMIN_GROUP_ID, 
//       `📁 **New Anonymous ${mediaType} Received:**`, 
//       { parse_mode: 'Markdown' }
//     );
    
//     // 2. Clone and send the media without standard forwarding tags (keeps it anonymous)
//     await ctx.telegram.copyMessage(ADMIN_GROUP_ID, ctx.chat.id, ctx.message.message_id);
    
//     // 3. Confirm receipt to the user
//     await ctx.reply(`✨ Your ${mediaType.toLowerCase()} has been delivered anonymously.`);
//     console.log(`✅ Successfully routed ${mediaType.toLowerCase()} to admin group.`);
//   } catch (error) {
//     console.error("❌ Failed to route media suggestion:", error);
//     await ctx.reply("❌ Failed to deliver your media. The admin group settings might be restricting media files from bots.");
//   }
// });

// // ==========================================
// // BOT LAUNCH
// // ==========================================
// bot.launch()
//   .then(() => console.log('🚀 Anonymous Suggestion Bot is live and listening!'))
//   .catch((err) => console.error('❌ Failed to start the bot:', err));

// // Graceful stop processes for terminal termination
// process.once('SIGINT', () => bot.stop('SIGINT'));
// process.once('SIGTERM', () => bot.stop('SIGTERM'));




// require('dotenv').config(); // Automatically reads your .env file
// const { Telegraf } = require('telegraf');

// // Pull values safely from the environment vault
// const BOT_TOKEN = process.env.BOT_TOKEN; 
// const ADMIN_GROUP_ID = process.env.ADMIN_GROUP_ID; 

// // Safety check to ensure the variables actually loaded
// if (!BOT_TOKEN || !ADMIN_GROUP_ID) {
//   console.error("❌ Error: BOT_TOKEN or ADMIN_GROUP_ID is completely missing from your .env file!");
//   process.exit(1);
// }

// const bot = new Telegraf(BOT_TOKEN);

// // ==========================================
// // DEBUGGING MIDDLEWARE
// // ==========================================
// // This prints incoming activity directly to your terminal window
// bot.use(async (ctx, next) => {
//   if (ctx.message) {
//     console.log(`📥 [Incoming] Message from User ID ${ctx.from.id} in Chat Type: ${ctx.chat.type}`);
//   }
//   return next();
// });

// // ==========================================
// // BOT COMMANDS & LOGIC
// // ==========================================

// // Welcome message for users opening a Private Message (PM) with the bot
// bot.start((ctx) => {
//   if (ctx.chat.type !== 'private') return; // Guard clause: Ignore if typed in a public group
  
//   ctx.reply(
//     "👋 **ሰላም ዉድ የ AASTU choir አባላት እንኳን ወደ ሃሳብ መስጫ ሳጥን በደህና መጡ !**\n\n" +
//     "ሃሳባችሁብ በነጻነት መስጠት ወደምችሉበት ቦታ መጥታቿል  እንኳን ደስ አላቹ , ያላችሁን ማኒኛውንም ሃሳብ፣ አስተያየት፣ እንዲደርግ የሚትፈሊጉትንም ነገር እንዲሁም ቅሬታም ካላቹ በጌታ ፍቅር አስቀምጡልን እንወዳችኋለን\n\n"   +
//     "Your identity will be kept **100% anonymous**, and your message will be forwarded straight to the LEADERS",
//     { parse_mode: 'Markdown' }
//   );
// });

// // Handle incoming text suggestions
// bot.on('text', async (ctx) => {
//   if (ctx.chat.type !== 'private') return;

//   try {
//     // Send the anonymized message to the admin group
//     await ctx.telegram.sendMessage(
//       ADMIN_GROUP_ID,
//       `💡 **New Anonymous Suggestion:**\n\n${ctx.message.text}`,
//       { parse_mode: 'Markdown' }
//     );

//     // Confirm receipt to the user
//     await ctx.reply("✨ Thank you! Your suggestion has been delivered anonymously to choir leaders");
//     console.log(`✅ Successfully routed text suggestion to admin group.`);
//   } catch (error) {
//     console.error("❌ Failed to route text suggestion:", error);
//     await ctx.reply("❌ Oops! Something went wrong while delivering your message. Please make sure the bot is added to the admin group.");
//   }
// });

// // Handle rich media suggestions (Photos, Voice notes, Videos, and Documents)
// bot.on(['photo', 'voice', 'video', 'document'], async (ctx) => {
//   if (ctx.chat.type !== 'private') return;

//   try {
//     // Identify the type of media for the admin notification
//     let mediaType = 'Media File';
//     if (ctx.message.photo) mediaType = 'Photo';
//     if (ctx.message.voice) mediaType = 'Voice Note';
//     if (ctx.message.video) mediaType = 'Video';
//     if (ctx.message.document) mediaType = 'Document';

//     // 1. Alert the admins that media has arrived
//     await ctx.telegram.sendMessage(
//       ADMIN_GROUP_ID, 
//       `📁 **New Anonymous ${mediaType} Received:**`, 
//       { parse_mode: 'Markdown' }
//     );
    
//     // 2. Clone and send the media without standard forwarding tags (keeps it anonymous)
//     await ctx.telegram.copyMessage(ADMIN_GROUP_ID, ctx.chat.id, ctx.message.message_id);
    
//     // 3. Confirm receipt to the user
//     await ctx.reply(`✨ Your ${mediaType.toLowerCase()} has been delivered anonymously.`);
//     console.log(`✅ Successfully routed ${mediaType.toLowerCase()} to admin group.`);
//   } catch (error) {
//     console.error("❌ Failed to route media suggestion:", error);
//     await ctx.reply("❌ Failed to deliver your media. The admin group settings might be restricting media files from bots.");
//   }
// });

// // ==========================================
// // BOT LAUNCH
// // ==========================================
// bot.launch()
//   .then(() => console.log('🚀 Anonymous Suggestion Bot is live and listening!'))
//   .catch((err) => console.error('❌ Failed to start the bot:', err));

// // Graceful stop processes for terminal termination
// process.once('SIGINT', () => bot.stop('SIGINT'));
// process.once('SIGTERM', () => bot.stop('SIGTERM'));


// require('dotenv').config();
// const { Telegraf } = require('telegraf');
// const http = require('http'); // 👈 Built-in Node tool

// const BOT_TOKEN = process.env.BOT_TOKEN; 
// const ADMIN_GROUP_ID = process.env.ADMIN_GROUP_ID; 

// if (!BOT_TOKEN || !ADMIN_GROUP_ID) {
//   console.error("❌ Error: BOT_TOKEN or ADMIN_GROUP_ID is missing!");
//   process.exit(1);
// }

// const bot = new Telegraf(BOT_TOKEN);

// // 🌐 DUMMY WEB SERVER FOR RENDER (Keeps the bot awake)
// const server = http.createServer((req, res) => {
//   res.writeHead(200, { 'Content-Type': 'text/plain' });
//   res.end('AASTU Choir Bot is running smoothly!\n');
// });

// // Render gives us a dynamic PORT variable automatically
// const PORT = process.env.PORT || 3000;
// server.listen(PORT, () => {
//   console.log(`🌍 Dummy server listening on port ${PORT}`);
// });

// // ==========================================
// // BOT COMMANDS & LOGIC (Keep exactly the same)
// // ==========================================

// bot.start((ctx) => {
//   if (ctx.chat.type !== 'private') return;
//   ctx.reply(
//     "👋 **ሰላም ዉድ የ AASTU choir አባላት እንኳን ወደ ሃሳብ መስጫ ሳጥን በደህና መጡ !**\n\n" +
//     "ያላችሁን ማኒኛውንም ሃሳብ፣ አስተያየት፣ እንዲደርግ የምትፈሊጉትንም ነገር እንዲሁም ቅሬታም ካላቹ በጌታ ፍቅር አስቀምጡልን እንወዳችኋለን\n\n" +
//     "Your identity will be kept **100% anonymous**, and your message will be forwarded straight to the LEADERS",
//     { parse_mode: 'Markdown' }
//   );
// });

// bot.on('text', async (ctx) => {
//   if (ctx.chat.type !== 'private') return;
//   try {
//     await ctx.telegram.sendMessage(ADMIN_GROUP_ID, `💡 **New Anonymous Suggestion:**\n\n${ctx.message.text}`, { parse_mode: 'Markdown' });
//     await ctx.reply("✨ Thank you! Your suggestion has been delivered anonymously to choir leaders");
//   } catch (error) {
//     console.error("❌ Failed to route text:", error);
//   }
// });

// bot.on(['photo', 'voice', 'video', 'document'], async (ctx) => {
//   if (ctx.chat.type !== 'private') return;
//   try {
//     let mediaType = ctx.message.photo ? 'Photo' : ctx.message.voice ? 'Voice Note' : ctx.message.video ? 'Video' : 'Document';
//     await ctx.telegram.sendMessage(ADMIN_GROUP_ID, `📁 **New Anonymous ${mediaType} Received:**`, { parse_mode: 'Markdown' });
//     await ctx.telegram.copyMessage(ADMIN_GROUP_ID, ctx.chat.id, ctx.message.message_id);
//     await ctx.reply(`✨ Your ${mediaType.toLowerCase()} has been delivered anonymously.`);
//   } catch (error) {
//     console.error("❌ Failed to route media:", error);
//   }
// });

// bot.launch().then(() => console.log('🚀 Anonymous Suggestion Bot is live!'));

// process.once('SIGINT', () => bot.stop('SIGINT'));
// process.once('SIGTERM', () => bot.stop('SIGTERM'));




require('dotenv').config();
const { Telegraf } = require('telegraf');
const http = require('http'); 

const BOT_TOKEN = process.env.BOT_TOKEN; 
const ADMIN_GROUP_ID = process.env.ADMIN_GROUP_ID; 

if (!BOT_TOKEN || !ADMIN_GROUP_ID) {
  console.error("❌ Error: BOT_TOKEN or ADMIN_GROUP_ID is missing!");
  process.exit(1);
}

const bot = new Telegraf(BOT_TOKEN);

// 🌐 DUMMY WEB SERVER FOR RENDER (Keeps the bot awake)
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('AASTU Choir Bot is running smoothly!\n');
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, '0.0.0.0', () => { // Added '0.0.0.0' for strict cloud binding
  console.log(`🌍 Dummy server listening on port ${PORT}`);
});

// ==========================================
// BOT COMMANDS & LOGIC
// ==========================================

bot.start((ctx) => {
  if (ctx.chat.type !== 'private') return;
  ctx.reply(
    "👋 **ሰላም ዉድ የ AASTU choir አባላት እንኳን ወደ ሃሳብ መስጫ ሳጥን በደህና መጡ !**\n\n" +
    "ያላችሁን ማኒኛውንም ሃሳብ፣ አስተያየት፣ እንዲደርግ የምትፈሊጉትንም ነገር እንዲሁም ቅሬታም ካላቹ በጌታ ፍቅር አስቀምጡልን እንወዳችኋለን\n\n" +
    "Your identity will be kept **100% anonymous**, and your message will be forwarded straight to the LEADERS",
    { parse_mode: 'Markdown' }
  );
});

bot.on('text', async (ctx) => {
  if (ctx.chat.type !== 'private') return;
  try {
    await ctx.telegram.sendMessage(ADMIN_GROUP_ID, `💡 **New Anonymous Suggestion:**\n\n${ctx.message.text}`, { parse_mode: 'Markdown' });
    await ctx.reply("✨ Thank you! Your suggestion has been delivered anonymously to choir leaders");
  } catch (error) {
    console.error("❌ Failed to route text:", error);
  }
});

// 🛠️ FIXED THE ARRAY MATCHING HERE FOR TELEGRAF V4
bot.on(['photo', 'voice', 'video', 'document'], async (ctx) => {
  if (ctx.chat.type !== 'private') return;
  try {
    // Check fields securely using standard javascript object checks
    let mediaType = 'File';
    if (ctx.message.photo) mediaType = 'Photo';
    else if (ctx.message.voice) mediaType = 'Voice Note';
    else if (ctx.message.video) mediaType = 'Video';
    else if (ctx.message.document) mediaType = 'Document';

    await ctx.telegram.sendMessage(ADMIN_GROUP_ID, `📁 **New Anonymous ${mediaType} Received:**`, { parse_mode: 'Markdown' });
    await ctx.telegram.copyMessage(ADMIN_GROUP_ID, ctx.chat.id, ctx.message.message_id);
    await ctx.reply(`✨ Your ${mediaType.toLowerCase()} has been delivered anonymously.`);
  } catch (error) {
    console.error("❌ Failed to route media:", error);
    await ctx.reply("⚠️ Sorry, there was an issue sending your file. Please try again.");
  }
});

bot.launch().then(() => console.log('🚀 Anonymous Suggestion Bot is live!'));

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));