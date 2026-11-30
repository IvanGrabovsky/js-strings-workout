// Catalog metadata and encrypted mentor vault.

export const MODULES = [
  {
    "idx": 1,
    "id": "01-nature-access",
    "title": "Частина 1: Природа рядків у пам'яті, літерали та доступ до символів",
    "shortTitle": "1. Природа рядків та доступ",
    "desc": "Що таке рядок, UTF-16, незмінність (immutability), літерали (', \", `), length, charAt, [], at, includes, indexOf, lastIndexOf."
  },
  {
    "idx": 2,
    "id": "02-operations-transform",
    "title": "Частина 2: Операції, маніпуляції та трансформації рядків",
    "shortTitle": "2. Операції та трансформації",
    "desc": "Конкатенація +, concat, шаблонні рядки `${...}`, toUpperCase/toLowerCase, trim/trimStart/trimEnd, split, padStart, repeat."
  },
  {
    "idx": 3,
    "id": "03-search-extract-algorithms",
    "title": "Частина 3: Пошук, заміна, витяг підрядків та бойові алгоритми",
    "shortTitle": "3. Пошук, витяг та алгоритми",
    "desc": "includes, startsWith, endsWith, replace, replaceAll, slice vs substring vs substr, паліндроми, маскування, slugify, Title Case."
  },
  {
    "idx": 4,
    "id": "04-dom-text-components",
    "title": "Частина 4: DOM Текстові Компоненти, Пошук, Маски та Валідатори",
    "shortTitle": "4. DOM Текст та Маски",
    "desc": "Практичні інтерфейсні компоненти: живий пошук із підсвічуванням тегом <mark>, телефонні та карткові маски, slugify, індикатори паролів, теги-чіпси, OTP інпути, аватари."
  },
  {
    "idx": 5,
    "id": "05-text-processors-markdown-parsers",
    "title": "Частина 5: Текстові Процесори, Markdown, Парсери та Редактори",
    "shortTitle": "5. Процесори та Парсери",
    "desc": "Алгоритмічна обробка тексту: компілятор Markdown у HTML, JSON tree viewer, санітайзер XSS, токенізатор JS, diff порівняння, парсери CSV, XML, JWT, SemVer, .env та регулярних виразів."
  }
];

export const ALL_TASKS = [
  {
    "id": "1.1",
    "moduleIdx": 1,
    "name": "getStringLength",
    "title": "Визначення довжини рядка",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію getStringLength(str), яка приймає довільний рядок і повертає його довжину (кількість символів). Якщо передано не рядок — поверніть 0.",
    "reqs": [
      "Перевірте, чи є аргумент рядком через typeof str === 'string'.",
      "Поверніть значення властивості str.length.",
      "Якщо аргумент не є рядком, поверніть 0."
    ],
    "starterParams": "str",
    "starterBody": "// Поверніть довжину рядка str",
    "tests": [
      {
        "expr": "getStringLength('hello')",
        "expected": 5
      },
      {
        "expr": "getStringLength('')",
        "expected": 0
      },
      {
        "expr": "getStringLength('JavaScript')",
        "expected": 10
      },
      {
        "expr": "getStringLength('Слава Україні!')",
        "expected": 14
      },
      {
        "expr": "getStringLength(null)",
        "expected": 0
      },
      {
        "expr": "getStringLength(12345)",
        "expected": 0
      }
    ]
  },
  {
    "id": "1.2",
    "moduleIdx": 1,
    "name": "getFirstAndLastChar",
    "title": "Отримання першого та останнього символу через []",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію getFirstAndLastChar(str), яка повертає рядок з двох символів: першого та останнього символу переданого рядка. Якщо рядок порожній — поверніть ''. Якщо рядок з одного символу — поверніть його двічі.",
    "reqs": [
      "Використайте індексацію через квадратні дужки: str[0] та str[str.length - 1].",
      "Якщо рядок порожній, поверніть порожній рядок ''.",
      "Поверніть результат у вигляді об'єднаного рядка."
    ],
    "starterParams": "str",
    "starterBody": "// Отримайте перший та останній символ",
    "tests": [
      {
        "expr": "getFirstAndLastChar('frontend')",
        "expected": "fd"
      },
      {
        "expr": "getFirstAndLastChar('JS')",
        "expected": "JS"
      },
      {
        "expr": "getFirstAndLastChar('A')",
        "expected": "AA"
      },
      {
        "expr": "getFirstAndLastChar('')",
        "expected": ""
      },
      {
        "expr": "getFirstAndLastChar('Київ')",
        "expected": "Кв"
      }
    ]
  },
  {
    "id": "1.3",
    "moduleIdx": 1,
    "name": "getCharAtSafe",
    "title": "Безпечне отримання символу через charAt()",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію getCharAtSafe(str, index), яка повертає символ на заданій позиції через str.charAt(index). Якщо індекс виходить за межі рядка або від'ємний — поверніть null.",
    "reqs": [
      "Перевірте валідність індексу: index >= 0 та index < str.length.",
      "Якщо індекс коректний — поверніть str.charAt(index).",
      "В іншому випадку поверніть null."
    ],
    "starterParams": "str, index",
    "starterBody": "// Поверніть символ або null при виході за межі",
    "tests": [
      {
        "expr": "getCharAtSafe('React', 0)",
        "expected": "R"
      },
      {
        "expr": "getCharAtSafe('React', 4)",
        "expected": "t"
      },
      {
        "expr": "getCharAtSafe('React', 10)",
        "expected": null
      },
      {
        "expr": "getCharAtSafe('React', -1)",
        "expected": null
      },
      {
        "expr": "getCharAtSafe('', 0)",
        "expected": null
      }
    ]
  },
  {
    "id": "1.4",
    "moduleIdx": 1,
    "name": "getNthFromEnd",
    "title": "Символ з кінця рядка через метод at()",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію getNthFromEnd(str, n), яка повертає n-й символ з кінця рядка (де n = 1 це останній символ, n = 2 це передостанній) використовуючи метод .at(-n). Якщо такого символу немає — поверніть ''.",
    "reqs": [
      "Використайте сучасний метод str.at(-n).",
      "Переконайтеся, що n > 0.",
      "Якщо метод повертає undefined, поверніть порожній рядок ''."
    ],
    "starterParams": "str, n",
    "starterBody": "// Поверніть n-й символ з кінця через .at(-n)",
    "tests": [
      {
        "expr": "getNthFromEnd('JavaScript', 1)",
        "expected": "t"
      },
      {
        "expr": "getNthFromEnd('JavaScript', 2)",
        "expected": "p"
      },
      {
        "expr": "getNthFromEnd('JavaScript', 10)",
        "expected": "J"
      },
      {
        "expr": "getNthFromEnd('JavaScript', 20)",
        "expected": ""
      },
      {
        "expr": "getNthFromEnd('Code', 0)",
        "expected": ""
      }
    ]
  },
  {
    "id": "1.5",
    "moduleIdx": 1,
    "name": "demonstrateImmutability",
    "title": "Незмінність рядків: створення нового рядка із заміною",
    "level": "Середній рівень",
    "goal": "Рядки в JS незмінні (immutable): спроба str[index] = char не змінює вихідний рядок. Напишіть функцію demonstrateImmutability(str, index, char), яка створює та повертає новий рядок, у якому символ на позиції index замінено на char. Якщо index виходить за межі — поверніть str без змін.",
    "reqs": [
      "Перевірте межі: index >= 0 та index < str.length.",
      "Сформуйте новий рядок: str.slice(0, index) + char + str.slice(index + 1).",
      "Переконайтеся, що вихідний рядок не мутується безпосередньо."
    ],
    "starterParams": "str, index, char",
    "starterBody": "// Поверніть новий рядок із заміненим символом",
    "tests": [
      {
        "expr": "demonstrateImmutability('hello', 1, 'a')",
        "expected": "hallo"
      },
      {
        "expr": "demonstrateImmutability('code', 0, 'm')",
        "expected": "mode"
      },
      {
        "expr": "demonstrateImmutability('camp', 3, 'k')",
        "expected": "camk"
      },
      {
        "expr": "demonstrateImmutability('test', 10, 'z')",
        "expected": "test"
      }
    ]
  },
  {
    "id": "1.6",
    "moduleIdx": 1,
    "name": "isStringPrimitive",
    "title": "Перевірка чи значення є примітивним рядком",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію isStringPrimitive(val), яка повертає true, якщо val є примітивним типом string (через typeof val === 'string'), і false для будь-яких інших типів, включаючи new String('abc').",
    "reqs": [
      "Використайте оператор typeof val.",
      "Поверніть true тільки якщо typeof val === 'string'."
    ],
    "starterParams": "val",
    "starterBody": "// Перевірте чи val є примітивним рядком",
    "tests": [
      {
        "expr": "isStringPrimitive('hello')",
        "expected": true
      },
      {
        "expr": "isStringPrimitive('')",
        "expected": true
      },
      {
        "expr": "isStringPrimitive(new String('text'))",
        "expected": false
      },
      {
        "expr": "isStringPrimitive(123)",
        "expected": false
      },
      {
        "expr": "isStringPrimitive(null)",
        "expected": false
      },
      {
        "expr": "isStringPrimitive(undefined)",
        "expected": false
      }
    ]
  },
  {
    "id": "1.7",
    "moduleIdx": 1,
    "name": "isStringObject",
    "title": "Діагностика об'єкта-обгортки new String()",
    "level": "Середній рівень",
    "goal": "Напишіть функцію isStringObject(val), яка повертає true, якщо значення є екземпляром об'єкта new String(), і false, якщо це звичайний примітивний рядок або інший тип.",
    "reqs": [
      "Використайте оператор val instanceof String.",
      "Переконайтеся, що для примітивних рядків функція повертає false."
    ],
    "starterParams": "val",
    "starterBody": "// Перевірте чи val є екземпляром new String()",
    "tests": [
      {
        "expr": "isStringObject(new String('test'))",
        "expected": true
      },
      {
        "expr": "isStringObject('test')",
        "expected": false
      },
      {
        "expr": "isStringObject(123)",
        "expected": false
      },
      {
        "expr": "isStringObject({})",
        "expected": false
      },
      {
        "expr": "isStringObject(null)",
        "expected": false
      }
    ]
  },
  {
    "id": "1.8",
    "moduleIdx": 1,
    "name": "coerceToString",
    "title": "Безпечне явне приведення до рядка",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію coerceToString(val), яка явно приводить будь-яке значення до рядка через String(val). Для значень null та undefined поверніть порожній рядок ''.",
    "reqs": [
      "Якщо val === null або val === undefined, поверніть ''.",
      "В інших випадках поверніть результат String(val)."
    ],
    "starterParams": "val",
    "starterBody": "// Приведіть val до рядка або поверніть '' для null/undefined",
    "tests": [
      {
        "expr": "coerceToString(42)",
        "expected": "42"
      },
      {
        "expr": "coerceToString(true)",
        "expected": "true"
      },
      {
        "expr": "coerceToString(null)",
        "expected": ""
      },
      {
        "expr": "coerceToString(undefined)",
        "expected": ""
      },
      {
        "expr": "coerceToString([1, 2, 3])",
        "expected": "1,2,3"
      }
    ]
  },
  {
    "id": "1.9",
    "moduleIdx": 1,
    "name": "getCharCodeAtSafe",
    "title": "Отримання коду символу charCodeAt()",
    "level": "Середній рівень",
    "goal": "Напишіть функцію getCharCodeAtSafe(str, index), яка повертає числовий код символу UTF-16 (0-65535) за допомогою методу str.charCodeAt(index). Якщо індекс виходить за межі рядка — поверніть null.",
    "reqs": [
      "Перевірте, чи є str рядком та чи валідний index.",
      "Якщо індекс коректний — поверніть str.charCodeAt(index).",
      "Якщо виходить за межі або результат NaN — поверніть null."
    ],
    "starterParams": "str, index",
    "starterBody": "// Поверніть код символу або null",
    "tests": [
      {
        "expr": "getCharCodeAtSafe('A', 0)",
        "expected": 65
      },
      {
        "expr": "getCharCodeAtSafe('a', 0)",
        "expected": 97
      },
      {
        "expr": "getCharCodeAtSafe('Hello', 1)",
        "expected": 101
      },
      {
        "expr": "getCharCodeAtSafe('Hi', 5)",
        "expected": null
      },
      {
        "expr": "getCharCodeAtSafe('', 0)",
        "expected": null
      }
    ]
  },
  {
    "id": "1.10",
    "moduleIdx": 1,
    "name": "getCodePointAtSafe",
    "title": "Робота з 32-бітним юнікодом: codePointAt()",
    "level": "Середній рівень",
    "goal": "Напишіть функцію getCodePointAtSafe(str, index), яка повертає повну кодову точку Unicode через str.codePointAt(index) (підтримує емодзі та символи поза межами BMP). Якщо індекс некоректний — поверніть null.",
    "reqs": [
      "Використайте str.codePointAt(index).",
      "Якщо str не рядок або індекс некоректний — поверніть null.",
      "Для емодзі наприклад '🚀' codePoint дорівнює 128640."
    ],
    "starterParams": "str, index",
    "starterBody": "// Поверніть codePoint або null",
    "tests": [
      {
        "expr": "getCodePointAtSafe('🚀', 0)",
        "expected": 128640
      },
      {
        "expr": "getCodePointAtSafe('A', 0)",
        "expected": 65
      },
      {
        "expr": "getCodePointAtSafe('Київ', 0)",
        "expected": 1050
      },
      {
        "expr": "getCodePointAtSafe('Hi', 10)",
        "expected": null
      }
    ]
  },
  {
    "id": "1.11",
    "moduleIdx": 1,
    "name": "fromCharCodeList",
    "title": "Відновлення рядка з масиву кодів charCode",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію fromCharCodeList(codes), яка приймає масив числових кодів і повертає рядок, сформований за допомогою String.fromCharCode(...codes).",
    "reqs": [
      "Перевірте, чи codes є масивом.",
      "Використайте String.fromCharCode(...codes).",
      "Якщо передано порожній масив — поверніть ''."
    ],
    "starterParams": "codes",
    "starterBody": "// Відновіть рядок через String.fromCharCode",
    "tests": [
      {
        "expr": "fromCharCodeList([74, 83])",
        "expected": "JS"
      },
      {
        "expr": "fromCharCodeList([72, 101, 108, 108, 111])",
        "expected": "Hello"
      },
      {
        "expr": "fromCharCodeList([])",
        "expected": ""
      },
      {
        "expr": "fromCharCodeList([65, 66, 67])",
        "expected": "ABC"
      }
    ]
  },
  {
    "id": "1.12",
    "moduleIdx": 1,
    "name": "fromCodePointList",
    "title": "Відновлення рядка з юнікод-точок (включаючи емодзі)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію fromCodePointList(points), яка приймає масив чисел (кодових точок) і створює рядок за допомогою String.fromCodePoint(...points).",
    "reqs": [
      "Перевірте, чи points є масивом.",
      "Використайте String.fromCodePoint(...points).",
      "Обробіть можливі помилки (якщо точка невалідна, поверніть '')."
    ],
    "starterParams": "points",
    "starterBody": "// Створіть рядок через String.fromCodePoint",
    "tests": [
      {
        "expr": "fromCodePointList([128640, 10024])",
        "expected": "🚀✨"
      },
      {
        "expr": "fromCodePointList([65, 66])",
        "expected": "AB"
      },
      {
        "expr": "fromCodePointList([])",
        "expected": ""
      }
    ]
  },
  {
    "id": "1.13",
    "moduleIdx": 1,
    "name": "hasSurrogatePairs",
    "title": "Детекція сурогатних пар UTF-16",
    "level": "Просунутий рівень",
    "goal": "У кодуванні UTF-16 символи з кодом понад 65535 (U+FFFF, наприклад емодзі) кодуються двома 16-бітними одиницями (сурогатною парою). Напишіть функцію hasSurrogatePairs(str), яка повертає true, якщо в рядку є хоча б один такий символ, і false в іншому випадку.",
    "reqs": [
      "Пройдіться по символах або перевірте кодові точки через str.codePointAt(i).",
      "Якщо виявлено кодову точку > 0xFFFF, поверніть true.",
      "В іншому випадку поверніть false."
    ],
    "starterParams": "str",
    "starterBody": "// Перевірте наявність сурогатних пар",
    "tests": [
      {
        "expr": "hasSurrogatePairs('Hello 🚀 world')",
        "expected": true
      },
      {
        "expr": "hasSurrogatePairs('Just standard text')",
        "expected": false
      },
      {
        "expr": "hasSurrogatePairs('Привіт!')",
        "expected": false
      },
      {
        "expr": "hasSurrogatePairs('🔥')",
        "expected": true
      }
    ]
  },
  {
    "id": "1.14",
    "moduleIdx": 1,
    "name": "getRealCharacterCount",
    "title": "Справжній підрахунок символів з урахуванням емодзі",
    "level": "Середній рівень",
    "goal": "Через UTF-16 властивість str.length для емодзі '🚀' повертає 2, хоча візуально це 1 символ. Напишіть функцію getRealCharacterCount(str), яка повертає точну кількість візуальних символів, розгортаючи рядок в масив через [...str].length.",
    "reqs": [
      "Перевірте, чи є str рядком.",
      "Використайте спліттер юнікоду: [...str].length або Array.from(str).length.",
      "Для '🚀🔥' функція має повернути 2, а не 4."
    ],
    "starterParams": "str",
    "starterBody": "// Порахуйте справжню кількість юнікод-символів",
    "tests": [
      {
        "expr": "getRealCharacterCount('🚀🔥')",
        "expected": 2
      },
      {
        "expr": "getRealCharacterCount('JavaScript')",
        "expected": 10
      },
      {
        "expr": "getRealCharacterCount('Привіт 👋')",
        "expected": 8
      },
      {
        "expr": "getRealCharacterCount('')",
        "expected": 0
      }
    ]
  },
  {
    "id": "1.15",
    "moduleIdx": 1,
    "name": "containsChar",
    "title": "Перевірка входження символу через includes()",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію containsChar(str, char), яка повертає true, якщо символ char присутній у рядку str, і false, якщо ні. Враховуйте регістр.",
    "reqs": [
      "Використайте метод str.includes(char).",
      "Обробіть випадки нерядкових або порожніх аргументів (повернути false)."
    ],
    "starterParams": "str, char",
    "starterBody": "// Перевірте чи містить рядок char",
    "tests": [
      {
        "expr": "containsChar('Frontend', 'e')",
        "expected": true
      },
      {
        "expr": "containsChar('Frontend', 'z')",
        "expected": false
      },
      {
        "expr": "containsChar('Frontend', 'E')",
        "expected": false
      },
      {
        "expr": "containsChar('', 'a')",
        "expected": false
      }
    ]
  },
  {
    "id": "1.16",
    "moduleIdx": 1,
    "name": "containsSubstringFromPos",
    "title": "Пошук підрядка з певної стартової позиції",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію containsSubstringFromPos(str, searchStr, startPos), яка перевіряє входження searchStr у рядок str, починаючи з індексу startPos (str.includes(searchStr, startPos)).",
    "reqs": [
      "Використайте другий аргумент методу includes(searchStr, startPos).",
      "Поверніть true або false."
    ],
    "starterParams": "str, searchStr, startPos",
    "starterBody": "// Перевірте входження з позиції startPos",
    "tests": [
      {
        "expr": "containsSubstringFromPos('hello world hello', 'hello', 5)",
        "expected": true
      },
      {
        "expr": "containsSubstringFromPos('hello world', 'hello', 1)",
        "expected": false
      },
      {
        "expr": "containsSubstringFromPos('javascript', 'script', 4)",
        "expected": true
      }
    ]
  },
  {
    "id": "1.17",
    "moduleIdx": 1,
    "name": "findCharIndex",
    "title": "Перший індекс входження символу: indexOf()",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію findCharIndex(str, target), яка повертає перший індекс входження target у str за допомогою indexOf(). Якщо символ не знайдено — поверніть -1.",
    "reqs": [
      "Використайте str.indexOf(target).",
      "Якщо str або target не є рядками, поверніть -1."
    ],
    "starterParams": "str, target",
    "starterBody": "// Поверніть перший індекс входження",
    "tests": [
      {
        "expr": "findCharIndex('banana', 'a')",
        "expected": 1
      },
      {
        "expr": "findCharIndex('banana', 'n')",
        "expected": 2
      },
      {
        "expr": "findCharIndex('banana', 'z')",
        "expected": -1
      },
      {
        "expr": "findCharIndex('', 'a')",
        "expected": -1
      }
    ]
  },
  {
    "id": "1.18",
    "moduleIdx": 1,
    "name": "findCharIndexFrom",
    "title": "Пошук індексу зі зміщенням: indexOf(char, fromIndex)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію findCharIndexFrom(str, target, fromIndex), яка знаходить наступне входження target у рядок str починаючи з позиції fromIndex.",
    "reqs": [
      "Використайте str.indexOf(target, fromIndex).",
      "Поверніть отриманий числовий індекс або -1."
    ],
    "starterParams": "str, target, fromIndex",
    "starterBody": "// Поверніть індекс пошуку зі зміщенням",
    "tests": [
      {
        "expr": "findCharIndexFrom('banana', 'a', 2)",
        "expected": 3
      },
      {
        "expr": "findCharIndexFrom('banana', 'a', 4)",
        "expected": 5
      },
      {
        "expr": "findCharIndexFrom('banana', 'a', 6)",
        "expected": -1
      }
    ]
  },
  {
    "id": "1.19",
    "moduleIdx": 1,
    "name": "findLastCharIndex",
    "title": "Останній індекс входження: lastIndexOf()",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію findLastCharIndex(str, target), яка повертає останній індекс входження target у рядку str через str.lastIndexOf(target).",
    "reqs": [
      "Використайте str.lastIndexOf(target).",
      "Якщо target відсутній — поверніть -1."
    ],
    "starterParams": "str, target",
    "starterBody": "// Поверніть останній індекс входження target",
    "tests": [
      {
        "expr": "findLastCharIndex('banana', 'a')",
        "expected": 5
      },
      {
        "expr": "findLastCharIndex('banana', 'n')",
        "expected": 4
      },
      {
        "expr": "findLastCharIndex('banana', 'b')",
        "expected": 0
      },
      {
        "expr": "findLastCharIndex('banana', 'x')",
        "expected": -1
      }
    ]
  },
  {
    "id": "1.20",
    "moduleIdx": 1,
    "name": "findLastCharIndexBefore",
    "title": "Пошук останнього входження до певної позиції",
    "level": "Середній рівень",
    "goal": "Напишіть функцію findLastCharIndexBefore(str, target, maxIndex), яка повертає індекс останнього входження target у рядок str, що знаходиться не далі ніж maxIndex (str.lastIndexOf(target, maxIndex)).",
    "reqs": [
      "Використайте str.lastIndexOf(target, maxIndex).",
      "Поверніть результат або -1."
    ],
    "starterParams": "str, target, maxIndex",
    "starterBody": "// Поверніть останній індекс до позиції maxIndex",
    "tests": [
      {
        "expr": "findLastCharIndexBefore('banana', 'a', 4)",
        "expected": 3
      },
      {
        "expr": "findLastCharIndexBefore('banana', 'a', 2)",
        "expected": 1
      },
      {
        "expr": "findLastCharIndexBefore('banana', 'a', 0)",
        "expected": -1
      }
    ]
  },
  {
    "id": "1.21",
    "moduleIdx": 1,
    "name": "countCharOccurrences",
    "title": "Підрахунок кількості входжень символу в рядок",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію countCharOccurrences(str, char), яка підраховує, скільки разів символ char зустрічається у рядку str (враховуючи регістр).",
    "reqs": [
      "Пройдіться циклом for по рядку або скористайтеся indexOf.",
      "Підрахуйте всі точні збіги і поверніть число.",
      "Якщо char або str некоректні — поверніть 0."
    ],
    "starterParams": "str, char",
    "starterBody": "// Підрахуйте входження символу",
    "tests": [
      {
        "expr": "countCharOccurrences('mississippi', 's')",
        "expected": 4
      },
      {
        "expr": "countCharOccurrences('mississippi', 'p')",
        "expected": 2
      },
      {
        "expr": "countCharOccurrences('mississippi', 'm')",
        "expected": 1
      },
      {
        "expr": "countCharOccurrences('mississippi', 'z')",
        "expected": 0
      },
      {
        "expr": "countCharOccurrences('', 'a')",
        "expected": 0
      }
    ]
  },
  {
    "id": "1.22",
    "moduleIdx": 1,
    "name": "allIndicesOf",
    "title": "Пошук усіх індексів входження символу",
    "level": "Середній рівень",
    "goal": "Напишіть функцію allIndicesOf(str, searchStr), яка знаходить і повертає масив усіх індексів (в порядку зростання), на яких searchStr починається у рядку str. Якщо входжень немає — поверніть [].",
    "reqs": [
      "Використайте цикл з indexOf(searchStr, pos).",
      "Збирайте знайдені індекси в масив.",
      "Поверніть масив чисел."
    ],
    "starterParams": "str, searchStr",
    "starterBody": "// Поверніть масив усіх індексів входження",
    "tests": [
      {
        "expr": "allIndicesOf('banana', 'a')",
        "expected": [
          1,
          3,
          5
        ]
      },
      {
        "expr": "allIndicesOf('banana', 'an')",
        "expected": [
          1,
          3
        ]
      },
      {
        "expr": "allIndicesOf('banana', 'z')",
        "expected": []
      },
      {
        "expr": "allIndicesOf('test test test', 'test')",
        "expected": [
          0,
          5,
          10
        ]
      }
    ]
  },
  {
    "id": "1.23",
    "moduleIdx": 1,
    "name": "isCharAtIndexLetter",
    "title": "Перевірка чи символ на індексі є літерою",
    "level": "Середній рівень",
    "goal": "Напишіть функцію isCharAtIndexLetter(str, index), яка перевіряє, чи є символ за індексом index літерою (латинською або кириличною). Поверніть true або false.",
    "reqs": [
      "Отримайте символ str[index]. Якщо він відсутній — поверніть false.",
      "Перевірте символ через регулярний вираз /^[a-zA-Zа-яА-ЯіїєґІЇЄҐ]$/.",
      "Поверніть true або false."
    ],
    "starterParams": "str, index",
    "starterBody": "// Перевірте чи символ є літерою",
    "tests": [
      {
        "expr": "isCharAtIndexLetter('Hello 123', 0)",
        "expected": true
      },
      {
        "expr": "isCharAtIndexLetter('Hello 123', 5)",
        "expected": false
      },
      {
        "expr": "isCharAtIndexLetter('Hello 123', 6)",
        "expected": false
      },
      {
        "expr": "isCharAtIndexLetter('Київ!', 3)",
        "expected": true
      },
      {
        "expr": "isCharAtIndexLetter('Київ!', 4)",
        "expected": false
      }
    ]
  },
  {
    "id": "1.24",
    "moduleIdx": 1,
    "name": "isCharAtIndexDigit",
    "title": "Перевірка чи символ на індексі є цифрою",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію isCharAtIndexDigit(str, index), яка повертає true, якщо символ на індексі index є цифрою від '0' до '9', і false в інших випадках.",
    "reqs": [
      "Отримайте символ str[index]. Якщо індекс некоректний — поверніть false.",
      "Перевірте: ch >= '0' && ch <= '9'.",
      "Поверніть true або false."
    ],
    "starterParams": "str, index",
    "starterBody": "// Перевірте чи символ є цифрою",
    "tests": [
      {
        "expr": "isCharAtIndexDigit('App2026', 3)",
        "expected": true
      },
      {
        "expr": "isCharAtIndexDigit('App2026', 2)",
        "expected": false
      },
      {
        "expr": "isCharAtIndexDigit('Room 9B', 5)",
        "expected": true
      },
      {
        "expr": "isCharAtIndexDigit('Room 9B', 6)",
        "expected": false
      }
    ]
  },
  {
    "id": "1.25",
    "moduleIdx": 1,
    "name": "compareChars",
    "title": "Порівняння двох символів за їх лексикографічним порядком",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію compareChars(str, idx1, idx2), яка порівнює символи str[idx1] та str[idx2]: повертає 1, якщо перший символ більше (має більший charCode); -1, якщо перший менше; і 0, якщо вони однакові або один з індексів некоректний.",
    "reqs": [
      "Перевірте валідність idx1 та idx2 в межах довжини str.",
      "Порівняйте символи: якщо str[idx1] > str[idx2] -> 1; якщо менше -> -1; якщо рівні -> 0."
    ],
    "starterParams": "str, idx1, idx2",
    "starterBody": "// Порівняйте символи за індексами",
    "tests": [
      {
        "expr": "compareChars('cat', 0, 1)",
        "expected": 1
      },
      {
        "expr": "compareChars('cat', 1, 0)",
        "expected": -1
      },
      {
        "expr": "compareChars('cool', 1, 2)",
        "expected": 0
      },
      {
        "expr": "compareChars('a', 0, 5)",
        "expected": 0
      }
    ]
  },
  {
    "id": "1.26",
    "moduleIdx": 1,
    "name": "getMiddleChar",
    "title": "Отримання центрального символу (або пари символів)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію getMiddleChar(str), яка повертає середній символ рядка, якщо довжина непарна, або два середні символи, якщо довжина парна. Якщо рядок порожній — поверніть ''.",
    "reqs": [
      "Якщо довжина непарна: індекс mid = Math.floor(len / 2), поверніть str[mid].",
      "Якщо довжина парна: поверніть str[mid - 1] + str[mid].",
      "Обробіть порожній рядок."
    ],
    "starterParams": "str",
    "starterBody": "// Поверніть центральний символ (або пару)",
    "tests": [
      {
        "expr": "getMiddleChar('test')",
        "expected": "es"
      },
      {
        "expr": "getMiddleChar('testing')",
        "expected": "t"
      },
      {
        "expr": "getMiddleChar('middle')",
        "expected": "dd"
      },
      {
        "expr": "getMiddleChar('A')",
        "expected": "A"
      },
      {
        "expr": "getMiddleChar('')",
        "expected": ""
      }
    ]
  },
  {
    "id": "1.27",
    "moduleIdx": 1,
    "name": "safeAtPolyfill",
    "title": "Поліфіл методу at() для роботи з від'ємними індексами",
    "level": "Середній рівень",
    "goal": "Напишіть власну функцію safeAtPolyfill(str, index), яка емулює поведінку String.prototype.at(index) БЕЗ використання вбудованого методу .at(). Якщо index >= 0, повертається символ з початку; якщо index < 0, рахується з кінця (str[str.length + index]). Якщо індекс виходить за межі — поверніть undefined.",
    "reqs": [
      "Не використовуйте str.at().",
      "Для додатних: str[index]. Для від'ємних: str[str.length + index].",
      "Поверніть undefined якщо індекс поза межами."
    ],
    "starterParams": "str, index",
    "starterBody": "// Емулюйте .at(index) без використання вбудованого .at()",
    "tests": [
      {
        "expr": "safeAtPolyfill('hello', 0)",
        "expected": "h"
      },
      {
        "expr": "safeAtPolyfill('hello', -1)",
        "expected": "o"
      },
      {
        "expr": "safeAtPolyfill('hello', -2)",
        "expected": "l"
      },
      {
        "expr": "safeAtPolyfill('hello', 10)"
      },
      {
        "expr": "safeAtPolyfill('hello', -10)"
      }
    ]
  },
  {
    "id": "1.28",
    "moduleIdx": 1,
    "name": "safeCharAtPolyfill",
    "title": "Поліфіл методу charAt() без використання вбудованого",
    "level": "Базовий рівень",
    "goal": "Напишіть власну функцію safeCharAtPolyfill(str, index), яка емулює String.prototype.charAt(index) без виклику .charAt(). При виході за межі або некоректному індексі повертайте порожній рядок ''.",
    "reqs": [
      "Не використовуйте str.charAt().",
      "Якщо index >= 0 && index < str.length поверніть str[index].",
      "В усіх інших випадках поверніть ''."
    ],
    "starterParams": "str, index",
    "starterBody": "// Емулюйте charAt без використання вбудованого методу",
    "tests": [
      {
        "expr": "safeCharAtPolyfill('world', 0)",
        "expected": "w"
      },
      {
        "expr": "safeCharAtPolyfill('world', 4)",
        "expected": "d"
      },
      {
        "expr": "safeCharAtPolyfill('world', 10)",
        "expected": ""
      },
      {
        "expr": "safeCharAtPolyfill('world', -1)",
        "expected": ""
      }
    ]
  },
  {
    "id": "1.29",
    "moduleIdx": 1,
    "name": "indexOfPolyfill",
    "title": "Ручний алгоритм пошуку підрядка (Поліфіл indexOf)",
    "level": "Просунутий рівень",
    "goal": "Напишіть функцію indexOfPolyfill(str, target), яка реалізує пошук підрядка target у рядку str без використання вбудованого indexOf. Поверніть перший індекс або -1.",
    "reqs": [
      "Не викликайте str.indexOf або str.includes.",
      "Використайте вкладені цикли або перевірку зрізів.",
      "Якщо target порожній рядок '' — поверніть 0.",
      "Якщо збіг знайдено — поверніть індекс початку, інакше -1."
    ],
    "starterParams": "str, target",
    "starterBody": "// Знайдіть індекс target вручну без indexOf",
    "tests": [
      {
        "expr": "indexOfPolyfill('javascript', 'script')",
        "expected": 4
      },
      {
        "expr": "indexOfPolyfill('banana', 'na')",
        "expected": 2
      },
      {
        "expr": "indexOfPolyfill('banana', 'z')",
        "expected": -1
      },
      {
        "expr": "indexOfPolyfill('hello', '')",
        "expected": 0
      }
    ]
  },
  {
    "id": "1.30",
    "moduleIdx": 1,
    "name": "isAsciiOnly",
    "title": "Перевірка чи рядок містить виключно ASCII символи",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію isAsciiOnly(str), яка перевіряє, чи всі символи в рядку мають кодову точку <= 127 (базова таблиця ASCII). Поверніть true, якщо всі символи ASCII, і false, якщо знайдено хоча б один не-ASCII символ (кирилиця, емодзі, акценти тощо).",
    "reqs": [
      "Перевірте коди через str.charCodeAt(i).",
      "Якщо code > 127 поверніть false.",
      "Якщо перевірка пройшла для всіх символів — поверніть true."
    ],
    "starterParams": "str",
    "starterBody": "// Перевірте чи містить рядок тільки ASCII",
    "tests": [
      {
        "expr": "isAsciiOnly('Hello World 123!')",
        "expected": true
      },
      {
        "expr": "isAsciiOnly('Привіт!')",
        "expected": false
      },
      {
        "expr": "isAsciiOnly('Café')",
        "expected": false
      },
      {
        "expr": "isAsciiOnly('Coding 🚀')",
        "expected": false
      }
    ]
  },
  {
    "id": "2.1",
    "moduleIdx": 2,
    "name": "concatWithPlus",
    "title": "Конкатенація за допомогою оператора +",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію concatWithPlus(first, second, separator), яка об'єднує два рядки через заданий роздільник за допомогою оператора +. Якщо роздільник не задано — використовуйте один пробіл ' ' за замовчуванням.",
    "reqs": [
      "Використайте оператор + для з'єднання.",
      "Якщо separator === undefined, встановіть ' '.",
      "Поверніть об'єднаний рядок."
    ],
    "starterParams": "first, second, separator = ' '",
    "starterBody": "// Об'єднайте рядки через оператор +",
    "tests": [
      {
        "expr": "concatWithPlus('Hello', 'World')",
        "expected": "Hello World"
      },
      {
        "expr": "concatWithPlus('Frontend', 'Camp', ' - ')",
        "expected": "Frontend - Camp"
      },
      {
        "expr": "concatWithPlus('2026', 'JS', '/')",
        "expected": "2026/JS"
      }
    ]
  },
  {
    "id": "2.2",
    "moduleIdx": 2,
    "name": "concatWithMethod",
    "title": "Конкатенація за допомогою методу concat()",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію concatWithMethod(base, ...strings), яка використовує метод base.concat(...strings) для послідовного з'єднання базового рядка з довільною кількістю додаткових рядків.",
    "reqs": [
      "Використайте метод String.prototype.concat.",
      "Переконайтеся, що base є рядком.",
      "Поверніть результат виклику base.concat(...strings)."
    ],
    "starterParams": "base, ...strings",
    "starterBody": "// Об'єднайте рядки через base.concat(...)",
    "tests": [
      {
        "expr": "concatWithMethod('A', 'B', 'C', 'D')",
        "expected": "ABCD"
      },
      {
        "expr": "concatWithMethod('Hello', ', ', 'World', '!')",
        "expected": "Hello, World!"
      },
      {
        "expr": "concatWithMethod('Single')",
        "expected": "Single"
      }
    ]
  },
  {
    "id": "2.3",
    "moduleIdx": 2,
    "name": "buildUserGreeting",
    "title": "Інтерполяція шаблонів: привітання користувача",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію buildUserGreeting(name, age, city), яка повертає шаблонний рядок у форматі: 'Привіт, мене звати {name}, мені {age} р., і я з міста {city}.'.",
    "reqs": [
      "Використайте зворотні лапки (шаблонний літерал `...`).",
      "Підставте змінні через ${name}, ${age}, ${city}.",
      "Поверніть відформатований рядок."
    ],
    "starterParams": "name, age, city",
    "starterBody": "// Сформуйте привітання через шаблонні рядки `${...}`",
    "tests": [
      {
        "expr": "buildUserGreeting('Олена', 22, 'Київ')",
        "expected": "Привіт, мене звати Олена, мені 22 р., і я з міста Київ."
      },
      {
        "expr": "buildUserGreeting('Тарас', 28, 'Львів')",
        "expected": "Привіт, мене звати Тарас, мені 28 р., і я з міста Львів."
      }
    ]
  },
  {
    "id": "2.4",
    "moduleIdx": 2,
    "name": "formatPriceTag",
    "title": "Шаблонний рядок з обчисленням ціни та валюти",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію formatPriceTag(item, price, qty, currency), яка повертає рядок: '{item} x{qty} = {total} {currency}', де total — це добуток (price * qty), округлений до 2 знаків після коми (.toFixed(2)).",
    "reqs": [
      "Обчисліть суму: (price * qty).toFixed(2).",
      "Сформуйте рядок за допомогою шаблонного літералу.",
      "Поверніть результат."
    ],
    "starterParams": "item, price, qty, currency = 'грн'",
    "starterBody": "// Відформатуйте цінник за допомогою шаблону",
    "tests": [
      {
        "expr": "formatPriceTag('Кава', 45.5, 2, 'грн')",
        "expected": "Кава x2 = 91.00 грн"
      },
      {
        "expr": "formatPriceTag('Круасан', 30.0, 3, '₴')",
        "expected": "Круасан x3 = 90.00 ₴"
      }
    ]
  },
  {
    "id": "2.5",
    "moduleIdx": 2,
    "name": "toUpperCaseSafe",
    "title": "Безпечне переведення рядка у верхній регістр",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію toUpperCaseSafe(str), яка переводить переданий рядок у верхній регістр через str.toUpperCase(). Якщо передано не рядок — поверніть порожній рядок ''.",
    "reqs": [
      "Перевірте: typeof str === 'string'.",
      "Поверніть str.toUpperCase().",
      "Для не-рядків поверніть ''."
    ],
    "starterParams": "str",
    "starterBody": "// Переведіть рядок у верхній регістр",
    "tests": [
      {
        "expr": "toUpperCaseSafe('javascript')",
        "expected": "JAVASCRIPT"
      },
      {
        "expr": "toUpperCaseSafe('Київ')",
        "expected": "КИЇВ"
      },
      {
        "expr": "toUpperCaseSafe(null)",
        "expected": ""
      },
      {
        "expr": "toUpperCaseSafe(undefined)",
        "expected": ""
      }
    ]
  },
  {
    "id": "2.6",
    "moduleIdx": 2,
    "name": "toLowerCaseSafe",
    "title": "Безпечне переведення рядка у нижній регістр",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію toLowerCaseSafe(str), яка переводить переданий рядок у нижній регістр через str.toLowerCase(). Якщо передано не рядок — поверніть порожній рядок ''.",
    "reqs": [
      "Перевірте: typeof str === 'string'.",
      "Поверніть str.toLowerCase().",
      "Для не-рядків поверніть ''."
    ],
    "starterParams": "str",
    "starterBody": "// Переведіть рядок у нижній регістр",
    "tests": [
      {
        "expr": "toLowerCaseSafe('REACT')",
        "expected": "react"
      },
      {
        "expr": "toLowerCaseSafe('ЛЬВІВ')",
        "expected": "львів"
      },
      {
        "expr": "toLowerCaseSafe(123)",
        "expected": ""
      }
    ]
  },
  {
    "id": "2.7",
    "moduleIdx": 2,
    "name": "capitalizeFirstLetter",
    "title": "Капіталізація першої літери слова",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію capitalizeFirstLetter(word), яка робить першу літеру слова великою, а всі інші залишає без змін (наприклад, 'developer' -> 'Developer'). Якщо передано порожній рядок — поверніть ''.",
    "reqs": [
      "Отримайте першу літеру word[0].toUpperCase().",
      "Додайте решту слова word.slice(1).",
      "Обробіть порожній рядок."
    ],
    "starterParams": "word",
    "starterBody": "// Зробіть першу літеру великою",
    "tests": [
      {
        "expr": "capitalizeFirstLetter('developer')",
        "expected": "Developer"
      },
      {
        "expr": "capitalizeFirstLetter('javascript')",
        "expected": "Javascript"
      },
      {
        "expr": "capitalizeFirstLetter('a')",
        "expected": "A"
      },
      {
        "expr": "capitalizeFirstLetter('')",
        "expected": ""
      }
    ]
  },
  {
    "id": "2.8",
    "moduleIdx": 2,
    "name": "uncapitalizeFirstLetter",
    "title": "Переведення першої літери у нижній регістр",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію uncapitalizeFirstLetter(word), яка робить першу літеру слова маленькою, а решту залишає без змін ('UserName' -> 'userName').",
    "reqs": [
      "Використайте word[0].toLowerCase() + word.slice(1).",
      "Обробіть порожній рядок."
    ],
    "starterParams": "word",
    "starterBody": "// Зробіть першу літеру маленькою",
    "tests": [
      {
        "expr": "uncapitalizeFirstLetter('UserName')",
        "expected": "userName"
      },
      {
        "expr": "uncapitalizeFirstLetter('Component')",
        "expected": "component"
      },
      {
        "expr": "uncapitalizeFirstLetter('A')",
        "expected": "a"
      }
    ]
  },
  {
    "id": "2.9",
    "moduleIdx": 2,
    "name": "swapCase",
    "title": "Інверсія регістру кожного символу рядка",
    "level": "Середній рівень",
    "goal": "Напишіть функцію swapCase(str), яка замінює кожну велику літеру на маленьку, а маленьку — на велику ('Hello World' -> 'hELLO wORLD'). Символи без регістру (пробіли, цифри) залишаються без змін.",
    "reqs": [
      "Пройдіться по символах рядка.",
      "Якщо символ дорівнює своїй великій версії — переведіть у нижній регістр, і навпаки.",
      "Об'єднайте та поверніть новий рядок."
    ],
    "starterParams": "str",
    "starterBody": "// Інвертуйте регістр усіх літер",
    "tests": [
      {
        "expr": "swapCase('Hello World')",
        "expected": "hELLO wORLD"
      },
      {
        "expr": "swapCase('JavaScript 2026')",
        "expected": "jAVAsCRIPT 2026"
      },
      {
        "expr": "swapCase('Kyiv')",
        "expected": "kYIV"
      }
    ]
  },
  {
    "id": "2.10",
    "moduleIdx": 2,
    "name": "trimWhitespaces",
    "title": "Очищення пробілів з обох кінців: trim()",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію trimWhitespaces(str), яка видаляє пробільні символи (пробіли, табуляції, переноси рядків) з початку та кінця рядка за допомогою str.trim().",
    "reqs": [
      "Використайте метод str.trim().",
      "Якщо передано не рядок — поверніть ''."
    ],
    "starterParams": "str",
    "starterBody": "// Видаліть пробіли з обох боків",
    "tests": [
      {
        "expr": "trimWhitespaces('   hello world   ')",
        "expected": "hello world"
      },
      {
        "expr": "trimWhitespaces('\\t\\n  test  \\n')",
        "expected": "test"
      },
      {
        "expr": "trimWhitespaces('no-spaces')",
        "expected": "no-spaces"
      }
    ]
  },
  {
    "id": "2.11",
    "moduleIdx": 2,
    "name": "trimLeadingWhitespaces",
    "title": "Очищення пробілів лише на початку: trimStart()",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію trimLeadingWhitespaces(str), яка видаляє пробіли тільки на початку рядка за допомогою str.trimStart(), залишаючи хвостові пробіли недоторканими.",
    "reqs": [
      "Використайте str.trimStart().",
      "Обробіть не-рядки."
    ],
    "starterParams": "str",
    "starterBody": "// Видаліть пробіли на початку рядка",
    "tests": [
      {
        "expr": "trimLeadingWhitespaces('   hello   ')",
        "expected": "hello   "
      },
      {
        "expr": "trimLeadingWhitespaces('   code')",
        "expected": "code"
      }
    ]
  },
  {
    "id": "2.12",
    "moduleIdx": 2,
    "name": "trimTrailingWhitespaces",
    "title": "Очищення пробілів лише в кінці: trimEnd()",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію trimTrailingWhitespaces(str), яка видаляє пробіли тільки в кінці рядка за допомогою str.trimEnd(), зберігаючи початкові пробіли.",
    "reqs": [
      "Використайте str.trimEnd().",
      "Обробіть не-рядки."
    ],
    "starterParams": "str",
    "starterBody": "// Видаліть пробіли в кінці рядка",
    "tests": [
      {
        "expr": "trimTrailingWhitespaces('   hello   ')",
        "expected": "   hello"
      },
      {
        "expr": "trimTrailingWhitespaces('code   ')",
        "expected": "code"
      }
    ]
  },
  {
    "id": "2.13",
    "moduleIdx": 2,
    "name": "repeatString",
    "title": "Повторення рядка через repeat()",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію repeatString(str, times), яка повторює рядок str задану кількість разів times за допомогою методу str.repeat(times). Якщо times <= 0 — поверніть ''.",
    "reqs": [
      "Перевірте, чи times >= 0.",
      "Поверніть str.repeat(times).",
      "Якщо times <= 0, поверніть ''."
    ],
    "starterParams": "str, times",
    "starterBody": "// Повторіть рядок через str.repeat()",
    "tests": [
      {
        "expr": "repeatString('abc', 3)",
        "expected": "abcabcabc"
      },
      {
        "expr": "repeatString('*', 5)",
        "expected": "*****"
      },
      {
        "expr": "repeatString('hello', 0)",
        "expected": ""
      },
      {
        "expr": "repeatString('hi', -1)",
        "expected": ""
      }
    ]
  },
  {
    "id": "2.14",
    "moduleIdx": 2,
    "name": "repeatPolyfill",
    "title": "Поліфіл repeat() без використання вбудованого методу",
    "level": "Середній рівень",
    "goal": "Напишіть власну функцію repeatPolyfill(str, count), яка повторює рядок str count разів БЕЗ використання str.repeat(). Використайте звичайний цикл for або накопичувач рядка.",
    "reqs": [
      "Не використовуйте str.repeat().",
      "Якщо count <= 0 поверніть ''.",
      "Поверніть результат повторення."
    ],
    "starterParams": "str, count",
    "starterBody": "// Реалізуйте повторення рядка вручну",
    "tests": [
      {
        "expr": "repeatPolyfill('Na', 4)",
        "expected": "NaNaNaNa"
      },
      {
        "expr": "repeatPolyfill('!', 3)",
        "expected": "!!!"
      },
      {
        "expr": "repeatPolyfill('text', 0)",
        "expected": ""
      }
    ]
  },
  {
    "id": "2.15",
    "moduleIdx": 2,
    "name": "padStringStart",
    "title": "Доповнення рядка з початку: padStart()",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію padStringStart(str, targetLength, padChar), яка доповнює рядок зліва символом padChar до досягнення довжини targetLength за допомогою str.padStart(targetLength, padChar).",
    "reqs": [
      "Використайте str.padStart(targetLength, padChar).",
      "Якщо padChar не передано, браузер використовує пробіл за замовчуванням."
    ],
    "starterParams": "str, targetLength, padChar = ' '",
    "starterBody": "// Доповніть рядок з початку через padStart",
    "tests": [
      {
        "expr": "padStringStart('5', 3, '0')",
        "expected": "005"
      },
      {
        "expr": "padStringStart('42', 5, '0')",
        "expected": "00042"
      },
      {
        "expr": "padStringStart('hello', 8, '.')",
        "expected": "...hello"
      }
    ]
  },
  {
    "id": "2.16",
    "moduleIdx": 2,
    "name": "padStringEnd",
    "title": "Доповнення рядка з кінця: padEnd()",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію padStringEnd(str, targetLength, padChar), яка доповнює рядок справа символом padChar до заданої довжини targetLength за допомогою str.padEnd(targetLength, padChar).",
    "reqs": [
      "Використайте str.padEnd(targetLength, padChar).",
      "Поверніть відформатований рядок."
    ],
    "starterParams": "str, targetLength, padChar = ' '",
    "starterBody": "// Доповніть рядок з кінця через padEnd",
    "tests": [
      {
        "expr": "padStringEnd('code', 8, '-')",
        "expected": "code----"
      },
      {
        "expr": "padStringEnd('10', 4, '0')",
        "expected": "1000"
      },
      {
        "expr": "padStringEnd('test', 4, '*')",
        "expected": "test"
      }
    ]
  },
  {
    "id": "2.17",
    "moduleIdx": 2,
    "name": "formatOrderNumber",
    "title": "Генерація номера замовлення з лідируючими нулями",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію formatOrderNumber(id, digits = 6, prefix = '#ORD-'), яка приймає числовий або рядковий id і повертає рядок формату '#ORD-000042' (де число доповнено нулями до digits знаків).",
    "reqs": [
      "Приведіть id до рядка та доповніть зліва нулями через .padStart(digits, '0').",
      "Додайте префікс prefix на початок і поверніть результат."
    ],
    "starterParams": "id, digits = 6, prefix = '#ORD-'",
    "starterBody": "// Сформуйте номер замовлення із заповненням нулями",
    "tests": [
      {
        "expr": "formatOrderNumber(42)",
        "expected": "#ORD-000042"
      },
      {
        "expr": "formatOrderNumber(7, 4, 'INV-')",
        "expected": "INV-0007"
      },
      {
        "expr": "formatOrderNumber(123456, 6)",
        "expected": "#ORD-123456"
      }
    ]
  },
  {
    "id": "2.18",
    "moduleIdx": 2,
    "name": "splitByComma",
    "title": "Розбиття списку через кому з очищенням пробілів",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію splitByComma(str), яка приймає рядок елементів, розділених комами (наприклад, 'apple, banana, cherry'), розбиває його на масив через split(',') та очищає кожен елемент від зайвих пробілів через trim().",
    "reqs": [
      "Розбийте рядок за комою: str.split(',').",
      "Застосуйте .map(item => item.trim()) для очищення пробілів.",
      "Якщо рядок порожній — поверніть []."
    ],
    "starterParams": "str",
    "starterBody": "// Розбийте рядок за комою та очистіть пробіли",
    "tests": [
      {
        "expr": "splitByComma('apple, banana, cherry')",
        "expected": [
          "apple",
          "banana",
          "cherry"
        ]
      },
      {
        "expr": "splitByComma('HTML,  CSS  ,  JS')",
        "expected": [
          "HTML",
          "CSS",
          "JS"
        ]
      },
      {
        "expr": "splitByComma('')",
        "expected": []
      }
    ]
  },
  {
    "id": "2.19",
    "moduleIdx": 2,
    "name": "splitIntoWords",
    "title": "Розбиття тексту на слова з урахуванням кількох пробілів",
    "level": "Середній рівень",
    "goal": "Напишіть функцію splitIntoWords(sentence), яка розбиває речення на масив слів, ігноруючи множинні пробіли між словами та на краях тексту (використовуючи split(/\\s+/)). Якщо речення порожнє або містить лише пробіли — поверніть [].",
    "reqs": [
      "Очистіть краї речення через trim().",
      "Розбийте за регулярним виразом /\\s+/.",
      "Якщо рядок порожній — поверніть []."
    ],
    "starterParams": "sentence",
    "starterBody": "// Розбийте текст на масив слів",
    "tests": [
      {
        "expr": "splitIntoWords('Hello   world from  JavaScript')",
        "expected": [
          "Hello",
          "world",
          "from",
          "JavaScript"
        ]
      },
      {
        "expr": "splitIntoWords('   Only one   ')",
        "expected": [
          "Only",
          "one"
        ]
      },
      {
        "expr": "splitIntoWords('   ')",
        "expected": []
      }
    ]
  },
  {
    "id": "2.20",
    "moduleIdx": 2,
    "name": "splitWithLimit",
    "title": "Розбиття рядка з лімітом кількості частин: split(sep, limit)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію splitWithLimit(str, separator, limit), яка використовує другий аргумент методу split: str.split(separator, limit) для отримання не більше ніж limit перших елементів.",
    "reqs": [
      "Використайте str.split(separator, limit).",
      "Поверніть отриманий масив рядків."
    ],
    "starterParams": "str, separator, limit",
    "starterBody": "// Розбийте рядок з обмеженням кількості елементів",
    "tests": [
      {
        "expr": "splitWithLimit('a-b-c-d-e', '-', 3)",
        "expected": [
          "a",
          "b",
          "c"
        ]
      },
      {
        "expr": "splitWithLimit('one,two,three', ',', 1)",
        "expected": [
          "one"
        ]
      },
      {
        "expr": "splitWithLimit('x y z', ' ', 5)",
        "expected": [
          "x",
          "y",
          "z"
        ]
      }
    ]
  },
  {
    "id": "2.21",
    "moduleIdx": 2,
    "name": "splitIntoCharacters",
    "title": "Коректне розбиття рядка на масив символів",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію splitIntoCharacters(str), яка коректно перетворює рядок у масив символів за допомогою спред-оператора [...str] або Array.from(str) (що зберігає цілісність емодзі та юнікоду).",
    "reqs": [
      "Не використовуйте str.split('') щоб не розривати сурогатні пари.",
      "Використайте [...str] або Array.from(str).",
      "Поверніть масив символів."
    ],
    "starterParams": "str",
    "starterBody": "// Розбийте рядок на символи зі збереженням юнікоду",
    "tests": [
      {
        "expr": "splitIntoCharacters('abc')",
        "expected": [
          "a",
          "b",
          "c"
        ]
      },
      {
        "expr": "splitIntoCharacters('🚀✨')",
        "expected": [
          "🚀",
          "✨"
        ]
      },
      {
        "expr": "splitIntoCharacters('')",
        "expected": []
      }
    ]
  },
  {
    "id": "2.22",
    "moduleIdx": 2,
    "name": "reverseStringManual",
    "title": "Реверс рядка через цикл (без reverse())",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію reverseStringManual(str), яка перевертає рядок задом наперед за допомогою циклу for, не використовуючи вбудований метод масиву .reverse().",
    "reqs": [
      "Створіть порожній рядок-накопичувач.",
      "Пройдіться циклом від останнього символу (str.length - 1) до 0.",
      "Поверніть отриманий перевернутий рядок."
    ],
    "starterParams": "str",
    "starterBody": "// Переверніть рядок циклом",
    "tests": [
      {
        "expr": "reverseStringManual('hello')",
        "expected": "olleh"
      },
      {
        "expr": "reverseStringManual('JavaScript')",
        "expected": "tpircSavaJ"
      },
      {
        "expr": "reverseStringManual('')",
        "expected": ""
      }
    ]
  },
  {
    "id": "2.23",
    "moduleIdx": 2,
    "name": "reverseStringFast",
    "title": "Швидкий реверс юнікод-рядка через спред та reverse()",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію reverseStringFast(str), яка перевертає рядок через [...str].reverse().join(''). Це дозволяє коректно перевертати рядки, що містять емодзі.",
    "reqs": [
      "Розгорніть рядок у масив: [...str].",
      "Застосуйте .reverse() та з'єднайте назад через .join('').",
      "Поверніть новий рядок."
    ],
    "starterParams": "str",
    "starterBody": "// Переверніть рядок через [...str].reverse().join('')",
    "tests": [
      {
        "expr": "reverseStringFast('привіт')",
        "expected": "тівирп"
      },
      {
        "expr": "reverseStringFast('12345')",
        "expected": "54321"
      },
      {
        "expr": "reverseStringFast('🚀✨')",
        "expected": "✨🚀"
      }
    ]
  },
  {
    "id": "2.24",
    "moduleIdx": 2,
    "name": "joinWordsWithDash",
    "title": "Збирання масиву слів у kebab-рядок",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію joinWordsWithDash(words), яка приймає масив слів і об'єднує їх у єдиний рядок через дефіс '-', приводячи всі слова до нижнього регістру.",
    "reqs": [
      "Перевірте, чи words є масивом.",
      "Приведіть кожне слово до нижнього регістру через .map(w => String(w).toLowerCase()).",
      "Об'єднайте через .join('-')."
    ],
    "starterParams": "words",
    "starterBody": "// З'єднайте слова дефісом у нижньому регістрі",
    "tests": [
      {
        "expr": "joinWordsWithDash(['Learn', 'JavaScript', 'Fast'])",
        "expected": "learn-javascript-fast"
      },
      {
        "expr": "joinWordsWithDash(['Super', 'UI', 'Component'])",
        "expected": "super-ui-component"
      },
      {
        "expr": "joinWordsWithDash([])",
        "expected": ""
      }
    ]
  },
  {
    "id": "2.25",
    "moduleIdx": 2,
    "name": "normalizeSpaces",
    "title": "Нормалізація пробілів у рядку",
    "level": "Середній рівень",
    "goal": "Напишіть функцію normalizeSpaces(str), яка замінює будь-які послідовності кількох пробільних символів (пробіли, табуляції, нові рядки) на один звичайний пробіл, а також прибирає пробіли на початку та в кінці.",
    "reqs": [
      "Використайте trim() для очищення країв.",
      "Замініть послідовності пробілів через .replace(/\\s+/g, ' ').",
      "Поверніть нормалізований рядок."
    ],
    "starterParams": "str",
    "starterBody": "// Нормалізуйте пробіли в рядку",
    "tests": [
      {
        "expr": "normalizeSpaces('   This    is    a     test   ')",
        "expected": "This is a test"
      },
      {
        "expr": "normalizeSpaces('Hello\\n\\t  World')",
        "expected": "Hello World"
      },
      {
        "expr": "normalizeSpaces('OneWord')",
        "expected": "OneWord"
      }
    ]
  },
  {
    "id": "2.26",
    "moduleIdx": 2,
    "name": "truncateStringWithEllipsis",
    "title": "Скорочення довгого тексту з додаванням трикрапки",
    "level": "Середній рівень",
    "goal": "Напишіть функцію truncateStringWithEllipsis(str, maxLength), яка скорочує рядок, якщо його довжина перевищує maxLength. Результуючий рядок (разом із '...') повинен мати довжину рівно maxLength (тобто відрізається (maxLength - 3) символів і додається '...'). Якщо довжина рядка менша або рівна maxLength — поверніть str без змін.",
    "reqs": [
      "Якщо str.length <= maxLength — поверніть str.",
      "Якщо maxLength <= 3 — поверніть str.slice(0, maxLength).",
      "В іншому випадку поверніть str.slice(0, maxLength - 3) + '...'."
    ],
    "starterParams": "str, maxLength",
    "starterBody": "// Скоротіть рядок з трикрапкою",
    "tests": [
      {
        "expr": "truncateStringWithEllipsis('JavaScript is awesome', 14)",
        "expected": "JavaScript ..."
      },
      {
        "expr": "truncateStringWithEllipsis('Short', 10)",
        "expected": "Short"
      },
      {
        "expr": "truncateStringWithEllipsis('ExactLength', 11)",
        "expected": "ExactLength"
      },
      {
        "expr": "truncateStringWithEllipsis('Long text', 3)",
        "expected": "Lon"
      }
    ]
  },
  {
    "id": "2.27",
    "moduleIdx": 2,
    "name": "stripPunctuation",
    "title": "Очищення рядка від знаків пунктуації",
    "level": "Середній рівень",
    "goal": "Напишіть функцію stripPunctuation(str), яка видаляє всі основні розділові знаки (. , ! ? ; : - — \" ' ( ) [ ]) з переданого рядка, залишаючи літери, цифри та пробіли.",
    "reqs": [
      "Використайте регулярний вираз для видалення пунктуації: /[.,!?;:\\-\\—\"'()\\[\\]]/g.",
      "Замініть їх на порожній рядок ''.",
      "Поверніть очищений рядок."
    ],
    "starterParams": "str",
    "starterBody": "// Видаліть знаки пунктуації з рядка",
    "tests": [
      {
        "expr": "stripPunctuation('Привіт, світе! Як справи?')",
        "expected": "Привіт світе Як справи"
      },
      {
        "expr": "stripPunctuation('Hello, (World);: - yes!')",
        "expected": "Hello World  yes"
      }
    ]
  },
  {
    "id": "2.28",
    "moduleIdx": 2,
    "name": "wrapInTags",
    "title": "Огортання тексту в HTML-теги",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію wrapInTags(text, tagName, className), яка огортає рядок text у парний HTML-тег <tagName>text</tagName>. Якщо передано className, додайте атрибут class: `<tagName class=\"${className}\">${text}</tagName>`.",
    "reqs": [
      "Якщо className задано: `<${tagName} class=\"${className}\">${text}</${tagName}>`.",
      "Якщо className немає: `<${tagName}>${text}</${tagName}>`.",
      "Поверніть сформований HTML рядок."
    ],
    "starterParams": "text, tagName, className",
    "starterBody": "// Огорніть текст в HTML-тег",
    "tests": [
      {
        "expr": "wrapInTags('Hello', 'b')",
        "expected": "<b>Hello</b>"
      },
      {
        "expr": "wrapInTags('Alert!', 'div', 'danger')",
        "expected": "<div class=\"danger\">Alert!</div>"
      },
      {
        "expr": "wrapInTags('Click me', 'button', 'btn btn-primary')",
        "expected": "<button class=\"btn btn-primary\">Click me</button>"
      }
    ]
  },
  {
    "id": "2.29",
    "moduleIdx": 2,
    "name": "duplicateVowels",
    "title": "Подвоєння голосних літер у рядку",
    "level": "Середній рівень",
    "goal": "Напишіть функцію duplicateVowels(str), яка знаходить кожну голосну літеру (англійську a, e, i, o, u або українську а, е, є, и, і, ї, о, у, ю, я) і дублює її, зберігаючи вихідний регістр ('book' -> 'booook', 'JS' -> 'JS').",
    "reqs": [
      "Визначте набір голосних літер.",
      "Пройдіться по символах і, якщо символ є голосною, додайте його двічі.",
      "Поверніть отриманий рядок."
    ],
    "starterParams": "str",
    "starterBody": "// Подвойте всі голосні літери",
    "tests": [
      {
        "expr": "duplicateVowels('hello')",
        "expected": "heelloo"
      },
      {
        "expr": "duplicateVowels('Київ')",
        "expected": "Кииїїв"
      },
      {
        "expr": "duplicateVowels('sky')",
        "expected": "sky"
      }
    ]
  },
  {
    "id": "2.30",
    "moduleIdx": 2,
    "name": "removeVowels",
    "title": "Видалення всіх голосних літер з рядка",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію removeVowels(str), яка видаляє всі голосні літери (латинські та українські, незалежно від регістру) з переданого рядка.",
    "reqs": [
      "Використайте регулярний вираз або цикл з фільтрацією.",
      "Поверніть рядок без голосних."
    ],
    "starterParams": "str",
    "starterBody": "// Видаліть усі голосні літери",
    "tests": [
      {
        "expr": "removeVowels('JavaScript')",
        "expected": "JvScrpt"
      },
      {
        "expr": "removeVowels('Frontend')",
        "expected": "Frntnd"
      },
      {
        "expr": "removeVowels('Україна')",
        "expected": "крн"
      }
    ]
  },
  {
    "id": "3.1",
    "moduleIdx": 3,
    "name": "checkStartsWith",
    "title": "Перевірка префіксу через startsWith()",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію checkStartsWith(str, prefix), яка повертає true, якщо рядок str починається з prefix (використовуючи str.startsWith(prefix)), і false в іншому випадку.",
    "reqs": [
      "Використайте str.startsWith(prefix).",
      "Обробіть не-рядкові аргументи (поверніть false)."
    ],
    "starterParams": "str, prefix",
    "starterBody": "// Перевірте префікс рядка",
    "tests": [
      {
        "expr": "checkStartsWith('https://camp.itstep.org', 'https://')",
        "expected": true
      },
      {
        "expr": "checkStartsWith('http://example.com', 'https://')",
        "expected": false
      },
      {
        "expr": "checkStartsWith('Hello', 'He')",
        "expected": true
      },
      {
        "expr": "checkStartsWith('Hello', 'he')",
        "expected": false
      }
    ]
  },
  {
    "id": "3.2",
    "moduleIdx": 3,
    "name": "checkStartsWithPosition",
    "title": "Перевірка префіксу з позиції: startsWith(prefix, pos)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію checkStartsWithPosition(str, prefix, position), яка перевіряє, чи починається підрядок str з prefix саме з індексу position.",
    "reqs": [
      "Використайте str.startsWith(prefix, position).",
      "Поверніть true або false."
    ],
    "starterParams": "str, prefix, position",
    "starterBody": "// Перевірте префікс з конкретної позиції",
    "tests": [
      {
        "expr": "checkStartsWithPosition('const name = Ivan;', 'name', 6)",
        "expected": true
      },
      {
        "expr": "checkStartsWithPosition('const name = Ivan;', 'name', 0)",
        "expected": false
      },
      {
        "expr": "checkStartsWithPosition('banana', 'na', 2)",
        "expected": true
      }
    ]
  },
  {
    "id": "3.3",
    "moduleIdx": 3,
    "name": "checkEndsWith",
    "title": "Перевірка суфіксу через endsWith()",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію checkEndsWith(str, suffix), яка повертає true, якщо рядок str закінчується на suffix (використовуючи str.endsWith(suffix)), і false в іншому випадку.",
    "reqs": [
      "Використайте str.endsWith(suffix).",
      "Обробіть не-рядки."
    ],
    "starterParams": "str, suffix",
    "starterBody": "// Перевірте суфікс рядка",
    "tests": [
      {
        "expr": "checkEndsWith('index.html', '.html')",
        "expected": true
      },
      {
        "expr": "checkEndsWith('style.css', '.js')",
        "expected": false
      },
      {
        "expr": "checkEndsWith('script.min.js', '.js')",
        "expected": true
      }
    ]
  },
  {
    "id": "3.4",
    "moduleIdx": 3,
    "name": "checkEndsWithLength",
    "title": "Перевірка закінчення частини рядка: endsWith(suffix, length)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію checkEndsWithLength(str, suffix, length), яка перевіряє, чи закінчуються перші length символів рядка str на suffix.",
    "reqs": [
      "Використайте str.endsWith(suffix, length).",
      "Поверніть true або false."
    ],
    "starterParams": "str, suffix, length",
    "starterBody": "// Перевірте закінчення перших length символів",
    "tests": [
      {
        "expr": "checkEndsWithLength('hello world', 'hello', 5)",
        "expected": true
      },
      {
        "expr": "checkEndsWithLength('javascript', 'java', 4)",
        "expected": true
      },
      {
        "expr": "checkEndsWithLength('javascript', 'script', 4)",
        "expected": false
      }
    ]
  },
  {
    "id": "3.5",
    "moduleIdx": 3,
    "name": "extractWithSlice",
    "title": "Витяг підрядка за допомогою slice(start, end)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію extractWithSlice(str, start, end), яка повертає витягнений підрядок за допомогою str.slice(start, end). Зверніть увагу, що slice підтримує від'ємні індекси, які відраховуються від кінця рядка.",
    "reqs": [
      "Використайте метод str.slice(start, end).",
      "Обробіть випадок, коли end не передано: str.slice(start)."
    ],
    "starterParams": "str, start, end",
    "starterBody": "// Витягніть підрядок через slice",
    "tests": [
      {
        "expr": "extractWithSlice('The quick brown fox', 4, 9)",
        "expected": "quick"
      },
      {
        "expr": "extractWithSlice('JavaScript', -6)",
        "expected": "Script"
      },
      {
        "expr": "extractWithSlice('JavaScript', 0, 4)",
        "expected": "Java"
      },
      {
        "expr": "extractWithSlice('JavaScript', 4, -2)",
        "expected": "Scri"
      }
    ]
  },
  {
    "id": "3.6",
    "moduleIdx": 3,
    "name": "extractWithSubstring",
    "title": "Витяг підрядка за допомогою substring(start, end)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію extractWithSubstring(str, start, end), яка витягує фрагмент за допомогою str.substring(start, end). Пам'ятайте, що якщо start > end, метод substring автоматично міняє аргументи місцями, а від'ємні значення перетворює на 0.",
    "reqs": [
      "Використайте str.substring(start, end).",
      "Поверніть результат."
    ],
    "starterParams": "str, start, end",
    "starterBody": "// Витягніть фрагмент через substring",
    "tests": [
      {
        "expr": "extractWithSubstring('JavaScript', 4, 10)",
        "expected": "Script"
      },
      {
        "expr": "extractWithSubstring('JavaScript', 10, 4)",
        "expected": "Script"
      },
      {
        "expr": "extractWithSubstring('JavaScript', -5, 4)",
        "expected": "Java"
      }
    ]
  },
  {
    "id": "3.7",
    "moduleIdx": 3,
    "name": "sliceVsSubstringComparison",
    "title": "Порівняльний аналіз роботи slice проти substring",
    "level": "Середній рівень",
    "goal": "Напишіть функцію sliceVsSubstringComparison(str, start, end), яка повертає об'єкт з результатами виконання обох методів: { sliceRes: str.slice(start, end), substringRes: str.substring(start, end), areEqual: boolean }.",
    "reqs": [
      "Обчисліть sliceRes через str.slice(start, end).",
      "Обчисліть substringRes через str.substring(start, end).",
      "Встановіть areEqual: sliceRes === substringRes."
    ],
    "starterParams": "str, start, end",
    "starterBody": "// Порівняйте поведінку slice та substring",
    "tests": [
      {
        "expr": "sliceVsSubstringComparison('JavaScript', 0, 4)",
        "expected": {
          "sliceRes": "Java",
          "substringRes": "Java",
          "areEqual": true
        }
      },
      {
        "expr": "sliceVsSubstringComparison('JavaScript', 4, 0)",
        "expected": {
          "sliceRes": "",
          "substringRes": "Java",
          "areEqual": false
        }
      }
    ]
  },
  {
    "id": "3.8",
    "moduleIdx": 3,
    "name": "extractDomainFromUrl",
    "title": "Витяг доменного імені з повної URL-адреси",
    "level": "Середній рівень",
    "goal": "Напишіть функцію extractDomainFromUrl(url), яка витягує доменне ім'я з URL (без протоколу 'http://' або 'https://' та без подальшого шляху '/path'). Наприклад: 'https://developer.mozilla.org/en-US/docs' -> 'developer.mozilla.org'.",
    "reqs": [
      "Видаліть початковий префікс 'https://' або 'http://'.",
      "Відокремте домен до першого слеша '/' або знаку запитання '?'.",
      "Поверніть чистий домен."
    ],
    "starterParams": "url",
    "starterBody": "// Витягніть доменне ім'я з URL",
    "tests": [
      {
        "expr": "extractDomainFromUrl('https://developer.mozilla.org/en-US/docs')",
        "expected": "developer.mozilla.org"
      },
      {
        "expr": "extractDomainFromUrl('http://www.google.com/search?q=js')",
        "expected": "google.com"
      },
      {
        "expr": "extractDomainFromUrl('https://itstep.org')",
        "expected": "itstep.org"
      }
    ]
  },
  {
    "id": "3.9",
    "moduleIdx": 3,
    "name": "extractExtension",
    "title": "Отримання розширення файлу",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію extractExtension(filename), яка повертає розширення файлу (частину після останньої крапки) у нижньому регістрі. Якщо крапки в імені немає або крапка стоїть першим символом без розширення (прихований файл на зразок '.gitignore') — поверніть ''.",
    "reqs": [
      "Знайдіть останню крапку через filename.lastIndexOf('.').",
      "Якщо крапки немає або lastDot <= 0, поверніть ''.",
      "Поверніть filename.slice(lastDot + 1).toLowerCase()."
    ],
    "starterParams": "filename",
    "starterBody": "// Отримайте розширення файлу",
    "tests": [
      {
        "expr": "extractExtension('script.min.js')",
        "expected": "js"
      },
      {
        "expr": "extractExtension('archive.tar.gz')",
        "expected": "gz"
      },
      {
        "expr": "extractExtension('photo.PNG')",
        "expected": "png"
      },
      {
        "expr": "extractExtension('.gitignore')",
        "expected": ""
      },
      {
        "expr": "extractExtension('README')",
        "expected": ""
      }
    ]
  },
  {
    "id": "3.10",
    "moduleIdx": 3,
    "name": "replaceFirstOccurrence",
    "title": "Заміна першого входження підрядка: replace()",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію replaceFirstOccurrence(str, search, replacement), яка замінює ПЕРШЕ входження підрядка search на replacement за допомогою методу str.replace(search, replacement).",
    "reqs": [
      "Використайте метод str.replace(search, replacement).",
      "Поверніть новий рядок."
    ],
    "starterParams": "str, search, replacement",
    "starterBody": "// Замініть перше входження через replace",
    "tests": [
      {
        "expr": "replaceFirstOccurrence('apple apple apple', 'apple', 'orange')",
        "expected": "orange apple apple"
      },
      {
        "expr": "replaceFirstOccurrence('blue sky, blue sea', 'blue', 'dark')",
        "expected": "dark sky, blue sea"
      }
    ]
  },
  {
    "id": "3.11",
    "moduleIdx": 3,
    "name": "replaceAllOccurrences",
    "title": "Заміна всіх входжень підрядка: replaceAll()",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію replaceAllOccurrences(str, search, replacement), яка замінює ВСІ входження підрядка search на replacement за допомогою сучасного методу str.replaceAll(search, replacement).",
    "reqs": [
      "Використайте сучасний метод str.replaceAll(search, replacement).",
      "Поверніть новий рядок."
    ],
    "starterParams": "str, search, replacement",
    "starterBody": "// Замініть усі входження через replaceAll",
    "tests": [
      {
        "expr": "replaceAllOccurrences('cat sat on a cat mat', 'cat', 'dog')",
        "expected": "dog sat on a dog mat"
      },
      {
        "expr": "replaceAllOccurrences('1-2-3-4-5', '-', '/')",
        "expected": "1/2/3/4/5"
      },
      {
        "expr": "replaceAllOccurrences('banana', 'a', 'o')",
        "expected": "bonono"
      }
    ]
  },
  {
    "id": "3.12",
    "moduleIdx": 3,
    "name": "replaceAllPolyfill",
    "title": "Поліфіл replaceAll через split та join",
    "level": "Середній рівень",
    "goal": "Напишіть власну функцію replaceAllPolyfill(str, search, replacement), яка замінює всі входження search на replacement БЕЗ використання методу .replaceAll(). Скористайтеся класичним прийомом: str.split(search).join(replacement).",
    "reqs": [
      "Не використовуйте .replaceAll().",
      "Використайте str.split(search).join(replacement).",
      "Поверніть новий рядок."
    ],
    "starterParams": "str, search, replacement",
    "starterBody": "// Замініть усі входження через split/join",
    "tests": [
      {
        "expr": "replaceAllPolyfill('foo bar foo bar', 'foo', 'baz')",
        "expected": "baz bar baz bar"
      },
      {
        "expr": "replaceAllPolyfill('2026.11.03', '.', '-')",
        "expected": "2026-11-03"
      }
    ]
  },
  {
    "id": "3.13",
    "moduleIdx": 3,
    "name": "isPalindromeSimple",
    "title": "Базова перевірка рядка на паліндром",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію isPalindromeSimple(str), яка перевіряє, чи є рядок паліндромом (читається однаково вперед і назад). Враховуйте регістр і символи точно так, як вони є.",
    "reqs": [
      "Порівняйте рядок з його перевернутою версією [...str].reverse().join('').",
      "Поверніть true, якщо вони рівні, і false в іншому випадку."
    ],
    "starterParams": "str",
    "starterBody": "// Перевірте чи рядок є паліндромом",
    "tests": [
      {
        "expr": "isPalindromeSimple('racecar')",
        "expected": true
      },
      {
        "expr": "isPalindromeSimple('noon')",
        "expected": true
      },
      {
        "expr": "isPalindromeSimple('hello')",
        "expected": false
      },
      {
        "expr": "isPalindromeSimple('Racecar')",
        "expected": false
      }
    ]
  },
  {
    "id": "3.14",
    "moduleIdx": 3,
    "name": "isPalindromeStrict",
    "title": "Справжній паліндром (без урахування регістру та пунктуації)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію isPalindromeStrict(phrase), яка перевіряє, чи є фраза паліндромом, ігноруючи регістр літер, пробіли та будь-які розділові знаки (наприклад, 'A man, a plan, a canal: Panama' -> true, 'Я несу гусеня' -> true).",
    "reqs": [
      "Приведіть рядок до нижнього регістру.",
      "Видаліть усі не-літерні та не-цифрові символи через регулярний вираз /[^a-zA-Z0-9а-яА-ЯіїєґІЇЄҐ]/g.",
      "Порівняйте очищений рядок з його перевернутою версією."
    ],
    "starterParams": "phrase",
    "starterBody": "// Перевірте фразу на паліндром без урахування регістру й знаків",
    "tests": [
      {
        "expr": "isPalindromeStrict('A man, a plan, a canal: Panama')",
        "expected": true
      },
      {
        "expr": "isPalindromeStrict('Я несу гусеня')",
        "expected": true
      },
      {
        "expr": "isPalindromeStrict('Was it a car or a cat I saw?')",
        "expected": true
      },
      {
        "expr": "isPalindromeStrict('Hello world')",
        "expected": false
      }
    ]
  },
  {
    "id": "3.15",
    "moduleIdx": 3,
    "name": "maskCreditCard",
    "title": "Маскування номера банківської картки",
    "level": "Середній рівень",
    "goal": "Напишіть функцію maskCreditCard(cardNumber), яка приймає 16-значний номер картки (може містити пробіли чи дефіси, наприклад '1234-5678-9012-3456') і повертає рядок у форматі '1234-****-****-3456', де перші 4 і останні 4 цифри відкриті, а середні 8 цифр замінені зірочками.",
    "reqs": [
      "Очистіть номер від дефісів та пробілів (залишіть тільки цифри).",
      "Якщо довжина не дорівнює 16 — поверніть вихідний аргумент без змін.",
      "Сформуйте рядок: `${first4}-****-****-${last4}`."
    ],
    "starterParams": "cardNumber",
    "starterBody": "// Замаскуйте середні цифри картки",
    "tests": [
      {
        "expr": "maskCreditCard('1234-5678-9012-3456')",
        "expected": "1234-****-****-3456"
      },
      {
        "expr": "maskCreditCard('1111222233334444')",
        "expected": "1111-****-****-4444"
      },
      {
        "expr": "maskCreditCard('123')",
        "expected": "123"
      }
    ]
  },
  {
    "id": "3.16",
    "moduleIdx": 3,
    "name": "maskEmail",
    "title": "Маскування адреси електронної пошти",
    "level": "Середній рівень",
    "goal": "Напишіть функцію maskEmail(email), яка маскує ім'я користувача в email: показує першу літеру, 3 зірочки '***', останню літеру імені користувача та домен (наприклад, 'alexander@example.com' -> 'a***r@example.com'). Якщо ім'я користувача складається з 1-2 літер — просто покажіть '***@domain.com'.",
    "reqs": [
      "Розбийте email на [user, domain] через '@'. Якщо '@' немає — поверніть email.",
      "Якщо user.length <= 2, поверніть `***@${domain}`.",
      "Інакше поверніть `${user[0]}***${user[user.length - 1]}@${domain}`."
    ],
    "starterParams": "email",
    "starterBody": "// Замаскуйте email адресу",
    "tests": [
      {
        "expr": "maskEmail('alexander@example.com')",
        "expected": "a***r@example.com"
      },
      {
        "expr": "maskEmail('ivan.grabovsky@gmail.com')",
        "expected": "i***y@gmail.com"
      },
      {
        "expr": "maskEmail('me@domain.org')",
        "expected": "***@domain.org"
      }
    ]
  },
  {
    "id": "3.17",
    "moduleIdx": 3,
    "name": "maskPhoneNumber",
    "title": "Маскування телефонного номера",
    "level": "Середній рівень",
    "goal": "Напишіть функцію maskPhoneNumber(phone), яка приймає телефонний номер формату '+380671234567' і маскує 3 цифри оператора або середні цифри: залишає перші 6 символів ('+38067') та останні 4 символи ('4567'), замінюючи все посередині зірочками '***': '+38067***4567'.",
    "reqs": [
      "Перевірте довжину: якщо менше 10 символів — поверніть телефон без змін.",
      "Відокремте перші 6 символів: phone.slice(0, 6).",
      "Відокремте останні 4 символи: phone.slice(-4).",
      "Склейте з '***' посередині."
    ],
    "starterParams": "phone",
    "starterBody": "// Замаскуйте середні цифри номеру",
    "tests": [
      {
        "expr": "maskPhoneNumber('+380671234567')",
        "expected": "+38067***4567"
      },
      {
        "expr": "maskPhoneNumber('+380509998877')",
        "expected": "+38050***8877"
      }
    ]
  },
  {
    "id": "3.18",
    "moduleIdx": 3,
    "name": "generateSlug",
    "title": "Генерація людино-зрозумілого URL slug",
    "level": "Середній рівень",
    "goal": "Напишіть функцію generateSlug(title), яка перетворює рядок заголовка на валідний URL-slug: переводить у нижній регістр, замінює пробіли та послідовності пробілів на дефіси '-', видаляє всі символи крім літер, цифр і дефісів, та прибирає дефіси на краях.",
    "reqs": [
      "Приведіть рядок до нижнього регістру: title.toLowerCase().",
      "Замініть пробіли на дефіси: replace(/\\s+/g, '-').",
      "Видаліть спецсимволи: replace(/[^a-z0-9а-яіїєґ\\-]/gi, '').",
      "Замініть повторювані дефіси replace(/-+/g, '-') та видаліть крайні дефіси."
    ],
    "starterParams": "title",
    "starterBody": "// Перетворіть заголовок на валідний URL slug",
    "tests": [
      {
        "expr": "generateSlug('JavaScript & Web Development 2026!')",
        "expected": "javascript-web-development-2026"
      },
      {
        "expr": "generateSlug('   Модуль 6: Рядки в JS   ')",
        "expected": "модуль-6-рядки-в-js"
      },
      {
        "expr": "generateSlug('Hello---World!!!')",
        "expected": "hello-world"
      }
    ]
  },
  {
    "id": "3.19",
    "moduleIdx": 3,
    "name": "censorProfanityWords",
    "title": "Цензурування заборонених слів зірочками",
    "level": "Середній рівень",
    "goal": "Напишіть функцію censorProfanityWords(text, badWords), яка замінює всі заборонені слова зі списку badWords на зірочки '*' відповідної довжини (незалежно від регістру літер).",
    "reqs": [
      "Пройдіться по масиву badWords.",
      "Для кожного слова створіть рядок із зірочок довжиною в це слово ('*'.repeat(word.length)).",
      "Замініть усі входження без урахування регістру (через RegExp з прапорцем 'gi')."
    ],
    "starterParams": "text, badWords",
    "starterBody": "// Замініть заборонені слова на зірочки",
    "tests": [
      {
        "expr": "censorProfanityWords('This is spam and fake news', ['spam', 'fake'])",
        "expected": "This is **** and **** news"
      },
      {
        "expr": "censorProfanityWords('SPAM everywhere', ['spam'])",
        "expected": "**** everywhere"
      },
      {
        "expr": "censorProfanityWords('Hello world', ['bad'])",
        "expected": "Hello world"
      }
    ]
  },
  {
    "id": "3.20",
    "moduleIdx": 3,
    "name": "toTitleCaseString",
    "title": "Форматування тексту в Title Case",
    "level": "Середній рівень",
    "goal": "Напишіть функцію toTitleCaseString(phrase), яка перетворює рядок так, щоб кожне окреме слово починалося з великої літери, а всі інші літери слова були маленькими (наприклад, 'wELcOmE tO jAvAsCrIpT' -> 'Welcome To Javascript').",
    "reqs": [
      "Розбийте рядок на слова за пробілами.",
      "Для кожного слова зробіть першу літеру великою (word[0].toUpperCase()), а решту — маленькою (word.slice(1).toLowerCase()).",
      "Об'єднайте слова назад через пробіл ' ' і поверніть результат."
    ],
    "starterParams": "phrase",
    "starterBody": "// Перетворіть текст у формат Title Case",
    "tests": [
      {
        "expr": "toTitleCaseString('wELcOmE tO jAvAsCrIpT')",
        "expected": "Welcome To Javascript"
      },
      {
        "expr": "toTitleCaseString('frontend camp 2026')",
        "expected": "Frontend Camp 2026"
      },
      {
        "expr": "toTitleCaseString('київ столиця україни')",
        "expected": "Київ Столиця України"
      }
    ]
  },
  {
    "id": "3.21",
    "moduleIdx": 3,
    "name": "toCamelCase",
    "title": "Конвертація з kebab-case або snake_case у camelCase",
    "level": "Середній рівень",
    "goal": "Напишіть функцію toCamelCase(str), яка перетворює рядок у форматі kebab-case або snake_case (наприклад, 'font-size', 'user_profile_id') у стиль camelCase ('fontSize', 'userProfileId').",
    "reqs": [
      "Розбийте рядок за дефісами та підкресленнями: str.split(/[-_]/).",
      "Перше слово залиште в нижньому регістрі.",
      "Усі наступні слова капіталізуйте (перша літера велика, решта маленькі).",
      "Об'єднайте в один рядок."
    ],
    "starterParams": "str",
    "starterBody": "// Перетворіть kebab/snake у camelCase",
    "tests": [
      {
        "expr": "toCamelCase('font-size')",
        "expected": "fontSize"
      },
      {
        "expr": "toCamelCase('background_color')",
        "expected": "backgroundColor"
      },
      {
        "expr": "toCamelCase('user-first-name')",
        "expected": "userFirstName"
      }
    ]
  },
  {
    "id": "3.22",
    "moduleIdx": 3,
    "name": "toKebabCase",
    "title": "Конвертація з camelCase у kebab-case",
    "level": "Середній рівень",
    "goal": "Напишіть функцію toKebabCase(camelStr), яка перетворює ідентифікатор із camelCase (наприклад, 'backgroundColor', 'userFirstName') у формат kebab-case ('background-color', 'user-first-name').",
    "reqs": [
      "Знайдіть великі літери через регулярний вираз /([a-z0-9])([A-Z])/g.",
      "Вставте перед ними дефіс '$1-$2'.",
      "Приведіть увесь рядок до нижнього регістру .toLowerCase()."
    ],
    "starterParams": "camelStr",
    "starterBody": "// Перетворіть camelCase у kebab-case",
    "tests": [
      {
        "expr": "toKebabCase('backgroundColor')",
        "expected": "background-color"
      },
      {
        "expr": "toKebabCase('userFirstName')",
        "expected": "user-first-name"
      },
      {
        "expr": "toKebabCase('simple')",
        "expected": "simple"
      }
    ]
  },
  {
    "id": "3.23",
    "moduleIdx": 3,
    "name": "toSnakeCase",
    "title": "Конвертація з camelCase у snake_case",
    "level": "Середній рівень",
    "goal": "Напишіть функцію toSnakeCase(camelStr), яка перетворює ідентифікатор із camelCase у snake_case ('totalUserCount' -> 'total_user_count').",
    "reqs": [
      "Замініть стик маленької та великої літери на '$1_$2'.",
      "Переведіть результат у нижній регістр."
    ],
    "starterParams": "camelStr",
    "starterBody": "// Перетворіть camelCase у snake_case",
    "tests": [
      {
        "expr": "toSnakeCase('totalUserCount')",
        "expected": "total_user_count"
      },
      {
        "expr": "toSnakeCase('firstName')",
        "expected": "first_name"
      }
    ]
  },
  {
    "id": "3.24",
    "moduleIdx": 3,
    "name": "countWordFrequency",
    "title": "Частотний аналіз слів у тексті",
    "level": "Просунутий рівень",
    "goal": "Напишіть функцію countWordFrequency(text), яка підраховує, скільки разів кожне слово зустрічається у тексті (усі слова приводяться до нижнього регістру, знаки пунктуації видаляються). Поверніть об'єкт у форматі: { word1: count, word2: count }.",
    "reqs": [
      "Приведіть текст до нижнього регістру та видаліть пунктуацію.",
      "Розбийте на слова через розбиття за пробілами /\\s+/.",
      "Накопичіть частоту в об'єкті-словнику і поверніть його."
    ],
    "starterParams": "text",
    "starterBody": "// Поверніть об'єкт із частотою кожного слова",
    "tests": [
      {
        "expr": "countWordFrequency('to be or not to be')",
        "expected": {
          "to": 2,
          "be": 2,
          "or": 1,
          "not": 1
        }
      },
      {
        "expr": "countWordFrequency('JS, js, Js!')",
        "expected": {
          "js": 3
        }
      }
    ]
  },
  {
    "id": "3.25",
    "moduleIdx": 3,
    "name": "areAnagrams",
    "title": "Перевірка чи є два рядки анаграмами",
    "level": "Середній рівень",
    "goal": "Напишіть функцію areAnagrams(str1, str2), яка перевіряє, чи є два рядки анаграмами (складаються з однакових літер у різному порядку). Пробіли та регістр слід ігнорувати (наприклад, 'listen' та 'silent' -> true, 'rail safety' та 'fairy tales' -> true).",
    "reqs": [
      "Очистіть обидва рядки від пробілів та переведіть у нижній регістр.",
      "Відсортуйте символи: [...clean].sort().join('').",
      "Порівняйте відсортовані рядки і поверніть результат."
    ],
    "starterParams": "str1, str2",
    "starterBody": "// Перевірте чи є рядки анаграмами",
    "tests": [
      {
        "expr": "areAnagrams('listen', 'silent')",
        "expected": true
      },
      {
        "expr": "areAnagrams('rail safety', 'fairy tales')",
        "expected": true
      },
      {
        "expr": "areAnagrams('hello', 'world')",
        "expected": false
      }
    ]
  },
  {
    "id": "3.26",
    "moduleIdx": 3,
    "name": "reverseWordsInSentence",
    "title": "Зворотний порядок слів у реченні",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію reverseWordsInSentence(sentence), яка змінює порядок слів у реченні на протилежний ('the quick brown fox' -> 'fox brown quick the'). Окремі символи всередині слів не перевертаються.",
    "reqs": [
      "Розбийте речення на слова через split(/\\s+/).",
      "Застосуйте reverse() до масиву слів.",
      "Об'єднайте назад через пробіл .join(' ')."
    ],
    "starterParams": "sentence",
    "starterBody": "// Переставте слова у зворотному порядку",
    "tests": [
      {
        "expr": "reverseWordsInSentence('the quick brown fox')",
        "expected": "fox brown quick the"
      },
      {
        "expr": "reverseWordsInSentence('JavaScript is fun')",
        "expected": "fun is JavaScript"
      },
      {
        "expr": "reverseWordsInSentence('Single')",
        "expected": "Single"
      }
    ]
  },
  {
    "id": "3.27",
    "moduleIdx": 3,
    "name": "reverseEachWord",
    "title": "Перевертання літер у кожному слові окремо",
    "level": "Середній рівень",
    "goal": "Напишіть функцію reverseEachWord(sentence), яка перевертає літери в кожному слові окремо, зберігаючи вихідний порядок слів у реченні ('hello world' -> 'olleh dlrow').",
    "reqs": [
      "Розбийте речення на масив слів через split(' ').",
      "Для кожного слова виконайте реверс літер: [...word].reverse().join('').",
      "Об'єднайте слова назад через пробіл ' '."
    ],
    "starterParams": "sentence",
    "starterBody": "// Переверніть літери в кожному слові",
    "tests": [
      {
        "expr": "reverseEachWord('hello world')",
        "expected": "olleh dlrow"
      },
      {
        "expr": "reverseEachWord('Frontend Camp')",
        "expected": "dnetnorF pmaC"
      }
    ]
  },
  {
    "id": "3.28",
    "moduleIdx": 3,
    "name": "runLengthEncode",
    "title": "Стиснення рядка: алгоритм Run-Length Encoding (RLE)",
    "level": "Просунутий рівень",
    "goal": "Напишіть функцію runLengthEncode(str), яка реалізує алгоритм стиснення RLE: підраховує кількість послідовних однакових символів і записує символ та його лічильник (наприклад, 'aaabbc' -> 'a3b2c1', 'wwwwww' -> 'w6'). Якщо рядок порожній — поверніть ''.",
    "reqs": [
      "Пройдіться циклом по рядку, рахуючи підряд однакові символи.",
      "Коли символ змінюється — запишіть символ і кількість у результат.",
      "Поверніть закодований рядок."
    ],
    "starterParams": "str",
    "starterBody": "// Стисніть рядок алгоритмом RLE",
    "tests": [
      {
        "expr": "runLengthEncode('aaabbc')",
        "expected": "a3b2c1"
      },
      {
        "expr": "runLengthEncode('wwwwww')",
        "expected": "w6"
      },
      {
        "expr": "runLengthEncode('abc')",
        "expected": "a1b1c1"
      },
      {
        "expr": "runLengthEncode('')",
        "expected": ""
      }
    ]
  },
  {
    "id": "3.29",
    "moduleIdx": 3,
    "name": "runLengthDecode",
    "title": "Розпакування рядка: декомпресія Run-Length Decoding",
    "level": "Просунутий рівень",
    "goal": "Напишіть функцію runLengthDecode(encoded), яка виконує зворотну дію до алгоритму RLE: розпаковує рядок формату 'a3b2c1' назад у вихідний рядок 'aaabbc'.",
    "reqs": [
      "Використайте регулярний вираз для пошуку пар (літера)(число): /([a-zA-Z])(\\d+)/g.",
      "Повторіть кожну літеру char.repeat(count) разів.",
      "Поверніть розпакований рядок."
    ],
    "starterParams": "encoded",
    "starterBody": "// Розпакуйте рядок RLE у вихідний вигляд",
    "tests": [
      {
        "expr": "runLengthDecode('a3b2c1')",
        "expected": "aaabbc"
      },
      {
        "expr": "runLengthDecode('w6')",
        "expected": "wwwwww"
      },
      {
        "expr": "runLengthDecode('x1y1z1')",
        "expected": "xyz"
      }
    ]
  },
  {
    "id": "3.30",
    "moduleIdx": 3,
    "name": "parseQueryString",
    "title": "Парсинг параметрів рядка запиту URL (Query String)",
    "level": "Просунутий рівень",
    "goal": "Напишіть функцію parseQueryString(queryString), яка приймає рядок запиту URL (наприклад, 'search=javascript&page=2&sort=desc' або '?search=js') і повертає об'єкт з ключами та значеннями: { search: 'javascript', page: '2', sort: 'desc' }.",
    "reqs": [
      "Видаліть початковий знак '?' якщо він присутній: queryString.replace(/^\\?/, '').",
      "Розбийте рядок за амперсандом '&'.",
      "Розбийте кожну пару за знаком '=' на [key, val].",
      "Поверніть сформований об'єкт."
    ],
    "starterParams": "queryString",
    "starterBody": "// Розпарсьте параметри query string в об'єкт",
    "tests": [
      {
        "expr": "parseQueryString('search=javascript&page=2&sort=desc')",
        "expected": {
          "search": "javascript",
          "page": "2",
          "sort": "desc"
        }
      },
      {
        "expr": "parseQueryString('?name=Ivan&role=mentor')",
        "expected": {
          "name": "Ivan",
          "role": "mentor"
        }
      },
      {
        "expr": "parseQueryString('')",
        "expected": {}
      }
    ]
  },
  {
    "id": "3.31",
    "moduleIdx": 3,
    "name": "buildQueryString",
    "title": "Побудова URL Query String з об'єкта параметрів",
    "level": "Середній рівень",
    "goal": "Напишіть функцію buildQueryString(paramsObj), яка приймає об'єкт параметрів (наприклад, { search: 'js', page: 1, filter: 'all' }) і повертає рядок запиту у форматі 'search=js&page=1&filter=all'. Значення кодуйте через encodeURIComponent.",
    "reqs": [
      "Отримайте масив пар через Object.entries(paramsObj).",
      "Закодуйте ключі та значення: `${encodeURIComponent(k)}=${encodeURIComponent(v)}`.",
      "З'єднайте пари через '&' і поверніть рядок."
    ],
    "starterParams": "paramsObj",
    "starterBody": "// Зберіть query string рядок з об'єкта",
    "tests": [
      {
        "expr": "buildQueryString({ search: 'js', page: 1 })",
        "expected": "search=js&page=1"
      },
      {
        "expr": "buildQueryString({ tag: 'frontend camp', year: 2026 })",
        "expected": "tag=frontend%20camp&year=2026"
      },
      {
        "expr": "buildQueryString({})",
        "expected": ""
      }
    ]
  },
  {
    "id": "3.32",
    "moduleIdx": 3,
    "name": "formatCurrencyNumber",
    "title": "Форматування чисел у грошовий формат з розбиттям тисяч",
    "level": "Просунутий рівень",
    "goal": "Напишіть функцію formatCurrencyNumber(amount, currencySymbol = '₴'), яка приймає число або числовий рядок (наприклад, 1234567.89) і повертає відформатований рядок із пробілами між кожними 3 цифрами цілої частини та 2 знаками після коми: '1 234 567.89 ₴'.",
    "reqs": [
      "Округліть число до 2 десяткових знаків через Number(amount).toFixed(2).",
      "Розбийте на [integerPart, decimalPart].",
      "Розбийте цілу частину пробілами по 3 цифри за допомогою регулярного виразу /\\B(?=(\\d{3})+(?!\\d))/g.",
      "Поверніть рядок: `${formattedInt}.${decimalPart} ${currencySymbol}`."
    ],
    "starterParams": "amount, currencySymbol = '₴'",
    "starterBody": "// Відформатуйте число у грошовий рядок з розділенням тисяч",
    "tests": [
      {
        "expr": "formatCurrencyNumber(1234567.89, '₴')",
        "expected": "1 234 567.89 ₴"
      },
      {
        "expr": "formatCurrencyNumber(500, '$')",
        "expected": "500.00 $"
      },
      {
        "expr": "formatCurrencyNumber(10000000, 'EUR')",
        "expected": "10 000 000.00 EUR"
      }
    ]
  },
  {
    "id": "4.1",
    "moduleIdx": 4,
    "name": "highlightSearchMatches",
    "title": "DOM Пошук: Підсвічування шуканих слів тегом <mark>",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію highlightSearchMatches(text, query), яка знаходить усі входження query у text (без урахування регістру) та повертає HTML-рядок, де збіги обгорнуто в <mark class='highlight'>...</mark> зі збереженням оригінального регістру символів.",
    "reqs": [
      "Якщо query порожній — повернути text без змін",
      "Регістронезалежний пошук (case-insensitive)",
      "Зберегти оригінальний регістр літер всередині <mark>",
      "Повернути безпечний HTML-рядок"
    ],
    "starterParams": "text, query",
    "starterBody": "// Підсвітіть збіги у тексті",
    "tests": [
      {
        "expr": "highlightSearchMatches('JavaScript is awesome, javascript rocks', 'javascript')",
        "expected": "<mark class=\"highlight\">JavaScript</mark> is awesome, <mark class=\"highlight\">javascript</mark> rocks"
      },
      {
        "expr": "highlightSearchMatches('Київ', '')",
        "expected": "Київ"
      }
    ]
  },
  {
    "id": "4.2",
    "moduleIdx": 4,
    "name": "createMaskedPhoneInput",
    "title": "DOM Маски: Телефонна маска вводу +38 (0XX) XXX-XX-XX",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createMaskedPhoneInput(rawDigits), яка приймає до 10 цифр (наприклад '0991234567') і повертає форматований номер у форматі '+38 (0XX) XXX-XX-XX'. Недостатні цифри замінюються символом '_'.",
    "reqs": [
      "Очистити вхід від нечислових символів",
      "Взяти перші 10 цифр",
      "Формат: +38 (0XX) XXX-XX-XX",
      "Повернути форматований рядок"
    ],
    "starterParams": "rawDigits",
    "starterBody": "// Сформуйте маску для телефону",
    "tests": [
      {
        "expr": "createMaskedPhoneInput('0991234567')",
        "expected": "+38 (099) 123-45-67"
      },
      {
        "expr": "createMaskedPhoneInput('067')",
        "expected": "+38 (067) ___-__-__"
      }
    ]
  },
  {
    "id": "4.3",
    "moduleIdx": 4,
    "name": "createSlugPreview",
    "title": "DOM SEO: Генератор безпечних URL-слагів (Slugify)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createSlugPreview(title), яка транслітерує український текст у латиницю, замінює пробіли та спецсимволи на дефіси '-', видаляє подвійні дефіси та переводить у нижній регістр.",
    "reqs": [
      "Підтримати базову транслітерацію (а->a, б->b, в->v, г->h, д->d, е->e, є->ye, ж->zh, з->z, и->y, і->i, ї->yi, й->y, к->k, л->l, м->m, н->n, о->o, п->p, р->r, с->s, т->t, у->u, ф->f, х->kh, ц->ts, ч->ch, ш->sh, щ->shch, ь->'', ю->yu, я->ya)",
      "Видалити знаки пунктуації",
      "Замінити пробіли на дефіс '-', прибрати дефіси на краях",
      "Повернути рядок у нижньому регістрі"
    ],
    "starterParams": "title",
    "starterBody": "// Створіть SEO-слаг",
    "tests": [
      {
        "expr": "createSlugPreview('Привіт Світ!')",
        "expected": "pryvit-svit"
      },
      {
        "expr": "createSlugPreview('JavaScript для початківців: Частина 1')",
        "expected": "javascript-dlya-pochatkivtsiv-chastyna-1"
      }
    ]
  },
  {
    "id": "4.4",
    "moduleIdx": 4,
    "name": "createPasswordStrengthMeter",
    "title": "DOM Безпека: Розрахунок та індикатор надійності пароля",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createPasswordStrengthMeter(password), яка повертає об'єкт { score: 0..4, label: 'Слабкий'|'Середній'|'Надійний'|'Відмінний' }. Критерії: довжина >= 8, великі літери, цифри, спецсимволи.",
    "reqs": [
      "score = 0 за замовчуванням",
      "+1 за довжину >= 8",
      "+1 за наявність хоча б однієї великої літери [A-Z]",
      "+1 за наявність хоча б однієї цифри [0-9]",
      "+1 за спецсимвол [^A-Za-z0-9]",
      "Повернути score та label ('Слабкий' якщо score < 2, 'Середній' якщо 2, 'Надійний' якщо 3, 'Відмінний' якщо 4)"
    ],
    "starterParams": "password",
    "starterBody": "// Оцініть надійність пароля",
    "tests": [
      {
        "expr": "createPasswordStrengthMeter('12345')",
        "expected": {
          "score": 1,
          "label": "Слабкий"
        }
      },
      {
        "expr": "createPasswordStrengthMeter('Pass1234!')",
        "expected": {
          "score": 4,
          "label": "Відмінний"
        }
      }
    ]
  },
  {
    "id": "4.5",
    "moduleIdx": 4,
    "name": "createCharWordCounter",
    "title": "DOM Лічильник: Кількість символів, слів та залишку ліміту",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createCharWordCounter(text, maxChars = 200), яка повертає { chars: N, words: M, remaining: K, isOverLimit: Boolean }.",
    "reqs": [
      "chars: довжина рядка text",
      "words: кількість слів (розділених пробілами або переносами)",
      "remaining: maxChars - chars",
      "isOverLimit: chars > maxChars"
    ],
    "starterParams": "text, maxChars = 200",
    "starterBody": "// Порахуйте символи та слова",
    "tests": [
      {
        "expr": "createCharWordCounter('Привіт усім друзям!', 50)",
        "expected": {
          "chars": 19,
          "words": 3,
          "remaining": 31,
          "isOverLimit": false
        }
      },
      {
        "expr": "createCharWordCounter('', 100)",
        "expected": {
          "chars": 0,
          "words": 0,
          "remaining": 100,
          "isOverLimit": false
        }
      }
    ]
  },
  {
    "id": "4.6",
    "moduleIdx": 4,
    "name": "createTagInput",
    "title": "DOM Теги: Парсинг рядка з комами у масив унікальних чіпсів",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createTagInput(commaSeparatedTags), яка розбиває рядок на теги за комами, очищає від зайвих пробілів, відкидає порожні та повертає масив унікальних тегів у нижньому регістрі.",
    "reqs": [
      "Розбити за комою ','",
      "Видалити пробіли trim()",
      "Перевести у точний lowercase",
      "Повернути масив унікальних значень"
    ],
    "starterParams": "commaSeparatedTags",
    "starterBody": "// Розпарсіть теги з рядка",
    "tests": [
      {
        "expr": "createTagInput('JS, React, js, NODE, React, css')",
        "expected": [
          "js",
          "react",
          "node",
          "css"
        ]
      }
    ]
  },
  {
    "id": "4.7",
    "moduleIdx": 4,
    "name": "createEmailDomainSuggester",
    "title": "DOM Підказки: Автодоповнення популярних поштових доменів",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createEmailDomainSuggester(inputString), яка якщо користувач ввів 'ivan@g', пропонує ['ivan@gmail.com', 'ivan@googlemail.com']. Якщо '@' відсутній — повертає порожній масив.",
    "reqs": [
      "Перевірити наявність '@' у рядку",
      "Популярні домени: ['gmail.com', 'ukr.net', 'icloud.com', 'outlook.com']",
      "Фільтрувати домени за введеним префіксом після '@'",
      "Повернути масив повних email-підказок"
    ],
    "starterParams": "inputString",
    "starterBody": "// Запропонуйте варіанти поштових адрес",
    "tests": [
      {
        "expr": "createEmailDomainSuggester('alex@gm')",
        "expected": [
          "alex@gmail.com"
        ]
      },
      {
        "expr": "createEmailDomainSuggester('alex')",
        "expected": []
      }
    ]
  },
  {
    "id": "4.8",
    "moduleIdx": 4,
    "name": "createCardNumberFormatter",
    "title": "DOM Форми: Форматування 16-значного номера карти по 4 цифри",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createCardNumberFormatter(rawDigits), яка групує цифри картки по 4 (XXXX XXXX XXXX XXXX) та визначає платіжну систему ('visa' якщо починається з 4, 'mastercard' якщо з 5, інакше 'unknown').",
    "reqs": [
      "Очистити від нецифр та обмежити 16 символами",
      "Розбити пробілами через кожні 4 цифри",
      "Визначити тип карти brand",
      "Повернути { formatted, brand }"
    ],
    "starterParams": "rawDigits",
    "starterBody": "// Відформатуйте номер картки",
    "tests": [
      {
        "expr": "createCardNumberFormatter('4111222233334444')",
        "expected": {
          "formatted": "4111 2222 3333 4444",
          "brand": "visa"
        }
      },
      {
        "expr": "createCardNumberFormatter('53754141')",
        "expected": {
          "formatted": "5375 4141",
          "brand": "mastercard"
        }
      }
    ]
  },
  {
    "id": "4.9",
    "moduleIdx": 4,
    "name": "createTruncateWithTooltip",
    "title": "DOM UI: Обрізка довгого тексту з трьома крапками (...) та title",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createTruncateWithTooltip(text, maxLength = 30), яка якщо text довший за maxLength, обрізає його до maxLength-3 та додає '...', інакше повертає текст як є. Повертає { display: string, full: string, isTruncated: boolean }.",
    "reqs": [
      "Якщо text.length > maxLength: display = text.slice(0, maxLength - 3) + '...'",
      "isTruncated: true якщо обрізано, false якщо ні",
      "full: вихідний повний текст"
    ],
    "starterParams": "text, maxLength = 30",
    "starterBody": "// Створіть обрізаний рядок",
    "tests": [
      {
        "expr": "createTruncateWithTooltip('Сучасний веб-розробник на JavaScript', 15)",
        "expected": {
          "display": "Сучасний веб...",
          "full": "Сучасний веб-розробник на JavaScript",
          "isTruncated": true
        }
      },
      {
        "expr": "createTruncateWithTooltip('Привіт', 10)",
        "expected": {
          "display": "Привіт",
          "full": "Привіт",
          "isTruncated": false
        }
      }
    ]
  },
  {
    "id": "4.10",
    "moduleIdx": 4,
    "name": "createSensitiveDataMasker",
    "title": "DOM Безпека: Маскування чутливих даних (IBAN, карти, телефони)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createSensitiveDataMasker(dataStr, visibleCount = 4), яка приховує всі символи окрім останніх visibleCount, замінюючи їх на символ '•' або '*'.",
    "reqs": [
      "Якщо рядок коротший або рівний visibleCount, повернути без змін",
      "Приховати початок символом '•'",
      "Залишити останні visibleCount символів відкритими",
      "Повернути замаскований рядок"
    ],
    "starterParams": "dataStr, visibleCount = 4",
    "starterBody": "// Замаскуйте дані",
    "tests": [
      {
        "expr": "createSensitiveDataMasker('4111222233334444', 4)",
        "expected": "••••••••••••4444"
      },
      {
        "expr": "createSensitiveDataMasker('secret123', 3)",
        "expected": "••••••123"
      }
    ]
  },
  {
    "id": "4.11",
    "moduleIdx": 4,
    "name": "createCopyableCodeSnippet",
    "title": "DOM Код: Генератор блоку коду з кнопкою копіювання",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createCopyableCodeSnippet(codeText), яка повертає <div class='code-snippet'><pre><code>...</code></pre><button class='copy-btn'>Копіювати</button></div>. Клік на кнопку копіює текст у clipboard (або встановлює data-copied) та змінює напис на 'Скопійовано!'.",
    "reqs": [
      "Створити структуру контейнера",
      "Вставити codeText у <code>",
      "По кліку змінювати textContent кнопки на 'Скопійовано!'",
      "Повернути контейнер"
    ],
    "starterParams": "codeText",
    "starterBody": "// Створіть блок коду з кнопкою",
    "tests": [
      {
        "expr": "(() => { const snip = createCopyableCodeSnippet('const x = 10;'); snip.querySelector('button').click(); return [snip.querySelector('code').textContent, snip.querySelector('button').textContent]; })()",
        "expected": [
          "const x = 10;",
          "Скопійовано!"
        ]
      }
    ]
  },
  {
    "id": "4.12",
    "moduleIdx": 4,
    "name": "createUrlQueryStringBuilder",
    "title": "DOM URL: Побудова безпечного query string з об'єкта параметрів",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createUrlQueryStringBuilder(baseUrl, params), яка приймає базовий URL та об'єкт { search: 'js camp', page: 2 } і повертає коректний URL з закодованими параметрами.",
    "reqs": [
      "Використати encodeURIComponent для ключів та значень",
      "Ігнорувати undefined або null значення",
      "Якщо параметри порожні — повернути baseUrl",
      "Об'єднати через '&' та приєднати '?' до baseUrl"
    ],
    "starterParams": "baseUrl, params",
    "starterBody": "// Побудуйте повний URL",
    "tests": [
      {
        "expr": "createUrlQueryStringBuilder('https://api.site.com/search', { q: 'frontend camp', page: 1 })",
        "expected": "https://api.site.com/search?q=frontend%20camp&page=1"
      }
    ]
  },
  {
    "id": "4.13",
    "moduleIdx": 4,
    "name": "createUrlQueryParser",
    "title": "DOM URL: Парсер параметрів URL адреси в об'єкт",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createUrlQueryParser(urlOrQuery), яка витягує параметри запиту (?tab=tasks&user=ivan) та повертає об'єкт { tab: 'tasks', user: 'ivan' } з декодованими значеннями.",
    "reqs": [
      "Виділити частину після '?'",
      "Розбити за '&'",
      "Декодувати ключі та значення через decodeURIComponent",
      "Повернути об'єкт пар ключ-значення"
    ],
    "starterParams": "urlOrQuery",
    "starterBody": "// Розпарсіть параметри з URL",
    "tests": [
      {
        "expr": "createUrlQueryParser('https://site.com/app?role=admin&name=John%20Doe')",
        "expected": {
          "role": "admin",
          "name": "John Doe"
        }
      }
    ]
  },
  {
    "id": "4.14",
    "moduleIdx": 4,
    "name": "createAutoExpandingTextarea",
    "title": "DOM Інтерфейс: Textarea, що автоматично збільшується при введенні тексту",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createAutoExpandingTextarea(minHeight = 60), яка створює <textarea> і по події 'input' підлаштовує style.height під scrollHeight.",
    "reqs": [
      "Створити <textarea class='auto-expand'>",
      "Встановити початкову висоту minHeight + 'px'",
      "По події 'input' скидати height в 'auto', потім ставити Math.max(minHeight, scrollHeight) + 'px'",
      "Повернути елемент textarea"
    ],
    "starterParams": "minHeight = 60",
    "starterBody": "// Створіть авто-розширюваний textarea",
    "tests": [
      {
        "expr": "(() => { const ta = createAutoExpandingTextarea(80); return [ta.style.height, ta.className]; })()",
        "expected": [
          "80px",
          "auto-expand"
        ]
      }
    ]
  },
  {
    "id": "4.15",
    "moduleIdx": 4,
    "name": "createLiveSearchFilterList",
    "title": "DOM Пошук: Фільтрація текстового списку <ul> з приховуванням невідповідних",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createLiveSearchFilterList(itemsListElement, query), яка перевіряє всі <li> у списку. Якщо textContent не містить query (без регістру) — ставити style.display = 'none', інакше ''. Повертає кількість знайдених елементів.",
    "reqs": [
      "Перевірити дітей itemsListElement.children",
      "Регістронезалежне порівняння",
      "Приховати невідповідні через display: none",
      "Повернути кількість видимих елементів"
    ],
    "starterParams": "itemsListElement, query",
    "starterBody": "// Відфільтруйте елементи списку",
    "tests": [
      {
        "expr": "(() => { const ul = document.createElement('ul'); ul.innerHTML = '<li>Київ</li><li>Одеса</li><li>Львів</li>'; const found = createLiveSearchFilterList(ul, 'од'); return [found, ul.children[0].style.display, ul.children[1].style.display]; })()",
        "expected": [
          1,
          "none",
          ""
        ]
      }
    ]
  },
  {
    "id": "4.16",
    "moduleIdx": 4,
    "name": "createCapitalizeWordsInput",
    "title": "DOM Форматування: Автоматичне виправлення регістру слів (Title Case)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createCapitalizeWordsInput(rawName), яка перетворює будь-який рядок на канонічний формат імені: перша літера кожного слова велика, інші малі (наприклад 'іВАН гРАбОВСЬКИЙ' -> 'Іван Грабовський').",
    "reqs": [
      "Розбити за пробілами",
      "Для кожного непорожнього слова зробити charAt(0).toUpperCase() + slice(1).toLowerCase()",
      "Об'єднати через пробіл",
      "Повернути відформатований рядок"
    ],
    "starterParams": "rawName",
    "starterBody": "// Відформатуйте регістр слів",
    "tests": [
      {
        "expr": "createCapitalizeWordsInput('тАРАС шЕВЧЕНКО')",
        "expected": "Тарас Шевченко"
      },
      {
        "expr": "createCapitalizeWordsInput('  john   DOE  ')",
        "expected": "John Doe"
      }
    ]
  },
  {
    "id": "4.17",
    "moduleIdx": 4,
    "name": "createMentionAutocomplete",
    "title": "DOM Згадки: Витяг активного @username для випадаючого списку підказок",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createMentionAutocomplete(text, cursorPosition), яка визначає, чи курсор зараз стоїть у слові після '@' (наприклад 'Привіт @ale| як справи'), та повертає шукане ім'я 'ale'. Якщо курсор не у згадці — повертає null.",
    "reqs": [
      "Взяти підрядок тексту від 0 до cursorPosition",
      "Знайти останнє входження '@'",
      "Якщо між '@' та курсором є пробіл — повертає null",
      "Інакше повертає текст між '@' та курсором"
    ],
    "starterParams": "text, cursorPosition",
    "starterBody": "// Знайдіть підрядок згадки",
    "tests": [
      {
        "expr": "createMentionAutocomplete('Зверніться до @bohdan для деталей', 21)",
        "expected": "bohdan"
      },
      {
        "expr": "createMentionAutocomplete('Привіт усім', 5)",
        "expected": null
      }
    ]
  },
  {
    "id": "4.18",
    "moduleIdx": 4,
    "name": "createHashtagExtractor",
    "title": "DOM Соцмережі: Витяг усіх унікальних хештегів з повідомлення",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createHashtagExtractor(postText), яка знаходить у тексті всі #хештеги, видаляє символ '#' і повертає масив унікальних тегів у нижньому регістрі.",
    "reqs": [
      "Знайти слова, що починаються з #",
      "Видалити знаки пунктуації наприкінці тегу",
      "Привести до нижнього регістру",
      "Повернути масив унікальних слів"
    ],
    "starterParams": "postText",
    "starterBody": "// Витягніть хештеги з тексту",
    "tests": [
      {
        "expr": "createHashtagExtractor('Вивчаємо #JavaScript та #Frontend, це крутий #javascript курс!')",
        "expected": [
          "javascript",
          "frontend"
        ]
      }
    ]
  },
  {
    "id": "4.19",
    "moduleIdx": 4,
    "name": "createTimeAgoFormatter",
    "title": "DOM Час: Текстовий формат 'X хвилин/годин тому' (Time Ago)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createTimeAgoFormatter(diffSeconds), яка перетворює кількість секунд з моменту події у зрозумілий рядок: < 60 -> 'щойно', < 3600 -> 'X хв тому', < 86400 -> 'X год тому', інакше 'X дн тому'.",
    "reqs": [
      "Якщо diffSeconds < 60: 'щойно'",
      "Якщо diffSeconds < 3600: Math.floor(s / 60) + ' хв тому'",
      "Якщо diffSeconds < 86400: Math.floor(s / 3600) + ' год тому'",
      "Інакше: Math.floor(s / 86400) + ' дн тому'"
    ],
    "starterParams": "diffSeconds",
    "starterBody": "// Сформуйте рядок відносного часу",
    "tests": [
      {
        "expr": "createTimeAgoFormatter(45)",
        "expected": "щойно"
      },
      {
        "expr": "createTimeAgoFormatter(300)",
        "expected": "5 хв тому"
      },
      {
        "expr": "createTimeAgoFormatter(7200)",
        "expected": "2 год тому"
      }
    ]
  },
  {
    "id": "4.20",
    "moduleIdx": 4,
    "name": "createFileSizeFormatter",
    "title": "DOM Форматування: Зрозумілий розмір файлу (B, KB, MB, GB)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createFileSizeFormatter(bytes), яка перетворює кількість байт у формат 'B', 'KB', 'MB', 'GB' з 1 десятковим знаком (наприклад 1536000 -> '1.5 MB'). Якщо 0 — '0 B'.",
    "reqs": [
      "Якщо 0 — повернути '0 B'",
      "Одиниці: ['B', 'KB', 'MB', 'GB', 'TB']",
      "Ділити на 1024",
      "Округлити до 1 знака після коми, прибрати зайвий '.0'"
    ],
    "starterParams": "bytes",
    "starterBody": "// Відформатуйте розмір файлу",
    "tests": [
      {
        "expr": "createFileSizeFormatter(1024)",
        "expected": "1 KB"
      },
      {
        "expr": "createFileSizeFormatter(1572864)",
        "expected": "1.5 MB"
      }
    ]
  },
  {
    "id": "4.21",
    "moduleIdx": 4,
    "name": "createReadingTimeEstimator",
    "title": "DOM Блог: Розрахунок часу читання статті (Reading Time)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createReadingTimeEstimator(text, wpm = 200), яка розраховує час читання у хвилинах за швидкістю слів за хвилину wpm. Повертає рядок наприклад '1 хв читання' або '3 хв читання'. Мінімум 1 хвилина.",
    "reqs": [
      "Порахувати слова у text",
      "Хвилини = Math.ceil(words / wpm) || 1",
      "Повернути рядок у форматі `${min} хв читання`"
    ],
    "starterParams": "text, wpm = 200",
    "starterBody": "// Розрахуйте час читання",
    "tests": [
      {
        "expr": "createReadingTimeEstimator('Короткий текст на три слова')",
        "expected": "1 хв читання"
      }
    ]
  },
  {
    "id": "4.22",
    "moduleIdx": 4,
    "name": "createProfanityFilter",
    "title": "DOM Модерація: Заміна заборонених слів на зірочки (Censor)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createProfanityFilter(text, badWords, replacement = '***'), яка знаходить у тексті слова з badWords (незалежно від регістру) та замінює їх на replacement.",
    "reqs": [
      "Без урахування регістру літер",
      "Замінити всі входження слів з масиву badWords",
      "Повернути цензурований текст"
    ],
    "starterParams": "text, badWords, replacement = '***'",
    "starterBody": "// Очистіть текст від заборонених слів",
    "tests": [
      {
        "expr": "createProfanityFilter('Цей спам і реклама неприпустимі!', ['спам', 'реклама'])",
        "expected": "Цей *** і *** неприпустимі!"
      }
    ]
  },
  {
    "id": "4.23",
    "moduleIdx": 4,
    "name": "createAccordionSearchHighlighter",
    "title": "DOM Акордеон: Автоматичне розгортання секції при пошуковому збігу",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createAccordionSearchHighlighter(sections, query), яка приймає [{ title, content }] і якщо content містить query (без регістру), встановлює властивість isOpen: true, інакше isOpen: false. Повертає оновлений масив.",
    "reqs": [
      "Якщо query порожній — всі isOpen: false",
      "Перевірити наявність query у content або title",
      "Встановити isOpen: true якщо знайдено",
      "Повернути новий масив секцій"
    ],
    "starterParams": "sections, query",
    "starterBody": "// Відкрийте відповідні секції акордеону",
    "tests": [
      {
        "expr": "createAccordionSearchHighlighter([{ title: 'Питання 1', content: 'Оплата банківською карткою' }], 'картк')[0].isOpen",
        "expected": true
      }
    ]
  },
  {
    "id": "4.24",
    "moduleIdx": 4,
    "name": "createOtpInputBoxes",
    "title": "DOM Авторизація: Односимвольні клітинки OTP-коду (SMS Verify)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createOtpInputBoxes(length = 4, onComplete), яка створює контейнер з length інпутами. Введення цифри автоматично переводить фокус на наступний інпут. Коли всі заповнені — викликає onComplete(fullCode).",
    "reqs": [
      "Створити length односимвольних інпутів (maxlength='1')",
      "При введенні цифри переносити фокус на наступний інпут",
      "Якщо всі поля заповнені — викликати onComplete",
      "Повернути контейнер"
    ],
    "starterParams": "length = 4, onComplete",
    "starterBody": "// Створіть клітинки для вводу OTP коду",
    "tests": [
      {
        "expr": "(() => { let res = ''; const o = createOtpInputBoxes(3, c => res = c); const inps = o.querySelectorAll('input'); inps[0].value = '1'; inps[1].value = '2'; inps[2].value = '3'; inps[2].dispatchEvent(new Event('input')); return res; })()",
        "expected": "123"
      }
    ]
  },
  {
    "id": "4.25",
    "moduleIdx": 4,
    "name": "createCurrencyFormatter",
    "title": "DOM Форматування: Грошові суми з розділювачем тисяч та валютою",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createCurrencyFormatter(amount, currency = 'UAH'), яка форматує число з пробілом між тисячами та символом валюти ('UAH' -> '₴', 'USD' -> '$', 'EUR' -> '€'). Приклад: 125000 -> '125 000 ₴'.",
    "reqs": [
      "Розділити групи тисяч пробілом",
      "Підставити символ валюти: UAH -> ₴, USD -> $, EUR -> €",
      "Повернути готовий рядок"
    ],
    "starterParams": "amount, currency = 'UAH'",
    "starterBody": "// Відформатуйте грошову суму",
    "tests": [
      {
        "expr": "createCurrencyFormatter(1500000, 'UAH')",
        "expected": "1 500 000 ₴"
      },
      {
        "expr": "createCurrencyFormatter(2500, 'USD')",
        "expected": "$2 500"
      }
    ]
  },
  {
    "id": "4.26",
    "moduleIdx": 4,
    "name": "createInitialsAvatar",
    "title": "DOM Аватар: Дві перші літери імені та прізвища (Initials)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createInitialsAvatar(fullName), яка бере перші літери перших двох слів і повертає їх у верхньому регістрі (наприклад 'Іван Грабовський' -> 'ІГ'). Якщо одне слово — одну літеру.",
    "reqs": [
      "Розбити fullName на слова",
      "Взяти першу літеру першого та другого слова",
      "Перевести у верхній регістр",
      "Повернути рядок ініціалів"
    ],
    "starterParams": "fullName",
    "starterBody": "// Згенеруйте ініціали для аватара",
    "tests": [
      {
        "expr": "createInitialsAvatar('Іван Грабовський')",
        "expected": "ІГ"
      },
      {
        "expr": "createInitialsAvatar('admin')",
        "expected": "A"
      }
    ]
  },
  {
    "id": "4.27",
    "moduleIdx": 4,
    "name": "createBreadcrumbFromPath",
    "title": "DOM Маршрутизація: Перетворення URL шляху на хлібні крихти",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createBreadcrumbFromPath(pathname), яка приймає шлях наприклад '/shop/laptops/macbook' і повертає масив [{ label: 'Головна', url: '/' }, { label: 'Shop', url: '/shop' }, { label: 'Laptops', url: '/shop/laptops' }, { label: 'Macbook', url: '/shop/laptops/macbook' }].",
    "reqs": [
      "Перший елемент завжди Головна з url: '/'",
      "Розбити шлях за '/' та сформувати накопичувальні URL",
      "Зробити першу літеру кожного label великою",
      "Повернути масив крихт"
    ],
    "starterParams": "pathname",
    "starterBody": "// Побудуйте масив хлібних крихт",
    "tests": [
      {
        "expr": "createBreadcrumbFromPath('/courses/js')",
        "expected": [
          {
            "label": "Головна",
            "url": "/"
          },
          {
            "label": "Courses",
            "url": "/courses"
          },
          {
            "label": "Js",
            "url": "/courses/js"
          }
        ]
      }
    ]
  },
  {
    "id": "4.28",
    "moduleIdx": 4,
    "name": "createMorseCodeTranslator",
    "title": "DOM Шифри: Перекладач латинського тексту в азбуку Морзе",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createMorseCodeTranslator(text), яка перекладає рядок у код Морзе (літери розділяються пробілом, слова — ' / '). Підтримка літер A-Z та цифр 0-9.",
    "reqs": [
      "Перевести текст у UPPERCASE",
      "Замінити символи на коди Морзе",
      "Пробіл замінити на ' / '",
      "Повернути рядок коду Морзе"
    ],
    "starterParams": "text",
    "starterBody": "// Перекладіть текст у код Морзе",
    "tests": [
      {
        "expr": "createMorseCodeTranslator('SOS')",
        "expected": "... --- ..."
      },
      {
        "expr": "createMorseCodeTranslator('HI')",
        "expected": ".... .."
      }
    ]
  },
  {
    "id": "4.29",
    "moduleIdx": 4,
    "name": "createIbanValidatorAndFormatter",
    "title": "DOM Банкінг: Форматування та базова валідація IBAN рахунку",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createIbanValidatorAndFormatter(rawIban), яка видаляє пробіли, перевіряє що рядок починається з 2 літер коду країни, має довжину 29 символів (стандарт UA), та розбиває по 4 символи пробілами. Повертає { formatted, isValid }.",
    "reqs": [
      "Очистити від пробілів та привести до uppercase",
      "Перевірити довжину 29 та наявність коду UA на початку",
      "Розбити на групи по 4 символи через пробіл",
      "Повернути об'єкт { formatted, isValid }"
    ],
    "starterParams": "rawIban",
    "starterBody": "// Перевірте та відформатуйте IBAN",
    "tests": [
      {
        "expr": "createIbanValidatorAndFormatter('ua213223130000026007233566001')",
        "expected": {
          "formatted": "UA21 3223 1300 0002 6007 2335 6600 1",
          "isValid": true
        }
      }
    ]
  },
  {
    "id": "4.30",
    "moduleIdx": 4,
    "name": "createDynamicBadge",
    "title": "DOM Бейджі: Генератор статусного бейджа з класом кольору",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createDynamicBadge(status), яка приймає статус ('success', 'warning', 'error', 'info') та повертає <span class='badge badge-success'>Успішно</span> з відповідним перекладом українською.",
    "reqs": [
      "Створити <span> з класом 'badge badge-' + status",
      "Переклад: success -> 'Успішно', warning -> 'Увага', error -> 'Помилка', info -> 'Інфо'",
      "Повернути елемент span"
    ],
    "starterParams": "status",
    "starterBody": "// Створіть статусний бейдж",
    "tests": [
      {
        "expr": "(() => { const b = createDynamicBadge('success'); return [b.className, b.textContent]; })()",
        "expected": [
          "badge badge-success",
          "Успішно"
        ]
      }
    ]
  },
  {
    "id": "4.31",
    "moduleIdx": 4,
    "name": "createMultilineCommentBox",
    "title": "DOM Коментарі: Гаряча клавіша Ctrl+Enter для надсилання тексту",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createMultilineCommentBox(onSubmit), яка повертає <textarea>. При натисканні Ctrl+Enter або Cmd+Enter текст відправляється через onSubmit(trimmedText) і поле очищається.",
    "reqs": [
      "Створити елемент <textarea>",
      "Слухати подію 'keydown'",
      "Якщо (e.ctrlKey || e.metaKey) && e.key === 'Enter': викликати onSubmit(ta.value.trim()) та очистити поле",
      "Повернути textarea"
    ],
    "starterParams": "onSubmit",
    "starterBody": "// Створіть поле коментаря з Ctrl+Enter",
    "tests": [
      {
        "expr": "(() => { let sent = ''; const box = createMultilineCommentBox(t => sent = t); box.value = 'Чудовий урок!'; box.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', ctrlKey: true })); return [sent, box.value]; })()",
        "expected": [
          "Чудовий урок!",
          ""
        ]
      }
    ]
  },
  {
    "id": "4.32",
    "moduleIdx": 4,
    "name": "createStringSimilarityVisualizer",
    "title": "DOM Алгоритми: Відсоток схожості двох рядків (Спільний префікс)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createStringSimilarityVisualizer(strA, strB), яка рахує довжину спільного префікса (перших однакових символів поспіль) та повертає відсоток від довжини довшого рядка: Math.round((commonLen / maxLen) * 100).",
    "reqs": [
      "Якщо обидва порожні — повернути 100",
      "Знайти спільний префікс від індексу 0",
      "Розрахувати відсоток схожості",
      "Повернути число 0..100"
    ],
    "starterParams": "strA, strB",
    "starterBody": "// Розрахуйте схожість префіксів",
    "tests": [
      {
        "expr": "createStringSimilarityVisualizer('JavaScript', 'Java')",
        "expected": 40
      },
      {
        "expr": "createStringSimilarityVisualizer('тест', 'тест')",
        "expected": 100
      }
    ]
  },
  {
    "id": "4.33",
    "moduleIdx": 4,
    "name": "createMarkdownBoldItalicShortcuts",
    "title": "DOM Редактор: Обгортання виділеного тексту в **жирний** чи *курсив*",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createMarkdownBoldItalicShortcuts(text, selectionStart, selectionEnd, wrapper = '**'), яка обгортає виділений фрагмент тексту вказаними символами wrapper. Повертає новий текст.",
    "reqs": [
      "Виділити підрядок від selectionStart до selectionEnd",
      "Обгорнути його: wrapper + selected + wrapper",
      "Зшити з початком і кінцем рядка",
      "Повернути модифікований рядок"
    ],
    "starterParams": "text, selectionStart, selectionEnd, wrapper = '**'",
    "starterBody": "// Обгорніть виділений текст",
    "tests": [
      {
        "expr": "createMarkdownBoldItalicShortcuts('Це важливий текст', 3, 11, '**')",
        "expected": "Це **важливий** текст"
      }
    ]
  },
  {
    "id": "4.34",
    "moduleIdx": 4,
    "name": "createColorContrastChecker",
    "title": "DOM Доступність: Перевірка валідності HEX-коду кольору (#RRGGBB)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createColorContrastChecker(hexColor), яка перевіряє, чи є рядок коректним HEX-кодом кольору (#RGB або #RRGGBB), повертаючи true або false.",
    "reqs": [
      "Починається з '#'",
      "Має 3 або 6 шістнадцяткових символів 0-9, a-f, A-F",
      "Повернути boolean"
    ],
    "starterParams": "hexColor",
    "starterBody": "// Перевірте валідність HEX кольору",
    "tests": [
      {
        "expr": "createColorContrastChecker('#3ecf8e')",
        "expected": true
      },
      {
        "expr": "createColorContrastChecker('3ecf8e')",
        "expected": false
      }
    ]
  },
  {
    "id": "4.35",
    "moduleIdx": 4,
    "name": "createHexToRgbaConverter",
    "title": "DOM Кольори: Перетворення HEX (#3ecf8e) у рядок rgba(r, g, b, alpha)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createHexToRgbaConverter(hex, alpha = 1), яка перетворює 6-символьний колір '#3ecf8e' на 'rgba(62, 207, 142, 1)'.",
    "reqs": [
      "Прибрати '#'",
      "Розібрати R, G, B через parseInt(..., 16)",
      "Сформувати рядок rgba(r, g, b, alpha)",
      "Повернути результат"
    ],
    "starterParams": "hex, alpha = 1",
    "starterBody": "// Перетворіть HEX у RGBA",
    "tests": [
      {
        "expr": "createHexToRgbaConverter('#3ecf8e', 0.5)",
        "expected": "rgba(62, 207, 142, 0.5)"
      }
    ]
  },
  {
    "id": "4.36",
    "moduleIdx": 4,
    "name": "createRobotsTxtParser",
    "title": "DOM SEO: Парсинг файлу robots.txt у структурований масив правил",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createRobotsTxtParser(content), яка розбирає текст robots.txt на пари директива-значення, ігноруючи коментарі (#) та порожні рядки. Повертає масив [{ directive, path }].",
    "reqs": [
      "Розбити на рядки",
      "Ігнорувати коментарі '#' та порожні рядки",
      "Розділити за першою двокрапкою ':'",
      "Повернути масив об'єктів"
    ],
    "starterParams": "content",
    "starterBody": "// Розпарсіть директиви robots.txt",
    "tests": [
      {
        "expr": "createRobotsTxtParser('User-agent: *\\nDisallow: /admin\\n# коментар\\nAllow: /')",
        "expected": [
          {
            "directive": "User-agent",
            "path": "*"
          },
          {
            "directive": "Disallow",
            "path": "/admin"
          },
          {
            "directive": "Allow",
            "path": "/"
          }
        ]
      }
    ]
  },
  {
    "id": "5.1",
    "moduleIdx": 5,
    "name": "createMarkdownLivePreview",
    "title": "Текстовий Процесор: Міні-парсер Markdown (заголовки, жирний, списки)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createMarkdownLivePreview(markdownText), яка конвертує заголовки # H1, ## H2, жирний **bold** та списки - item у валідний HTML.",
    "reqs": [
      "Замінити # Heading на <h1>Heading</h1>",
      "Замінити ## Heading на <h2>Heading</h2>",
      "Замінити **text** на <strong>text</strong>",
      "Повернути скомпільований рядок HTML"
    ],
    "starterParams": "markdownText",
    "starterBody": "// Скомпілюйте Markdown у HTML",
    "tests": [
      {
        "expr": "createMarkdownLivePreview('# Заголовок\\n## Підзаголовок з **жирним**')",
        "expected": "<h1>Заголовок</h1>\n<h2>Підзаголовок з <strong>жирним</strong></h2>"
      }
    ]
  },
  {
    "id": "5.2",
    "moduleIdx": 5,
    "name": "createJsonTreeViewer",
    "title": "Текстовий Процесор: Валідатор та красиве форматування JSON рядка",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createJsonTreeViewer(jsonString, indent = 2), яка перевіряє валідність JSON. Якщо валідний — повертає { isValid: true, formatted: JSON.stringify(obj, null, indent) }, якщо ні — { isValid: false, error: err.message }.",
    "reqs": [
      "Спробувати виконати JSON.parse(jsonString)",
      "При успіху повернути { isValid: true, formatted }",
      "При помилці повернути { isValid: false, error }",
      "Підтримати відступи indent"
    ],
    "starterParams": "jsonString, indent = 2",
    "starterBody": "// Перевірте та відформатуйте JSON",
    "tests": [
      {
        "expr": "createJsonTreeViewer('{\"a\":1}').isValid",
        "expected": true
      },
      {
        "expr": "createJsonTreeViewer('{broken}').isValid",
        "expected": false
      }
    ]
  },
  {
    "id": "5.3",
    "moduleIdx": 5,
    "name": "createHtmlSanitizer",
    "title": "Текстовий Процесор: Санітайзер HTML проти XSS ін'єкцій",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createHtmlSanitizer(dirtyHtml), яка екранує небезпечні символи &, <, >, \", ' у безпечні HTML сутності (&amp;, &lt;, &gt;, &quot;, &#39;).",
    "reqs": [
      "Замінити & на &amp;",
      "Замінити < на &lt; та > на &gt;",
      "Замінити \" на &quot; та ' на &#39;",
      "Повернути безпечний екранований рядок"
    ],
    "starterParams": "dirtyHtml",
    "starterBody": "// Екрануйте небезпечні символи",
    "tests": [
      {
        "expr": "createHtmlSanitizer('<script>alert(\"xss\");</script>')",
        "expected": "&lt;script&gt;alert(&quot;xss&quot;);&lt;/script&gt;"
      }
    ]
  },
  {
    "id": "5.4",
    "moduleIdx": 5,
    "name": "createDiffTextHighlighter",
    "title": "Текстовий Процесор: Порівняння рядків слово-в-слово (Word Diff)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createDiffTextHighlighter(wordsOriginal, wordsModified), яка порівнює два масиви слів однакової довжини та повертає масив [{ word: '...', status: 'same' | 'changed' }].",
    "reqs": [
      "Пройтися по словах",
      "Якщо wordsOriginal[i] === wordsModified[i] -> status: 'same'",
      "Інакше -> status: 'changed'",
      "Повернути масив результатів"
    ],
    "starterParams": "wordsOriginal, wordsModified",
    "starterBody": "// Порівняйте масиви слів",
    "tests": [
      {
        "expr": "createDiffTextHighlighter(['JS', 'швидкий'], ['JS', 'потужний'])",
        "expected": [
          {
            "word": "JS",
            "status": "same"
          },
          {
            "word": "потужний",
            "status": "changed"
          }
        ]
      }
    ]
  },
  {
    "id": "5.5",
    "moduleIdx": 5,
    "name": "createMiniTemplateEngine",
    "title": "Текстовий Процесор: Шаблонізатор змінних {{user.name}}",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createMiniTemplateEngine(template, data), яка замінює всі входження {{key}} значеннями з об'єкта data.",
    "reqs": [
      "Знайти шаблони виду {{key}}",
      "Замінити на data[key] або порожній рядок якщо ключ не знайдено",
      "Повернути готовий рядок"
    ],
    "starterParams": "template, data",
    "starterBody": "// Підставте змінні у шаблон",
    "tests": [
      {
        "expr": "createMiniTemplateEngine('Привіт, {{name}}! Твій баланс: {{balance}} грн', { name: 'Ольга', balance: 500 })",
        "expected": "Привіт, Ольга! Твій баланс: 500 грн"
      }
    ]
  },
  {
    "id": "5.6",
    "moduleIdx": 5,
    "name": "createCssInlineToCamelCase",
    "title": "Текстовий Процесор: Конвертація CSS inline-стилю в JS об'єкт",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createCssInlineToCamelCase(cssString), яка приймає 'background-color: red; font-size: 16px' та повертає об'єкт { backgroundColor: 'red', fontSize: '16px' }.",
    "reqs": [
      "Розбити за крапкою з комою ';'",
      "Розділити ключ і значення за ':'",
      "Перетворити kebab-case ключа у camelCase",
      "Повернути об'єкт властивостей"
    ],
    "starterParams": "cssString",
    "starterBody": "// Перетворіть CSS рядок в JS об'єкт",
    "tests": [
      {
        "expr": "createCssInlineToCamelCase('background-color: #000; font-size: 14px')",
        "expected": {
          "backgroundColor": "#000",
          "fontSize": "14px"
        }
      }
    ]
  },
  {
    "id": "5.7",
    "moduleIdx": 5,
    "name": "createJsTokenizer",
    "title": "Текстовий Процесор: Базовий токенізатор JS коду",
    "level": "Просунутий рівень",
    "goal": "Напишіть функцію createJsTokenizer(codeSnippet), яка розбиває простий код на токени: 'keyword' (const, let, return), 'number' (123), 'string' ('...'), 'symbol' (=, +, ;).",
    "reqs": [
      "Класифікувати ключові слова, числа, рядки та символи",
      "Повернути масив об'єктів [{ type, value }]"
    ],
    "starterParams": "codeSnippet",
    "starterBody": "// Розбийте код на токени",
    "tests": [
      {
        "expr": "createJsTokenizer('const x = 42;')",
        "expected": [
          {
            "type": "keyword",
            "value": "const"
          },
          {
            "type": "symbol",
            "value": "="
          },
          {
            "type": "number",
            "value": "42"
          },
          {
            "type": "symbol",
            "value": ";"
          }
        ]
      }
    ]
  },
  {
    "id": "5.8",
    "moduleIdx": 5,
    "name": "createSyntaxHighlighter",
    "title": "Текстовий Процесор: Підсвічування синтаксису за допомогою <span>",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createSyntaxHighlighter(code), яка обгортає ключові слова JS (function, return, const, let) у <span class='token-keyword'>, а рядки у <span class='token-string'>.",
    "reqs": [
      "Обгорнути ключові слова у <span class='token-keyword'>$1</span>",
      "Обгорнути рядки у <span class='token-string'>$1</span>",
      "Повернути HTML рядок"
    ],
    "starterParams": "code",
    "starterBody": "// Підсвітіть синтаксис коду",
    "tests": [
      {
        "expr": "createSyntaxHighlighter('const a = \"hello\";')",
        "expected": "<span class=\"token-keyword\">const</span> a = <span class=\"token-string\">\"hello\"</span>;"
      }
    ]
  },
  {
    "id": "5.9",
    "moduleIdx": 5,
    "name": "createRegexTesterUI",
    "title": "Текстовий Процесор: Тестування регулярного виразу та список збігів",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createRegexTesterUI(pattern, flags, text), яка створює новий RegExp(pattern, flags) та знаходить всі збіги. Повертає { isValid: true, count: N, matches: [...] } або { isValid: false, error: msg } при невалідній регулярці.",
    "reqs": [
      "Обробити try..catch створення RegExp",
      "Знайти всі збіги через match(regex) || []",
      "Повернути об'єкт результату"
    ],
    "starterParams": "pattern, flags, text",
    "starterBody": "// Протестуйте регулярний вираз",
    "tests": [
      {
        "expr": "createRegexTesterUI('\\\\d+', 'g', 'Тел: 123 та 456')",
        "expected": {
          "isValid": true,
          "count": 2,
          "matches": [
            "123",
            "456"
          ]
        }
      }
    ]
  },
  {
    "id": "5.10",
    "moduleIdx": 5,
    "name": "createBase64EncoderDecoderUI",
    "title": "Текстовий Процесор: Безпечне UTF-8 кодування та декодування Base64",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createBase64EncoderDecoderUI(str, isEncode = true), яка кодує або декодує рядок у Base64 з коректною підтримкою кирилиці.",
    "reqs": [
      "Якщо isEncode: btoa(unescape(encodeURIComponent(str)))",
      "Якщо !isEncode: decodeURIComponent(escape(atob(str)))",
      "Повернути перетворений рядок"
    ],
    "starterParams": "str, isEncode = true",
    "starterBody": "// Закодуйте або декодуйте Base64",
    "tests": [
      {
        "expr": "createBase64EncoderDecoderUI('Київ', true)",
        "expected": "0JrQuNGX0LI="
      },
      {
        "expr": "createBase64EncoderDecoderUI('0JrQuNGX0LI=', false)",
        "expected": "Київ"
      }
    ]
  },
  {
    "id": "5.11",
    "moduleIdx": 5,
    "name": "createCsvToJsonConverter",
    "title": "Текстовий Процесор: Конвертер CSV тексту в масив JSON об'єктів",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createCsvToJsonConverter(csvText), яка перший рядок вважає заголовками колонок, а кожен наступний — об'єктом. Повертає масив об'єктів.",
    "reqs": [
      "Розбити на рядки по \\n",
      "Перший рядок — масив ключів",
      "Сформувати об'єкти для кожного рядка",
      "Повернути масив об'єктів"
    ],
    "starterParams": "csvText",
    "starterBody": "// Конвертуйте CSV в JSON",
    "tests": [
      {
        "expr": "createCsvToJsonConverter('name,age\\nІван,25\\nМарія,22')",
        "expected": [
          {
            "name": "Іван",
            "age": "25"
          },
          {
            "name": "Марія",
            "age": "22"
          }
        ]
      }
    ]
  },
  {
    "id": "5.12",
    "moduleIdx": 5,
    "name": "createJsonToCsvConverter",
    "title": "Текстовий Процесор: Експорт масиву об'єктів у CSV рядок",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createJsonToCsvConverter(items), яка приймає масив однакових об'єктів та формує валідний CSV рядок із заголовком.",
    "reqs": [
      "Отримати ключі з першого елемента",
      "Сформувати рядок заголовків через кому",
      "Сформувати рядки значень",
      "Об'єднати через \\n"
    ],
    "starterParams": "items",
    "starterBody": "// Сформуйте CSV з JSON",
    "tests": [
      {
        "expr": "createJsonToCsvConverter([{ id: 1, val: 'A' }, { id: 2, val: 'B' }])",
        "expected": "id,val\n1,A\n2,B"
      }
    ]
  },
  {
    "id": "5.13",
    "moduleIdx": 5,
    "name": "createXmlDomExplorer",
    "title": "Текстовий Процесор: Базовий екстрактор тегів XML/HTML рядка",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createXmlDomExplorer(xmlString), яка знаходить усі назви тегів у рядку (наприклад <user>, <item>, </user>) та повертає масив унікальних назв тегів у нижньому регістрі.",
    "reqs": [
      "Знайти теги за регулярним виразом /<\\/?([a-zA-Z0-9_-]+)/g",
      "Привести назви тегів до нижнього регістру",
      "Повернути унікальний масив"
    ],
    "starterParams": "xmlString",
    "starterBody": "// Знайдіть усі теги в XML",
    "tests": [
      {
        "expr": "createXmlDomExplorer('<root><item id=\"1\">Hi</item><item>Bye</item></root>')",
        "expected": [
          "root",
          "item"
        ]
      }
    ]
  },
  {
    "id": "5.14",
    "moduleIdx": 5,
    "name": "createJwtTokenInspector",
    "title": "Текстовий Процесор: Декодер JWT токена без верифікації підпису",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createJwtTokenInspector(token), яка розбиває JWT на 3 частини за крапкою, декодує header та payload з base64url і повертає { header, payload, isValid: true } або { isValid: false }.",
    "reqs": [
      "Розбити за крапкою на 3 частини",
      "Декодувати base64url (замінити - на + та _ на /)",
      "Розпарсити JSON",
      "Повернути об'єкт"
    ],
    "starterParams": "token",
    "starterBody": "// Декодуйте JWT токен",
    "tests": [
      {
        "expr": "createJwtTokenInspector('eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxMjM0NSJ9.sig').payload.sub",
        "expected": "12345"
      }
    ]
  },
  {
    "id": "5.15",
    "moduleIdx": 5,
    "name": "createCaseConverterUI",
    "title": "Текстовий Процесор: Конвертація між camelCase, snake_case та kebab-case",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createCaseConverterUI(text, targetFormat), яка конвертує рядок 'hello world' або 'hello_world' у формат targetFormat ('camel', 'snake', 'kebab').",
    "reqs": [
      "Розбити вхідний рядок на слова (за пробілами, дефісами, підкресленнями та великими літерами)",
      "camel: перше слово lowercase, наступні з великої літери",
      "snake: всі lowercase через '_'",
      "kebab: всі lowercase через '-'"
    ],
    "starterParams": "text, targetFormat",
    "starterBody": "// Змініть регістр тексту",
    "tests": [
      {
        "expr": "createCaseConverterUI('hello world', 'camel')",
        "expected": "helloWorld"
      },
      {
        "expr": "createCaseConverterUI('helloWorld', 'kebab')",
        "expected": "hello-world"
      }
    ]
  },
  {
    "id": "5.16",
    "moduleIdx": 5,
    "name": "createAsciiArtBanner",
    "title": "Текстовий Процесор: Створення рамки для банера в стилі ASCII",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createAsciiArtBanner(text), яка повертає рядок text всередині акуратної текстової рамки з символів '+' та '-'.",
    "reqs": [
      "Довжина тексту визначає ширину рамки",
      "Верхня та нижня лінія: '+' + '-'.repeat(len + 2) + '+'",
      "Середня лінія: '| ' + text + ' |'",
      "Поєднати через \\n"
    ],
    "starterParams": "text",
    "starterBody": "// Побудуйте ASCII рамку",
    "tests": [
      {
        "expr": "createAsciiArtBanner('CAMP')",
        "expected": "+------+\n| CAMP |\n+------+"
      }
    ]
  },
  {
    "id": "5.17",
    "moduleIdx": 5,
    "name": "createEmojiPickerFilter",
    "title": "Текстовий Процесор: Фільтрація емодзі за ключовими словами",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createEmojiPickerFilter(emojiList, query), яка приймає [{ emoji: '🔥', keywords: 'fire вогонь hot' }] і повертає масив емодзі, що відповідають запиту query.",
    "reqs": [
      "Якщо query порожній — повернути всі емодзі",
      "Регістронезалежний пошук за keywords",
      "Повернути масив символів емодзі"
    ],
    "starterParams": "emojiList, query",
    "starterBody": "// Відфільтруйте емодзі",
    "tests": [
      {
        "expr": "createEmojiPickerFilter([{ emoji: '🔥', keywords: 'fire вогонь' }, { emoji: '⭐', keywords: 'star зірка' }], 'вогонь')",
        "expected": [
          "🔥"
        ]
      }
    ]
  },
  {
    "id": "5.18",
    "moduleIdx": 5,
    "name": "createLoremIpsumGenerator",
    "title": "Текстовий Процесор: Генератор placeholder тексту на N слів",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createLoremIpsumGenerator(wordsCount), яка генерує рядок із wordsCount слів класичного латинського тексту, починаючи з великої літери та закінчуючи крапкою.",
    "reqs": [
      "Базовий словник: lorem, ipsum, dolor, sit, amet, consectetur, adipiscing, elit, sed, do, eiusmod",
      "Взяти wordsCount слів циклічно зі словника",
      "Перше слово з великої літери, в кінці крапка",
      "Повернути рядок"
    ],
    "starterParams": "wordsCount",
    "starterBody": "// Згенеруйте текст Lorem Ipsum",
    "tests": [
      {
        "expr": "createLoremIpsumGenerator(4)",
        "expected": "Lorem ipsum dolor sit."
      }
    ]
  },
  {
    "id": "5.19",
    "moduleIdx": 5,
    "name": "createRomanNumeralConverter",
    "title": "Текстовий Процесор: Конвертація арабських чисел у римські (1..3999)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createRomanNumeralConverter(num), яка переводить число 1..3999 у римський запис (наприклад 2026 -> 'MMXXVI').",
    "reqs": [
      "Таблиця відповідностей: M:1000, CM:900, D:500, CD:400, C:100, XC:90, L:50, XL:40, X:10, IX:9, V:5, IV:4, I:1",
      "Послідовно віднімати значення",
      "Повернути рядок римського числа"
    ],
    "starterParams": "num",
    "starterBody": "// Переведіть число в римське",
    "tests": [
      {
        "expr": "createRomanNumeralConverter(2026)",
        "expected": "MMXXVI"
      },
      {
        "expr": "createRomanNumeralConverter(9)",
        "expected": "IX"
      }
    ]
  },
  {
    "id": "5.20",
    "moduleIdx": 5,
    "name": "createTypingSpeedTestEngine",
    "title": "Текстовий Процесор: Розрахунок точності набору тексту (Accuracy %)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createTypingSpeedTestEngine(targetText, typedText), яка порівнює символи за індексами і повертає відсоток правильно введених символів: Math.round((correct / targetLength) * 100).",
    "reqs": [
      "Порівняти кожен символ typedText[i] з targetText[i]",
      "Порахувати кількість збігів correct",
      "Розрахувати відсоток від targetText.length",
      "Повернути ціле число відсотків"
    ],
    "starterParams": "targetText, typedText",
    "starterBody": "// Розрахуйте точність набору тексту",
    "tests": [
      {
        "expr": "createTypingSpeedTestEngine('hello', 'helo')",
        "expected": 60
      },
      {
        "expr": "createTypingSpeedTestEngine('react', 'react')",
        "expected": 100
      }
    ]
  },
  {
    "id": "5.21",
    "moduleIdx": 5,
    "name": "createLevenshteinDistanceMatrix",
    "title": "Текстовий Процесор: Відстань Левенштейна між двома словами",
    "level": "Просунутий рівень",
    "goal": "Напишіть функцію createLevenshteinDistanceMatrix(a, b), яка обчислює мінімальну кількість операцій вставки, видалення або заміни символу для перетворення рядка a в рядок b.",
    "reqs": [
      "Динамічне програмування (матриця dp розміром (a.length+1) x (b.length+1))",
      "Заповнити базові умови dp[i][0] = i, dp[0][j] = j",
      "Повернути мінімальну вартість редагування"
    ],
    "starterParams": "a, b",
    "starterBody": "// Обчисліть відстань Левенштейна",
    "tests": [
      {
        "expr": "createLevenshteinDistanceMatrix('кіт', 'кит')",
        "expected": 1
      },
      {
        "expr": "createLevenshteinDistanceMatrix('kitten', 'sitting')",
        "expected": 3
      }
    ]
  },
  {
    "id": "5.22",
    "moduleIdx": 5,
    "name": "createChangelogParser",
    "title": "Текстовий Процесор: Парсинг версій CHANGELOG.md у структуровані релізи",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createChangelogParser(markdownText), яка знаходить заголовки версій '## [1.2.0] - 2026-05-10' та повертає масив [{ version: '1.2.0', date: '2026-05-10' }].",
    "reqs": [
      "Знайти рядки виду ## [x.y.z] - YYYY-MM-DD",
      "Витягти номер версії та дату",
      "Повернути масив знайдених релізів"
    ],
    "starterParams": "markdownText",
    "starterBody": "// Розпарсіть список версій з changelog",
    "tests": [
      {
        "expr": "createChangelogParser('## [1.0.0] - 2026-01-01\\nПерший випуск\\n## [1.1.0] - 2026-02-15')",
        "expected": [
          {
            "version": "1.0.0",
            "date": "2026-01-01"
          },
          {
            "version": "1.1.0",
            "date": "2026-02-15"
          }
        ]
      }
    ]
  },
  {
    "id": "5.23",
    "moduleIdx": 5,
    "name": "createSubtitlesSrtParser",
    "title": "Текстовий Процесор: Парсинг файлу субтитрів .srt",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createSubtitlesSrtParser(srtContent), яка розбиває субтитри на блоки і повертає масив об'єктів [{ id: 1, time: '00:00:01,000 --> 00:00:04,000', text: 'Привіт світ' }].",
    "reqs": [
      "Розбити блоки за подвійним переносом рядка \\n\\n",
      "Перший рядок блоку — числовий id",
      "Другий рядок — таймкод зі стрілкою -->",
      "Решта рядків — текст субтитра",
      "Повернути масив об'єктів"
    ],
    "starterParams": "srtContent",
    "starterBody": "// Розпарсіть блоки субтитрів",
    "tests": [
      {
        "expr": "createSubtitlesSrtParser('1\\n00:00:01,000 --> 00:00:02,000\\nПривіт!\\n\\n2\\n00:00:03,000 --> 00:00:04,000\\nЯк справи?')",
        "expected": [
          {
            "id": 1,
            "time": "00:00:01,000 --> 00:00:02,000",
            "text": "Привіт!"
          },
          {
            "id": 2,
            "time": "00:00:03,000 --> 00:00:04,000",
            "text": "Як справи?"
          }
        ]
      }
    ]
  },
  {
    "id": "5.24",
    "moduleIdx": 5,
    "name": "createSvgPathDParser",
    "title": "Текстовий Процесор: Парсинг команд шляху SVG (d='M 10 20 L 30 40')",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createSvgPathDParser(pathD), яка знаходить усі команди шляху (M, L, C, Z) та їхні координати, повертаючи масив [{ command: 'M', args: [10, 20] }].",
    "reqs": [
      "Знайти літери команд [MLHVCSQTAZmlhvcssqtaz]",
      "Витягти числові параметри після команди",
      "Повернути структурований масив"
    ],
    "starterParams": "pathD",
    "starterBody": "// Розпарсіть команди SVG шляху",
    "tests": [
      {
        "expr": "createSvgPathDParser('M 10 20 L 30 40 Z')",
        "expected": [
          {
            "command": "M",
            "args": [
              10,
              20
            ]
          },
          {
            "command": "L",
            "args": [
              30,
              40
            ]
          },
          {
            "command": "Z",
            "args": []
          }
        ]
      }
    ]
  },
  {
    "id": "5.25",
    "moduleIdx": 5,
    "name": "createCronExpressionExplainer",
    "title": "Текстовий Процесор: Базовий перекладач cron виразів людською мовою",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createCronExpressionExplainer(cronStr), яка приймає стандартні 5 полів cron (хв, год, день, місяць, день тижня) і якщо це '* * * * *' повертає 'Щохвилини', якщо '*/5 * * * *' — 'Кожні 5 хвилин', якщо '0 * * * *' — 'Щогодини'.",
    "reqs": [
      "Підтримати '* * * * *' -> 'Щохвилини'",
      "Підтримати '*/N * * * *' -> 'Кожні N хвилин'",
      "Підтримати '0 * * * *' -> 'Щогодини'",
      "Інакше повернути 'За розкладом: ' + cronStr"
    ],
    "starterParams": "cronStr",
    "starterBody": "// Поясніть розклад cron",
    "tests": [
      {
        "expr": "createCronExpressionExplainer('* * * * *')",
        "expected": "Щохвилини"
      },
      {
        "expr": "createCronExpressionExplainer('*/15 * * * *')",
        "expected": "Кожні 15 хвилин"
      }
    ]
  },
  {
    "id": "5.26",
    "moduleIdx": 5,
    "name": "createSemanticVersionComparator",
    "title": "Текстовий Процесор: Порівняння версій за правилами SemVer (1.2.3)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createSemanticVersionComparator(v1, v2), яка порівнює дві версії X.Y.Z. Повертає 1 якщо v1 > v2, -1 якщо v1 < v2, і 0 якщо вони однакові.",
    "reqs": [
      "Розбити версії за крапкою '.'",
      "Порівняти числа major, minor, patch послідовно",
      "Повернути 1, -1 або 0"
    ],
    "starterParams": "v1, v2",
    "starterBody": "// Порівняйте дві SemVer версії",
    "tests": [
      {
        "expr": "createSemanticVersionComparator('1.10.0', '1.2.0')",
        "expected": 1
      },
      {
        "expr": "createSemanticVersionComparator('2.0.0', '2.0.0')",
        "expected": 0
      },
      {
        "expr": "createSemanticVersionComparator('1.0.5', '1.0.9')",
        "expected": -1
      }
    ]
  },
  {
    "id": "5.27",
    "moduleIdx": 5,
    "name": "createDotEnvFileParser",
    "title": "Текстовий Процесор: Парсер конфігураційного файлу .env",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createDotEnvFileParser(envContent), яка розбирає вміст .env на об'єкт { KEY: 'VALUE' }, відкидаючи рядки коментарів (#) та видаляючи лапки навколо значень.",
    "reqs": [
      "Розбити на рядки",
      "Ігнорувати порожні рядки та рядки, що починаються з '#'",
      "Знайти перше входження '='",
      "Видалити подвійні або одинарні лапки навколо значення",
      "Повернути об'єкт"
    ],
    "starterParams": "envContent",
    "starterBody": "// Розпарсіть змінні середовища",
    "tests": [
      {
        "expr": "createDotEnvFileParser('PORT=3000\\n# коментар\\nDB_HOST=\"localhost\"')",
        "expected": {
          "PORT": "3000",
          "DB_HOST": "localhost"
        }
      }
    ]
  },
  {
    "id": "5.28",
    "moduleIdx": 5,
    "name": "createYamlKeyValueParser",
    "title": "Текстовий Процесор: Парсер базових пар ключ: значення з YAML рядка",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createYamlKeyValueParser(yamlText), яка приймає рядки виду 'name: Camp\\nversion: 2' та повертає { name: 'Camp', version: '2' }.",
    "reqs": [
      "Розбити за переносом рядка",
      "Виділити ключ до ':' та значення після ':'",
      "Очистити від зайвих пробілів",
      "Повернути об'єкт"
    ],
    "starterParams": "yamlText",
    "starterBody": "// Розпарсіть базовий YAML",
    "tests": [
      {
        "expr": "createYamlKeyValueParser('title: Frontend\\nlevel: Advanced')",
        "expected": {
          "title": "Frontend",
          "level": "Advanced"
        }
      }
    ]
  },
  {
    "id": "5.29",
    "moduleIdx": 5,
    "name": "createColorFormatConverter",
    "title": "Текстовий Процесор: Конвертація кольору rgb(r, g, b) у HEX (#rrggbb)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createColorFormatConverter(rgbString), яка перетворює рядок наприклад 'rgb(255, 0, 128)' у '#ff0080'.",
    "reqs": [
      "Витягти три числа з рядка",
      "Перевести кожне число у hex з паддінгом до 2 символів (padStart(2, '0'))",
      "Сформувати рядок з префіксом '#'",
      "Повернути HEX рядок у нижньому регістрі"
    ],
    "starterParams": "rgbString",
    "starterBody": "// Конвертуйте RGB у HEX",
    "tests": [
      {
        "expr": "createColorFormatConverter('rgb(62, 207, 142)')",
        "expected": "#3ecf8e"
      }
    ]
  },
  {
    "id": "5.30",
    "moduleIdx": 5,
    "name": "createWordFrequencyAnalyzer",
    "title": "Текстовий Процесор: Статистика частоти слів у тексті (Frequency Map)",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createWordFrequencyAnalyzer(text), яка розбиває текст на слова (тільки літери), приводить до нижнього регістру та повертає об'єкт із частотою кожного слова { word: count }.",
    "reqs": [
      "Виділити слова через регулярний вираз /[a-zA-Zа-яА-ЯіїєґІЇЄҐ0-9]+/g",
      "Привести всі слова до lowercase",
      "Підрахувати частоту",
      "Повернути об'єкт частот"
    ],
    "starterParams": "text",
    "starterBody": "// Порахуйте частоту слів",
    "tests": [
      {
        "expr": "createWordFrequencyAnalyzer('Київ — столиця. Київ прекрасний!')",
        "expected": {
          "київ": 2,
          "столиця": 1,
          "прекрасний": 1
        }
      }
    ]
  },
  {
    "id": "5.31",
    "moduleIdx": 5,
    "name": "createAnagramFinderUI",
    "title": "Текстовий Процесор: Пошук анаграм до заданого слова",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createAnagramFinderUI(targetWord, candidateWords), яка повертає масив слів із candidateWords, що є анаграмами targetWord (складаються з тих самих літер у тій самій кількості).",
    "reqs": [
      "Нормалізувати слова: lowercase та сортування літер split('').sort().join('')",
      "Порівняти нормалізовані форми",
      "Відкинути однакове слово (якщо збігається з targetWord)",
      "Повернути масив знайдених анаграм"
    ],
    "starterParams": "targetWord, candidateWords",
    "starterBody": "// Знайдіть анаграми до слова",
    "tests": [
      {
        "expr": "createAnagramFinderUI('літо', ['тіло', 'стіл', 'літо', 'кіт'])",
        "expected": [
          "тіло"
        ]
      }
    ]
  },
  {
    "id": "5.32",
    "moduleIdx": 5,
    "name": "createCaesarCipherUI",
    "title": "Текстовий Процесор: Шифр Цезаря для латинського алфавіту",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createCaesarCipherUI(text, shift = 3), яка зсуває кожну латинську літеру вправо на shift позицій за алфавітом, зберігаючи регістр літер. Нелатинські символи не змінюються.",
    "reqs": [
      "Обробити літери A-Z та a-z",
      "Зсув за модулем 26",
      "Зберегти регістр",
      "Повернути зашифрований рядок"
    ],
    "starterParams": "text, shift = 3",
    "starterBody": "// Зашифруйте текст шифром Цезаря",
    "tests": [
      {
        "expr": "createCaesarCipherUI('abc', 3)",
        "expected": "def"
      },
      {
        "expr": "createCaesarCipherUI('XYZ', 3)",
        "expected": "ABC"
      }
    ]
  },
  {
    "id": "5.33",
    "moduleIdx": 5,
    "name": "createMorseToAudioSimulator",
    "title": "Текстовий Процесор: Генератор таймінгів для звуку коду Морзе",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createMorseToAudioSimulator(morseStr), яка перетворює крапки '.' (тривалість 100мс) та тире '-' (тривалість 300мс) на послідовність тривалостей звуку в мілісекундах [100, 300, ...].",
    "reqs": [
      "Символ '.' перетворюється на число 100",
      "Символ '-' перетворюється на число 300",
      "Ігнорувати пробіли та інші символи",
      "Повернути масив тривалостей"
    ],
    "starterParams": "morseStr",
    "starterBody": "// Розрахуйте таймінги звуку Морзе",
    "tests": [
      {
        "expr": "createMorseToAudioSimulator('... --- ...')",
        "expected": [
          100,
          100,
          100,
          300,
          300,
          300,
          100,
          100,
          100
        ]
      }
    ]
  },
  {
    "id": "5.34",
    "moduleIdx": 5,
    "name": "createMarkdownTableGenerator",
    "title": "Текстовий Процесор: Генератор Markdown таблиці з масивів заголовків та рядків",
    "level": "Базовий рівень",
    "goal": "Напишіть функцію createMarkdownTableGenerator(headers, rows), яка створює форматовану таблицю Markdown із розділювачем | --- | --- |.",
    "reqs": [
      "Рядок заголовків: | col1 | col2 |",
      "Розділювач: | --- | --- |",
      "Рядки даних: | val1 | val2 |",
      "Повернути зшитий рядок через \\n"
    ],
    "starterParams": "headers, rows",
    "starterBody": "// Згенеруйте Markdown таблицю",
    "tests": [
      {
        "expr": "createMarkdownTableGenerator(['A', 'B'], [['1', '2']])",
        "expected": "| A | B |\n| --- | --- |\n| 1 | 2 |"
      }
    ]
  },
  {
    "id": "5.35",
    "moduleIdx": 5,
    "name": "createJsonSchemaValidatorBasic",
    "title": "Текстовий Процесор: Валідатор типів властивостей об'єкта (Mini JSON Schema)",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createJsonSchemaValidatorBasic(schema, data), де schema описує очікувані типи { name: 'string', age: 'number' }. Повертає { isValid: true } або { isValid: false, errors: ['Поле age має невірний тип'] }.",
    "reqs": [
      "Перевірити наявність та typeof кожної властивості зі schema",
      "Зібрати помилки у масив errors",
      "Повернути { isValid: errors.length === 0, errors }"
    ],
    "starterParams": "schema, data",
    "starterBody": "// Перевірте типи даних за схемою",
    "tests": [
      {
        "expr": "createJsonSchemaValidatorBasic({ name: 'string', age: 'number' }, { name: 'Тарас', age: 25 })",
        "expected": {
          "isValid": true,
          "errors": []
        }
      },
      {
        "expr": "createJsonSchemaValidatorBasic({ age: 'number' }, { age: '25' }).isValid",
        "expected": false
      }
    ]
  },
  {
    "id": "5.36",
    "moduleIdx": 5,
    "name": "createSqlWhereClauseBuilder",
    "title": "Текстовий Процесор: Генератор безпечного SQL WHERE рядка з фільтрів",
    "level": "Середній рівень",
    "goal": "Напишіть функцію createSqlWhereClauseBuilder(filters), яка приймає об'єкт { role: 'admin', active: 1 } і формує рядок 'WHERE role = \\'admin\\' AND active = 1'. Якщо filters порожній — повертає ''.",
    "reqs": [
      "Числа підставляти без лапок, рядки — в одинарних лапках '...'",
      "З'єднувати умови через ' AND '",
      "Додати префікс 'WHERE '",
      "Якщо фільтрів немає — повернути ''"
    ],
    "starterParams": "filters",
    "starterBody": "// Згенеруйте SQL WHERE фрагмент",
    "tests": [
      {
        "expr": "createSqlWhereClauseBuilder({ status: 'active', count: 10 })",
        "expected": "WHERE status = 'active' AND count = 10"
      }
    ]
  },
  {
    "id": "5.37",
    "moduleIdx": 5,
    "name": "createCodeObfuscatorSimple",
    "title": "Текстовий Процесор: Заміна імен змінних на короткі ідентифікатори (_a, _b)",
    "level": "Просунутий рівень",
    "goal": "Напишіть функцію createCodeObfuscatorSimple(code, variableNames), яка знаходить у тексті коду всі входження імен змінних з variableNames та замінює їх на короткі назви '_a', '_b', '_c' тощо.",
    "reqs": [
      "Для кожної змінної з масиву сформувати коротке ім'я '_a' + index або літеру",
      "Використати межі слів \\b щоб не пошкодити інші слова",
      "Повернути замінений текст коду"
    ],
    "starterParams": "code, variableNames",
    "starterBody": "// Замініть імена змінних на обфусковані",
    "tests": [
      {
        "expr": "createCodeObfuscatorSimple('let totalCounter = 0; totalCounter++;', ['totalCounter'])",
        "expected": "let _a = 0; _a++;"
      }
    ]
  }
];

export const ENCRYPTED_SOLUTIONS = {
  "1.1": "ce704dee43ad923326661867:fd5044d928a7eb1321950534658c0abc:21469bc367462614aadc2a3aed59834edb54db33851b80cab84615a094e647d14aee12c6e696af07a5be109d16d425ceb0bf194b3cb1e263ee445bcffcf44ffde15b94d0c03d1181b103e5650d2e33a64fad64dd46b1a4363ba9377731a9dba14dadaefebac4",
  "1.2": "9383d789a773d255dd188cc7:b18b419807f9ea364b2d49b6170fd2b0:198d6f44df368ca3957fa63fb2d3d88b9c4170fe6c8422ff8288a7c29ee4757270e6b3d104ab7b17d55728a3373fc8979204fc2072f62c92ca603cab17d4ad3b23ca796c7731a21a0182f59535fbbcb8211db7d83bf675e8fd106ad46bb76cf28f5d07322ed3bc5dab6a80ca96c2fdd693943082afd8e4328f4dcd23cc74",
  "1.3": "b158f061e409af7fb293f8d1:e7327ab6eef75456708f1f758b6c3e1d:17872dc8d176d9c7f6c08fe725ad8856d20bc1af48a3699ac9e676d0e37da55169d8b210a8873008b6f6219fdc5edb768eec8c774e463df4283096e213da6e650d7cdb12ee2366a4aa592ad38eabe924fd3954137908844ab6441cdeb1683edefea0b12dc79502660292cdfec0b22e6b211042a9533f72b1590a87564c9bee1b787ba8ec99507d575a131967f0aeb94a244ca50c35d5509d20",
  "1.4": "1cb8e8e1a69aa69a446e67a0:4dac5e8d672aa6798db6d4b534241735:8ef10363ebdb55ef487681582833ad243e6d1a8a6dfb25184733a31d0ff9349b0dd50ff0d6dcb5abaf8eca5c4d0c5fbaa7e4c87ed4130895c7f521e9337b3d259e2674137fbc41f3824b024de5d8cd67386b09d401d64e461dab6d53f14b4f5d3e6c5a9daf",
  "1.5": "982a54ace09c7c5a82807a95:f35c287f304625dd306546ed0775b344:9fb20af429b4daaf38dfef6d79adec5cf7f5f9a422852ddbb224df908e5850f0d7e4cb9e480f7a57845ca430f802c6d82d8d984bf081ed113a7d877056f29067941e827fbd54a99d6021dd546179956209c31dd5919952bb576ab1ff35acddbe0d7bb32a94f4881db7663d285a3f3ae7b3db03567bf1cfabc695352745b53073b5bc931ed3af1073bab39af0bde26988745e0626927dca825629b9c614272e7bf46a94359a38fc983c7c4451c49844578dca6d39f4822265917b129f3a51760788ac7454149ebadb",
  "1.6": "dbb59523d629691fa35edfc2:ac1315158861c14ba7546722cf949131:c01680f2796b236b36d5775348ac1a809cbcd249f3c61fa1532ffc59f8103734485acbb6291d74899c0db0551eb6195d70c6f47df9883bb27c933783b2cda9febc820cf50a7e814929850dca",
  "1.7": "ab63e887432260e5d13c0370:d7bd9b7b3a6fce8e21feeb97db11ed8a:38bdb60f659afcec05952cdb7b121fcb246edfb8e26f4aef85c5f6caa75ca8dcbd3a3e359c02dc8e3d29f76a6831276e96d3ee3d7a432d59330e88f1c60febc389f1619006ed6c",
  "1.8": "7b2d1fa7b0476fb8b4611e24:b2f2f42aad5cf8e9c77ccd271919eae3:713b72eface020fce3fdfd3fe62f0667697252ffb2920c4d83769d7f4da333dece68c85624adb403c0a8ae574acd8152c3e8f61b9971d40f771b9a82b9ae3d28eeed2822cd3ebd8ef6a42eb552acbd47f2639e45c8ca23f87101cb8e0d7f74703df268b16252db99f4b93fb65c8c570afb",
  "1.9": "e28df329fbdfa3852204d314:3f58e42b5ddb022ab7fa0c3768fee323:a7e80431d78050d31bf17a9b4effadd0fc090a7b6ac3aa146a6b97018cf2745a62bb0d47d69fef61bd417d6ece63a31a86e45ea37151415d753c0154ef8f27ce91f7c055fdb0d567555e5ef4fbb0f6487dddb1574496c4ab7f2ecd43418215ffe57fae15c9e66e20e69cc7365971048ba98864d86908f99f35a6211ca11e523482b183d8d4fb3771fe360f3de8a677f147fb554b4330111abe74f61761c2bc0ff7e4464ff055a713738a21bfbd404f43a92bfc4a6c9f4014d0c9e39c2d673734867376a685f105fc3f61da23316b187a1ea2",
  "1.10": "6cf2380688ed4e2a7295c05f:8b617f5d729b0602095206039103c8de:2b6af20570390edfe069dd835fa1c1a5262222a5eb8747361fa1029469db53571a649bdd4c62e34cd2ac89e14e0c9edb9ca64d75da9535fa7cf3ee756f2f583c1fb4c137fa6dc082feceb40199eee8c1c6ef771af2a0012cccfd3813d8b264555a4891e7e0d9db920451692cb1e95f78c460eda12e592d709e442cfee901961a1f14e18e76ca86297b659c3ed299b5c9dcc9c8950e1ca3bc7fcb36f98f904d8e59d293e629725b07f70c75434d1ae21b107dbe038a2b62bbc92125cc38c41d738cedd753255e6d46cb86342ea267",
  "1.11": "75632f602f34c7198609b27e:37fe45ef547f5170bcfbcc30a094e4e6:b3a0561fcf93c1d925ed516871aa7fa6534ba5277b6c5b8d61ef75f0b86030f1afa3ecf0e0e0979667d37c545e3554dc70ab08f2a1faa08fc088b5ec7ddf064ad038219fbf933fb05efa59c704aa7f350b7ab26de1ba5d855b0b1f0d0f23f5de780629fdd2fc4578151e98eb1ef9711541f2df559bc85927cd72af",
  "1.12": "e84d84051c5c661e035e861f:ac90eb69a9ca41c5814eccb1a9f9c142:de1f556b491e2ee5a35e12c56b84be79b236856379076640d9466a03291d421f3770dcffab759aa4fe4dbb76684ad8f19212f4563a549f202c13e03e40279e6a839beb997e00a56e620f11af531b8eeddc6030c7e39f5ccb9b9e43cf27fde8962fc242db25ea0d85e5ca851e90a3acc4e54fca46523636bf7de42aa14c9f61f77858fe61f076462347cf61fd859ebcc820ded08d5c325274af6ad4cd4f9a22f255d8888acfa74db52d72a7a479ad01b4bc9041d26583f12dc28f87d844a7698ec5604eae",
  "1.13": "f8b21b4da6df0631dc721d60:36d74c343a8901ede9f4047d52f63a1d:403f8a582469dc98d6e786f70c15526cfdfbe1bc162c9daeadacfeaa67a7cdef71a28186434d868a5f93ce2471d364f1b3e925a31cdb4af72284abaa8e55ba778d9c480c91673ea84e42beb1c2362d875816e758065a3264fed92da517500592c72d00c7530d843316ad87f3ddb70694d60f6af22f7bc2c266064f8cd762477d78f6da39f42c46c96371719dd38e0bf15d8173f656a7ea506fb8b948dfb7566e65db26ca822bd6fbbcf201995b2afb2b69be5ad81f944b16f96bd2356e1d163419445d497eb0128e359d2d37f806c61292751b7438c3e96269",
  "1.14": "35d8dff84f83b1ed5113ae07:c80cce4105bb93b6e558eb5029b7bf43:7031a62bf712064211d217e155885bd3769b4c1da893e9fa7c528167d8433f60222e70a6f72812cf5ef749e699960d549f914368cda7c1f2e62f71c2d06768a45fd17eb0eb1f67882628078118fee3409ca7b9d2975690a9bbf741ae613d3682dcd7630ea243c469776eedb5f8ae1fa122",
  "1.15": "1fdc78f4605e952b8eba14ca:95d1945d2324d55801d53e8ebcf0cf23:1e5584727684bcaa7589bee47640eec1c259007849f002f5c24499dcb2a8063a26d63a86d1f9f5a92fb44522bf6c483ab4ef8e5521b5e35357757067eb1a6f25cc259961a63bb4efb97ca0d374715a7f1f05ac1ebe350f42abdc05bd25221655891d549985c0eb3b80f3ff00501354b6dc5b89c09d5e8dc477979de774c57607fafc105355824bcb7853777e48f2ad841f",
  "1.16": "f0adaf192cb6096212c8787f:90cfccf50b5bfb8a4103871afeb97637:17d8969ece7ebcd126f6f99d6ef974b12c2262c024a64c1b6401170a9a5d9f8edcb00a9888b32c1f2d6383f3f3adaff7fb2c98bd75a735db02b8b3a9833780bf09f5638fe75f8f60051bd3fd654c001bfbd0a95b891eb5a0c005f768a204cbe6365ad5909c6ccf755441c02e36d9a243a57beafb784a5843f3e192d1be0800d055fb1b1977f2bf3cce2c909140a50cabf40a35c6bd39d208e4f21793ede9f3f631ba810d5dcc98bbdb29ca978cca2d9773b80bb2edd88cb32cce56ca13cac24d",
  "1.17": "1562aa50b1dbbab978334a03:28dce29800972062c69aa67ff66afae4:e4cf7cb80ae5ba0a645f9f5d244ed5a4ee3575f65b79fc40f68e063c112a4982650e9bf506a667c50906cd8c9c70815f324213f301d12c86c7047542fe4ea49bb862c0153212fa161ccd5300d0b7ae8952496f6c6d6c46cf5003b00085e63ba9879a725894940d981197cd23d139686aa13e0c8a2c3c224fe8bdd0dcc29bd272dd6c0d388e38992d362ce7fa61ea880a8e671e89",
  "1.18": "c8e415667d1e8d7dac9d2154:9c8e792c67db9b14e74926976ae413c2:a94b0a889b05e8754bc45211d69664892ea1190bd751fa683dfde7ba163d74e72a2361efe3725041817e6dbd74f7092bd772d0c39447eedd9298539bc68671e3d461f262e0d5db8b5bf0bf3d6f58f82f4b397ef3f46830c1ff921e429c5085d8d23122bed4341fab160e981a112b8b026dc98a008bb4d5d35c1bc3dd3b3d543567f50699cb6a59745494898165e6fd82eff0c9905516cd9bc58450ef18056bcd82f7f2042e201abc1a594ade0c95",
  "1.19": "c41b97a37b0681df7e9fbde5:93cecd6ed47841b1e165f64b06990943:b13079f583de52bf0f1be29bd5203cd867dd2aa037c6f3cf9c78e048b444193e5fe6224e65f61a4f2d7f5cfd36f8e25d9ae6a78d5baed81742a4c7b358a6135ac3aa19a3f886a5234eca88426a31ae0ced8204fc79f996d2a8dbc3d38b76ae85a4d72dda83c76e134d224c376f94ed64d5871609735b4a87de7b680f1deebdd42c5f1e746f5c9edb89782c12b8a398bffb390a15f26189fb861a2a6c",
  "1.20": "c37bfbf25109b3669d274158:e89ba24c538f937ef416300883259f15:7d801ada89a07c5f8779bf31e4b0c49ba8c9b3916161075235b3fb3111e279997d6948375a13c16c3598c58d809888015ef421ab93530a040bbba36543654e75804b31cdd026a827faa555afae36fb25fd46ed6eceac7654865f421cd9df908ad9e01bcab310c31bccdd493cb19a59b5bfed5dbd2391bbaed2dd5536d6af4f93821bacd429c8ebe9d62b71220265d2876c5d277a88efa3177d04983008ec4af43b598e30dc593f0aa48ab45d4c18e9d963e1aa0613a5",
  "1.21": "1fdcb653e90a761191b90af2:f582b12a3b73a7bd92f17d9006ff3046:8ce37d438ee4c7a1c41c5b55386964f983209376e9f5876c8468842ccd38fc2bf374a8e64b8972defba20ecf796f3fad96b11cbfd6dc0d598ffa09023359d520dbed0116648bb3bf031c6fe07a9217d7e207ffd31dc5ac6ca16a65978e8820e09c7d60a545645c042b2013900568891d959d0450274fb6c02a567636df06e580fd9a339e98c663b2024aa400f045f022d8b202e866ade706b3249309f488e7aa679afaf47eeecedce26982bf510cd9880646d38554e80ad11d98814fafdb47e3712bc8da9e129ccc3b2cc8354a1d1a3c9c379ae9b1dadea7f817dab1582f4b5c342f60c3255184581bc8a00ffcb33e5f6e63cec4afc4550906e1110115",
  "1.22": "5c777f249b6c3b70396ccc23:83859dc449fa4332effef3694def8121:561902182cc8fa8fc9fe2de977ea1ea9b10d5855519b8b1a48e9035358b42284d3e08fd8de032bae616a92cfed19a1502237f9d9b8a4a95eb7825419c1d67429e75ebd7ecbf7bb95786a125f9476f673f350e6948ecd69e1a1b78a130d0065ef62c50c656819b90e861e0a3fec7f536b24c34bcaa434ccd3dc73551a99642b2ac9f5540a533915f4e089fd53032a47c7fbf4b2757a799730958bb0ebd68739307c5725bb52aef4b243e0e54d601769e4635d8b37b7cb1491eca432ec457996133c6578f8f8a8d2108d0813963dc02aec9de1677eb58cd811f31a98620cae9c307e903cdbfb17e88ab96ad193bd8820dc461c8c85a669e7e5ce8b5c",
  "1.23": "e6263fa5832662fcc2e01bc5:1b18341f1b4fe9f0c1dcdd4b1840461d:1ab71eb737c5ab4e3b5e478a0426cb8918ea8e9e8dda9c63e6b148c3a3392a844f2bceb789d3f8c8f12618a0bc98a44fac551e05589e362df319ff5bca94cabe8bcf901144f0a806341dee2812e681f4ea52828b40f9e4883b957573ca830b15529d932c01d2e11752ff4ac1e19c89acdeacabb03b58d5587ea0a6d60754253c03157ce04a151f99c99844fbe21c3e6d9381376940c392ef7eeb7c736a0fcddc73c00f3bdbf002a025da49b30a16fa6a154aae5df265ccae9b5156abd6c6c76959eca7a6",
  "1.24": "5a33a1a850bdf9a0ed9c3c65:e22be31a62a60d75ee92402c1a5a0f89:9ec4489935ede572b88107749a68cd59b23e66760586bba87056cb1cc704c68a38bcb733c0c804a516cec118d8c1e4390f2f244baac4d604f1fa489519e024d65eaaaabd51b8853d1c6d8ed35164eac0fc8fa4ff15d83d560483083bc5e1caeb1c962b1b13e5135b12ab2917035cec4d52a0cc7a23218049d2a9e05c202218c214ba39652b135ff8434fe92f12f755b63ba49b46ec46d3597d36740cbf66416478eceadffbb4be94f3e2",
  "1.25": "c5255a4f921b793fba5c8bbe:4c6b7d031f00097b660e94f4883fa06a:cf7f0d4c285307a9c179650ae9e6dfac377cf0b5ba3f81fba84b95305afda8b0a71dd0b8c6a7e687eba6ce06da0f6eed93ace1d5d4aec574d98eebb47b3be96cea092df6cc533f0d03c7f9909be274e4b76f95aab28732c99d58f5ed5ca5b8786b3b6ee02635b66af111e1318b930e3f2d860fd9cd669111796a0b8836a9b877de690ca2f9be4aa2d8972c4cd1c535db7dda435864a5dd878a2f45cc678b0d3a664a0fa527abf091d8d4cda97b77713b99b8fdae6ce27a0cd7a02a44ceaa8acd02ba4988bf986c4f85d5ae961dd400133a06251e094dab2b79e7cf2baca1999ac1c692ecc4f2",
  "1.26": "c3cabf7e56486ee14744887b:35c6e4e332fe54dc0dac633366550980:c03be149650248b5971f0d5f65b7a233565167e427ded1918482a9c5bfb61a0ad1d1cfb7b8f2e44197a5735a88d73fd9bcf8f3953672e40941a0b840e8d600a276b5da5c74c6ce5ca1992c12a23a949e0e2a2d8cf195db8334041f96f1a59a8446e2105ab06c9c5fef8cbf0ac04087f26315f2fd65d18d4012046384c57222945a501c6c99c3ba095d74363681e6026b865f1d7ef453b8c8b00b4f49f0ac2d0111ed4a494fa73fa88b83d2bd7f1bab74cef11869ba0238",
  "1.27": "53886173970010378d180948:d03d77abf08bff54a399be47c900874d:da2dc9e8b523dbdecaf24cae48ba4af61d6f3c38ca9d016a9f8281df8cb387b5d12a8f5a9bf689f1f4cbb05ecb33a53311a752938d735c133c291d61d4f56fa916d8713137f7603e468aeea7e99624a6d05c95cf6212cadaf85b6008d7e4d578671bdbf9e76fbcd701f39c0020f193fb5d66ee76cc3967dc5d874c36f1c3c632759d3e29613cc135e7dceace08b79bb78059224ad433deecb17f4fca48a40bfa2d20368642c5ac88da0233406443f25520d1e3455359923a95e7b8a746aed1626cb7ad01f1f69c3d079ef084fbf7a6a58914b98bd4526c12782ab04a3cfc417852e7f7f4bfe501c4528805",
  "1.28": "852652151ee44aeb7c7fc95d:fa1d98fd9c09ec095954c952dfcac5c9:f4a43e3a4191c0d2d58d237404129bca2c9a3f2890fa1a7e21d99f57aa95a55dfb9371ac80fe38832d269093182ec2f42e0baae641c0ec35d334992fe839cac7b6ff5fc52e45b985bef9529c28225bf3c7a330768fdb841cf363f9092cf845c642c65be1a9da9de2eddad0aa65b74827d7fc578534e72f3de2f10afb415be4f695d54907b7a02924419132a8556351951df5b7f46cc629a50d9e91",
  "1.29": "a4906bd92095a725248a3f1e:f37e76c7673c450306f0e7aa6834a5ac:8032b8f18c94384766a580e3df768c9840fe31c2a89aa773f5b2ba82d8ffb4eda0e6898ba34fae3f2d713a1c9af9b29add75d7f876509677f171c2acbda887e0a5bd7ce8b02f74af732be2b5dee19a4b4d853fe408367d954ba9e40ff9514eedf01f91185c9af9bd47adcb44b925455ae008625f561d7d689b794d0b6dce736264b9e6e96daa91abf0be595b69349643d132c8997cae7f18a17e4ed04df798f4cc8056783bbfaf5d99ec3b7409445a4af6dbf326d9edb088e87cf51e72a38e4e39fce703f99b149f2c3f139faf75977ecbfdf11e046a73241d92244235ffe97695cbd1492ea977d00991f699f2b473f3dc486eac52edff0f85f81decd178b5be6d743712e818dfa2dca3adb00372cd6267344fcd763b01900d504d88ef0734ee9dea19bf41fb03340016a132687da794235ed1fc1b63f60891bd95d22eb32f2610b3c86174981759be6c5abc123ad60d0d790489ee08d833b83962500af783b5953d3c808aee0849282a822d50d08fae3a1167d1321fd294cad66642fc770290305ce05acc5ed601c772747cd7f45810ad28878a7c73582899878dce481cb0185a90724109548b1b82d070808666e37e6630fc8b39b3b17802d6362134511ca82a71384da3d2",
  "1.30": "d7769e4734f6de3034abea01:d0410c97c0136538e894d4c89c6d9b77:5ded92e9f3fab6320c7949d54ae904bb61bc1129635ed00f8ec2cc46343a246d1fe7493ec98e3ec6e97cd3120f723ce250a6f53489617806b4a03c85c4d46fe80f03d8461adbb7afea2754957c52c81118fb3ebe0b74f62233f11bf0e71333dd69e20388bcc5ed9b91307c8ed5274d7bf9504529022d2048765c090243a59f5d8b38a0ab9c675f7ad53ff0697f34395e87f7da84f76998cb12aef49b175987e9bb31c1c02e11b1211bc8480c06c3e8592421642a43f5740646ffed34",
  "2.1": "3bc39a54cb74e411d0bf01f3:3461bde242d3fd86dccaa07ee0e0e21a:158da6f2b917a4bd9106eeae80cf0dd4c738b4ffc2d4a0235da72beb0f1d14cc163796b2c43fa5fe0905ca9991a3b7e54671eb18347fdacf4ae8bc18b8d9631ab52a6472ef038491907ce21ab8280969a8c65acaaa3dbb6b5daa3c6ad3b7fe1fd900e5bbe2a6062e49c470bcb8522abbdb998e3de96314",
  "2.2": "c763da82e7c047d40bd89d6b:3627646aafaea8280b5bd6452d345a6d:f282e0f54639dfcc31422b5f3bdb9b029292748251d493cd264866eb1553d88aa0162d7f837080fd096ffee5c345315f5fc32033e26b9a2b36107680d29f39e630d0af2e9e847af44630c600684d7c8b671c6deb51cfb3dd195ae18dfbaf19afebe06a1057e6d83d90b90536e51a95f6e9760c1813ac0b3065de5f59080440ad898148",
  "2.3": "97d7e6b894cfb67750ce449f:53c6ca04ab10a2b6b38c190c36e6ccf0:ef75b57daf483e327e6b75bbe7d9fea72fb083466e07fc8f56b0b0bf4d573848ed36ccde6e56a45a53d87ad765f77e67b5d84cbce14913782fd9eceafb34bd3303d45c6f1c757939a9278846d065cf58df769a26d10548b2efb714d8d2f889015b973573a97d6a90b8752a08e345fc075c4771d24615f98804f31dbbc4943a4b5a7e12943263f8c38932e1b92043fe1f88bee8780e278aa48cd7c833d9f440",
  "2.4": "1197d7383f1d4e1d0b810657:c314c6594bf0e5e02ee8c08f6ce368f7:cbd1539be9d7999f06e3db9aac160b9ad7e1ff092911a86e0a408e9ec58bbec4cc12410492f5b87db17e34783a6c757798e75a72af00cbe14391350e91f12d832d5405e4f086e989a1da1423da75c74b39a8d1235f41a4875c2c80dccfc81d76b691e2785469612adce5c603c875b82c74dc7498ef3a0e847e37c4cbb01c7b704992110d3b5a0b63ec1ac3b7112658f6c9eed90d093b4a1df28068348c51f01340bc13de14bb",
  "2.5": "d79ed2668f1426664439ef8f:6d51e46dd44c4ed15ec90d13ffad6d5a:06f37e5ab57132a4c0df9d9527c50b0410ea655b1032ff6101e27bf6e090d145e19f8d9e2c10174fb727ecaf2a72156353762ad0df0ff3217dbf136c273ef5fb0479cc0546bff265c009eb3d22f5e612e96f46c851719d56f9f49d5435b9e4363e5a894279c397e10d710cb5e4d9",
  "2.6": "588563f085099a7e2a30e342:b5fb08e198db87ce6b785278541680b4:5c44009044682f8601b73fc90b7ffa02c7a270011dcec2fb8c87622336afb935824a6d4c0105a81f729d03916be3ba79ed5d8a943e3b2dad21defc4d7e75ee0d2a25294692c4bdb142ac3ce9fe540897a14c58b9c517bf83def3764e24278842b7da5f8e962c9a0287d4142e8145",
  "2.7": "5313236fe4de0303f04f9705:689233216c5ad395e24676f29654ad7b:5b847c07bcdb4aabbf3a36b663836f9ec1f7c38d22f07f78697eceea98752fcb76dfe624fbea930a45684f0e65b83eef6d1bf5973bfe11b32de6d1519758046fbcaa9c91d29473135e1eeb7116abb3c1e0ce3f6609c0cc3619eec55ebd60681821e836ebd617726efc43c42c37d3a2c7567c522e45e258a2a06d0471e62282848390d39232e6a384fa2b0ce823fbfae5e8a04b",
  "2.8": "01bb963a3c4b68d83a7169bc:55f4d7bea5d3bc569bb8b14f28a9a9d5:c9756745eb908d88628c1fc7ccee59263bafaafde8ab9f578ff223e514f8d0cfaf1c507dfb1e9f7a480aa572258e3dfd511a0f60b9b6e07868371b238b74cee34b6c75a5ac2e994e2ec1e174d286243c9dfcca756f89c6af6cdeadaa525208e870f1c99a896d56b91bd597f84d5ce9bada9e6eff693a1b152fe723f64f16bd634d2e9c07b940dca829012df400ae37d0c5762ed821",
  "2.9": "808bc642992073b809765e11:61dbe14ad7637f37ffbebe06038cd800:5f0055efa9942d8eea0a83b189f6dc8adf29edc8c9554a79ae472916cc39c748c74ad15b0ec38d625ac129c1bd2fbe6d0c3e96a2086c8f62ff87d063ceae2bf551c2fe282eb4f38f78143549830b8fde67cffccb11f8deadf89c92b812a4959153830c86add842fbf8606384750fe318c155e1b974c38260b202807ce000c472054ebbbf489ac2f922be1efe3f600eae8ad8b23d349088d9305e5a55618e703a73413bb6b8ec9a41d9517933efbccaae42f1699248f947cc87049a3a2ac453331d90d435f81bd1d6e842e291167ad9d7fb3e232dcc7df806358566e53211de6417ed44da5c6878893c5e50b500b2cf1e8f162255",
  "2.10": "51f5d4dffdb4ec558a5c7260:360c24a9ac68bd62d446b54b54092e46:7ae6d0fbffd0bf636674df5ede8834c31a5e813951cd6efccb1de96711eb353b5f7630a4d2acd261d9f2dcbd6b6f72d831e4a0c0257d7ff784d618d70430b114d4cfb1371e410f3936facd80561165702ba363ad4df3c551a58729a32123d34d0283585ccf60b8",
  "2.11": "d9254068b195254b1303a317:cca9b55e425683e039a2a61d4bc7a3b3:407ca88562772a15e4e26e6f67c2944f977230036e45cbba38a757ea87b43e961eb47d1bb8d669afc7d938e85d790a22657dd696708d54014fcd3aad96082081d241f35cbfda4ccf177eae46b690f6736a97489db1fba655d2ebf845e93fcfa9d525f199390a90f779cb9ed712b5000571b513",
  "2.12": "66cded96b86e617589e3439e:9ef67d72fc786928c88cb54bd911285f:e8c9f1a9e3d71feca9ac3eb94b482c28af7ebfbd81d31d25c1094eda21c36f608560798ca663fd25fabfd9ce3de9f0aa30f2e733411742e470a983497c1765fe6b863968d8d438a9c975a36908172ceaa7dc7f08041a72a2f4f90b0b0c4edf5c072e30e17a6db50ebcdd86fe12584dad2835",
  "2.13": "c16f389eacfaef36da9ec16c:f161651d073e3fcd38a243f5eadbb8e7:92dfd451a8f16860555d112bf82ada5a0cd85a3b5b66549d66fac5ff4f164cc62fe5befeb2a1f15b2b0fcc87d19d89564f4086338dea15252eedbe7b76dce8d9b41763e0bd4eb27eb3865583de1d78a4f72193dcf6d085d0b805c47384455b8d8ea055c1b4fcddea37b1cd8d7f",
  "2.14": "d7f5ba7ef53de0d9773e06f6:f04d88332ee316d65a608b960b32e538:ae5bf9d5c34cc97bb647e0a75ad21c4ad220d88ab3f2ca7214b346dc8c90544a9cf31d23648ffcd7fdc67eff03da6a25e1c8c3bda76e5d233d9dab5f565c278024ac433dff29834d6587a43e5befb83fd9e8c087efe4149eed42623bf5d605bf10f7b3c63c27cfc75200edab9c215b7dc2c7935d165a07c21a7615c265a8f0d93004e71798d0d82c72cd521fe26dbfea83f231c8d0ffdcdd7e2ac349b8a65848f4182efad131cdbd8f1ca5df7595db1a601c254dcc38b30ea2483d46161bce9b4b86941ea3",
  "2.15": "a4516d813f974e6148864fc2:b59400100110a57e6c2ad5b6b6b001d6:a0dac195fb0c91039d23876c00008e8f29c819a8f3af8da39f0e39b7f6221715ae1e582ef2760e8f078b0ff052c501c431a684beca18cc24cbc5341f255afab0c53542088c55dd9142e4e5a0141c437e6643a15c025a04612c4c21c0a46cb2f66eeed0196b4fe37d4a98d0a1d9d6a3e5b199a042117d05c9543f",
  "2.16": "698e84830f895666326d977d:628235b0239d54e39cc75be6cd486597:ede48b870df600e0dd1a34e20b06539ae24f8dd52e07c222e93776b6fa598969d20a183885e21aacb08a076dc1b6be3f90c04e50a5a4a044c9d26938dbd2d6c0b76e3ff80f0d26497113eccacd44a1a30dc4d66719ce005fc3e8fef959aece02ef3a5d700f66472d38537f6f8f07c2ce69082b4049c7",
  "2.17": "2ce24f9f63d5a4f366a65485:a79563fb7bef9014dc783ea01b973e9a:1f54013dabc0e606d8dbc4d678096b1630b334177509450a261de7b69251cab8a22bc6570cd95899b613da125ce1c8b77a414b33d73da25862b5010d83783cf9e09d1f5f5062afc81bec4ada1b602a0cc24ba3d8dd0403fd22cab87160ff1538ce02902037f290a19873061d82c426e4fdded315b720d7361ff7162aa06051831d2359bceef668f195d8416bab37539ff5abc73a384a8b664b",
  "2.18": "c4f25856f607610e5510265b:65a4238ebbe02c8d95eaa7bf1be8e63a:2aa5833dff68750fd3076be105ad70f8dd44f134bb2410309a2b0e8bc63638abdfd0f8e9273898abf43bfa172f81ad5b9ca746deb04ddd433545fff900ea62b7052dc34a291ee08c0c2bd191b625d40f652db219fc4d2242167dee9bdd4087ba3f904c407218b2dbacba6e72acb30e037c163255f51e506424fe89579088592afb6c7adebb07f38ab93af6eafdab8746dd0516",
  "2.19": "1a7cdd6c99e400e154b872a7:8979da1d1282f37fe0b2f718e6a27f1a:3b484c41df61deba63f0b00222249caacd25607075600196cc4f4bc2420a8804434b6a835ffa6d627b3c90fcaec2abea2f6b1bbcc717c6985566ac674c28366febb9095c4436dee1d147f578e97cbd9eaf5f9d6dcb799703db11b44d895f411a4a3149d139333c35e10cc26d65bab0e7ca5de4a09436ac23cbef9afc91b6d7a76660628598a299e4a404cc926aac29daf099eaf0574a90b1c93bbf5deb3c4bef6604c554fa9d4b0687c3ff5fbe1db36494cafd14348b5ed1e79748359a7f0487a017b3a369",
  "2.20": "ec3292fe655eef2af47b6800:08ce668aadb90468512da5c78d7f8d13:a9d6e02c0e4abfe14d5a119b59655b1a44ec0b72d4a3f9d4eba901309e765f098ea1a490e17d923efb3ca5b0f8ad2df68e96fc43a83b3f2022b3c15892b0d7d72d01da76e3288150d54af43bf91f7798c40b71df229bc0f9ffd5caebb6a1ac3a16a0d0f32e95a5c8678549e2ecce64f3fa49bf97276e62d106a8a913b9df21d6775f9a1b50839b3f65",
  "2.21": "8625c5189c1a77cd1c8c346e:b1ee4b9909ebfeea5d253794be9f0c36:4039ae5400c73a7e09c6bb069622d3af7a3b6486a34bc6b6ae3937fc2297ba45507947b7f21f38845430696f8e3694ec85557c7a6ffff8d12c5d4b31601c667d6986073f72cd4358e3423aa4ac417623f8163ed2b111d2f6c88a6c3085f55ead7a26d3a5c3f95af160",
  "2.22": "33b6f4e5416859d40d09a57f:2b1d8cf792a4352a063a052b6b11ddd5:7d076647d1fbc99f4085ed96945774f40108dfe5b77ea20e9355eb7797c71ea262a1362bfc4a8d822a0369d4c3521d83ca7b32141ea2eaa00cfe8c9942d1f3e81d6eca47f329558a0c806665fdaa64f1fcb750df2062d948cc2f630f93a0cadc04fb014b8235d7011291d8364903ee988ceeb977d18e9327f718af5613837b3b56522e73875b421ccf07a6445189fe4fdf594f0a3e866720f975bb7e968bcc4a1206b6db33e6fa74babf00be501aa673e14dbb2fcf",
  "2.23": "d6c6695cb540044487950004:3e00a2b79539b68294e6936e790a36d1:5d93cfa06edd221e886be1d2468f51b400366f9c2326e67a337024e2c5c72451d8b9ce0d3e9236f80891be1c7536d478d80dea8968ceb6d7d2d12d794855ee3571844c53df0cdd1da35587bc5e01e6061aa5911637b838b1e82b184caa44e10d0c24ca0fffea5c",
  "2.24": "0a47c0f362bb3490cb54f9d1:457f7f5fe78f3bee911f52925725b25f:d304558c4562e758825c48c60dd1141f43da78aeb068b9dbb91d557ce2d5d365c849e25c6f4a673886fa283f71ae19f6d13109a9d8c22dc7375eb1f4082e406b1f2e13ea97f2c0037a8b37f9d62274a3e12436b1cb85930e7cbb3b25023851a5c9c2db157e335887c28976eed128e1c353c7e59302989a238fabd99d629da9158e4bd9d3edc25fa56e28e6dbe888b6e8",
  "2.25": "1fa319246768aeef9de87be1:ac048619189e48acda68ca9d01728812:e00cae8ceea6f5303b2a1f99621a4c4ea393465ea8b2a7d17b6f5011222a36aa437640f18c9a2169dad1f7db447cc9469faef7764dacb8a3e67e639597ee26378b65b7c55cd6fcc61790adde24a6c2f2404a422a4b778b8f5e3fd29f053764de2001197125d0257cb57ff40f759e819c9c213952c81f6f9a3f7b0f78",
  "2.26": "6a150a2010fbde9ba5b7a6f1:fc2d87b79a7ca101373ab5161f632c50:e4ad975e64cf87b9d0e535b7ea6f5cb4bd1abb73607924701926b597273a2e3b57a4945112e3511b5bab6242402aff6b7bc782e58e1b6adb39d6c997f03885ecb6b651ff1a30ec81b38f2e1663648c29b38027523fd5612afd6df3b48927a0bb9a5dda3d2655d6111890347eb5f4467e5a23df90654205470a31004418a7b1cde9cbcbaa0af8cdf2cd2950b28f45c2345783bde7560715490c12c4d5de86fe4e181c51effa4a9a27e0de2de6a096f0270e5ff3c61951d112c486bc80bd3f5db92e7ddead9d28bd01c53433cc84ec9d07f61b5bec89",
  "2.27": "e675a6b101393148fe0ab162:a9fd922dea47e514e756688966798e55:80ba26dcd36dcf96ec303374a21b9fdafd1792772ce5208543129e3a93e35a0408c5c995df7cd277173dda2ab535bbcdf3fb3ef1ae93b361f1b33c1a574169e909c87e26708b6334c0eb091208cf5cae07ebe07b2d03169c456b6806f1289cbe7562f716bc7286910eef2e912345dbdb3220717dfe9a064256ec08a4c0a61c332fe7ba278f0856cb",
  "2.28": "65c47f3aa83297d0bc4b2cad:0e7c918c2a9f8c849ec80a0d673394bb:31c65ef6a5b3d7e19e967a074196345c51cb03b07e035436ffabe0f3c1dd2560a7703fa82b7c6ee775f7eee79946c221380f90621bc1636d507cae06fd16773d07728914451f436160c9e5d2a7d072cf5c40d664304f1a6c132a4d4ecf58bb829004c87044b2b9f78af6cc932c4de67c6fa8ba40d32663ec623f43fa767c1478215fb7c46c65e9f7bc381693012b053421827f8d1979a75acc9a1ff73d2f949d0b4645b7e6a6ea3277feaffdd3ca8c0c71d4016cd0af32923dd604ec8ca6245a",
  "2.29": "0c213ed28deab2d567e19544:f93f15d3de65eef43705f15a88fe1cbe:60d71337728bc7f56ab20654bfbeecb139a7cf7510abf11d19786cbba019c62d7e7813dc97f6945256bf2c832140de951ee1a5e607788483e44e2585b580727222bf4f670d48d47abd3ab387baf6576ab54613279adc555570c08c0f18e74f79b96877e5344e008649d8b70897855b3425809b43572b6d174add5c99ca98e76acf6a21482f240ece7ba4f84b75a45124a1d759fed35e3849bc96d326bd2edfcfdb25cfcc17244b50b788380a4404c9ec747d7210790ecd9aa28e7722b02e12de7e9428cfb95a1387dcb1b3ab47e8af502a370a3a6253962fce1a8b5d3c46e4e89a745ca910c530fd9d7083784a1f0b73ce34c663748e2817bf6a8579b72b",
  "2.30": "18338e55d9be6e07485e3c94:a893f0a73e5ef386a836cf6b55bc2b90:da92a0ee85a81f2cfbad7ea44a187362aaded5602ed54186f7eab907499e2e2f2867ad84f2a0cdf3e3c2f43d329ebe72afcbf3f23a57dbe460e564391a81f9f5a797e0cd364218493359bd8805ab73fc09d000b8d0253608c8258574392ec93372a9d21071ab663f63b21510e1843635ac249ce2b9a1820d9c34eb86173af7e659c58234c746c4a464dd",
  "3.1": "b65b8eae102851721468f6f1:13b5b62b33e1dca650c04981876ee371:21ab5ac797fa2db275bd2c277f6e7ae390b706da025c94ac11624853424bb706fa74473098c7d13acdcc5333e19a5ddd190023070d44f85fc422c767104478a5d6157c219281904abdfc63cb052da27242d508ae197683efae7f7b217bae117fc51ca53f6e5a8613dc8ba58e7f11a4c66fffa545eac2921da53ebc86c4bdc63a6afe93a3c1cae18efca753ad11b2489ec2ff0e32455c28fd07cc4901",
  "3.2": "069289f4a38643e2df8d215b:bead97f33253a587c48f6f795499d146:0ac3f6daa409d4a29f39925395e673109e8de922c5cecb07aae5c9fef77fa9da896ef33c092deee07e212a0a025d66c1289749ad5fe919398ed5637cc3b18fa560bf4c5163841b49f03764c250695290cf79b1096b21550963c6ecf169a36943e375318093b9edc4d3c87b217d0b0ffea77e84f9c1eb1019e289ad96018f11603db72182151b06147c16479771cdb8c2948429708c1d4c2391213468a8c7d7a977c39d952d3e6772d6ce4f0d379ae17b3da3c9f400280975",
  "3.3": "4f3a6194484f4681372a7c10:3f2c12a6a52d47c3a0b749de4e4fe0ca:d0cd543812e778be945fff62b5c7923a6acc593f298b30a42f7e12ccfa83d40adf3ecd102ec0bb11396a7b413bbaaeb3a19518bad04160f076f5ab48ba7d07949ffbc4e92a312301e4b6ddbce99f9766cba2ac7390c71438c3786f2fe76687f997907c6924f7a99537ab182be6787c8ca2988ab1296aa19ea801f9d58db448f009d4eccbf1a48814f3e34e152a00f60de6d1ee6fde251a8b",
  "3.4": "2be207d3c14ffccc3d2d24f2:b1391de21c8bd64fcd80659c77241def:898e375f86460d795085b84cb4753c78032b3671785185a06db327f674e1c8fbe6b28b1934b8150221f0edaaa9cd946029469490ebfd93a06cab3ae8800974f44c304a459eba160448aa65d8967322619dfd26701b997e00d400a207f101594a593898627a619a532efc1a95010f9c4184f2c3fcdc382fa56b36912a2b12902d54486449572510fe9002f5c2f453cfbc4575b875fbaa840d94ce2282f1291911eb36cd08f2036916bbc38436afe4",
  "3.5": "ea66d62e7a6ea407b4ccc6c0:3524d1e539a651f8af7a5497545c0b02:0522b98f8371abed6f0daae79787e408b789aeecf5be949da44a2a92bd58caac53eb072c92a2193bfeef3c71457711ce5202ecad35164bb1b8b75d94e16c4716b1ce053e86f864705a7d765dbdb4865cd0f2937579495f7eb71f6701d541f9c2c2789163366ad45128568930908e93b0e7bf56cc42c9bf2a7fc1995a07711d2c641f94bb86f88a716ceeb5cdcdbdd6cd4bbdf6cadc9f7fc59dfb2de999bd55ab71f443d3c6bf",
  "3.6": "36e347b1f66dc27e01d5678f:0e1db4c76c6db42dda4ef91c34e0b4ad:08faa8a8a39c8bc052913c64dffd560a260db390f58482c103ee1ad70995f4c3b6f74bc0801ff2878f37e621590eacd8c12368603c99e7eecf44c96f720e5ad5a0360e2d48bdbfd5519767c2ded71d4629ad9e2e9ecc76e5d2d63aee72e230ea40406bc1e10b7e25ff1d078550785d8fa2ba9cf788208e669dd077cbaa8ce20c02d158b7d8cd77842c1874103c45ca866c0604f6f809f609682bd0ac6cd3a758d9af875edadd244c29dc51e29ce87c3d9bf4",
  "3.7": "635b6c2f0ce759b9dfbfc096:496f67c63350aedeba7b18fc740ba6fe:10d6d8170041dbf05d959ba32c74a7040212fc5cf1896ef7e67d5ff4d4461a044dafe7fad61eadf045d210e38259ae4d85919188ee141c4e48beb191da1003bb48edde944c2483864bd93e58658fd0c1e8e9e1a1f34c78d7a50d44f1b075ef26ea099f053d336510a748240596015aba9ccb2601683de960b58dd33296b2408a097587d19571522157b526239c267aac0e456951005ecc4955069241bedaa57359c865926410a91f4638f4bf9153eb59b39ebbcd236b060740fe83b174284bfff987bd91191c52ead9d7adcde62614d71b335f97b6cebdf6a54331a9b2109914d2e5cad75e39ced812bcbbdd98613958ea3f69",
  "3.8": "abcc359e243f5f92b95e7473:8fa1a010584da41ea452bda9d97840a5:1b3fd1d280d0e46ea17a0d5db4bcfa53d2560c0c262306b093a07f951c06b23243f35e67d81952a0ee238157bcb854d81649e052d5b132233187904550fc9e9b70db413cabcc1a1ad499f9f4cde213b4e8a532ef6ff99257159542a98c6b3c02dd1a63e4050b17ada5ea105bb7f77b2349ff4db3f359a3e115ec10ac25fd73d1e67cc31c00d2f09e059caf58186a976a3d1f9ac2dc51d3eb4b426253ed8118dc2db005205ab1176df5d77b361df8a55568e87d0a3eb7c938a1145a5436b32f33dba0ee2214d60849115068a7b9ead5ff954825576d59e9da7d988e5ef92aeaf3ca756a7617e71e8773ebbe6f7e95922f0a1fcaa469ba03c46bf136a6d433dd78a540372c7daa4abf13b1dc8743517a129c178d5f903367968c531cf3abfdda136169ebe70bd5de41805a600756f9d6bc1c02e0edf5794e5a340e289f4ebacdd7926a9f6a7dcf5249200894a8379755442120b0912c1c",
  "3.9": "ec0e0931cfeeb91b632f5a75:f524288d4fc0cdb48164054ac6c22f38:6ab20938eebd2da1d809457df8674aaa4f56212d92b27d6a9e4a0f68e2e4475bc0aa18bcfddbed9025f9b6410e055f40c090446de84501ceca66bb7b3db568cb6969f58f43d02383ed01e1509c78f0196124e1f17e3f1e282479e0e6599487af95c7402b35c3a5370fd5f4213b26402473b47eb04637a8bb8ee8a90252dedcb1a592fa535438e11aa709dcd85c9323e7ef6724587eb0e99e70a5621f6011f35663ad15b4946c368d09b6bae92ffb269fd24b55af1862f23cac78170c45a7e77d1db89ea551b1729465348d00afe99fb7e51302380c7424ad79aa3111b0b56f17547fcea372f5699815ec244255579fd2c3a87f47f189031628f5f1c498586ffa9fc9a3e9b6dd666aa4f269de08",
  "3.10": "2951def8f7ccf2dd89dc1f19:ce70d63125db9df88ef0c2a59f517033:20510c40f22c6911128f0842db9ae676ce1ef466190baaf6789c00becf60ef290c032b2b2c30739d7d51abe7cab3732efe249dcba4538c5409425396641b09112139a753382a1e8d0099024d31c81e7deefe3e9cdb2ecb1eaf5c2b1d8df3f11d07b299405e02f86ff3d229f9cb1060115e725410b48333777d7fda3cc33d9beef8aa4b9616565371a6e5187f8b99b6c53c9adfd55ae1a11dd6",
  "3.11": "ab05f0b43d8a282fa26dbada:4069dce4e101a9f02b1bf62e12c4daf0:2e79884a456f71029571e6a8b4032683fc88cf23d8c9d74c32e26692951ea86f4a8b9e9d41ea82d851d170245330570a6edb73702ea05f85c73f421d74cd897c779da8ff66115490c83bf78fa825ca35f4bf1657a8940c37965e899b7de87408675ab9f54af03e7f371ae86c631e0b6ceecce4978343a77d9235c7fbffffcd33de0515691844fac8c2c308401397a1afc06a7a34b6844ac1683b27",
  "3.12": "2637a3af6c8fa0a6a286f941:840ffadbc6af6aad7b158eb660b27f1e:9194a76c82b95b00967f1bdd90da9e5d33dfec21ce27d1f084039fee000ba3e1954fac972aa7a391c8f154ddbfdfbc5adc27f4a3edcaf7b1fac42391a5cd44beda9795a7a88d1f0b2b894d2018076e37b7b8dec52b08b7260266ec7ae570301769c0f7fc5ee234006f5b8cfeff502f8cab81469857617d1b0e47a4864d44d52bd21e370fa90795a9e7cae5b90f5327a34ae8c9b6cdd7557c",
  "3.13": "a699e859cd262bea871f946f:fb732dd1ad0239d7e1526e83590cd45b:b857389aeab77bfb87197b5dec02f8614bec1851be5e17bc8febc44edcc2e6bb69d4f294be05f4a2c92df8fc39261421a3639ae45d918f2cc183c44794eea56ded06c180a82a7606f62aeaea23623ebad9134e136124804785042f7b1924c66a1189dd53d8a111552a764d0f9241ce1d9b28183c44784f7fb9d9bc4a670811b0cb667b6372cd827a8ef08727290df7e0952843fa0b7326bab81686a43ac2c8cb211efd",
  "3.14": "7e9c390228fa5a5804f018c7:36f4ecf1f9c01783468712650e33a687:0aa27aa243455b5162906a6a69a027d0e05fc9d86fbb1faee4a471677978ad70b8655ca168e4758a6b96138b1d2f7612c4d722bf4f2b0a969fd2d185951a7b2e9d99d18dcf3cbd892d24d596d65fb4189ac6fb8fdaaaa56fc4b8799605521021321d82b4c34c0ac0f304a740aa8f07e154e05513e2427a0a4241ac441b8a644225009420a44d19df5a09f982460a4dd91c241764b6a22e10b0c5535b900f6fda83027a712044b511d51a0c131639af3d612ac8a0f0a315ec7124c0402d2fff7e3787c9fbc883819d0373d36494a67d73c3469f126be46b0e7831f5a0905394623c02b8803d83c46c0b5e0c41e479f250a1fecef2cebae49ad7ae0877b4849bb281afb76f12e11a06b5cb92bfaf7e11c8c70b9e32e531a942",
  "3.15": "2dc9706b2346509f3feb4031:599296b2f457e5a0074a93e25fe12adb:5285586c019a94abfbd5bea98df288cbd06bf6285d0ff69f946ff0a91819810ad4c7b9f7fd8f90544326e5f6de8b4299ebec6079573584bc1defa1d890a9775f3e35e7fabb39cc5cfbabf9ce35e36229217c3d782aacabed9d95199b3d8929444d00dc2faedcf2a06ad7bf73970dff12249eb256ab0a0c1c39f79763127d582ad8935006ac51dca0ba887f5df35710484b61a2289c121fbda901c89c78f59182eed9268715a4300bd6a147546b01f71ab5c22cf21e1755c9ae9634eeb0e9952e7a7d9db0ec1b2036501ea4df8b3276baa481f85e81c4a5f388a78a4bc88e4d98cfb383d02a76772916017572f9f586288d1cc2353bf1d0a471899347ccf3e1bdcb11c4fb4a153ccf619f4a359b90cca272c2f2de38471b868d98768638bc4a295467d259419d8a82152f9e",
  "3.16": "96db4b5c928f618fd2275a71:6a40e8b3ae9309260e721daf3036a23d:aaf12bad63d9cf94b6be96de26c9370d0b0da96dd5f79aff7b83a26d1481a38c6ba752738ec45ca8777d24f4431af6e30bc1902d2694597009210cc96b77cb7c228439d6c4a774f2314f71005d5deb592a221a5df9c18f0381944fe28da829cde78b12ecc9249d064242bc402464b9338bc5be91dc814fc3937589c34dc1bb948a6bd9799c9f3647d8dbb3887409bb4c44d80d54e274e230fecb176e77d0bfb94e838311a6a6e3c8589bcdae7bb9688aca4546a213fc8d0519043921b69c781dc03e9354033d76660d54dc3d22d706f29d8cb996bbf2f39ab6672de1b25b5a4fb2fc1e3e8219863dc00b85ada6bf65ad0f9dd3e178c432f87034c995cebfee5cef2a9db72b47055e6bdc23ca2802a3f92916a47a8288c925d516cfe501f793dc4d18135eeef5246b4b691841e1ca6ba1248b8a94a8e2e5998e85",
  "3.17": "2c833e1ed58b8b8c6dbb6d30:6c6972deb880d88f57307d4888f36e63:5b87100b67cf32dddfe173b83360dd3fba9c79b2b26217b65de467971247f5f9be8e53493a50aa2e18b3bd5c3077181b859219bc5ae1da73a943a227f0cbc51046fcd9547b31b4cac63e13b80f78b0a305f91b4a8a3c24556b6e92258e193d0477fda7b9ce13bf037118ef445edb9ef1df57df87b5b69cb5196ed69a13209b7f6077f79f9c36360188bb91f55bbf1df1ebfee26caff9a8",
  "3.18": "5948f1249acce47c477f41a1:5a475d8e0f2228e43830bdd04dfe88bc:0cbf30a227ecfe7347872fbcc813f4b16536435b72a19f156146d5c753332b94f80460597b283ff62e4b0c1e920425d582803f2f7b41e7a7e32d43b6866165aed357de0b1344d2512924cb70ca1e41c9c682359a66bafa48a97d6bc53e2f46744e7ab3d2a6562688aaf84217fc8f1bd9a9b067602a15ceb6436b7a5859a51f19c15c768edfe747b1cfb3ed8543031aa0b37bf2c97a6bcd74653ce19fea1e87eab0eb9f76bda9ca66a309c01ea30a40a398b6a77c7bff26be92880b9381a4ea68eaaf8446cc9f6cfe20e7e37859baf39bc9dd72a960a42d091c7b4c5a9741dd7a9b327216c38ea0f046b7eed147",
  "3.19": "bd5d746624d9051efc53de05:bda18e7ec7b5cdd805fa1249830e78f7:41246b16828be3aa7c92afa4303fbb1e8d6d1b66d443d4a8e8650a529ca363df3e92b1c979767fb5cbe86f8cf3e9f35675a7540faecab1884c3966fc5235e404faa72faa3c4a45225eee4438ca6accccfa42a324b37728e37b35dd24e53fec4d39798d5d338de9a07fcfe19ca1eba96904ed427171e1e815c5a8c9a0ba3a49b259f681a436ece14cac98e37fe4ff1a63604dd03d7b6cbbe6388a739b68ad526e002f6582e4e8b194f6aa0a7ee3bd0e29980fda9aa8fc0eaeffc59c988e63d2a55d89f81a9a7b352fd08cf9df455272718749e88faae3a26c178e4c4878cedbed4f09331ab336401c6e6a9a002a0b237dbb4bee90ba420d3d042643288735cf136864ba8f0b4001c24237445bb884caeb2892c67a0409cb33fc364ec3a932a15e9036c46a4f5c09789e07adc3046a6431b849e2f45dd55db6563b1437ebc491415fac6f28efcbce9da6d66e41942053f92c60f22a4e535126312bcb66f8c08a8a459c26cc90f5cdeaf361111f3939dedff09964a7b4149efeb30ff9ac073f44d25ff6d863",
  "3.20": "ec0d565b20c5e88101b557c3:96e614d7758112df40521910a88138cb:783b516e76fefb4918e6e8c8a2b15d9366f54ad3a91921d565e7b996c8b23d1c2fa44f88bda0c5afb56f8c8d45100cfaa531432e544b2c54b263bc76ae71faf66514d7d72822712b167dbefba67835f147c4d2af913bf1bd695e80a12572db5c5e41d6b11a3a06bffe6e14cb05376fc7c681eb601f8e98a7d52c9eb8047676ac403b9ba26192732783c24aa174826d3a2354299cc224ce1131519e0f98559975f2a9faf623d295f1e06603e51e006007ff3cc70cff52479c94a4faacfaeba3",
  "3.21": "1a08f6b2387b10516123f6dc:68025015880f29ce710cfd03b8d3ebb7:74c38ee03474b2cbdf583ff2c8bd676f57a38cdec17ebdc741ff2c223213cd0c4ecf030c2e26c43e0ddb6ae378f7584f99c570782fdf557f99accc1260b9d104e43cecba28032400dbdbc011bb729629692908c4d9bb1cc09b592a6189445e00e62e852a73c906a46c20df6855862b68894f4cf70a0c87277b7825facadaa4cdeb0a768f84e4bea64bb5b40cd1856358872fef70c207dd48361d9c5ae8d7c87bf040e6b75d4db012a248679eedf89bee007de308d1eeb60c1ece3f463228d056f0553506001fa7f4d3c8d63fbf9e6e5c28465a8892b90631bb0b4a5f3c0c93d85c087419bc35790be203c631c13cce6ffcbd38df6827ab844d072a876161c7fca2086c52f2af2cba307d92b54ec73714101fe2a13908f12ac9",
  "3.22": "6468470be8305a1d9b5bc0a8:04d0967e2b43eb45e3b3ee738c109246:6d69cbfada0a6d7e4d7a35102709ed24f1bebf014a7ffc4575b05d73b34226c258a6c4fd1e81711e1f8981ee6ba83ff9c191906fe2569be7e6ca94b46705b63e469ae7689dc21478a559c8b68b1765f7deebca9f1d42df9ab7e729ca328b8b5ddeddde96aafe1877312c4763bc6fe553e2d417705c9961ae88769dd479e360bfccd9e11d0f177ac0d66b6b5452a834219bc663eddf4aec",
  "3.23": "bd3acc337ebe1f22e5ed1ecb:bf27522b017d593c52543d39876ef63d:efa076a42805d37a18e1343302c41ea80faeb41b6018c472da6ad6db27aa6f951999c731409073af12487b0a1c8e201d85578e5313d435e13a0b2ec2e6ea5369d6d2653a0968f218e25875bd0c4b6b555a19dcedc811fee45a8ce1a28dd2b1d289e909d9eba1e6fa59a1caa3028d0f419c5bff5cab0c7abec9ae58da4cbf555d224236301b08efabb9ded9527d4871689369c4a1cd21aa",
  "3.24": "88aaecc647621d281d7d496f:6d14431ce24efc0084cf4b027d94e4df:4bd16915efab6aeda9fcd0c9bc05981eddedaff0c52424b9a7224b387094b604ae4f5c04b7efcfc90d857884b5de53beb6c63a86f7957539d903abb9dea67bbe4094b82269329724a9c11e6b5ecc8e0bf48563959e75e811b59e14cdd6440d52d661377f22a063b8ed2737fa0c4f46de2888f4beccb01d93a3899789003f53a2620a570eec219e3a91601a06e5d889ecdee4011de6351ee57e3b76c616196b224efe427d217ceed3886d88366867d789cd89e83e320c9db909793574e92482bdf5b9f4312337df5c2bfe1df60bda034476aeda323846fc0b8cd05245902b22cf374052e787c0df2b14ae198db447f21e5ee9184fed3657ba570e796a68acaebb76adecb3a53e916429fc7938163272ff8a1acdfc90ae8806ba1f1f9a5edb42e45e5a0e89449fef01d9ccb5b8d74a962b03baf74c527e479db15003bc2d2b91507bf3e6",
  "3.25": "11f576d693264459351cb163:a6e96c598b26ef868768ce28e7098ad7:f384fde998538811c4c027d3e982c0712aa4e627a05351b5fa6dec0ca2f333585f0a68ab3bbbe9a7cdf2cf8a3853e984875b689022d92e000a2e2cf7df213e8e5cc09f327c8abab2ff1fde24bc0515e49e2c2728f46eef462dfdbac677771b9a14ed2fc6b97bb4d7028d47d4387c32c38de78bac4b0d75b21ec05b29d1a6287f30914d37b832f739fdcbe7bf4a39d7e7d600ef4abe47f4eb80a8ec6e0586530d03e93565b8846312a26628572e129f991fff4b2c19364731b698d75eebe6088f5d4b50459f1396b37fd04cac89842310733147a1666a7c1a7bd50026616fcd023c837aa7cc3f98bb6845368dd50ade66b94a0b2025487a24a712c0f5812a7cab44beff6ebc0956dffcb481bd9979e8b0e6743fb0d73542f521119c97659876b7491e4835066192dd8079aa68a203ba9bf90f4617938b14eb2994da0a40b3ae034e8e1e14b5c31ee46fd219b89bbe12d50c17a7a0dd8d4fda591e778faa6e530274d0b2",
  "3.26": "638cf0f500af8f84f8a108d9:338dc760ebe7965d5ae3b88f213c9b2a:7f9b4391dfb7034d2aa8d52cdde7633124ece9a59a43ccb2cf15e44e41c6100993caf41918374beec7bed1ba2a54e3e296abd59ed0924191412cd9acfd8477343fbaafb739f168a814ea57f90157fc7bbbde2b23ce9bab6e18b3a707ddca3043f2e099b70b0110eee629071d69c701471c0f209b492072bf8acfddee94f9d168b6a797da76a7dcb5d781f8",
  "3.27": "8512b651f124ddd3a794283e:8d7e5bf3c3bcb7234d38dd81d1dff518:db28ddb14d2b258f3c105a8b36511b03a2020ef52c4927a4c57293b919504f9685c39df696948fe4a3e55b11b3cb8a9dad5843b0e9a73c3f5273eca5adb3d7ce96f38d0ef75250611da20b405daafa101b17e20d695c577a1ffc57ee4f625759f55fbdc2e3a165bd7d5bc129f71becf9b6c2026aeea0edcf4af90935b07ee520d005598fb87c361d7adc90df0cd0d7d36aa52f2ee8663f5693589c014b8864712273a731",
  "3.28": "e737fbf9e5cec26319988b4a:e6d55e77e22f04785b7904e4a82494cb:f0eac7f82302d86e9901c3b404bb9270bc46ab579dae40bcbe85d33ed7319410475376d262e47a6938f3f6f55cff0f992deeb6db987fe5229d06e6b9a85ca532a315b0d4b5840ccf3232c0252a01cdf0c3cae6f3b7b3b7167667886579f1b49a538be86e825f52ffefe34b2acc7d7b599516b52d7f108f94f16b1656542cfba4a89077b0dd6b7fd1c407f88d83fa1fb2ee092afcb7f8bfa260d01bd280c262fc23fc31649a191e47452c4c77401a6d7fe090d4653c78569d6b1243c62005ff69953a2c851c46816b33f8173812f42c9798c652603a799cd3683f642710e62b388537b50787bb00bdab0a7051cd6513a6f5deb7600b944fb1e477ed0b5caa2e34797fdd3787aaaacb29609b9e0bd638a363e20f27a7",
  "3.29": "efad7c43af1ad95cd0476eb4:73dff7efef1b44b7981c589a3d330098:ae1a17b836b398ef10882a5b2864ccad6ef0aa4fa954b1ed0f6e8bde7c3658ab9797a236874258ba65d30b7f2ffd90b9c71e9bbae666035c7fed7c3e1f708b8e29a740e5e507057aa1001d5b92f5b68b1aba643021cc5d574d9a69536377dd3aac8e5969b70043f686e73676ba49bcbce4eaec7cbdc3bcfd71a29ae7cf9d5d40d126fef54565451580038613ba1ad175f84a097e86b4c9229c73645798956ed9d5",
  "3.30": "d689e500821d9ac2a109f0e3:4149eb97e3dcb6faddd80257470a9b42:b07ae671a3a1578b68a01b49fc0a0644061f0988663ed7d66a8e20379de2d0596b5ea1cb3c9a62b99dedbcdefe1be4797d063fbc6ec1c2aa85f511c3083a6682e4bd643f9be276b6d3e707e58bb77aff8548f626371f5728cdcbae8a123a691fcad0fb339a1959e4076de39f5d701bbe1d521bf7e9ce25264dc37864cb430c8a5a1349d6afc3a08e2e7b48d6eb4c8bf57bf2cfc3aa139f7f010472629e5b194e5cdc8904579750f304750d232001df02bccd5e68287533460406cc927b134595a1d7fc0431962c5f153cb3c88deff1a4ce33d91ad6b6cc779b57d56ee8ac5b07cfe9cdb14f7c0d641709646e44472bf57bcfe67518337045304877e89cd7ea3afb275711073ca05e34666bb52917367d2d67b05abb8d347c857cb84423d30dfa2df0e7769140d6dce8799d45781f250404b4f2b72e2feffbc51f8f5082956b2d7e59f331fc452777902580ca2799ec027b5d86df14fc3da4b581e8052cb0a76e2be41e9e42866435ff43e3d90d1a452eb4af9c50880ccb7190650ff45ab4d11072094f457ab4522f547d788d014291272c0dbf08c408047ef361a1e3",
  "3.31": "df5c1dff646323dd1d485060:4a6682112d61663b5b358715f65f6589:e67aeb3c281dee4d3709572999f2522af97b7171ca0d97edd5449c1586f5ffbcd98451c07ceb9d2801dad896c8d37b1ebe6c0c57a9cda5b599b16ff2f7571ea9445a1bf1ebbdd06679dd88ae713e71853c7fa3ae3bc880a93e0de99fb2a2261dba1ddc769d458b0abb9e5fd4083acbab8e4306742265dc83819a57450e2afe1fa431e7e2b718b471cff052ccf56b5ba2b14393adb8287c742d6be2905cdb5d2ec7c7ed3878f4ad4db6b2c7f47715cb544dad0caddc12025bce0e40e27a0d67a6b50195e7f968bd3602a440eb6f77615a50558d63ce01c6982ef6c92df0c5c1b2a56c658f71a2d914f42fb1d6e07db7aeb5be7c702df120",
  "3.32": "7b26f767f43c72b43e80719a:a9100559877f12c9791676ef461a1e7c:481ebc849c60b4cf7be3c70b88d8c2ad53e99a9882ad55aca022cecc4a0ee1d625832c0c6453a4d9c836834593a8163763dab2baa87e51969a1158de910168d5a5409b9faa0ef8229d6a7606515a117ca2d3d2cdbddc9e960dabce72bd9ff239bd376e8d105094521fcecfe58cbbaa7d0d81f41f7d4663b44b944e2266629472ccedaad0f6f6f596d04a1f1b20736fbef2ac6c074158e5a66fa2e49e350eccf9a66e174814e7b97dc8ff2919c02e00caf2beb3ece7736a684daf50bdc960b1e6487f50ca073fbc4a1826e82a61ea725f1a2d85422913e241ffe2e4c3bf9c0afff9e83d51b024e16497245d8d802312a325b56081ccdae7e009d1d9ebfe366d05cb45537815158d8a2d982b1117c44f1c20398fdebba80610c34abe889cda40d99e62283d7f7d4e8c79f4c7a69d8f1ef7eefcfa51ac7bcd4b01cf14e60076ba1ae88b4016658afb4182b1af9daf599aa036cebc13b6c908c1",
  "4.1": "11089cfbe561c56e272c5540:b9078bcb33b0c466abfb6bab34e399f6:dcf043f67ee6719e105ceecfbf443081c75961cf0a068f419334ca1425a479742e21eb2b719be889162f3491b89a1de83b382045f00de14d1c8546c8d52ad9aa4e16b0ab548071f7337821af9cd51b6f45fe257d145e2c90203e9a344a8e3c3ef59167388b8720b9e94fa465ba073364feb4456bf3daf72c17c3af571161624cd87836a1a3994583650df8f1954b4b0632270abd6ebfa340ead82af33cd41fc8a126adb56ee52af176c00ef6cee9f2e7953f97690fa0537fd1fdf25d10093143b8f995173c8c831662ce77bf92867393b6002ba3326a1b8cc36e82980f7fde6cdbc61325df70cc4a384465e43edab83ab09bf3c5f0e5ea677c15350a74e728ea3d5d5bd47e55b600ddf762a4f1b9eb50120df45c67e69c55",
  "4.2": "62c3d1a003c74af4f1f5981c:65c20dce39fb4c60daad1bff85a1114e:57b9e92ce85b4eeb1675e107016ec4ebc7947a0936dc3ebd8a47b146857fdc4310e3e5c9b8c1633f1cda1fc87d0d83ff963752abfcccfcf5e43de47c2ce53919d8e763a2a01337cd0cdd2f68ebfd99cf209d6045e6236b78405ad15879ab5107b66d541ab225b9f700d08fbff4f383124be8f916b2666211785efb3ffa0d476f8e74c43052bdee45c1f7a1fabaab88842f2d6359747f739ec0a2ff717d78339bde24f2dbe908d2469adce6bf57286136e6d14cb40f3663a0c9c188b7d6f721705ccc563a3b5a88b8cba4d946f86caae4ce2bbbef0e15a04a85e47d65a3215ffb6f1ae8d71a33164b02f8bf646037a1190e6f519230d59457c97ff3fb45c020ff149a4d1a3bfd0409eca8838aab713f726cec190b299988dc23f62b39c6c6953345427fa848511e75a91684b74dfaf9d78af45bf8259fdc347779da3c5fa2025261",
  "4.3": "e5c5b65ec01aa2e1de89989c:014def10ed8a04b17b77ed4a9a28485a:214f501200ab836c15f6e5ce1cc464ce5ddbbb75842b14788dae706fe65e459748c8f356b501066b19dc3a63adf1bed0936c63a8413038a8b4578e8eb464d843d91f8215c7fcd45002579a77e30bc8e6ba574f9a278c723315c23b45950f06edd9784e432d5b5305c0c8a151d40bb9306626ec0aa71e813b7de79356035ecd2284040a2ab216af95cf886ecfdaefa490767346abc4945009dbc6a4af1791ca965054f06b891837dba69d9cb05044908ce51051f5cca497c46d2124cabfbabdff6acf4b2af2e33d6ce740b947bc530c3ebc90f8f49463e71905f75ed3f56c6638a8bf3a5806632f4733c6ea7a8c0f6f9f561c82c46ff99f18ab219070cde4ee17fbd17f491fb3388b218fd9c2963c47d5ef8fad5bc96227444973e8fab667dab857ccdf59ab9471b7ba431b65912514ac5d2daacf6f1997e7b56b18d68c6ef88f168e6465e7bccc26bc1cee44949ca732ed71c0f72434547c9bdfa281aeaac74270b2e272f7a90a69ed01e1bf0a650b523ec8bae0ab1f4ab4cba6ed8fafc2bc4fcb7f382943ab5bff1978c91bf2b492b4c210053aaaee7cfdb13a1850754df9bc55cd1bdb288cf62ee36a9ba829c911036fb033da185505e70728bf416e4aee970430bc03d91ea1fcf7cf1c088f8ac5446d0812a287832f483b6ae68ccc1594867aada867896dd39dfe2ff18aa73158da68db3bcbadb56bf5a96723eac46a6ddf5a43b0dd83793e0fe527a94881bc9ab167a705c8b7bab958cce8abc178a4c2fe5bcc66318358b696374b65d5c94288e8283105029a8fe5d20def510f9cb0f7",
  "4.4": "857093095fc990a6b507b16f:6419c9c44b000e49d1ef54a4b31a2be3:8f2247414c9637b8ace8810ad68ac7f68a9b5746e93de8e3fef35ef50bccfe6e9f11649606c66593447e267deb81f9388e8625029f7685701f719215e208fdcc9ced020cb76b4d3b2332264914bc0250327afb0a00fe9e1dcf0d84d9166cb7b682e9efa5ee051199e0e8681329c15b862fe90aa5ad66874c57710d95b10bbda0b925752b19bbbb8275b3405874ea7ea8ae1874949e9552481e64206402c0fd9ec6e52f68945a9d6b541c67925bf852c4713f2ae354b87979d3f9db5cfdd913e8b58ec7ff5dc59d4a8063f9359ddc7723b982f1f556211baa25250fe316e1ce5cc14f13774ccf77df0e14b2f4de8de207532d9f6312a8836a0007bdf3ce34285278d1683c3f3e3fae3b5fdb8f53b0f063bbbeaeba87d71175c9c481529cb148731e56bde5d136414e6c3b829505536bf960bcfd9931429b48a97af467c7d5479256b62012bb30d05335898b4ac97c1ae9e94a975da9cb9e8f8947e96a03dc98eaf673fea309be3030f529a542ffe857a916ee7463f8d425bf14d6232773bae585b8310cdf4db393e72192",
  "4.5": "3de938b0e4245fcb89b0cd0a:8e102dd881d565039c97cc336d37c621:a279e750ac68fc54c315cf7b2371cf0bd6d56adba2ac63e41c2da4bd5153711c9bbe95e879032a81269cfed5587bdaba489597bbf45a734f23ee423af080e48d174c1d1658dd86fc340fe73ae4319f23f8924c7a788b6af9d6bc1d7751f1171a9d9ae5d3e32a577b6e948b1a9911f1879cde67216cb5bfe53f1e3fe6c556a9337c1e1f04f3eadf2d21f004326bd165ee74bbc32b73f05c275e8cee4c34e6e5866684501fa49b951cc16faa9d42019c5de7bbb5174b934b2f5b1bc46c326c31a8d108cdb78941814f6e95808547e87c094d8bf1265874ec8a79bad00c578ac614cc703e0744352edd8cbd3ff0f9354e4a84f7ff25dc2aab233dda9126f59c1e069eee50b37d3a9d3181003ca96e6eedadcb4000cff1a82f2c7a",
  "4.6": "0e1230617d03ae32e8c3f94d:1ca938ea23711807e66719509e226d57:c95576ff402171a92b07adf09879d88b701ea3fc76937e3b11ebcd15e93138e9b5b2526d092acc1cb4f1637728a4df12a26e2876b4baf6408a1b31dfa9c87bc6f1ca77ff8345f96487c5370d32aab0ebe0e7b7a3635bbe010489bcafb1911e93f27b98415751f37294bdb04591dd9c7f6708a8a4dfc1f45a38945a28a1807e943d745d2538133b7873b751cf75272fc474d95524f349dc693d24ba4d593701e9a6329d978cc3338560d09e5200baee6c09b0b81a96ee3164b55b6b6e6364150c8ecc97a88ee54c790732c202631ba8f4565412011afeedd6ea6102e9ddd4fc7814da3554bde8948422186527f562cbbd83caf56a0e3c62a348371804a504b654599e",
  "4.7": "146d2527b0e49886cec159a2:563e624f902a79561bb5804bd3949bb4:cdfbe72026e8d0508a8652f9fefe901060725f5ed5f66e88a621a6a450dcd302ea67541a44e20eb75b697860cf650d64e52aca351f680900dc245945189a39b8041c4bc643401ec0e4af6fadacebf0d4222491e7e0d677159efa49e5fb924451e98a1be0cfae873fa9ea2cb97b88eb0e8a7b6ec7bed093a7c7ebb4f122378706a25648805fe5052967b40bb50c0ddd1bb3f3ea9dae364cf0de11f79ddee2b9dd7e385c8490a6ef135ef70ce1921e48553770e0fd58bd104b8b91af878a6d0f7e69ffd705ba05761f52ac71f170043d683dac222b03b8314ee3fb75591e7c932864ebde1b91f6b03e121b7cb670941ae657514ff9aa7270121a497a0cc3d3e0a45815c54e9cd82e56c3b1d550546856a6a01960ae318eed36290747d3284ed8c68d1a9c174fc23d8ab46065ee01c50bb9d011ddccd5ad9e3628ffefd90c8f3b0297016ff841a303256c2f625aa8c500e4",
  "4.8": "57b67fd70d7c9028deeb4eef:c169685d19635d5e2d1b19875dbfa0c4:0a96e30fdd26b2bd48226fc5df1dd9635a0ee6a6e433eee8994e6d1b510c3ce4c43214e410b4b2547b67226b4e1ba941c72c564be8b0e5bf8cfb251872e4251cc30c38982f4a7fb3e97204d479a4bbbeafa97e7244b26637619f6572da7da4d5d2f8dd5eac39cad7fa32be781be5ec9e46665c0cccaad81bebfd65e8c15a606ee85c7e5af1241cc81ff30210f8d199429356e356f3f0887fb470b4608d74b83cbcb2acc4a7872f3d9738e2a219a44d752b97fac6487115f285eeef2bbfc9416b6c816c32cd97fe069e9050a30c6bab69a38109b6c62154ec1eee3145e0a30da529f8b3b2980ffea4682450fe72a80f45cb88441cb02cbd0616c213fb5c592da82f799f488cbd9fff961b22c56fd243b6899852bea06bb72425b70b5d96ec53a86600685afd6ef1e51104b65d19fc3eee3266e8c5ee53ff50a3a8ff746adda2a41f8e4c1e2c966773250cde2d2e",
  "4.9": "e78c62ce14c85fcaa8361f1f:3acbfce37952eb980e05106bb5a7fb31:618365823cce04ee0bed547d5930eb38903cdb08752b028d49bccdc481d08b25f13a0ef3deb407ec61dc57d40b5f7b182ec02455da4afa76a829beaa107d18910eba85e25be3dc7a1f2f7cf6b28b01ff0db8112e2ffbd1e7d632ca1c85313e47a6f0419f8d9f803643aea84c6227b52c6a08f042ede938eb5f6d7c29c57e35fd447e84c55a0bea5302ab9ac3cfeba01628cdeeaf4353cabd80572c69412b010c2f190c962fb3d2454106990094e807ec83dc4ca02d58a02456c32d0875780565a164f2c5f0cae25506a9c8a6dec6b038289f0a8687cc0de0b3c9d8ed406aa5c1ed9eb5ddfeb7de23863f16a7b9b56a9edcf56364af0c62b56c6498501aea130e44",
  "4.10": "a6c83af05344253cfd816c8f:acc5a9967ed98c8893e55bb45841c0fa:f63f47667beea4096af661b241f1d98130696bc7aa0c475c69e7026271507b300189a5944d87a37e343de35e7d1331d37c91995c575a36ed1a7f6e404351593c3e791f0ffcba073e940a590388c1a81b0dc78e3386642096b6b4711eaa06ef2792e7930550cfda148cbd458c24e42bf2fb7574f2156202aba578b428d294251b4adf09350a258ab3da41a710d6838c6c9de3014f01ca48f81115f2ed994412dece0118d512b81957cacc01a6b165946ad23030f5b4743aa07e48d04ff10ae7c4652457ed48a074d6262c4e9f8a24cf452593430b38b74a21b8987759196d9d7c3fdd59f2416ead69c2c4566cf073ad6e1adb60",
  "4.11": "82593464edf76dde8042f3ac:d5ff0b7ef199d5c5290287d467a2bbd9:9ad2ac577c2ea0f86ae418080bf715e80ffae18039928cbba9f8d4a0d4ef00dc8224b6739262d68dc68d1890dcc76a81abfda181826c05687a4d4c3062e76f3adca7e1ea3d17c23895cea3040408e73c3c478f0ef5d7fef1a58139db3e239ec02d071a72ae47a75c9570d4dfef12b42ee119e752976ca7846b079feda05d7a5f094a9623bd519b960620ebb12fdd1d9de8a5b3ced8bdc9d3fe145eb8d46b990519eae1551b8b5bce971967a2efa1e3b95484cefa92619f9ebf1f1c5cb63a01fb73367e6244724734418c4039fcb5cdfffad45c865daa02c3f5730ac68d6c939f8f2105b3c97121fa51c946d44af6944192c8b246483f0143d5ebd3e13bb911ec1a697041529b8ab6cd7ca6b0d2a7a5db89b83d83fa10ff91dda620a404241e725f1a79ccca11289e01451fc788c8e5204456f4e2901d6b2f2b858f52f0042a879d8ae1f453017ac15f6ae4ac4e6a7a00bba075cc249ee13eae1d1ab3cfe694ea237778dede2d88f88a5e3d0b2e8ab5a6983e995d8793cd8b776974e1e18f7a9e835dd02f00f206621631d477f6d564336b5f7571bf679f691c42017d8b60120ca2d2636274b0d826ff50dfe11440f6db94f13a24c364dc864a5e03c13bb52ca279c27035b8687325d47321630a665a3fe0ad032e1cea842856ae94b6c541068f8fcbbffc99a462b99d43126198d0ad819e56dcaedaa40933341ce6ae86e9f6f60302e7a54b0b96aa4fa7c1f3e099e8a5b2d9f17e31ec826767a9c03bc689f5a4159e65e1a297b810c6deb278b0251b29595a2b9c72d6335290570a62e19f00cabe98afefa448a128003edba79b2b144e06d8a647b7",
  "4.12": "38e9f6ba4c495aa1de5681dd:957afc593e1aab877ad47cf7066e70f4:5e5839a95bd2c6a9aa94e28f1abf5329e731b7fc046debabf3e60837f9bf1f81872358396183009ee23f374ed0039938d8b7816587dad61500430e330a7e3086f4dbf8cb7102da26704e9ab2ca1da3a24b091dcf5a5b0cca856d63e4d627288b44538584bd860caccda812b4a7bab0b9a4bf20d4424579d877ba228c11afccf8ef0b719d237662afaacb4fe39f6048885234d266af153e9a336bb4e4e7d3ced6a270079dc21eac0a07701e35bc1ac59aa25f6a0895db00c77d6285c8597a2f21aa8377d578f650b127c53896070f8c72415f73e1d9bb6fdafe21a9864b06ce7554f31e48589a2896880455fb797873701a770cc360cd940c9c669512ce892b8e3a35dc01180ddf6dc5f0f25352c03b0bd4947a062f869822e830d25e2e47100ba51db419e5be4470f2b0b9b19f0f3aab2f5c60c87a524b5994f64a916de1c86cbedd216ec6c3f207d5ca1d35cf59de787c5d88e4811529daa956ba667e4022c7eedd8dc9feea15dd6bebd59b8cf38467eba124743b6bd15a9b9f084a704f6755a4787e99740dbb033998bba5d29d1711f06f020a3c156949a277e5236a6a59ac6af04c7aec9b605baa7b8cb73238f139bbbbc973e47f40061bc4a5451b",
  "4.13": "e3e7dd054d9a86bdd2e858c4:2a982719f009b871fc3212a852aaaf96:f408a0e6ae0ea70828fa04c2d19b7756232451b4b3bc159e1361d2a3cb1f7cc20853db72c2bd80862ad2c290dc061750d29eaf00365365086549c182a115d8827490b3d835d1ac11929bf3623f712a0eac83ac64a7e9242d656aeca0db56abdf3d724d498c96f4a3e0f8d56484bd4b5a59e0ec5662f2f8f63eeaf927704e3c2ec2e72672735f9021093ee9dbff52ab8653323e59e9eb5eed214b4316a18600ff3518c68fd15fbf9edaa490655aa6c02d62776ef7b2c6afc2798123dafb6aa9e92656b1078f0ca4f1666bfa93c29d1654feb57b46a5ea06bb877eda3c5121a28213782f63ec55417233fb62d9d069607aee204e3cbe4afa35cf09690b9e30b72b7c56f409d0c84190d4bb7a799fbb708a7390e9aa325a43f8f490f35f3f91404efac080973b7183e2568eebf3d1ff55609bae2edc0af4bebdc6a5952c4bd01b1e00add5aa8fa1862a1e26f882cd759561a9ec585345139c51045f8183e66117bf5b0b9311ada82bdf01701cfbc1f40db2e1a8cecb527680e16ecd6d9ce72733ab9f5ec0b56bce9f2b08186653144f85",
  "4.14": "566c0b2ea3b4f91365d114fc:0f8704fcde4122b0c19fd6f2b3134803:59e8f320ab867878a79e2cba04d8af6a338a0a2d3073820ab857e860b7ae05f9883a18e4a350234565ca9052c353592d3f1d2f89325c753e97ec426d51e252374cde967394de2024fa461248da9ade91e92bf89ce6e500e1972df6744e5853af741271877edb076236be669c8e774b9a373774e14e16bd8cdc94fb23f45ca5c5c747d51e89848eea8432e3b9bcb222fe4d69177ed9d928be1ca64c75e1d4e981041a6b62842a0a84b3799a4b18abca5cebcd06ae53d44571e17ed1f225e95de19dd82c06e0d54fae62a20bae504708c6512d693691475b76ad754c6a7d4eaa9c0684b95c0c7f11e6b35311e791be0ab6e65cd25fe74f6d0ce89a63042f4d51403f801a726ce411b2c28a1535facf254fe360b01b22ee5f455fa8ce05fd0d29e7ba209e136cabe572f1fc27ac12a7afac2b6182b25fca494d307a433f1a132bee0e605ba22b3e3e3a80bae02a52c8fb94fb",
  "4.15": "e31c34ca0a0aa93482a95222:53af09b50e4d0ad9fa41c2f554660d33:665b00876aa7b265adaf81bc576a9de50ae5566fccb6c62b5cd7378c2aa177e621cf2b38ec972993b72d346b53cdbd65963c09d73392a4af8d69cd8b447d77006838502fb104e4f0cdaaa3e991ba417f98588771d213a4fa98d73dce9424d3a7ba5561be638c0c16896641b0ea1dad2d2e88018339ebaeb8fd87016306338873da6a49077016a96c9dffbcd85defd7dbb930444ccc412d7eab2cbe63af76a5408206005bfcb35837b65d4a2d9790833ed50d74f708b9c4a585a3de8d5343dfb796a120e1fdd0cbef9b74ca76702e6b3bf3b9f6847eeb51fe77c4399e147326d3340623ebecd2b5fcf58a759c11e22bc6aa98b81d8c044f8a8ec441fb34412a61fdac2196e606c6abae60df05137fc99ca54170ffabfc98adff63e4c6199dba026e2ef237938b728ebbc10e4f7aabb5d96b72fdc34013f6786a501d3210671c9b5218d03f6b3f913d743bab8c54c0cdd1e4e0f46dd4ef97c38a319419a94fc024b78a12413ea3d34e3c964e3f76a4b95ade",
  "4.16": "587af9184f04f366526950e3:e16c3b4a1da8f30cb33cd79c9f5db1b3:d802a806a97b6fc2fcddcea6e05016f865f7d54022cf8ef2967bcc55c1bee66ca58490f864108ae9478bddf1bc7c3d2b81fc5f5c9986fd3cfb9333a674e39c59257b53e6480a08d615eed888a7376919b9f7540c06d2f97c706a6b8015bb98e1099da28c6eec2c733c48108c054aacd80a62061848006cd01379291e736bfea45808f599c5ebb13482b410abe41c313558daae9b438cd57e38e7bfcf7f139022903f8ffd43bf174993cf0bec64c0f1d6cabb1f37e4541f5a4f9cdc96256f",
  "4.17": "f95d40a43595707e353b7e0e:cbfcac1ea664ea82914e35066209f368:a3ccfddfacb52b6a97d9d731941ca76184f5373f36c59b7ce38ee4f576967004d443e84bda6fc5908e65c977ee2d6bf69e43de8f16fc9f7297e9cafd5d04b7497455648b31eca54bec55d042029d7bfa28c13dd6d47264515dcc27fe6651ebbd249192916c68cf6f66f7259d377347a7b06a8735bcf743dd23e51557b79832ecdad16188bd3f874b8cedf239196339e768c6d064d29d572b08478a961b8b8b8d32780ad84dd8492e052100918b4bf8f43b039c893efb97057569aaf92499b54da9a662b2481f059494163056096b2c132198e99e781983ab57707fda3ef9c1c81f67342283dc3362d01aca0b499748f09e3964982b18e99ceeecb6515165e92d6dfc893989580920fb722193f50ecb97e1ecdd3c5a2cde47dcc1ef13957fdabfe5408a",
  "4.18": "9dd573bbe59ba63ec574aa25:157e4932f615e22e7058323aa1219c29:f44905d2f8ed6634b12da87b0acb3676d6076e804fb593bc6819faf3e9d9198b98d3b055fa8681836a44938739926fa6b7c09931ba489a57f84e66d567c9beabc0903ccadc3379b8ab817ea937954ee5aada692b69bb1f96dbefa638175aedca770b05f2a6424ddafccf31f171346120a950c45bb57c22515444a644ffe6a40a78067046c30a6e22a30a8e597f89477eaa19dc1a00fa7ec5cec405333d41f721d25395fc2ff95a66a49ce4e1a29ba8f88dcc486b74566dd1c3a224c67597c387ffcb88d974864eaa5bbe6c0f98bff54d29245aa5f28fd05c54af328b8a0c02ef8445a53bf0eb5b1cc1a872897b2185",
  "4.19": "cae59480396761b9a02e8b83:261d4160f58b0746751d94ba1acf5e59:2261f7d2043807a4d37ace67c6e8a37cfc29894e240fde4e266d3f29eb94d2cd2c2fe18cc687bc06a406e04753d6627c7f389fb4dc4b8f1db081cae28afeace2d78fa45376b3f26c99b2f59583f409b4d57700dd59f38d9851fe8978080a38cfaa56f47cde9733b0c5578957cf62d1c4709855d53ea6ad4d44434aac4bbc28b57e4c9ca1f44b1e85738e1cec1bf83eab0c9caf3354962210aad11d9b6a2b2f58ece0419f8c3065b4275e63778258bd61d74550f18a6b643439d00ea21941fd8d731a4ee911be7b9b72fd1dfafba1d228d16f76d47990ae4cad56aa7b31d8a61bfb87755323097d54bec8edb48789c3898a67dc1b183c9081c2769be7cc332873126427242d5b7bc3ed4f9358a9078ae81e9aae670dfcc5180ff33bed184c7029ac7b8140b08a7244c0e257e76b5e837a771ff8f2b08454943d",
  "4.20": "dac18b7a909f06f51d46e4c3:f6534f52d8d913e0b49396746d4c22bd:8b5999ac7224228fdf267be12322bb5597845c39117c81b4b29fa2d5c901b6f59ad199e437c38678cbd238ba20265701e87cbf84803f0c29e681291e698205dfd8d7c470a6a0edc4ef0399b42d185a9342e94e51a522fd0fa292145a593fafb2995c5c41b479eb6c6502549ce3fe047db74743063887c1cf88310f2ad010289e2407e348faa8a08679110d2850d178e1a4257d2915271425ad00e3485f35852c6256b49090eedee056c40d9ce01e5fa09a9d9ec347df325eb427da0796d15677be316429fc8b01dd09f98f24c708cd95f9168b234491bc97ace76e6a7225841b383256b3c179822add961a092067d4f227489bded71ca6338162c2323a5ca58a61eb98398fa0c60139eb475ff8ec079c5c9fd89c36c2286b8c6603456c1a10b95fc1d313e9289df163d8a136892c33",
  "4.21": "8698d44a801097022c2ee059:a6244f549429cceab9a5c04fb2b3419a:a8ba2c4d6e2c6d8b0c7126b7127f2961ad048ecb3cda9d30aac83eb4f203ba4a804873953767c5323146cbd7ace9a7e3c18dfcf8076ac2230be7147609e40e41f4a257b8b77826cb78203147af181b085a3280574013a8ef5915a94cbeb12e4683a123cfbd80a3b23cb9b2178c6f27baeb767a14657f26c30bd60df0b9a85cd1c8ddf7c656816b1dfa3a70059320454b83d5eecd5bcab1058fdf8c3e2993de29472b7ea0670a9ff8bac11f69d0282fc183e9400e188bd63f2516f7667d0e9ebee6cc43a345db8fb16d8ce4d9fd89dc91865693854d5cd203ba2db46a1a383624d8b9c8ef",
  "4.22": "afb76765560e71e901f2652a:2bc3c2ecd5217ad043eeaa037ba70355:045027ba29b3c4f6eb55c601a4935e4b1a17be2358207ef5e9870b2fd9bfb3123370ba3dc021d84e07520676b6c60088f99908f0b587402d28bed6bd61eb70e506e3aaca57008d3f26d41c19c88547f31121c0c715648124f0fccb4df6922f827f7898775b6dc77cd60076a7ad496a980216fcfe32884ddf05b45782107519f81a9d3219d74f96aa1ef71c3217d8e10495cfe116fb4dac06eda2e38179dcab7ba7abdc6f36d0ad3264fe7a92af64311fa2fc47a71a6e8b78b6e11bb474d984d9d0248e4cc17a1483c4441fa6a8daab734170509d7cd402c9e53c7dd49f27afb46d623d01972913b2a82b5d0191cb221aba50e1dac011d57e9ae3aa51be45d647d66bdfee6c4eb7e6e0d8bd7d7f4e3bc559a8badff6221ae8335174e9e31d3662da37d3a97582c468f56fbf2ba6958e1a3e3e7b740c278132cb793abd4787bf77e775f99b38fe05b87d734498",
  "4.23": "21d1fe4a6c2b2e54e58ddf70:5d98ba2d8bf7def732ab8955395599dd:4829be223c1a8665f8e46c4f7f6a5ec37da92fc44d36d05624098cca8e5be186b6da8bcf2c3828ee39f5f759ff730689d9eef16e5a65e36539c1302facf315b7aec9974b75c13a90119ec6803f0ca05544cac1a00f7865a096f48cf22e269f50aed75d1f1b000087f99c6675710ac1020e4b26197426a50eb322fa40ed6d9a8df3fe4cf088971540b9a623c017755009c68842b768075e7e1584214d4c048a8f6dcb0979a95bd2256cd8982918d56f1c49bf8d538eaed6760fc77e7c064ee95966a02fbaeca59499340e97e4e599fdcfc0a4a8de6bf61000fd0e386b1c91628352d475e863ede2b52580a043a3b16fffe72ab92af0480108a51eb3a78104a69b7ae5392dc42fc15e0df73ffd9fcd5e3166129d104becf9849cf589bc88fc348098f4115b3b4d55a365be3df71caa6d85cc55cc18d83bd5c9",
  "4.24": "b849ac24289188f49510a308:50d97c3c8040e591d958a3e4e3134560:a3ad2deec429ef0e3efd520641185c3207182f0f722bd2c4cd4e01ad1854b162fb7ccaa909ab0ca0b9046275e1f3c8742a679d1ee2f07b24b283f2cdbb610281adcac4da32ab97ff489c911a4ae22e9c60944e46179f22880a4d8558672a3fc56df35004f1e65ca23fd7a6df1b1ba574093078ccd61cb3f89fa0fb4feb3a751506da6281f246b277e29eb7ac8494067a293475e8282f9e13ccc31044ba7d1a0c107ce036414e378ddf8ba582af464a24adb4cfa276d6da72be8c2274b70f5207923d40f47a615470078d65ebd8cd3bc6fcfde06b65b057cbe633b53d73f458cb3f1cfcc13f1b5e62e82b848dd3e4645258b156383726916f4db7991a5781c54a9d3868746f3c85be88def341d1ad0500c6f99d9b48f6cbda8518511bc5e80bec90d039db86a30cc7b2b9141492c4cd542112655fcd273652c78bc44516119b184a601a80e6ea2dc57df77827bb7c869778363961516166490168066480db34b7cba7698441b70fa821f4205bc22245f67088039050fab8089408beb1f7588020c04095787fc2f0be3aa3ed5ddbc1345c031bbdc34bccf46152b87e3a312a997cc5f6142503944e9b2c7253610deb7a0f1efa34c13da7bec2198e1fb9a9bbb05f8684ec71a6b8843c200e0b13a0f3139e61431a82df77e148c2c605dbcf10419d7301b9ce6cc17d6ec751db0121a83a2a96acd0455d05ee3c19f9113bc28e1bc8d2039a40591fb09fb4c5cb6c264c3f8133af215d7d42c57a823006341deccd362299bb3fd21016cce34533adab9b43ab11843a37285143dd3eb12eb0a04ba54c839d4277eb2e8e14441d28a34750fed61e48525dca1d62d3c7ff0823cb3bbb41549850e5e385154c78f623b4327416e7a7c7ecbc5b23a390b9a90d2384b9932925de39c779ac7a7490f63c273b31acaf89f292149b4597281af9082f323fec5d167e09186075777e02db8f3156e051",
  "4.25": "1acdb3b5960d0028873fc77a:9ecb9e94504cb99f1c56671476135c6f:6b670d57b6e58f214a6f4721b021c2ab247fc6fe134831c4256fa2bd3f6736c56b7c168f4437ffb4aa81cc40a8768aabd24e6ce776d1ae1339184a11a45de6f319061d632e0c3b379ff8ee3eaa9961f029f0209d47ce8efa98174835e7a055c0424950c0d9de391b8fff0e948cbebf4b4ca0df09856a108d2512a370a43ded71806878ab297ece3cafdacdfebadba3a6852643e0cbd678b06b10e34bfc81e2b7bba5d8ce60e83f1adc383c91561d60d18deb33a9a6bd1763cdac7adb2d12b2b3bb4c7f6422b6c8da0915d2787a841f7b5c7126dc0b628481504698e2ae84671cff11bdd31ebb245307abc2286a0a9e9b1e6cda95bcb5f130f5fbf78eaa91cd635b1243fa455ae6dbbc83c23774434d0d43158e967a7cdafcc4da7745ba21708de34b38ce822144d135827cb9c7e78fc921e5c512e82da21b7c9488c4f87a64d622e0b1b7daead99c5b4324",
  "4.26": "347c54ab539204c1d81ce39c:23a59a6dbe5c0cca6de22b1930de754a:1333551cd4610090826b48917272e12ef655abdd9bece5678fa23a43d41c0233be265a69539920ed7b98f52546d87eece2965bf568660c18934f571d3ef7444178822e900099cd8aae7d5ceb73c43ac17dfe003750532d215cfa97d7419b434bd2465101a03e0477f7ed978d239bf2f12cd661bda476ae68c2ac75c0da69cf25a5ae94f45b2fcf53429296ccaa369ead91c49a9feb74fce352462a95bfe6b1cf621ed594804b9e2a713158a11edbfa98113d2a15cb7a44f552e1d7529c447689be7790dfa1dc61e27b942246a8bc899c075a35a30b0929bccdfdf5534ee07fe9fbb5b1cd5c19adf3beabd37448474a83c70ed5f417911ab0c01397928a874bbdfea6f4c85c568049372073a56f12d729164764a739eba4de69f49dd9d9",
  "4.27": "fc3fbef330adab2ee22b87e8:b3bf5bfc5b9a1c430cf0d5df73e312bc:f7672891a87dd48a2323de347d42ca0ce67c030ef76714bda840283b4d38fe586dea264d1980bef57f65b178da607a090fc174bdb36eb4e52090391f1724bc9ffa65a4489fe2cdb3f9662dc007e145e0076105cd260e9a2b711041b0f0c1285d040d6a34329d7d1d7661c7dcd486e510a7fa6af401940873f185ffd6550a49b2b6d3fe5a840ed3d6c8cea0998fe1115c61cad09185c1d55e473f4accdfa5d6d244d246a1584fc9c8bf709575e06366be118a31d59da216c943dad609f3fbac1f9f5cc56dbc6783146e4b9c8ec435ec7ca7dc98762edaf61f49411060f0ce4af6eb66b8f93c46f5d5e2ce9e2e03503a2ba8728b4ca5e4939f21ce0faf1c17f996292a6389795834e96c4194143b1784a2621e17b4682a09b049b5c8964e43111a0f1e797329c0d8aa24dd09145923fe416511491613236f93dd5e8ad06234db8de99346216e43e6798db6a895fc4b341c1d2f3a823543339df37944cea4260632dcdd4b3927309254e0c5",
  "4.28": "9b8b3c9cde8d97fca7f7df09:47ee01638e1fa67e3ba2db61eb4d258f:102724e265616ee41f2d2152926dacdf73cdd6febc974dee4fe0832558a2ee499fe78f4f028c1884e8c338d16e2e6fcb0864aac8e59f1fcd8a44f316f575197acd86853fdfae2536136d1f6812cdcae3f15d9a820d32304cd8d2e2725843456d1c79ad51d17aaa0abb7d631135ba48da9bcdcc46217ac28da386375dbebcfde6b37700af0d1502f62df17b774418d01497e2f123c3fa280f792784ecc2753c740420cfe9ee61e3c93ee263a7817bd6d7a8a8825abe093646719bc3e06b09f10952de1f791a06d8e0a168c19f4027be58648a72eadc6629b5a38ef163a75b5b11948ee22215e8f7181dcc8f58073da15183578d68b661e31293504a79de0d8fed722272b15264912a9e1bed4c4d542fc7a0f1e57cd78892bbbf7f3412f36ab3d6e5d1d0aa8d5a7255b018982e89dc01b3949a96cf548c4f8bd62e2ad42b49b38fcfa6825539e6d1f898291bde5762b5248812b9363a525d49b62655c7d8087f5aa9b8384d26bfa062877edac9129a6ed8e7a860c31822ad40867fe5af2064a2c5b56c90a0215d964514ba43ddffd27eb34ef5708c32c1db6270baccce43b20091c43415bc714b6310261eaf85b8a1d99477b57a257f7cd9f87cd811831fe2867d6c4fab69d95a4cae073f6363b2fff0696dba1821a9818a3f4d2e5da54434faea67ac4568f438dc0d2ef943d96414b3e17d1beeab6fa17ae2b90e9fc82d9373b095184aba3661475fc884a23ce184528139b4e9dbef7c21a1b9342e4938dda8cdf3acb3831677275159f6",
  "4.29": "b23c4771d0597a575a2d69a6:a19aefccfcede628fd183b76c415e31a:75d19f913d22e5ace462e03d76dc4904710f440842161acbdd5dcf740f5ee8f619c3e4528858ab7f733cff3dc7d2a7252eeabb753d34a90afa6f81ee5fbbbbd08ca40e48850dd5b86345d4e2661bc99ffb93164f3f6fe86118ad2f8e331c360af6bfc160aa7020b7fa0c9602045a9599774ee57a94fd664a2671b1ac145a5c2a5eefbbdd372f57ad8868a492a1c74570c3203418fed4b4c77756fad612225afd8c622aafda63e621b66d717f21e870257d269ea94b2771242d4528eee661b5e2dcd1e45ab6db6be7d7463e3a42ae206b98ea52bc56658860b4da204f0f0017f0f6985df74dca59d33ff6aa8d7882d2670bc5ce2b5dc496d626b59efa831244cc72326af7720ceda3cc24fa96e11466bc8dc2e8ab4cb7031974f6fed8fdcf15",
  "4.30": "6b929dc528564922c8a4b131:3f5ac8799264d95ceae2ab386625831d:fd8c4870df4ac966cb60decb597a14e958d6420ef71cb33876e48549d9649b17673dc96ca696048b9ae30ef0feec7a3400b679e1fe22a8a18c1d5423251b6a85a9e3faeca39ffa3d0e1bef841c8304d526459fa9ea4bb08a3371da8253d4e8b330e2419a06325087369bde21c38071515e02d7433c61733c66b3dfbbab7e6ac4f82315bf62930e85a2c97e79f05d676d22cc2f2ceaec858be04f485c596145284b58671a066bfbd308b743e984942c4c059422dd38c42c4c5b26d0602eadea51ceef222db76243516bad4991089e7f9226fcb773f97a2730d0afd36fae386c4fa4c88eb13c2a5599d2304b2266012db260612ea3050b52ad05bc0436bed5bdae147383b63b4dc5fcfc85a2d8ffe128ecc0105167f6886d34afd354c25ba5e3ca4df746fc9a1207e534b506f42629e75f767a0aa3f2",
  "4.31": "e72074f4abdd1b9e71d86acf:6626399a2d04cc377e4057de22a1ab96:7a9913c6974c1997a51b2454f676d99db8305c0eb1537f674b42de3849a3cec7fd33a78d752f4a162c3e1a2788abe7718d27146055ed7115ba6887315210d5224f68659a2811be93b42c346b1a7fbde3d295f6ac302057633c577da59de508710a32b14f404e681dfd4206648bbbedb1401a30b39e90bceb704792d754c597aa2ad6066913d7918300ee85301bf15d977214b6646cd1c6c064750db7db178a7fd756382d51ea946ef3d7aedfe1d2d483c20795cc7ce4bd0386c98bc08cd38539b09858887a1374c28a2d5059d8ca1842771c97c879404fce838e1522ad18de33e2b3395ff8d72683712864c1a89c0e7eee9c21802b4be49b5d7f7f10869713ec6d4ae1a64da9548b697216a397bc994f7cb663b076417cf9232c3bb50fc97fefdff9be689fc980650e1419036b67a4385efd9130b20869de034cc920e4af51763cc4c4d4f2bcc6c09dbfb100725e342ce81b5aef6164202105e8b92c5d66a20201543c16d3490329c1ded4916902dc624a339f8cfa6bfa9075ea562e4148f4fae99eb12920d93568d68b5b2379713c9d29edc8a053160db7caf6880b4ced15fbf919f51a9ed458d1",
  "4.32": "f5f1952e75cc88c05eb8064c:9eb282348446d957855ba01e6e60e640:b426c885d1315f5e75e20e6de86034fdcf52d7190a9e41552cab093019360a651cabf7825dfac2a29c3ab6a7ce972a45e4c19fc45ae8b50b6398c82724880bf168443ca217204700326cdb93aa91cf81d308a0edede42bbc98abc81d1bf7e0ee054f165b0227e385811d257d218269d6dd4a91ba08bd67a4bc56ca812ceeadfa997a9d230095a0c41e7b7bed40426d7facecf16832801ebe857457e75e3bc78d9749bb896f32ed4ffcc3654d5c5240f910afdbcc6dd849fa81393e829a6088085560b5a76f59861590409e50d38e47886889ec5f9ad5eaea69fe5d3e7ee74eddb7efe596da4e05ed80f113dd0270a67481339038e4e0ee78de577dd7ceab7eeb72e698aa15aa0b6a3da874cea42e0e6cef08f4cdcd601e58ffab9df82a63ac3963db3eb6ebd3ab5025d57160e15b565f5a23b4706ab2623f8b762cd3c8477fa68110cf6a28f7f2eb6b59cd4e761b312f28d3c8350685419e704e72e00d311554aaf6f9c44500c834a4394cddf21f087697510d7f9e12c460529e28",
  "4.33": "ce523ea4595119fa07922b62:88d79ba7ff0d7a4dd8a81941fec3c019:2c22e49ea548f1372b31258232cb2c9db57e8d8736651f7b72582432ce3bfbaef41d088a0f74e03a857c459b08b2fafd3d1b41b7c8219cd85a0a33b530c0f434dd47d197f2e3d3161818227261786e2d4d64e22da8e29ee0e0ebde3911f6c403586c6dc52a0dce1e7176722b1f9917a606dafa92e38c07542c122366ea6b4b340d03c2fc3b22fffec758b3dbd703466b38a47479b3af1d99f6f3a2f5115c6d6c4d85dad5008149bf96c94ff720085db05dcfbcfc5a101230b6c8e2e7b311af81b3b4069fe661f6575166bd49e74d5168be095b26aa0afe338dfb9eedcbfd6c93ba88c079b3fac95399ac6b94a5087a1752be3c8a10983ef21396cd5984324c68e3f583a0cee667af0a43ec690134cde803c0f181a8ae6d67a3303de8c197ebcac2ca6acd4f7252f3a3bd5245972996a0a1b461188736339a2622bdd571a1ae9dbd12f6e368e9fd27f28c630b7c2ce455",
  "4.34": "e7d1d63f123d2c98e8c1f9cc:f65d4ded0ebd5cef8a915d46da021dfd:db34e44aa32be7bf11bb92642ff31a119066599a5910ef70021f16e7d001addf419c0434a5b919919367ab474d0d12dfb51395b291371a32647c17d3d3c076b1eb04e86993486b1f0e5cd3fff4686719dd6b0537245ce87f20884ca739e126c33b51da32b7a4f99fc7b4616261f1b5aa92ff2a1d38818094a4565761c528b33b1fbb650931a3e789608909",
  "4.35": "f77d53b27c588cce9ce3b9c2:79c4567d98c63070e4d1244f390f9448:0ce13e90a9adb08375d62280deaa509412d9ec1ea25d705aea7a03860db4d4ca7e97a3ce7c91755e1baa45293edb2def076210ccd884a1ba3c1816ca5985ab41bd078dbc329390967351c73f95874332beac0a8981a4f77833674d51f3d2efb1c62f0db1076f22cc9546fa631ca658fb0136d9870db7e3b0169ef3673cf780bf8ec2f79d707886d6d77806b3f29992e4814bb4f551083570d7a5367781cab469dab04d667d1a067f88513877c7681c00077f9ea5a72c766e9ccfe86a0ac07d54aa23ca6042acdba8200184b8e53dcfbaabdf64cc836b48992e8be9eb5d64d684fdb22fb2c29bbf0acd5c50cbd04a85dcc0439f3922cf8bc9f3c703d6bff372a0ed2a124b59a133fd3233155d1ecf49032283af4962dde60d4883eb812c38784545eac2b599ed442d1210ea1a278c0dd3259aa2fbec3b2c41eed512c74bf8426373381b04bbda5fc98a37f7db88a1f31d9938009e9e033a91c9",
  "4.36": "d44c77cf002fc0665a7d217d:10e801619933c2f73445e536ad2eee2a:4634b0286a918c2e67091c3650970b2986102658c0e58f4ed42ea7b6be2cf224dedcd9d8e6ee51bc7b2d7e70ad365c81d5f33e87111ae8f852a378db45a96c84b3ddc7293cff9e24b1b9c33d994baef70b9126f3cf572c1c42c931eb320632594be28b5f85d5ac1f76ebae761b7a0dcba66920d0184737e0f194d891d2b5660b7ff2ccd4656aeba973713f308cf65d9d0edeb9f6ae9138b52fe7b4fc675bb04bd6c4d656e07c12897b4191fb1226adddc7822555ce594aece1e161d9328eb240ca82a16e8d6482cc7cc2c9983469e34f4e6ccbd42a11a7a872b05de3241eed9477d126c74666186f466e347d3b4262e7b7da308b3aa0e9b9a0f826aafc7df628f4376e9e13ac8edc96e42cfb3add2e941c67a3c672266ed00fde81805039481d2685f5e1fb82ede791423ea4515dad10b8165f00b1749b481c1aa9402c31aa0d7cdb66288d06851a7fc64b220b6f28365b8cfa5fe7f54f1964e383643df3326f106428a1d5d3656901a407fbf8d8de85783f9b9e57f9fb59f62e2f2f2109ab82bbb5e41874dc37d69a7cf81ad92cede1d937c68067ff3174d783f8a14cb3ae5663c9",
  "5.1": "e143f503f49445b6ec578c6e:acd617beaead1cfff8f19e6ab671caef:b741fd6cf2ecf83b79cbee3b3ae8d004bab3d4db5eb1133135353845f9d7af5ba08a4edfbdfed8fd9c567108ab88db3f6fafc6024229e1b83eaea2a3ea8e49b66618e9cdb163072e5826af966f163c9b494c33bf4cc8203528b9da7b39439746cfd239a1d45ad02cb31f4cc55db39aea79f09889ea8c7ce8440887d48fd4df5307232acdb840f0d4b5305d14fe70fdbac66bf2cb0a5d6fb6a86c05e623c2d0e231130e147745dec5ad597e564efe30ec3195510aff56abb08e5e1267b7a9053e3f5721ba6943fded788e2ca26e9ceae44fe16f3d754497e6ebb5dff2ee627b3183462a432d20e6a6c0d116601874b52d275f75d153405a9f23fbd522b2a4a5b5b4b7e318a88cf6e19af9ae83b3da43db331bf1ea1b5da46c0099ea472c7b9a0e4658a1822b4e0849e3ff942063a7c75c2326e1fc643976c0cd66a8783da400ce4c69388573d1863d6001ba604fa4756a19a0e135f4e3",
  "5.2": "30a4378f77b669834c212721:004a5b06f13eeeb25d98cf8bd409c3c3:773f20853b0104a13617c667c7660871b0ee07ac936feabe9f12110736f92ecd591f4a52422527b58fdd2e3abbafb3a9953e845a13ad026baebb2247d2dc2ea50a1f011845edcfeafdcb5abd944728b10ced6a99e09a09187705f903da1d690272fcbcb070b4f68f0af68e13d3725b01b6649d737ea6eb20000ae56caaa4cc6339372e27357bccc4fd362337c43df00b10caf682cc70b04aac70e9003bc1c89fd90e5a478e5a5734bce433292bd19876c5d2ec6480e5ace135a6e423aa0e16e3c3abfb68c26734eda5710d24613e4fa7b22e1dbe27c6d63be3cdab2fb8d664d1ac10f16cdc9b88d06c587070e3b8d3f737cf9e7b979863649a3f2fd12989acdeb4f25ba98117ca95dc8eec",
  "5.3": "97ef8c4045092300e2dce1b9:94c1931e7287ff917cd4f0a0ab19b4b8:247f9360ef5a23723add0f964e4b0039dc13205886be44371446ae1ee1234a4184b846050405ccb9a053c5616e7514b92b0124b4a798f119e554415fd32e236354e672bb5b15efe6f7f13e8635841a4740d81765698aadbd482c9fab648118501ad802fdf7277c9643eef383ed1340be8cd099c4acea32ecc7a70125f5db049e25295776a91064a11e472af950bcd88bce3a541cd355747aa1e888233adb349e27a3b25d8153bd3d593427222278791bb27ddb057a52b24ed23530c7dc9bfe986962d234d43d0bb5cc7adf2f2cd8",
  "5.4": "624ceeae4bffd877a36f0998:9f3e01977d8ead2bdf0514fc2f129945:b86dfdb3625022274e33cb3604443534c07f44767ee645d8fbc2d99f5a851586dc2b4b362e9743b572a26f14c436a6c5550cffa7640cdf2a2da9143d43e06fe42dbab0b75ac67906cb57c36402102a61e95b1d488ce00f59ad128d74964e51c048bae725660e079128afd0d260e032c6ed13d3ecd8d97b528c06e59fedcd6e4038302d66342cd1e8668eb1e0809b37243e1dd8fc2075f6fc62289dfba6e6b31ad3990a01df4fca9c42f472c94636f2ed3f6430d22543b327ab858139767d5c7cdf65169a0c35955719d57ad1b711516e71a56fa8b59afb6137dcd923fcc71400b7af9df3438af996962963fbd81a64e0e7654fa581f7c3433c99b2c446d3d9ee8796fa3bf4c3d6b7a613e7483702ce424774d89e970fc5bb0eddd886e4f0285e8fff06135a900cd526c1ff3ec8f17ddd5f521b6dda06b335923b2cea655630fa93fae42cb5874eb1786da1dcd3ca0cc04dac0618ca1f77d3b6063f4f7eb4db7e27235a7a125b5adce08f2846a06a500b01edeae6708e622dda395c6e0436945105267c8ee490aa69ad8dde94b4a557467e9e4d",
  "5.5": "ed53e6f511ad4b73fb9c913a:cb69bff62d8e09daf39ec69afe15313d:d089568f9ba5926e85899067e2d7c0b77061dd0afa413f008a670a778f009e07ea8df5b0f6c80f359aaf9fb21801bf8b5d7f920f9ef2a84f2a02774e5e22070a64d909f658ffc9bb1b2756815a9b906aa514fb3a0cc60d22c1f4f460d7b5a492b831eb4ab881b3de9b39413cd13503e276e2c4abd92c71cc733353faeb9a652228538cfd077702b54ad8d6e0740c698de8edc1a017d429aba5a6a69554ff6ffea76fa0db618198e04199b44ba8183c9d2e1d723725b480d0a5d9ad6bd8d09c",
  "5.6": "aaac3f59edf78536f6c19f17:74feedd1932f42b06b4d2038dc3d2357:c27cc3cee4fda967a7472cc6ef1fea6d3a4241ecfed6304b04ab63f823cb0ee0ec68b0788c7cd3d152994fd084c8306ffd6821a218ab1b65bb1ee9b77c49757717c0af9b6a3805ebbcdf1c83373fd61e1e8a753a58cb6ac9784ab24cd0e0c42ed6c49ea09592dd1e560774c7dfa41bc5c9c0f5a5b24f775604423119fb2ba0248f084414dfa570308ba7224344dcc94559d742f6102b4098d387ea3839341dfa776db46822f8742adc079584f8087e72aed70b6ea1fe1abc25fb0ce8b6ddbd59d985081e6b5f9687fc032392cc990e9880ed4fdca98f2e5993533b6d89cc92ae424d65cfacd30a838be8f759ae85dae7731b7d973e9659671126f0572d9c35dd3c92ae5a5548c950098f849b58f87158129fa9d45745b1284042acc0be64cd8eb2071969cb3b683a25fac0b547c0dc62b547922ff4a9bc2fdee46dfba718f6bf6b39cf398e1b",
  "5.7": "2f14cbabccd59f573d0680e7:0e477d28cf61d2477b07297c23df99f5:126a2728d28072f86658606dd040d2e1734dedc8a86cd5a0a7cea221a7eb613cca709ca10301e19f701a5380216120a5fe691d59c03eec6226fba97e994f600b2c4da90a8a2b1176d2d53f94f7f770397277720c22ec9af939a34e5cf42dbcd540fd20909e440d713bfd0c29c097d6d48c2e5d7be03fc09ced5a35e3c5e55f1a228bce898b0cefa456804314e212fc5d50f8b1719679c6858e98b3389233fc248d12d4b3ae1610e3bb63c04802b4c4c7510f65a2be9d038aca7bdedd65c069826a7602e892cb96bde861a92d4595a0fcd361d39abbc0f2adf538543654d29d7efd49a06f651d427f7f507026e6921cd8b9557d39d34bd3e4e938234abfa3cbfc3c355bc2f81288d923658f53fccc8db3b6407ce065f09381a5f3921e34805ce20c7db08336edd29c6cf2af3a959500e2900cd9892b66c2247c8e46be1743ee553e437c08dbda3850f75e1a79ac17f1e564a7dc2aaf94a45605dec89fa7bd66a006b0be358906148da2c7aae55525e47fdaf86d87c389e4d6b5a5d26ed915cd4d782f7b3e0a452f0375ae0fcf9a7f5d9895451a975752ea993bce44ca02ad161b0d2ab269e983a6f194d11c825d985bffb3c75cfccd2b1e23662d9b1c56a08a774ea4f7de04864f81f96af2442a0a05619ea817596a67ae7b8dcc1ddc290a14d6214686e58d7a2414aafb85e9cf6a175d72a003b2bb28b35015c5a65fb0fedd9c01e4899ac8af802682b649860fc549a327724d8328ff389acdc1aadf30597cab70bb25bec41a7ed487df",
  "5.8": "c5169b40b89f4d71b88b7d4b:cab5744eab932c4d468041a18d8c8ed8:0b92976d707984842a6be72da680284650486ac549b37947fddbcd5054848fe6fa1e3501ad5b0afe550419f2be9bd169cbdc4b977c0affccece793b593186de79c44fa2319cd0633055ed7f461e75afbe78fbf89cb257999dc405f24e3f13326d2fe6503e021fdf62d6d4fd2b1729571822b72d4ef19c54d127531fe39f85a36da100431cd009f438a0431c540b33ab996667498f8e1ed7e01fe182bd5f2705489a183b2811df53c098b21baf5138ea5a874b00b148bc41d4f813cb163254ad9ec7a801b1a4df8a36d6ac841529751a9afff59cfbb32ac5b971e6684b2050b44fdaa9a31a947d6cd3513553e32337f2a58e11a0371aa735a6af67bae4e549d5e13011d99b62275bd798c6a4cbf03a3b1abe5660d40ff83e49e6f6929",
  "5.9": "68ae489daa389122abead730:e64a2b5a011e952757edf63f66195bf0:69d4dc28395785893ff37bae87b23b928ed65efd7a28c1c13b4d3f7e3ced1ba82167a1bc8417cc8c99efd1eb87dfe647bbfe74dbd92e65236b6334de99fb17f7c34fa8b02789a7349df4ab26f87146b93ac5d6a391e6ab604e59b6a0b9ce64e261c809dde024cc7ea2b054af6365d5896e6214810bca716f00cd4741cb820e43c0144eed32eff4c6d8840eacba6fda4bfc3703324ede6573cfc443d0bc18922b91a39811361cef19496112ac9722c3e67fa4d339acafac6f0011ad5cc68f25d44bf1bcdf6d6405ed2067f31ed816f915a4da9a8450ea12b1067f3389269456d8f94c9f915acc53ff6ff54dd37e00b00ff99fcf5024e4b31524b4d72d4612bc3522e4ede4e20ebb29b8ceb43377414db213ccfea9e09324dd0f6464752c1bf1ba1ca0eaa3e18e4f4cf2fac4dcf81e53d0ce38854eefc58efb8dfabccb4f55c27d5a8578ee064844232fb8b4816f",
  "5.10": "aca39f1c473179d1e62c66f9:acb4ad1eb377dce22ea21c9af6fa05a5:014559dcb0c8fb0f53256ffccceb15c3c257ce7c232b8d760426be78ef3e7783994baae97f51ba4e703fc29e380da52977b6065d46abe122f3a91b31b4ca7e655d7bc12a371e2281c3f5fae23f26e5e71584b54f8189587629ec9053dc1802439fa683910128afef162fa92dc0a9069ef1eb1e8ed26d0b55a84998b7951b0def58e7121daf95f685ff770ae86b92ec103cf6efb6a392e4748ca5faf4b7b5dcb71961005dc6f4c95d6be35f74f90059e7f1827be761ab04b21ba1695734ddb02fccaaca3b911e7badb64ebbc94df1efbfef99f290a25bf9d650c6137d02cd7765b4ea728831915e6079d11d1ae91d88c67f3b032425b596b5037cc0b5966f0ac7a9282f67846fd94f926a4a3c7ff27c968ffa721ab1096f93e6198e9d5344f4c339739117dec0f7af1c08548f2b628f89076a46533ec0052740f777503775fe75538e27916d522856b60610710c8030fab73b9e0b8369f8d9282b2e274d68817916b1a1ab115fbc9a0d03bcbd0bad9c40f66a89bcf0c65ffae3a8e70de305e858eef0cded40b07b1d853945",
  "5.11": "cdd4db3bcea851c2a79a8ae2:793d9036dc0360f7feea8e91c207e538:ccd9838c9510cd3444a5cc2480dc1e59fc4fb8b9b641fb428a89fa4e0e7b09531da75d94db68e7d7891399fd1f4f4c5a029f1e0ecae4aedf7a798df17b188e7fd05aa9baeeef3525dbd0a254032d2251b685fafd82e62b2abad06ec4a6619d633991835e640e5b1991f8240c053dfe75f6e5f28120bbc9128c1675843ebbdcd04c30c7a2d33de64135918855d1df10c638a2047c55a1bf55733d276cc757f99952cbbba70362a2a26c30334d37dae56720661142ad17a53e2ca8a7373023819f6430b984a7f36903d8997dc8abd452921cada210b18f8ef6d9507efd433f7434dd42ab08ea7122b902b8a21cb98976c4726bbb805b42e28bce7371c1b4de9a7ee42d175282382f159557de163753c14b1f1511abd95ece8f84d60af51bb0eab7f5da3d55f839a3ed85947d4dd3887579470f968dcf3c3721534cb2752d321a86a415384f145c317673367717f5427a1ea9b697696da29e97eaf857a9b4f1715150edcbc8903733cb7af67e184cce1a031aee24131da0e713e635f63a8017cd1d691cd639c442ac4519f68d421887df7c15dff14b493284760dd6a06d086f9f9b9c9edf7a0fce99e4ad1afdcf9a6a8f0a9a89cdabec0cbea0b1845c19fa09530159dbad53d434453a5b3fe9290683fc35",
  "5.12": "bf96e2d517ad2f8b28f65129:a2383c45a29f4ab72edd9f668b1d114a:e1c4ca1f33e9caf25ddf86b562032d48fa2b396ef77f4e53c6e71b7aa5b3f4c72538a5697f503f908e57e426649928005dec3caec3a75933ac3bb179370a9e331cc127ef40b33695c8105dc0bfd10eccc10278e4120f52a97e1b4a6767251331e9ce0cd136325fe549a832a74ea5d5613c656fca2c5a8a464e85d76d165a2b7c5feee6e947be635b2a5f772ac1edb8bc65d3e2286cfa9dfbccbddc8c1d73d1857e03a05a9491037bd4c1a54802e62c36bc963223ef0d3af1c639e178882fa88d5f5acf34bbf578d246b0582dcb2920190f2c762347b6a08c47b66d5711109026e3f5379c709666b544d9b70951a28b013065cb3431a103724c993570708853d59c48e3b575f043402b8f38f4dc27f19e7f226b023f268844a1e7019838282049015abefe46c0c754330751c5aea8",
  "5.13": "9e9d26f554c9b3b4c464ccdd:5355d47502de5bb29f2246fc8950c8d9:ea333a3ba32fa6e1c2f691cd57630982c7a9c6f3d226047e93faffb9123c10997477eb235c9c41eb83ed625abbe5ac65e9a637385f6272952bcec54fdf7bd30eb66550156dd0804778bed40ef22ac43a59d0d52a4476367d3b342e20a00ea635dad086af2963e8f6183b857a630087f114e4becad03b3216c41aa14eefbe3494c9e3b5e89f75e33b118cbd289d9e251971e0d0b4961d1546bfc3f2a437c251f29d510e466c75052f73e514bb00efd5e22fc77aed0146c8dfd9b06c07165c486fce481363feca96149dc6fab23200dfacc1ec1c40f6739f68db9d5daee51fd361a4106c2bef9ab2aa021020db6b12c14e24f2f1d0b40b40b6",
  "5.14": "6828e4333b9b8bab53d72328:bfd59485ce49b964fb8e71103670c48c:fb9130c4f71e39cf800e1665c5df04c6a6833bf0a4c1223ad29cce7c01c306c9187b51871abe90cadc975bccea8ac257379fe8bdf86a300b69c3013b07caa0d5cf79a9ee121c46cb8093b7f471661d766e11739ae6de2c946e08c2d392cb7bae51bf6810f833795a5abe314485acf30cdacca50d8924c87a3b09da7f57281a55b67289bc3e291fe11d9688b6b8b8b75a61ab6c2907861e9148ec0f46f2c51793bb94e6e60ef0d280e5f53386e9f23db0eba6e5dd90fc284beacde6c3f6a2faf26a219ee8dbf1cba98533b8f90c3fcf76c9070b05a3f86f8fdf0daf93d00ec6030fadf5405ba33df1f6d64a70930f35d9d8959365802f4bd185a6f2a757fe7c85d29f27bf155a2f5697c7852b4e3370b3e5a7551d3403f5974b0e05c530ef8e5e92275e2df03093c2f3e7e79e9d819bb184a0b92f804b3408b01a461e806925f7dcc1ab5b02bd727bc74085fba74234f252ecca6e0a697199833a2f384c75f7d629a8dd927c6770351d2a63dc7e7f9fbd5fdf60722528f036ef281e38e2d5c983c814",
  "5.15": "d55e36e6c70b0b3112692db3:d4663cc50bcdeb79f5805810fc94679e:cbfa5aee9c440d0732743b464485c1c2ba4fa0254ac8de12df2d96745b950421957d8dfaf5d2098ba3995357d82b475ad494ff5594aa58cdb898b9a135702b9d80aee042965b73ec04471ca7d4e892bb5476544add11944ec764edd196d2ec3348c8979bdb2c4129110f97d2a69ab99426f29a6a01ee0f4f95e33a9986ce6b937106964bd1a86c1deada55f1ed922a8b086755eceab86269998ad5d508cd9bd2235d1e5ab9ff2efb8d251fffd2dc1d2c8dfd8abeff7c5cad4ba951a9c66dbc26ea1b37ed7b183ea8ea4acddd84b2cb07bb0fa93184e8f151268ae9ec9a6eb68b732dc7aab6cc8d732279ac2d2ebbd88885bb3e0a79afe844d1e2714d10f1b1ab94514cad9c28c1168d2035de652fc6880bdada4942f8682404e7c559e495d31700ebc2dffe4b06d09aa37be80437948dac8d2cbd242605f67dc00fd785d92403042c9a76bda14a1147dc49b904c9ccdcfe06d6f4641a69f72ec7159d56ee65a9660139dfc6b3b73f9a353f732c00d8976da238c094ae3effbf98b3e415fec9b90d5f753dbf62ef6fbf529bb51b6d58481866549a3f820aa66842c83e9e3abf0fa0c77f11679e8bfa8003c8855b6f96633f58a51c30",
  "5.16": "269c39c15e6381e5700efa17:261b27b263ac95e08e1d4407aa67ca07:6169a11efb61db43302e00af34d7518d811600c13c98b6f27a9e4e8433f4d2cdb8fef223fce7480eb89bfaa42407f3ce8e366aac4896d8e59b82a016a0c1a07d6b4fc80d0bb8c0a18eb361be7365a96c50592bad6c14c8bdb7830237759f4b1c3548cd785d17078285ddc52115a6ae248290b48648172ebb90c771142c8ebc0d123942818b5a8f32169c7d9db394ea86c66869fd24471a52fe88006d5030ea",
  "5.17": "ac068a94c67b0e4c8c062fca:69c96125c477bae4ebc0c3576e3fc5a5:5f3c1579d91a4430c064ee9f8b18f958c7bd9ec293bad69d5c1295a0a9d4cb5f721f5764bcf9b2d7347b85c1d46976ca490f00404d83af2faedde25d33cf0c7773420aea2be14816df0e085b62e72e004e57fa0c7de94a336af5040ab6732d977bb33667b30b6f4b7a7de1508d44d5c2b3196a7d3e18bd7be38f68954cea087ebc30a04c0a6968e90a49f94e92d9d991a5a251004a403fad57a2c04bdbff95906d905371fa6c9636e548a5b73e2795a619e6f65b5a517c6262510fe537474771349bbe9f3247f1f7ff8b412d45661f9ddf3be77e6fdba2afcf8ba1a073741a1da6f546ccce369ff3249efea395c90ca1cba31c5f6c8338d351925038b6384f5c513b1e4ff1531780420b18",
  "5.18": "406e9bef3bee5b7bbc06d77f:7b83c76f455409a468b64bc2797b758c:5c3462a1cb0aec208a563761449964c8791a36611f9c6bcfb5d11f3f5f54af67fe5ccff0438156af2b03cfecee4285186dd2020f076fb0fc555dc745d6561aae2fdde47710bda8e516683aa008711e72c381b5036c5de0375d198b5ba288f7195ce1825c292a68de348dc22b573161b78df6db19f949d508624f09467075441f53c2d7750104c1d611ffc2473fbcdd7e3669ba6c6a1e807b8ca8334f14791cd99332f13ccbfd4d267d599cfb43d39112f612c5985fa39add3ad614b87df2252296a781072c5a39c84dc4930fd0ed71ba6b0ca30d0167c4ebb21e53ac944586474fd12ca645052e4f0029305ddb00beed0e04620909ae668375c4263fab0e4808245cd035215b6ea7463a8d9857a6157062864681d3ed92efdd123aea14d6347a6c0349bd1819a64d8669966741a6cb7f34f77868c3dbd438f8216c7114adab925fdd4b5994eb485e50e8a47bc668385990057ccd9901e5d75e6baa120a9ea6184c5042eb4ccde974df70a44015dad9736aa7027714b337b84aa130010e3e2dd23500395af44826946f25a248f814bc9ba152c3",
  "5.19": "29e0bfebb1414545ef211eb0:789f1beaaca331019385065fb4321db1:d265ba6dbbdcd17f7d186c034308b0df440e4d159ef5852bc21086330e10bcbad47e88518a8bcbc87cd1b037bb916c8433517ef6af76c27a7369326a5089d6d9930afdf243ebc48a7fca47be46955fddbf7c98e6788f27b8b569529d57fec0a3596ebe87e86e0d7daf4aa67bee32a0be2226cc91b5753ee088588e5d78b2c8d9f56968ff0001669061311ed73886cd97f81364840c6c4d83196824f217d0ced4353284436621508f6fbb945cf8309600f81abec4b4a75adedc5070d94e46526783ffc821fb78578a82347f435214438cb11b38850d3d036907a75f9e2cb046fcac3c7c9895b96e06e209dde738b718b6e6fb97f8b54e826df7b836117c115c89a4cbb7ef7c9ce9c0ab4a31410c4a9a1de8e7b4298d00d388c5e879772736fb1b7b80b7a942673f6c83c524ba5011be4b18216ecba61fc1befff183472036c9cb8b06011ed337f641774836a6e1a0f93dc7c05bb16a3c2a7e2909e96199f3e8bfce725cae0e985b5f6475f393d101b4d93c2d0c09c24b6b1118",
  "5.20": "11618cf423794de0ec6cf9a6:1b4b9bcd5cd46a29dc1b2884a83173b3:ead8ab18527bdc502bd88653a50278daf4d0393e0e1b2f8a037fcafd818e9b3bfff7c9e205f5aaf3bdf80913413bd8eb86eda346bc7775c3dab973d6c8581516f377f8d65cb36726543cc2e6f08240ebf9b717122ca12613f87bea09c77b4254d6e3dd7025c150309dfff6b29ccd1a0ee368a56f212bbc35bf7fa80c8c8314e7cbd71382702123aa36927dbfe480a684696201ef76df0dba03fd79d9cbd83e315e186318a31c79fab63c672e6e473a59632a4cfdaa7276c31d21f3cb9bd99b3867ec9911a6c9c6b90cabe93b98c3093ffa73913a17ac5fffede497f5fcfaf807130bd6b1ce5712c730282c0661d4558bf2b193e1f5f62ae7ec0a4ab20a53109a3b8c850fa67768c643b00f096eaf8f2dca51a6307e754f3fb5e03927dda354778d94a160c2bc205247161b5b174993eb959c5f887e096c40f77253d64820e77c9323500b2d1905ff629d527b08cc02809a43c72e51a65a238d8770fd7163f866eefce366",
  "5.21": "3a0e4c893354cd7619388b2e:c3ed1a0b04b0a6bea0bfd8017c52c9e5:1a50eb370e4a976c0615c29aef637a0c24237be4f7abdb98a7a2062f1882919fff29cb2af0476c044aeb0f4069e3903f940340ac6cb6663e8e6f1640bee768d8a726ada43bb02254d2a60a5bea1819321bdc50908236bc7711b92b1051e5b0ac400159844016377dbc3619ab38baa86a1e1f8957592dc219dda2e236a6c8b93a4433d1b0b0390292ad13cbe9026b9b553891f32673e8332fb44a7ececb7ccdabe68c64a0af1e78763fe2539ccac14459612996cf3d9cf08c2004dab9e708332c94229de3c160a6647319c707a49dbfe58e261691723f4baf09088e3f2baeb667990f3fddaf651a9f4e00f11bd6e6340df14f2e7a3a8db85cd75ead1dcbe8f05a23b0e48ab968cc5d201479f1463c2470f3607c6ea002eb2baa9d7db3356a3b2d0ce5ed244ccc8e75b1b5c46648437f05218ab84f2ea2af8bf5923e689d8c2333a173c93ae50cbc3c5959086f11f863e7fc04e53332c731cc785c3bcebad2dc7ff4dae49b6b0d2bafd974166e2c15c63f9a6359169e4787778bfa17f5bd80b44df0fee82bc09f6f1908794e5c1d394cebe227aabb422418399959d55a3d570f961940a63aaffd7f80f48eb444e95b16930276b7a646c82d3b89ac2a3067d4a02daabb9303723c4061c8098c4c3586403f5eedadaad4e98f41c03fa564b81730ddfc2c755bfad8b8c032611d739720b575ec76c23921d294071916126ed6ce08a3165633c145ca0a369dd52eb7138e48e95a951c9474896d72b1981f721ec62a75a1397b03c07e",
  "5.22": "a479fd36ccb00cc78df4a20b:185ddf0bc46381c7fa6bb46f22346f7e:5a77f80c53d155f619f2c3b7ea79091e8a87b9ecbf1eaaf665253a87adff94b4c809db61dce15c94fe25aa60293414599f6367dbfa32989c4e6403eddf0f7d914565ea5ed6923bf772289d9a16ebfc897e08238f1ba67a8d4bd5c908464932ffc7be670236a5d7aab478182f10e38ebfc8667dbc0549250ef7fccfdded2ce2174a15f925b949e0de5e1586b344e95e042ec67194dd534d3dad624ce20afb0516c1b59a9d9d9a1003300f842308cbeeeed0eadfcfd80afb6dd5f24f2d256d5c94fe5f98ca57f1e8f2d3652eb4af017a443af18001effe81a5417b46666f4a58f15f4e27e9ca7913bcc65f96d2613af057aaece1e62498ce2e028ed1a3cf058f85f537c00e4be46e",
  "5.23": "55364c051f495b9bed3fcac5:7474f50204ea096dd6894e65c3b03af7:0e3fc059f48172a990b8f972f4d482c408ef059afee3ddb024cdc5c6f5696bb34919e6e510da7baedc7f400e825525ccd93d35f856b759aec9901d9fe6cc1b7348212b8646c29f8b8d821837db24187a6ddaa8a6bb610e07d01c7d5dc7e2ab74e66637e9e89afbb31257b636f2f69cc9a1cd3b5a35e20e7f5e4368ca0f2a19db5497928537e6103f85c5e778ea5fbdc2dec51bec3bbf31152474e4273b11ea2fb18821b6d10ccf938db8c1392d789fea0ea01b4bd3e3e5d8eeb1bf8f6bf724af3388054782c7cb4438f685ef12c61ec8dcdd3838a3c44597af91b47dbe825d1b38e0608d6d2086b3f9005bde1d14811da206105b4933b00df563126453f3c03a842d4c48c4453688c7e9aa24f297ffea0f719895f616007b184830cc84b86f1bbd1a56f3317f4627c0aeb825117c91c87ae9d05b5cd05e2658758cca415df5d2454414bb32383beef0a81d30949bdea2c9062b9fe6f1dfb525f5ca3b83abbade3e87495ac1af151b0a8cb1e116c3addecab3db59c7533c1dec0778770d0d8efb4fa75a3315a35c7f07128a154e2bee7719f9b55c5700e78e68",
  "5.24": "50499e61f0c8673922d54fc1:939ea835980920e0a3e8c20ad60ab3a6:37cb8e02194602dd5f03f2e7c4c8bdf6e47c956508a344dcef194381d10a4dc4ec9d6d7c1fc9e8cdaea745e75a9f64426b74eb702f10722da4d8abc6ce526192de1ae385b1abbabe3002d2f1449e9884bf746ca41142a601a06265cdc7f9a5c660b92c6917af878afcec14eb51846849e870a8032fda63a96e2273e3d735b57a44cd9eed37798b307cf9b14aba1b784ffa1865079b4ee3b9c4f07dac6e91fb80908da06edae2357d348c50fec8cabf595a9f871a988df948086373a00c31c35584aa81af15e26f02712de0964b5967a5c3e9a2e41934abe9981e32469bab5e4f4316409bf5c2a5a519471a6eb280c41e104e76b2914d12e90eccbfce6615ff2acc13d64d02c2d74d2784cc58dc33e157719fda931349d23711904cdfb52f5262d5615724e56b95c92247bceb0fa6e431e79590cfbc325186de4d33bfaf",
  "5.25": "b7b4ea9891747cb6cb2eff46:5c95be92cf53618894190e81a1fd1fc0:2b8f07db62d21187db849bbc573a25ece5541844e4d7f746fe506e11257bea3ec016224698edba181b3713c5c96df266e88ce0991c3e2b122da751df7bb106e567d26a7fd5265f8a7b95db1c14585ad1ce8a7d06cf9a70ba082a51f6d364d88f7ff2cdcf6104cd36be06aae8903e9ed07808b24f223676df8ea9f92a8c4092b0ae687b19d523db45485126488a8610340a827c22a49fa04d2c95e0b6b1cb8b0f07c2114e1b6662a26f3c311a3d0a567b154da60e2316dff52d972694bb22a1faaec580c7666f98a697c8f405be1db35edc8b65f8ab097df280333fb0974ef9e0e052649fffc3619f9d7ac808eac807a491e1487bd9b198be9af56af55c445a51a274429b21ade978627445e4d9faf759be5e9a049010448ecd6f1f93bec51246e87a33cceb848d8a8a0229211ae994649f9e7bdee184f5154dd2dc5656216b040dd4539b62e81cf6f370200de5e5bf8d58929b21354cea2d787b2db895",
  "5.26": "9a13ebe32aaa3ebda673869d:386bb831cb47366f24acd54b7961071c:4460628a6804acf51d3b9cf081cab44015c375dd9c35b22cde2c5cb99f2898935511bdf1eee9a054063cf11f4e317482e027f20de583165cb3d1706e927eebe007c7240837fad33c3b55a1138329d7dfed808093f83a55e97f17bcdad6af645ea17d1368d04c5f2813007ca0a853dc24857c300fc568aff738ce5ee4f85b0670569066176562a3094621f92c2be438e189fd1b779ab05f0532e220cb269c2d6e084ff4ba9d729b02dd1cc5d379aac640d074abfd05c47e9ebc24013780820ac2fe071f8921a1debfa69064dd6f1a880ef140e3f4aa47722bd9f0c6298e10e416e85774c673dc342a71ec78d91d6271c71c022f6f765b2cff1622590aaa1ee8ee44477a3a4a2d2da71e29ee3b8f8ec25a02f438520f3216c4204a6c7187735a4b3a036af47da5c43f2622aefc0f16a11f851bf8039c035a6552b7df62e6952d0642fc3564",
  "5.27": "854f03cc578c4d5d0f41dd79:27b94e5291a1d4667e0de3ebf5fcf772:a816a9196bb7da802ca470ba4bd025f227496248a1b04d3033f3f9c8e3534fc9b8f7866eacf2a66dd8a474a68ca6d992c88476f9b6704b4dd660d874246560f5437d5f4ff0f718ddd2ae4a93526e54518afec1d6430f6c773ae7deaad51c56482bcae82b4c25e83355769a64346a2cedf8dc613b116c3bb4fb6995e097a47df84f9c60a26a1ef7355d63069146c56f861298c079661e7ae1c89f2f7f9877f4e79c340f81c818473782edce8adb0d3e51ca3123e5278285e48f8ccdc1b6c9d91cf894478d4fd3fff4b63ecdbaffb003a868eadece07f4f5c857a810817cc422b17d11f2bc2781e8a4f51bf3c488c0f22787c91bccca68b4e1acd78a8e7b8f2543ba4719f2901f4a986e8c775465b321aaf93d66074c85357319d20fb9b512d1e39882df83c1ca1dda2f66bede2959aca4870f55c946d5fd5d48064ab87beb1d174c024a680e49d46c2a3ec2f7814c36510e664c0f9bbbb52788b7b91dbbdf009b9175f44198a9d8ece462cdcd5647450a371902e80d8ba33263adbdfd251dc6d07d4e1f150573409ad3433bb608295cefdd00bba7a2ab9195e9d92d2ac9e5f032ae4cb1a21d536a75b9ce7eedf1f6b3a3bedf58913e6507a8a014ed17f3b0de4f237cf4dab977488954654c9a95f95f87158373c295f54f824e12e8e1c0f18cdecdcab04c07891c931aeaa58ba484be8bc3743b3ef09472a0be30f79cda83678954e5e79ec5431a791672e4b7bcf588c47d174c36f114921e84502495de72b3a12216b4e853a8eae709cfad4aa0edfb",
  "5.28": "fbd5c3610fddbc4537dd2364:09521b5e47aab4bcc3b724d3c45a1cac:320c9eb70c49156f4a0c62db770522b8eae7ddcf2eb75ed784b42951587e6262513aa69c36cd021c04e7e1ff1cb44ca7b804529cdcfe199b584136914c16f04a8baad558d8a59d4a6182504cbe4804c5cff34726b2b153766a19fe29764beb8d8fc8c008527e42ad91047863ba57588565f4741444b8ca1b01bc64bc661910af2362afa11e9396520b05dbb129181cdc5e5ad996610781a19956306027fc0775f4310c54934f18d0925166775ef2a79e56423df2488ad742755454da601353aee0677a38dbe5efb15334707da4564b44ff999af56e5d63b9e9357f7926b4b2aaa4f806dd7c9292e792ad1d526a9c406860b21fc903002f73ac968c94caa3f09023d6c02e9e72f23bad58500158c983f76a625c2a72e5c5b12a83e0eafe9eb10eb7ae937258ead45ac0f4bfea2e8234eaa0bcad32b2d60a0d18",
  "5.29": "6db9bb183a7460b68fc26b93:e3ab22a308334a12b3fcdeb2938cffed:3c697a022f554d9ac8a7cfdfcf5df8760f9153668422547f5b3fb3e3d78abff0c107fda6eb357613233835ee40f92e6ee071749421ab960ea941b453718daba2a383ee828fc5bd4a71f60ef441b04d321a8d8023c099fa6df668d5960f56c3d851c384093cb25a83febcceb5b10132b1732f06fce61c3336437f66d3fce36804349f5a741a55035e7e02ef392cccd6ac5f42cc34900d07aba10bb2fd221bc5c04bd4c2cfb19bf1e89bfa258fd2998d39c57e4e64500887c42bcb9a471ed0374bc25ad572ca521ce421320eae9bc74426e8de2ddcbc18bd48372326d69bc4ce3d2eea3136093cc3decf30c1ec9a6ef9594fb12e69e83716c46fe0d3e995d145db1687de2027edb0f8f64faa6561c83672d4072d5e266e0e064fd728be",
  "5.30": "2408f950ebb511401c5ca22d:7f18c700f5650ffacdffbc589fab595a:2d776d068937ddb73961a0ef5be810d24423fa2301c9202f923be528c54d79a398620ba178f1117c3b526373821cee5c59a475e120e20190dff973514fcc87dd121d20a5caf20ee54c7dda274b6c8299e41382dfd9e5a0fac622f478981a4383d102afc41cdf049d9788a37be1d147dbdbf610567f36fa7175534d93b326ee07d0874868423769d13e0f360795b00406f2e78f3b95b99c83a071f34390901f9170724452eea0828dcf51e5e1f974485b29b2f9798204bf4abff1d8baa97e28578383a9f0000b29d221b442f47d25f9b1892cc440b76c4e1ed9230fd1edd30438986a7f0ebc82686557df421754f2",
  "5.31": "08b7831e2c6fa014a65d19e6:5b0fc6246c378a8acb652714bb4d591c:38058ac73735e1da456e1e2354361890fc540f8c5e6805230b3e9eb0c93f09576ce2210e1c853ee31a95a04e720670c93bbf0b7a373316303a001a0b51c628f4d2a834fb4a241346f73fce410ad02ba61553d1c503b763b2cb4d890754b9059a8e95f486f777290642b944d75f2a2fe624fae981e4ce58e6fdc63f2eb6fd21ae5f5276188af506425ba99c30e1d8c6ff690a573b28c9cfe8523721b5c6dd22317b333c8f2f6319ce2acec602d990dfd1fbf81e31e8b6dd0e5b8187e90dd9892d852eda567b684a301e896096de8a68321e63d0fae569e7a605a85c0aa2ebb5196c20bf7f144e58e3ed99c99fc6ac65fcd251cb2fc8e2c3632500543507d17e1ae5ed6fd87c5d46ceb1866a17411e63c0b23d2a393f73d0da316f2dc2c03a721d044955f603c558639762d176e15069a724243e16d719f8e548c647f7b33de250d8eabaa49791d73ddb0661d69c",
  "5.32": "83377bf259cbe3cbba32dc26:80684c80a1bfe6063094e5e762b9c239:f5efbb27ff5d7051509ce3cfd5b0ef21323e28831250b7f448478dd530c6373de9bb04fba552be75328ef041756121c98a716d2a000ea9573d0ffe6fd26f80c775ea3c62f29d6c1d08e662e513d1df0b85894a4534d546cdcf901b3b4b7df909f1b1b66f48ca3fc81935d4b25744a17fd060f970394e9144107442d14125e29a241c43eba029e55a44ea94b8274bb6a5e59bb8b222484378fd594f0422db47f3bc1253e5d2517416cc00bc1ccfe903b003c1e064a2141cb7ce55a2bcc2ec1577b955ffdac36ecf56b91ae6dc3833016fb16edb37f5ed687ad322cb9afbd7f6840ba91d9235bf2e43d5680beb7f0bec0e27faa3570423221bff2e318552e2a31444724ba993cd51f043a20cc9d59a5eb27bf61ca7406258afc86f7b30faf5e87dfc890df029ae82a84a15a0458c4f81",
  "5.33": "03ff2c92a032cdd153dccfd1:70d4c2f228306b1e62693fac6d122bfd:cd7c42f262e42e5d85dbe3ed05c6b32250528666d29c7b7e433e30b7daf1637aa8bb8ba58e6f151f2d7aaf1f1565bc7d819080bd9c31eddb0fbce361e5e5ec7b9ce9d30e5a8cd1c8abead33d6eadf5dc5e90ae7eaf81f72a844c91e6e275cfdc4ae096681284100be294c6621a7513ffdeefdd3a248e76db64c73cff6d2f2d083dc34315a7e2e31507a69c8a08b1fc4fe5af953da4525f5b6d702930940c7e901b6c2244d177a82128fc98687d7cf71c830745616bb94735ae371b5db6fc6e16fee1beb7484af65248d5350cea2050",
  "5.34": "7c8ae9ce3df7209768c9246a:384de15d1521a8724a78256d5804467e:30336e665e35c234be5df1c9beaf386381e89430c618175f666b8d6066fbd53148e0c473744b61a9ff017a323a0095ee7ecbef004421388f4cf8d869b0f85d260e8522274024556d1aae61a9f79a38ac7e838b0f1d05e0652cb6e93d6d33de4ccbe6b67e53afff8b214486265795b9b822a25bd8bed87e1424ff82ed66bcaaf0b3e859b92a07e5b3fcba06e4294f69b67b69c3b3265ecea07e8e68e0a03bf204bd5b162db317d8cb9b067824c1900e3bce02dc4c5d7f0bcd86498a3e52acde057c6b739b96451c590877ca337092dcedb7d4d19cffdbcda68cb2655b726cea3a23318fdf849956b12673a542446903a324e3b36acf3c3dce7c642a392c22a2348b0a9b410304bce6097488bf242c832b1589e5756ede7164a940155c98ba62ae6622e452754f2102",
  "5.35": "d2fb91d10cd4dae68e10dc39:dd164bf48378c35505fedec679b0ae03:4c8d79503aa2d7bf7e7c0ee57f7865d9f18dec37eaa6652663fb2a8ddc43cb292324fe6a2c179d9118b4b68f137ab4c09d0d98d511ffc00738d8410f645ad54439b77be1cb40fe02059e4024d1841852834d8672ccb0d72bea80b74f2661b993fc589d0fb29e2e5582ec1806e98bd434668b77d49e125bf0e9adce56d93edc460d61af971112cae8001f1ac5b415f493a81facc09c080332e35ab573b31494ba1cb9431150c48b60bbb438adf296dd5c3cf3ff8e729defee3154a5a3e2624f82ba6c1d2f312bf3fe51a9988936eb71d151f318f5a72c19f27e3fdf65f497e38d5f1ea84bcd5e6a1b1128554c015f3e0ed9f56e9782dff1bac76227bb1fb1909f10d0c48e7bfbf6144a8d80376cc05c48de88a4d06aaaee4633a47b4c83cc69c0e295dab0fea10f032476f9e3139d50296f3502daa70c716a152df11a962866c7a9e3131b69c6663f60e61cee2ec95e9ef4c70aa1382f1a1c66293c67b0040f1ed1e78d74b1057490a73e2f78e8caf7710f3cafd944bf066a9fde1d17b9dc5a5ed7fa28e9b82371d7f8867c49ccde88a986617a4d6b0c",
  "5.36": "02c4a2528062844efbf1d058:1d395c74065c155fd25bf266d9444404:149da722f9b92d12e9e5f1789504473871be235f4fbad2ec1cd821b9dc6d905680d8cc08ba3de3d593aac77b83e61c3f37f8c96bae2f01f978d345ac895c5b3d88d2c42ca9be84bac2e0d671a59d9f5dfa28b77af2252328238e697c9ff7c6a6b0ffd8ef4333c1c0be9e990cf380b00dc4aa654d63a041cc11661d025a76d1bf61dc3aaf5f34782e078ba0cd921bbc123ab59da7851156605c3b374b17e2fd7493b3e6c4500a9f04f06785c7cfd90f3fbc61fc52f57f12412d2b6039e424da85e098a05e2f55a455d2c279625ff64464221f3d407a8569cd1d026ae54f4c9f3028c0548c898a0aceafde05432ae1cf8b54fd40ea7eaab538275269232133f1f2203b6055ab3fed852f0d7f364d5f68fa00c95c8c9ee252d3128b713e5e51d3b5edbcb5748a24fbfed7d8d8828754c3f3efcddbdece9039d74846d0f929ee50c3755e292d848dacb96a07ce7bddd1d7b3b52c6947a492e02eeec3b0a5778bb4d393a6bfbd5aa1d05796c68368d726350f7e81dc957dcb4e58519e65d72ae99f2e6aaae23bdb4ea4",
  "5.37": "f8a8723ab5bf606883f0310c:2d536446c9b72adc345a2ed674a07a8f:c4b4c45b065392f4554a3439ee2e2e16b63a2d3f071717181b447d72c0b3d449fd9da276f6a68c6af6ab2ee996e364bb6221f9ad23712a043f8da647a1955ee6a2325809924789c6ca086996621e57aa9d00b33c94c4d0d4c83e77db66564c4aca9b40c75b1d7399e3a9662f099ba7aa7384f84186ef56a39ec5de208dea564516dcb22a7f8c6242f853af5c0a8cb49c72fc7da09e29f4c47986b0f06765e29a45819d955d08e518f2b19ee81a1b15b812a84da73e145036a9f9cb3c37c45a17b35205dcbbd3a0e5b964fa64548f3498ebfe534d56c64f4ae00976f3f966b826397f7c998ce492ca3a3ad6574d71dc4d55a56a078abfd070a3c3b578a7ec0519415caba28476bde29ccb01a35f83d39263b920b67c968d02ef3d340712830709fe93aff631d4135d5620a66df5f57a3fc2ffd5fcd57b7fe0e9ee2143ef7492ebfd6a960072a94717349e08a8620c442a98e5ba7cf7c4077cbc36"
};
