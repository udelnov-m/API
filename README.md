# 🧪 API Testing Project

Этот проект демонстрирует навыки тестирования REST API с использованием **Postman**, **Charles Proxy** и других инструментов.


<br><br>
**Тестирование демо-API https://reqres.in/**

Логин (POST /api/login):

<details>
  <summary><strong>API-TC-001 – Корректные данные</strong></summary>

**Модуль:** API / Логин<br>
**Метод:** `POST`<br>
**URL:** `https://reqres.in/api/login`<br>

**Тестовые данные:**

```json
{
  "email": "eve.holt@reqres.in",
  "password": "cityslicka"
}
```

**Ожидаемый статус:** `200 OK`<br>
**Ожидаемый ответ:** JSON содержит поле `"token"`

**Шаги воспроизведения:**

1. Открыть Postman
2. Создать `POST`-запрос к `https://reqres.in/api/login`
3. В Body выбрать формат `JSON` и вставить тестовые данные
4. Отправить запрос
5. Проверить статус-код и тело ответа

**Фактический результат:**
`200 OK`

```json
{
  "token": "QpwL5tke4Pnpja7X4"
}
```

**Статус выполнения:** ✅ Passed

</details>

---

<details>
<summary><strong>API-TC-002 – Пропущен email</strong></summary>

**Модуль:** API / Логин<br>
**Метод:** POST<br>
**URL:** `https://reqres.in/api/login`<br>

**Тестовые данные:**

```json
{
  "password": "cityslicka"
}
```

**Ожидаемый статус:** 400 Bad Request<br>
**Ожидаемый ответ:**

```json
{
  "error": "Missing email or username"
}
```

**Шаги воспроизведения:**

1. Открыть Postman
2. Создать POST-запрос к `https://reqres.in/api/login`
3. В Body выбрать JSON и вставить тестовые данные
4. Отправить запрос
5. Проверить статус-код и сообщение ошибки

**Фактический результат:** 400 Bad Request

```json
{
  "error": "Missing email or username"
}
```

**Статус выполнения:** ✅ Passed

</details>

---

<details>
<summary><strong>API-TC-003 – Пропущен password</strong></summary>

**Модуль:** API / Логин<br>
**Метод:** POST<br>
**URL:** `https://reqres.in/api/login`<br>

**Тестовые данные:**

```json
{
  "email": "eve.holt@reqres.in"
}
```

**Ожидаемый статус:** 400 Bad Request<br>
**Ожидаемый ответ:**

```json
{
  "error": "Missing password"
}
```

**Шаги воспроизведения:**

1. Открыть Postman
2. Отправить POST-запрос с указанными данными
3. Проверить ответ

**Фактический результат:** 400 Bad Request

```json
{
  "error": "Missing password"
}
```

**Статус выполнения:** ✅ Passed

</details>

---

<details>
<summary><strong>API-TC-004 – Неверный email</strong></summary>

**Модуль:** API / Логин<br>
**Метод:** POST<br>
**URL:** `https://reqres.in/api/login`<br>

**Тестовые данные:**

```json
{
  "email": "wrong.email@reqres.in",
  "password": "cityslicka"
}
```

**Ожидаемый статус:** 400 Bad Request<br>
**Ожидаемый ответ:**

```json
{
  "error": "user not found"
}
```

**Фактический результат:** 400 Bad Request

```json
{
  "error": "user not found"
}
```

**Статус выполнения:** ✅ Passed

</details>

---

<details>
<summary><strong>API-TC-005 – Неверный password</strong></summary>

**Модуль:** API / Логин<br>
**Метод:** POST<br>
**URL:** `https://reqres.in/api/login`<br>

**Тестовые данные:**

```json
{
  "email": "eve.holt@reqres.in",
  "password": "wrongpass"
}
```

**Ожидаемый статус:** 400 Bad Request<br>
**Ожидаемый ответ:**

```json
{
  "error": "user not found"
}
```

**Фактический результат:** 200 OK

```json
{
    "token": "QpwL5tke4Pnpja7X4"
}
```

**Комментарий:** API не проверяет правильность пароля, выдает токен при совпадении email с ожидаемым.

**Статус выполнения:** ⚠️ Failed

</details>

---

