/**
 * Частина 3: Пошук, заміна, витяг підрядків та бойові алгоритми
 * includes, startsWith, endsWith, replace, replaceAll, slice vs substring vs substr, паліндроми, маскування, slugify, Title Case.
 */

/**
 * Завдання 3.1: Перевірка префіксу через startsWith() (Базовий рівень)
 * Напишіть функцію checkStartsWith(str, prefix), яка повертає true, якщо рядок str починається з prefix (використовуючи str.startsWith(prefix)), і false в іншому випадку.
 * Вимоги:
 * - Використайте str.startsWith(prefix).
 * - Обробіть не-рядкові аргументи (поверніть false).
 */
export function checkStartsWith(str, prefix) {
  // Перевірте префікс рядка
  return undefined;
}

/**
 * Завдання 3.2: Перевірка префіксу з позиції: startsWith(prefix, pos) (Середній рівень)
 * Напишіть функцію checkStartsWithPosition(str, prefix, position), яка перевіряє, чи починається підрядок str з prefix саме з індексу position.
 * Вимоги:
 * - Використайте str.startsWith(prefix, position).
 * - Поверніть true або false.
 */
export function checkStartsWithPosition(str, prefix, position) {
  // Перевірте префікс з конкретної позиції
  return undefined;
}

/**
 * Завдання 3.3: Перевірка суфіксу через endsWith() (Базовий рівень)
 * Напишіть функцію checkEndsWith(str, suffix), яка повертає true, якщо рядок str закінчується на suffix (використовуючи str.endsWith(suffix)), і false в іншому випадку.
 * Вимоги:
 * - Використайте str.endsWith(suffix).
 * - Обробіть не-рядки.
 */
export function checkEndsWith(str, suffix) {
  // Перевірте суфікс рядка
  return undefined;
}

/**
 * Завдання 3.4: Перевірка закінчення частини рядка: endsWith(suffix, length) (Середній рівень)
 * Напишіть функцію checkEndsWithLength(str, suffix, length), яка перевіряє, чи закінчуються перші length символів рядка str на suffix.
 * Вимоги:
 * - Використайте str.endsWith(suffix, length).
 * - Поверніть true або false.
 */
export function checkEndsWithLength(str, suffix, length) {
  // Перевірте закінчення перших length символів
  return undefined;
}

/**
 * Завдання 3.5: Витяг підрядка за допомогою slice(start, end) (Базовий рівень)
 * Напишіть функцію extractWithSlice(str, start, end), яка повертає витягнений підрядок за допомогою str.slice(start, end). Зверніть увагу, що slice підтримує від'ємні індекси, які відраховуються від кінця рядка.
 * Вимоги:
 * - Використайте метод str.slice(start, end).
 * - Обробіть випадок, коли end не передано: str.slice(start).
 */
export function extractWithSlice(str, start, end) {
  // Витягніть підрядок через slice
  return undefined;
}

/**
 * Завдання 3.6: Витяг підрядка за допомогою substring(start, end) (Базовий рівень)
 * Напишіть функцію extractWithSubstring(str, start, end), яка витягує фрагмент за допомогою str.substring(start, end). Пам'ятайте, що якщо start > end, метод substring автоматично міняє аргументи місцями, а від'ємні значення перетворює на 0.
 * Вимоги:
 * - Використайте str.substring(start, end).
 * - Поверніть результат.
 */
export function extractWithSubstring(str, start, end) {
  // Витягніть фрагмент через substring
  return undefined;
}

/**
 * Завдання 3.7: Порівняльний аналіз роботи slice проти substring (Середній рівень)
 * Напишіть функцію sliceVsSubstringComparison(str, start, end), яка повертає об'єкт з результатами виконання обох методів: { sliceRes: str.slice(start, end), substringRes: str.substring(start, end), areEqual: boolean }.
 * Вимоги:
 * - Обчисліть sliceRes через str.slice(start, end).
 * - Обчисліть substringRes через str.substring(start, end).
 * - Встановіть areEqual: sliceRes === substringRes.
 */
export function sliceVsSubstringComparison(str, start, end) {
  // Порівняйте поведінку slice та substring
  return undefined;
}

