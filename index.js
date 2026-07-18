const { Client, GatewayIntentBits } = require('discord.js');
const http = require('http');

// 1. TẠO WEB SERVER ĐỂ ĐÁNH THỨC BOT (Chống ngủ trên Render)
http.createServer((req, res) => {
    res.write("Bot cua ban dang hoat dong 24/7!");
    res.end();
}).listen(process.env.PORT || 3000, () => {
    console.log("Web server dang chay, san sang nhan ping 24/7.");
});

// 2. KHỞI TẠO BOT DISCORD
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

client.on('ready', () => {
    console.log(`Da dang nhap thanh cong thanh ${client.user.tag}!`);
    // Đặt trạng thái cho bot
    client.user.setActivity('Treo 24/7 Free', { type: 3 }); // Type 3 là "Watching"
});

// Lệnh test cơ bản, chat "!ping" bot sẽ rep "Pong!"
client.on('messageCreate', (message) => {
    if (message.author.bot) return;
    if (message.content === '!ping') {
        message.reply('Pong! 🏓 Bot van dang online nhe!');
    }
});

// 3. ĐĂNG NHẬP BOT (Sử dụng biến môi trường để bảo mật token)
client.login(process.env.DISCORD_TOKEN);
