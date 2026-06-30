# Frontend для управления заявками


# Технологии

- React
- Vite
- docker-compose


## Установка


1. Скопировать .env-sample в .env 

       cp .env.sample .env

2. Изменить значения параметров в файле .env

       BACKEND_API_URL - url для подключения backend
       APP_PORT - порт на котором будет запущено приложение

3. Запустить сборку контейнера

        docker-compose -f docker-compose.yml build

4. Если не возникло ошибок запустить контейнер

        docker-compose -f docker-compose.yml up -d






