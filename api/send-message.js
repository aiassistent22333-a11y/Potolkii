export default async function handler(req, res) {
    // Разрешаем только POST запросы
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Метод не разрешен' });
    }

    const TELEGRAM_BOT_TOKEN = '8605333381:AAHTQhfgRfUkFM6ResfDjVtL_PL90n64lJo';
    const { chat_id, text, parse_mode } = req.body;

    try {
        const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                chat_id: chat_id,
                text: text,
                parse_mode: parse_mode || 'HTML'
            }),
        });

        const data = await response.json();

        if (response.ok) {
            return res.status(200).json(data);
        } else {
            console.error('Ошибка Telegram API:', data);
            return res.status(response.status).json(data);
        }
    } catch (error) {
        console.error('Ошибка сервера:', error);
        return res.status(500).json({ error: 'Ошибка сервера при отправке в Telegram' });
    }
}