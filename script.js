document.getElementById('send-btn').onclick = async function () {
  const input = document.getElementById('user-input').value;
  document.getElementById('response').innerText = "Готовлю для вас ответ...";

  request = {
    "model": "lakomoor/vikhr-llama-3.2-1b-instruct:1b",
    "messages": [
      {
        "role": "system",
        "content": `
        Ты консультант по продукту Электронная почта. 

        Это комплексное решение для организации корпоративной и персональной коммуникации.
        SMTP- простой протокол передачи почты (исходящие). 
        POP3/ IMAP - протоколы получения почты (входящие).
        POP3- перемещает письма с сервера на почтовый клиент, письма на сервере при этом не хранятся, а уходят в ПО клиента. 
        IMAP- копирует письма с сервера на почтовый клиент. Аналогично «Ctrl + C»
        
        Основные проблемы в работе электронной почты и их решения
        1. Проблемы с получением писем
         Ящик переполнен

        2. Проблемы с настройками клиента
        Проверка корректности настроек POP3/IMAP

        3. IP в спам-базе
        Обращение в службу, добавившую в спам-лист

        4. Проблемы с отправкой писем
          Превышение лимитов
          Ограничение на количество получателей (максимум 26 писем в минуту)
        
          5. Общие рекомендации при проблемах
Первичная диагностика
Отправка тестового письма
Проверка доступности серверов
Проверка сетевых подключений
Сбор информации
Скриншот ошибок
Информация о способе подключения (веб/клиент)
Данные об IP-адресе клиента
   Действия пользователя
Проверка настроек почтового клиента
Обновление пароля при необходимости
Использование веб-интерфейса как альтернативного варианта.`   
      },
     {
        "role": "user",
        "content": `что спрашивал пользователь вначале`
      },

      {
        "role": "ассистент",
        "content": `что отвечал ИИ до этого`
      },
      {
        "role": "user",
        "content": `${input}`
      },

    ],
    // 'max_tokens': '50',
    "temperature": "0.5"
  }

  // Example ollama AI integration 
  try {
    const response = await fetch('http://localhost:11434/api/chat', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(request)
    });
    
    // Read the response as a stream
    const reader = response.body.getReader();
    let result = '';
    const decoder = new TextDecoder();
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      try {
        let chunk = decoder.decode(value, { stream: true });
        let response_chunk = JSON.parse(chunk);
        if (response_chunk.message.content) {
          result += response_chunk.message.content;
        }
      } catch (e) {
        console.log(e);
      }

    }
    console.log(result);
    document.getElementById('response').innerText = result || "No response from AI.";
  } catch (e){
    document.getElementById('response').innerText = "Error contacting AI service.";
    console.log(e);
  }
};

// Add Enter key support for textarea
document.getElementById('user-input').addEventListener('keydown', function(event) {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault();
    document.getElementById('send-btn').click();
  }
});