<details>
<summary><strong>API-TC-006 – Пустой запрос</strong></summary>

**Модуль:** API / Логин<br>
**Метод:** POST<br>
**URL:** `https://reqres.in/api/login`<br>

**Тестовые данные:**

```json
{}
```

**Ожидаемый статус:** 400 Bad Request<br>
**Ожидаемый ответ:**

```json
{
  "error": "Missing email or username"
}
```

**Фактический результат:** 400 Bad Request

```json
{
  "error": "Missing email or username"
}
```

**Статус выполнения:** ✅ Passed

</details>

<br>


---

Во время тестирования демо-API [reqres.in](https://reqres.in) были обнаружены следующие несоответствия ожидаемому поведению:

---

<details>
<summary><strong>BUG-001 – Отсутствие валидации пароля при авторизации</strong></summary>

**Описание:**
При передаче корректного `email` и любого значения `password` API возвращает успешный ответ с токеном. Это уязвимость, позволяющая обойти аутентификацию.

**Окружение:**

* ОС: macOS Sequoia 15.4
* Инструмент: Postman v11.56.0
* Метод запроса: POST
* URL: `https://reqres.in/api/login`

**Шаги воспроизведения:**

1. Открыть Postman.
2. Создать POST-запрос на `https://reqres.in/api/login`.
3. В Body (JSON) вставить:

   ```json
   {
     "email": "eve.holt@reqres.in",
     "password": "wrongpass"
   }
   ```
4. Отправить запрос.

**Ожидаемый результат:**

* Код ответа: `400 Bad Request`
* Сообщение: `"Invalid password"`

**Фактический результат:**

* Код ответа: `200 OK`
* Ответ:

  ```json
  {
    "token": "QpwL5tke4Pnpja7X4"
  }
  ```

**Серьёзность:** Critical – нарушение логики аутентификации.<br>
**Приоритет:** High – требует немедленного исправления.


</details>

---

<br><br>


Получение списка пользователей (`GET /api/users?page=2`):

---

<details>
<summary><strong>API-TC-007 – Успешное получение списка пользователей на существующей странице</strong></summary>

**Модуль:** API / Пользователи<br>
**Метод:** GET<br>
**URL:** `https://reqres.in/api/users?page=2`

**Тестовые данные:**
Параметр запроса: `page=2`

**Ожидаемый статус:** 200 OK<br>
**Ожидаемый ответ:** JSON с массивом пользователей для страницы 2, структура содержит поля `page`, `per_page`, `total`, `total_pages`, `data` (массив пользователей)

**Шаги воспроизведения:**

1. Открыть Postman
2. Создать GET-запрос к `https://reqres.in/api/users?page=2`
3. Отправить запрос
4. Проверить статус-код и структуру ответа

**Фактический результат:** 200 OK

```json
{
    "page": 2,
    "per_page": 6,
    "total": 12,
    "total_pages": 2,
    "data": [
        {
            "id": 7,
            "email": "michael.lawson@reqres.in",
            "first_name": "Michael",
            "last_name": "Lawson",
            "avatar": "https://reqres.in/img/faces/7-image.jpg"
        },
        ...
    ]
}
```

**Статус выполнения:** ✅ Passed

</details>

---

<details>
<summary><strong>API-TC-008 – Запрос с несуществующей страницей (page=999)</strong></summary>

**Модуль:** API / Пользователи<br>
**Метод:** GET<br>
**URL:** `https://reqres.in/api/users?page=999`

**Тестовые данные:**
Параметр запроса: `page=999`

**Ожидаемый статус:** 200 OK<br>
**Ожидаемый ответ:** Пустой массив `data` в ответе

**Шаги воспроизведения:**

1. Создать GET-запрос к `https://reqres.in/api/users?page=999`
2. Отправить запрос
3. Проверить статус и тело ответа

**Фактический результат:** 200 OK

```json
{
    "page": 999,
    "per_page": 6,
    "total": 12,
    "total_pages": 2,
    "data": []
}
```

**Статус выполнения:** ✅ Passed

</details>

---

<details>
<summary><strong>API-TC-009 – Запрос с невалидным параметром (page=abc)</strong></summary>

**Модуль:** API / Пользователи<br>
**Метод:** GET<br>
**URL:** `https://reqres.in/api/users?page=abc`

**Тестовые данные:**
Параметр запроса: `page=abc`

**Ожидаемый статус:** 200 OK или 400 Bad Request (зависит от реализации)<br>
**Ожидаемый ответ:** В зависимости от сервера, но чаще возвращается дефолтная первая страница с данными или ошибка

**Шаги воспроизведения:**

1. Создать GET-запрос к `https://reqres.in/api/users?page=abc`
2. Отправить запрос
3. Проверить статус и тело ответа

**Фактический результат:** 200 OK

```json
{
    "page": 1,
    "per_page": 6,
    "total": 12,
    "total_pages": 2,
    "data": [
        {
            "id": 1,
            "email": "george.bluth@reqres.in",
            "first_name": "George",
            "last_name": "Bluth",
            "avatar": "https://reqres.in/img/faces/1-image.jpg"
        },
        ...
    ]
}
```

**Статус выполнения:** ✅ Passed

</details>

---

<details>
<summary><strong>API-TC-010 – Запрос без параметров (дефолтное поведение)</strong></summary>

**Модуль:** API / Пользователи<br>
**Метод:** GET<br>
**URL:** `https://reqres.in/api/users`

**Тестовые данные:**
Без параметров

**Ожидаемый статус:** 200 OK<br>
**Ожидаемый ответ:** Данные первой страницы с пользователями

**Шаги воспроизведения:**

1. Создать GET-запрос к `https://reqres.in/api/users`
2. Отправить запрос
3. Проверить статус и тело ответа

**Фактический результат:** 200 OK

```json
{
    "page": 1,
    "per_page": 6,
    "total": 12,
    "total_pages": 2,
    "data": [
        {
            "id": 1,
            "email": "george.bluth@reqres.in",
            "first_name": "George",
            "last_name": "Bluth",
            "avatar": "https://reqres.in/img/faces/1-image.jpg"
        },
        ...
    ]
}
```

**Статус выполнения:** ✅ Passed

</details>

---

<br><br>

Получение пользователя по ID (`GET /api/users/{id}`):

---

<details>
<summary><strong>API-TC-011 – Успешное получение пользователя по валидному ID</strong></summary>

**ID:** API-TC-011<br>
**Название:** Успешное получение пользователя по валидному ID<br>
**Модуль:** API / Пользователи<br>
**Метод:** GET<br>
**URL:** [https://reqres.in/api/users/2](https://reqres.in/api/users/2)

**Тестовые данные:**
ID пользователя: 2

**Ожидаемый статус:** 200 OK<br>
**Ожидаемый ответ:** JSON с данными пользователя с ID 2, например:

```json
{
  "data": {
    "id": 2,
    "email": "janet.weaver@reqres.in",
    "first_name": "Janet",
    "last_name": "Weaver",
    "avatar": "https://reqres.in/img/faces/2-image.jpg"
  }
}
```

**Шаги воспроизведения:**

1. Открыть Postman
2. Создать GET-запрос к [https://reqres.in/api/users/2](https://reqres.in/api/users/2)
3. Отправить запрос
4. Проверить статус-код и тело ответа

**Фактический результат:** 200 OK

```json
{
  "data": {
    "id": 2,
    "email": "janet.weaver@reqres.in",
    "first_name": "Janet",
    "last_name": "Weaver",
    "avatar": "https://reqres.in/img/faces/2-image.jpg"
  }
}
```

**Статус выполнения:** ✅ Passed

</details>

---

<details>
<summary><strong>API-TC-012 – Пользователь не найден (ID=999)</strong></summary>

**ID:** API-TC-012<br>
**Название:** Пользователь не найден<br>
**Модуль:** API / Пользователи<br>
**Метод:** GET<br>
**URL:** [https://reqres.in/api/users/999](https://reqres.in/api/users/999)

**Тестовые данные:**
ID пользователя: 999

**Ожидаемый статус:** 404 Not Found или 200 OK с пустым объектом `data`<br>
**Ожидаемый ответ:**

```json
{
  "data": {}
}
```

**Шаги воспроизведения:**

1. Создать GET-запрос к [https://reqres.in/api/users/999](https://reqres.in/api/users/999)
2. Отправить запрос
3. Проверить статус и тело ответа

**Фактический результат:**  404 Not Found

```json
{}
```

**Статус выполнения:** ✅ Passed

</details>

---

<details>
<summary><strong>API-TC-013 – Запрос с невалидным ID (строка "abc")</strong></summary>

**ID:** API-TC-013<br>
**Название:** Запрос с невалидным ID (строка)<br>
**Модуль:** API / Пользователи<br>
**Метод:** GET<br>
**URL:** [https://reqres.in/api/users/abc](https://reqres.in/api/users/abc)

**Тестовые данные:**
ID пользователя: "abc"

**Ожидаемый статус:** 400 Bad Request или 200 OK с данными первой страницы<br>
**Ожидаемый ответ:**

```json
{
  "page": 1,
  "per_page": 6,
  "total": 12,
  "total_pages": 2,
  "data": [
    {
      "id": 1,
      "email": "george.bluth@reqres.in",
      "first_name": "George",
      "last_name": "Bluth",
      "avatar": "https://reqres.in/img/faces/1-image.jpg"
    }
  ]
}
```

**Шаги воспроизведения:**

1. Создать GET-запрос к [https://reqres.in/api/users/abc](https://reqres.in/api/users/abc)
2. Отправить запрос
3. Проверить статус и тело ответа

**Фактический результат:** 404 Not Found

```json
{}
```

**Статус выполнения:** ✅ Passed

</details>

---
<br><br>



Создание пользователя (POST /api/users):

---

<details>
<summary><strong>API-TC-014 – Успешное создание пользователя с полями name и job</strong></summary>

**ID:** API-TC-014<br>
**Название:** Успешное создание пользователя с обязательными полями<br>
**Модуль:** API / Пользователи<br>
**Метод:** POST<br>
**URL:** [https://reqres.in/api/users](https://reqres.in/api/users)

**Тестовые данные:**

```json
{
  "name": "John Doe",
  "job": "Software Engineer"
}
```

**Ожидаемый статус:** 201 Created<br>
**Ожидаемый ответ:** JSON с созданным пользователем, например:

```json
{
    "name": "John Doe",
    "job": "Software Engineer",
    "id": "995",
    "createdAt": "2025-08-08T08:01:36.414Z"
}
```

**Шаги воспроизведения:**

1. Открыть Postman
2. Создать POST-запрос к [https://reqres.in/api/users](https://reqres.in/api/users)
3. В Body выбрать формат JSON и вставить тестовые данные
4. Отправить запрос
5. Проверить статус-код и тело ответа

**Фактический результат:** 201 Created

```json
{
    "name": "John Doe",
    "job": "Software Engineer",
    "id": "995",
    "createdAt": "2025-08-08T08:01:36.414Z"
}
```

**Статус выполнения:** ✅ Passed

</details>

---

<details>
<summary><strong>API-TC-015 – Пропущено поле name</strong></summary>

**ID:** API-TC-015<br>
**Название:** Пропущено поле name при создании пользователя<br>
**Модуль:** API / Пользователи<br>
**Метод:** POST<br>
**URL:** [https://reqres.in/api/users](https://reqres.in/api/users)

**Тестовые данные:**

```json
{
  "job": "Software Engineer"
}
```

**Ожидаемый статус:** 201 Created или 400 Bad Request (зависит от API)<br>
**Ожидаемый ответ:** В демонстрационном API обычно 201 с отсутствующим полем name в ответе или ошибка.

**Шаги воспроизведения:**

1. Создать POST-запрос с указанными данными
2. Отправить запрос
3. Проверить ответ

**Фактический результат:** 201 Created

```json
{
    "job": "Software Engineer",
    "id": "769",
    "createdAt": "2025-08-08T08:02:41.354Z"
}
```

**Статус выполнения:** ✅ Passed (учитывая поведение demo API)

</details>

---

<details>
<summary><strong>API-TC-016 – Пропущено поле job</strong></summary>

**ID:** API-TC-016<br>
**Название:** Пропущено поле job при создании пользователя<br>
**Модуль:** API / Пользователи<br>
**Метод:** POST<br>
**URL:** [https://reqres.in/api/users](https://reqres.in/api/users)

**Тестовые данные:**

```json
{
  "name": "John Doe"
}
```

**Ожидаемый статус:** 201 Created или 400 Bad Request<br>
**Ожидаемый ответ:** Аналогично кейсу с пропущенным полем name.

**Фактический результат:** 201 Created

```json
{
    "name": "John Doe",
    "id": "648",
    "createdAt": "2025-08-08T08:03:02.517Z"
}
```

**Статус выполнения:** ✅ Passed

</details>

---

<details>
<summary><strong>API-TC-017 – Пустой body запроса</strong></summary>

**ID:** API-TC-017<br>
**Название:** Пустой body при создании пользователя<br>
**Модуль:** API / Пользователи<br>
**Метод:** POST<br>
**URL:** [https://reqres.in/api/users](https://reqres.in/api/users)

**Тестовые данные:**

```json
{}
```

**Ожидаемый статус:** 201 Created или 400 Bad Request<br>
**Ожидаемый ответ:** Может быть создан объект без полей name и job или ошибка.

**Фактический результат:** 201 Created

```json
{
    "id": "759",
    "createdAt": "2025-08-08T08:03:18.119Z"
}
```

**Статус выполнения:** ✅ Passed

</details>

---

<details>
<summary><strong>API-TC-018 – Неожиданные поля в body запроса</strong></summary>

**ID:** API-TC-018<br>
**Название:** Создание пользователя с дополнительными неописанными полями<br>
**Модуль:** API / Пользователи<br>
**Метод:** POST<br>
**URL:** [https://reqres.in/api/users](https://reqres.in/api/users)

**Тестовые данные:**

```json
{
  "name": "John Doe",
  "job": "Developer",
  "age": 30,
  "hobby": "coding"
}
```

**Ожидаемый статус:** 201 Created<br>
**Ожидаемый ответ:** Создан пользователь с полями name и job, дополнительные поля игнорируются или возвращаются без изменений (зависит от API).

**Фактический результат:** 201 Created

```json
{
    "name": "John Doe",
    "job": "Developer",
    "age": 30,
    "hobby": "coding",
    "id": "589",
    "createdAt": "2025-08-08T08:03:43.938Z"
}
```

**Статус выполнения:** ✅ Passed

</details>

---
<br><br>


Обновление пользователя по API (PUT /api/users/2):

---

<details>
<summary><strong>API-TC-019 – Успешное обновление пользователя с валидным ID</strong></summary>

**ID:** API-TC-019<br>
**Название:** Успешное обновление пользователя с валидным ID<br>
**Модуль:** API / Пользователи<br>
**Метод:** PUT<br>
**URL:** [https://reqres.in/api/users/2](https://reqres.in/api/users/2)

**Тестовые данные:**

```json
{
  "name": "Jane Doe",
  "job": "Product Manager"
}
```

**Ожидаемый статус:** 200 OK<br>
**Ожидаемый ответ:**

```json
{
    "name": "Jane Doe",
    "job": "Product Manager",
    "updatedAt": "2025-08-08T08:46:57.911Z"
}
```

**Шаги воспроизведения:**

1. Создать PUT-запрос к [https://reqres.in/api/users/2](https://reqres.in/api/users/2)
2. В Body выбрать JSON и вставить тестовые данные
3. Отправить запрос
4. Проверить статус и тело ответа

**Фактический результат:** 200 OK

```json
{
    "name": "Jane Doe",
    "job": "Product Manager",
    "updatedAt": "2025-08-08T08:46:57.911Z"
}
```

**Статус выполнения:** ✅ Passed

</details>

---

<details>
<summary><strong>API-TC-020 – Обновление несуществующего пользователя (ID=999)</strong></summary>

**ID:** API-TC-020<br>
**Название:** Обновление несуществующего пользователя<br>
**Модуль:** API / Пользователи<br>
**Метод:** PUT<br>
**URL:** [https://reqres.in/api/users/999](https://reqres.in/api/users/999)

**Тестовые данные:**

```json
{
  "name": "John Smith",
  "job": "Developer"
}
```

**Ожидаемый статус:** 200 OK или 404 Not Found (зависит от API)<br>
**Ожидаемый ответ:** Обычно 200 OK с обновленными данными или ошибкой.

**Шаги воспроизведения:**

1. Создать PUT-запрос к [https://reqres.in/api/users/999](https://reqres.in/api/users/999)
2. Вставить тестовые данные
3. Отправить запрос
4. Проверить ответ

**Фактический результат:** 200 OK

```json
{
    "name": "John Smith",
    "job": "Developer",
    "updatedAt": "2025-08-08T08:47:36.699Z"
}
```

**Статус выполнения:** ✅ Passed (учитывая поведение демонстрационного API)

</details>

---

<details>
<summary><strong>API-TC-021 – Обновление с пустым body</strong></summary>

**ID:** API-TC-021<br>
**Название:** Обновление пользователя с пустым body<br>
**Модуль:** API / Пользователи<br>
**Метод:** PUT<br>
**URL:** [https://reqres.in/api/users/2](https://reqres.in/api/users/2)

**Тестовые данные:**

```json
{}
```

**Ожидаемый статус:** 200 OK или 400 Bad Request<br>
**Ожидаемый ответ:** В демонстрационном API часто 200 OK с временем обновления.

**Фактический результат:** 200 OK

```json
{
    "updatedAt": "2025-08-08T08:48:06.672Z"
}
```

**Статус выполнения:** ✅ Passed

</details>

---

<details>
<summary><strong>API-TC-022 – Обновление с неверным форматом данных</strong></summary>

**ID:** API-TC-022<br>
**Название:** Обновление пользователя с неверным форматом данных<br>
**Модуль:** API / Пользователи<br>
**Метод:** PUT<br>
**URL:** [https://reqres.in/api/users/2](https://reqres.in/api/users/2)

**Тестовые данные:**

```json
{
  "name": 12345,
  "job": ["Developer", "Tester"]
}
```

**Ожидаемый статус:** 400 Bad Request или 200 OK (зависит от API)<br>
**Ожидаемый ответ:** Ошибка или игнорирование неверных типов.

**Фактический результат:** 200 OK

```json
{
    "name": 12345,
    "job": [
        "Developer",
        "Tester"
    ],
    "updatedAt": "2025-08-08T08:48:25.020Z"
}
```

**Статус выполнения:** ✅ Passed (учитывая поведение демонстрационного API)

</details>

---
<br><br>


Удаление пользователя (DELETE /api/users/{id}):

---

<details>
<summary><strong>API-TC-023 – Успешное удаление пользователя с валидным ID</strong></summary>

**ID:** API-TC-023<br>
**Название:** Успешное удаление пользователя с валидным ID<br>
**Модуль:** API / Пользователи<br>
**Метод:** DELETE<br>
**URL:** [https://reqres.in/api/users/2](https://reqres.in/api/users/2)

**Тестовые данные:**
ID пользователя: 2

**Ожидаемый статус:** 204 No Content<br>
**Ожидаемый ответ:** Пустое тело ответа

**Шаги воспроизведения:**

1. Создать DELETE-запрос к [https://reqres.in/api/users/2](https://reqres.in/api/users/2)
2. Отправить запрос
3. Проверить статус-код и тело ответа

**Фактический результат:** 204 No Content
(Тело ответа пустое)

**Статус выполнения:** ✅ Passed

</details>

---

<details>
<summary><strong>API-TC-024 – Удаление несуществующего пользователя (ID=999)</strong></summary>

**ID:** API-TC-024<br>
**Название:** Удаление несуществующего пользователя<br>
**Модуль:** API / Пользователи<br>
**Метод:** DELETE<br>
**URL:** [https://reqres.in/api/users/999](https://reqres.in/api/users/999)

**Тестовые данные:**
ID пользователя: 999

**Ожидаемый статус:** 204 No Content или 404 Not Found (зависит от API)<br>
**Ожидаемый ответ:** Обычно пустое тело ответа или сообщение об ошибке

**Шаги воспроизведения:**

1. Создать DELETE-запрос к [https://reqres.in/api/users/999](https://reqres.in/api/users/999)
2. Отправить запрос
3. Проверить статус и тело ответа

**Фактический результат:** 204 No Content
(Тело ответа пустое)

**Статус выполнения:** ✅ Passed (учитывая поведение demo API)

</details>

---