/**
 * Завдання 3.8: Витяг доменного імені з повної URL-адреси (Середній рівень)
 * Напишіть функцію extractDomainFromUrl(url), яка витягує доменне ім'я з URL (без протоколу 'http://' або 'https://' та без подальшого шляху '/path'). Наприклад: 'https://developer.mozilla.org/en-US/docs' -> 'developer.mozilla.org'.
 * Вимоги:
 * - Видаліть початковий префікс 'https://' або 'http://'.
 * - Відокремте домен до першого слеша '/' або знаку запитання '?'.
 * - Поверніть чистий домен.
 */
export function extractDomainFromUrl(url) {
  // Витягніть доменне ім'я з URL
  return undefined;
}

/**
 * Завдання 3.9: Отримання розширення файлу (Базовий рівень)
 * Напишіть функцію extractExtension(filename), яка повертає розширення файлу (частину після останньої крапки) у нижньому регістрі. Якщо крапки в імені немає або крапка стоїть першим символом без розширення (прихований файл на зразок '.gitignore') — поверніть ''.
 * Вимоги:
 * - Знайдіть останню крапку через filename.lastIndexOf('.').
 * - Якщо крапки немає або lastDot <= 0, поверніть ''.
 * - Поверніть filename.slice(lastDot + 1).toLowerCase().
 */
export function extractExtension(filename) {
  // Отримайте розширення файлу
  return undefined;
}

/**
 * Завдання 3.10: Заміна першого входження підрядка: replace() (Базовий рівень)
 * Напишіть функцію replaceFirstOccurrence(str, search, replacement), яка замінює ПЕРШЕ входження підрядка search на replacement за допомогою методу str.replace(search, replacement).
 * Вимоги:
 * - Використайте метод str.replace(search, replacement).
 * - Поверніть новий рядок.
 */
export function replaceFirstOccurrence(str, search, replacement) {
  // Замініть перше входження через replace
  return undefined;
}

/**
 * Завдання 3.11: Заміна всіх входжень підрядка: replaceAll() (Базовий рівень)
 * Напишіть функцію replaceAllOccurrences(str, search, replacement), яка замінює ВСІ входження підрядка search на replacement за допомогою сучасного методу str.replaceAll(search, replacement).
 * Вимоги:
 * - Використайте сучасний метод str.replaceAll(search, replacement).
 * - Поверніть новий рядок.
 */
export function replaceAllOccurrences(str, search, replacement) {
  // Замініть усі входження через replaceAll
  return undefined;
}

/**
 * Завдання 3.12: Поліфіл replaceAll через split та join (Середній рівень)
 * Напишіть власну функцію replaceAllPolyfill(str, search, replacement), яка замінює всі входження search на replacement БЕЗ використання методу .replaceAll(). Скористайтеся класичним прийомом: str.split(search).join(replacement).
 * Вимоги:
 * - Не використовуйте .replaceAll().
 * - Використайте str.split(search).join(replacement).
 * - Поверніть новий рядок.
 */
export function replaceAllPolyfill(str, search, replacement) {
  // Замініть усі входження через split/join
  return undefined;
}

/**
 * Завдання 3.13: Базова перевірка рядка на паліндром (Базовий рівень)
 * Напишіть функцію isPalindromeSimple(str), яка перевіряє, чи є рядок паліндромом (читається однаково вперед і назад). Враховуйте регістр і символи точно так, як вони є.
 * Вимоги:
 * - Порівняйте рядок з його перевернутою версією [...str].reverse().join('').
 * - Поверніть true, якщо вони рівні, і false в іншому випадку.
 */
export function isPalindromeSimple(str) {
  // Перевірте чи рядок є паліндромом
  return undefined;
}

/**
 * Завдання 3.14: Справжній паліндром (без урахування регістру та пунктуації) (Середній рівень)
 * Напишіть функцію isPalindromeStrict(phrase), яка перевіряє, чи є фраза паліндромом, ігноруючи регістр літер, пробіли та будь-які розділові знаки (наприклад, 'A man, a plan, a canal: Panama' -> true, 'Я несу гусеня' -> true).
 * Вимоги:
 * - Приведіть рядок до нижнього регістру.
 * - Видаліть усі не-літерні та не-цифрові символи через регулярний вираз /[^a-zA-Z0-9а-яА-ЯіїєґІЇЄҐ]/g.
 * - Порівняйте очищений рядок з його перевернутою версією.
 */
export function isPalindromeStrict(phrase) {
  // Перевірте фразу на паліндром без урахування регістру й знаків
  return undefined;
}

