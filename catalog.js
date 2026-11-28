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
  "1.1": "3d01f84ec57987eebe042628:b78b77b327a7f7b21621508eb1033c73:287c0a2fd84066cbd1d727b12d282765695da160e973d56a59d1dd89f58698bd3a1d0eb870d3865c8a4ea80b3e0aef8ba7d608b5",
  "1.2": "f666497c798f0441899ac663:96400aee06130adacd1aad18c2b0008c:19c2260bf13e4f85d9130accc8a87628fc3a18113425a8a6a79f6a12b3ca7784b2dcf988d7d95672b966b40e74d7d0fcf371ec7a4e8a290a",
  "1.3": "025bfc88f001e65c6f457306:f6a2e6a160c94c5575deec240cc05dea:1daade61c2ec5e9a1aec6cce83f167f88097a539efe3167978204427f939793bba4b0e69bd3d090e6adf1e83ad909ada9ba728712c5158a85d",
  "1.4": "b8d6e676aa6adc0a83b065ed:3d47e5ae2cbf399e794da7f2d93d5787:be95feb2e03a5ec778a250808c05153944ea4941eb234f843c39c8ecd458c52b4a476579b71bedc5c8ee0884ea252889bdf269318f",
  "1.5": "77737f0749196b4a8228342b:f12414c8153dc25dccb22b2204dd4d8a:24083610d1afef4d64ef5aa9566df27b1f1afe36b1a8e71140098e6b3dd705b523e89043da301e9235dc1382e0501b89c79e8c26190451e5bdb5cd421c6cb46b135f3c13f6e6e1cdcd",
  "1.6": "2eac6b5827632b58ffb766ec:0603391ac97fa791aeb663472bbbb62c:f33eaaac98e9724d7dabdc86dd5b62aaa2be33103c70d25863c6bc1440b0f8945d8e62ef5e749a5fee7ce14ec602c238a6a57fef01d3",
  "1.7": "3d599853d17d414406762408:d2393d12cac96dfc3f0ff1a84008709a:ca3a42758a97049bde63629d3f56b18ebf1ec1710fef105bcd99ffcb7d69ac13d191430c70534a8998cc951b23dcc7e9c43061",
  "1.8": "6a837530287c448714015841:13ac41744762e4c44ae1d7133a0beaf6:5f6b0ad6f4b909e62b54bf9dd060154f746385500b5f7ec1c69b076aa2c5af4a8877dfa51544caca4d668104465d1c972b1582",
  "1.9": "13b8eeba497008a3127b6dc9:320df24c09f7925f57417ad3d60af075:72d762e19a562520065346c39d86c450a623358b3675f97e7dc5c01b5e130e39a4cffd8e273472fc087ecec270842aa5364dc2e82b5ea5dce89424a7b4",
  "1.10": "a887c01b118814d235c57aa8:f25c2f031cfb7fda9930835a5b7410ee:b5d93e72439aeca160c257fb90837ce25b177085115b0477fed792a704acf7f752480fe1fdb776fb27d78f10cd2b83cd4b2bc8c854dc21a502a7c853046b",
  "1.11": "ce16328e35d3abaf63cf0b24:81d3cc4b7390ecca1c96b44e9430f139:a1a97cbd916e81abdb1b5ecded5c998a548ab7a8eb1966fe364b4e77f8335b0713c6191706257896cdffd110ef9b7ea2d3bc7d8745db09",
  "1.12": "a2624e35b2ff8868a9ce662f:f5bc7798dced423aacc0bcdcaa1cbbfd:3a9a49315a19a58e859c937a1a47628971df75730d990c71622229144b7f6846e220854a990d5e6028e8a9d7f0db798032853d110cb56c71d0",
  "1.13": "d53b38fc3ee471b33719f505:89546260e0a8272c4c9f7f5d14a85fa4:c264b28cedfebef6730c362f8bffcae7fb37950bc20516f08a3e0b47b540c78495588fb8a20bd85a8486419edea1c7a938a2c699b6c0",
  "1.14": "6452b1bde499cf1e230759e2:7f74c374525a2157a08320825270fe4e:08b77320a656b445784aac7b6f8420fe8d7807300c9d765df61f37b8b90a48c70c4e98a5d091b27e57569fcb87aac1672bdaf4249dceb362c329",
  "1.15": "cbf4b7f3c8030fa7c7b47de8:98af4338c6531642c58cd641373ad955:c354732c0a1bf9ed97bf124c01912bf509209addb322eefbeb7f2d0bbefa7445233e8fe89f40a5aed4662c1933c34033f074dc0d99c38f",
  "1.16": "98ffc9203b6efdf1e1b4861f:e050b0f4b8725427f67adc8720b4ac6b:7bae20abd2ca96800a32a6844ee057c35d55124225efad564346290c8f491cbb0e56003aa150afb697d98ca39fc3dbbd53662fe02e870620edbfe85efda1fda8820df92528edae73e6e69fa8e37c551d0f19",
  "1.17": "659b8740a455c11eb32ecbda:6dd92ced98c532babe67887d2e162878:a121687ba6e3aef7461b553c25fc75ae27c708670960bfbe91a87ac71921c1d11abcc4fa987fa17c7a8c4a65e8e9864bf984a58d0d37c47e0840",
  "1.18": "71ba665cee20bb62bab8abcb:e028319727643967c06c16b2de8d3d6b:5b0e66e5210d8499592499603d4cef735da3e20849bb6e789b432e89c2ff2d7b9bd58882626900bf877ebda4c7358c2bce7328b6d2e5e51055a0f7eda0a51512f197572d2bf2f17105",
  "1.19": "6e55093a24042fe32844d34c:a2934b88a6847195c96d759fb6b8997c:966575a6718a5c6e3c994489d7584ee324cde13a024966ff4b1fcbc2a3e30460e8530caa6c828b910c8d9b23857d597f8aadb4ec6e65ba74c4925cc52a98",
  "1.20": "2cf463fdbb45ffcaa6762a42:bae3ef798fd9d98a077994b820886b59:4314a69fe809646e9b8555b4481a0ccd2807463c8b7373c53e24f01d35419e5541d9308c7394677bc53bc6b8008b2581c0093949096f024c694732a8a1b2f82b1bb1408fafc64d5a46010f972f72",
  "1.21": "30854597d01bc17b7a2ae810:8e7255af54a2cf7da7e9f9fbdd750c8f:4b037385d4a7f2454151a71f923c5eab56a74bc878391f7069369262858611d164f84e9ac0a0fc83525af3a8e0906a4215c39264ccbe2cb076c4c01cc66e52",
  "1.22": "23f7deef0234a0ac28b6b4a6:cc0674a7b2c4c8032056d624f6bfa446:f2193eafaa86e0a2109fa139485d5cc51fae088db59219a50051f0c51b680a55df5a1e5681fe3d1ff0bef3b8dad5a1870f15bdd23efc90e6dd2737b3",
  "1.23": "981445e0601ec6d872e50d16:0ae53693c69b61664216a8379fbe6666:e87b3fd15157745265c30437a55eeb3ca71a60d45993275744d96af77c984e2d1398ffe4e0b0d8b0a4b5f72f07540e8116f829359f44ea5b7981a3524f7e97",
  "1.24": "314d4adb56ab55460d4acc4f:6ba89e2d52ad847782b3cb896fd82ea0:6533fbb989756ffc5e27f2b456854c49a36aa60fcc782392108b9723834bcf024b165cba3ee9e8d58f27e11c528247af6e022c469d8c07aaad3724e80ed5",
  "1.25": "47a042ad55ae220c63882aec:88a2779c398c30e682266f20cee022b7:1bba5ce85b6a397f4440318211588585469900d874c0ce3c4c42fc4fb95841950d6ffae029cac976076823acec32ca06d69227f4384782a1f1a31d05ae",
  "1.26": "660d6b72b0ced07ccae46fab:7d9c0a63faab43d2dfacede3137903ac:3b46dcad40863fc0735fd6df18be95f21f69965900066ad06e693c3e303a169f10b035e184709c6cd2d77ba8d20d34f93dc7",
  "1.27": "de168634742dd9b9adb24c88:86edbef548950d4b864fe68feff15f58:a9328066b78b05d1df681d786f8353b10989a99a2c7438a1dafc4a98cefa1c477d5dda2a5260bbe57bfac7acb2cb38d35fc4e4c9a964dd7e0860",
  "1.28": "826d2a30399aa0131332622c:756e6a81862125c5fb25e45f1d4ed2b7:88500ca6e643f02235d132c3a925ed618aec31cf7149fc63fd8eb0dd6efc6e435ba3f71aa67fdb555b2237bfa3bb8b749f56547019c2cfa4c81dcad198af",
  "1.29": "0ed1f2c4f9cfa54a5b692018:8dd91d5d1233b2f002f4c113ac8d3c60:4eebd6518167d32992ee635d9b7cc12d75cf88c4db78a04576910d07bcd10f1c29b1556a8fb0c89f5ceab055060b4c620c3d1b2e5fdee471d8dadc84",
  "1.30": "03bb39b52cd5ba7c17d09da4:4bca1f76970c9333991e54fa6d13be06:6d8ffd1ee0268fa9ad4c50e3667fe21462f148ca4e573de04a48146c5927a5f5afd2c622b2fd256ca6f892b4ff181b1c",
  "2.1": "844c8406469a30dfad5ec504:e352f539c315e814b0432e47c647db3b:e726ab7b6edda580be8271b24e66e6f8c35f65fc607a9941a299726e8e8c71420f82594690a21cc5144337c18a47624da079d400bca71a7c4557ec9b6fae9e8dd03a68a7274f3ed00c153f9c4725",
  "2.2": "3eefd02b280ebe0cc90086f4:80da32310777a347b0fefa49dcec91c3:f0c4cd729455fa7096b21e96ebc691e7af658a93e35832acdd7e54b6d929d2a064ec8239a8fcde2cde621a583138c2bdf4f134b250307f08b17e2f1bc4d133040164",
  "2.3": "e4c15bacb469156d625689cd:d5c7ac3b10c5b52af63002afa97fcf9b:73e64682a7d4ab68de67dc2d5100e7465c8656c2dfc652202480f5a02b019977419751a3b0b7ee7667b423acf05b2e74971d4c993c675104c5ecd5cf6eaba82b30bc",
  "2.4": "783f988820ecb08855d607b3:b6456bda6a29ea5a7429d4d40ce92703:b0efe8fe5750007b67fc184741b8d7a15d0749279894ce15043d978662070d4097c17804146bbb4c4b1114c30b62d7f1ba21463ce24984bba8f6f0603608257d4e3d2ce4b74f0ed814131d7abbc1cdb23949e18097",
  "2.5": "d44fc130b5726e1ef0df8da7:88cd00ca1fb10a2ceb1edef2f58cc498:f35dff1ca2090b03085b5e786e63929cad21c2949f564bb4ff967ccc243da08546162315972d6d3277c298c6939e0c3cd4c670df",
  "2.6": "2d2854017a8ca53b285e4a00:18e5f6f7e56641534400dd836ce5774b:d8e4eb30007e58fbca5394c340a0869f04ba24edcc087c3ab3b8345cb8ea7a5ce9768ae306080995b29b94c44ce7488255113f79",
  "2.7": "d79439e88a6dbe451796a084:8e7ce8c59820fcf1089fd52ebd2f6368:27b4e8abfcb916dc6d48ae31877b69b9d33a0fe1095d4dc797fe86d863b1c02017839a8e24cc0b128a4becf555d67d219e73507b7e050624bbad91",
  "2.8": "c64afb962e8aa46d3b4c03dd:974839ec0bb6124e9fb76271a4992dd7:ebf3d39cfce805d977c2de9797ae4522b46fcb9dde50f5e0177cee1c7c4c1a30b7d3681655a054c089d55eb26010bf067efa056a65e613bc6aa1970e59",
  "2.9": "ffce15c4fd627d6e99c389d7:7db0d803d18db77384a6ef61748b132e:b09ac4a86b04766cdd87b8efed879e439540fafec29315de7ebe34423296d22717e2e2c643b58113a2b779d56b",
  "2.10": "e557553951953ec90adc4be3:9b19f1dc11beceec9c8e7d5190f170a9:22374a5e3bb1e3072fad2bd67c913660aea47f2b8c2553b4ef949a3be77ba02278d0e9cdd641efda9fed62d22f8b9e3badc2f716",
  "2.11": "e1b2723818904d2b85991fd5:8c05bd98227a2baf4bfd9a5dca10903b:2db18f02ccbbd43006cadc822000882668ea7f965bc2458fc4f529ba09514b67010019dca20e21a88b8b63f34eca4fad01c3767d128f5bd8009ae2",
  "2.12": "b8013c246450c28f27f89307:b3098f62dd90f2df41116e8c6c2a5916:0a3c76be284592951cad7b03edd640aa51ac491b5bf51fcacfd7896602ea10bbca97d6e8adeb2ffe7b8d0ed42bb57925047a6b75beaa6519cc6758ad",
  "2.13": "9b2b37e86d254d9b2fdf52c7:35944e0031fed769273ff9cc89ec4f94:34db19e65eac6efbd1051ba65d1ad079f8dc9458c0e09b99bd94d7972c4e94d9268ffc5cfbb6ae4542a78f41e0381e9d62961765ec4c6e82",
  "2.14": "0da32976ec2694e7c0051eac:a66866c3328c1340d2fdcf9805d5a2e6:554b9c07adb5c1ee4a672eda91bda49aa7f03c938773a96f4ef01c735a8a26341421a67a13e06d498f4072aae0f4aded51cb7fe36d511e30d277",
  "2.15": "c412ceaee228a000cd75b27e:afcf5adf4b1ff5140ae3fc4d3baf1eb9:cbfb32640b3f9dea965acd9b5b7f0cba2016d7a6eea2970b0c8894e6992248d9e1d5e356cf61d3f35ed40b1fac8ad63242b64567e0b26e304f94eb2f3e20f208e52907ed4d56ba6ceecb79bcc976f33e",
  "2.16": "5b81c15bcb47f2364a97160b:1057cc21dd57cfa53a6d7a8c30059afb:d9a1206a69a6f9172544b752993474bbed4cf6aa7d83d59058df7740f4eceb1ef3f9fc8eb253274572794f98133aed7f1b8a9b2ccc1953c9cc314bee7afc99fcbf0ecb706902cc2b07c073b00fa0",
  "2.17": "18f0f2547627dd2e81b5fc5d:93bbb1573ec4be1fecb23ce67393e6cd:254d2f58090bb458b2dc89d90c66aa5840a4f07d5ae0d17e4c9e5a223a5cd6fc3b4296d3e521b9b5f2bc9030cf5682289dd783a4162533cd3768fea527c9ec6b122f1d93068783e3134b66d093aa25bd4f9d41",
  "2.18": "7d8dc310264030d0bde52078:2afaf942822bcb3fe0d7d34da9a92d98:3286cfc16814608e403f60067fdd7d43fe57f21f1f12a0cbd4ac9327162fbcf548016a9d0eb05d7b7b44de97b190ff5177",
  "2.19": "d94a9de20e5f0d6f569ffbb6:05e9bc14758e2ffadcf292c30fcffd8c:382f5598ce2e38e5bf3eb1505586a076d44d75758f49107618e21c26e3dbc6899f948a4247fafe3fcd30629653244a991c848b227820c43a",
  "2.20": "0286f50862438b46892afdae:f1b8ac3d5e0617690e73e829b3f9ef40:a76fc845789fada06ca9b38ea0949d60edebc479f8b0a04b21b5c004ee60a334b9487e99a09d00c496502271f7411ad2c99a34da927f31f3b347cadb3deda72f925375d9ae",
  "2.21": "f67e97a47bea07c7b68faf29:bfb7e5e998e2f58519b5e6ae8adb19af:05336d7fa30709003330fd5ae44ad8a28e4fb8d2aed96009a9161a50b779d70ecac80f7f8580b075c5d37f7884a64e238eb46d1150505f6d",
  "2.22": "8dd442a0e8cab5e3022b98c6:60559dfc4d0192c9be3860abe29a3af0:5296eb696cbbbd71f31ec3d6b6b534c1137d3ae68535dfc6e2e0207efa03f12d6e3e49368ea48905aa0eeba9354e6f6b5a91361d5ba7ac5e",
  "2.23": "876d2b12e751954f70160e10:8431f48d7cf5e36bfb30c5376d23115b:a6d98f519a0194f439b7e201f9fa9b870fda24a7e6e660047d4c4b44fc90cb522ddf21323e8169136074b65ad59efc21057b6ec5ac28",
  "2.24": "bea7def0a932ae71574077e1:83d6ddd1fa8272d9b8393a9a34fa7fcb:b8877d2e4e90f31f088c3578da609c6921f698cd69e8567c63651f3ec9933f908cab5a97bb1c68411bf0e2af0b9f5be82c930d154d97f62f",
  "2.25": "49a9ec72963e389a9da35dba:98193906a46dfef669449b96225025e0:020c8940c567e7d49e622d5f0b0a3b1bd0e2973a7d22ecb1a7e1334f0d59e449d2cfb29f40c19f0c53cd874bc3915507956db1bb",
  "2.26": "68a713fe905e50471bd73a31:359fed33b93b1738cf61f45eb07c505c:6542d10f6f05495868ad11c11ad995ad30d09c2ce565dd2d11c93650e5f59c2529a1426fbed2c192b1d26985dd5a2835b75c85dab997a2cc7886d929e36555f7486c910c051fa02215d8",
  "2.27": "ccbfe38167d488dee20a5792:5daa7a34e44f1bb28914dda0dece43d0:04ac98646bccceedf812a386df1076c901c1451678d9550c93e5058d6588cca1d346c8135a489139048b17ccc871b52e3a68f131cc",
  "2.28": "2ac4a9d1778432b8ae8b242a:41f8aa46060d8dd2abca22e5e3d22b20:2bc19db6692212a6dc473442ac433002fad3c325385ace02019dc054354e4263d0501ab5defdc456ed32923bc996b6f24f9aa5ceec34c031fed7a4821ef0ecf7cab20e4e",
  "2.29": "59f3295adb983bba97d39abd:15199bc3c40b847c7c17f65d1a9c83c4:7f60e9f91bd5e7657d2848579714b26433a1320a106722b3bdeb5a03d0f6c9f4c003101d9b17d8894491ae846f95208a941ab189",
  "2.30": "56ba1adac338f7de2ad3503d:42d690adb3c17b7c324ba2fbf518809c:9fc6d8175c7415e322f5a986725b79b08a4f7329b4770b4a2914d7f399502763a2801fd024df0bd894488a15552d3950a6",
  "3.1": "f50931442ac3fbcb9ed55292:dd5d1e488b4905d3edde50d7bd4afade:1f3aed4a570d5dd3ccbaf023c1899b38150de3174b4c065288b48af812e8fd70d8f8ac8cc84ce237c8df55517b1bfba67d33c0176d709f6c6568fd9a",
  "3.2": "bd287a1519b36a0f097c9568:9efdeb73ade3bf928d5d0af069cc9584:1ae06acc165693f73513dfec3fcd43877dfd0849b6fe8d2349e52a62174944537e0e2195dce3d22aea12c7fbd1facb4d1491a6a970ed1a07bd733cd9e30c763e319ff4ebf52319efa406aa16a05c",
  "3.3": "0984dc741aa5387d8490386d:6df89d944f7f2c806b5e6d7e5540544b:16162e88faade17055104be5cb8c538de31e380c14f98e9afdd8777d07dfad144db45b1003c989d4cf5a538b8af9ea748e79f17cfab74ce94197",
  "3.4": "b753d7373c4a0bfc9ecfeac3:872ad8d51c8916bbd7792aecf4b00c7d:2d55bf775b3b2379986c284c3c3715ef115dd7d53923588fbf299135cd2af6b25304e29ab3225a8d5e674d16a808a10f4e081d2c9f24af98b8937ac39546bbcdf1d9de638cbc85fe",
  "3.5": "bb4628bcf129b57a6529e098:c851b6eeb71e20e79a4a18dd2365a880:d9f98ee61a4848d286628a91afaae1b4e9c7117d4a457dff796808198c1d2412fd9e5c151e4b6537db8c2da9f6c6c14be3fa0a8024c29649eceb90a52855d275a6",
  "3.6": "f09b9e5142d49ae5d0bd4eb9:7f7d74c5f880d67e474512f32218ce24:5cc7a37dfdfbf3f69c768ac8ebcbe965a97ba876f186ae10c6508aa83d37fa67b2407e95dfc1720be18a2d511319b149e6c7a181d4ee1328ea165efd4b34bfab022cb6e6b8",
  "3.7": "3c4be12fb3747cb3d5e1326d:9dd4a7a212aeb8fffda978e5a805253b:13ffc54a4348b6439dafbf230755b100c8943735d495722a7b98726ce056dd582378501c901e5a535844a26c165789d78bc0159f03ee43bd29503aa7edeba5b87e038b8da2dc63baf7d6c3",
  "3.8": "e150fd014cc77f1e3f716b3a:608e451d23832209e6c8b39f1df436b7:1d229c82dfdf1a21bf60bdc0efe2b62e312cd1430ffc7eb24ae383cf9f5a6d59e1b66bb5f69b4894c8a1766049462f22f2318cb7220798aec7",
  "3.9": "6eaee1b18d72713bbf45a3f5:3e0ab09e854dad4a325001e455ae657e:ca7173a50fff58b2b451da21791d584231dd81381ade8d8fd4dc54cb74b23cbd8a9f882ae6e28bcd24b0b5676bb9e533ecac43e25ad28af8010b",
  "3.10": "8ef29eef3eb46d0b187f74c0:975af452d3857cc89fed51add641bb58:e4c26b260359117db84855df17796c43fbf74a6b2a131283514e6c6675cbf2c664b428122df0fd8cd59c53baa399255e04f5b3f9af7727ae411bfc728b934febafe686e5575e17c98f912c4e2e01264f",
  "3.11": "1b90f0074124aabf73ca7d08:d10725c32b5afd3ab7fb14988078f7b9:1bdbe28634b0f4001dcadc9656dda51a28aa4f6ab60eb414d8802546447a21dc4b94a69e5d071e497247c8afd0f4f99e7a7e51751a914373ddd1082597771b2e9770bad2d44b1473af76291a3724cf",
  "3.12": "26358d06f5e3f3d3191d67a6:fc9514cb7614eec743633c37e450d35f:fc52ddd22626d8460ab40056052871c565c3959fe2652cd3ba677fa4bdba8f26cd84475fa2449cb228d3af23a3257e283856233a491b04dda04a0b470ba2afe6a2c43eb6f23ec34afc8631a3",
  "3.13": "2c42593b3535a68ea03e2cb7:075f5f9c7aedfca16584ff43ad3cbd0c:be6b97d720cba3bc9dbe30f62d65efe641a006a760ec2b30bc955b87ea794d9f41bd3d93d5658ce6fe6baf85d3b59cfdba948fd7f75eee",
  "3.14": "cd980186a11dae11a637abd1:549803fc3f800a997a1dfbdb843bff9e:7c83f1f561eb60f0758b9ef1e140176673799814bc7a764e47b62436e92aa1be524549b18423ff12c4d9cb40f1179712647425fd2b4bb5b3141f",
  "3.15": "0bfc79739d5d47b61bf5411d:f531a72021f903546c6084018985ba8e:55600f6f476a6cc8ac4cbffc640ab5708ff8b28567ac0759bcbfcaa4f66d5bb7f804896664eddf6c0e1d829c767e41e78eaba9c452b2bffc855c",
  "3.16": "bd366d5f7c8db3b51b9099b7:32c6ee882b0d1ab6c54be8ca9d373f01:05c5f1c374319a765cc3f0a7e09d56e9a4ac395720e9794f81c6ffd3fcef9260ab88548dd7bb7fda66db172766ecc97f",
  "3.17": "376acf1d003ef5d1b7895481:958ce81c097e53c68583dd893adb5064:873c23af3735379272f116c088bf7b79ddf21b6c22af2f22c1e2488fe4515dc3f8f401ca51e5249d9ff72698d1999b8e883cf3b5b3b5",
  "3.18": "c6bab071c651e61b6e9b481f:51d95fec1de8e2955d04fdc392f701e0:2419edb257ba886a8a160cb3b830ce59fc7c76e78eeb683b1f3e67d38ab5b556203b5ea6043f465a6736c9cbe3bae15aa309e3",
  "3.19": "fbab6e4788ac163d140c000e:1dac30a61c4fee0310754075ea3e53c5:a99b7547c8c6d6e561edc0d8c078bfd404fee4fe63db04b69a206109bc8c2843fe278d31088c883d2143af2205b84669d871f05dbb07d104fee85b862b5e3bad51f6c880",
  "3.20": "bd470724e748fdca6476bbbf:5c0e4406726ec57a9d1eff66139d5f4e:ef85ee0f63d89a3bb37a3c72e668da288bcd5db28a3eb55c8275129def96132dd418860ac057a4f14b14746e4b08b4bdecb7d68eae5f2ce042",
  "3.21": "614bd8c954ce731b6b15213b:a049d89a7364a1204d9e74c95168c7d5:9eab0acdd2f07307275931d51a820d237401b59865c8fbe473269b121f9dbd61e9ebbadb8589c869c5c85b8ba19c011f",
  "3.22": "6c1e4dd4f2ee600a841643bd:40318d5fe7f0fb77af033f76c852899a:dc921f1cc5cc99cf1a7a2174f64978c175afc0f4b7b99b680cfe5de4433c5e88a87edb66a0239e920d856a5817803bd0a6447b94b2",
  "3.23": "04949897ad84c4784889dec8:090d981aa45c9ea99b1776fa1f1fc874:9ec816cfd658e2fc079ac71c19a6ecf8e9b2f3c9da2547655012cec593ee82c6dafd011086a143c3fd12799db8e4f64dc4b3b3f313",
  "3.24": "166b91cc493e9a8cebf1d40a:5e816be45ba07f4d1f57443db8c84599:5c57ccfa92ca900b6c16ed5120b363a38228f977b6b682f9093511e294fa9218e17a223072f91e17935441560c870011ca60d430bab6230d",
  "3.25": "adf9df982d2c0e3e30021fe3:78f7f9d6c4f3708e0822c031a9e4ef48:44c4b388896d647370db41367fc9ca880816b407e3166c4752ab11c3ef4c208a0f6655345e882f093a32e930014c56aacff37f41d89bc2",
  "3.26": "b1f6470f9e4c912cd68357eb:3b6a31e582a4b4c563e571fbae7a78ca:f4237e1039902a412632912c070583d0ade9d39fd8c0adc2191d20358ff80681225cc49d22f95aed8fd4a9c41edabc73d5148f850c32863eef5098bdafe10153",
  "3.27": "bb70d8c998de0b5dde1bfb49:e1251b20f2d07c947d647d37707b2a69:f0837a1faac7ec878afe73120958a6c68c406baf881c4e94d7813c71def446c74879eee304db7cda3140d63ac3e317ab4dba8de403b2f436fe",
  "3.28": "ff86fff764b001739e2298ab:d69f9ef353d53af34443848f398d4f88:245acd5fce034cb73016a52b78b3d966b4e4f1a58b125a6ba905515798bb05bdbd481b8a2743da1a1c4237aaa86297186d7c116d",
  "3.29": "6f2628f28b6586b33079fe25:838fb3345415697a0b152bca433c9558:8bc0cf416bdec40fb990ce869f0722fdc01e99f3651bfc19441f52950a381e3b7eb5eef79b607b0a4eb3e057278303fcf9f8d26b4f6da98a",
  "3.30": "ad77afdae36c82bd973e0e60:69f83a11e56b772ae6fedb3988ffa4ab:2202b142f38c6c5d5f9c625f4cd478c30f7685576baa6229fbdcb903792afbfa832d45257cf041fe1d8ece8711fc4c338b88244772eec16805c2b8582a",
  "3.31": "bbc11c725d8ecbee08d27976:5cc549fc571db1b35412a7fb1c0ac358:2e56989e2a5820f390df4882b801333f0d06f79414ec3f93f848c55b7b69dd4ae91129c7e45923c2c3343a00f349763b7bf5d173b9cdb3646aeb51",
  "3.32": "573dd6c725e5ff5145d68acf:716e75bbec7add8d193758551157de70:be47cb0b85933828e35e0ef031a7a2e977be6db3ffa117043c03ac29d957018eb7c34f7cc4c4280540a1d04736823b9107a2eda3fadf7cb46aa700ba435a6dab61feaf9045ce66ce1bad2077d71297dbfcd3bebf",
  "4.1": "f86f4bd8b62ba311350f013e:12f2dd1de0ef75f6beb316d4f8dcdea1:91d7a02bc29bb63242a339d620d262dbacf3319dce67bde08cb5a1161c7300af57d0cd0c578bec1525cd0d97e08fb05064666c2e5100e2f2f416753a901d0564de341b045f58f977d3176bf827253d411ee74893c1254cf46dd545fccde6df4e2bfcccf09c6abb92b5c681e14090d47c7bce8b5af7b3ec6c339aff21149aabb286d97d3bd43a003a9c83c5daa55ef3cff4aaa5fddfc50675f602c4e1704c242cdf6816ac1bf2830956d47cecadf0055b143952961fd621a25f241d7e3225fa2cecfb983d47831ac31d6cc3bb0ff5515c138f7ee8e18a2498c026feaec6518186aad6bb6928152b83e81dd0036c867a58644272a89ea84ed330c338abe1d61d44bf0dcf5bd8326313ad28869a3620d623c06c4ac9ae84920b",
  "4.2": "6503444c35f3d3013715e514:97aac87d0a9247018fe916f65bcfc794:b3e9549ef27b19738d43a10c95b3876ce862926217a7e0b8135e6c5683b21d87a8fd6529c8c8c3ba33103b05bd2ab168d5ec8eba75a82f1b73dd32860121097df91b4123b817acffc5846a72ef38cf2134559175cd5a47931086354f18e0809350333929758bb6b01d4f24d185ac1a8f59bbe3703d0d579c9523a613659986e26ac0848ef75473f487975824037ea8bad95111b720cdcccb9959f6b872dbb96c03069e566eb3521f233305b9b93cb01968e3bb870a35492bf69618e7e0162489a3a06350490bee50c33c728ff228680b023a525edf2e28348e7f7b96ac35efa7358e31c5720e7f5d7d2221d3d01ec02217f6e06526c90202c112ff7d7427435a8425fbb080edef1ff6850b6b654ecc7e1474630a2aabb1db00e3fc55e614f4b2a81430021dce176098b10d32fbf227d4b41ac4f2e0770f4b988b9033050fed104e",
  "4.3": "dc0f070746b7a8fbc79cedf8:511c0d08a8c41d877e892e6ec1a1ff2b:5e871966349574d26b39acdac46afd7f167df43d44ce90a554c2c448c3fd62ea09bd2933ed709c22de16e95d468bc03e0ab32424f99932fb3debb395c980fbd45e2f9b6d42a31067f72b13fec941d8d9d6ae7453467a64d482e5e4a0659e6555313b3bd4ccf203f20f33df7694719d81ef2bf375418e68551fa83c7a7dd988801415e9757604d3a483d96a913a3b4e294e5f15200751a30877c7eae36fe032a0c61fe42ca7fd758764aa041aab9543bdd6b21a69e321ca76cafb0f8db5729984fe864741235b7fcb052f22bdadf651e68e0f33a6bcb6e393d3c4325020f6ab1bacf92e1d3cbabb7b6e1dea82503ba993fe9e2461517c1f527ef2e54dfdcc2c1f1cd5f0feb96a21592e7a8130730deadb5861c4f2efbaf85c9207d0acde0b711608866bca307e4c463f1b1e7ab63e90e460a8af9c4f19950548db252c067fbe7395257ae02d0b11365cb9360d4ffb53b56342c6f61711efedba34fe06b12eb73a1cf95c03a310c056cd2dca3ac5231489412697a6a341ead496a1394f60ace614e49287e93d32b6caa4eb0f23d852aeffabfe7fae59dbd4e37be0443978880c0f6bfa90b60847b090f1f8d920a3a1275f6f455c017e3ad6b37f5c10e74cc154093b3950b79f6f0c03835498aec1c78106d561c1ef49a137603588a7853b5aa17fe7a019d76ee223bce8d95ee863f6475bf07b0c0a4aec0bfd9016974a54914d8d8cd045b51d7587ec78b276f0d9a557090836425e88de04059c19bf970e4072c67e24cc8ab545c1bdb33628ef913c97f4b22bc14ec01dbc791f38bc6c8da460",
  "4.4": "a3f9f434bcbf704df007191c:476218c8ca37f8b05dad725bf3504b4e:f9b17687fa0f2b04dbf7955186ab8f4680ccf57ca8713d16741abac4af6c8b826ca00f6f34fb9e8afdf6758afa82585152ab2c9048a4699106d0166bea73cd38b2a1c94d7dc4b2196b505ba69dd321e1799779ffe55ba16482edf311fa1583fdde6ca0e8d06a55e49094aaf3585dc5af83f0e56b71a66beae9bea8187cf55a8274bade96a3c82388940dd10a78be66d246f1bd78563a377fa0b7624bd1659d92cc121dc2a3606cf775f5d48a41d1dbd6df067060b7c624615d087da3367eaab0fba86965e64fa4940880e9405705f94c7ce603b4b6c875ef388024221f3b9cf33857a2d4b521b377a4b568c7f528baa9d1f9c28b6162bf06234e8d9a069f5e9f3d285d02a63f43e0aafdee44f34f8cab768acff03646f4ce20ae9b0d9649d3252f7467d617861fdb0d8e694ef8d754b6368be3f897eacce3e3352ba86a116f83a4c6527103c89b48aea9947436e3a0f9526e2f558751c767ea2dcabd0434db4b3676ef2f8ff05f19433bbf5c8ab811ee538db38ff61c3488fda5c586f8e05d173fc55d0eafe4b58bd538",
  "4.5": "d193c0dee790357011306f8a:bca8107b499e98da4dfae414c068121a:c6bdeb00dfeee9f098aa37c9ba63da61c2815637a367a6576efcbfcf4b902d5fbb0644ef1f8136ffadeb0ef82236aaa26c904e9a977acdd7b8baac6c55a113ab5e330dc7ca55267f9acda18bd60cf2fb831c489d81e44da5c78d27c653cc7643081219800115f0eb4dd63239d275a0935c4322a51e8920c287994406770d0830f9642d6f2e55ca5dc3129dbaa0a15295e20469265e7846804f0e5b567c7b28e39808b1596533ee43446ebb46dc4280f9c82b7eccbdf1b8dec1858ab0f05cd2ca975a320c7226bdf67ae108ccf4f35c412833653c670a054688d14a9eeed9741e5a7565e0ffb2c20a5649e9505fbf72ffe36630492b63f2029b0433f4f7b0fa554c53afeeca7d35aa4d53278c2123217d4289915206a845587d",
  "4.6": "92ab31c7c3014910e99aa9b2:969a5661577c02531f854dee2da91662:0409961c2ae742aa89f9d8e12c4f68a1a03c863aeeccf4371d7a6eac4f5fcae7ea5d78408f772af49747027917ad25a2cdebf1f7442bf141fe2233aa94e2beb6d67757dd3c52ba290543e6e2841fa40513fea9454fcefe9d80d9f708dd2b0010b8d4875c69adf890e2c6594393011f7e525f5fd4118e2376c482e3bbc953db708ec0d1c1b4bad0ee11368900f23b4f67bdece5d62cfffeb551b2b97f978e1fc3ac50c289cb1003e259f41f379afa51c0857528bbd35a9d57f1bdde9c2a8a770a22143659f97a9103094901f38a4fbd0f73ec41c723ae57c704987550b88bfbabcd11bb5ad9ec5b4acae15c1699034dfe52cdaaa163e7cee076bbeb5f0f9af09a6ebd",
  "4.7": "3b7bafe3253bc452cb9fd6f5:77e468ef07ac7141022a46f9e30f20ac:aac8193e88a7f6b386639c026c0d8e4f40e86a77d464e74b52494d705ab8161d50bf6170d18372644a20cd837b3e4ea78e60ab1d4b0b3fdcc28b120123aa003532500f5a1e87672dca4e2067934d57fd9454c1fcda5725a0f201182e69924762d344cba344e843f9259a82c7a0c032be4f545251086f201cfb0d20295c6026ea6cf1a05219add092604d875d3a64821fa855a8e1a8fe8423f2d33b72c65108053d8c9da0f45880ef95727543dfe66a90a05911c17df296f9fafc3b6fff88061a239b1072240895f5094252de655543ab419fc1c02627f26c237effcd406ce2b41a43ff026fcac8c68639ca1b593a8cff3b3956500374eb2eef97f432140e7dd448331ba24fd7b0b549e12a7c35b6f345f99304199342ccca2af85ebd6b57518a09b3f9fe6ee07d084eff99341d944e4ed2067a4a0d4ef0f3b7e680d393fe8cfee9f5a6645795a33aa8258f49d194a001",
  "4.8": "927a1869d80d3f548d2b1086:870bf48d4bda8fc384113e53eadbb5dc:f55b81f19ce417d870b18b4b7fe9390eb91377a9019c3f433504f1f65932a5521f5bb060a3eea0fe11ddacb02199adc7661e652885c7ca3ac08a4a6aa42e08451ac0040b2046d59400667093c3b85d74cfefea149f80d609ec9c116e677e3ceb4deef8b1760118e28334510723717539d34b289b71dadf3a1d590c12e27c6888ac806707ed799eee0e2c764bffee55d83d05575ca711f7f043abd349a20987d951f288df69791feb969ed4030054ae0b24b02416222642df59470ffb97e051c8e7b35fa778821ee16a93db9249057bf73234c6e58d75c31d358cbfb8fd676d2d4e333b37d1b95b31c843fef0c866b6f3cf5f2ac329346418a68c4d5bebf97e8278048c67651d3fa1f3d1845db5c7f71f8b4daa1beebfc1370f41c440348fc38431aeb34225363801c2974cc7847ede4f9646e65d2b7292450d703e3efd990863e24f1295eadd1db64e5e3f880e",
  "4.9": "c8613dc605194c54fb6bed31:39ca4146a2a5fcf17add43f4372ae5a7:b4c2ffe28127bbb09ee67c7b08716c36ef994e44058604d0db104b7383da578aa091565d3e76551737527250bbdd6742ac43014c75395140f283804d8cec5df0dd23cb0670f477e09b4abe79dd562225c4a33795a15c84e85338da6315d94f693b35b3bbc7e96ac3348bf72bad1603788788f80a050e9e8a985d62098acd485d741c4e06a1014d4de81c230d468409943a76f311d5e8d6cfce90e815d00ca2631199ad73580be7197305c184557ddd94321541f18d01ff244b0ba5ebce6c7580c86a6921c09a27f574e489ff887de129ba98fb654edf20b3b54986b7455108e71428cb0c716b5ea51b4ac7b8a0e17fe201cc70f359b434768426759f00bc0a50df",
  "4.10": "42dda60ef22a479906ab277b:a4c51039ec07a72562347df467245c43:531c0fcc50dfb161516d2a7d86dbeb4025916cf6f15d91bdb2d4d222e2689ace13c9fb50d47763f9f6ab5adb2f2ce39067bcb4b16b88ca8bf8580e56b10d1b6099ccd24e7cd4b08a4d4cd88ba4c3a26eaef7eb1a89c7f369fbdce47d21554179d3c725349e6a73e303ba1e2dd274cc18f39c46f2a8d838362bac144c8b3bad7d709bd0933a2e02fb544387e1be6d4e5077ad115e4044ccba3d9e2e1cf17ce3c2cebfce08ac49746f0d65cd2c3692e15a06fe183294a511fb67dee66f704493b8f67fa2139ae29a1a48504881578e5429fd3a61a8c198f6f9e8b1c8cadd2fd2be028275c4da5857c78435bdb302a96d038b8007",
  "4.11": "80e457816ecd0b6889428e16:223f0c237d8a727400a750221b3d1ab0:a4366790f37cea7d4e57c6da376fc9a07c80731e9e67972a6d85d0687a43239e0bc4f404218bed0355bbbd3cc64cc076a09fa9c501566d71eb7bba2467c96128b91bb6e1287bc035192462f5b104a4fba2be3d76a582208c714ee2aa100e2906f1120770bb61a165a8af751c4f2b2178688ef91c9d97455f191bfcb3ea49037fb01f1cb5b4c802c424b875013d42660b132515d0a1d9cc85a45608f7e61a95739795400172392d713ff215116fada7c6732788ca6887960f6261d7aa2c13b0c0edc71a6dceed0a0140bdedbc8fd7c460e0598ca0c4f0c5610bcd18097e6be4e769d5eff8ceab55c912f3b34f4ce997b50461f3b27867ff7f082d09c1b1bfca48eac78208e3ea71e8aac12b02984b7e597620d87d678f97b2e7dba4879dad1f83e93fa6bdb70e3a5fcf26c88d41ec88c5b0dfa99a21fa6b39e08f97efc483fd6103ab2f8302d2dad8d101df5e4966dd531aa1e6f614b3707e1598f2555f7b5fbd5c737c6d10a490779572b75d78cd799039c5a95139488c5dd34755ac5f958d9c7b6aa114b1e779bf46d5c4a636273b8640654cd7c172267dbc37b154b613a09a8f2f2b290fc14dc7142cdc31819a85afd551de21a566f1fb9bd316e8be4db9c161f5e8c2ca6ba135ad1b71c78077121410f3584dc71d98351c1d4ec2c713e65a6248f3dd88498438256a4139917510e13eaf6716a6a1e0348a5ba10611012eec2547ce9fca68172c584ef70a7606f0146894d6f97d213356054440786946f576bcf2ae2f3e7ef1c6a972c31feac99275286e55f05e66e9ee300217df55a5b4e4981fbaaead0b5879fbba451bd2d74014600098a46c",
  "4.12": "80def7eff158d66e304ad624:ebecbc2c4e019dd15a87beeca8e88f6a:f24f2b3cb605d5cb9f43d6277c5b4c14dd002cf0fe0f288d5d8f18ee39ac84f3a408377bc9796c2750d51876d6ae644d7cfd214d6080b4c160321ae1a393ab996f76ef2266e49d7fc923040b1d0ebad628cc9777858cca1b23c5585fde6fb5309ab1f92161834bb3b62638d59f20c454c8dcc32fd9d3d0ec15823f0953f935fb5fa9518c36b9f9d3e3b4383ea380fe0d6b263ad33e9c3ccd0187695e42eb895cfb4231a09ea56c714c6c106eba8d0d94cfc7aae1036e11179a1c690d6549ea56c42dee8ca77193b4b6d2dd6ffa203a7eaab0dace9ba57d5ed8a69c47a92c2e7c0b3b3fcc0c5711b02826c3c37fe21ec68fb39585cf32e873da37da8e4fdf17937960158371c1f3049e4ff807221197d1994e4d6325bcdb53e5dd0cd8df469184e70aedde6abed098063f7f6fd2296337a60688c77e73356cf5c5211aed0082f8286ae4b29788d0c89bb25a4b6a9fa1736c8c9db9a163fa96a9b2fe745c2c5d9dc209cf4a0ed09b36037beb1d6012a8555e9379c593f4bfb67a4f5f6fbd3d0a5fc64b66dd92057379bcfef83821d1c469a7bbcafc3a276546c5e504019fd31e1f7832bb22e4fabd990fe9cf56317b1083d774772f4c59d3d2669546f5d7",
  "4.13": "05daab7d67af759d681d8262:f0c38d2fdfa1102f555b1e4e1360ba4f:b40f4837d47b81585a3a5145c1ccff61b771f15ab29d86a2ea1a3db58b7b0a4751317ca533387a5b5344d0fa66ec5c7dae395f62c0145662ab1a63452ad4a63537d2c3ce11482cd9d1876c371833b68aa57467275fcd6e8d259939a84ae2d15fc3f13d5d3c73d376a33a46d28dc32189a3b12230689fcf78d8a17fc1a6d86170a0f95ad4180872fcd82550f3b6737e544c1b56a29341489e1f0c580f9c9aeab9b98234369e3be3810215596bedcd18df47b80c47468c0ad5daddc065797b5d0c52a4896bd5fe0f65d40560e042671e25733d2bd12b4661833febacd376637f2b83ab90480685dba286599806b16053649a42bfbd43f2621451eb76e81bb66e3886cfd2e62d0a3e961e0fdd6c166c843f828cd84247ee704a9bea8c171cce5c89479baac3dfbcaa962b8b853a667f8fcc9e4c150014920d1975bfe652b6b613298eacfbfef04ac5f83380d1e7f905599945caf5b3b70401d984d1a0ac297c95039bf70058c60950efce2ec0833d27b3fe7485777e355628e18edfd02d8742b1d4fba52ed4bbb6723fe0e57733ec787d",
  "4.14": "3518896c6f367b62df1754bf:dfa2ede8dd436294a3783bfca0b3257d:e0b39f6faf66bb37a331f4d358a10f951ff9e96cbe58daed21070fd8c4f8e68be616e3ea23c6b7d68f4952b9f659ac73cdf7c6163c8a6474e7f8079d4f35c3464a6429230e4192a3fcf1c88fa8a4828ad95e9eb7b55fdaee036b4a0b31af5148b575f03f6b346d3dc3b0ef9012ace37eb80ccaaf0fcacb9271c66184d3f4f86dd3719940d4adef05cba28c2767bb80141b3ced00bf0fc89a7f57b2b0edbc48b0825d21b03f09f577f79cc39b6316e2fbf4b36a6549612d2fada734bb62c3c2b753894c77e80af7cc306a7eb988b34412492ac2a26368512502765826ebdfd604d61fdb289c6b02282364b6125b5eb4ad9a116cdb18d0a45522d592a8568965a48cb3843b9a4d392f1d84cebe63a0d0af89c410bbeea4c69add0e4a34429c67adba4b6a04b42b6a4524389dbc5822dcefedbd917c701be9a345438d9de48d40160d1a6ee4f54ca80d5f589bb111168f0952",
  "4.15": "8ddd9882fdcfd4ed3e545330:31dc834aafdd4a282694c2140d901205:1165a8320ee6242711e17c047d1309ff7ad94f3df5093327f288f668ad03103b120e043bdb34e489e6eafa52f458457661acb395d1a4251fbb10d9ea845100aaf028f564be05ae93e53db99194ace20c92129912b8926547a957848f186b457e6f855f5b364a747d897f66756949939dfb85a050c6b49e3256831f6624c3c14894f9e57726b0e42694692158c202d1123270d509ea6201ca133c5516667a72c45f3ca368bf4cbca5edfb9812efea045a6224b2afa178959017c3eeab7744054e42cf3947eed17ebedf72f5bd571d93b39182687383f3ee08bfb40b137eedcda7b3f9aef24691d9afd80c3757dd63253fe4ce663a477f43a0f0370b419ea600637124e90763745971a83c8b7a237acce02fefbbea190d452783e2635c74c26e5e2ffe8acb8c43a154d705c26c1bba77d46ca2cae90b5f055fb90f46859e88ee40241635fd4b1f3746c545b5c2d04f1ba27d13680c83ba0850e125b48b458496033e96046ce07aebd2e3dd0e0d3a7f336698",
  "4.16": "f9a7b9d86e32497029a469a1:fa83f48e0c998230466ae4918594b104:e7a0b8a6bbb90242f64e2be7eeeed4d7f097bc93220dc29ad255d5a97bfc8d40551041b6721bd97b057952eeb3a8601b78aa204743b17adcc1d299e7e02d961bb3a0830d728ca5f436d74cab32770a06df966131beb34a213650e7253dd6d2ffdeb6e7f80fdfc05d13bcb173169da4ec8c4551714319db9b36563d1dab0e09e51682238c9c3778d0f257c82c9cac350e23d7f8c51532a4b41173b4e168f83498748fe38cc185594d51efbc677ca8aae2a9d0bdc2c4b65af7df17e2abaca6",
  "4.17": "bd7682c9d40a6a65dd591093:8f3d2910cdfd821306e00f195593a8d9:b0c3b62d6470ffe96d013f3c12bcec3d3412624c2aab514553f3d01f08559802c9e00f197a49a0e0fe68c25cb86b514dde58b31439ec554f0e7dca35cc18413fc28700f582e367e57312bae71a296fa1cce7d6e39d81b679273f536912830b461b6fe886066e363db4d714fade1d10e8f730e1740b28ac5c2f3ba1008c275af138d6a4c291edd113ea7ef0cf178415433d19389691091253473b1462b80389c739ce2dd9e6de55a6afca9cefa5ebc51aef356a909103a543bee9f0d025d937fc1ac6d72244f3d61256b21655f17010e87571d7114a6c03103b9d0a11455179fda955437148c00f1d121fb603192cbf2e5063d3017a7adc6f0f47036d03a269614517544d7f7def6bbb0b05718c4f2b80a56366b3108497c71579570e1eec842539b9b6",
  "4.18": "cb6831d0b1ed4e8125c5262a:c77921f2ddd3dbe78f981d464c09ac39:080e7815f768b6de192e3fb8088b127274dae0b32b2c89609f89466dedac40e3f8ced6571a229c25e740b89815672cb68d1b259c035aeb45e34f3264ee3311d9679edf40a95181229f962b5c1a47c90b9795b5e074c22ed8aa77bdca0e8390e84989555de63020e0bd7cd0578383ca6d7bf0048d53453e098300bf52d65a8f7ab930c1d2d2adf0d836c5532aa492ed8730b7181cbf35585c3bb5a8e64219e9822d7a9274818fc3a0dd8e76d82fe909bc265e1566cf6e194abfc08a410c22c8e1274e2baa162779c9bdd665aec5fa5459740125b0dd5b1fd1193121c66f88dfc1e220b5f20d74382796f1b64693f399",
  "4.19": "c02de8703584dc896641af06:63234e6d5cccb080d24f6c03f04d90b7:6625481c8ff344296df3688185764f616493ad0ce725c361e581c122459c744bb88390d1f1714b95f00bf43cad555d8ee86e63c59abdb34435c4fcc737897ccf76ed5c9a37e72e58517c17a6b1efb655542e36f6999091c63af2f836bf0989d9ec07e5398ec2a28c182a53ccc35bca1bc3bf593c42450d34dd9abf929aca92488b3fd9ee96f6fc6bf9c08bb623cf7e7b5bb4c8a898b40ca88f3e642dae450a845bb4957f59074867b8f86f17e030a341cfbcc27d5661409a56e7faeb1cba3f384f4d55bd5fcf507d3a5a23af35831d85ce66b012c68985fa778526a91c57c2edfad723b6fbfea6bbe25406174c2da15cc85f5c7bd4476feaaad4a4eca18dd2a477fa043421e4d2522805121ef03e94c58f66850611e6bc1b4f0d2a01e0f93d4053811b21ed40fa37cf10e01785bb55edc7991f1094f97648d1",
  "4.20": "a0e5c814e1ebf2b938b6e20c:458181aa104aad7227039761c816212f:7e5c81164e82374c5d2f5311d0cd049b30a25e0a3c21f6ba1f97b8694dd5fde0cb1acb42c92da7d84ee1709b5da75faf13a1f3f8e2e12a7b5c51e11cef00eaa25789d2c06d369d298feb30e6e5783dac1270bf8866ae2fb06ef4807258110c0e0636a4b02a9ceee7443fd94bd107e2d5df7d9353bbfac8194893e6068986a9e6fc090788171eed14cd193134630fe543ac3d4f3cd3a96bf08051064dc31434f1e57243e991ac98596598f124ba21da40731efe1ae005fb510360aa00bd31166f230bf6054966a06c8d40d25f20a330ade066aa0a810bb3ca7e3c5e6ed785ad635c7b28881b7bd2edb9a2b0fdfd57b1f23d486d3a413a0c20a68fdea3c56b16ad39123abcc53e5a4659139a0519de9b1de2f2d8e570d0991e52ae660aa953b95244092b5c0b99c70e7e066c0bd50713",
  "4.21": "2a491e80ab0dacb46d3a6110:db0f4740c06a336bc8d5a18568429e7a:99e64fdde372e29036bb173cf0c450c7937a56931c2fd8c835980cb915c476ae603b7a1549a1ceb5caadf87e5ae825483915935e33f4b2d2cbfc0e366282f55c65cca3f195379c9e1a10419a5474f11f0b7ed2684844adceea0d328b2d0575b3a8e780e2c5a85775c9932ae45b0a1a5f24c9341ef5b41f5a9a0dd41991b31b951d4b9c67d4c96a396aa12a18fc361949acd6f649417d5f3b3481a17278a89afb1623fd9684e1b7d4f6429f1476ed6cae5578f145693b2cbf5257863e5558ca1b6c039ed60a157d93cc15a78682649229ef357634ce94b9efa70d17134946727f8709cac9",
  "4.22": "643d5118439ee200f64c2c24:23e962f2765ba3b8735e5f78c916bc69:22a000d3ed0dc9bda88fc285a468e4e307a4bd58a0ded1cd580596208af98506f7d2c70ee38d823ed2d1b7817eaa9414e64fb3f3974e60cbffd721f809228f2764dafca64d1083ddf899dd056a2e03d668cb70bb0df9f9728a794d4c03089f86a4fdee36218e7dc68f017b8c30cff1761e791591979b7a6c1be479308b96b951c71b7f3f16fe36fc780e83bc7680842ff1c932f0d182ab495de72125f5548bd9dfb965288c82a9b0c8ced374fdc2572f880a7c6099970f72c46eed54ac388a0f5b4a090791ba19170475170e435d05869b417d673dac7a2815864dcb9123ffba68890d3fa4a0015650bd89ede62c65f8dbebbdd872a2eb07a46ae85565150534f2469849bcf7029c143dd101bc61e1ca2aa31c282d6b2a36c16b8db92a3a7b050c646ca282e2887f831f9620c1f9a1fea36290f6fef24fc41e40aa80a615fdcbbf6b22a147862fa40c71cfcc",
  "4.23": "c0602a774252cca09019ba9e:e8ca745fd36b05b96823548629ca1f46:066e73d82c371443f3809fda9f707e46cc5c84c5febd060a3e2a98cbfde0a373ae3ceff603b1d06b4999e23104ef3575d29a1c83e7204742cde8fbb852c9744ccc88819f96b30cd6b41e7ec39fc6ca585363c246931c5aa8d87baf15f9aaec01c1aaa6df334a7ab7caafe5d69307f787c8f355069e7e39c42ac3051f981b50a332047cdb6ede2ed473bc1fef2101d499fe51edac1bd1cf65f0e9383771f3a5d8d91b5e0eaff614f95a4dca50ae37ba23d353e5a5562dbc034d224f4f24f31f45ea0208c777f1d244dbf83a5f2f30acf1a443584f6637f967e7da0816ccf8a267b615d535165352a5805dba0d68505f00fe27cb1960c0aab9b82ee14e6284e875091945d2d631954100ecfc441db8a82d880d795d26329a6c22eac5ffb5c532af8ebae2459b60b7fcaf2a7f0d14d724054272b51578f26211",
  "4.24": "b03f12382e547ba5d0cf6223:593ff8d71f7279efaeefe2d53db76e6a:dfa1da27500a87acf1a209480b37027fd030322482682832a0a1c305c7b99e0122723e9f4ec5a465540b2a6e512a2114f7d49d54738255e610e96387f5648f25aff22161379ad94ab3767f695679d0f47e46b61db4581c57d54ca67c622b04ac5b91897eae0c743cedd0c191bff6e0b42fa3f1d429c319783a7ae4d91d787456c3f46d5b01f26cbd161b6da05e0449d8ec4795dc5194b8bdd147b12917398a7a43f4b11380e8bb2eeb3eb4c4fbbe83b64f4fb92a557fcaef60e48d43621b35fdd0cd677bac8a57de27ff596b4f3c4a4715f81bb408aefd98827382cea4d87ec2f50b1c6f201cd61661d72dad60f9d41e18962e7d84c36247fa96920f029003dde77e023ef06abdd894fe9bc1862236bcfaacb0e2e17414cfc7556353c66dda350d5da4ed52660f1912e21d72a2c2029ca6445dd45007ac69d93517c756ff0767a59c4483e1eca00fb3ce4352d1b099fe92a797c4f25b4c7a05b1048127e94bc2f3065d3dfe7bfbfbe242901ee5e3a72cede75575bd9ff9e222bdd796957b448861becc84f137ec4233f729eb5a2355d86361055df9d514b3b6214e9608a4d8ba479282119983c39b7a55eca1585d6456e1e8956263984b773fea342ac48ce94b2338318c6ad3ca322afc3f86437ac7610f2e6adebf09e1ff32f5836c6adefda9a668ded3eafcd91a1b3076ad3213864877853a38a94269a5003fb19418ffc64f8c28e53d52796337528993b8681da0b2a434a22696923f2ca560c294a8d8f7fb2988439d1188da71ecb3f48b7314e7a66f6520ae45d7b894f38571cce4aeed6c062accd59b451e6442610e45731f88479896d844e3eb40fd12a70efd2ef98901db88202d7c33110e32f73f472a0931a8c6d8f0598ae9077b47b5e6a8217d983def0ef5169f7ce7491f48121c79e25958d46d22980a0f1d069b7e4088025b7a64768b6476ea2e50bd8f7e4ab8af90de",
  "4.25": "d1683ac2e5da8e125e9b7209:e660634dd7bc79774c40afc04c3d0459:a57572d17097634afcbad100da441b3b9ff62a9aa0dfd59231354ff80844f4f90b61cc96ec843aa871097f0814c291647a15a27cc77dba890c29c76abb23779b59a96f468c9e93e2b685c22f5196b49e0bbafddf04956446207d5cd647d245d3bdfa08a538408de3cb26bb20ffef2a25fccb4f75636c3f1bb37325bdb32a389b68312840ed0ae0a5be7370dc018826d5bb064901a2cbef86ff20afdd1ceab64e235b12b0d97f8c54359e4a8a5fe7a460459e0199c4eb7a576984ac61c00d3a55f620e3afcb5d34e2324eef2c1a92961ac043d0ab2699ffdc6265996859a3073a3a2f97127f56876514c9ce4f58b8585d25b773924dcfba80fe81f4f0ab952fda853e2f9893c75f679a7ed8693bdd2d19c5b758232533a16abec7ed57eb3805f0ce3adf9256436fbf02543a5322fe8fceaba2bbcc0fa4619dfb19f4d96dc59d4ae9d2b9005fe8cffdf2a3f6",
  "4.26": "d783d7ab7b76cd89e0577752:f2068d5028b16822945f12d06fd0c458:e9b649d1aff6783b0865c0d5303c0edf8691a7eba0f2a0517d5ecebc6945193beb049dfbfec67d130b93d6ceb61526f4c156b6fdc42d2fe26e093a97e1a12f80010b6e8604f8f19b60d0df3931b08b4fb1b6fa881740261161844fe121b2c48b3f3a5ee07a6edc746ae617248f52bad4d17d2f553861716bd49a276ba7ab90330fda2e0757cc683aa02c27ffdabe83809a4e07344c28946e2ec137cc926bc6cdc5dac1fa728cce2de327a4456b84f445527aba864e7b62f94211d3da6c7c9f789b774eae6a7af61fd07d1bbf82863afb8ee52aa00e425ce4d4f94d65bd5c0dd1dec4ad3e8a3311729f23093add2a402ead360317cc35b8ebdb6bd3621c9160cd08e345c0280c5f5d1f46fe77a0991d7c49648be82292658afe4c23308d",
  "4.27": "d6e93f05b429658125c3ee31:9721880a63287019c4d824aebd9a9442:291ed622b257a7d0392335bb296e8bd5ec50e1f0fb4c1b167df8d70145659bd2df7a59cd4278a581c29bfe1b3d60e0086c36b794fa3cd132265d2a31b6b9f15c8a745bb1a8e0859615baa5a4a5fdc2e0fcef5bed3b59e38fd8aed5edf91f430da5dcd1a6bd7ac5ada1bd0b79f24d7d3c3e0e103dd32a601e569f729cdb79390357f013d363243e14aff3f6b723a80b9833f8499be0d3cfeabba5f089e4addfa0a2ceec5139caa3f3ca90a6b32d52a7175130de0874f71e736a9d5937333b9bbbc7de7316c3d5ff64adb4c7c3c028f2f800ba61ffd18d8d0ebcffe9222762177e6c5910433f4376ae0447297fd1df6525517d89d633cdccdbe1adbbc1cd6e4484504101002ecc29e103c5a3f0d6d1f1867ab26211752c2fff4d25af36403c0631a655e8faf1ec67b3df687991b178ae8ef49ec9d5c0aa95c192b6b372a832c8f9f727b07c3f4c431bbdbdfed5cf48909a2ea07ba928b2a1b65a63444ca790ba760ac02e5fe4573bc78878",
  "4.28": "67cc3132ea8947d294220e74:9a8aacd90324567cf3dc5e10985fe526:89a3ff21d7ff3e3521a40965e27b3241842602042c484b5b9be6acf14f4a8171f9e52e27c21224c9e052c3e697a6a5342e879975fcf4f1ed629fd1f973a4422fa36b240087a85a87297b5e8a5dda3fad2c1f0739083d9062895798c5c517109417f21dc3c462d22eec15283c8b97a65b52c53ef5807365c802022b9e52ffa6e6e692c8b2305ff942d4974726961421999e6e11a72c2e51fa523ac7922b94530642e83113978236bf68676b5ef0bda3f1a5f3ad7e2faa96481e11b4f64c5488a8bcd4e76190b6dcbd246548350b3b6774bf8dc6eeae55e14510250d9a3797da53b69312c96da5df2b37fde98d376cfa807ea4a0dfc57c06adc59b2a4f399288ee44a2dbc1ba62019bdc32b4f21ab5dac38cf6cf0f1630601e32b896c0bee49664fd5a5d8bfada0048436c52bba632b025e3a7b5d2735618e6526eab484f15a5a1c677d08bf1ef4f9896e1a28b4fd80213394dcf1fc0d7d44ca6faf0400fcbd5d19de592aa100ec49e264624c1d6be75a8f5917bed0193df5ed7f2b58b6665b1afa9f38b7a6f8b16d7db9df481e84a4adcf08f3a11d8209479fd1c6e9489167d249032423dd86f920f4c7994967689bb6c2870cb70af329074456960a6b970b9fe99c0d0ec89e4ebc4fdaf5c3b140eccec3602189e0349cf2035256c42a11de75a4d51f99b161b33abaa8fa3514da74222955ba10af7e70605d5c14cee64421210344f5a743654464f96051cff07e7472454da3de7d30cca7e5ae3a3810ca41ccc401f1fc17771aae45c78",
  "4.29": "f7f0cafb93078f0d0126ab86:66f38025ecd26be50a5e2205eadc3c20:a1d86be83c208a06768e95f2ed63bc6b78645ea0dc1e27cd0e3662e79c0464c96e66ddc9a77ff62be5632c1c867c203c8784da996ad4e9734200001c966cbe7da38399a75f49b9379fe1d9de369dda3a0be8f41c89065df730542742811dce19af00d75d651be7568a12e1e1f3cb2f9ee942dfe96fe48a90dc58bc708e2d24dd2a7147941f51ce67d23916e8070589f538498bae0da64a3e18681326761183e71ea8680417a4a040d13428c7617737647b27713e67a1753f1591beb0881b2182451e4a0ceb7ddfc7258c0c6863587c6b5996c2c4e324aa538c0f2503b30de4a7d679386d1032ea97a2911babbadda1549191ef9f90e94f5c9fe927a0de31dbe5cdf5daceec64d9689e09de592ab183d97da80b7cd91d4d549adb07b4ebf80d",
  "4.30": "e342510d305912d41c4582ae:4f8d4985b4db5544bc38f38f18d6f8ce:a3b7b9363dfee2f84356b444340e4e3d81ad49160927a876f6234c9b35f661b503faaecbf4f0be073bdf40f8e59fb759bad89146be092fcfe9e5f701763f5fbd512031e055249986d7978851842bd6fba9bc2bd16613ce548ed08877b5dbff2319fd820803866d19af307926768ee4e1810165e3e7b481039b276068fe74eb81f950574a3a9b32c028e0f4ff67f31a982128f1355dd8dc6e69c273563b9f50db5f12be78158b7df1a38efcb7db1eb462b10f6fa7097ca22c7a372088b9d9fb49a87c5beeaf232121eb9a370de289d9fd6fae9f6295fb3a2f34304d0b72575d0783b2edd4bb5d9663cca66c2612e86fdb9ee8486713b3fb913c16fe65b37f8c33a5c2984e33aa98226a6eaf261becefc128207b47de89a65ee7c7de44b66f4da9a485a5b2c46e92427dbbc6fe5d6eb757edecc2362a",
  "4.31": "1bb6ca0acef60391a648ce4c:474a417f12ded02740d6ec6a2d18a1ae:ba54443e7ab180193fe93f1496513fd227023e573ed99f1769e1217b62239936af69c875f3c172f7de48eae5851308a76b194a6195b451e6c4676b5487b10d9ba0d9603fc1a0115d4ad8b2c60f9cca3f816b1e46dc4e1f739f36f0589c209125b625ed2e0629c5325abb880b334ce9e2014a50868b1a60bb06686dc85fa2e5f877c1c3f65ceda4b46b44209c5f67c5cd5eb770e1400fae6a57fd4c8a6bd5e9ecafc9e38b36e13daafaedaf14370291b00c53427e23ee79560ce1dbb75b5995b9de63d4d650d317c1899c8519caf225b35fc26e5d19e041f02997eeeb5ed24a77c578b3c89c7558b2ec9c342bb2bae594e26d21fd36c88d02bdcb2bbe20ebd4b5c2b6f23a06fd21840fcec3e3ad90995eb5d0555086ee1f2556cefb72d52f77bbfe2b32ca3c28ffacf3f8ca6765e49e04bbb7bf63b3211283068537215f4add7143968748ff17e0de9ca2e063d8caf4590da68718a101cd0304c08d63f87eb655e371798b19ce39128890fa73ac45e0112b0176988ce301b449d123a17f5f12270051cb7805863b3035fa1924811f16df39463718e2cca5fde935c1b3bbd64888bcdc431135aa2caf",
  "4.32": "af47791118bb930f3276b064:ffd508c7cf313c499d2ce830fbc2f2b3:4175aa3864e3846b0314048429c948ea116613784654c03209bf78bb9a04d1a06b90a02182b814a9cd1d4917da88de20c983cc4cec726d3d455f4b18e1b1eeab3d655e57a837faab9aeae6e13a27d2f8ca947d33da5e1f0c10dd4fd2fd2999282d4b1cca54d34434575a5dbf2073e4ae0599c196006661f4bfcf0e23389ed8650d16d83cde3a1d9ba5e6039a251449d9a9bbb354ecff30e7a179c367c27fc37a375b0f1cc3d0dc8ee7b9b73057b81d6e52b7c5dcbe3f177a12aed4a55bd9a25a0f8459b8ffafb5968a003e4dd55764c4643760822ff5f6b423189a1d12660e8163e4544dad2c167304bedc08f1d6dd5a461f1dfd641dfee61686d9bc2bc32191d731b6f324c94f0ff85a2de7fad047f7aaddcf35439c0b59a2fcc6120f803247a46cb911482b1feedd1fad47204661bf94ae7fd4245ac3a02877f7dbda2b3497ba70fbb41e04571fe71244dcd3d8095476f7a6d0c26f1a9723a4b12e6644ff3a2c1271fae1ad4d9bc0101894bb4532383a21eb25ee44c68c9d2a69",
  "4.33": "60f4c2966739f5b2f88e7134:a4f97e59214305a2baa505040bfc8c11:5c56569bd5ba5916e0452693b2ef066e2cdf7adacdbf511ac739b4caeb3b23fc0eeb6f80bb2e3b60c576bad761d7bef8a0c7213be196d947db2f665418467172a64e5575f92d2ae625a462aac28c8d18205062e8f34a33265f97ba8889869a97759826b07349bea4cd52e2749394daeb2840020c360b8aa9269eac40413d99ab4bd4b28a2aa33c8dd482e0ed09e6e5036d67c05031d26a02208fa1264a5c123efa2062ac41c2ed2cf0ae55ad80a222589b6b40969c6e26ed46a460492255f6e96157e9518606051f840ae7b394251b6c544fcd83bee709bd9d8251f0eb77961186be96973ceb37d16867207b0cdd5628a9acb86fbd142eb1b671b93a8bd75d20d256e7de61998915efe572634ceee8e81d80a982c22b86685177d0d2f51802a5b78bbf74efc0dffd564c8860660596816662e0bc17fd11ab1d45baf3adf84bdaf67ad60406b1d3657a5ab71b035d4085",
  "4.34": "972988531d192a0f5f573ab7:95636593ec2b82cab91f89f2cc2af79d:24d0411115ab4fd9c53eb2093708889d9a9f198ecad141b3275b50c2ce866a2948b1b2d177f004c39ddfc90a38e5af1af23cae152ee16bc1f26359ae30c8ca6311f4101f739dea272accd4cba8c461552a802b3cc754edf55e0c10048c67a157231440cbe0470fd8d3a3569b8f186cafd4ffa3b5e4c0ec8a413de0306697da4bcc165aa8bcc8e3ea84864a",
  "4.35": "924c8105265e5134c77adbae:c3bc6e4703f4d4c234f1837bb535415e:a1c063b964a2bce609d110d8bc3c21c4dcf58b63e96335215c9d30ff54bec13080c0274a335a282c0e6fe8327076ace28358cb25cd3f043112f6ca218b09177848841ddaa5d3a1a8fec9400c25e34c6c3627416055b7c7399497ff760913ca706a0bd93cc497f83685ab48fe3eeaad17493a792beeffee53869536a0f61c0e77abe99a71385b5e5ff07292e4cecfe4929c58220838d8e55b320d3b672ba978116014b81424466190cf84116ff12bf45d8f6fee514e27b3da73d88b1a0ef8493fba2a4a29ab3f372bd7d5402f50c9858d1c6dbe1715e0b0aa01b93888ae3dd5d7a5742b758ce7c6fd01fe6fbdefc40e7503b736a948b03d0fd764d2d9dde4f5ac862bf5bfdc3f9b98764c4e4efb5eb6aa7992c14e9918616a8123b5438d4c479389e2367efe5cf1ebd943f2671b5cc16db237ff77b0526d078b0da1f256a6d449429a0fb9b2296c2e06da0281c77292dd33acbafd66a5ff4b53",
  "4.36": "26dc647703ee29729d58daeb:92b74d06f4f7bd62c35de28d5b3e655a:aa74cebc51186e2fcbed77fd829cc58e5549f293684a79b33e0a1e88f439ca340fc5378cee7ad97731a03714662285a7b636b50f0ab040ac29cd8443e3c8f28ae2663693b6d94ef238187d4faf8a481a2d5814920cdd4f94bee7575e823472bda43a72472ded39c1886714ad041d972c315ee34c9d11545c391d5aad946bbdbba384ad2c00240d894796c36f44d14d481ffccd2303ab32808098a8ff685b288572a10767220f29e921c7bdab82fda083bdbae8e4bb3b55c9ac52d6a896b5db4739c56a8d3e103f899f075d6aa87f18982caf9f390efb85ac24be2dd734ebfa7c1c2bdf42ff66b86a73ec92a9790bc8193da17f7331e0084648756ebf9a5b5cec52a14de256d5e599df82175b87522c3c1d1718ae5cb30a70f1ae4237c3fb10849c464e307ed51ad1393211ed4f72ab6b7f32dd24e7a31a4d74ff3767edeaed5a2eecf522bc78bea83cacf11170f90e93d2f0306fe0e0b8f5ed70acd2525c1b6a142c4fd70e0813a9c87ea8f8791e42e1d8d8dfe50a952f97fec7ec5bcef0f785dc9512568e78b10b926d72674c43510e363e35111b7c47404628faf551bac89bc798",
  "5.1": "ece1a9a505c4d6694a836f19:de5c0f3e8d6a4d2a97281dd84d30407a:2f29b3f68e2908f6cea7ba5fd75cd8793c1f46910862bfe7e5a7252f672b6e7fc613252546c435f7155fc48391a83b462632297f57b46e6d7174cc76eead0f2f5d249e23af02488ff8a4bd4e532d78166546af723c1307e855d65f177419a41269863a334d0d6f99843f6c0b9097457f74017aa786b69744b14b894fe27fc099bedc09410da089595a4c4e7c9a0a82f348dc9738db67b5cbdfbb56a775d6c32a63d23e64f6a1bc58927cdb802a65ffb3f9cf4ae709326f1a3fbfc9428504820832e17f5b0ce8b70ce85659850431525f0f0e684d75a5347c300af9f0821e3b20c1f7d3dacaab79973624499f5acf8bd818cb4f0ef363b10bc8858f8f4d478ac592c9384a56de9b6ddef71e5bf715cb2e616c3cfdfc271eb285f630a6c5f6583abad1683b66794cec9fc92ca1d5789a591ecf6db2444edd3d443b756394137ba52c2e988ed7449e6f91c59860984093b30d92febfb864",
  "5.2": "342b857880e0819ed6d6af58:4b9f12982c3e2c37f793190543dbbcb1:0c662441bbc632d689d98696ebbb1bb2a7146c2df7b5140b11374d7f045ae205c89851d42c6d5d170d5b5b0aa94e4c6a2edd4ea27b2c5ff6265a76c64a095d6c696462d16a7975ab1114881ebb773b6a4a608ba6687604d656178c6f7334b77b5b2f5c8192c146b83734fb67ce9acb53ad8b5bc384a823396fdf2fe4b8f81e24527150cbcab84e62ff3def953b535bb00072d9bf601da80bb9dc9d226f874387dd2caa4116a826fe5ead7feb2c821981ee7210b5c6d6c1673927db0c2c5eb61cb318594538f03c6f8488ccc44a8ac0037ea8a3f2b99f30aa3f6267b72566af866a78101d6ac8a489d1fc59696dac6d12849366083c1d08e127e5a3a7b4000f8710d6e7eaec0d38ca68c7d9",
  "5.3": "7b8ddb3469ccc4272d04872a:67ae002ad86c146efd7e664c20a8e1e8:81a42131d463d6784a5230a91cf89ef626f99b392396c3c683cffbda3f76eb0ee8eebe3ba648247efae55e27ed71d0b3eeed0ebca7e02b7f8139463cccfb195c0aa4c419af505e1273c01788d4fe90cb9f50a398a1419d34230022927dd11a877e39947bee144baa70dad595347cedbdff869dc4cf3a7992d9c15f88a0fd76ec02726588b8f3075a70e9dd4731d580077c09d6a6c2f9a71db40a57bb9526aa13eb4c89351fb9b06d8c8d90cd02da7dacae4497920a8e4dd1037057ff3fa155d634ebdb4e99ba662aa3d9605b2296",
  "5.4": "560d829452bc5a5548f650ff:5d01080a218833caecaffeca0ab94afb:18034678ae324e6a2679627bdd901a8aaf70d63dba6d2ec0b1953f759e407c21bf90e4545e8bf36ae81abc3c559ef7d14b56a965c5bb26c7c4c20d7cf25359fdc401502cd5dd5fafa1a7bd9dcb024de768c43ab74020e20b2a08e217dcebfbaf29d4bc04a3ba8905c98f9eabcec4a0e568306a24393ac1f0af0a2305c2b665ad8eb45319b2e1435c52ebd0d8d7109bf193f6a00db450a5820a81298dcf1f6a32e16f4de69eaead6bd44e494d7924c2d7639e519eb590dab55165ae184bb96caff728befcd6eccd399404a2b5b1efa013ca58e3ff7a0f408252d96e9374c7a9cb5c040eb4865e9a8eeb4dc454069945c717aa67ffcc39198f1aeedde32e1c386c5819dbec08baa2287fab32b7d2131d858f5d6eb18290664ffd44a915d0a43eeb9784b942fd08832f108f58d6abc5f6bbf1bf1a5c3ea8229d91e966ad66d70c255dfc9b7b466f64c3168b24eac637d9a731e06563e793c18e089f0a53c36c1645ff1386ac174dcad0b895bbfc12e38eae5261f861c225dc347fe3eb39e602929dad18ae6c02e135fe4a73d6ae40f39fbcb5e12e",
  "5.5": "ecfde60880766f6438583660:be443d7a4a36b503378f170744b07dad:9138b444c5920591739be12e663b8a783cd2cb5682c1f9786c612e4d0e5b817182445d0620814b90ce787f65f0a50cb0b94271e31f11bbb79a671bf11c7842288b0891490067b6f1471dd3f3a78c6e8ec9c485b465263d3e5dc1cc35f829a3a4b96216d50ba7880d25cac6c0f62096d98153a8fb06fdea1966403cfc8f33fa3e6d23f1e87572d8249564a36a0a2a50e807de3c2c1a0736e26cc86d2a3c4271192c05d1cfd6ea1e7247aa47b9cd05747139a580437fbf52cb2c9966e39e638f",
  "5.6": "690c2e6f1769dae7061bc334:00e7c3c02382dee84e6aaa5a8996593b:5e9f8c6dd689cf3539d77792d134a20f2232259ed243c3cf3bdebb79c791ca6e44ce9ea80e93d2846046355519c278fc6e882806eb4306b47be5f2005ba0a8925da3ef631635d0fc5e6d46c2f678fdeb6d4bdcad5265c269da993f9c7e14c2e6dcfbe600ebda326e8597dec72635bf71118bf68a56419fbede00f5b6fd0b196365d8ca6b4e23bd40b4e9d629b6e005bdb27214e6d04fd367c5d6d12eca8df08b0bf2f4bde5d905910fd4ffef38aadbbf624eb442c17d26a41942543b8ef42288f0928ed0b8d6992c7325645595b2c25f240b9ce76f944c8b61b6f2efc34296af8225d89a4712f2537fdcba4f042078b731de0fee1b83a18e11aa70c06ff20704608490516ff0588cd68a5a5b37a9bbec7d88a0bbcb4340bc261c84062bd5f92594822248e71d2f1c9999e7adf7d6ccef629e18cf3e94b93d5ec214e338887cd512125a4183f8",
  "5.7": "87dfc0d5a45fa785ed7957fe:0490f140b3cb4e20fc17c9f5f57593f6:603d5f2790698cc52aa8bf83acd4b446297cbf9c4ec61275f8cb7b6fb48f2f756fc2c7e308c787ab9c16d19f2beb0cb6c8057cbfa0e5e34093b34463b0ab1a1551add9505934ad3aa73c8af248b3151576cde1e906f6bddfcf17d83f4f64d7a4b50d18eb6d92218a524019e4f1dbbb5aa9eaac8e3e0ad9fac053ccc1d6cf82a46c410d3f17733ffbe8af6bf690227e918d661fbce14aab11d3eee9839a35566b5dc702b39929a33d50cf7673d451ec14f10af8eea01263daf67872e93b263653b76d5e5cadb2e138dbdef3754d5c13252de3c5878fd4a7c05709cdc380f59c3a93c328f89a64e1f9f5cec4c03cdf14a941337d1d1d516968fc9df7727365046138465770ce46846a9602e2288a7cd8c565833678c582c417f346b096be0919c951bd24f0034c4d4cbb4420ae206815def822c7473e91b5f0eac48eab7b409f5693eaa0c5066230e147969cf951867bc3cce442d9d91ea8b7971d3d99a097f93fa64b3d71dacd0e148ba0d80a855fb07580ee9032bda2a296e8eada53a38724ad9f45563037f64b756f745143ef7859ddaf77817c5166b08d4f0cfc6c1be7dbc57096b208571173b8d0cba3a033f5f2dae2ab2804931ed397a0d01009e3254b43551bc4c4007e24f5b491fe997102669fc1fceed52ed23e839467839c76477d5348b28e1d11c4dd33527f6c6b25d7d18758da4c08a0f7c6b7ccffac5480f68a136341c84ff581e2e289905920a5c151bf16b9113ab4ed7c1468cd7ff369b012c6d2959e077d03b1aeb18b",
  "5.8": "6765824ebdf90b624bd51626:30a5e9fa1d0d0bfff4ae9aecfaae4318:996910b195df36dbe898444590387ab248f93eaf72a286d3fc956c59e652eb0bedf67be1ecc2e29cafd080b3eb330509c1de963a254264d5c758f1ee3cc80f00a3b876547c014d706559e8aa383964fca4866dfbcddec80c758621a5503cd435bacd02706aadf60ed1f591ab01f7d93f715a4d8016e088d0f06c8e83d9032311f173d8673a9d9a6525ac94699537195982d522461b3c14410fafcff04f38745a2213f4afcb45806b168a4349428cd16582159e6d07bd914735e50b14cbf5b60ff41a3abe0b9453e19b9eeb785944c4ea9f761f096125e11cc686c2d2781c320ceef9b39c6e29a3dfbc506c9c0f4f6f09308c1bd30c49f1b13c2ee362c1bfa298e6c3f404e1c482fff55f0a4bb5eb2d578b35748fef051abe2e06f0a2",
  "5.9": "3107bec7cc5da35e48b5d2ed:8558d000ac15f9fabf73faa96d8cf012:1769ff73a78e0591e28bc47a9074420278f1f9e86f06057eec6e13d523a9c60c5aad071cb186e6614d60df670e4818c07fb18789850ba2cd395788199c83c2f51fa2d85c829fc722f2687c1698a6b4d6d269ad5dab8a50cd4e31b6e783be7c9bda17d2344e8d7e9207bd2ca71e256bf3c9abaee957f472e3d08098962d60aefc616afbe9076ea28d98fdd0b68d3616679ef363d22e000c3235cbc0e55403227acb2a7bfc90a5a4841eda6b10d2ed36920c420844b92392c2743cacb9e34c3a661305939fdb00c023706d1e98b766c1302a4679c92fea1578afad03e10bba3d5ce440b62f9d5ecde814dc9eef850920621d6db7b6ea801f0f5e0c19becb6c4dbbaa05559494c064841f5c9d4dd4f5db06d050ddc8c8c2cb5031fbff4eeaa1a17ed30671ab979dc206356d0f60c159fb873e33303da785e0ea036c18fecfd790933ff5d46c1b61c1c71de450e8c8",
  "5.10": "234c11c8c02e6d61bedaa4d1:efb83cdf49758ba80430c4e88529a827:49f164a34baaf2f348a77b6d976082ed6f770a7b1bbc8a0c43f649093e2e7daba99f883f3fa902db7844c5b0ddd123232af62b17f9d6d32b86cf776e67d69a97eb9bdf7a8bec279c858ed7c6c3889ecb2d189ed8dcd85a9e070f3177aa54b28397c5776e6f7584b2ca7e2c95a56a29c2fffb0fa6185fdffd8775975deddc623af1018811c025d5140ef6308805fc5288dfc922626b77c8b049c367fe2f8fce406062df26a48a1be69634a0fbe3dc5e00a5c6dbd675216dcdc49869dbf4a1554f4c3a58cb8768292ffa886942f716abfcbf1053fabddd8b257ae414d7363b9c431f451f945a99be9f427e33906da88712b52f1c729846abde8648b97ac2db8fc3d8dccb564fef4951df6d8d7713e87b8299a06c555a804d14755373c5ca273992f09a2b197ca5d6721c6d046537db9a584a40700a3394fc18b7586106962a905c2e722d573470dac5ccca533524ae82971277aa7dccd5715b9eef32aad209ba4bab20f091ea607f8fdfc7d1dbf4b3496b17d15588f63217d84aafdec7e89d208380589e4c6510f24b8072e4",
  "5.11": "3591a772a51d23f03d5d80f0:b49edda4e1cd1845cb4682e93fb330b2:b75b1adeefee4b861e864be099ff663a225e212040f04b303481fda4dcc35f486c90bf88ad6ed5c3c2a91f7e3f1f5b0d5a528102f47ad7b32067f2f971836887cf0731fe74b4317c411b26a61222b5d5f7b3e099f48701dc3bab3356291625301b78bd3ab0f46c6ff4299b6aaa2a2b35e005c973f908633dec87d1170fe0fab5926a8263bdffdb428157444b4c0408dc9234126b2e668cab8ef71e2b32fcc1b787a4041ab80aa2660a9bc4518207a895927d0d78bf59b6bead1dfd7af1bd7c0d2cc885c951b50e945f08c2e3e3d11e278decb6811973e39275b831e031be49acbdbc8d698021eaa0cf5b808829760dac671cd6859ec07969b4c21d248894ac42c0a4829fedf64d550edab2ae13644ac983d7ee4825bc0beb037d62d084214833985dcb67ba48732b97bc2343d1eb6e2063fa6f1da2e1508feb278ddfc52c8356d072a5358b21ea411b075085f7ef2a39b74e1d3cfa7609eae8a11b864668168dc4c91a3492d5d7efb637cefdd68dd7e55c7750d79d517e37537b6eb504b234c62c569c1fa23dd56554fb2c5bb449ff9a78a6d7f9617220c6de319423101c882a953011936e22075ba1f556cecbc7868d9357b15e744e1dfefd92fe48e197016d8585bd46ef3061805bbb92bff429b699",
  "5.12": "f0d2247eb6d37af2a297b081:af61a6d0b63c118cdd70dd9926dc8134:f47f9bb71a7ab25f9e45afade9ef7fb20f4163fed1abe67ff3c82e67a1646116cad29be54e0cfa7fab9f9c0b7553b551465a237c65d9acff2bb6f13f74f3fefb5489d1909c178ae5eeb5a5dfeaaa8ea3632314ace01a4bfcdb4373c48e492bcd98b1626646374a331dce05dc369f8d5983cc87cc5149697e4f38cbe6a07289285dbbd64b7b5ec5c827afac2eebacfbd49e9b44bd12e77d678e3c989df43f39969726bdbcc18bbebecd286f5a8ec45748198201e3bdce458211e5d5f2a2c20652417d1d3dec452d784dc04ca7fe2407e6038c6149da7c2e06c1eaa1a4d57129edb50a2afa51c7b7c7a806a2f01f02e1b8806552384220877fc2cc8b2c187ed42d81c99632450ce2af4d257d80bb185d2ef0453114b3922a51448ba69efdd01b85f40548a8818490caec8b49fd7418",
  "5.13": "ce95602767906a5b291192d2:a96d0e5aea5af886c4d9b582314a7193:a8a72b95c0e434bad1b6f26e2e243642d8e60749b6abba8624cfd4ae6e1603afc03ad31b783891f3368825e420531f95a6fe7cbb30b33789241dbbe217b9be35398df024502058f656adbcb7b9e7c518da41d1f80d25d0fe5b6a10882095d630f743fe539c4f16f5a320c80013db8db2633cd8001b6a593031cfc07a4ad88144650be09d8c6a2aeb0ba259c9bb478b2432db243f15b2f998cb5fef50f6ad31334438e76ce84cce6ee2b472a1e717040e7f0f2485a6d9c215cf10d70bbd21a2adb13a0820e03278ddbf124e2a8edc4d70daf431a8fd0e723cd944481b18c96f6828cd8bd593664eecdd98a70dd369210009afd8b67c58eafc",
  "5.14": "51887d91eec7ff48273cda40:5e7769062701ceeb010e21c28ca8cefd:996ebed65225e93db29c91e59f844904c437b30ab3a10e185dfaef38307ede98fffb0203c0d6635ee08677b7b09e5cd5134bf2daa13d0394c5ae8b78940e5f8eed9e80168541ae2fcab8313340b0563e026e1b553e63239bff4a7472236dc746318944903c56aec262c9cc71c7b061c8ef3ae2c43902791548c491912c6cbcd2f1fe475522260243d0e46f221099b1ae352aef21caf819390fac78b60518dfd7b20355b8a505657d6b5947fd0f129b94a3393058358212fc73a113bda1e9bb938e69bbf53ad7838226a532a27930987a809c8308ac5b44ba2c975c9dfdeffe5e8e56301ceec43e276c84012d31b9c9aacb33b51387dfd39e5eb7cf109945f3fdadf1f845a4ddde17aa832f7b1b9112d140f60f36bc7e3cee196460691411ee1b3026e92119f2dea095d971019c71a24ade3490ecdb9bd78f2c1255ddf09e7676d30dc1c238a8f2afaebf367f1c72f5e50b4a490f17f6dba96d235b86798c4ba7b234c46189f60b9628c87e47b449dff89fd5ef0c6ecb70e7d4ecfe3000380f7ba297",
  "5.15": "d928237e33ed428cf92ca2f9:17887f69d3a0805cbb801f1dc350d467:b572e98a9e074a0ecfba77d87a5a3ad9eabd53055539b779a1ed49b04993a958e46267700366315ed8b26df7010071ddccb1aa84273403db304cf07b2375a64375c953772d61a97c211dcd725ed000d3fc80ee0c5dde7c102dc221b7bea3066e7b53db9f336cf0aece1c54f9d3b783c4fa3eda6b4906bd97dbf5b82dbacd107e836f4dec719b6450f09105fe5dbb211e798127dabf126ef82b039bf077451990d0d4c16d8b8afec44c402f4d95d75e4826167375a82075249de1490a785865c75fa7e8bf46acc32ea5e82bd93f760c9f924ec463678925c0050ac0d11e602fe01ab1e756983d5bc03db3f4f0b1d62ae78b9b4120e907d59c56ba968a41ba90d54e225bbc5f47d7901736a1e8f4e29e2a7a217dc915a9db779198797f35a73958b289d504ca51f54c90121f23f4201f372b5b6f7ae45acbb0dc10dec346290d8b913ef641051db7a016fd2746bb7d2687f97d1a880dc7ae0511ecb337174100216c4b55aabef01d9999218f0267c79e346c8cf953df0ee0f98a8d90cbf110ced8eabaf0f339a73f38c81093b4539b7ccf10d091d36a816036840ed49631f6f1d3f77012a795ca5e9864c3b3fbdf5e5becbd8b100326",
  "5.16": "c159c44a3dc7d02b0a61f984:3c3227dba281fb4561c6b9db5ca1cb07:cdf32451873d6a226efa667b7ab47b0564a92d597af3e3f4c13ecb3c40cc5d45e05f4d4c9c59f2e5f1f5d0dca8e8123a3dc98b57d4c25523270a8a725051549216e30386aece02a637835646c2cbd3db8f1e985cbb259ade6d3952d03cea657add459f5ed178e2e3c9b9838a46b4f34370b3b0270111dd1bc88da2ca76cc79dd21e28904e82c5e6af9bebf89375067a680105c159861315bb46179cd342887",
  "5.17": "c9e0d627a9f90f47e0dfdcf9:47773b8f614f83b0f11cb90f71d7275b:99dcef03f2858b378ed9ae382d2f6a50bf3a69e6096053378e2e615b5f45d884c9f48c09a2ea679fd5edf001119072039301c4e8f1b92f0b09126c43ae1f3f6c46a62c44f7a3ffc7b0857bb5a22ece10b179a5862b7448b8efbc13cffa85789384525905f5205bb76ca5ab55d20f629bb134fb879d140cc4c41821476a3b54a79d9553235b7addb721350d75f9b572a9ecb83d2c63dd357f5057ade139ffa8f88f0320a4c741e0eeba7530c135aeefdef84e38dc608b7b797567fb7793bc1f2f282a11f2c4ed507ee3d3a2c7fb71a4679466707b58b85f15df117e0741b6ae5a8bade458bc30b62616c0985d38bef561cfb0fa24a16d023c1324f2d0b055d8581a1caea0970c48bc9a36a7",
  "5.18": "7b5a6289da8281da5a7d13f6:5c3bea694228efa4a2e1fd901da34d53:6594f821e2b97ed64d080c9aa31772298c76fb360c97edeaa7052e6c5390b3dff956b16ca8d310d4984eb8166c9c6e48f342c74e9d4222de8ec0c7810bab619d2a47436cac4f436019e53a31e15bcab744b2326cb31c5175a8b07258ec660354c5a904eee3b8bac69f88d16f97295ffdfeed5d24d811f2a39b1afc41bc893435076f5d548fd02bbd7add9a59845f9efe685182e89207ad1e0c435f82fa07a9d5bc0b3cc8127cb9ed995634d511bf5e5fa1830053e039fd8ac8cf655109b03b3efcda227b197174b51aee15dcea21d4cbade7e953b5cb79373560f7018dab1ec7657bbc4477f5f9e9d89854e0bc7afa5d6bcfded8d5af1257dd8c78c023ce8fe82c68d1e0f02b97ee5989364a473799f5d414c91dfe987db9f5774764d70e64e791104320e2d192bff29eb6046d5f3fe078ad4799e9dd379be49f167b7af5de8f79814782adbb762954873a1c7328aec252038cf2ebf8f7c50ed5d7e3236183c3452b674550b98b68b83e2bb16af2c128a3f24a70c36d8712fcdc0242e2cc59364edb311ff4852a9c44e0b406db35830c9747b5",
  "5.19": "788c4203d4de701961386343:8c2d4420df0a962c98f6983dc5760177:edf80bbf94d2e004bf4e370afd195fb9642c66c21bb69b98fcba1070ff6bf1bd32293e9eeff637e96c170c55aa8e086297017f112127d30a071f75e0ee1005d89aae8c3ce8c5d7d3a9c91d136c0709f814dc935112420aedbfe8b631551eb3c9a606d7446b3bae9dc539b5d8ac14bcc9075e690aa33edeef91408f36adba6ea33195b814ec7085499b25390d515ec1461b122fae1e0a2f266c4304bf7c0d32698904e82f445974bce4fdfc617eb6d394f210351bb3ac5d5c33932a65f9ec9ac6244dca305f25dd6a91a31aa27a4a0baead527800aef264c111d07a8d0601b7269e1a22afc2d18c48a83e566f44a15c5a58a57a2532cfcae78cc4b5509d7bfe519b7f4937da3e7512e67e376efb0ef134ffc66401c255402eeea3f11c27a8ded867f196c89f3d16c48cec4994d65b531aae4efd00e3183f851a3609858161fe7eb16fa107f79743ffefb08635f633f3bfbac8e9740e43600ff3d9d47816603c50476f03a28b2d269f8748ef939cfcfb0bd654e9b0c95ecd6f6d",
  "5.20": "af7a30123db1dabdbd6ca5f2:37fe8baa67d50eb4cf81f0c535627f91:caf430b85b683d41451e8469b2cc087afee80164938be2cc67ee5de5290342c851a817f301a816ea47d8bd8bd5c31e0bdb11f6fa799c1e2821d580d639011284282f8198c88b5098b89a0621d8a5ec80b603cb29dcea273f54108a2aea8e5ea012b8fea8410105c595d4792ed0837d5a8837c161f5da619b97c422eac50320107f9ac72a3077129fadb1368b5b37c605c98014737668c2dd926785284c17b0beb4ca3fb3a5be0411397d7449a2186ebaa528806459c1cfd9d9e0ba3ad75a435669a0a10cb0c1f817c5fece5c05b53f419195c8c5a714057e84784d348107dd477c5fc1f71f40696c9038a8d3fa9da7be4327b4b6d9dd026ba3ab45f668e9f7378cb0f0c60a05e09ec584fb5add0a1cc616f0886b0f4826c1c7c5ef5467e72268373c8062fb9fbd3cc0bb975204bfd2afaf9c9c913c034382db462aac1d468e33fb4b4e4fb89f26c86315664accc804516873706a08eea33c70886cfefa55723960cbac2f",
  "5.21": "44e87671dbaf49ba6f5420a5:b58fcf163fb3f6a91c6fdce00d790ebd:f9c878b8eccf98f7990e9722fd15e76abe0e9b5153397aba5102a59c535c3542476c31a253d98d57107956823ef4de1a3d4c871abee45b1bc8b3d2654e9c41c4b743f9143c70ed2f25ca64d2d88102890bc86654846852adc8148281defc6510f149b2cecbffde698806d168c31e75d6cc42f26d9ff4cb197be3f8311e61399ed2d8297598a0f1310c351b9766cacd8f0e313168863c2905f9c8e3a081bbe42bfb12591a802c18ab73526240b1fb3c95de3c00ad0ec174249f2050b1b11f69380a36d084d039aa2be32f8cec41ec09c65b67b3f64d7223b7950484b093435c51d17cd8f594cd12af805868462f001201af846579d85d3c21f947fe2c6b6b1fb9194369b7b92d7010e5db2de32b954ae0aa9c7bd4863be6d67b4e35de1063538b741bfdcd20573b169bed48498385d27e4655af46435eceb586bee5d6dcfa5f7147c2d111a61a20d1ddebbe7fbea08df0546c8226a1f00f7c852ffdbc430516ce04b37e3e0662fe06078350bb5cfbeb48f3e691165e941ba9f8eb6b5a254cd2c76ebe4d299bb4935567f23b2e22da94e50aba92702a621e24030ed54dd8ea2736625951039755cc22ad175ac49232138d458915911903ad85eb6fe6e989983605af760595dbb72bfffcbbbd3f8a9bf18b3cbafc600d3d426b577961390bbc88bcf751bcf21468d52cadddbbe90e0149b9776605a2f499c3f6cb68554b79eacbbeb8a982acfd91aef58b43df6f8b449ee0ea31773eba851184f1f157cb18e2ea07c42ff5238f16",
  "5.22": "6c6b185ea19cf7a2aadb6c30:cd9bc668c530312b489d820be3c0f0aa:42c61602bde91d9dbc1cbd27a397ef1adc273b8b85f1b72870c26f78552a3585b0b817dbdeb7ab90b2141934b1bcb7a98056b8dbcf5f8bc05f96e5db96b6a84d79bd6f40097ec5649780799dd21e64fa07d8a56445136d45c7d1bb4ece51fd5454f2953169e589a7d364eb773ee2f4c72321aaee008df61d4b64916ebb84f247d473fc4ea11bb3e8ef36b86353a60ba3ab9fa97006ee6ef04fe80673f8b45fc4977823fe145eb8397343ab7f0fcb78430e133a0e7bc9631054422272c38e59402912dc777c386a3b31fb8af020338705a1cf32a8b20a774759426ddf4cf31b5c36789e9cdca41b6cf5cc6aca633e25d78e3494fce66945e9e3601ed306c4faece4dda00f23a36f",
  "5.23": "f84f87634574df524003e6fd:d279a9f2b0b03068dd14d689130fe37d:b9f523c3a8ed3561075959eb74983b9f9a272114243e043a81bdd8e2fa847737342a27028032a121a23d1694039e565f1420e249eb52db493aa4d69a3edd306eb21170061fcbd000205d84a1bc5ce4a7b70145b775471d54e57f19c8183f56ef6bab4668cd9a5bfe3cd8774bb8286dfd704d1f43f05d5acaf612e4769d91b80ee76f7291a532f791d01e969bedb24830d133724b83c420ed560a2362e40ea4cf974c6acf0ceb979165e6d74c43f8da5f2ed1b47dcb4497a45809cc996574a002aac1fbe482ba7df42f17b668498c4d82d6a193d67df249032e952fde4aef8f41a7357e1fee4f18e2c8503b2fedd039a6b66ee242fd5b61f6d49bfc32667c36d34ac75313e25cb51f0ce929e58d5eab67057b05542ca90de46463dd981e2f35e7ced1f58980407c2da9682a27714e8673643db67158090a875defe56b69c188bd9565fed6bffd0927079612bfc68f20c0912d07b363a830541396d8ec0e87730027d3b6ec6af1450242b909607c9470b167a1f28e2058bb99e5ac4eedb75dfcd5060c903d510dd6087067d405b875b470f8c21078a1cd7b942c",
  "5.24": "07400ec3f3f3b5d0e7877995:667d856a8cd1becd45de21fe383189d3:304c00b4dbd1df1f559dbbc4ba7e65acc4678d5ae50f9cd1d0b2f9979fe56cc776eae2b2f6b0f472bba45a4f24e50dde9d81c6b5e29c1e06d63619e99b90779a2cd6b0e3b708f9a36117cb93196d407b25e929101ac12b1b355dda3219a28a9335a1c52c6686638689c267f66e3b9b6ca82d7bc8bc8d11dc7d8285289bdc9ca7ef91380d3c892e2b583af10f83a6265fd0031912bd178fb65f8ec59f12db9ead112866f7c2b47a9c3a1bb89518deb593938bba0f19462c7f51f0d6fae86fc29720956cbcac038c7651dd3e37c23eca6768b851bb645f26541a981702e14137ce19531c52aed149a59ef57e298a570c3abe20f64cd1e06073deff688190af49041ae248d7c1d2411993446b458d567b6c6d25a889f5da2bbeb2b840d30e83c6150b65f3fcdd148a3a01b2837b7a42530bc2f031a7a29ba21fbbb94539fc",
  "5.25": "eaced9f2f7cf64f89551070b:df2d37983fc02bd65db54ed7a174864b:1a156c694cf114d3f076d22fdba2a84d04c6717e9c352d4e420cb68a75cead24b4e9878998b09e65964744f008f3f53f2db15b267a5cf1411415703888ec243735dc41ba2c6e27972889114f6dd3b14ff360e023eb5c5a9acb3724438b0693142504af16965551caa8979d3cd66c614d5fc27d3567b7a79d707e3b4b5284c9c9c4ccb630a2c77080ffb17f81c272ae30565106c77001acbd561123a06ebd6f5689e1f11f296a8f3a68075361c573a3d4d7c1d6a31080a3f47f9981856314487315d288d6b05aad984570b18f07d435718ae767d7cc8502f08b80486e340eb1d20d79212e80a79b0c881d3699c8ddf28d6794d63e72dc887f2153fc6a8b5ba710fdaa3b2938beade2b0495a3a05a559930c9c2f4f63271004d6573f4d335e6c746bfd3cbb1ff9bcb13131da0f50c9a59089eaf4a64effdd3fe055b5c41706c967ba31e40ef8d2e3dc163654b32ec638af64c86ac0178f4fb19f90302518",
  "5.26": "400c61a63e9bbf551d1ddb73:b066099ec4fda2589a4d50a5a69ebddc:6e11de8a309c853c8c096fc76d2f4d9ae9cfca53114e56908fbb84c83f481bd33ecfe79f195e267f9e8ec43de173647a66a4172ef7dc5a67c9de1d25077ba3f9a9a9e30fb2d9dd2c994286f59788246661a4687a5f8de0de8d23d18bd337a50ac6ac962160df4da07d15310d3ffa76028dd42aec824258fd11c5c9c12bbf429836ddabd4b904a420f8fe26c28bd7f1a635804916f8e68409212279b94c6eb303f3309cb9751c051949ce12d6e27de3a383cb9bd6a1d1edd1e93de2e73f714f532ed98cb9cf2541c19b948294cf371714bd8618ca36ba793af26fec15c15951e582ab7524b4da72e3ac194ccea7355cfaed23c3f71b51f37470c6639af59df46b3b8f0bcb95d4ad06505d7c1cfb26d6f3d9930e0638f081b19e81305f02bf6ede7986779def54ae5bca7963509ebebcbc725725d760a981795a76e72e3475e84e9266f714",
  "5.27": "de98398e8bc2038bfc1b8370:02b6791d63b4865c785f7e6a101fbaa0:612d5e67a083f5efba8c863fde7c53a00c45c5c97f8699dcba25a151ff317c6662d0584a48dbb7208a7ec0ed4083a64f4d95d4548d73cb2e8167ed069316067f5d8c7501c4926841ffa8149dbae08854beb759e297e426cbc43ab65d346b0aed2c2fd795c22bf265606de372ae2b37d02a2765af894f10e5c8e2d592be3f730c5ed967719b2f877907e7577479fad3aa16e55dd25a803003dec6d840416e8f168eb8ad7c120119d254851bcd38dc46ba1b2acadfe29b9b4d69bfeea9c1601c268dc875a016ec96cd18e3647092c74673a3d1cc2bd6bf724c058500f91832a3fdeb6392870ff30d9e4e66f46ec7f6a3de1e7b1c6d71869b594ac6da3eeb8700dbe64e3d343bfb8fb65a251fa801e888cc5d847bf7653ff2223d1923f0600c09113ff10a167a8f2658b013e09c08074227dc52389d0cd1bb42f816d5fd3d915d0bfe5ff17181ccfe4a315cc30647bd01dc6352948fedae4210bd336cdaade7ce44f7fbd48b23664a8d8b9c78172851d620264fd392e08f20feb8ee0ee81511734c044ae9c1430ea539cce530b362ce3a8b4065e830b8e826cbb6774853c6263eec961461365db3ac2eefe6818636b229fb90d09b4b502dba229956933852b2cf9b254357640adb99079d7bb632aaccd5903b6f4ca7429462120978228c60f2280d75605bfdb82923ab2fb5a4a8f7d941e822c41861533773dfc1aa7fef57a45c77ed33b029da694a188f39219b24d3c30eca707c94360d3b5d234d495548d041ce73927f48464fd9920fce4e2a231ad6",
  "5.28": "b9e47bfdfdc30773d159cd00:41630c18cdb528696ec8465ea7902de9:9f19c3b439f75ed7716b99769906d2043a5057dcef0d63330621c3ec70d78eb0b6fa17cc113fc9212c1fcf92e096d5429431940ef228195f032840517c8c010f7b07b98dd89c343877502b2c93b32f00a3f661326c43d765d23b198312ac400644967b44fc60267c4c8631b77137c9f095149cc676f93f7f9324ff48474b9b0b6edf0c6dd0e7601f0a38c13f73956a35406c02276fb8a8b46a46e02f1a2d5fdb23f2bb3758d7dedebb03f741241ac3f55229a7144aa303152512c1d7d8864114a36a25652d124bc42c64e1fcd08cf0116f57b0cd81e083b31f75b0b7be02f3f563dfb6b8cd20171f3cdb5353532c0b174e4053e2facf67d1ab4199b8ad01061e2df9a2e7004abd924b7d722cea78c6e32672a9fc826b282483d1cd14a65be1ebdd581eee4a7f3b9e3e10e6bd5c8b2692634e9f0e32a0d2e877",
  "5.29": "efc6c13de06fec7e0afac2cd:e8989cd8428779951dea8763f5ee11fa:d7b06ff0b5701a33ceb5b80b5540eab405454a901775bb2afb8ad87ce555b277ee84bd0d5690f343fb9d25d87129b97d01fa2e16ee4963550d53449bca99ec903ff7be348f0dfbbc813e8c7d6df07b24c405e9b72e907866632794e59912b3e5563f12f9bcbddf1d78d86605923ee07674308765d99e816fbd1bbccc0e86fe6bc42aa79a86170b93be7f890eb36de283617526f29299160be8b30476d3e1e8d93bdc82085422b0ba57c1a119aea6fdbfa2f725f714871bc531f9cb0f2a34bc76e7899878866f8eb1ff899ec27f6a4ed60b866804aa56693dcd4ca1508f02d63a0e59a6b17583c7a300ea015c0e3a3c2f3a48f32e3f2ab79279a4fefd85f4244b5166abd553e1bc83b5a44b6ea86c11ed5d847a075847748e4542b84a",
  "5.30": "9791e38b9bd77b5c43e7d964:a79b4b4624069c4940a7cf416268058b:2476bcaee3e8f65a9b3711a931c4507f4f4301f49bf2ae85c395248e921a1129f0d219f66aacea56937ef85b4bc18569ed4a37a11b1096f1992321416795f019ee4fc8a7249c4112c9d9d7629a2ecfb9000b31f92716531675deb2326c93704f35d7b12b3b1b307d9b6682af78b232d93f2953208635f8c3cd0a47e1967e8d39fb0162e72f0fc6e788b90459fc5fb41bbf80c33a026549f3df41ffd648a087299ff1a9c8a6ef2b1b01090606b3c32b0e8ba4b868ef01cb685fb0af1d05e599d9fcdd6e0ac7d9f80ba34b484497dec8e11f892a2fc960c745b1bc0fa3c9c2cf6b784252923822a6736a5608fcbdfd",
  "5.31": "071de28b2c8767c9d096f4a9:be966288c8d6254add4a0eaee4fe4ed3:77151204e2853b84e6e943a62fdd72286ec960632a8f0ea428e1b6cd722cbd783a420a9815abf0fce04e760015299c031d08526b2c8b2e3320894f0611a78b7850ab6a1ace81d638642b4cba967c1e7cb8d2435afe8c59213fffca007cd87f996ca965f4d60d64d98210ec0fcbc9ee98fbcbc29b89910a364257342599575a6daaaad2f93562ecb45db3f338fda62de9893ce0860500c9ba4d151fb01595810b29f3c1a302e04df8015083003a3fa959e9b7148b2789e8a547e35842fcfa7b3841cf64e6e31f244276bdcf404a46b669f7caedfdcebfb41794f733de20a1ae0f4f0c4b5528ec4745c329a5b26337638719ef682c45d262c5c2f97669de0c8ba1c658ac56845d541d5b18413ee5ca82067f2e0309a77985a522e547080a019dffcfb161e03429d7bbfcf35865204c9bbddb7717444d260a6601534fb3c121a3fdb8dd3ebb7c457f29cbb3d836cc",
  "5.32": "db117eeb71748f28dc0c27b4:3815a517d2043f7f3e8b0b6a60f0396b:cdf6f36807edef1941207ea571f7fd142a367be315e34e3344b17d8a392e99ff2eabe4840e136114744db4ab2e38df369391ffca40d67d8c0bc110aa2e933f79bac95a24d15081dcac0b7f2ab49d493105afe92c661385b3d5d7a75b20f68028bb3bac9f02967422ce1f50438f527079b082922d8b11344b4d5ba49520b9ff84244ac265966d3ac5317e49d93285bde8e7777214c63ce64de9c1dea8e8cd2a69702e848be01ab6d93e8e0a1cec20f54d567d744bd152ca04bfa37f15e840ad3e26b8caef63379222aaa2d203410a0258be82cd405484257eeb3932f6c77be3c0129c8ed5f4d46672b2475866d3ee7ab5f6028431ae7865aa37e253a12b20ec4e19e2d57d29fef177630db4cf49dd91f3f19271196b741d4ae190b725d63c21ddfb959cd63f989a277da56f600d155a",
  "5.33": "7aef04331e259f35ff316307:9e957befd1a72f0911ff27be4ba64550:9a147c63792eac0cf18d29a9fcd32dd55d9e1f338197cb5f0705b46c8ce79e61b8982e4a703c74b2ed3d3a3b5d5d365d8d0bdba2b49351c85ce04e534832a4b902c2a80a95e10c979e6cb731d7f12fec92b6b2cb5728498b8407d8a97ca21d0623254a91addcf928a7cce8806680804189688905723af85780f430e5b88777ee6b2d4d1750917d31738b497d5e70afa229aa22f2749b8c72f57b456e1d78aa28293e64950abc654fe086271ad23bff9dfc51cc588c000c7e074d1913e3423726bfc5f728a4bdab254452d1ecab96e4",
  "5.34": "b0d59b91917e4ff77aedb4e6:bda5e53dae89f6dc4ca86e4e2973e112:4700317d632d439322e6b37dd19c69ec174eb88c41d286e348025f25321484e51caa1a5169626a1b0779041b86abff12ac61200c9afca2d58e1039f7564a0c357c7686e2ba8575ff191850fe23f76755a4a200c7e91a85f8ff7ef0b23fed1581e6ac6dd5571ae4b8c841e046f8d0aa55f80543679722f5c372bb52e7db2484923604d1f8234a0829ee3a5ab6ba490b7258a780e673ee990ec624dd3d1da6c7fe160dff0b95c2ef375617e69b90b8637fec2739c33182574edc38d3dad6c84f935c4755c84bb7a464195251943f16af501211f266366da29371547844dacf0126ce94bd6ceb9ccc455afa6e6656b6065b7ed16fdeaa27c1326d9c9d0dd01870dd92a60d3092941329298afe2878540ae99f33a58627d4a524153f8f3f399c45a2f7b980145de4ff03",
  "5.35": "4fa478d573402eb6ecfa98a8:cef9bcbbe62cbfefb521416c634d5002:a1f2161d9a1d4e1c7b83a847b77e3c9a9fc75b199d86165c33b878d0551da1329557442e62db23b150f57cb4448b69b095fadae43a47ed9fc72dcd31fce5bfe78380db5d345fb57672d343750d6c31478ced7a944f5935cbde400005f15afa3cc793723002a44052d0b47d5278398a53a7c3cf1dc02901ceaf659136f04d42b50a705afa02a90e450a18c03ca0878ea2141e815b78d089e0ee587fe02de21d3bee1d7d94a4b1cf499b7e30469f8f650ce236ece68d2de754b29b5ccf43b9c3e56c94a10db0dcf5fc3b899a15daeba67fd291532aee5acd7654c06de86fc1999bbaa9edf700da4fcb7a78cd9427acc7761198b1ef7a713fd3fa8cccd6fa42d752c1875ae8c94c500a073d5ef6050822f82946933fea158d773f64d0a21aed4b5c05b91b02092f930b3033fa3824755ebec3802cd2701be03129b5d828c2a2755649fe268929490a9b3bd2d3e17210da91f7562b2bd88a72db4686db9c3756cb25b54f13e7646308e88e95a1a356217c872cb6118264eb540dc86975e303737c8d252d424dc321d1d63e42fc6d3460d37b87415b33cd9c",
  "5.36": "3907cc3fda0c308f0da40d95:b2999eb92bd3fb1ec20376fa4effa87b:9c56da8dfa335257e67d576fc90bdb28ee31cabafa9cd25f47925990ee9be456372a09f9f3bba123c8856efd51a0fb0e75f098d72acbe55d52d006788fdcf3ef0f74d6ac93c5d9c2d70bbbe8fb9aad9585601884a1e78c97d6254982e640f1409c12f10fde088a075fa4c4f2fd5f7bb697a6507bd13450d237643fe6416a6db40195be2cdad08717c3931d0b57f4620296ee8f24d7c32dbaa3fe2b536a593ec598f1e79f68bed5e164016c7bda4c8df34d958ce79cc39193555b32c56d5dc7a21d52a310c502cf6f0694d57905b7b4cd7af100ae666cf66af9d4126c46782020571d0e3fb5727732bfec98982242290d625a34c89299c3a88de0495ca111c1113aa7190fae93b3c5bc127bac6b09280dc2e8b0fc512584096c83781c3d569e62c131c7665c7ef01d32ccfb9bec80043710abdd51058139c6c4a5ae02c4a48cef434d04790c7d4bb65584679fab6565f51a1529a3e98141d4d7ea0ba91ddd66c74fa8482024ffb88e573c3731d2bae57e21712dd77dc77f5eca1d9988758fcd62c845eacc042e9a",
  "5.37": "836754a1f5d865ed1b8bd40f:63241c1c5e7e04b1863e4276c22463dc:668e01a3f1b3495c5bee8a433f144d34301d089db1ade95e47d311d664b1cba27467798089501b29cd931af8ba0eef954438a1230535e0d6f2505df8b9ee44785cc150b22b96dd454a5f4fdbced8746f4c175be96cee2c6ac96a3e1567786b95f6dd1dd458dfc2ca32cf8b8dfb04d539206de3e764e1cf2c08fdded1cd3d485613bf6c0d9f2a564daf67a3c563ae1d24f77891e7c25e4178e50085f9e05a954e7132f6ecbeee46cec7e3d0dfc888819662da6417f32c0f93f3b8f73101fb8ff6e311569dffb00ab1cbfdbb7b7cdcd71beb67efc4ccfd56f9ddd9b4f9cac5f0d702acc6305608c8428de3b28c8381816d4e737540ed43a9fb566a4684128c371227219b7e5a2878d380e80adbf417b93fc87e298828386e40d5fc023702df5b7a9cb55bd1a04d48a68d35b328e510fc30a16c1803b15426d4529ae7e083456a2102919cf8a4ebe3a7e663af4b0dd44805851f36bbb4d48bc80b2e"
};
