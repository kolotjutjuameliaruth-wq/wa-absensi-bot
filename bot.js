const { Client, LocalAuth } = require('whatsapp-web.js');
const fs = require('fs');
const qrcode = require('qrcode-terminal');
const cron = require('node-cron');

const client = new Client({
    authStrategy: new LocalAuth()
});

client.on('qr', (qr) => {
    qrcode.generate(qr, { small: true });
});

client.on('ready', () => {

    console.log("WhatsApp sudah siap!");

    cron.schedule('30 7 * * 1-5', async () => {

	cron.schedule('55 7 * * 1-5', async () => {

	console.log("Mengirim pengingat absensi kedua...");

	const numbers = fs.readFileSync('pegawai.txt', 'utf-8').split('\n');

	for (let number of numbers) {

	number = number.trim();

	if (number.length > 0) {

	const chatId = number + "@c.us";

	await client.sendMessage(chatId, "Pengingat kedua: Mohon segera melakukan absensi STAR ASN.");

	await new Promise(r => setTimeout(r, 7000));

	}

	}

	console.log("Pengingat kedua selesai dikirim!");

	});	

	cron.schedule('30 16 * * 1-5', async () => {

	console.log("Mengirim pengingat absensi pulang...");

	const numbers = fs.readFileSync('pegawai.txt', 'utf-8').split('\n');
	
	for (let number of numbers) {

	number = number.trim();

	if (number.length > 0) {

	const chatId = number + "@c.us";

	await client.sendMessage(chatId, "Pengingat: Mohon melakukan absensi pulang pada aplikasi STAR ASN.");

	await new Promise(r => setTimeout(r, 7000));

	}
	}

console.log("Pengingat absensi pulang selesai!");

});

        console.log("Mengirim pengingat absensi...");

        const numbers = fs.readFileSync('pegawai.txt', 'utf-8').split('\n');

        for (let number of numbers) {

            number = number.trim();

            if (number.length > 0) {

                const chatId = number + "@c.us";

                await client.sendMessage(chatId, "Pengingat: Mohon melakukan absensi STAR ASN.");

                await new Promise(r => setTimeout(r, 7000));
            }
        }

        console.log("Pengingat absensi selesai dikirim!");

    });

});

client.initialize();