/**
 * Завдання 3.15: Маскування номера банківської картки (Середній рівень)
 * Напишіть функцію maskCreditCard(cardNumber), яка приймає 16-значний номер картки (може містити пробіли чи дефіси, наприклад '1234-5678-9012-3456') і повертає рядок у форматі '1234-****-****-3456', де перші 4 і останні 4 цифри відкриті, а середні 8 цифр замінені зірочками.
 * Вимоги:
 * - Очистіть номер від дефісів та пробілів (залишіть тільки цифри).
 * - Якщо довжина не дорівнює 16 — поверніть вихідний аргумент без змін.
 * - Сформуйте рядок: `${first4}-****-****-${last4}`.
 */
export function maskCreditCard(cardNumber) {
  // Замаскуйте середні цифри картки
  return undefined;
}

/**
 * Завдання 3.16: Маскування адреси електронної пошти (Середній рівень)
 * Напишіть функцію maskEmail(email), яка маскує ім'я користувача в email: показує першу літеру, 3 зірочки '***', останню літеру імені користувача та домен (наприклад, 'alexander@example.com' -> 'a***r@example.com'). Якщо ім'я користувача складається з 1-2 літер — просто покажіть '***@domain.com'.
 * Вимоги:
 * - Розбийте email на [user, domain] через '@'. Якщо '@' немає — поверніть email.
 * - Якщо user.length <= 2, поверніть `***@${domain}`.
 * - Інакше поверніть `${user[0]}***${user[user.length - 1]}@${domain}`.
 */
export function maskEmail(email) {
  // Замаскуйте email адресу
  return undefined;
}

/**
 * Завдання 3.17: Маскування телефонного номера (Середній рівень)
 * Напишіть функцію maskPhoneNumber(phone), яка приймає телефонний номер формату '+380671234567' і маскує 3 цифри оператора або середні цифри: залишає перші 6 символів ('+38067') та останні 4 символи ('4567'), замінюючи все посередині зірочками '***': '+38067***4567'.
 * Вимоги:
 * - Перевірте довжину: якщо менше 10 символів — поверніть телефон без змін.
 * - Відокремте перші 6 символів: phone.slice(0, 6).
 * - Відокремте останні 4 символи: phone.slice(-4).
 * - Склейте з '***' посередині.
 */
export function maskPhoneNumber(phone) {
  // Замаскуйте середні цифри номеру
  return undefined;
}

/**
 * Завдання 3.18: Генерація людино-зрозумілого URL slug (Середній рівень)
 * Напишіть функцію generateSlug(title), яка перетворює рядок заголовка на валідний URL-slug: переводить у нижній регістр, замінює пробіли та послідовності пробілів на дефіси '-', видаляє всі символи крім літер, цифр і дефісів, та прибирає дефіси на краях.
 * Вимоги:
 * - Приведіть рядок до нижнього регістру: title.toLowerCase().
 * - Замініть пробіли на дефіси: replace(/\s+/g, '-').
 * - Видаліть спецсимволи: replace(/[^a-z0-9а-яіїєґ\-]/gi, '').
 * - Замініть повторювані дефіси replace(/-+/g, '-') та видаліть крайні дефіси.
 */
export function generateSlug(title) {
  // Перетворіть заголовок на валідний URL slug
  return undefined;
}

/**
 * Завдання 3.19: Цензурування заборонених слів зірочками (Середній рівень)
 * Напишіть функцію censorProfanityWords(text, badWords), яка замінює всі заборонені слова зі списку badWords на зірочки '*' відповідної довжини (незалежно від регістру літер).
 * Вимоги:
 * - Пройдіться по масиву badWords.
 * - Для кожного слова створіть рядок із зірочок довжиною в це слово ('*'.repeat(word.length)).
 * - Замініть усі входження без урахування регістру (через RegExp з прапорцем 'gi').
 */
export function censorProfanityWords(text, badWords) {
  // Замініть заборонені слова на зірочки
  return undefined;
}

/**
 * Завдання 3.20: Форматування тексту в Title Case (Середній рівень)
 * Напишіть функцію toTitleCaseString(phrase), яка перетворює рядок так, щоб кожне окреме слово починалося з великої літери, а всі інші літери слова були маленькими (наприклад, 'wELcOmE tO jAvAsCrIpT' -> 'Welcome To Javascript').
 * Вимоги:
 * - Розбийте рядок на слова за пробілами.
 * - Для кожного слова зробіть першу літеру великою (word[0].toUpperCase()), а решту — маленькою (word.slice(1).toLowerCase()).
 * - Об'єднайте слова назад через пробіл ' ' і поверніть результат.
 */
