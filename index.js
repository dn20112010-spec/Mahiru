const { Client, GatewayIntentBits } = require('discord.js');
const { joinVoiceChannel } = require('@discordjs/voice');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildVoiceStates
    ]
});

client.on('ready', () => {
    console.log(`Da dang nhap thanh cong: ${client.user.tag}`);
    client.user.setActivity('Treo Voice 24/7', { type: 3 }); // Trạng thái: Watching Treo Voice 24/7
});

client.on('messageCreate', async (message) => {
    if (message.author.bot) return;

    // Lệnh kiểm tra bot còn sống không
    if (message.content === '!ping') {
        return message.reply('Pong!');
    }

    // Lệnh gọi bot vào phòng Voice treo 24/7
    if (message.content === '!join') {
        const voiceChannel = message.member.voice.channel;
        if (!voiceChannel) {
            return message.reply('Bạn phải vào một phòng Voice trước rồi mới gọi tôi được!');
        }

        try {
            joinVoiceChannel({
                channelId: voiceChannel.id,
                guildId: voiceChannel.guild.id,
                adapterCreator: voiceChannel.guild.voiceAdapterCreator,
                selfDeaf: true, // Tự động điếc để tiết kiệm băng thông/RAM cho bot
                selfMute: true  // Tự động tắt mic
            });

            message.reply(`🔊 Đã nhảy vào phòng thoại **${voiceChannel.name}** và treo 24/7 thành công!`);
        } catch (error) {
            console.error(error);
            message.reply('Có lỗi xảy ra khi vào phòng Voice!');
        }
    }
});

// Chạy bot bằng Token được cấu hình trên Host
client.login(process.env.DISCORD_TOKEN);
