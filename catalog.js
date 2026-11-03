// Каталог завдань та метаданих курсу "JS Strings Mastery Workout" (Модуль 6: Рядки)
// УВАГА: Еталонні рішення та менторські розбори надійно зашифровані AES-256-GCM.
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
  }
];

export const ENCRYPTED_SOLUTIONS = {
  "1.1": "af0e5195b5b220c8ad8b7090:aab5eba7dda15bd488371ea6d6ea6ceb:bea703ce70c7e53b923371e3df8a6a6389586334066e0aa2e5885a2035b1d8a59eeac7a5d725a0dc8a4269e66f1d53758da9fa3236dbb414e96f1a",
  "1.2": "6ddeeb1a207a6dfe1360c46d:d2e1a05cc1b6e9ba7dfb189bcc9ddce8:864c57585b4261f3947d11dda94d61cd7ad5f3e08db1e4dd284e1f755411a9c24d808d6fb6233c30718ad6e3c5cb406e52f7a39ca81ae9e31fca30f0c0c11f849009ed626e48b0ecbfb3ca46b30e33",
  "1.3": "c5607265c0ad7da0976eb9f7:162573c3b682baec55af5fd7f94b4fa1:e89a07568eed75682c2a7a049ecbb6b38f543fc932a280e8bc8c50c98ddf2c305380761fca31fc1b6882e25de36346d17a5430078c75788b53109ecd16bf5be365fd2db64ff5a12498b7811371a8878008ad0fbc3308e36688a2b8aee9868b33e88afb13c8eb3d8c1e",
  "1.4": "d91d33fa7765726637cd762e:ab358c3f25a5e9810c7166c0dd1dd69d:3068830353fa5e17d20238bda1ddda26b49569cb9898393400b46fe134c4bffa7c2d1e60c22528f02c2e7f4b2978138bf24dab466da5ff34e0",
  "1.5": "80248c51a89bc25f5582bb60:602238c3b935599f5a80690e7c77e307:08cbdf258c4bad0d1ddaef18175f0a0650fa5266cd0bf80e25cc9ee7e1f6b28c0f996cd3ea8a01da81c5d2c02830d5db65dd95c895a9a92a14a05900ff0df010c36f41dcf251d3e4f14667e1f72aa8840f2ce1c66d7bcfebd4367fdcc7b3543befae107001c6fb7fa167877e155c985850d27d61bac89f31a20c203b4fabf85b068926710df776d1",
  "1.6": "3e03562fe0da369086126930:89e337f98db301c108819c69aee443dc:487499b456c4ff7e89fb8838c69e788ee360550b34bde2fffa3331a61b8ee4",
  "1.7": "9cfb69a6ea048557b55f77b2:86f89aaac1cfbd6d68437c3d6b330499:3bc26c4cc8c5b909d47f92af80b0c95b817e870ecee6ad993a79f9e746",
  "1.8": "4b437824b3e75bebf2d2e5d8:cf7d2525aad2bb3ec2d6a4e0bec14394:b8c3f6385c0ded864bea306c7c4e7dc02a565241b9777123f509957c8eb6ab96e06f6beeefad245eea822b62d36c9236ede6e500c3d092df37b0dd8dd132a8ecd3238f653893d3",
  "1.9": "691e780ce146e738ea1d9d59:81f8f1e02f52ddc52d289adb74169951:651d60a1c2a0d144adacc747169214d75112340f6e5da344dea267e0f4441d10106d03084b0929bb6303c54bdbbed0ad6d2a1905fd456bf457d16c367abca5f2542aa593c5d88f7abeebbb6af9437042c6467db95d8fb44a7bfd28a3192c1f9b516fded72c688f0142cea4ecef8f68d59821cd8acef27b263802f94624c48f4a67c66288cbdad07d6fc44a75d158d0d030085670320c23b4681f4803ab77",
  "1.10": "f7a73dd2c3bf9113bc9345c8:9f8034e8bfded130b5b6312147701da8:608a6ad2c550b30199b27c2c19cd5c7617133b3666046b4786d039ce18127422530425856668566f11ece234f39b7fd8d5780f6d12076e9dc7ec2aff6d5814e036e27661b84da74cb7fe97e90cbd0e52b9f5a362e0cbefb3d6559e54090c9222c28107cf3cf147d150e1a97264bcd3d01a9e592f74eb32a0cf0602db5ba580c33a32294534462468cafd72b606f9706251e058768954be0ec4",
  "1.11": "3556b8dba97e9dcf5e61204d:0d3ee6f5a165bfdc58a59578d5155a6f:b6e71c6bd917399f60303a0551230029f4daa039fa4c86186c5292068e8cde558e5561044408f777614d086d3a04bdfee92e2fe1bb79bb217c71d82f2bff3e65d57589d7fa533955ba93de5ad7",
  "1.12": "b27f8e6cf52e16ec0b89c647:f8d99fce4f1553f54bd188791d9f6b3c:2c7c8ba25a03a914a4f9bcfb9760f30fd6bfcae40bb2f2d6aaf5c53f8089e065980bc4872c99e94ec4203aef7738c11133947853adf84342a7bc21adbfd7aefc49b7592abd416b1dfbed962ccf999c97fc14b00b16feffab3c61d91d9ece9c8f9e95decd44b8bed23cfe33d49ad2b5b2688743cfc74135d69b7fbb01fef82ec255e3eadafcc00008081d8678124c3b64c766db88",
  "1.13": "048465d616b61e65e8f319fb:f06bffab4a1c6c939eee17d1947cabb1:87f36e3c1c877619ef72f735a8b46ab88d518a8b73048098f527e524c4b67a2494736695a34e37c5141e14404b6ea34bf11a614f04d141f6619cb5ce0a133408f236ee9404192e2edce6e5ea7007a739feb840e4fbd98f963b25fd369145367353dbeb2dab116cdb9320435ed064dd4902786a0e8d55f6fd9c6c1264eba60549fd8eb6942fa75ae4aa9f6cdf8c9ba9b2387dea99c0f4ef76438d54d7821799d10f262dab00f78176b1c40f44",
  "1.14": "52dbb708e5edd422d5d42860:c1e0af5b7410f7fd7d90bf61ae02b3ac:aac9096cb8ab48cb47475182ba0280f8638c59b275dfde24eff76dcd5f3867382e014c241551d3ab729c243e96e073e1695c03809588a4d589404e2586a1a5a2",
  "1.15": "3c3a33fbdcdd8ae57d259d85:03dbcbd4effc08e5f4e330c9bbc7842e:b55caef9a38940219d91ee0084534226557e5ef43c7962943bee6772b1ea3a40e3726ef06c1a035e67c6678def1ce0177a6c66322b652b24414c40ee4bd8c6d4529dea010ab926d5d1ce3f823e936b4b12962afe0468e441cf6bf5a31724800c3f262e",
  "1.16": "62a74a3dec4c457fe2878d48:482e4ddbbecd2606153597f3fa6570c9:0e36229a2c271f4218a16244c51bba0f924d4dcd553cd9c390d5f0f25138fc5253fe9a5bab295f744d558a8d71194a8131891096b9a36d0b1d56c85d8ce353b2536960ca2bcb7cea36138734c5ae917e561d7206b3254b9d28a65717cf41e9f078eaa61ca89df43020b8d29d748de50aaaf99aa6c6defd",
  "1.17": "335762f141f2c4b3b47252b8:9e3a6d3d2eeb80db606262e934cc5957:ade05d6b84368b1b67946fdf588a52a762c460c222c032c4b442348d3e4ff9f811bd41e7d968429f8f7c5b0c3431389c6da7053658fbc67c9dece15eadf6ec178cd108cd64abd2cb5dc5be8bd849a6c461294a71486d7c17236be759fa142db0d6c65d",
  "1.18": "e7ad17e270b5a353c6fe984c:435d3c6e5dfcaedb1a2f71375c0195fd:f29bb7a14f6bb6b59c7fcd88c7485fa8d8bea06e311e5ec805e3e579a89978692764edf4ec9e156e84fc15850c7ec297d3d99fe21cb5963b2d837e6cfd2e82766eb3388582da32f501de7333214c058873ac1b9cd4046e3c37c58480bd9a70d20e15f5ba697d66d9bd574c13aaab",
  "1.19": "d7802590bc96f1ddbeccf1d7:9f622edacf3307c54319bf129684438f:f6d237db6ac3d8ad6da5e1b582de31f5ba49b3e6c773305950bd38139268361de851a80adf80d117f34e50ce7c4a6313925d618a85e862d26ab0ea0dd2377960fbbf14c6f3e804ea580f07bde8188b6f5603c0df4b40f56940142e9e7e843fca5983ffbe36d443",
  "1.20": "3c304f3cbc8ec9a47f8b3ac7:f211e114d4cbbb66ff804946d720d42f:fd3ec803bd769b9d807d954bf2c6db54f947a1f9907f8500f91354d43c1aa7487a361c7ece78c201e163d0e002cbe780040d19a3f0cfa452444ec5a7dd0bb68c70f358df8d5085bd2a508e5bb131afbeec17490cd3764278746e8b144a783baa0c58f1bc0e9854fc078cae46c342c16fb6",
  "1.21": "c790b4fbbcfdd0a5af739bfd:f9c497f113e7d505d210ba9fe3dc2000:d5c7edcdaec842ce7b08058509b91dd0c97c9ea23201c8c3e4d64da83decc6010d87e766aee9f3858c4a9290ec95c27e80ee3d3fb130e89c2fa14d83db488256769be4a29781f8295e17687e215faa027b885860f8658ab89dd6fb2cab7bc33eaf109e83e1c72c35a3de5182d47b0e9f8aada21888208a84a8c7d80ff3cb04d719691545b10fa73407e7670ffa617f22ab2b7ab5638fe454394f51a0a5035fa68f4843452a9884b050a9728e0bfe278616d0ace6245655e1dc66a853a550350009940ef3c6b24f",
  "1.22": "ee97d5ef2fbd8d6cfe7610c7:9be66b4012eb51f1193800ab5da72a28:7441c805877696b388f73dce9c30fc5cae5a80b6fdbaa4759c98ffc03ed5a2e19cca2d1518fa9cdf3e7652794eb9a376a7e1510ab2d04e7889209780cf4325e11a5a395610b6167161708f2c307db65b999cd8fc22b623bed1eae654177fbfc07a0ad38388a081c7773c6623af3cb4ebc036f90eaad4d839d1269074ebbe72a183de11116bf14b0cdda07afa836737151c8cf8a6d311206cad0d461d3ead100b80daf87eebd0ab299d59cc0adda741b311c7e9f185dbe76df09ab5c559392d0c3a58aa2ca115dfda",
  "1.23": "e2793b48eabb2b14a472adc8:437b9bc4a5ff41563508f93fbc0f2fb2:e2274231db61e8037c1ba6921065d9994d925c67d7c98e6cddcbc4d500b5ae4df1cdcd567328f475163ee1c49d632b8e429162ae4ba3c4d552991cfb060b8db179f0a020a1ec6414d843ac5fdb58b73b247f26667809b82100a65a1a2c64550d8011df7dbaae0399172ba0620c5ee8b50711cd7e4bfc0dd03f973f905904048887f977dd72f5182dccf499b5c5f7",
  "1.24": "a0ded84640f727ce4ff6212a:8a54d1ef58d7f88b302add587a7c957f:bb8480cc24fd7b3e03d2cf2d6291c454be1868f7329126b68565c1f10bd0a90d0431f75eab6362eafd17dbc1fe52b2839f4e75812b11b7eeace030714145383c89a8a3157e6d8566608256640bbe1decf173450a36e535b345f087a9ecb50c85f4d4482c607284b713f516b0b78b1fe91a51668e7b",
  "1.25": "0dedfe64d6eca1e15882c501:e4570aff24684a763af5952a6c3075aa:10e47a7015c1aca8f26452f5364e2623f8ef6ff382fd05a37614ef2a1f13486e4f92d9d395b479525e8cad3cd78d3833024d37de57ebdef090b885df1150b3ce966a25d9a501f515397222088d5d67561943b828dbda6c0c1030c7b0792109c7e0bb32c2a57cf01a85864b0d85beceb98acbe5e04e3efefbcd5f8d7e180dab71c911859a606d26fd9450f6da9b67222b75ef1be047357f09987a72e265adec47bb5a24c36ed5ae00b10535b1c791feccf166",
  "1.26": "a9c26ed90f7eb408d07da012:a391da2cbbd5ac18ec110e45d9c0cba0:0ccf47b9e8c58a1898bd9b740215d4a5b69101b927b31c9c858a60b18f89e2fa22c277efbf7f1670ec35f2bf4ff2d7512f6a080c32d2d7e4684a819619a56d4011c58ca78d4353ec532494e3bd2151b7e663296114d14f28dc2d63175193905d2f39f8c196837ca90010338da4d512af84dc5d5894dd659be52e5166ccfe51c592be4b218234ec2bf4c487a42541",
  "1.27": "5b9d1e67fbcaed884023251f:9423702ea784259c099d279f7443a74e:ab6873760fba0d671ba80c7884bc7e4e86deffcf36fd40f2c30a377328a171c816c5f500739379643b49e254de44922bd4f050c91f5f3033ec7be887580422128fe328ca21595ffcee6695fa1c9d1f0f8a0eb6dcf45b420ee65d0a32bb31046967f2666aaa79f758c6738c2fb7590ba78ee9c343d2c16865ffa42f1cedd6be08f00c3c215816c4b7676c7a654e7ed915d189ed5c2b568cf510cd4d8846c15db7d0153a9f32192738dd517db3e5f1431ce250a71bd114e7508b85",
  "1.28": "aa4b32217c6aa0d1333ab4fc:5422c370b141beb253f2df82e003e901:42c54539e3ef785e8b7d279065a2d7e08d424f7870d344ae3b24dd14e117316272307336976da7858e0d9a1641d666e8ccb66996e785b72e55c8c5d2b8e5356b30f5401a2e7f2d3ea1a4845bc95d58f9afa457d559340526f9cca2eb0041566c8f934f4da791",
  "1.29": "1c64c9bdace596767932dd9d:c247b192bd41d6bc2828e48453e8b11e:a45d831ec850a99b4c7ff4a595e02fea33ca229881ddd4645d1f1e803a28c8acb1c787c9d97d062bcad9fea465b808f50fc8c9f813ac15b32e058d5559f52d5d3aa3aad8c9cad0e89517f3f256bc3a308e0b7ac8a3055aad8e53a33d35219a736b726a45b596c9cf62b4d774ef847bac901ee43e006dc08df673f7a5c6e3686cfdc88f1498cda17be2f5527cee0f9fa22dc663578916f3edd82c789c750d1dc00bb4c1db2b74cce41dc820e97b6c2e40450ba77a8100ddfc2e72b3e9c7c600fb7081be3f9b73fa51ebb43d1f73bc69d1988d6920a0d8df5e9590ec634cfa2ab58a99c744ae5dfbcb7a05a58668f2360fe5453e510df57d4ba860fcdda915a9fee87feee716ddfef04316273a9cd30952464b3dd894365b5ec80a6b36a786d736b722d870d81dd478e60e7171be61fa25504805c2c5b3d6fe877d0871347530288a656137c0743e5a7b62e7ff8b9890b9c92b019a4336ccafb0f5510a51993d765863103dc5c85da3bac93aa79d0350e50db3da3c688152bc1a4e7306e0ad8066b3ff3a708f30b46c9f79c9029f4deb33a4a06e",
  "1.30": "2df0d82b086ec07480d7717c:8231c9c7f875d8e9eaad23436a922c59:ff69142efd5aad079d528c288dcd948e8f77f5946650e5d9ad782bdf27fd36c6111b99f0e1cce4629c8c736c88701f3226de4ab953b416650cf6d8971c4cfaf419f7b3ab15bc4bf6b82fe723896ee5133e027ec9875a5fe083e6cba003227344ae3f6743d17de744cbc954eefd2ffff3ad739940dc6798b8e008a8f367ade2080a730ffb7113a847580a15fad0b40a563d06029792",
  "2.1": "caac223b2a3e33294cb494f9:69b75a6448372a87db5510cfe09ee817:e9943e733a53d0387736f0b051cc8fcc72b108960621f97484b15f9475b497bff2593c0444e8d3ee0e06aef45d8d1b369e42",
  "2.2": "dc84d9f29ee252af5cd8aa20:8221e587db385233c909a0d150e2713f:57fdbce25c605b74947ed9793608e0b29fad1cc0198cae60b45e645fa72cd339d1081cfd33f1aa43e2be1365544b1bc7d92a1258b660b64825c7069200e43c79e56ce87a125b4835f734",
  "2.3": "04ec14fb0f104623ad39cebd:4e5dcc99097efe4574876e923eb7aaee:74dd74ae85fd9667d9b34e1017b9c5600a10d8b2548b312574559d54c5d55e96033e7c47c3931b13a285d64c3dad0cb911b892df63c3f8de97794766e10b894460a55f4bd193031d6439650c13688b9e4ac3e12ff52564ab4e2edafbf0429d6c924b7f6ce459",
  "2.4": "76e47bf8be3da7c28221ea50:668b9ebb5c71d53144d0b1d7ceb3cad1:ad3e2a1730460cd5b00b98f02860b4315152ddca4676bb7b66f06bccd00780a9620037221404eea1cd7a35e60086894f98f83954c75812050a6283f0c9f2060574e8b0c4c9ff488d0618be1ff997f1f598dc8308c2d2362afe2c",
  "2.5": "8b880715dcf003101e02dc45:7671434f2f338c1545221aff57cf8993:fcc1eb464b823ccfb30f498dfd40f300324bf05a655774feba5a1a5c097f3e2cb74d9ac37b0fbb152eeb75de694ef68339ef5f19a60f2181de86085f80b2842491299b",
  "2.6": "68cfde151c35c5d1e98ef0ae:5f82ab26d60ae2d55982de50c4d6390b:bd789a3752b9e5257acd5084084482e01a075d46a3547e44683469249d63dc71be905339e4ff95037d302ff7af21fc866ba5acfa6695bbbc8cb8fa9155901694c7e187",
  "2.7": "56c8a844d9978c3e1280f24b:9ecdb79ad9852e205763472abce6e22f:0c868cb933c8f906a116ebb20fda9b4b3058dfcdb637a66a9e2d94ed7e721a0e5deae2049b7c25bbe3ba895445f9a75276f5d8a78704b790aa97d625327d44150bdb99bc2ce17bcab035a4afb513da2f31a3acd380f130620d00b6ce2642047cb9",
  "2.8": "872ecfccd306e53a92a42df7:ccee5913f8faeb8af1fed1ee05651964:4ce55e3396738a8bf573dfd5dd2b69d9f8cc36d5b53d46dabb3242845c5e895e80f65ff7f3812fef632e2d62c58ce5c607623809cf40832f0fae46833b52f880ff719440861c2511e3b8ed26c39a61cec8911bf613b8f19c9ffe9932f647ff161a",
  "2.9": "f21ef2697cd309b2bb56b0e0:b1e9c47619e3c24f6edfa1472bb8673e:2f68138e513e0acaac9c2cdce6a9cd0d2af093d0f12d4e91c137abc4885eb873dc26760cc530847a3072a87f26ea6d711a6ce84aec9bfc67ae9966f21064513845723e16630462fcc7f4dfa38d0db1bd5b978403aad23ef3a1d2b6028d760d3c78194764c4db5fe748ef6df2eed3956b16dbbd403d17e50c03de1753d59c0e24472e36ed6e3ac62008f9a59b7719766d761bca4c246e37cba6e0e102f28f5ab47f2364ec73b974ab35301f9ffc0e3f87ba89682e5bf62a0b06722d81c1152edc0cc739072e4d07bffeaecc3e9db69010",
  "2.10": "f69f98e4b306f45827e33f8c:84349f6241c6bf2fdda3d93827fef41e:f3190b6bd006042dea79a28d444711a2686ba641488d894299f595ce1bc036de27f2ba9b726419b165193b37618bab963c46af9e20439d89670e548c",
  "2.11": "a2ff952c3f330b0c8c5f7101:eef8c7b9347563cb81c8c3190bff875b:85a129ee1b9f1f066db236a44aa5f6b2d46f86b41e736f0831b2b1984817baa22ccac7dba41582b66033b03e7e73bff796004ef73d9ba56524c86d6673aa138e22",
  "2.12": "539dc5bbeafbd3b4526f7bc3:4ac1badfb9d4a2ba0c159602d4d2a959:8517e8b208efb5b17a7e3496e3812ee5e456c6ef8e2aa70cfea256ce46435181059cacb4826bf5ef3e088dd4ee45f5e09dcad7144a4e1888184916e88e714b",
  "2.13": "4df319723ccae05c67a6fe63:7fbba347db556f3a51764ecf02e9d839:4e4c04a51c938839cec38782c1899193523d74e4e2a25d2d4644d83cc1ec1f835a8b64430bd6ef9cc96f2ae10442892fc026434d82d2040773d79b03c5ee",
  "2.14": "d58c417b689ebf946348d551:fa57099ff00a9d8e519ae2ac73885115:44b24e911cd85850f4cf5774bb38a721096f34289c4633793ad21ccf951ad9e651dc6e305d4476d35a0e0dddd1bf61924f98d013b34e410dc56875f4298fde6258870a9ebbc4f9962018fb3f8274e9c3882ebcd7ceb1682b43076e25c83b2de885c33cd486909b3e01fce4ecf3d4d6970bb9afd1e8c99b927c3b0b3050e2ba59527e2df587b527ddc56fedea1f9858ca5e55e0ac",
  "2.15": "b629bf964fc83922075b34af:9ad7cd1a3156e8b1e347484294a9a82d:42e5f1f3a57d5782d86c10a00177023327c547f5d97005e59f3489a7758b8d86f1112bf1798a700f3143c0fbc0ae0524aee38a",
  "2.16": "18ad147bf2e73f8d3b07fa8b:12e0faa8460106989f3f2db4554ee41a:860d76016a691caef7e52d016449ad9d913778bea7d55213f68246e0f83d192d1a32c627c91eab38a1f11d65749daabc2a",
  "2.17": "e67b029b16edad76f6ce59f5:22fc83d0164070007bd210adba5d1f32:9d3c580ae2c605a116889e0eee8f1421bfbaa22bdf9b0b1e047a7dcef10992022427623433afa4524e9203aec573b8f45f6aada588fab085071951ab7c7fcd1b82f2a5d7acbae9ee1e10c91eebc4b5",
  "2.18": "d97b702f95db52a06d6ea49f:6b71df8489dae7fc4d2b7aa1e0729f5a:fda550a5040a597076a8d245356af8dad85bc82c314f09ee53b86c3dfb7a9d337b08f9326c72f8e5554e9a37b077f5e88dbb1059d40cad91948ac1c09e3ba99c7ea60b5b516e2d25d86502ecfbbe950a64b5b5f3036fa58c73b26ece497165c26179e4900b5f648d90d329",
  "2.19": "d108f3bbd536d3fedce35d4d:ae6d78cab179bc1fe6f3e51a2c5dd6de:68c78f1dfadc31c624787bfdbee811d6f2ebc43d8c2e3d3ae9e57930e4c059af7aad023756a567dd74ee91f7f4fd3377c4718d393725e0652bc045a9bac862cb28146ffdb5ce98829d3a74bd6243349ae0349017c0b6370781ea1bb9653854738dc40643d9d916ef2fd3f16a55e929804d5923071018135670ed2362e18c66e473eb35f1cb60a8b62e42d46dc8e12b13fa3f4a370d5b",
  "2.20": "29d4d6d10cd1629e20ac8048:e33d7f3e5bbb739a085dbe3189295d5c:30b5068dfc475367169543c842d871094132760530ebc250565db1ea40551f922b4da45a3d8d8b9e2c584078e64c7c7c798d3e00f058951e0ab9003f07494d989fab408b1906dbc4bb95051627",
  "2.21": "e6fb3172a46e3a74eb846373:7e763f43a9e633c28b3388732465f30f:d8977894f9b26c8551c9e79c5ab62d760fdc21963d671a627e9fab211d42974cefc8555da679ca409cca26e82825a65372550c074b03dfabf1db",
  "2.22": "5abdf041d5ff47468bbee47f:160428ec180423ad40c26bf8c7816acf:391eeb0814e09ee08d4bdd9c6554a38efac8a3f4088aaa279789984af057613ad042e53c4975a020e4361ff024eb142ce46ea18f499672bdaa8e6012a9a0d585fb031a3b9c6dca6b743ca0ac3724b54007fe3ad65fd024ed5d28996e41cc62e7575f8951e54951403de60783454cdd46bfabe1b2122fe0b74f87ccf708806552c4eb7f48c967",
  "2.23": "fed5353e47afed04204c06ab:b590d3bdd367559d437ad17dc8ed1228:e25f58b5a9f8ee83c3a45e4c05087b7933c175e2516dba1d331856df6afaae545e80a6f56c8ac438152b921ae2a5e6a2ceb3938cfc9e2dc6fef1",
  "2.24": "7e7f388a548898199eb4c524:c448641a20b117d31841146fcb1d2b28:3961e86d1ceb0ccdc8edac3032913639e502e7ddf741dbda2df1bb57bf15cbd16ae0660700ea327fe38c01f41ef5a1b4fcb7906f07720e59f06237b27e3c7732140c451df0fc95aa9b510c7596c5a5c747082e089d4e509f10bd5d6c9826032c15",
  "2.25": "d85dcf2ecd907cbe62b92fc4:46968814b7ed37a4e3ff0e363c3a7dc2:534a7cb5435d50d3bf536e2eb203a34601877d76e62b73afd35e14eb2e36f8d4da81ca7dac256bb5305d3da5867e5d11c89a635febe79433e4fcb5fcd5a4b0ba275a9887c3714d83d79598a9f596413097",
  "2.26": "5c21d993c06d71ce8375abc9:3344f7bc6ab8b233f14f39f1e82c033b:3a92c3e57b9278bbcc12f6522349c203751869114a20d694868db33257886f3fad792d30235563324da64fe4864a806acab07b1eef34ebb2ea94c3776ff419026178c86b658b0c9495bbd3087d161c04d075b945d5bd3d9152b0b17d03f7af8d4402077152bf7ecfa37ecdfb817fbfb426ebe28d8835b8da89c9b0ca6a954983cb8e1de1a82341e2a98a44cf7fa33ffa3ec16105",
  "2.27": "e392d8d74e97e31f05cd79c6:99d909a9a254f3355a35dea18d0b50b3:0b3789fcab6b757e396ce66c168c0c80edd11149d1dff50fcee675eaf58f8803b7fc177deb7f4f77b319012a84d393c341ae124fe47876e1971c77cdadf94e16cea2499d97f2a65a8a9420073a2674f62daf3acae4f58c7f7ebf1027",
  "2.28": "b6c800951308f095c3908b4a:f470e1c779312f9590cf4a9fe255178e:9e564d612bbbdef75a664a7ef5d446f49b5aa36937ba3bd7392728f1657ca2e09d5f3593fdc9d75d1d4085cc8ea8ab99f81d76713475c4afe0f789c422332d2ae85ab388ceea66da5a21100f5eb4d47b29721b8016c5af84b6d990b5c35bb8e2a3ff96c379886173f3e40e3e768a492c219a9e175e040189cf415604f245a5d07ffcd52b1d",
  "2.29": "e5d8fc4e0d35d6b4b4d4ee06:b502df77216af2213a4578dcd6211d59:07bc7a2f8f9a79398f48331accfb50f1dd13c40e48af781def3c111199c8761dfaf3f187fee5018ce8eb89d286dd6f8bd02e48bd654a1140f64ae58a676493d50991bb2a275d92a02914b4ede2a17bc5cf749a239968702f716d4dc3c3e3b76d4d96ec67ffe70fe29a4fcdc822a1d72e83ca2d54152f91d5c9cbd01fd8d1318dc2a1cba28582c3e6d9e2e9cf8a766eacdeee04091f23607a4655733a759c54fa8d54e5c7bf0a93b636da134495f0596f7520a9be1c34703f643c583623e930b8d0f538d637a9c7cc186d09097f5c759237fe9e",
  "2.30": "10f6ccf7fd1a284c187f6aa9:8e6612aa7589e451606bdd27fc55ea43:54706c66370c0f393c98edfe241d011895eeebadcb57cc202f8a8210b698e7807bd85f230f399d2b9ef7225f3f435df4c60dc4cee1a93970415ef3cb8ec3119fc5c5a68ee77aee0c5e42b30c4ad20ba56d843aeb7bf47cd02a3c87ec2375c968f0e7",
  "3.1": "6773a076b4a78dff40f59760:36e395a1419c7e4a5ffe05b89e04888d:0371d5ffe70fd5f39fd77e2b6caa48525efd291d76542ab3e7ee1af155092b2a26b719704bd205e525da0f096760acac185db03728b6ae3a45c737ff837815a804fc978e41927c6c6e7d63758a81ce5220ba7df40318c72a9efda1fd14ea8e79976b9fad01abb942f2",
  "3.2": "77e86ea4455af197c736a0d9:28f8369b17075d83237d93f2b0c142e4:77184d1890fe3efb48614bbb930e8c88a0967a72bb8eb0f078ff5b97c442ac4c630da594174dabc8b7b8404087e75bc2c28efc1ff818e101dfb304a23530dd5593746d0df9b1e78f8fc68e3d65d58cb2e368d9240aba27688da5330fe0ec77125c0d17ebf47fb48be2b28d935e734435d8b2e6",
  "3.3": "bb7691d7f195f829f55c5f67:26004cc1a81820b0ac3b4cbdb7231c5a:2d2cbefb8c1de1f5ccd22fbd07884aa3d88f9c870b7efc2265a0dc73ee7c56423fd4bf6cb64067dd1b98f729c50eb1da40c26621f586e0e34835a66bc6fb29d03346602e965be544cfc15b8d47d1d19206ceeb14ea9966a8e8b2c472c6fb985eb9859378c1aec9",
  "3.4": "568653ffd9c41b4882c1b597:d7594eda6619cf991a79dff18d49ed0b:5a07e00b8d1330ffeb17c4499d0661e038d65b4ec737017eff5765ec9dc7652625bebcbd1d7bd0830a71934d3ec2c8e9a5572bd156902d3e81f02d5fd4ecdcb600a719223e6cfa8cb883ee27b29534a042f94a6a2b7c67b31e5aba2ae4108f7ae5bcf51d2d8acb1bd3d108bb1dc57c",
  "3.5": "2cc4a7adc6ef071a43909db4:5d83bbe86a46e9f3e36c0f3cf109c931:8e2bd6f6c0feeb1f08be0548be7c2ccfc20d97ed426221ec046f70f17ee72119e99e3e50db2f71df9f7410afe8a054494a7040f50dfa252aa607a6cf477f927cdd26f73ca1d226f5054b5b626255d28bdccd3412aed1773366505836861bc3853caa07c706680ec603cf4ddfec7f",
  "3.6": "3c27c842d54fbc6eabd16d29:957cbae258ba436ca7121abe52430438:2c5f21ef659aef916e5771dc950cac228bdf0e10e4502cff84fb43cc8bccac9c5a943d533fce7d76ac033009d5dac814860049cc9e691cfe83b26c72592d2ddfbe9d9f595abab73aa0916ea6aa785b90de84496248b67f5b42b740370c247198af8b10d87a33f7877f79151f1ec8b1d1f5ece1e82a24",
  "3.7": "b097669f03bd57b6aa4d4ad4:f59a82c56049ddb06492a92df735013c:d21ff77a4d74e6bcf9c2b6ed145df1a2804a6a9b3e21f8bd11276f852d452680add242ecd3ccf2992e962daffc4c3eda761471484e485384a15311d6832863192dddcc80d54c1714c3bf65abb14145e8c820aa653a636afa99a8a993d368524f49c4d004a0a9e7efb5ffc2bbd88abf4aa3dbbcdefff77694fa8af16e983f838f02f41f37572317d4ce2147124481e782a12768efb2fdfd8a561fc4b1d5021f9986590dbf9697a3f98d8d74cb1c929f6c78",
  "3.8": "d070f7d5ac3382c6ee4194a4:7f38d780ca09cc7fc57f02a221be2690:bf2c887bbedac5aa31cd98f1b042db8d1c8b84f3861b6b6552c80b9a6c49f0cef86866dbefd0d05a09c940c92093e50aeed7252fd1c08dcfb2273707ab203b14f353fe109d9a483166f634f247530c9ccabcc8906bfb75270cc1907943bc51ac7aada3115859abbde20b67ab2f6b919cd328e907c463562ecf0cb5e505cc4681c000196e47b03c9139ab57d2671e872e6b6d83ebe4cfa9fcb18b06dca9f8433f151052edb3eba88044c4196423b16ef62ed65bedf5ee606aa699eec2c77a60b016f4ba78f4aff310ef59363e371e0f5ea4be97367e08e3326cd3f48ab3cb2e54c9c5bfb577f728a0d42c583e53f1c6185fd00b367f9f557bf122cd8dba4239f7c897d96f175ba3c258747e390cb087bbab7731d2f604a8a94ee06c2a997451c9520db3142be6",
  "3.9": "4612c748b813f587929cc369:58b214c71b84ea5241dab20495b71c13:fb6dd6f50d571b80cd8c65b56dada25f30a96ed031fcb8b5f90689f0245ecc49c7640e06cdfaca81a90ee96403372054a01d7525312f4800d9fc38e99b86331a20f2bf3de636929ba3b6f58e5653505664a0855288465148961c82b33ff3f63a8ca933422fea9b676f172ca2b0eb0d9cf7d1183d5204fd152a87dc7061b4e638d227b09667e24c10435ab35890ed8146ec62b662648c318977be08d4212d2cc24fa709b8cc454d7393741735a6e261c6f27ba024cc49f72e92c119788420e2fa92d0a19a2ec85b39b64e00574fbd01cef574f99d7b96afc408c4caa0",
  "3.10": "50883b49b0e2618378dbb644:3b6538fb39049b40d7a514fc69664757:d74f64a0da0700305991a1270a5ae9f694e02fd197d4c3c47e834f4833b68c2288daa348406d7e8c93402438d6ae069d7ef3d1fd632b90750883d3d74b456f70bcd3eccc5ce691bcea5c6c4a96cb6431c45e",
  "3.11": "3ad21abc3c02a904f9bfc1f5:9b89f89d59e0493f53ca1764bf84aded:6562084a8a8cfe3146598643e6ab054c64f9d9cd67d348bcf3583a884400416c772a52a8d46db355770b0baf9766e7d943ed5f5f7361610bf50b92ca704c0362da2819f7d6547592177262124d8f5c1e7d4b4d333e",
  "3.12": "687c47f555b04f3b8a8f970a:25b4dc45661c7cac6d45647f44d2a368:5a2c85d478a59fa92d99d8a55d6732fcb75d36b87544121164c88bd28c29e89145c62fb4278dcbb22567c8e0ed8e4a5a9e2ebcdc02a4f991f508b9c6bb67ae11a2444a76cb203147aacc04f4b05d488491482145dd",
  "3.13": "37331be48a1358c320cd88ee:6265184d21fd7895c384fc664e100e24:e67025f1350074ad3b1eacc3f80ac382d21f11883a9c2c686b06ae22c3af8af76e70f0edd7b971b2073740eab97790b7cf0cb76bb92c332ffc678c41ee4949229c38a13d800d8c237a9b1d85c30f719057bfaf9d244e4757744e4167daf9d5345cd70ed50d838e61358ed3bf1a95a8bb3df8280c91",
  "3.14": "db7af7eff60311e63c3afb8a:4e616adcd93d8670eb1066663a2a28db:28f01b3f26098ea1b233a3afa1e7d39459181423305a1d9abe6638e143c9bf7c4848a9748d652ff26fb9a2c392ef0b0e43866b0158f3b4bf3ba023a920e0fa94041a62505621fb776cd19fd47e3867ab9331ee607d2db1955b96a45ec409f1827388bab4e8d9a5ef78970937ee0f0a1098fd30de71495a5f79be940b80d624b56ccf799f199da47a10f7f935130c1affbe09396d5be9d57c0e2746ebb73dd88be796993622cd0427ea826af9e3b24eb7a562fafe0b31c440c3aaa719fa178060b22a3c3a1802ac29d78baf0c162297dd7fd95278230127024265fb3d00246cb5e6c499e5a95d65",
  "3.15": "092678e14da72bd6a447be93:a594d28ed6a31036b5581c723da44729:64c26743849f5268aadb898416a7eeaaa3ab0b28d5afe5d80f09f98115649b0abcc4c16808ed34a81ac62f3157453d08f7db43322fc6488a600d2d4339518f6816c5921d95db527c99e3427ec1aaba6193f670f75dab5a0b222a8ecf4220849eeb8c9ef340de1b6231b6eede7d5248244eb23ef7e477739c220bcc6a1b618a99192d0b05472a5736c86b7d0c08014ea0413520e8ed1827b0fe782137e8c8df52b1df6d685fe37e590874dcab688467b55f2ae0d639bcfd2b1263451a4dd586b7683e53a4c6fdaf3b795bd1eb437e0b4be7787e619202915fc2b48f9479889aa560406ab7a7c557d4caacf1591fc4c86c1fb320359d1989d2d58e",
  "3.16": "86cd3cd7f7205cefeefed3df:07944aa18f2ee1b081f9927c3a1e8633:7e8b4aeedd73a293ec614f9388039e27c78f8561e32c66d94e41147abb5ad8d948288f7cd9a8cbfddb5e8b415c94b33318cd51dd0f64eccef85a8ccb796eba6f10eb6b3f2109cee400e1775e9d5c4ed2d82f974b74930342c622cd5f5915df961c847569a1c88751722279c14432bbb6091f68b88cf94da02a07fa950379dbb1595817be25e834c0695963777fd83599fbe7db338810d4978734dd5e10852271bd2cc93989ef8a22b5f8b5aadc70c5d9ad5ac5c3de45a43334a4e706b2e476c2caeebdb13bb10c18426015dc989ed2be7e3f8d1efcff65bdb8a8992fff1795ed72ab2e0c44034c223666f87a902649c87c93822fae8f0fd5be9d3234eddbc7f72d7dd14550a6787f20ce9c2885d6362a5a5529",
  "3.17": "b69d267d7c5a40cc0bd66331:5f61d576bac7ef6e64e464cae29401f9:7528e5b8fa8c359da2d81a7b1a8481fa0114b1b1ce3988aa5ec2496f8e6fe5cf16e50f50bdc0f90ff2604d8a524b762468a3832ceb5fa05205791b88104514b0626b107dafcbe6a0fc1e45c22d038552fdb08a923ad35da7e1756bf6f4cba3ccf831b1d24d91f38ad1a3",
  "3.18": "3f402bd929539aa6df565cd8:c41eb1afced4103e7b066b4754de97e5:56bf7d7f03162df0a68b59c06d9201f002fabda2f2d72448bed41db34de9099bfa9f327a3249151f6529651f28b4f3249861bf141885b027c72f9627f201ca15b2eda49261d935290a894e6d1df2267b4be2480ea9206cc95d103bdfbfc3671dcf1bf684301f78b3aa963e3b2c01adad2991a59349f4840d5c07d6b7e26cb250370b5a1b9a79974767522e2a9278138e9df2885ce7a1430e9bdd93b0029b74b9d3a168dd6bc63f3d3e5edaf7ae29e8139b2f9177f2004ad2fbc2d865c03f4bb354ccd1",
  "3.19": "93a1c34609a58666f8fbe92a:728e6ed192f7226dcfe03e5081e1a277:781fc5afa10b1b78591a69cdbbe9648a018ef4934d26672d827ffc1de0037a1d364fce896d11eb1ee6f8275bec13243dea6139dcd2d6cc0dde0f05721cb7f5dd2a86d42c8aad9be9c1cfc94ef03f479b1b6033f1be56db6a5d4624398b56b6467baa15797f28ed6de83c37d2004fa5378bf041bf6945fd0a664c4f331d74e1e56e3ef4d5daf751a4b4bfd516b3a33ec31f48cdcc9ec8770c13f2eed0a47e9fb960763e0723361c6414be04037fd0a91b09a362799a67d0102455d9ad9b150065076eed0de80ba40e091ca922ef175f7829ba5119f33ce3720bef81226440ced5b2120f77b6c3b4fadd70f44c5d50ef3b98a798d9f9c59bef1ba4cdfd9769e3e441af37b09f87d023862db3b8bce7a3c00681371ccf1a6b0124d08215e82681168de005a4f834df73c00f2b2823eba42604e33bad7c1d59fa9904be365bf3df3b4dbc8b5e8be8f2c06c",
  "3.20": "0fff65baba796fa8322e3d8d:56b5ed7e7498e7b49870b80984c55a15:efffbf29b59f2ef887912aadc4fd8bfb91a48b0a34f074e825fd8d739e25b2258fa5de7bb0c7052f547032bf3fe612765067161d97e462f505a035aa9dfc5f090ad397c12f7e55325c1cb50bc6e974b233a2e904d554f54925fa1079e9d155b52b9c39df14ac9d2d57d9ebf57c8bb1ab483a4477c499c366045eafe2ed83aac1ef13c8b00717616cc7c2ab14b86efd",
  "3.21": "8ba7eae0794666ee883bb4d1:1a9283563633369fab34d4eb8586dd97:082ac081924ec21c0928782171bbe3b0f0341e9060bf182c532649093dbc8867b0d833db251e226cb5e9b7b94cf13fc1cb7e57d857646ecacc9c5ba4c95536cbbf957c7ca312a4d6e3594f764f6d105651ccd7f8d69301092098d055c412ae8015680b713f92365a05100bb752fa621f5fa29dc186c7ef6bb58d0e602583143d042f62e00ec54c8e5f8ea31c0085f69d4e8021a2c6683357bf3ec303b4db804cfc963f8619e79577976eba19a67a148a02d44305c14426645cd73f6d45f82717ca162f8214679620310f9cc5be7b969fba24a565bb3935746450fe9070b3307d13a220341ea0877a98064d97bd2752d5b90f",
  "3.22": "0b5d42281cadc3b84ea15f72:7a33dc78d5321baacffc017d375a884b:6b3e26d4bc7c77f34e31194b1fe1b83f0364706e5a67f6211631211cc0b019bc2a3c9337a709d8499ac8e7f7d683aa1dcda85991843c588119c02a438d300477060d4a1c42290f49567f75412526cc31ce58c5af51b267a9ff1a363456cacea07c1bb700e30da41a650ad8",
  "3.23": "86985cd2a6fc302340362e09:2c25afd459e06800da4375dab06347d9:353a0cc3dad303cf2fe4019cf38219e7766399a816864d7e6e6d68e3becbba99ce43939a4f6aa3109c1e66b12ac9fd45c9a748e3ddfd06c441703fad72122d3b32198302f75e475c60867a29aedc2ab2ca37d98138db129a1233d251ee0dec0b6c8529de46a4fa88d5e077",
  "3.24": "a2ac20a475e93d9a2658da2e:db6cd5bbd67d14e622ea27be8165b64a:bdb75f45a0ea2a411306a0deb6a15ec889d6a9deab412c00aeef9b554513a6a13d8cb66dbebe1325b73a0bb9602539f523e3b24624cd5dbc19fa47761101f8e1fd70b58a0bff20e4a01e4650b745ff78b994446c4b76a203b287ae355544ab35936c5d3b87858506e0650d5955cef91cd8a6fab6977985cd8dcae6498adfb21ff2eb2ad2188768a428be21506903f0d6c3fcd6e05658e57b357cf183faa66fbee739124330237a13527793f94df7dcbe6a58a849520c39cc852289767256867ae20486f37688f9f037a79bf2f77839ff5356f918ced62bd66dee51c1f5e9c18e8ec4b845b5e62513d5cb327a003a0b0723d2a1113d3ba369e5b983d34506089cf0eb8bfab2371d6eb55ab09a4e20e398faf9a97e",
  "3.25": "50fde892c2b5b8298dd59c60:ae18901a3be464c703852704a644b9bb:e94465418aa239177e5e100fbeb6184025707ceeb597974f57db98d386fe37a291a94d8e892a45e58967a794839f17024b651ad4bfa7f553cfee66858d0f3d7689f0e8b2b9b3467fdc278ffd38c60ef41b843de54fe8f08573ca46e6284b479e5fe3377c3cec2c1a7491e6a6a8ab1e327618bb87e0d962bdb30f8fef6d704c671c1323c54f820c53f351f74f6c7ff04e0db6102e81cce1f1635e875d121195a8ba63fbb874861161b4ada5c679f75c92ea05ac50029518965dac26b2d436992256cf76129dff5a268c78856a1d614c7710667737878338b14e88a5b49651df60dab52fb3b701c682ca90e5d60f7c225a313bed888b507f67e71b01f220f567db69b777185aec7bc5a7db82dc954d714606cb7919af0251ab58f5bc9fd387a19158d20a3637fa96fad115fb896827079d79c67bfc8d",
  "3.26": "57d9a21eb96c00248c55f4f8:373db989b9db5d88ede32e81bd7cb5f4:287761135ed0eb6e882984abcc07d4611d95e3a69b17a25d60cbb4df27bbc67d3457c3ef84272cd2eed332b979254617533ef5c35b3aaa909eb1a960b2897ee129a6cbd5a29543cdbbab3c05f5eaf0751257d7ff",
  "3.27": "226beafd90c3ab8143540dc0:9b6353781ea11d3ea164258bdc9e8b3b:22a35a6ee19debc39ca66f36fc67210e741e240688ce58a50cc0d87e20b72123b156aa5dc496134976cfbaaa900494cb8f097a42e143654a08c4f9193b20048e6f3f59afb923efcb730e9cbc6b2cf4638cafa019b793550b2db20d1549dbd5b17c808d1c74a5d2531ff9229354adeb6eced919c6",
  "3.28": "cb2b2b74512faecbc9028fe0:0093781e39ac2dec1e038620d2770ea8:84cab944232f9961088a01b7c19322bc822c0c998ff0d05bceadd5b68a0e4a29be5c7e251a017064d586f52d606925fad36af9f97b9c7267deca1e7720b6803e0c9ed1baa132fee768c42cff1069ee9bdcdcbb1050e49bfe8c0cb76365994bf413a0e7d948d52ba1a79dd9e441924e8cafadf865a8175a6092570e6831d9a651328f9583c2103a578537f3684e0f8cb44e2ea3e12c0b3bd0f59fdec6d21ac003fcb15c99e16538d7dcbfcbfc63f3e2c1b6309b8ff38a24534a177f12cb3f9605f984e29d79e6c931407c79698d0714d98d7e40a3551173f8c1954a7017ad77be5f8fb016ffce383c46b5",
  "3.29": "12f456ef4a025727497bdb7f:adf65de531946a2775ae67978907fa70:964123c1a8fa70813c90fd4a349a821986523ad7ec0be3556c1130a8b1fa9449f6905a0204c2772af775ce38e698159b4da283c08a2b3dd6c5ea3b7897467bf9a6bf516ceec8270d0a89df11edee87c212a5d2ba4308aa5444c805d71ee988a17a7aa0cc3fb2fe1159184cbf56a7ffabd4a5",
  "3.30": "0499b5e1975e47fbe4ef3875:a0f4ad5cbcbba010b82c8ba2fd7f0cbb:f2963758f1abead02b2d0222a68a8cbfc4ea93f894b155341457e961a880be9e5e444b2fce47b3caea62525499e69285e6d1eb171daa7b1dabc7d11597082a9cda1a549857ca0f27403ce75b2157fad9b5f76d4e0c3797fb57552cd41ded4d4999c1651f9a31d86257ceffc253d0982c5523508df0e5c99d0f155b5171c50ba06739c1a6d1764dd4984920b101711a7c06ccf3b0b3e2f7c86a0479f1fb21ab0dc3243e68b353b8fb5236d8f84d8c20c9f18d1a31cdfbba4c4dc273f17148410987ab2106e23b912b1a93f4600e439c17008b36620efb95367b457989d22d177a05bfeec4671f2d8930aa25ff23eebdafa6f83d2a930dfaa03930f46a1ce6b9e1d7f55d6956c2625801e2e3677213f9448d3594847e37412d49a42e0648977d769059fea1abf9422e8c33c273c9074d2a81e23dd6ce5d82ea256349befcfe14663a2361bac2b9f599cbf4ada81781eea51c902e6fb0c52cdd9741466896110a32d449e40f0e8fdb08",
  "3.31": "adb3caa6e1bfc3f24ed35a6b:7d4c625c52da39125bf2966f076eb2f6:2c5cf82bd0da9c1c86ce9f0bd4de04b1fee8692ab5b74902853de1995cce3ae27812d606ff80dca410de46b6b2e5dd5650e3048ba15e38959b6efff07cdf9b0a5af9a89c5f3eb000042a42938221e9b81f289d4e4b363c5c2e3ce4e0ebeb1cf18ccfeca891bb9075cf97420cb729e971d2dac078949aeda9908c3cf229c21bc21c6d6ed4b7b56d8c05b4c184383a7a68292319cb5a0043506a562e028de548a5ec8067e7de621bdc72442bb670f0b0056e85a2138a07a1a7c739ddc24baab7b852437a75bd",
  "3.32": "62223ab37d502c2e24596212:c360b27aeffb0e79647ad9e3ed4c0155:dc51af5834a6e131340c42c22a16948962a46fd8045acee24afca5376978c47ec42cc4bf75eba6ae16a4d148b4eb6e8a5d081827cb6cf4a0cfbbda5e33fd96b138ffea8761f0a39f4218b2213d1e9a23423d969ef801bc65d62043a44de0464f79b2e749b23d8170ece34fa7a608f2919e0ce2e376c6364d74fb1d64342a37fb4323325c45a4bd253289651dbd3a412f9dbf5e1c85bb651557c0f302db72fa3149ea1b62ccf02a73738fe8b21c0af3f9eaa2f45ead44996f0800e3fab5356717ac958437d1a966d1dc2aa78ee2a60ec1c366e1965d253c2ae6f4570e3d9ebc7876ae74a278720d9f3ddb49b547d0204867d20897256096df7e9e268fb7159c35092cdb32114873a78583ff01b5"
};