export function toTitleCaseString(phrase) {
  // Перетворіть текст у формат Title Case
  return undefined;
}

/**
 * Завдання 3.21: Конвертація з kebab-case або snake_case у camelCase (Середній рівень)
 * Напишіть функцію toCamelCase(str), яка перетворює рядок у форматі kebab-case або snake_case (наприклад, 'font-size', 'user_profile_id') у стиль camelCase ('fontSize', 'userProfileId').
 * Вимоги:
 * - Розбийте рядок за дефісами та підкресленнями: str.split(/[-_]/).
 * - Перше слово залиште в нижньому регістрі.
 * - Усі наступні слова капіталізуйте (перша літера велика, решта маленькі).
 * - Об'єднайте в один рядок.
 */
export function toCamelCase(str) {
  // Перетворіть kebab/snake у camelCase
  return undefined;
}

/**
 * Завдання 3.22: Конвертація з camelCase у kebab-case (Середній рівень)
 * Напишіть функцію toKebabCase(camelStr), яка перетворює ідентифікатор із camelCase (наприклад, 'backgroundColor', 'userFirstName') у формат kebab-case ('background-color', 'user-first-name').
 * Вимоги:
 * - Знайдіть великі літери через регулярний вираз /([a-z0-9])([A-Z])/g.
 * - Вставте перед ними дефіс '$1-$2'.
 * - Приведіть увесь рядок до нижнього регістру .toLowerCase().
 */
export function toKebabCase(camelStr) {
  // Перетворіть camelCase у kebab-case
  return undefined;
}

/**
 * Завдання 3.23: Конвертація з camelCase у snake_case (Середній рівень)
 * Напишіть функцію toSnakeCase(camelStr), яка перетворює ідентифікатор із camelCase у snake_case ('totalUserCount' -> 'total_user_count').
 * Вимоги:
 * - Замініть стик маленької та великої літери на '$1_$2'.
 * - Переведіть результат у нижній регістр.
 */
export function toSnakeCase(camelStr) {
  // Перетворіть camelCase у snake_case
  return undefined;
}

/**
 * Завдання 3.24: Частотний аналіз слів у тексті (Просунутий рівень)
 * Напишіть функцію countWordFrequency(text), яка підраховує, скільки разів кожне слово зустрічається у тексті (усі слова приводяться до нижнього регістру, знаки пунктуації видаляються). Поверніть об'єкт у форматі: { word1: count, word2: count }.
 * Вимоги:
 * - Приведіть текст до нижнього регістру та видаліть пунктуацію.
 * - Розбийте на слова через розбиття за пробілами /\s+/.
 * - Накопичіть частоту в об'єкті-словнику і поверніть його.
 */
export function countWordFrequency(text) {
  // Поверніть об'єкт із частотою кожного слова
  return undefined;
}

/**
 * Завдання 3.25: Перевірка чи є два рядки анаграмами (Середній рівень)
 * Напишіть функцію areAnagrams(str1, str2), яка перевіряє, чи є два рядки анаграмами (складаються з однакових літер у різному порядку). Пробіли та регістр слід ігнорувати (наприклад, 'listen' та 'silent' -> true, 'rail safety' та 'fairy tales' -> true).
 * Вимоги:
 * - Очистіть обидва рядки від пробілів та переведіть у нижній регістр.
 * - Відсортуйте символи: [...clean].sort().join('').
 * - Порівняйте відсортовані рядки і поверніть результат.
 */
export function areAnagrams(str1, str2) {
  // Перевірте чи є рядки анаграмами
  return undefined;
}

/**
 * Завдання 3.26: Зворотний порядок слів у реченні (Базовий рівень)
 * Напишіть функцію reverseWordsInSentence(sentence), яка змінює порядок слів у реченні на протилежний ('the quick brown fox' -> 'fox brown quick the'). Окремі символи всередині слів не перевертаються.
 * Вимоги:
 * - Розбийте речення на слова через split(/\s+/).
 * - Застосуйте reverse() до масиву слів.
 * - Об'єднайте назад через пробіл .join(' ').
 */
export function reverseWordsInSentence(sentence) {
  // Переставте слова у зворотному порядку
  return undefined;
}

/**
 * Завдання 3.27: Перевертання літер у кожному слові окремо (Середній рівень)
 * Напишіть функцію reverseEachWord(sentence), яка перевертає літери в кожному слові окремо, зберігаючи вихідний порядок слів у реченні ('hello world' -> 'olleh dlrow').
 * Вимоги:
 * - Розбийте речення на масив слів через split(' ').
 * - Для кожного слова виконайте реверс літер: [...word].reverse().join('').
 * - Об'єднайте слова назад через пробіл ' '.
 */
