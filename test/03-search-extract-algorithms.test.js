import { describe, it, expect } from "vitest";
import {
  checkStartsWith,
  checkStartsWithPosition,
  checkEndsWith,
  checkEndsWithLength,
  extractWithSlice,
  extractWithSubstring,
  sliceVsSubstringComparison,
  extractDomainFromUrl,
  extractExtension,
  replaceFirstOccurrence,
  replaceAllOccurrences,
  replaceAllPolyfill,
  isPalindromeSimple,
  isPalindromeStrict,
  maskCreditCard,
  maskEmail,
  maskPhoneNumber,
  generateSlug,
  censorProfanityWords,
  toTitleCaseString,
  toCamelCase,
  toKebabCase,
  toSnakeCase,
  countWordFrequency,
  areAnagrams,
  reverseWordsInSentence,
  reverseEachWord,
  runLengthEncode,
  runLengthDecode,
  parseQueryString,
  buildQueryString,
  formatCurrencyNumber
} from "../src/03-search-extract-algorithms.js";

describe("Частина 3: Пошук, заміна, витяг підрядків та бойові алгоритми", () => {
  describe("3.1 checkStartsWith - Перевірка префіксу через startsWith()", () => {
    it("тест 1: checkStartsWith('https://camp.itstep.org', 'https://')", () => {
      expect(checkStartsWith('https://camp.itstep.org', 'https://')).toEqual(true);
    });
    it("тест 2: checkStartsWith('http://example.com', 'https://')", () => {
      expect(checkStartsWith('http://example.com', 'https://')).toEqual(false);
    });
    it("тест 3: checkStartsWith('Hello', 'He')", () => {
      expect(checkStartsWith('Hello', 'He')).toEqual(true);
    });
    it("тест 4: checkStartsWith('Hello', 'he')", () => {
      expect(checkStartsWith('Hello', 'he')).toEqual(false);
    });
  });

  describe("3.2 checkStartsWithPosition - Перевірка префіксу з позиції: startsWith(prefix, pos)", () => {
    it("тест 1: checkStartsWithPosition('const name = Ivan;', 'name', 6)", () => {
      expect(checkStartsWithPosition('const name = Ivan;', 'name', 6)).toEqual(true);
    });
    it("тест 2: checkStartsWithPosition('const name = Ivan;', 'name', 0)", () => {
      expect(checkStartsWithPosition('const name = Ivan;', 'name', 0)).toEqual(false);
    });
    it("тест 3: checkStartsWithPosition('banana', 'na', 2)", () => {
      expect(checkStartsWithPosition('banana', 'na', 2)).toEqual(true);
    });
  });

  describe("3.3 checkEndsWith - Перевірка суфіксу через endsWith()", () => {
    it("тест 1: checkEndsWith('index.html', '.html')", () => {
      expect(checkEndsWith('index.html', '.html')).toEqual(true);
    });
    it("тест 2: checkEndsWith('style.css', '.js')", () => {
      expect(checkEndsWith('style.css', '.js')).toEqual(false);
    });
    it("тест 3: checkEndsWith('script.min.js', '.js')", () => {
      expect(checkEndsWith('script.min.js', '.js')).toEqual(true);
    });
  });

  describe("3.4 checkEndsWithLength - Перевірка закінчення частини рядка: endsWith(suffix, length)", () => {
    it("тест 1: checkEndsWithLength('hello world', 'hello', 5)", () => {
      expect(checkEndsWithLength('hello world', 'hello', 5)).toEqual(true);
    });
    it("тест 2: checkEndsWithLength('javascript', 'java', 4)", () => {
      expect(checkEndsWithLength('javascript', 'java', 4)).toEqual(true);
    });
    it("тест 3: checkEndsWithLength('javascript', 'script', 4)", () => {
      expect(checkEndsWithLength('javascript', 'script', 4)).toEqual(false);
    });
  });

  describe("3.5 extractWithSlice - Витяг підрядка за допомогою slice(start, end)", () => {
    it("тест 1: extractWithSlice('The quick brown fox', 4, 9)", () => {
      expect(extractWithSlice('The quick brown fox', 4, 9)).toEqual("quick");
    });
    it("тест 2: extractWithSlice('JavaScript', -6)", () => {
      expect(extractWithSlice('JavaScript', -6)).toEqual("Script");
    });
    it("тест 3: extractWithSlice('JavaScript', 0, 4)", () => {
      expect(extractWithSlice('JavaScript', 0, 4)).toEqual("Java");
    });
    it("тест 4: extractWithSlice('JavaScript', 4, -2)", () => {
      expect(extractWithSlice('JavaScript', 4, -2)).toEqual("Scri");
    });
  });

  describe("3.6 extractWithSubstring - Витяг підрядка за допомогою substring(start, end)", () => {
    it("тест 1: extractWithSubstring('JavaScript', 4, 10)", () => {
      expect(extractWithSubstring('JavaScript', 4, 10)).toEqual("Script");
    });
    it("тест 2: extractWithSubstring('JavaScript', 10, 4)", () => {
      expect(extractWithSubstring('JavaScript', 10, 4)).toEqual("Script");
    });
    it("тест 3: extractWithSubstring('JavaScript', -5, 4)", () => {
      expect(extractWithSubstring('JavaScript', -5, 4)).toEqual("Java");
    });
  });

  describe("3.7 sliceVsSubstringComparison - Порівняльний аналіз роботи slice проти substring", () => {
    it("тест 1: sliceVsSubstringComparison('JavaScript', 0, 4)", () => {
      expect(sliceVsSubstringComparison('JavaScript', 0, 4)).toEqual({"sliceRes":"Java","substringRes":"Java","areEqual":true});
    });
    it("тест 2: sliceVsSubstringComparison('JavaScript', 4, 0)", () => {
      expect(sliceVsSubstringComparison('JavaScript', 4, 0)).toEqual({"sliceRes":"","substringRes":"Java","areEqual":false});
    });
  });

  describe("3.8 extractDomainFromUrl - Витяг доменного імені з повної URL-адреси", () => {
    it("тест 1: extractDomainFromUrl('https://developer.mozilla.org/en-US/docs')", () => {
      expect(extractDomainFromUrl('https://developer.mozilla.org/en-US/docs')).toEqual("developer.mozilla.org");
    });
    it("тест 2: extractDomainFromUrl('http://www.google.com/search?q=js')", () => {
      expect(extractDomainFromUrl('http://www.google.com/search?q=js')).toEqual("google.com");
    });
    it("тест 3: extractDomainFromUrl('https://itstep.org')", () => {
      expect(extractDomainFromUrl('https://itstep.org')).toEqual("itstep.org");
    });
  });

  describe("3.9 extractExtension - Отримання розширення файлу", () => {
    it("тест 1: extractExtension('script.min.js')", () => {
      expect(extractExtension('script.min.js')).toEqual("js");
    });
    it("тест 2: extractExtension('archive.tar.gz')", () => {
      expect(extractExtension('archive.tar.gz')).toEqual("gz");
    });
    it("тест 3: extractExtension('photo.PNG')", () => {
      expect(extractExtension('photo.PNG')).toEqual("png");
    });
    it("тест 4: extractExtension('.gitignore')", () => {
      expect(extractExtension('.gitignore')).toEqual("");
    });
    it("тест 5: extractExtension('README')", () => {
      expect(extractExtension('README')).toEqual("");
    });
  });

  describe("3.10 replaceFirstOccurrence - Заміна першого входження підрядка: replace()", () => {
    it("тест 1: replaceFirstOccurrence('apple apple apple', 'apple', 'orange')", () => {
      expect(replaceFirstOccurrence('apple apple apple', 'apple', 'orange')).toEqual("orange apple apple");
    });
    it("тест 2: replaceFirstOccurrence('blue sky, blue sea', 'blue', 'dark')", () => {
      expect(replaceFirstOccurrence('blue sky, blue sea', 'blue', 'dark')).toEqual("dark sky, blue sea");
    });
  });

  describe("3.11 replaceAllOccurrences - Заміна всіх входжень підрядка: replaceAll()", () => {
    it("тест 1: replaceAllOccurrences('cat sat on a cat mat', 'cat', 'dog')", () => {
      expect(replaceAllOccurrences('cat sat on a cat mat', 'cat', 'dog')).toEqual("dog sat on a dog mat");
    });
    it("тест 2: replaceAllOccurrences('1-2-3-4-5', '-', '/')", () => {
      expect(replaceAllOccurrences('1-2-3-4-5', '-', '/')).toEqual("1/2/3/4/5");
    });
    it("тест 3: replaceAllOccurrences('banana', 'a', 'o')", () => {
      expect(replaceAllOccurrences('banana', 'a', 'o')).toEqual("bonono");
    });
  });

  describe("3.12 replaceAllPolyfill - Поліфіл replaceAll через split та join", () => {
    it("тест 1: replaceAllPolyfill('foo bar foo bar', 'foo', 'baz')", () => {
      expect(replaceAllPolyfill('foo bar foo bar', 'foo', 'baz')).toEqual("baz bar baz bar");
    });
    it("тест 2: replaceAllPolyfill('2026.11.03', '.', '-')", () => {
      expect(replaceAllPolyfill('2026.11.03', '.', '-')).toEqual("2026-11-03");
    });
  });

  describe("3.13 isPalindromeSimple - Базова перевірка рядка на паліндром", () => {
    it("тест 1: isPalindromeSimple('racecar')", () => {
      expect(isPalindromeSimple('racecar')).toEqual(true);
    });
    it("тест 2: isPalindromeSimple('noon')", () => {
      expect(isPalindromeSimple('noon')).toEqual(true);
    });
    it("тест 3: isPalindromeSimple('hello')", () => {
      expect(isPalindromeSimple('hello')).toEqual(false);
    });
    it("тест 4: isPalindromeSimple('Racecar')", () => {
      expect(isPalindromeSimple('Racecar')).toEqual(false);
    });
  });

  describe("3.14 isPalindromeStrict - Справжній паліндром (без урахування регістру та пунктуації)", () => {
    it("тест 1: isPalindromeStrict('A man, a plan, a canal: Panama')", () => {
      expect(isPalindromeStrict('A man, a plan, a canal: Panama')).toEqual(true);
    });
    it("тест 2: isPalindromeStrict('Я несу гусеня')", () => {
      expect(isPalindromeStrict('Я несу гусеня')).toEqual(true);
    });
    it("тест 3: isPalindromeStrict('Was it a car or a cat I saw?')", () => {
      expect(isPalindromeStrict('Was it a car or a cat I saw?')).toEqual(true);
    });
    it("тест 4: isPalindromeStrict('Hello world')", () => {
      expect(isPalindromeStrict('Hello world')).toEqual(false);
    });
  });

  describe("3.15 maskCreditCard - Маскування номера банківської картки", () => {
    it("тест 1: maskCreditCard('1234-5678-9012-3456')", () => {
      expect(maskCreditCard('1234-5678-9012-3456')).toEqual("1234-****-****-3456");
    });
    it("тест 2: maskCreditCard('1111222233334444')", () => {
      expect(maskCreditCard('1111222233334444')).toEqual("1111-****-****-4444");
    });
    it("тест 3: maskCreditCard('123')", () => {
      expect(maskCreditCard('123')).toEqual("123");
    });
  });

  describe("3.16 maskEmail - Маскування адреси електронної пошти", () => {
    it("тест 1: maskEmail('alexander@example.com')", () => {
      expect(maskEmail('alexander@example.com')).toEqual("a***r@example.com");
    });
    it("тест 2: maskEmail('ivan.grabovsky@gmail.com')", () => {
      expect(maskEmail('ivan.grabovsky@gmail.com')).toEqual("i***y@gmail.com");
    });
    it("тест 3: maskEmail('me@domain.org')", () => {
      expect(maskEmail('me@domain.org')).toEqual("***@domain.org");
    });
  });

  describe("3.17 maskPhoneNumber - Маскування телефонного номера", () => {
    it("тест 1: maskPhoneNumber('+380671234567')", () => {
      expect(maskPhoneNumber('+380671234567')).toEqual("+38067***4567");
    });
    it("тест 2: maskPhoneNumber('+380509998877')", () => {
      expect(maskPhoneNumber('+380509998877')).toEqual("+38050***8877");
    });
  });

  describe("3.18 generateSlug - Генерація людино-зрозумілого URL slug", () => {
    it("тест 1: generateSlug('JavaScript & Web Development 2026!')", () => {
      expect(generateSlug('JavaScript & Web Development 2026!')).toEqual("javascript-web-development-2026");
    });
    it("тест 2: generateSlug('   Модуль 6: Рядки в JS   ')", () => {
      expect(generateSlug('   Модуль 6: Рядки в JS   ')).toEqual("модуль-6-рядки-в-js");
    });
    it("тест 3: generateSlug('Hello---World!!!')", () => {
      expect(generateSlug('Hello---World!!!')).toEqual("hello-world");
    });
  });

  describe("3.19 censorProfanityWords - Цензурування заборонених слів зірочками", () => {
    it("тест 1: censorProfanityWords('This is spam and fake news', ['spam', 'fake'])", () => {
      expect(censorProfanityWords('This is spam and fake news', ['spam', 'fake'])).toEqual("This is **** and **** news");
    });
    it("тест 2: censorProfanityWords('SPAM everywhere', ['spam'])", () => {
      expect(censorProfanityWords('SPAM everywhere', ['spam'])).toEqual("**** everywhere");
    });
    it("тест 3: censorProfanityWords('Hello world', ['bad'])", () => {
      expect(censorProfanityWords('Hello world', ['bad'])).toEqual("Hello world");
    });
  });

  describe("3.20 toTitleCaseString - Форматування тексту в Title Case", () => {
    it("тест 1: toTitleCaseString('wELcOmE tO jAvAsCrIpT')", () => {
      expect(toTitleCaseString('wELcOmE tO jAvAsCrIpT')).toEqual("Welcome To Javascript");
    });
    it("тест 2: toTitleCaseString('frontend camp 2026')", () => {
      expect(toTitleCaseString('frontend camp 2026')).toEqual("Frontend Camp 2026");
    });
    it("тест 3: toTitleCaseString('київ столиця україни')", () => {
      expect(toTitleCaseString('київ столиця україни')).toEqual("Київ Столиця України");
    });
  });

  describe("3.21 toCamelCase - Конвертація з kebab-case або snake_case у camelCase", () => {
    it("тест 1: toCamelCase('font-size')", () => {
      expect(toCamelCase('font-size')).toEqual("fontSize");
    });
    it("тест 2: toCamelCase('background_color')", () => {
      expect(toCamelCase('background_color')).toEqual("backgroundColor");
    });
    it("тест 3: toCamelCase('user-first-name')", () => {
      expect(toCamelCase('user-first-name')).toEqual("userFirstName");
    });
  });

  describe("3.22 toKebabCase - Конвертація з camelCase у kebab-case", () => {
    it("тест 1: toKebabCase('backgroundColor')", () => {
      expect(toKebabCase('backgroundColor')).toEqual("background-color");
    });
    it("тест 2: toKebabCase('userFirstName')", () => {
      expect(toKebabCase('userFirstName')).toEqual("user-first-name");
    });
    it("тест 3: toKebabCase('simple')", () => {
      expect(toKebabCase('simple')).toEqual("simple");
    });
  });

  describe("3.23 toSnakeCase - Конвертація з camelCase у snake_case", () => {
    it("тест 1: toSnakeCase('totalUserCount')", () => {
      expect(toSnakeCase('totalUserCount')).toEqual("total_user_count");
    });
    it("тест 2: toSnakeCase('firstName')", () => {
      expect(toSnakeCase('firstName')).toEqual("first_name");
    });
  });

  describe("3.24 countWordFrequency - Частотний аналіз слів у тексті", () => {
    it("тест 1: countWordFrequency('to be or not to be')", () => {
      expect(countWordFrequency('to be or not to be')).toEqual({"to":2,"be":2,"or":1,"not":1});
    });
    it("тест 2: countWordFrequency('JS, js, Js!')", () => {
      expect(countWordFrequency('JS, js, Js!')).toEqual({"js":3});
    });
  });

  describe("3.25 areAnagrams - Перевірка чи є два рядки анаграмами", () => {
    it("тест 1: areAnagrams('listen', 'silent')", () => {
      expect(areAnagrams('listen', 'silent')).toEqual(true);
    });
    it("тест 2: areAnagrams('rail safety', 'fairy tales')", () => {
      expect(areAnagrams('rail safety', 'fairy tales')).toEqual(true);
    });
    it("тест 3: areAnagrams('hello', 'world')", () => {
      expect(areAnagrams('hello', 'world')).toEqual(false);
    });
  });

  describe("3.26 reverseWordsInSentence - Зворотний порядок слів у реченні", () => {
    it("тест 1: reverseWordsInSentence('the quick brown fox')", () => {
      expect(reverseWordsInSentence('the quick brown fox')).toEqual("fox brown quick the");
    });
    it("тест 2: reverseWordsInSentence('JavaScript is fun')", () => {
      expect(reverseWordsInSentence('JavaScript is fun')).toEqual("fun is JavaScript");
    });
    it("тест 3: reverseWordsInSentence('Single')", () => {
      expect(reverseWordsInSentence('Single')).toEqual("Single");
    });
  });

  describe("3.27 reverseEachWord - Перевертання літер у кожному слові окремо", () => {
    it("тест 1: reverseEachWord('hello world')", () => {
      expect(reverseEachWord('hello world')).toEqual("olleh dlrow");
    });
    it("тест 2: reverseEachWord('Frontend Camp')", () => {
      expect(reverseEachWord('Frontend Camp')).toEqual("dnetnorF pmaC");
    });
  });

  describe("3.28 runLengthEncode - Стиснення рядка: алгоритм Run-Length Encoding (RLE)", () => {
    it("тест 1: runLengthEncode('aaabbc')", () => {
      expect(runLengthEncode('aaabbc')).toEqual("a3b2c1");
    });
    it("тест 2: runLengthEncode('wwwwww')", () => {
      expect(runLengthEncode('wwwwww')).toEqual("w6");
    });
    it("тест 3: runLengthEncode('abc')", () => {
      expect(runLengthEncode('abc')).toEqual("a1b1c1");
    });
    it("тест 4: runLengthEncode('')", () => {
      expect(runLengthEncode('')).toEqual("");
    });
  });

  describe("3.29 runLengthDecode - Розпакування рядка: декомпресія Run-Length Decoding", () => {
    it("тест 1: runLengthDecode('a3b2c1')", () => {
      expect(runLengthDecode('a3b2c1')).toEqual("aaabbc");
    });
    it("тест 2: runLengthDecode('w6')", () => {
      expect(runLengthDecode('w6')).toEqual("wwwwww");
    });
    it("тест 3: runLengthDecode('x1y1z1')", () => {
      expect(runLengthDecode('x1y1z1')).toEqual("xyz");
    });
  });

  describe("3.30 parseQueryString - Парсинг параметрів рядка запиту URL (Query String)", () => {
    it("тест 1: parseQueryString('search=javascript&page=2&sort=desc')", () => {
      expect(parseQueryString('search=javascript&page=2&sort=desc')).toEqual({"search":"javascript","page":"2","sort":"desc"});
    });
    it("тест 2: parseQueryString('?name=Ivan&role=mentor')", () => {
      expect(parseQueryString('?name=Ivan&role=mentor')).toEqual({"name":"Ivan","role":"mentor"});
    });
    it("тест 3: parseQueryString('')", () => {
      expect(parseQueryString('')).toEqual({});
    });
  });

  describe("3.31 buildQueryString - Побудова URL Query String з об'єкта параметрів", () => {
    it("тест 1: buildQueryString({ search: 'js', page: 1 })", () => {
      expect(buildQueryString({ search: 'js', page: 1 })).toEqual("search=js&page=1");
    });
    it("тест 2: buildQueryString({ tag: 'frontend camp', year: 2026 })", () => {
      expect(buildQueryString({ tag: 'frontend camp', year: 2026 })).toEqual("tag=frontend%20camp&year=2026");
    });
    it("тест 3: buildQueryString({})", () => {
      expect(buildQueryString({})).toEqual("");
    });
  });

  describe("3.32 formatCurrencyNumber - Форматування чисел у грошовий формат з розбиттям тисяч", () => {
    it("тест 1: formatCurrencyNumber(1234567.89, '₴')", () => {
      expect(formatCurrencyNumber(1234567.89, '₴')).toEqual("1 234 567.89 ₴");
    });
    it("тест 2: formatCurrencyNumber(500, '$')", () => {
      expect(formatCurrencyNumber(500, '$')).toEqual("500.00 $");
    });
    it("тест 3: formatCurrencyNumber(10000000, 'EUR')", () => {
      expect(formatCurrencyNumber(10000000, 'EUR')).toEqual("10 000 000.00 EUR");
    });
  });

});
