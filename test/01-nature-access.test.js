import { describe, it, expect } from "vitest";
import {
  getStringLength,
  getFirstAndLastChar,
  getCharAtSafe,
  getNthFromEnd,
  demonstrateImmutability,
  isStringPrimitive,
  isStringObject,
  coerceToString,
  getCharCodeAtSafe,
  getCodePointAtSafe,
  fromCharCodeList,
  fromCodePointList,
  hasSurrogatePairs,
  getRealCharacterCount,
  containsChar,
  containsSubstringFromPos,
  findCharIndex,
  findCharIndexFrom,
  findLastCharIndex,
  findLastCharIndexBefore,
  countCharOccurrences,
  allIndicesOf,
  isCharAtIndexLetter,
  isCharAtIndexDigit,
  compareChars,
  getMiddleChar,
  safeAtPolyfill,
  safeCharAtPolyfill,
  indexOfPolyfill,
  isAsciiOnly
} from "../src/01-nature-access.js";

describe("Частина 1: Природа рядків у пам'яті, літерали та доступ до символів", () => {
  describe("1.1 getStringLength - Визначення довжини рядка", () => {
    it("тест 1: getStringLength('hello')", () => {
      expect(getStringLength('hello')).toEqual(5);
    });
    it("тест 2: getStringLength('')", () => {
      expect(getStringLength('')).toEqual(0);
    });
    it("тест 3: getStringLength('JavaScript')", () => {
      expect(getStringLength('JavaScript')).toEqual(10);
    });
    it("тест 4: getStringLength('Слава Україні!')", () => {
      expect(getStringLength('Слава Україні!')).toEqual(14);
    });
    it("тест 5: getStringLength(null)", () => {
      expect(getStringLength(null)).toEqual(0);
    });
    it("тест 6: getStringLength(12345)", () => {
      expect(getStringLength(12345)).toEqual(0);
    });
  });

  describe("1.2 getFirstAndLastChar - Отримання першого та останнього символу через []", () => {
    it("тест 1: getFirstAndLastChar('frontend')", () => {
      expect(getFirstAndLastChar('frontend')).toEqual("fd");
    });
    it("тест 2: getFirstAndLastChar('JS')", () => {
      expect(getFirstAndLastChar('JS')).toEqual("JS");
    });
    it("тест 3: getFirstAndLastChar('A')", () => {
      expect(getFirstAndLastChar('A')).toEqual("AA");
    });
    it("тест 4: getFirstAndLastChar('')", () => {
      expect(getFirstAndLastChar('')).toEqual("");
    });
    it("тест 5: getFirstAndLastChar('Київ')", () => {
      expect(getFirstAndLastChar('Київ')).toEqual("Кв");
    });
  });

  describe("1.3 getCharAtSafe - Безпечне отримання символу через charAt()", () => {
    it("тест 1: getCharAtSafe('React', 0)", () => {
      expect(getCharAtSafe('React', 0)).toEqual("R");
    });
    it("тест 2: getCharAtSafe('React', 4)", () => {
      expect(getCharAtSafe('React', 4)).toEqual("t");
    });
    it("тест 3: getCharAtSafe('React', 10)", () => {
      expect(getCharAtSafe('React', 10)).toEqual(null);
    });
    it("тест 4: getCharAtSafe('React', -1)", () => {
      expect(getCharAtSafe('React', -1)).toEqual(null);
    });
    it("тест 5: getCharAtSafe('', 0)", () => {
      expect(getCharAtSafe('', 0)).toEqual(null);
    });
  });

  describe("1.4 getNthFromEnd - Символ з кінця рядка через метод at()", () => {
    it("тест 1: getNthFromEnd('JavaScript', 1)", () => {
      expect(getNthFromEnd('JavaScript', 1)).toEqual("t");
    });
    it("тест 2: getNthFromEnd('JavaScript', 2)", () => {
      expect(getNthFromEnd('JavaScript', 2)).toEqual("p");
    });
    it("тест 3: getNthFromEnd('JavaScript', 10)", () => {
      expect(getNthFromEnd('JavaScript', 10)).toEqual("J");
    });
    it("тест 4: getNthFromEnd('JavaScript', 20)", () => {
      expect(getNthFromEnd('JavaScript', 20)).toEqual("");
    });
    it("тест 5: getNthFromEnd('Code', 0)", () => {
      expect(getNthFromEnd('Code', 0)).toEqual("");
    });
  });

  describe("1.5 demonstrateImmutability - Незмінність рядків: створення нового рядка із заміною", () => {
    it("тест 1: demonstrateImmutability('hello', 1, 'a')", () => {
      expect(demonstrateImmutability('hello', 1, 'a')).toEqual("hallo");
    });
    it("тест 2: demonstrateImmutability('code', 0, 'm')", () => {
      expect(demonstrateImmutability('code', 0, 'm')).toEqual("mode");
    });
    it("тест 3: demonstrateImmutability('camp', 3, 'k')", () => {
      expect(demonstrateImmutability('camp', 3, 'k')).toEqual("camk");
    });
    it("тест 4: demonstrateImmutability('test', 10, 'z')", () => {
      expect(demonstrateImmutability('test', 10, 'z')).toEqual("test");
    });
  });

  describe("1.6 isStringPrimitive - Перевірка чи значення є примітивним рядком", () => {
    it("тест 1: isStringPrimitive('hello')", () => {
      expect(isStringPrimitive('hello')).toEqual(true);
    });
    it("тест 2: isStringPrimitive('')", () => {
      expect(isStringPrimitive('')).toEqual(true);
    });
    it("тест 3: isStringPrimitive(new String('text'))", () => {
      expect(isStringPrimitive(new String('text'))).toEqual(false);
    });
    it("тест 4: isStringPrimitive(123)", () => {
      expect(isStringPrimitive(123)).toEqual(false);
    });
    it("тест 5: isStringPrimitive(null)", () => {
      expect(isStringPrimitive(null)).toEqual(false);
    });
    it("тест 6: isStringPrimitive(undefined)", () => {
      expect(isStringPrimitive(undefined)).toEqual(false);
    });
  });

  describe("1.7 isStringObject - Діагностика об'єкта-обгортки new String()", () => {
    it("тест 1: isStringObject(new String('test'))", () => {
      expect(isStringObject(new String('test'))).toEqual(true);
    });
    it("тест 2: isStringObject('test')", () => {
      expect(isStringObject('test')).toEqual(false);
    });
    it("тест 3: isStringObject(123)", () => {
      expect(isStringObject(123)).toEqual(false);
    });
    it("тест 4: isStringObject({})", () => {
      expect(isStringObject({})).toEqual(false);
    });
    it("тест 5: isStringObject(null)", () => {
      expect(isStringObject(null)).toEqual(false);
    });
  });

  describe("1.8 coerceToString - Безпечне явне приведення до рядка", () => {
    it("тест 1: coerceToString(42)", () => {
      expect(coerceToString(42)).toEqual("42");
    });
    it("тест 2: coerceToString(true)", () => {
      expect(coerceToString(true)).toEqual("true");
    });
    it("тест 3: coerceToString(null)", () => {
      expect(coerceToString(null)).toEqual("");
    });
    it("тест 4: coerceToString(undefined)", () => {
      expect(coerceToString(undefined)).toEqual("");
    });
    it("тест 5: coerceToString([1, 2, 3])", () => {
      expect(coerceToString([1, 2, 3])).toEqual("1,2,3");
    });
  });

  describe("1.9 getCharCodeAtSafe - Отримання коду символу charCodeAt()", () => {
    it("тест 1: getCharCodeAtSafe('A', 0)", () => {
      expect(getCharCodeAtSafe('A', 0)).toEqual(65);
    });
    it("тест 2: getCharCodeAtSafe('a', 0)", () => {
      expect(getCharCodeAtSafe('a', 0)).toEqual(97);
    });
    it("тест 3: getCharCodeAtSafe('Hello', 1)", () => {
      expect(getCharCodeAtSafe('Hello', 1)).toEqual(101);
    });
    it("тест 4: getCharCodeAtSafe('Hi', 5)", () => {
      expect(getCharCodeAtSafe('Hi', 5)).toEqual(null);
    });
    it("тест 5: getCharCodeAtSafe('', 0)", () => {
      expect(getCharCodeAtSafe('', 0)).toEqual(null);
    });
  });

  describe("1.10 getCodePointAtSafe - Робота з 32-бітним юнікодом: codePointAt()", () => {
    it("тест 1: getCodePointAtSafe('🚀', 0)", () => {
      expect(getCodePointAtSafe('🚀', 0)).toEqual(128640);
    });
    it("тест 2: getCodePointAtSafe('A', 0)", () => {
      expect(getCodePointAtSafe('A', 0)).toEqual(65);
    });
    it("тест 3: getCodePointAtSafe('Київ', 0)", () => {
      expect(getCodePointAtSafe('Київ', 0)).toEqual(1050);
    });
    it("тест 4: getCodePointAtSafe('Hi', 10)", () => {
      expect(getCodePointAtSafe('Hi', 10)).toEqual(null);
    });
  });

  describe("1.11 fromCharCodeList - Відновлення рядка з масиву кодів charCode", () => {
    it("тест 1: fromCharCodeList([74, 83])", () => {
      expect(fromCharCodeList([74, 83])).toEqual("JS");
    });
    it("тест 2: fromCharCodeList([72, 101, 108, 108, 111])", () => {
      expect(fromCharCodeList([72, 101, 108, 108, 111])).toEqual("Hello");
    });
    it("тест 3: fromCharCodeList([])", () => {
      expect(fromCharCodeList([])).toEqual("");
    });
    it("тест 4: fromCharCodeList([65, 66, 67])", () => {
      expect(fromCharCodeList([65, 66, 67])).toEqual("ABC");
    });
  });

  describe("1.12 fromCodePointList - Відновлення рядка з юнікод-точок (включаючи емодзі)", () => {
    it("тест 1: fromCodePointList([128640, 10024])", () => {
      expect(fromCodePointList([128640, 10024])).toEqual("🚀✨");
    });
    it("тест 2: fromCodePointList([65, 66])", () => {
      expect(fromCodePointList([65, 66])).toEqual("AB");
    });
    it("тест 3: fromCodePointList([])", () => {
      expect(fromCodePointList([])).toEqual("");
    });
  });

  describe("1.13 hasSurrogatePairs - Детекція сурогатних пар UTF-16", () => {
    it("тест 1: hasSurrogatePairs('Hello 🚀 world')", () => {
      expect(hasSurrogatePairs('Hello 🚀 world')).toEqual(true);
    });
    it("тест 2: hasSurrogatePairs('Just standard text')", () => {
      expect(hasSurrogatePairs('Just standard text')).toEqual(false);
    });
    it("тест 3: hasSurrogatePairs('Привіт!')", () => {
      expect(hasSurrogatePairs('Привіт!')).toEqual(false);
    });
    it("тест 4: hasSurrogatePairs('🔥')", () => {
      expect(hasSurrogatePairs('🔥')).toEqual(true);
    });
  });

  describe("1.14 getRealCharacterCount - Справжній підрахунок символів з урахуванням емодзі", () => {
    it("тест 1: getRealCharacterCount('🚀🔥')", () => {
      expect(getRealCharacterCount('🚀🔥')).toEqual(2);
    });
    it("тест 2: getRealCharacterCount('JavaScript')", () => {
      expect(getRealCharacterCount('JavaScript')).toEqual(10);
    });
    it("тест 3: getRealCharacterCount('Привіт 👋')", () => {
      expect(getRealCharacterCount('Привіт 👋')).toEqual(8);
    });
    it("тест 4: getRealCharacterCount('')", () => {
      expect(getRealCharacterCount('')).toEqual(0);
    });
  });

  describe("1.15 containsChar - Перевірка входження символу через includes()", () => {
    it("тест 1: containsChar('Frontend', 'e')", () => {
      expect(containsChar('Frontend', 'e')).toEqual(true);
    });
    it("тест 2: containsChar('Frontend', 'z')", () => {
      expect(containsChar('Frontend', 'z')).toEqual(false);
    });
    it("тест 3: containsChar('Frontend', 'E')", () => {
      expect(containsChar('Frontend', 'E')).toEqual(false);
    });
    it("тест 4: containsChar('', 'a')", () => {
      expect(containsChar('', 'a')).toEqual(false);
    });
  });

  describe("1.16 containsSubstringFromPos - Пошук підрядка з певної стартової позиції", () => {
    it("тест 1: containsSubstringFromPos('hello world hello', 'hello', 5)", () => {
      expect(containsSubstringFromPos('hello world hello', 'hello', 5)).toEqual(true);
    });
    it("тест 2: containsSubstringFromPos('hello world', 'hello', 1)", () => {
      expect(containsSubstringFromPos('hello world', 'hello', 1)).toEqual(false);
    });
    it("тест 3: containsSubstringFromPos('javascript', 'script', 4)", () => {
      expect(containsSubstringFromPos('javascript', 'script', 4)).toEqual(true);
    });
  });

  describe("1.17 findCharIndex - Перший індекс входження символу: indexOf()", () => {
    it("тест 1: findCharIndex('banana', 'a')", () => {
      expect(findCharIndex('banana', 'a')).toEqual(1);
    });
    it("тест 2: findCharIndex('banana', 'n')", () => {
      expect(findCharIndex('banana', 'n')).toEqual(2);
    });
    it("тест 3: findCharIndex('banana', 'z')", () => {
      expect(findCharIndex('banana', 'z')).toEqual(-1);
    });
    it("тест 4: findCharIndex('', 'a')", () => {
      expect(findCharIndex('', 'a')).toEqual(-1);
    });
  });

  describe("1.18 findCharIndexFrom - Пошук індексу зі зміщенням: indexOf(char, fromIndex)", () => {
    it("тест 1: findCharIndexFrom('banana', 'a', 2)", () => {
      expect(findCharIndexFrom('banana', 'a', 2)).toEqual(3);
    });
    it("тест 2: findCharIndexFrom('banana', 'a', 4)", () => {
      expect(findCharIndexFrom('banana', 'a', 4)).toEqual(5);
    });
    it("тест 3: findCharIndexFrom('banana', 'a', 6)", () => {
      expect(findCharIndexFrom('banana', 'a', 6)).toEqual(-1);
    });
  });

  describe("1.19 findLastCharIndex - Останній індекс входження: lastIndexOf()", () => {
    it("тест 1: findLastCharIndex('banana', 'a')", () => {
      expect(findLastCharIndex('banana', 'a')).toEqual(5);
    });
    it("тест 2: findLastCharIndex('banana', 'n')", () => {
      expect(findLastCharIndex('banana', 'n')).toEqual(4);
    });
    it("тест 3: findLastCharIndex('banana', 'b')", () => {
      expect(findLastCharIndex('banana', 'b')).toEqual(0);
    });
    it("тест 4: findLastCharIndex('banana', 'x')", () => {
      expect(findLastCharIndex('banana', 'x')).toEqual(-1);
    });
  });

  describe("1.20 findLastCharIndexBefore - Пошук останнього входження до певної позиції", () => {
    it("тест 1: findLastCharIndexBefore('banana', 'a', 4)", () => {
      expect(findLastCharIndexBefore('banana', 'a', 4)).toEqual(3);
    });
    it("тест 2: findLastCharIndexBefore('banana', 'a', 2)", () => {
      expect(findLastCharIndexBefore('banana', 'a', 2)).toEqual(1);
    });
    it("тест 3: findLastCharIndexBefore('banana', 'a', 0)", () => {
      expect(findLastCharIndexBefore('banana', 'a', 0)).toEqual(-1);
    });
  });

  describe("1.21 countCharOccurrences - Підрахунок кількості входжень символу в рядок", () => {
    it("тест 1: countCharOccurrences('mississippi', 's')", () => {
      expect(countCharOccurrences('mississippi', 's')).toEqual(4);
    });
    it("тест 2: countCharOccurrences('mississippi', 'p')", () => {
      expect(countCharOccurrences('mississippi', 'p')).toEqual(2);
    });
    it("тест 3: countCharOccurrences('mississippi', 'm')", () => {
      expect(countCharOccurrences('mississippi', 'm')).toEqual(1);
    });
    it("тест 4: countCharOccurrences('mississippi', 'z')", () => {
      expect(countCharOccurrences('mississippi', 'z')).toEqual(0);
    });
    it("тест 5: countCharOccurrences('', 'a')", () => {
      expect(countCharOccurrences('', 'a')).toEqual(0);
    });
  });

  describe("1.22 allIndicesOf - Пошук усіх індексів входження символу", () => {
    it("тест 1: allIndicesOf('banana', 'a')", () => {
      expect(allIndicesOf('banana', 'a')).toEqual([1,3,5]);
    });
    it("тест 2: allIndicesOf('banana', 'an')", () => {
      expect(allIndicesOf('banana', 'an')).toEqual([1,3]);
    });
    it("тест 3: allIndicesOf('banana', 'z')", () => {
      expect(allIndicesOf('banana', 'z')).toEqual([]);
    });
    it("тест 4: allIndicesOf('test test test', 'test')", () => {
      expect(allIndicesOf('test test test', 'test')).toEqual([0,5,10]);
    });
  });

  describe("1.23 isCharAtIndexLetter - Перевірка чи символ на індексі є літерою", () => {
    it("тест 1: isCharAtIndexLetter('Hello 123', 0)", () => {
      expect(isCharAtIndexLetter('Hello 123', 0)).toEqual(true);
    });
    it("тест 2: isCharAtIndexLetter('Hello 123', 5)", () => {
      expect(isCharAtIndexLetter('Hello 123', 5)).toEqual(false);
    });
    it("тест 3: isCharAtIndexLetter('Hello 123', 6)", () => {
      expect(isCharAtIndexLetter('Hello 123', 6)).toEqual(false);
    });
    it("тест 4: isCharAtIndexLetter('Київ!', 3)", () => {
      expect(isCharAtIndexLetter('Київ!', 3)).toEqual(true);
    });
    it("тест 5: isCharAtIndexLetter('Київ!', 4)", () => {
      expect(isCharAtIndexLetter('Київ!', 4)).toEqual(false);
    });
  });

  describe("1.24 isCharAtIndexDigit - Перевірка чи символ на індексі є цифрою", () => {
    it("тест 1: isCharAtIndexDigit('App2026', 3)", () => {
      expect(isCharAtIndexDigit('App2026', 3)).toEqual(true);
    });
    it("тест 2: isCharAtIndexDigit('App2026', 2)", () => {
      expect(isCharAtIndexDigit('App2026', 2)).toEqual(false);
    });
    it("тест 3: isCharAtIndexDigit('Room 9B', 5)", () => {
      expect(isCharAtIndexDigit('Room 9B', 5)).toEqual(true);
    });
    it("тест 4: isCharAtIndexDigit('Room 9B', 6)", () => {
      expect(isCharAtIndexDigit('Room 9B', 6)).toEqual(false);
    });
  });

  describe("1.25 compareChars - Порівняння двох символів за їх лексикографічним порядком", () => {
    it("тест 1: compareChars('cat', 0, 1)", () => {
      expect(compareChars('cat', 0, 1)).toEqual(1);
    });
    it("тест 2: compareChars('cat', 1, 0)", () => {
      expect(compareChars('cat', 1, 0)).toEqual(-1);
    });
    it("тест 3: compareChars('cool', 1, 2)", () => {
      expect(compareChars('cool', 1, 2)).toEqual(0);
    });
    it("тест 4: compareChars('a', 0, 5)", () => {
      expect(compareChars('a', 0, 5)).toEqual(0);
    });
  });

  describe("1.26 getMiddleChar - Отримання центрального символу (або пари символів)", () => {
    it("тест 1: getMiddleChar('test')", () => {
      expect(getMiddleChar('test')).toEqual("es");
    });
    it("тест 2: getMiddleChar('testing')", () => {
      expect(getMiddleChar('testing')).toEqual("t");
    });
    it("тест 3: getMiddleChar('middle')", () => {
      expect(getMiddleChar('middle')).toEqual("dd");
    });
    it("тест 4: getMiddleChar('A')", () => {
      expect(getMiddleChar('A')).toEqual("A");
    });
    it("тест 5: getMiddleChar('')", () => {
      expect(getMiddleChar('')).toEqual("");
    });
  });

  describe("1.27 safeAtPolyfill - Поліфіл методу at() для роботи з від'ємними індексами", () => {
    it("тест 1: safeAtPolyfill('hello', 0)", () => {
      expect(safeAtPolyfill('hello', 0)).toEqual("h");
    });
    it("тест 2: safeAtPolyfill('hello', -1)", () => {
      expect(safeAtPolyfill('hello', -1)).toEqual("o");
    });
    it("тест 3: safeAtPolyfill('hello', -2)", () => {
      expect(safeAtPolyfill('hello', -2)).toEqual("l");
    });
    it("тест 4: safeAtPolyfill('hello', 10)", () => {
      expect(safeAtPolyfill('hello', 10)).toEqual(undefined);
    });
    it("тест 5: safeAtPolyfill('hello', -10)", () => {
      expect(safeAtPolyfill('hello', -10)).toEqual(undefined);
    });
  });

  describe("1.28 safeCharAtPolyfill - Поліфіл методу charAt() без використання вбудованого", () => {
    it("тест 1: safeCharAtPolyfill('world', 0)", () => {
      expect(safeCharAtPolyfill('world', 0)).toEqual("w");
    });
    it("тест 2: safeCharAtPolyfill('world', 4)", () => {
      expect(safeCharAtPolyfill('world', 4)).toEqual("d");
    });
    it("тест 3: safeCharAtPolyfill('world', 10)", () => {
      expect(safeCharAtPolyfill('world', 10)).toEqual("");
    });
    it("тест 4: safeCharAtPolyfill('world', -1)", () => {
      expect(safeCharAtPolyfill('world', -1)).toEqual("");
    });
  });

  describe("1.29 indexOfPolyfill - Ручний алгоритм пошуку підрядка (Поліфіл indexOf)", () => {
    it("тест 1: indexOfPolyfill('javascript', 'script')", () => {
      expect(indexOfPolyfill('javascript', 'script')).toEqual(4);
    });
    it("тест 2: indexOfPolyfill('banana', 'na')", () => {
      expect(indexOfPolyfill('banana', 'na')).toEqual(2);
    });
    it("тест 3: indexOfPolyfill('banana', 'z')", () => {
      expect(indexOfPolyfill('banana', 'z')).toEqual(-1);
    });
    it("тест 4: indexOfPolyfill('hello', '')", () => {
      expect(indexOfPolyfill('hello', '')).toEqual(0);
    });
  });

  describe("1.30 isAsciiOnly - Перевірка чи рядок містить виключно ASCII символи", () => {
    it("тест 1: isAsciiOnly('Hello World 123!')", () => {
      expect(isAsciiOnly('Hello World 123!')).toEqual(true);
    });
    it("тест 2: isAsciiOnly('Привіт!')", () => {
      expect(isAsciiOnly('Привіт!')).toEqual(false);
    });
    it("тест 3: isAsciiOnly('Café')", () => {
      expect(isAsciiOnly('Café')).toEqual(false);
    });
    it("тест 4: isAsciiOnly('Coding 🚀')", () => {
      expect(isAsciiOnly('Coding 🚀')).toEqual(false);
    });
  });

});