export function reverseEachWord(sentence) {
  // Переверніть літери в кожному слові
  return undefined;
}

/**
 * Завдання 3.28: Стиснення рядка: алгоритм Run-Length Encoding (RLE) (Просунутий рівень)
 * Напишіть функцію runLengthEncode(str), яка реалізує алгоритм стиснення RLE: підраховує кількість послідовних однакових символів і записує символ та його лічильник (наприклад, 'aaabbc' -> 'a3b2c1', 'wwwwww' -> 'w6'). Якщо рядок порожній — поверніть ''.
 * Вимоги:
 * - Пройдіться циклом по рядку, рахуючи підряд однакові символи.
 * - Коли символ змінюється — запишіть символ і кількість у результат.
 * - Поверніть закодований рядок.
 */
export function runLengthEncode(str) {
  // Стисніть рядок алгоритмом RLE
  return undefined;
}

/**
 * Завдання 3.29: Розпакування рядка: декомпресія Run-Length Decoding (Просунутий рівень)
 * Напишіть функцію runLengthDecode(encoded), яка виконує зворотну дію до алгоритму RLE: розпаковує рядок формату 'a3b2c1' назад у вихідний рядок 'aaabbc'.
 * Вимоги:
 * - Використайте регулярний вираз для пошуку пар (літера)(число): /([a-zA-Z])(\d+)/g.
 * - Повторіть кожну літеру char.repeat(count) разів.
 * - Поверніть розпакований рядок.
 */
export function runLengthDecode(encoded) {
  // Розпакуйте рядок RLE у вихідний вигляд
  return undefined;
}

/**
 * Завдання 3.30: Парсинг параметрів рядка запиту URL (Query String) (Просунутий рівень)
 * Напишіть функцію parseQueryString(queryString), яка приймає рядок запиту URL (наприклад, 'search=javascript&page=2&sort=desc' або '?search=js') і повертає об'єкт з ключами та значеннями: { search: 'javascript', page: '2', sort: 'desc' }.
 * Вимоги:
 * - Видаліть початковий знак '?' якщо він присутній: queryString.replace(/^\?/, '').
 * - Розбийте рядок за амперсандом '&'.
 * - Розбийте кожну пару за знаком '=' на [key, val].
 * - Поверніть сформований об'єкт.
 */
export function parseQueryString(queryString) {
  // Розпарсьте параметри query string в об'єкт
  return undefined;
}

/**
 * Завдання 3.31: Побудова URL Query String з об'єкта параметрів (Середній рівень)
 * Напишіть функцію buildQueryString(paramsObj), яка приймає об'єкт параметрів (наприклад, { search: 'js', page: 1, filter: 'all' }) і повертає рядок запиту у форматі 'search=js&page=1&filter=all'. Значення кодуйте через encodeURIComponent.
 * Вимоги:
 * - Отримайте масив пар через Object.entries(paramsObj).
 * - Закодуйте ключі та значення: `${encodeURIComponent(k)}=${encodeURIComponent(v)}`.
 * - З'єднайте пари через '&' і поверніть рядок.
 */
export function buildQueryString(paramsObj) {
  // Зберіть query string рядок з об'єкта
  return undefined;
}

/**
 * Завдання 3.32: Форматування чисел у грошовий формат з розбиттям тисяч (Просунутий рівень)
 * Напишіть функцію formatCurrencyNumber(amount, currencySymbol = '₴'), яка приймає число або числовий рядок (наприклад, 1234567.89) і повертає відформатований рядок із пробілами між кожними 3 цифрами цілої частини та 2 знаками після коми: '1 234 567.89 ₴'.
 * Вимоги:
 * - Округліть число до 2 десяткових знаків через Number(amount).toFixed(2).
 * - Розбийте на [integerPart, decimalPart].
 * - Розбийте цілу частину пробілами по 3 цифри за допомогою регулярного виразу /\B(?=(\d{3})+(?!\d))/g.
 * - Поверніть рядок: `${formattedInt}.${decimalPart} ${currencySymbol}`.
 */
export function formatCurrencyNumber(amount, currencySymbol = '₴') {
  // Відформатуйте число у грошовий рядок з розділенням тисяч
  return undefined;
}

