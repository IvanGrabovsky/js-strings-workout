import { describe, it, expect } from "vitest";
import {
  concatWithPlus,
  concatWithMethod,
  buildUserGreeting,
  formatPriceTag,
  toUpperCaseSafe,
  toLowerCaseSafe,
  capitalizeFirstLetter,
  uncapitalizeFirstLetter,
  swapCase,
  trimWhitespaces,
  trimLeadingWhitespaces,
  trimTrailingWhitespaces,
  repeatString,
  repeatPolyfill,
  padStringStart,
  padStringEnd,
  formatOrderNumber,
  splitByComma,
  splitIntoWords,
  splitWithLimit,
  splitIntoCharacters,
  reverseStringManual,
  reverseStringFast,
  joinWordsWithDash,
  normalizeSpaces,
  truncateStringWithEllipsis,
  stripPunctuation,
  wrapInTags,
  duplicateVowels,
  removeVowels
} from "../src/02-operations-transform.js";

describe("Частина 2: Операції, маніпуляції та трансформації рядків", () => {
  describe("2.1 concatWithPlus - Конкатенація за допомогою оператора +", () => {
    it("тест 1: concatWithPlus('Hello', 'World')", () => {
      expect(concatWithPlus('Hello', 'World')).toEqual("Hello World");
    });
    it("тест 2: concatWithPlus('Frontend', 'Camp', ' - ')", () => {
      expect(concatWithPlus('Frontend', 'Camp', ' - ')).toEqual("Frontend - Camp");
    });
    it("тест 3: concatWithPlus('2026', 'JS', '/')", () => {
      expect(concatWithPlus('2026', 'JS', '/')).toEqual("2026/JS");
    });
  });

  describe("2.2 concatWithMethod - Конкатенація за допомогою методу concat()", () => {
    it("тест 1: concatWithMethod('A', 'B', 'C', 'D')", () => {
      expect(concatWithMethod('A', 'B', 'C', 'D')).toEqual("ABCD");
    });
    it("тест 2: concatWithMethod('Hello', ', ', 'World', '!')", () => {
      expect(concatWithMethod('Hello', ', ', 'World', '!')).toEqual("Hello, World!");
    });
    it("тест 3: concatWithMethod('Single')", () => {
      expect(concatWithMethod('Single')).toEqual("Single");
    });
  });

  describe("2.3 buildUserGreeting - Інтерполяція шаблонів: привітання користувача", () => {
    it("тест 1: buildUserGreeting('Олена', 22, 'Київ')", () => {
      expect(buildUserGreeting('Олена', 22, 'Київ')).toEqual("Привіт, мене звати Олена, мені 22 р., і я з міста Київ.");
    });
    it("тест 2: buildUserGreeting('Тарас', 28, 'Львів')", () => {
      expect(buildUserGreeting('Тарас', 28, 'Львів')).toEqual("Привіт, мене звати Тарас, мені 28 р., і я з міста Львів.");
    });
  });

  describe("2.4 formatPriceTag - Шаблонний рядок з обчисленням ціни та валюти", () => {
    it("тест 1: formatPriceTag('Кава', 45.5, 2, 'грн')", () => {
      expect(formatPriceTag('Кава', 45.5, 2, 'грн')).toEqual("Кава x2 = 91.00 грн");
    });
    it("тест 2: formatPriceTag('Круасан', 30.0, 3, '₴')", () => {
      expect(formatPriceTag('Круасан', 30.0, 3, '₴')).toEqual("Круасан x3 = 90.00 ₴");
    });
  });

  describe("2.5 toUpperCaseSafe - Безпечне переведення рядка у верхній регістр", () => {
    it("тест 1: toUpperCaseSafe('javascript')", () => {
      expect(toUpperCaseSafe('javascript')).toEqual("JAVASCRIPT");
    });
    it("тест 2: toUpperCaseSafe('Київ')", () => {
      expect(toUpperCaseSafe('Київ')).toEqual("КИЇВ");
    });
    it("тест 3: toUpperCaseSafe(null)", () => {
      expect(toUpperCaseSafe(null)).toEqual("");
    });
    it("тест 4: toUpperCaseSafe(undefined)", () => {
      expect(toUpperCaseSafe(undefined)).toEqual("");
    });
  });

  describe("2.6 toLowerCaseSafe - Безпечне переведення рядка у нижній регістр", () => {
    it("тест 1: toLowerCaseSafe('REACT')", () => {
      expect(toLowerCaseSafe('REACT')).toEqual("react");
    });
    it("тест 2: toLowerCaseSafe('ЛЬВІВ')", () => {
      expect(toLowerCaseSafe('ЛЬВІВ')).toEqual("львів");
    });
    it("тест 3: toLowerCaseSafe(123)", () => {
      expect(toLowerCaseSafe(123)).toEqual("");
    });
  });

  describe("2.7 capitalizeFirstLetter - Капіталізація першої літери слова", () => {
    it("тест 1: capitalizeFirstLetter('developer')", () => {
      expect(capitalizeFirstLetter('developer')).toEqual("Developer");
    });
    it("тест 2: capitalizeFirstLetter('javascript')", () => {
      expect(capitalizeFirstLetter('javascript')).toEqual("Javascript");
    });
    it("тест 3: capitalizeFirstLetter('a')", () => {
      expect(capitalizeFirstLetter('a')).toEqual("A");
    });
    it("тест 4: capitalizeFirstLetter('')", () => {
      expect(capitalizeFirstLetter('')).toEqual("");
    });
  });

  describe("2.8 uncapitalizeFirstLetter - Переведення першої літери у нижній регістр", () => {
    it("тест 1: uncapitalizeFirstLetter('UserName')", () => {
      expect(uncapitalizeFirstLetter('UserName')).toEqual("userName");
    });
    it("тест 2: uncapitalizeFirstLetter('Component')", () => {
      expect(uncapitalizeFirstLetter('Component')).toEqual("component");
    });
    it("тест 3: uncapitalizeFirstLetter('A')", () => {
      expect(uncapitalizeFirstLetter('A')).toEqual("a");
    });
  });

  describe("2.9 swapCase - Інверсія регістру кожного символу рядка", () => {
    it("тест 1: swapCase('Hello World')", () => {
      expect(swapCase('Hello World')).toEqual("hELLO wORLD");
    });
    it("тест 2: swapCase('JavaScript 2026')", () => {
      expect(swapCase('JavaScript 2026')).toEqual("jAVAsCRIPT 2026");
    });
    it("тест 3: swapCase('Kyiv')", () => {
      expect(swapCase('Kyiv')).toEqual("kYIV");
    });
  });

  describe("2.10 trimWhitespaces - Очищення пробілів з обох кінців: trim()", () => {
    it("тест 1: trimWhitespaces('   hello world   ')", () => {
      expect(trimWhitespaces('   hello world   ')).toEqual("hello world");
    });
    it("тест 2: trimWhitespaces('\t\n  test  \n')", () => {
      expect(trimWhitespaces('\t\n  test  \n')).toEqual("test");
    });
    it("тест 3: trimWhitespaces('no-spaces')", () => {
      expect(trimWhitespaces('no-spaces')).toEqual("no-spaces");
    });
  });

  describe("2.11 trimLeadingWhitespaces - Очищення пробілів лише на початку: trimStart()", () => {
    it("тест 1: trimLeadingWhitespaces('   hello   ')", () => {
      expect(trimLeadingWhitespaces('   hello   ')).toEqual("hello   ");
    });
    it("тест 2: trimLeadingWhitespaces('   code')", () => {
      expect(trimLeadingWhitespaces('   code')).toEqual("code");
    });
  });

  describe("2.12 trimTrailingWhitespaces - Очищення пробілів лише в кінці: trimEnd()", () => {
    it("тест 1: trimTrailingWhitespaces('   hello   ')", () => {
      expect(trimTrailingWhitespaces('   hello   ')).toEqual("   hello");
    });
    it("тест 2: trimTrailingWhitespaces('code   ')", () => {
      expect(trimTrailingWhitespaces('code   ')).toEqual("code");
    });
  });

  describe("2.13 repeatString - Повторення рядка через repeat()", () => {
    it("тест 1: repeatString('abc', 3)", () => {
      expect(repeatString('abc', 3)).toEqual("abcabcabc");
    });
    it("тест 2: repeatString('*', 5)", () => {
      expect(repeatString('*', 5)).toEqual("*****");
    });
    it("тест 3: repeatString('hello', 0)", () => {
      expect(repeatString('hello', 0)).toEqual("");
    });
    it("тест 4: repeatString('hi', -1)", () => {
      expect(repeatString('hi', -1)).toEqual("");
    });
  });

  describe("2.14 repeatPolyfill - Поліфіл repeat() без використання вбудованого методу", () => {
    it("тест 1: repeatPolyfill('Na', 4)", () => {
      expect(repeatPolyfill('Na', 4)).toEqual("NaNaNaNa");
    });
    it("тест 2: repeatPolyfill('!', 3)", () => {
      expect(repeatPolyfill('!', 3)).toEqual("!!!");
    });
    it("тест 3: repeatPolyfill('text', 0)", () => {
      expect(repeatPolyfill('text', 0)).toEqual("");
    });
  });

  describe("2.15 padStringStart - Доповнення рядка з початку: padStart()", () => {
    it("тест 1: padStringStart('5', 3, '0')", () => {
      expect(padStringStart('5', 3, '0')).toEqual("005");
    });
    it("тест 2: padStringStart('42', 5, '0')", () => {
      expect(padStringStart('42', 5, '0')).toEqual("00042");
    });
    it("тест 3: padStringStart('hello', 8, '.')", () => {
      expect(padStringStart('hello', 8, '.')).toEqual("...hello");
    });
  });

  describe("2.16 padStringEnd - Доповнення рядка з кінця: padEnd()", () => {
    it("тест 1: padStringEnd('code', 8, '-')", () => {
      expect(padStringEnd('code', 8, '-')).toEqual("code----");
    });
    it("тест 2: padStringEnd('10', 4, '0')", () => {
      expect(padStringEnd('10', 4, '0')).toEqual("1000");
    });
    it("тест 3: padStringEnd('test', 4, '*')", () => {
      expect(padStringEnd('test', 4, '*')).toEqual("test");
    });
  });

  describe("2.17 formatOrderNumber - Генерація номера замовлення з лідируючими нулями", () => {
    it("тест 1: formatOrderNumber(42)", () => {
      expect(formatOrderNumber(42)).toEqual("#ORD-000042");
    });
    it("тест 2: formatOrderNumber(7, 4, 'INV-')", () => {
      expect(formatOrderNumber(7, 4, 'INV-')).toEqual("INV-0007");
    });
    it("тест 3: formatOrderNumber(123456, 6)", () => {
      expect(formatOrderNumber(123456, 6)).toEqual("#ORD-123456");
    });
  });

  describe("2.18 splitByComma - Розбиття списку через кому з очищенням пробілів", () => {
    it("тест 1: splitByComma('apple, banana, cherry')", () => {
      expect(splitByComma('apple, banana, cherry')).toEqual(["apple","banana","cherry"]);
    });
    it("тест 2: splitByComma('HTML,  CSS  ,  JS')", () => {
      expect(splitByComma('HTML,  CSS  ,  JS')).toEqual(["HTML","CSS","JS"]);
    });
    it("тест 3: splitByComma('')", () => {
      expect(splitByComma('')).toEqual([]);
    });
  });

  describe("2.19 splitIntoWords - Розбиття тексту на слова з урахуванням кількох пробілів", () => {
    it("тест 1: splitIntoWords('Hello   world from  JavaScript')", () => {
      expect(splitIntoWords('Hello   world from  JavaScript')).toEqual(["Hello","world","from","JavaScript"]);
    });
    it("тест 2: splitIntoWords('   Only one   ')", () => {
      expect(splitIntoWords('   Only one   ')).toEqual(["Only","one"]);
    });
    it("тест 3: splitIntoWords('   ')", () => {
      expect(splitIntoWords('   ')).toEqual([]);
    });
  });

  describe("2.20 splitWithLimit - Розбиття рядка з лімітом кількості частин: split(sep, limit)", () => {
    it("тест 1: splitWithLimit('a-b-c-d-e', '-', 3)", () => {
      expect(splitWithLimit('a-b-c-d-e', '-', 3)).toEqual(["a","b","c"]);
    });
    it("тест 2: splitWithLimit('one,two,three', ',', 1)", () => {
      expect(splitWithLimit('one,two,three', ',', 1)).toEqual(["one"]);
    });
    it("тест 3: splitWithLimit('x y z', ' ', 5)", () => {
      expect(splitWithLimit('x y z', ' ', 5)).toEqual(["x","y","z"]);
    });
  });

  describe("2.21 splitIntoCharacters - Коректне розбиття рядка на масив символів", () => {
    it("тест 1: splitIntoCharacters('abc')", () => {
      expect(splitIntoCharacters('abc')).toEqual(["a","b","c"]);
    });
    it("тест 2: splitIntoCharacters('🚀✨')", () => {
      expect(splitIntoCharacters('🚀✨')).toEqual(["🚀","✨"]);
    });
    it("тест 3: splitIntoCharacters('')", () => {
      expect(splitIntoCharacters('')).toEqual([]);
    });
  });

  describe("2.22 reverseStringManual - Реверс рядка через цикл (без reverse())", () => {
    it("тест 1: reverseStringManual('hello')", () => {
      expect(reverseStringManual('hello')).toEqual("olleh");
    });
    it("тест 2: reverseStringManual('JavaScript')", () => {
      expect(reverseStringManual('JavaScript')).toEqual("tpircSavaJ");
    });
    it("тест 3: reverseStringManual('')", () => {
      expect(reverseStringManual('')).toEqual("");
    });
  });

  describe("2.23 reverseStringFast - Швидкий реверс юнікод-рядка через спред та reverse()", () => {
    it("тест 1: reverseStringFast('привіт')", () => {
      expect(reverseStringFast('привіт')).toEqual("тівирп");
    });
    it("тест 2: reverseStringFast('12345')", () => {
      expect(reverseStringFast('12345')).toEqual("54321");
    });
    it("тест 3: reverseStringFast('🚀✨')", () => {
      expect(reverseStringFast('🚀✨')).toEqual("✨🚀");
    });
  });

  describe("2.24 joinWordsWithDash - Збирання масиву слів у kebab-рядок", () => {
    it("тест 1: joinWordsWithDash(['Learn', 'JavaScript', 'Fast'])", () => {
      expect(joinWordsWithDash(['Learn', 'JavaScript', 'Fast'])).toEqual("learn-javascript-fast");
    });
    it("тест 2: joinWordsWithDash(['Super', 'UI', 'Component'])", () => {
      expect(joinWordsWithDash(['Super', 'UI', 'Component'])).toEqual("super-ui-component");
    });
    it("тест 3: joinWordsWithDash([])", () => {
      expect(joinWordsWithDash([])).toEqual("");
    });
  });

  describe("2.25 normalizeSpaces - Нормалізація пробілів у рядку", () => {
    it("тест 1: normalizeSpaces('   This    is    a     test   ')", () => {
      expect(normalizeSpaces('   This    is    a     test   ')).toEqual("This is a test");
    });
    it("тест 2: normalizeSpaces('Hello\n\t  World')", () => {
      expect(normalizeSpaces('Hello\n\t  World')).toEqual("Hello World");
    });
    it("тест 3: normalizeSpaces('OneWord')", () => {
      expect(normalizeSpaces('OneWord')).toEqual("OneWord");
    });
  });

  describe("2.26 truncateStringWithEllipsis - Скорочення довгого тексту з додаванням трикрапки", () => {
    it("тест 1: truncateStringWithEllipsis('JavaScript is awesome', 14)", () => {
      expect(truncateStringWithEllipsis('JavaScript is awesome', 14)).toEqual("JavaScript ...");
    });
    it("тест 2: truncateStringWithEllipsis('Short', 10)", () => {
      expect(truncateStringWithEllipsis('Short', 10)).toEqual("Short");
    });
    it("тест 3: truncateStringWithEllipsis('ExactLength', 11)", () => {
      expect(truncateStringWithEllipsis('ExactLength', 11)).toEqual("ExactLength");
    });
    it("тест 4: truncateStringWithEllipsis('Long text', 3)", () => {
      expect(truncateStringWithEllipsis('Long text', 3)).toEqual("Lon");
    });
  });

  describe("2.27 stripPunctuation - Очищення рядка від знаків пунктуації", () => {
    it("тест 1: stripPunctuation('Привіт, світе! Як справи?')", () => {
      expect(stripPunctuation('Привіт, світе! Як справи?')).toEqual("Привіт світе Як справи");
    });
    it("тест 2: stripPunctuation('Hello, (World);: - yes!')", () => {
      expect(stripPunctuation('Hello, (World);: - yes!')).toEqual("Hello World  yes");
    });
  });

  describe("2.28 wrapInTags - Огортання тексту в HTML-теги", () => {
    it("тест 1: wrapInTags('Hello', 'b')", () => {
      expect(wrapInTags('Hello', 'b')).toEqual("<b>Hello</b>");
    });
    it("тест 2: wrapInTags('Alert!', 'div', 'danger')", () => {
      expect(wrapInTags('Alert!', 'div', 'danger')).toEqual("<div class=\"danger\">Alert!</div>");
    });
    it("тест 3: wrapInTags('Click me', 'button', 'btn btn-primary')", () => {
      expect(wrapInTags('Click me', 'button', 'btn btn-primary')).toEqual("<button class=\"btn btn-primary\">Click me</button>");
    });
  });

  describe("2.29 duplicateVowels - Подвоєння голосних літер у рядку", () => {
    it("тест 1: duplicateVowels('hello')", () => {
      expect(duplicateVowels('hello')).toEqual("heelloo");
    });
    it("тест 2: duplicateVowels('Київ')", () => {
      expect(duplicateVowels('Київ')).toEqual("Кииїїв");
    });
    it("тест 3: duplicateVowels('sky')", () => {
      expect(duplicateVowels('sky')).toEqual("sky");
    });
  });

  describe("2.30 removeVowels - Видалення всіх голосних літер з рядка", () => {
    it("тест 1: removeVowels('JavaScript')", () => {
      expect(removeVowels('JavaScript')).toEqual("JvScrpt");
    });
    it("тест 2: removeVowels('Frontend')", () => {
      expect(removeVowels('Frontend')).toEqual("Frntnd");
    });
    it("тест 3: removeVowels('Україна')", () => {
      expect(removeVowels('Україна')).toEqual("крн");
    });
  });

});
