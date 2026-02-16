const {
  Client,
  GatewayIntentBits,
  ModalBuilder,
  TextInputBuilder,
  TextInputStyle,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  Events,
  InteractionType
} = require('discord.js');

const TOKEN = process.env.TOKEN;
const CHANNEL_ID = process.env.CHANNEL_ID;

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

client.once("ready", () => {
  console.log(`Login sebagai ${client.user.tag}`);
});

client.on(Events.InteractionCreate, async interaction => {

  // Slash command /reg
  if (interaction.isChatInputCommand()) {
    if (interaction.commandName === "reg") {

      const modal = new ModalBuilder()
        .setCustomId("reg_modal")
        .setTitle("Form Whitelist");

      const namaInput = new TextInputBuilder()
        .setCustomId("nama")
        .setLabel("Nama")
        .setStyle(TextInputStyle.Short)
        .setRequired(true);

      const umurInput = new TextInputBuilder()
        .setCustomId("umur")
        .setLabel("Umur")
        .setStyle(TextInputStyle.Short)
        .setRequired(true);

      const alasanInput = new TextInputBuilder()
        .setCustomId("alasan")
        .setLabel("Alasan ingin masuk server")
        .setStyle(TextInputStyle.Paragraph)
        .setRequired(true);

      modal.addComponents(
        new ActionRowBuilder().addComponents(namaInput),
        new ActionRowBuilder().addComponents(umurInput),
        new ActionRowBuilder().addComponents(alasanInput)
      );

      await interaction.showModal(modal);
    }
  }

  // Saat form dikirim
  if (interaction.type === InteractionType.ModalSubmit) {
    if (interaction.customId === "reg_modal") {

      const nama = interaction.fields.getTextInputValue("nama");
      const umur = interaction.fields.getTextInputValue("umur");
      const alasan = interaction.fields.getTextInputValue("alasan");

      const channel = await client.channels.fetch(CHANNEL_ID);

      const row = new ActionRowBuilder().addComponents(
        new ButtonBuilder()
          .setCustomId("accept")
          .setLabel("TERIMA")
          .setStyle(ButtonStyle.Success),
        new ButtonBuilder()
          .setCustomId("reject")
          .setLabel("TOLAK")
          .setStyle(ButtonStyle.Danger)
      );

      await channel.send({
        content:
`REGISTRASI BARU

User: ${interaction.user}
Nama: ${nama}
Umur: ${umur}
Alasan: ${alasan}`,
        components: [row]
      });

      await interaction.reply({ content: "Registrasi terkirim!", ephemeral: true });
    }
  }

  // Tombol
  if (interaction.isButton()) {

    if (interaction.customId === "accept") {
      await interaction.update({
        content: "Selamat, kamu masuk whitelist.",
        components: []
      });
    }

    if (interaction.customId === "reject") {
      await interaction.update({
        content: "Maaf, tapi anda tidak diterima.",
        components: []
      });
    }
  }

});

client.login(TOKEN);