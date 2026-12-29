// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Uptraff Ltd (Novitora). Licensed under the MIT License (see LICENSE).
// MIT applies to this client software and its associated documentation only; the Novitora service, API, and brand remain proprietary to Uptraff Ltd (https://novitora.com/terms).
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require2() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/novitora/node_modules/picomatch/lib/constants.js
var require_constants = __commonJS({
  "node_modules/novitora/node_modules/picomatch/lib/constants.js"(exports, module) {
    "use strict";
    var WIN_SLASH = "\\\\/";
    var WIN_NO_SLASH = `[^${WIN_SLASH}]`;
    var DEFAULT_MAX_EXTGLOB_RECURSION = 0;
    var DOT_LITERAL = "\\.";
    var PLUS_LITERAL = "\\+";
    var QMARK_LITERAL = "\\?";
    var SLASH_LITERAL = "\\/";
    var ONE_CHAR = "(?=.)";
    var QMARK = "[^/]";
    var END_ANCHOR = `(?:${SLASH_LITERAL}|$)`;
    var START_ANCHOR = `(?:^|${SLASH_LITERAL})`;
    var DOTS_SLASH = `${DOT_LITERAL}{1,2}${END_ANCHOR}`;
    var NO_DOT = `(?!${DOT_LITERAL})`;
    var NO_DOTS = `(?!${START_ANCHOR}${DOTS_SLASH})`;
    var NO_DOT_SLASH = `(?!${DOT_LITERAL}{0,1}${END_ANCHOR})`;
    var NO_DOTS_SLASH = `(?!${DOTS_SLASH})`;
    var QMARK_NO_DOT = `[^.${SLASH_LITERAL}]`;
    var STAR = `${QMARK}*?`;
    var SEP = "/";
    var POSIX_CHARS = {
      DOT_LITERAL,
      PLUS_LITERAL,
      QMARK_LITERAL,
      SLASH_LITERAL,
      ONE_CHAR,
      QMARK,
      END_ANCHOR,
      DOTS_SLASH,
      NO_DOT,
      NO_DOTS,
      NO_DOT_SLASH,
      NO_DOTS_SLASH,
      QMARK_NO_DOT,
      STAR,
      START_ANCHOR,
      SEP
    };
    var WINDOWS_CHARS = {
      ...POSIX_CHARS,
      SLASH_LITERAL: `[${WIN_SLASH}]`,
      QMARK: WIN_NO_SLASH,
      STAR: `${WIN_NO_SLASH}*?`,
      DOTS_SLASH: `${DOT_LITERAL}{1,2}(?:[${WIN_SLASH}]|$)`,
      NO_DOT: `(?!${DOT_LITERAL})`,
      NO_DOTS: `(?!(?:^|[${WIN_SLASH}])${DOT_LITERAL}{1,2}(?:[${WIN_SLASH}]|$))`,
      NO_DOT_SLASH: `(?!${DOT_LITERAL}{0,1}(?:[${WIN_SLASH}]|$))`,
      NO_DOTS_SLASH: `(?!${DOT_LITERAL}{1,2}(?:[${WIN_SLASH}]|$))`,
      QMARK_NO_DOT: `[^.${WIN_SLASH}]`,
      START_ANCHOR: `(?:^|[${WIN_SLASH}])`,
      END_ANCHOR: `(?:[${WIN_SLASH}]|$)`,
      SEP: "\\"
    };
    var POSIX_REGEX_SOURCE = {
      __proto__: null,
      alnum: "a-zA-Z0-9",
      alpha: "a-zA-Z",
      ascii: "\\x00-\\x7F",
      blank: " \\t",
      cntrl: "\\x00-\\x1F\\x7F",
      digit: "0-9",
      graph: "\\x21-\\x7E",
      lower: "a-z",
      print: "\\x20-\\x7E ",
      punct: "\\-!\"#$%&'()\\*+,./:;<=>?@[\\]^_`{|}~",
      space: " \\t\\r\\n\\v\\f",
      upper: "A-Z",
      word: "A-Za-z0-9_",
      xdigit: "A-Fa-f0-9"
    };
    module.exports = {
      DEFAULT_MAX_EXTGLOB_RECURSION,
      MAX_LENGTH: 1024 * 64,
      POSIX_REGEX_SOURCE,
      // regular expressions
      REGEX_BACKSLASH: /\\(?![*+?^${}(|)[\]])/g,
      REGEX_NON_SPECIAL_CHARS: /^[^@![\].,$*+?^{}()|\\/]+/,
      REGEX_SPECIAL_CHARS: /[-*+?.^${}(|)[\]]/,
      REGEX_SPECIAL_CHARS_BACKREF: /(\\?)((\W)(\3*))/g,
      REGEX_SPECIAL_CHARS_GLOBAL: /([-*+?.^${}(|)[\]])/g,
      REGEX_REMOVE_BACKSLASH: /(?:\[.*?[^\\]\]|\\(?=.))/g,
      // Replace globs with equivalent patterns to reduce parsing time.
      REPLACEMENTS: {
        __proto__: null,
        "***": "*",
        "**/**": "**",
        "**/**/**": "**"
      },
      // Digits
      CHAR_0: 48,
      /* 0 */
      CHAR_9: 57,
      /* 9 */
      // Alphabet chars.
      CHAR_UPPERCASE_A: 65,
      /* A */
      CHAR_LOWERCASE_A: 97,
      /* a */
      CHAR_UPPERCASE_Z: 90,
      /* Z */
      CHAR_LOWERCASE_Z: 122,
      /* z */
      CHAR_LEFT_PARENTHESES: 40,
      /* ( */
      CHAR_RIGHT_PARENTHESES: 41,
      /* ) */
      CHAR_ASTERISK: 42,
      /* * */
      // Non-alphabetic chars.
      CHAR_AMPERSAND: 38,
      /* & */
      CHAR_AT: 64,
      /* @ */
      CHAR_BACKWARD_SLASH: 92,
      /* \ */
      CHAR_CARRIAGE_RETURN: 13,
      /* \r */
      CHAR_CIRCUMFLEX_ACCENT: 94,
      /* ^ */
      CHAR_COLON: 58,
      /* : */
      CHAR_COMMA: 44,
      /* , */
      CHAR_DOT: 46,
      /* . */
      CHAR_DOUBLE_QUOTE: 34,
      /* " */
      CHAR_EQUAL: 61,
      /* = */
      CHAR_EXCLAMATION_MARK: 33,
      /* ! */
      CHAR_FORM_FEED: 12,
      /* \f */
      CHAR_FORWARD_SLASH: 47,
      /* / */
      CHAR_GRAVE_ACCENT: 96,
      /* ` */
      CHAR_HASH: 35,
      /* # */
      CHAR_HYPHEN_MINUS: 45,
      /* - */
      CHAR_LEFT_ANGLE_BRACKET: 60,
      /* < */
      CHAR_LEFT_CURLY_BRACE: 123,
      /* { */
      CHAR_LEFT_SQUARE_BRACKET: 91,
      /* [ */
      CHAR_LINE_FEED: 10,
      /* \n */
      CHAR_NO_BREAK_SPACE: 160,
      /* \u00A0 */
      CHAR_PERCENT: 37,
      /* % */
      CHAR_PLUS: 43,
      /* + */
      CHAR_QUESTION_MARK: 63,
      /* ? */
      CHAR_RIGHT_ANGLE_BRACKET: 62,
      /* > */
      CHAR_RIGHT_CURLY_BRACE: 125,
      /* } */
      CHAR_RIGHT_SQUARE_BRACKET: 93,
      /* ] */
      CHAR_SEMICOLON: 59,
      /* ; */
      CHAR_SINGLE_QUOTE: 39,
      /* ' */
      CHAR_SPACE: 32,
      /*   */
      CHAR_TAB: 9,
      /* \t */
      CHAR_UNDERSCORE: 95,
      /* _ */
      CHAR_VERTICAL_LINE: 124,
      /* | */
      CHAR_ZERO_WIDTH_NOBREAK_SPACE: 65279,
      /* \uFEFF */
      /**
       * Create EXTGLOB_CHARS
       */
      extglobChars(chars) {
        return {
          "!": { type: "negate", open: "(?:(?!(?:", close: `))${chars.STAR})` },
          "?": { type: "qmark", open: "(?:", close: ")?" },
          "+": { type: "plus", open: "(?:", close: ")+" },
          "*": { type: "star", open: "(?:", close: ")*" },
          "@": { type: "at", open: "(?:", close: ")" }
        };
      },
      /**
       * Create GLOB_CHARS
       */
      globChars(win32) {
        return win32 === true ? WINDOWS_CHARS : POSIX_CHARS;
      }
    };
  }
});

// node_modules/novitora/node_modules/picomatch/lib/utils.js
var require_utils = __commonJS({
  "node_modules/novitora/node_modules/picomatch/lib/utils.js"(exports) {
    "use strict";
    var {
      REGEX_BACKSLASH,
      REGEX_REMOVE_BACKSLASH,
      REGEX_SPECIAL_CHARS,
      REGEX_SPECIAL_CHARS_GLOBAL
    } = require_constants();
    exports.isObject = (val) => val !== null && typeof val === "object" && !Array.isArray(val);
    exports.hasRegexChars = (str) => REGEX_SPECIAL_CHARS.test(str);
    exports.isRegexChar = (str) => str.length === 1 && exports.hasRegexChars(str);
    exports.escapeRegex = (str) => str.replace(REGEX_SPECIAL_CHARS_GLOBAL, "\\$1");
    exports.toPosixSlashes = (str) => str.replace(REGEX_BACKSLASH, "/");
    exports.isWindows = () => {
      if (typeof navigator !== "undefined" && navigator.platform) {
        const platform = navigator.platform.toLowerCase();
        return platform === "win32" || platform === "windows";
      }
      if (typeof process !== "undefined" && process.platform) {
        return process.platform === "win32";
      }
      return false;
    };
    exports.removeBackslashes = (str) => {
      return str.replace(REGEX_REMOVE_BACKSLASH, (match) => {
        return match === "\\" ? "" : match;
      });
    };
    exports.escapeLast = (input2, char, lastIdx) => {
      const idx = input2.lastIndexOf(char, lastIdx);
      if (idx === -1) return input2;
      if (input2[idx - 1] === "\\") return exports.escapeLast(input2, char, idx - 1);
      return `${input2.slice(0, idx)}\\${input2.slice(idx)}`;
    };
    exports.removePrefix = (input2, state = {}) => {
      let output = input2;
      if (output.startsWith("./")) {
        output = output.slice(2);
        state.prefix = "./";
      }
      return output;
    };
    exports.wrapOutput = (input2, state = {}, options = {}) => {
      const prepend = options.contains ? "" : "^";
      const append = options.contains ? "" : "$";
      let output = `${prepend}(?:${input2})${append}`;
      if (state.negated === true) {
        output = `(?:^(?!${output}).*$)`;
      }
      return output;
    };
    exports.basename = (path2, { windows } = {}) => {
      const segs = path2.split(windows ? /[\\/]/ : "/");
      const last2 = segs[segs.length - 1];
      if (last2 === "") {
        return segs[segs.length - 2];
      }
      return last2;
    };
  }
});

// node_modules/novitora/node_modules/picomatch/lib/scan.js
var require_scan = __commonJS({
  "node_modules/novitora/node_modules/picomatch/lib/scan.js"(exports, module) {
    "use strict";
    var utils = require_utils();
    var {
      CHAR_ASTERISK,
      /* * */
      CHAR_AT,
      /* @ */
      CHAR_BACKWARD_SLASH,
      /* \ */
      CHAR_COMMA,
      /* , */
      CHAR_DOT,
      /* . */
      CHAR_EXCLAMATION_MARK,
      /* ! */
      CHAR_FORWARD_SLASH,
      /* / */
      CHAR_LEFT_CURLY_BRACE,
      /* { */
      CHAR_LEFT_PARENTHESES,
      /* ( */
      CHAR_LEFT_SQUARE_BRACKET,
      /* [ */
      CHAR_PLUS,
      /* + */
      CHAR_QUESTION_MARK,
      /* ? */
      CHAR_RIGHT_CURLY_BRACE,
      /* } */
      CHAR_RIGHT_PARENTHESES,
      /* ) */
      CHAR_RIGHT_SQUARE_BRACKET
      /* ] */
    } = require_constants();
    var isPathSeparator = (code2) => {
      return code2 === CHAR_FORWARD_SLASH || code2 === CHAR_BACKWARD_SLASH;
    };
    var depth = (token) => {
      if (token.isPrefix !== true) {
        token.depth = token.isGlobstar ? Infinity : 1;
      }
    };
    var scan = (input2, options) => {
      const opts = options || {};
      const length = input2.length - 1;
      const scanToEnd = opts.parts === true || opts.tokens === true || opts.scanToEnd === true;
      const slashes = [];
      const tokens = [];
      const parts = [];
      let str = input2;
      let index = -1;
      let start = 0;
      let lastIndex = 0;
      let isBrace = false;
      let isBracket = false;
      let isGlob = false;
      let isExtglob = false;
      let isGlobstar = false;
      let braceEscaped = false;
      let backslashes = false;
      let negated = false;
      let negatedExtglob = false;
      let finished = false;
      let braces = 0;
      let prev;
      let code2;
      let token = { value: "", depth: 0, isGlob: false };
      const eos = () => index >= length;
      const peek = () => str.charCodeAt(index + 1);
      const advance = () => {
        prev = code2;
        return str.charCodeAt(++index);
      };
      while (index < length) {
        code2 = advance();
        let next;
        if (code2 === CHAR_BACKWARD_SLASH) {
          backslashes = token.backslashes = true;
          code2 = advance();
          if (code2 === CHAR_LEFT_CURLY_BRACE) {
            braceEscaped = true;
          }
          continue;
        }
        if (braceEscaped === true || code2 === CHAR_LEFT_CURLY_BRACE) {
          braces++;
          while (eos() !== true && (code2 = advance())) {
            if (code2 === CHAR_BACKWARD_SLASH) {
              backslashes = token.backslashes = true;
              advance();
              continue;
            }
            if (code2 === CHAR_LEFT_CURLY_BRACE) {
              braces++;
              continue;
            }
            if (braceEscaped !== true && code2 === CHAR_DOT && (code2 = advance()) === CHAR_DOT) {
              isBrace = token.isBrace = true;
              isGlob = token.isGlob = true;
              finished = true;
              if (scanToEnd === true) {
                continue;
              }
              break;
            }
            if (braceEscaped !== true && code2 === CHAR_COMMA) {
              isBrace = token.isBrace = true;
              isGlob = token.isGlob = true;
              finished = true;
              if (scanToEnd === true) {
                continue;
              }
              break;
            }
            if (code2 === CHAR_RIGHT_CURLY_BRACE) {
              braces--;
              if (braces === 0) {
                braceEscaped = false;
                isBrace = token.isBrace = true;
                finished = true;
                break;
              }
            }
          }
          if (scanToEnd === true) {
            continue;
          }
          break;
        }
        if (code2 === CHAR_FORWARD_SLASH) {
          slashes.push(index);
          tokens.push(token);
          token = { value: "", depth: 0, isGlob: false };
          if (finished === true) continue;
          if (prev === CHAR_DOT && index === start + 1) {
            start += 2;
            continue;
          }
          lastIndex = index + 1;
          continue;
        }
        if (opts.noext !== true) {
          const isExtglobChar = code2 === CHAR_PLUS || code2 === CHAR_AT || code2 === CHAR_ASTERISK || code2 === CHAR_QUESTION_MARK || code2 === CHAR_EXCLAMATION_MARK;
          if (isExtglobChar === true && peek() === CHAR_LEFT_PARENTHESES) {
            isGlob = token.isGlob = true;
            isExtglob = token.isExtglob = true;
            finished = true;
            if (code2 === CHAR_EXCLAMATION_MARK && index === start) {
              negatedExtglob = true;
            }
            if (scanToEnd === true) {
              let parens = 0;
              while (eos() !== true && (code2 = advance())) {
                if (code2 === CHAR_BACKWARD_SLASH) {
                  backslashes = token.backslashes = true;
                  advance();
                  continue;
                }
                if (code2 === CHAR_LEFT_PARENTHESES) {
                  parens++;
                  continue;
                }
                if (code2 === CHAR_RIGHT_PARENTHESES && --parens === 0) {
                  finished = true;
                  break;
                }
              }
              continue;
            }
            break;
          }
        }
        if (code2 === CHAR_ASTERISK) {
          if (prev === CHAR_ASTERISK) isGlobstar = token.isGlobstar = true;
          isGlob = token.isGlob = true;
          finished = true;
          if (scanToEnd === true) {
            continue;
          }
          break;
        }
        if (code2 === CHAR_QUESTION_MARK) {
          isGlob = token.isGlob = true;
          finished = true;
          if (scanToEnd === true) {
            continue;
          }
          break;
        }
        if (code2 === CHAR_LEFT_SQUARE_BRACKET) {
          while (eos() !== true && (next = advance())) {
            if (next === CHAR_BACKWARD_SLASH) {
              backslashes = token.backslashes = true;
              advance();
              continue;
            }
            if (next === CHAR_RIGHT_SQUARE_BRACKET) {
              isBracket = token.isBracket = true;
              isGlob = token.isGlob = true;
              finished = true;
              break;
            }
          }
          if (scanToEnd === true) {
            continue;
          }
          break;
        }
        if (opts.nonegate !== true && code2 === CHAR_EXCLAMATION_MARK && index === start) {
          negated = token.negated = true;
          start++;
          continue;
        }
        if (opts.noparen !== true && code2 === CHAR_LEFT_PARENTHESES) {
          isGlob = token.isGlob = true;
          if (scanToEnd === true) {
            let parens = 1;
            while (eos() !== true && (code2 = advance())) {
              if (code2 === CHAR_BACKWARD_SLASH) {
                backslashes = token.backslashes = true;
                advance();
                continue;
              }
              if (code2 === CHAR_LEFT_PARENTHESES) {
                parens++;
                continue;
              }
              if (code2 === CHAR_RIGHT_PARENTHESES && --parens === 0) {
                finished = true;
                break;
              }
            }
            continue;
          }
          break;
        }
        if (isGlob === true) {
          finished = true;
          if (scanToEnd === true) {
            continue;
          }
          break;
        }
      }
      if (opts.noext === true) {
        isExtglob = false;
        isGlob = false;
      }
      let base = str;
      let prefix = "";
      let glob2 = "";
      if (start > 0) {
        prefix = str.slice(0, start);
        str = str.slice(start);
        lastIndex -= start;
      }
      if (base && isGlob === true && lastIndex > 0) {
        base = str.slice(0, lastIndex);
        glob2 = str.slice(lastIndex);
      } else if (isGlob === true) {
        base = "";
        glob2 = str;
      } else {
        base = str;
      }
      if (base && base !== "" && base !== "/" && base !== str) {
        if (isPathSeparator(base.charCodeAt(base.length - 1))) {
          base = base.slice(0, -1);
        }
      }
      if (opts.unescape === true) {
        if (glob2) glob2 = utils.removeBackslashes(glob2);
        if (base && backslashes === true) {
          base = utils.removeBackslashes(base);
        }
      }
      const state = {
        prefix,
        input: input2,
        start,
        base,
        glob: glob2,
        isBrace,
        isBracket,
        isGlob,
        isExtglob,
        isGlobstar,
        negated,
        negatedExtglob
      };
      if (opts.tokens === true) {
        state.maxDepth = 0;
        if (!isPathSeparator(code2)) {
          tokens.push(token);
        }
        state.tokens = tokens;
      }
      if (opts.parts === true || opts.tokens === true) {
        let prevIndex;
        for (let idx = 0; idx < slashes.length; idx++) {
          const n2 = prevIndex !== void 0 ? prevIndex + 1 : start;
          const i = slashes[idx];
          const value2 = input2.slice(n2, i);
          if (opts.tokens) {
            if (idx === 0 && start !== 0) {
              tokens[idx].isPrefix = true;
              tokens[idx].value = prefix;
            } else {
              tokens[idx].value = value2;
            }
            depth(tokens[idx]);
            state.maxDepth += tokens[idx].depth;
          }
          if (i >= start) {
            parts.push(value2);
            prevIndex = i;
          }
        }
        const n = prevIndex !== void 0 ? prevIndex + 1 : start;
        const value = input2.slice(n);
        parts.push(value);
        if (opts.tokens && prevIndex && prevIndex + 1 < input2.length) {
          tokens[tokens.length - 1].value = value;
          depth(tokens[tokens.length - 1]);
          state.maxDepth += tokens[tokens.length - 1].depth;
        }
        state.slashes = slashes;
        state.parts = parts;
      }
      return state;
    };
    module.exports = scan;
  }
});

// node_modules/novitora/node_modules/picomatch/lib/parse.js
var require_parse = __commonJS({
  "node_modules/novitora/node_modules/picomatch/lib/parse.js"(exports, module) {
    "use strict";
    var constants3 = require_constants();
    var utils = require_utils();
    var {
      MAX_LENGTH,
      POSIX_REGEX_SOURCE,
      REGEX_NON_SPECIAL_CHARS,
      REGEX_SPECIAL_CHARS_BACKREF,
      REPLACEMENTS
    } = constants3;
    var expandRange = (args, options) => {
      if (typeof options.expandRange === "function") {
        return options.expandRange(...args, options);
      }
      args.sort();
      const value = `[${args.join("-")}]`;
      try {
        new RegExp(value);
      } catch (ex) {
        return args.map((v) => utils.escapeRegex(v)).join("..");
      }
      return value;
    };
    var syntaxError = (type2, char) => {
      return `Missing ${type2}: "${char}" - use "\\\\${char}" to match literal characters`;
    };
    var splitTopLevel = (input2) => {
      const parts = [];
      let bracket = 0;
      let paren = 0;
      let quote = 0;
      let value = "";
      let escaped = false;
      for (const ch of input2) {
        if (escaped === true) {
          value += ch;
          escaped = false;
          continue;
        }
        if (ch === "\\") {
          value += ch;
          escaped = true;
          continue;
        }
        if (ch === '"') {
          quote = quote === 1 ? 0 : 1;
          value += ch;
          continue;
        }
        if (quote === 0) {
          if (ch === "[") {
            bracket++;
          } else if (ch === "]" && bracket > 0) {
            bracket--;
          } else if (bracket === 0) {
            if (ch === "(") {
              paren++;
            } else if (ch === ")" && paren > 0) {
              paren--;
            } else if (ch === "|" && paren === 0) {
              parts.push(value);
              value = "";
              continue;
            }
          }
        }
        value += ch;
      }
      parts.push(value);
      return parts;
    };
    var isPlainBranch = (branch) => {
      let escaped = false;
      for (const ch of branch) {
        if (escaped === true) {
          escaped = false;
          continue;
        }
        if (ch === "\\") {
          escaped = true;
          continue;
        }
        if (/[?*+@!()[\]{}]/.test(ch)) {
          return false;
        }
      }
      return true;
    };
    var normalizeSimpleBranch = (branch) => {
      let value = branch.trim();
      let changed = true;
      while (changed === true) {
        changed = false;
        if (/^@\([^\\()[\]{}|]+\)$/.test(value)) {
          value = value.slice(2, -1);
          changed = true;
        }
      }
      if (!isPlainBranch(value)) {
        return;
      }
      return value.replace(/\\(.)/g, "$1");
    };
    var hasRepeatedCharPrefixOverlap = (branches) => {
      const values = branches.map(normalizeSimpleBranch).filter(Boolean);
      for (let i = 0; i < values.length; i++) {
        for (let j = i + 1; j < values.length; j++) {
          const a = values[i];
          const b = values[j];
          const char = a[0];
          if (!char || a !== char.repeat(a.length) || b !== char.repeat(b.length)) {
            continue;
          }
          if (a === b || a.startsWith(b) || b.startsWith(a)) {
            return true;
          }
        }
      }
      return false;
    };
    var parseRepeatedExtglob = (pattern, requireEnd = true) => {
      if (pattern[0] !== "+" && pattern[0] !== "*" || pattern[1] !== "(") {
        return;
      }
      let bracket = 0;
      let paren = 0;
      let quote = 0;
      let escaped = false;
      for (let i = 1; i < pattern.length; i++) {
        const ch = pattern[i];
        if (escaped === true) {
          escaped = false;
          continue;
        }
        if (ch === "\\") {
          escaped = true;
          continue;
        }
        if (ch === '"') {
          quote = quote === 1 ? 0 : 1;
          continue;
        }
        if (quote === 1) {
          continue;
        }
        if (ch === "[") {
          bracket++;
          continue;
        }
        if (ch === "]" && bracket > 0) {
          bracket--;
          continue;
        }
        if (bracket > 0) {
          continue;
        }
        if (ch === "(") {
          paren++;
          continue;
        }
        if (ch === ")") {
          paren--;
          if (paren === 0) {
            if (requireEnd === true && i !== pattern.length - 1) {
              return;
            }
            return {
              type: pattern[0],
              body: pattern.slice(2, i),
              end: i
            };
          }
        }
      }
    };
    var buildCharClassStar = (chars) => {
      const source = chars.length === 1 ? utils.escapeRegex(chars[0]) : `[${chars.map((ch) => utils.escapeRegex(ch)).join("")}]`;
      return `${source}*`;
    };
    var getStarExtglobSequenceChars = (pattern) => {
      let index = 0;
      const chars = [];
      while (index < pattern.length) {
        const match = parseRepeatedExtglob(pattern.slice(index), false);
        if (!match || match.type !== "*") {
          return;
        }
        const branches = splitTopLevel(match.body).map((branch2) => branch2.trim());
        if (branches.length !== 1) {
          return;
        }
        const branch = normalizeSimpleBranch(branches[0]);
        if (!branch || branch.length !== 1) {
          return;
        }
        chars.push(branch);
        index += match.end + 1;
      }
      if (chars.length < 1) {
        return;
      }
      return chars;
    };
    var repeatedExtglobRecursion = (pattern) => {
      let depth = 0;
      let value = pattern.trim();
      let match = parseRepeatedExtglob(value);
      while (match) {
        depth++;
        value = match.body.trim();
        match = parseRepeatedExtglob(value);
      }
      return depth;
    };
    var analyzeRepeatedExtglob = (body, options) => {
      if (options.maxExtglobRecursion === false) {
        return { risky: false };
      }
      const max = typeof options.maxExtglobRecursion === "number" ? options.maxExtglobRecursion : constants3.DEFAULT_MAX_EXTGLOB_RECURSION;
      const branches = splitTopLevel(body).map((branch) => branch.trim());
      if (branches.length > 1) {
        if (branches.some((branch) => branch === "") || branches.some((branch) => /^[*?]+$/.test(branch)) || hasRepeatedCharPrefixOverlap(branches)) {
          return { risky: true };
        }
      }
      const safeChars = [];
      let sawStarSequence = false;
      let combinable = true;
      for (const branch of branches) {
        const chars = getStarExtglobSequenceChars(branch);
        if (chars) {
          sawStarSequence = true;
          safeChars.push(...chars);
          continue;
        }
        const literal = normalizeSimpleBranch(branch);
        if (literal && literal.length === 1) {
          safeChars.push(literal);
          continue;
        }
        combinable = false;
        if (repeatedExtglobRecursion(branch) > max) {
          return { risky: true };
        }
      }
      if (sawStarSequence) {
        return combinable ? { risky: true, safeOutput: buildCharClassStar([...new Set(safeChars)]) } : { risky: true };
      }
      return { risky: false };
    };
    var parse = (input2, options) => {
      if (typeof input2 !== "string") {
        throw new TypeError("Expected a string");
      }
      input2 = REPLACEMENTS[input2] || input2;
      const opts = { ...options };
      const max = typeof opts.maxLength === "number" ? Math.min(MAX_LENGTH, opts.maxLength) : MAX_LENGTH;
      let len = input2.length;
      if (len > max) {
        throw new SyntaxError(`Input length: ${len}, exceeds maximum allowed length: ${max}`);
      }
      const bos = { type: "bos", value: "", output: opts.prepend || "" };
      const tokens = [bos];
      const capture = opts.capture ? "" : "?:";
      const PLATFORM_CHARS = constants3.globChars(opts.windows);
      const EXTGLOB_CHARS = constants3.extglobChars(PLATFORM_CHARS);
      const {
        DOT_LITERAL,
        PLUS_LITERAL,
        SLASH_LITERAL,
        ONE_CHAR,
        DOTS_SLASH,
        NO_DOT,
        NO_DOT_SLASH,
        NO_DOTS_SLASH,
        QMARK,
        QMARK_NO_DOT,
        STAR,
        START_ANCHOR
      } = PLATFORM_CHARS;
      const globstar = (opts2) => {
        return `(${capture}(?:(?!${START_ANCHOR}${opts2.dot ? DOTS_SLASH : DOT_LITERAL}).)*?)`;
      };
      const nodot = opts.dot ? "" : NO_DOT;
      const qmarkNoDot = opts.dot ? QMARK : QMARK_NO_DOT;
      let star = opts.bash === true ? globstar(opts) : STAR;
      if (opts.capture) {
        star = `(${star})`;
      }
      if (typeof opts.noext === "boolean") {
        opts.noextglob = opts.noext;
      }
      const state = {
        input: input2,
        index: -1,
        start: 0,
        dot: opts.dot === true,
        consumed: "",
        output: "",
        prefix: "",
        backtrack: false,
        negated: false,
        brackets: 0,
        braces: 0,
        parens: 0,
        quotes: 0,
        globstar: false,
        tokens
      };
      input2 = utils.removePrefix(input2, state);
      len = input2.length;
      const extglobs = [];
      const braces = [];
      const stack = [];
      let prev = bos;
      let value;
      const eos = () => state.index === len - 1;
      const peek = state.peek = (n = 1) => input2[state.index + n];
      const advance = state.advance = () => input2[++state.index] || "";
      const remaining = () => input2.slice(state.index + 1);
      const consume = (value2 = "", num = 0) => {
        state.consumed += value2;
        state.index += num;
      };
      const append = (token) => {
        state.output += token.output != null ? token.output : token.value;
        consume(token.value);
      };
      const negate = () => {
        let count = 1;
        while (peek() === "!" && (peek(2) !== "(" || peek(3) === "?")) {
          advance();
          state.start++;
          count++;
        }
        if (count % 2 === 0) {
          return false;
        }
        state.negated = true;
        state.start++;
        return true;
      };
      const increment = (type2) => {
        state[type2]++;
        stack.push(type2);
      };
      const decrement = (type2) => {
        state[type2]--;
        stack.pop();
      };
      const push = (tok) => {
        if (prev.type === "globstar") {
          const isBrace = state.braces > 0 && (tok.type === "comma" || tok.type === "brace");
          const isExtglob = tok.extglob === true || extglobs.length && (tok.type === "pipe" || tok.type === "paren");
          if (tok.type !== "slash" && tok.type !== "paren" && !isBrace && !isExtglob) {
            state.output = state.output.slice(0, -prev.output.length);
            prev.type = "star";
            prev.value = "*";
            prev.output = star;
            state.output += prev.output;
          }
        }
        if (extglobs.length && tok.type !== "paren") {
          extglobs[extglobs.length - 1].inner += tok.value;
        }
        if (tok.value || tok.output) append(tok);
        if (prev && prev.type === "text" && tok.type === "text") {
          prev.output = (prev.output || prev.value) + tok.value;
          prev.value += tok.value;
          return;
        }
        tok.prev = prev;
        tokens.push(tok);
        prev = tok;
      };
      const extglobOpen = (type2, value2) => {
        const token = { ...EXTGLOB_CHARS[value2], conditions: 1, inner: "" };
        token.prev = prev;
        token.parens = state.parens;
        token.output = state.output;
        token.startIndex = state.index;
        token.tokensIndex = tokens.length;
        const output = (opts.capture ? "(" : "") + token.open;
        increment("parens");
        push({ type: type2, value: value2, output: state.output ? "" : ONE_CHAR });
        push({ type: "paren", extglob: true, value: advance(), output });
        extglobs.push(token);
      };
      const extglobClose = (token) => {
        const literal = input2.slice(token.startIndex, state.index + 1);
        const body = input2.slice(token.startIndex + 2, state.index);
        const analysis = analyzeRepeatedExtglob(body, opts);
        if ((token.type === "plus" || token.type === "star") && analysis.risky) {
          const safeOutput = analysis.safeOutput ? (token.output ? "" : ONE_CHAR) + (opts.capture ? `(${analysis.safeOutput})` : analysis.safeOutput) : void 0;
          const open4 = tokens[token.tokensIndex];
          open4.type = "text";
          open4.value = literal;
          open4.output = safeOutput || utils.escapeRegex(literal);
          for (let i = token.tokensIndex + 1; i < tokens.length; i++) {
            tokens[i].value = "";
            tokens[i].output = "";
            delete tokens[i].suffix;
          }
          state.output = token.output + open4.output;
          state.backtrack = true;
          push({ type: "paren", extglob: true, value, output: "" });
          decrement("parens");
          return;
        }
        let output = token.close + (opts.capture ? ")" : "");
        let rest;
        if (token.type === "negate") {
          let extglobStar = star;
          if (token.inner && token.inner.length > 1 && token.inner.includes("/")) {
            extglobStar = globstar(opts);
          }
          if (extglobStar !== star || eos() || /^\)+$/.test(remaining())) {
            output = token.close = `)$))${extglobStar}`;
          }
          if (token.inner.includes("*") && (rest = remaining()) && /^\.[^\\/.]+$/.test(rest)) {
            const expression = parse(rest, { ...options, fastpaths: false }).output;
            output = token.close = `)${expression})${extglobStar})`;
          }
          if (token.prev.type === "bos") {
            state.negatedExtglob = true;
          }
        }
        push({ type: "paren", extglob: true, value, output });
        decrement("parens");
      };
      if (opts.fastpaths !== false && !/(^[*!]|[/()[\]{}"])/.test(input2)) {
        let backslashes = false;
        let output = input2.replace(REGEX_SPECIAL_CHARS_BACKREF, (m, esc, chars, first, rest, index) => {
          if (first === "\\") {
            backslashes = true;
            return m;
          }
          if (first === "?") {
            if (esc) {
              return esc + first + (rest ? QMARK.repeat(rest.length) : "");
            }
            if (index === 0) {
              return qmarkNoDot + (rest ? QMARK.repeat(rest.length) : "");
            }
            return QMARK.repeat(chars.length);
          }
          if (first === ".") {
            return DOT_LITERAL.repeat(chars.length);
          }
          if (first === "*") {
            if (esc) {
              return esc + first + (rest ? star : "");
            }
            return star;
          }
          return esc ? m : `\\${m}`;
        });
        if (backslashes === true) {
          if (opts.unescape === true) {
            output = output.replace(/\\/g, "");
          } else {
            output = output.replace(/\\+/g, (m) => {
              return m.length % 2 === 0 ? "\\\\" : m ? "\\" : "";
            });
          }
        }
        if (output === input2 && opts.contains === true) {
          state.output = input2;
          return state;
        }
        state.output = utils.wrapOutput(output, state, options);
        return state;
      }
      while (!eos()) {
        value = advance();
        if (value === "\0") {
          continue;
        }
        if (value === "\\") {
          const next = peek();
          if (next === "/" && opts.bash !== true) {
            continue;
          }
          if (next === "." || next === ";") {
            continue;
          }
          if (!next) {
            value += "\\";
            push({ type: "text", value });
            continue;
          }
          const match = /^\\+/.exec(remaining());
          let slashes = 0;
          if (match && match[0].length > 2) {
            slashes = match[0].length;
            state.index += slashes;
            if (slashes % 2 !== 0) {
              value += "\\";
            }
          }
          if (opts.unescape === true) {
            value = advance();
          } else {
            value += advance();
          }
          if (state.brackets === 0) {
            push({ type: "text", value });
            continue;
          }
        }
        if (state.brackets > 0 && (value !== "]" || prev.value === "[" || prev.value === "[^")) {
          if (opts.posix !== false && value === ":") {
            const inner = prev.value.slice(1);
            if (inner.includes("[")) {
              prev.posix = true;
              if (inner.includes(":")) {
                const idx = prev.value.lastIndexOf("[");
                const pre = prev.value.slice(0, idx);
                const rest2 = prev.value.slice(idx + 2);
                const posix2 = POSIX_REGEX_SOURCE[rest2];
                if (posix2) {
                  prev.value = pre + posix2;
                  state.backtrack = true;
                  advance();
                  if (!bos.output && tokens.indexOf(prev) === 1) {
                    bos.output = ONE_CHAR;
                  }
                  continue;
                }
              }
            }
          }
          if (value === "[" && peek() !== ":" || value === "-" && peek() === "]") {
            value = `\\${value}`;
          }
          if (value === "]" && (prev.value === "[" || prev.value === "[^")) {
            value = `\\${value}`;
          }
          if (opts.posix === true && value === "!" && prev.value === "[") {
            value = "^";
          }
          prev.value += value;
          append({ value });
          continue;
        }
        if (state.quotes === 1 && value !== '"') {
          value = utils.escapeRegex(value);
          prev.value += value;
          append({ value });
          continue;
        }
        if (value === '"') {
          state.quotes = state.quotes === 1 ? 0 : 1;
          if (opts.keepQuotes === true) {
            push({ type: "text", value });
          }
          continue;
        }
        if (value === "(") {
          increment("parens");
          push({ type: "paren", value });
          continue;
        }
        if (value === ")") {
          if (state.parens === 0 && opts.strictBrackets === true) {
            throw new SyntaxError(syntaxError("opening", "("));
          }
          const extglob = extglobs[extglobs.length - 1];
          if (extglob && state.parens === extglob.parens + 1) {
            extglobClose(extglobs.pop());
            continue;
          }
          push({ type: "paren", value, output: state.parens ? ")" : "\\)" });
          decrement("parens");
          continue;
        }
        if (value === "[") {
          if (opts.nobracket === true || !remaining().includes("]")) {
            if (opts.nobracket !== true && opts.strictBrackets === true) {
              throw new SyntaxError(syntaxError("closing", "]"));
            }
            value = `\\${value}`;
          } else {
            increment("brackets");
          }
          push({ type: "bracket", value });
          continue;
        }
        if (value === "]") {
          if (opts.nobracket === true || prev && prev.type === "bracket" && prev.value.length === 1) {
            push({ type: "text", value, output: `\\${value}` });
            continue;
          }
          if (state.brackets === 0) {
            if (opts.strictBrackets === true) {
              throw new SyntaxError(syntaxError("opening", "["));
            }
            push({ type: "text", value, output: `\\${value}` });
            continue;
          }
          decrement("brackets");
          const prevValue = prev.value.slice(1);
          if (prev.posix !== true && prevValue[0] === "^" && !prevValue.includes("/")) {
            value = `/${value}`;
          }
          prev.value += value;
          append({ value });
          if (opts.literalBrackets === false || utils.hasRegexChars(prevValue)) {
            continue;
          }
          const escaped = utils.escapeRegex(prev.value);
          state.output = state.output.slice(0, -prev.value.length);
          if (opts.literalBrackets === true) {
            state.output += escaped;
            prev.value = escaped;
            continue;
          }
          prev.value = `(${capture}${escaped}|${prev.value})`;
          state.output += prev.value;
          continue;
        }
        if (value === "{" && opts.nobrace !== true) {
          increment("braces");
          const open4 = {
            type: "brace",
            value,
            output: "(",
            outputIndex: state.output.length,
            tokensIndex: state.tokens.length
          };
          braces.push(open4);
          push(open4);
          continue;
        }
        if (value === "}") {
          const brace = braces[braces.length - 1];
          if (opts.nobrace === true || !brace) {
            push({ type: "text", value, output: value });
            continue;
          }
          let output = ")";
          if (brace.dots === true) {
            const arr = tokens.slice();
            const range = [];
            for (let i = arr.length - 1; i >= 0; i--) {
              tokens.pop();
              if (arr[i].type === "brace") {
                break;
              }
              if (arr[i].type !== "dots") {
                range.unshift(arr[i].value);
              }
            }
            output = expandRange(range, opts);
            state.backtrack = true;
          }
          if (brace.comma !== true && brace.dots !== true) {
            const out = state.output.slice(0, brace.outputIndex);
            const toks = state.tokens.slice(brace.tokensIndex);
            brace.value = brace.output = "\\{";
            value = output = "\\}";
            state.output = out;
            for (const t of toks) {
              state.output += t.output || t.value;
            }
          }
          push({ type: "brace", value, output });
          decrement("braces");
          braces.pop();
          continue;
        }
        if (value === "|") {
          if (extglobs.length > 0) {
            extglobs[extglobs.length - 1].conditions++;
          }
          push({ type: "text", value });
          continue;
        }
        if (value === ",") {
          let output = value;
          const brace = braces[braces.length - 1];
          if (brace && stack[stack.length - 1] === "braces") {
            brace.comma = true;
            output = "|";
          }
          push({ type: "comma", value, output });
          continue;
        }
        if (value === "/") {
          if (prev.type === "dot" && state.index === state.start + 1) {
            state.start = state.index + 1;
            state.consumed = "";
            state.output = "";
            tokens.pop();
            prev = bos;
            continue;
          }
          push({ type: "slash", value, output: SLASH_LITERAL });
          continue;
        }
        if (value === ".") {
          if (state.braces > 0 && prev.type === "dot") {
            if (prev.value === ".") prev.output = DOT_LITERAL;
            const brace = braces[braces.length - 1];
            prev.type = "dots";
            prev.output += value;
            prev.value += value;
            brace.dots = true;
            continue;
          }
          if (state.braces + state.parens === 0 && prev.type !== "bos" && prev.type !== "slash") {
            push({ type: "text", value, output: DOT_LITERAL });
            continue;
          }
          push({ type: "dot", value, output: DOT_LITERAL });
          continue;
        }
        if (value === "?") {
          const isGroup = prev && prev.value === "(";
          if (!isGroup && opts.noextglob !== true && peek() === "(" && peek(2) !== "?") {
            extglobOpen("qmark", value);
            continue;
          }
          if (prev && prev.type === "paren") {
            const next = peek();
            let output = value;
            if (prev.value === "(" && !/[!=<:]/.test(next) || next === "<" && !/<([!=]|\w+>)/.test(remaining())) {
              output = `\\${value}`;
            }
            push({ type: "text", value, output });
            continue;
          }
          if (opts.dot !== true && (prev.type === "slash" || prev.type === "bos")) {
            push({ type: "qmark", value, output: QMARK_NO_DOT });
            continue;
          }
          push({ type: "qmark", value, output: QMARK });
          continue;
        }
        if (value === "!") {
          if (opts.noextglob !== true && peek() === "(") {
            if (peek(2) !== "?" || !/[!=<:]/.test(peek(3))) {
              extglobOpen("negate", value);
              continue;
            }
          }
          if (opts.nonegate !== true && state.index === 0) {
            negate();
            continue;
          }
        }
        if (value === "+") {
          if (opts.noextglob !== true && peek() === "(" && peek(2) !== "?") {
            extglobOpen("plus", value);
            continue;
          }
          if (prev && prev.value === "(" || opts.regex === false) {
            push({ type: "plus", value, output: PLUS_LITERAL });
            continue;
          }
          if (prev && (prev.type === "bracket" || prev.type === "paren" || prev.type === "brace") || state.parens > 0) {
            push({ type: "plus", value });
            continue;
          }
          push({ type: "plus", value: PLUS_LITERAL });
          continue;
        }
        if (value === "@") {
          if (opts.noextglob !== true && peek() === "(" && peek(2) !== "?") {
            push({ type: "at", extglob: true, value, output: "" });
            continue;
          }
          push({ type: "text", value });
          continue;
        }
        if (value !== "*") {
          if (value === "$" || value === "^") {
            value = `\\${value}`;
          }
          const match = REGEX_NON_SPECIAL_CHARS.exec(remaining());
          if (match) {
            value += match[0];
            state.index += match[0].length;
          }
          push({ type: "text", value });
          continue;
        }
        if (prev && (prev.type === "globstar" || prev.star === true)) {
          prev.type = "star";
          prev.star = true;
          prev.value += value;
          prev.output = star;
          state.backtrack = true;
          state.globstar = true;
          consume(value);
          continue;
        }
        let rest = remaining();
        if (opts.noextglob !== true && /^\([^?]/.test(rest)) {
          extglobOpen("star", value);
          continue;
        }
        if (prev.type === "star") {
          if (opts.noglobstar === true) {
            consume(value);
            continue;
          }
          const prior = prev.prev;
          const before = prior.prev;
          const isStart = prior.type === "slash" || prior.type === "bos";
          const afterStar = before && (before.type === "star" || before.type === "globstar");
          if (opts.bash === true && (!isStart || rest[0] && rest[0] !== "/")) {
            push({ type: "star", value, output: "" });
            continue;
          }
          const isBrace = state.braces > 0 && (prior.type === "comma" || prior.type === "brace");
          const isExtglob = extglobs.length && (prior.type === "pipe" || prior.type === "paren");
          if (!isStart && prior.type !== "paren" && !isBrace && !isExtglob) {
            push({ type: "star", value, output: "" });
            continue;
          }
          while (rest.slice(0, 3) === "/**") {
            const after = input2[state.index + 4];
            if (after && after !== "/") {
              break;
            }
            rest = rest.slice(3);
            consume("/**", 3);
          }
          const isEnd = eos() || state.parens > 0 && rest === ")".repeat(state.parens) && !extglobs.some((extglob) => extglob.type === "negate");
          if (prior.type === "bos" && eos()) {
            prev.type = "globstar";
            prev.value += value;
            prev.output = globstar(opts);
            state.output = prev.output;
            state.globstar = true;
            consume(value);
            continue;
          }
          if (prior.type === "slash" && prior.prev.type !== "bos" && !afterStar && isEnd) {
            state.output = state.output.slice(0, -(prior.output + prev.output).length);
            prior.output = `(?:${prior.output}`;
            prev.type = "globstar";
            prev.output = globstar(opts) + (opts.strictSlashes ? ")" : "|$)");
            prev.value += value;
            state.globstar = true;
            state.output += prior.output + prev.output;
            consume(value);
            continue;
          }
          if (prior.type === "slash" && prior.prev.type !== "bos" && rest[0] === "/") {
            const end = rest[1] !== void 0 ? "|$" : "";
            state.output = state.output.slice(0, -(prior.output + prev.output).length);
            prior.output = `(?:${prior.output}`;
            prev.type = "globstar";
            prev.output = `${globstar(opts)}${SLASH_LITERAL}|${SLASH_LITERAL}${end})`;
            prev.value += value;
            state.output += prior.output + prev.output;
            state.globstar = true;
            consume(value + advance());
            push({ type: "slash", value: "/", output: "" });
            continue;
          }
          if (prior.type === "bos" && rest[0] === "/") {
            prev.type = "globstar";
            prev.value += value;
            prev.output = `(?:^|${SLASH_LITERAL}|${globstar(opts)}${SLASH_LITERAL})`;
            state.output = prev.output;
            state.globstar = true;
            consume(value + advance());
            push({ type: "slash", value: "/", output: "" });
            continue;
          }
          state.output = state.output.slice(0, -prev.output.length);
          prev.type = "globstar";
          prev.output = globstar(opts);
          prev.value += value;
          state.output += prev.output;
          state.globstar = true;
          consume(value);
          continue;
        }
        const token = { type: "star", value, output: star };
        if (opts.bash === true) {
          token.output = ".*?";
          if (prev.type === "bos" || prev.type === "slash") {
            token.output = nodot + token.output;
          }
          push(token);
          continue;
        }
        if (prev && (prev.type === "bracket" || prev.type === "paren") && opts.regex === true) {
          token.output = value;
          push(token);
          continue;
        }
        if (state.index === state.start || prev.type === "slash" || prev.type === "dot") {
          if (prev.type === "dot") {
            state.output += NO_DOT_SLASH;
            prev.output += NO_DOT_SLASH;
          } else if (opts.dot === true) {
            state.output += NO_DOTS_SLASH;
            prev.output += NO_DOTS_SLASH;
          } else {
            state.output += nodot;
            prev.output += nodot;
          }
          if (peek() !== "*") {
            state.output += ONE_CHAR;
            prev.output += ONE_CHAR;
          }
        }
        push(token);
      }
      while (state.brackets > 0) {
        if (opts.strictBrackets === true) throw new SyntaxError(syntaxError("closing", "]"));
        state.output = utils.escapeLast(state.output, "[");
        decrement("brackets");
      }
      while (state.parens > 0) {
        if (opts.strictBrackets === true) throw new SyntaxError(syntaxError("closing", ")"));
        state.output = utils.escapeLast(state.output, "(");
        decrement("parens");
      }
      while (state.braces > 0) {
        if (opts.strictBrackets === true) throw new SyntaxError(syntaxError("closing", "}"));
        state.output = utils.escapeLast(state.output, "{");
        decrement("braces");
      }
      if (opts.strictSlashes !== true && (prev.type === "star" || prev.type === "bracket")) {
        push({ type: "maybe_slash", value: "", output: `${SLASH_LITERAL}?` });
      }
      if (state.backtrack === true) {
        state.output = "";
        for (const token of state.tokens) {
          state.output += token.output != null ? token.output : token.value;
          if (token.suffix) {
            state.output += token.suffix;
          }
        }
      }
      return state;
    };
    parse.fastpaths = (input2, options) => {
      const opts = { ...options };
      const max = typeof opts.maxLength === "number" ? Math.min(MAX_LENGTH, opts.maxLength) : MAX_LENGTH;
      const len = input2.length;
      if (len > max) {
        throw new SyntaxError(`Input length: ${len}, exceeds maximum allowed length: ${max}`);
      }
      input2 = REPLACEMENTS[input2] || input2;
      const {
        DOT_LITERAL,
        SLASH_LITERAL,
        ONE_CHAR,
        DOTS_SLASH,
        NO_DOT,
        NO_DOTS,
        NO_DOTS_SLASH,
        STAR,
        START_ANCHOR
      } = constants3.globChars(opts.windows);
      const nodot = opts.dot ? NO_DOTS : NO_DOT;
      const slashDot = opts.dot ? NO_DOTS_SLASH : NO_DOT;
      const capture = opts.capture ? "" : "?:";
      const state = { negated: false, prefix: "" };
      let star = opts.bash === true ? ".*?" : STAR;
      if (opts.capture) {
        star = `(${star})`;
      }
      const globstar = (opts2) => {
        if (opts2.noglobstar === true) return star;
        return `(${capture}(?:(?!${START_ANCHOR}${opts2.dot ? DOTS_SLASH : DOT_LITERAL}).)*?)`;
      };
      const create = (str) => {
        switch (str) {
          case "*":
            return `${nodot}${ONE_CHAR}${star}`;
          case ".*":
            return `${DOT_LITERAL}${ONE_CHAR}${star}`;
          case "*.*":
            return `${nodot}${star}${DOT_LITERAL}${ONE_CHAR}${star}`;
          case "*/*":
            return `${nodot}${star}${SLASH_LITERAL}${ONE_CHAR}${slashDot}${star}`;
          case "**":
            return nodot + globstar(opts);
          case "**/*":
            return `(?:${nodot}${globstar(opts)}${SLASH_LITERAL})?${slashDot}${ONE_CHAR}${star}`;
          case "**/*.*":
            return `(?:${nodot}${globstar(opts)}${SLASH_LITERAL})?${slashDot}${star}${DOT_LITERAL}${ONE_CHAR}${star}`;
          case "**/.*":
            return `(?:${nodot}${globstar(opts)}${SLASH_LITERAL})?${DOT_LITERAL}${ONE_CHAR}${star}`;
          default: {
            const match = /^(.*?)\.(\w+)$/.exec(str);
            if (!match) return;
            const source2 = create(match[1]);
            if (!source2) return;
            return source2 + DOT_LITERAL + match[2];
          }
        }
      };
      const output = utils.removePrefix(input2, state);
      let source = create(output);
      if (source && opts.strictSlashes !== true) {
        source += `${SLASH_LITERAL}?`;
      }
      return source;
    };
    module.exports = parse;
  }
});

// node_modules/novitora/node_modules/picomatch/lib/picomatch.js
var require_picomatch = __commonJS({
  "node_modules/novitora/node_modules/picomatch/lib/picomatch.js"(exports, module) {
    "use strict";
    var scan = require_scan();
    var parse = require_parse();
    var utils = require_utils();
    var constants3 = require_constants();
    var isObject = (val) => val && typeof val === "object" && !Array.isArray(val);
    var picomatch2 = (glob2, options, returnState = false) => {
      if (Array.isArray(glob2)) {
        const fns = glob2.map((input2) => picomatch2(input2, options, returnState));
        const arrayMatcher = (str) => {
          for (const isMatch of fns) {
            const state2 = isMatch(str);
            if (state2) return state2;
          }
          return false;
        };
        return arrayMatcher;
      }
      const isState = isObject(glob2) && glob2.tokens && glob2.input;
      if (glob2 === "" || typeof glob2 !== "string" && !isState) {
        throw new TypeError("Expected pattern to be a non-empty string");
      }
      const opts = options || {};
      const posix2 = opts.windows;
      const regex = isState ? picomatch2.compileRe(glob2, options) : picomatch2.makeRe(glob2, options, false, true);
      const state = regex.state;
      delete regex.state;
      let isIgnored = () => false;
      if (opts.ignore) {
        const ignoreOpts = { ...options, ignore: null, onMatch: null, onResult: null };
        isIgnored = picomatch2(opts.ignore, ignoreOpts, returnState);
      }
      const matcher = (input2, returnObject = false) => {
        const { isMatch, match, output } = picomatch2.test(input2, regex, options, { glob: glob2, posix: posix2 });
        const result = { glob: glob2, state, regex, posix: posix2, input: input2, output, match, isMatch };
        if (typeof opts.onResult === "function") {
          opts.onResult(result);
        }
        if (isMatch === false) {
          result.isMatch = false;
          return returnObject ? result : false;
        }
        if (isIgnored(input2)) {
          if (typeof opts.onIgnore === "function") {
            opts.onIgnore(result);
          }
          result.isMatch = false;
          return returnObject ? result : false;
        }
        if (typeof opts.onMatch === "function") {
          opts.onMatch(result);
        }
        return returnObject ? result : true;
      };
      if (returnState) {
        matcher.state = state;
      }
      return matcher;
    };
    picomatch2.test = (input2, regex, options, { glob: glob2, posix: posix2 } = {}) => {
      if (typeof input2 !== "string") {
        throw new TypeError("Expected input to be a string");
      }
      if (input2 === "") {
        return { isMatch: false, output: "" };
      }
      const opts = options || {};
      const format = opts.format || (posix2 ? utils.toPosixSlashes : null);
      let match = input2 === glob2;
      let output = match && format ? format(input2) : input2;
      if (match === false) {
        output = format ? format(input2) : input2;
        match = output === glob2;
      }
      if (match === false || opts.capture === true) {
        if (opts.matchBase === true || opts.basename === true) {
          match = picomatch2.matchBase(input2, regex, options, posix2);
        } else {
          match = regex.exec(output);
        }
      }
      return { isMatch: Boolean(match), match, output };
    };
    picomatch2.matchBase = (input2, glob2, options, posix2 = options && options.windows) => {
      const regex = glob2 instanceof RegExp ? glob2 : picomatch2.makeRe(glob2, options);
      return regex.test(utils.basename(input2, { windows: posix2 }));
    };
    picomatch2.isMatch = (str, patterns, options) => picomatch2(patterns, options)(str);
    picomatch2.parse = (pattern, options) => {
      if (Array.isArray(pattern)) return pattern.map((p) => picomatch2.parse(p, options));
      return parse(pattern, { ...options, fastpaths: false });
    };
    picomatch2.scan = (input2, options) => scan(input2, options);
    picomatch2.compileRe = (state, options, returnOutput = false, returnState = false) => {
      if (returnOutput === true) {
        return state.output;
      }
      const opts = options || {};
      const prepend = opts.contains ? "" : "^";
      const append = opts.contains ? "" : "$";
      let source = `${prepend}(?:${state.output})${append}`;
      if (state && state.negated === true) {
        source = `^(?!${source}).*$`;
      }
      const regex = picomatch2.toRegex(source, options);
      if (returnState === true) {
        regex.state = state;
      }
      return regex;
    };
    picomatch2.makeRe = (input2, options = {}, returnOutput = false, returnState = false) => {
      if (!input2 || typeof input2 !== "string") {
        throw new TypeError("Expected a non-empty string");
      }
      let parsed = { negated: false, fastpaths: true };
      if (options.fastpaths !== false && (input2[0] === "." || input2[0] === "*")) {
        parsed.output = parse.fastpaths(input2, options);
      }
      if (!parsed.output) {
        parsed = parse(input2, options);
      }
      return picomatch2.compileRe(parsed, options, returnOutput, returnState);
    };
    picomatch2.toRegex = (source, options) => {
      try {
        const opts = options || {};
        return new RegExp(source, opts.flags || (opts.nocase ? "i" : ""));
      } catch (err) {
        if (options && options.debug === true) throw err;
        return /$^/;
      }
    };
    picomatch2.constants = constants3;
    module.exports = picomatch2;
  }
});

// node_modules/novitora/node_modules/picomatch/index.js
var require_picomatch2 = __commonJS({
  "node_modules/novitora/node_modules/picomatch/index.js"(exports, module) {
    "use strict";
    var pico = require_picomatch();
    var utils = require_utils();
    function picomatch2(glob2, options, returnState = false) {
      if (options && (options.windows === null || options.windows === void 0)) {
        options = { ...options, windows: utils.isWindows() };
      }
      return pico(glob2, options, returnState);
    }
    Object.assign(picomatch2, pico);
    module.exports = picomatch2;
  }
});

// src/main.ts
import { randomUUID as randomUUID2 } from "node:crypto";
import { appendFileSync } from "node:fs";
import { isAbsolute as isAbsolute2, relative as relative2, sep as sep5 } from "node:path";

// node_modules/novitora/dist/program.js
import { dirname as dirname8 } from "node:path";

// node_modules/@novitora/sdk/dist/esm/node.js
import { randomBytes } from "node:crypto";
import { createWriteStream, openAsBlob } from "node:fs";
import { access, constants, mkdir, open, rename, rm, stat } from "node:fs/promises";
import { basename, dirname, join, resolve, sep } from "node:path";
import { Readable as Readable2 } from "node:stream";
import { pipeline as pipeline2 } from "node:stream/promises";
import { fileURLToPath } from "node:url";

// node_modules/@novitora/sdk/dist/esm/errors.js
var KINDS = /* @__PURE__ */ Symbol.for("novitora.kinds");
var NovitoraError = class extends Error {
  /** @internal */
  static kind = "NovitoraError";
  name = "NovitoraError";
  /** The job this error is about, when one had already started. It goes on without you: `wait(job)` picks it up. */
  job;
  /** The same for a batch: `batches.wait(batch)` picks it up. */
  batch;
  /**
   * The repeat key of the call that failed, yours or the one the library made. Nobody can tell whether a lost answer
   * stood for a job: make the same call again with this `idempotencyKey`, and it is done and paid once.
   */
  idempotencyKey;
  /** For programs: the API's word for what went wrong, or the system's when it is about a file, such as `ENOENT`. */
  code;
  constructor(message, options) {
    super(message, options);
    const kinds = [];
    for (let one = new.target; one?.kind; one = Object.getPrototypeOf(one))
      if (Object.hasOwn(one, "kind"))
        kinds.push(one.kind);
    Object.defineProperty(this, KINDS, { value: kinds });
  }
};
Object.defineProperty(NovitoraError, Symbol.hasInstance, {
  value(value) {
    if (!Object.hasOwn(this, "kind"))
      return Function.prototype[Symbol.hasInstance].call(this, value);
    const kinds = value?.[KINDS];
    return Array.isArray(kinds) && kinds.includes(this.kind);
  }
});
var quoted = (text) => {
  if (/^\s*[[{]/.test(text))
    return "JSON that cannot be used";
  const words = text.slice(0, 5e3).replace(/<(script|style)\b[\s\S]*?(<\/\1>|$)|<[^>]*(>|$)/gi, " ").split(/\s+/).map((word) => /[/=]|[\w-]{25}/.test(word) ? "…" : word);
  return words.join(" ").trim().slice(0, 200) || (text ? "a page without words" : "nothing");
};
var APIError = class _APIError extends NovitoraError {
  /** @internal */
  static kind = "APIError";
  name = "APIError";
  /** The HTTP status. */
  status;
  /** For programs, such as `unknown_option`. New codes can appear. */
  code;
  /** The field the error is about. */
  param;
  /** True only when the same request can work later. */
  retryable;
  /** The page that explains the code. */
  docsUrl;
  /** Quote this when you write to us. */
  requestId;
  /** Seconds until a good moment to try again, when the API said so. */
  retryAfter;
  headers;
  /** The whole answer: parsed JSON, or text when it was none. */
  body;
  constructor(status, body, headers) {
    const detail = detailOf(body);
    super(detail?.message ?? `The API answered ${status}${typeof body === "string" && body ? `: ${quoted(body)}` : ""}`);
    this.status = status;
    this.body = body;
    this.headers = headers;
    Object.defineProperty(this, "headers", { enumerable: false });
    if (!detail)
      Object.defineProperty(this, "body", { enumerable: false });
    this.code = detail?.code;
    this.param = detail?.param ?? void 0;
    this.retryable = detail?.retryable ?? (didNothing(status) || isBroken(status));
    this.docsUrl = detail?.docs_url ?? void 0;
    this.requestId = detail?.request_id ?? headers.get("request-id") ?? headers.get("cf-ray") ?? void 0;
    this.retryAfter = retryAfterSeconds(headers);
  }
  /** The error class for a status, so you can catch, say, every `RateLimitError`. */
  static from(status, body, headers) {
    const Subclass = STATUS_CLASSES[status] ?? (status >= 500 ? ServerError : _APIError);
    return new Subclass(status, body, headers);
  }
};
var didNothing = (status) => status === 425 || status === 429 || status === 503;
var isBroken = (status) => status === 408 || status >= 500 && status !== 503;
var AuthenticationError = class extends APIError {
  /** @internal */
  static kind = "AuthenticationError";
  name = "AuthenticationError";
};
var PaymentRequiredError = class extends APIError {
  /** @internal */
  static kind = "PaymentRequiredError";
  name = "PaymentRequiredError";
};
var PermissionDeniedError = class extends APIError {
  /** @internal */
  static kind = "PermissionDeniedError";
  name = "PermissionDeniedError";
};
var NotFoundError = class extends APIError {
  /** @internal */
  static kind = "NotFoundError";
  name = "NotFoundError";
};
var ConflictError = class extends APIError {
  /** @internal */
  static kind = "ConflictError";
  name = "ConflictError";
};
var InvalidRequestError = class extends APIError {
  /** @internal */
  static kind = "InvalidRequestError";
  name = "InvalidRequestError";
};
var RateLimitError = class extends APIError {
  /** @internal */
  static kind = "RateLimitError";
  name = "RateLimitError";
};
var ServerError = class extends APIError {
  /** @internal */
  static kind = "ServerError";
  name = "ServerError";
};
var STATUS_CLASSES = {
  400: InvalidRequestError,
  401: AuthenticationError,
  402: PaymentRequiredError,
  403: PermissionDeniedError,
  404: NotFoundError,
  409: ConflictError,
  413: InvalidRequestError,
  415: InvalidRequestError,
  422: InvalidRequestError,
  429: RateLimitError
};
var APIConnectionError = class extends NovitoraError {
  /** @internal */
  static kind = "APIConnectionError";
  name = "APIConnectionError";
  constructor(message = "The connection failed.", options) {
    super(message, options);
  }
};
var APITimeoutError = class extends APIConnectionError {
  /** @internal */
  static kind = "APITimeoutError";
  name = "APITimeoutError";
  constructor(message = "The request took too long.") {
    super(message);
  }
};
var AbortError = class extends NovitoraError {
  /** @internal */
  static kind = "AbortError";
  name = "AbortError";
  constructor(message = "Stopped by the caller.") {
    super(message);
  }
};
var JobFailedError = class extends NovitoraError {
  /** @internal */
  static kind = "JobFailedError";
  name = "JobFailedError";
  job;
  /** Why, for programs, such as `password_required`. New codes can appear. */
  code;
  param;
  /** True only when the same request can work later. */
  retryable;
  constructor(job) {
    super(job.error?.message ?? `The job ${job.id} ended as ${job.status}.`);
    this.job = job;
    this.code = job.error?.code ?? (job.status === "canceled" ? "job_canceled" : "unknown");
    this.param = job.error?.param ?? void 0;
    this.retryable = job.error?.retryable ?? false;
  }
};
var detailOf = (body) => {
  const error = typeof body === "object" && body !== null ? body.error : void 0;
  return typeof error === "object" && error !== null ? error : void 0;
};
var retryAfterSeconds = (headers) => {
  const value = headers.get("retry-after")?.trim();
  if (!value)
    return void 0;
  if (/^\d+(\.\d+)?$/.test(value))
    return Number(value);
  const now2 = Date.parse(headers.get("date") ?? "") || Date.now();
  const date = Date.parse(value);
  return Number.isNaN(date) ? void 0 : Math.max(0, (date - now2) / 1e3);
};

// node_modules/@novitora/sdk/dist/esm/node-fetch.js
import { Buffer as Buffer2 } from "node:buffer";
import * as http from "node:http";
import * as https from "node:https";
import { pipeline, Readable } from "node:stream";
import * as tls from "node:tls";
import * as zlib from "node:zlib";
var usual = { keepAlive: true, proxyEnv: process.env };
var plainAgent;
var secureAgent;
var withSystem = false;
var QUIET_MS = 2e4;
var used = /* @__PURE__ */ new WeakMap();
var watched = (agent2) => {
  const keep = agent2.keepSocketAlive;
  agent2.keepSocketAlive = (socket) => {
    used.set(socket, Date.now());
    return keep.call(agent2, socket);
  };
  return agent2;
};
var closeQuiet = (agent2, ms) => {
  for (const sockets of Object.values(agent2.freeSockets ?? {}))
    for (const socket of [...sockets ?? []]) {
      const last2 = used.get(socket);
      if (last2 !== void 0 && Math.abs(Date.now() - last2) >= ms)
        socket.destroy();
    }
};
var UNKNOWN_SIGNER = /* @__PURE__ */ new Set([
  "UNABLE_TO_GET_ISSUER_CERT",
  "UNABLE_TO_GET_ISSUER_CERT_LOCALLY",
  "UNABLE_TO_VERIFY_LEAF_SIGNATURE",
  "SELF_SIGNED_CERT_IN_CHAIN",
  "DEPTH_ZERO_SELF_SIGNED_CERT"
]);
var useSystemCertificates = () => {
  if (!withSystem && typeof tls.getCACertificates === "function") {
    withSystem = true;
    const ca = [...tls.getCACertificates("default"), ...tls.getCACertificates("system")];
    secureAgent = watched(new https.Agent({ ...usual, ca }));
  }
  return withSystem;
};
var UNPACK = /* @__PURE__ */ new Map([
  ["gzip", zlib.createGunzip],
  ["deflate", zlib.createInflate],
  ["br", zlib.createBrotliDecompress],
  ["zstd", zlib.createZstdDecompress]
]);
var unpacked = (message) => {
  const codings = (message.headers["content-encoding"] ?? "").toLowerCase().split(/[\s,]+/);
  let bytes = message;
  for (const coding of codings.filter((one) => one && one !== "identity").reverse()) {
    const unpack = UNPACK.get(coding);
    if (!unpack)
      throw new Error(`the answer came packed as ${JSON.stringify(coding)}, which cannot be unpacked`);
    bytes = pipeline(bytes, unpack(), () => {
    });
  }
  return bytes;
};
var once = (url, { method, headers, body, signal }) => new Promise((resolve6, reject) => {
  const secure = url.startsWith("https:");
  if (secure)
    secureAgent ??= watched(new https.Agent(usual));
  else
    plainAgent ??= watched(new http.Agent(usual));
  const agent2 = secure ? secureAgent : plainAgent;
  closeQuiet(agent2, QUIET_MS);
  const size = body === void 0 ? void 0 : typeof body === "string" ? Buffer2.byteLength(body) : body.size;
  const sent = { ...headers, ...size === void 0 ? {} : { "content-length": String(size) } };
  const request = (secure ? https : http).request(url, {
    method,
    headers: sent,
    agent: agent2,
    ...signal ? { signal } : {}
  });
  let answered = false;
  request.once("response", (message) => {
    answered = true;
    const status = message.statusCode ?? 0;
    try {
      const received = new Headers();
      for (let i = 0; i + 1 < message.rawHeaders.length; i += 2) {
        received.append(message.rawHeaders[i], message.rawHeaders[i + 1]);
      }
      const empty2 = method === "HEAD" || status === 204 || status === 205 || status === 304;
      if (empty2)
        message.resume();
      const stream = empty2 ? null : Readable.toWeb(unpacked(message));
      resolve6(new Response(stream, { status, statusText: message.statusMessage ?? "", headers: received }));
    } catch (error) {
      message.destroy();
      reject(error);
    }
  });
  request.on("error", (error) => {
    if (answered)
      return;
    closeQuiet(agent2, 0);
    reject(error);
  });
  if (body === void 0 || typeof body === "string")
    request.end(body);
  else {
    const source = Readable.fromWeb(body.stream());
    source.on("error", (error) => request.destroy(error));
    request.on("close", () => source.destroy());
    source.pipe(request);
  }
});
var nodeFetch = async (url, init) => {
  const knewSystem = withSystem;
  try {
    return await once(url, init);
  } catch (error) {
    const { code: code2 } = error;
    if (code2 === "ERR_PROXY_INVALID_CONFIG")
      throw new NovitoraError("The address of the proxy in HTTPS_PROXY or HTTP_PROXY cannot be used. In a password %2F stands for / and %40 for @.");
    if (!knewSystem && code2 && UNKNOWN_SIGNER.has(code2) && useSystemCertificates())
      return once(url, init);
    throw error;
  }
};

// node_modules/@novitora/sdk/dist/esm/options.js
var checkNames = (options, known) => {
  const unknown = Object.entries(options).filter(([name, value]) => value !== void 0 && !Object.hasOwn(known, name));
  if (unknown.length > 0) {
    throw new NovitoraError(`There is no option called ${unknown.map(([name]) => name).join(", ")}.`);
  }
};

// node_modules/@novitora/sdk/dist/esm/runtime.js
var runtime = {
  fetch: typeof fetch === "function" ? (url, init) => fetch(url, init) : void 0
};
var agent = () => globalThis.navigator?.userAgent ?? "";
var inWebPage = () => {
  const scope = globalThis;
  if (scope.window !== void 0 && scope.document !== void 0)
    return true;
  return typeof scope.WorkerGlobalScope === "function" && /^Mozilla\//.test(agent());
};
var canWaitForOthers = () => /^(Node\.js|Bun|Deno|Mozilla)\b/.test(agent());
var surroundings = () => {
  const { process: process3 } = globalThis;
  const name = agent().replace(/[();]/g, "") || "unknown";
  const node = process3?.versions?.node;
  const runtime2 = node && /^(Node\.js|unknown)/.test(name) ? `Node.js/${node}` : name;
  return [runtime2, [process3?.platform, process3?.arch].filter(Boolean).join(" ")].filter(Boolean).join("; ");
};
var env = (name) => {
  try {
    const value = globalThis.process?.env?.[name];
    return value?.trim() || void 0;
  } catch {
    return void 0;
  }
};

// node_modules/@novitora/sdk/dist/esm/version.js
var VERSION = "1.7.5";

// node_modules/@novitora/sdk/dist/esm/transport.js
var DEFAULT_BASE_URL = "https://api.novitora.com";
var CHANGELOG = "https://novitora.com/docs/api/changelog";
var DEFAULT_TIMEOUT_MS = 6e4;
var LONGEST_TIMER_MS = 2 ** 31 - 1;
var TRIES = 3;
var LONGEST_PAUSE_SECONDS = 60;
var PAUSES_SECONDS = [1, 4, 8, 15, 30];
var PATIENCE_MS = 5 * 6e4;
var SLOWEST_BYTES_PER_MS = 16;
var warned = /* @__PURE__ */ new Set();
var CLIENT_OPTIONS = {
  apiKey: true,
  baseURL: true,
  timeout: true,
  retries: true,
  fetch: true,
  headers: true,
  userAgent: true,
  dangerouslyAllowBrowser: true
};
var REQUEST_OPTIONS = {
  signal: true,
  timeout: true,
  retries: true,
  idempotencyKey: true,
  headers: true
};
var checkRequestOptions = (options) => checkNames(options, REQUEST_OPTIONS);
var HEADER_NAME = /^[!#$%&'*+.^_`|~0-9a-z-]+$/;
var HEADER_VALUE = /^[\t\x20-\x7e\x80-\xff]*$/;
var WHOLE_ADDRESS = /^https?:\/\//i;
var ADDRESS = /^https?:\/\/(\[[^\]/]+\]|[^/?#@:\s]+)(:\d+)?(\/[^?#\s]*)?$/i;
var segment = (value) => {
  if (typeof value !== "string" || !value || value === "." || value === "..") {
    throw new NovitoraError(`This is not an id or a name: ${JSON.stringify(value)}`);
  }
  return encodeURIComponent(value);
};
var sleep = (ms, signal) => new Promise((resolve6, reject) => {
  if (signal?.aborted)
    return reject(new AbortError());
  const stop2 = () => {
    clearTimeout(timer);
    reject(new AbortError());
  };
  const timer = setTimeout(() => {
    signal?.removeEventListener("abort", stop2);
    resolve6();
  }, ms);
  signal?.addEventListener("abort", stop2, { once: true });
});
var pauseBefore = (tried, headers, patient = false) => {
  const asked = headers ? retryAfterSeconds(headers) : void 0;
  if (asked !== void 0) {
    const least = Math.max(1, asked);
    return asked > LONGEST_PAUSE_SECONDS && !patient ? void 0 : least * 1e3 + Math.random() * Math.max(250, least * 100);
  }
  const usual2 = PAUSES_SECONDS[Math.min(tried, PAUSES_SECONDS.length) - 1];
  return usual2 * 1e3 * (0.75 + Math.random() * 0.5);
};
var checkTimeout = (value) => {
  if (typeof value !== "number" || !(value > 0) || value === Number.POSITIVE_INFINITY)
    throw new NovitoraError("timeout is a number of milliseconds, more than 0.");
  return value;
};
var keyed = async (key, work2) => {
  try {
    return await work2();
  } catch (error) {
    if (key !== void 0 && error instanceof NovitoraError)
      error.idempotencyKey = key;
    throw error;
  }
};
var Transport = class {
  baseURL;
  // Really private: whoever prints the client must not print the key.
  #apiKey;
  #headers;
  timeout;
  retries;
  fetch;
  userAgent;
  guarded;
  constructor(options = {}) {
    checkNames(options, CLIENT_OPTIONS);
    const given = options.apiKey === void 0 ? env("NOVITORA_API_KEY") : options.apiKey;
    this.#apiKey = typeof given === "function" ? given : textOf(given);
    const address = options.baseURL ?? env("NOVITORA_BASE_URL");
    this.baseURL = (address ?? DEFAULT_BASE_URL).replace(/\/+$/, "").replace(/\/v1$/, "").replace(/^http:(?=\/\/([^/]+\.)?novitora\.com([:/]|$))/i, "https:");
    if (!ADDRESS.test(this.baseURL) || URL.canParse?.(this.baseURL) === false) {
      throw new NovitoraError("baseURL has to be a whole address, such as https://gateway.example.com/novitora, without a name or a password in it.");
    }
    this.timeout = checkTimeout(options.timeout ?? DEFAULT_TIMEOUT_MS);
    this.retries = options.retries ?? true;
    const chosen = options.fetch ?? runtime.fetch;
    if (!chosen)
      throw new NovitoraError("There is no fetch here: pass one as `fetch`.");
    this.fetch = chosen;
    this.#headers = options.headers ?? {};
    this.userAgent = [options.userAgent, `novitora-node/${VERSION} (${surroundings()})`].filter(Boolean).join(" ");
    this.guarded = inWebPage() && !options.dangerouslyAllowBrowser;
    if (typeof this.#apiKey === "string")
      this.checkKey(this.#apiKey);
  }
  checkKey(key) {
    if (/[^\x21-\x7e]/.test(key)) {
      throw new NovitoraError("The API key has a space, a line break or another character that no key has.");
    }
    if (this.guarded && /^nvt_(?!tmp_)/.test(key)) {
      throw new NovitoraError("An API key does not belong in a web page: every visitor could copy it. Make a pass on your server (`passes.create()`) and give the page its token.");
    }
    if (/^nvt_[a-z0-9]+_self_/.test(key) && this.baseURL === DEFAULT_BASE_URL) {
      throw new NovitoraError("This key belongs to an API in your own network: pass its address as `baseURL` or set NOVITORA_BASE_URL.");
    }
  }
  async key() {
    const given = this.#apiKey;
    const key = typeof given === "function" ? textOf(await given()) : given;
    if (!key) {
      throw new NovitoraError("There is no API key: pass `apiKey` or set NOVITORA_API_KEY. Make one at https://novitora.com/account/api-keys.");
    }
    if (key !== given)
      this.checkKey(key);
    return key;
  }
  /** False when the caller has switched repeats off. */
  repeats(options) {
    return options.retries ?? this.retries;
  }
  address(call) {
    const whole = WHOLE_ADDRESS.test(call.path);
    const url = new URL(whole ? call.path : `${this.baseURL}/${call.path.replace(/^\/+/, "")}`);
    for (const [name, value] of Object.entries(call.query ?? {})) {
      if (value === void 0 || value === null)
        continue;
      url.searchParams.set(name, Array.isArray(value) ? value.join(",") : String(value));
    }
    return { url: url.href, own: !whole };
  }
  /**
   * Sends a request, reads its answer with `read`, and repeats both when that is safe: three tries in all.
   * `read` that takes its time (a download) calls `opened()` first, which ends the time limit. It hears how many tries
   * it took to get here.
   */
  send(call, options, read2) {
    const key = call.takesKey ? repeatKeyOf(options) : void 0;
    return keyed(key, () => this.tries(call, options, read2, key));
  }
  async tries(call, options, read2, key) {
    checkRequestOptions(options);
    const { url, own } = this.address(call);
    const body = call.body ?? (call.json === void 0 ? void 0 : jsonOf(call.json));
    const headers = lower(own ? [this.#headers, options.headers, call.headers] : [call.headers]);
    if (call.json !== void 0)
      headers["content-type"] = "application/json";
    if (key !== void 0)
      headers["idempotency-key"] = key;
    if (!inWebPage())
      headers["user-agent"] = this.userAgent;
    for (const [name, value] of Object.entries(headers)) {
      if (value === void 0)
        throw new NovitoraError(`The header ${JSON.stringify(name)} has no value.`);
      if (!HEADER_NAME.test(name) || !HEADER_VALUE.test(value))
        throw new NovitoraError(`The header ${JSON.stringify(name)} has a character that no header can hold.`);
    }
    const usual2 = checkTimeout(options.timeout ?? this.timeout);
    const limit = Math.min(usual2 + (call.hold ?? 0) * 1e3 + (call.body?.size ?? 0) / SLOWEST_BYTES_PER_MS, LONGEST_TIMER_MS);
    const tries = this.repeats(options) ? TRIES : 1;
    const always = call.takesKey || (call.repeat ?? "always") === "always";
    const began = performance.now();
    let mayBeDone = false;
    for (let tried = 1; ; tried++) {
      if (options.signal?.aborted)
        throw new AbortError();
      if (own && call.auth !== false)
        headers.authorization = `Bearer ${await this.key()}`;
      const clock = new AbortController();
      const timer = setTimeout(() => clock.abort(), limit);
      const opened = () => clearTimeout(timer);
      const signal = options.signal ? AbortSignal.any([options.signal, clock.signal]) : clock.signal;
      let pause;
      try {
        const response = await this.fetch(url, {
          method: call.method,
          headers,
          ...body === void 0 ? {} : { body },
          signal,
          redirect: "manual"
        });
        if (own)
          this.warn(call, response.headers);
        if (response.ok)
          return await read2(response, opened, tried);
        const answer = await readAnswer(response).catch(() => void 0);
        if (response.status === 404 && call.method === "DELETE" && mayBeDone)
          return void 0;
        mayBeDone ||= isBroken(response.status);
        const isRefused2 = didNothing(response.status);
        const again2 = isRefused2 || isBroken(response.status) && always;
        if (isRefused2 && call.patient && tries > 1 && retryAfterSeconds(response.headers) !== void 0) {
          const next = pauseBefore(tried, response.headers, true);
          if (performance.now() - began + next < PATIENCE_MS) {
            pause = next;
            tried--;
          }
        } else if (tried < tries && again2)
          pause = pauseBefore(tried, response.headers);
        if (pause === void 0)
          throw APIError.from(response.status, answer, response.headers);
      } catch (cause) {
        if (options.signal?.aborted)
          throw new AbortError();
        if (cause instanceof NovitoraError)
          throw cause;
        const late = clock.signal.aborted;
        if (!always || tried >= tries) {
          const { host } = new URL(url);
          throw late ? new APITimeoutError(`${host} did not answer within ${Math.round(limit) / 1e3} seconds.`) : new APIConnectionError(`The connection to ${host} failed${reasonOf(cause)}`, { cause });
        }
        mayBeDone = true;
        pause = pauseBefore(tried);
      } finally {
        clearTimeout(timer);
      }
      await sleep(pause, options.signal);
    }
  }
  /** A request whose answer is JSON, or nothing. */
  json(call, options = {}) {
    return this.send(call, options, async (response) => {
      if (WHOLE_ADDRESS.test(call.path))
        await response.text();
      else
        return await readObject(response, call.mayBeEmpty ?? call.method === "DELETE");
      return void 0;
    });
  }
  /** Says once that something in a kind of call is outdated, or this version of the library as a whole. */
  warn(call, headers) {
    if (!headers.get("deprecation"))
      return;
    const path2 = call.path.replace(/\?.*/, "").replace(/\/[a-z]+_[A-Za-z0-9]+(?=\/|$)/g, "/{id}");
    const kind = `${call.method} ${path2}`;
    const page = headers.get("link")?.match(/<(https:\/\/[^<>\s]+)>;[^,]*\brel="?deprecation\b/i)?.[1] ?? CHANGELOG;
    const thing = page === CHANGELOG ? kind : page;
    if (warned.has(thing))
      return;
    warned.add(thing);
    const end = headers.get("sunset");
    console.warn(`Novitora: something in ${kind} is outdated${end ? ` and stops working on ${end}` : ""}. See ${page}. It was sent by ${this.userAgent}.`);
  }
};
var lower = (all) => Object.fromEntries(all.flatMap((one) => Object.entries(one ?? {})).map(([name, value]) => [name.toLowerCase(), value]));
var readAnswer = async (response) => {
  const text = await response.text();
  try {
    return JSON.parse(text);
  } catch {
    return text || void 0;
  }
};
var readObject = async (response, mayBeEmpty = false) => {
  const text = await response.text();
  if (response.status === 204 && mayBeEmpty)
    return void 0;
  let answer;
  try {
    answer = JSON.parse(text);
  } catch {
  }
  if (typeof answer === "object" && answer !== null && !Array.isArray(answer))
    return answer;
  throw new Error(`this came instead of the API's answer: ${quoted(text)}`);
};
var ADVICE = [
  [/^(ENOTFOUND|EAI_AGAIN)$/, "Check the name, and whether this machine can look names up"],
  [
    /^(ECONNREFUSED|EHOSTUNREACH|ENETUNREACH|EHOSTDOWN|ETIMEDOUT)$/,
    "Check whether this machine may go there, and HTTPS_PROXY if your network has a proxy"
  ],
  [
    /CERT|^UNABLE_TO_/,
    "Your network may open the encryption: add its certificate to the system, or name its file in NODE_EXTRA_CA_CERTS"
  ]
];
var reasonOf = (cause) => {
  let inner = cause instanceof Error && cause.cause instanceof Error ? cause.cause : cause;
  if (inner instanceof AggregateError && !inner.message)
    inner = inner.errors[0];
  if (!(inner instanceof Error))
    return ".";
  const { code: code2 } = inner;
  const reason = inner.message.trim() || (isText(code2) ? code2 : "");
  const advice = isText(code2) ? ADVICE.find(([codes]) => codes.test(code2))?.[1] : void 0;
  return `${reason && `: ${reason}`}${advice ? `. ${advice}.` : reason ? "" : "."}`;
};
var isText = (value) => typeof value === "string";
var textOf = (key) => {
  if (isText(key))
    return key.trim();
  if (key === null || key === void 0)
    return key;
  throw new NovitoraError("`apiKey` is a text, or a function that gives one.");
};
var jsonOf = (value) => {
  try {
    return JSON.stringify(value);
  } catch (cause) {
    throw new NovitoraError("A field has something in it that cannot be sent as JSON, such as itself or a BigInt.", {
      cause
    });
  }
};
var repeatKeyOf = ({ idempotencyKey: key }) => {
  if (key === void 0)
    return `sdk-${crypto.randomUUID()}`;
  if (typeof key !== "string" || !/^[\x20-\x7e]{1,255}$/.test(key) || !key.trim()) {
    throw new NovitoraError("idempotencyKey has to be 1 to 255 plain characters (ASCII).");
  }
  return key;
};
var uploadKey = async (key, field, place) => {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(JSON.stringify([key, field, place])));
  return `sdk-${Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("")}`;
};

// node_modules/@novitora/sdk/dist/esm/files.js
var REFERENCE = /^(https?:\/\/|data:|[a-z]+_[A-Za-z0-9]+$)/i;
var ONE_REQUEST = 20 * 1024 * 1024;
var AT_ONCE = 4;
var MOST_JOBS = 1e3;
var limiter = (places) => {
  let free = places;
  const waiting = /* @__PURE__ */ new Set();
  return async (work2, signal) => {
    if (signal?.aborted)
      throw new AbortError();
    if (free > 0)
      free--;
    else {
      await new Promise((resolve6, reject) => {
        const go = () => {
          signal?.removeEventListener("abort", stop2);
          resolve6();
        };
        const stop2 = () => {
          waiting.delete(go);
          reject(new AbortError());
        };
        waiting.add(go);
        signal?.addEventListener("abort", stop2, { once: true });
      });
    }
    try {
      return await work2();
    } finally {
      const [next] = waiting;
      if (next) {
        waiting.delete(next);
        next();
      } else
        free++;
    }
  };
};
var uploadLimiter = (all) => {
  const own = limiter(AT_ONCE);
  return all ? (work2, signal) => own(() => all(work2, signal), signal) : own;
};
var isText2 = (value) => typeof value === "string";
var referenceOf = (value, field) => {
  if (isText2(value)) {
    if (REFERENCE.test(value))
      return value;
    throw new NovitoraError(`\`${field}\` is a text, but neither a link nor an id. A link starts with https://. For a file on your disk use fromPath("…") from "@novitora/sdk/node".`);
  }
  if (typeof value !== "object" || value === null || value instanceof Blob)
    return void 0;
  const { id } = value;
  return isText2(id) && /^[a-z]+_[A-Za-z0-9]+$/.test(id) ? id : void 0;
};
var isFile = (value) => value instanceof Blob || value instanceof ArrayBuffer || ArrayBuffer.isView(value) || typeof value.blob === "function";
var lastPart = (path2) => path2.split(/[\\/]/).pop() || "file";
var checkAnswer = (value, field) => {
  if (typeof Response === "undefined" || !(value instanceof Response))
    return;
  if (!value.ok)
    throw new NovitoraError(`The Response in \`${field}\` has the status ${value.status}.`);
  if (value.bodyUsed)
    throw new NovitoraError(`The Response in \`${field}\` was read already.`);
};
var openFile = async (value, field) => {
  if (value instanceof Blob) {
    const { name } = value;
    return { blob: value, name: isText2(name) && name ? lastPart(name) : "file" };
  }
  if (value instanceof ArrayBuffer || ArrayBuffer.isView(value)) {
    return { blob: new Blob([value]), name: "file" };
  }
  if (typeof Response !== "undefined" && value instanceof Response) {
    checkAnswer(value, field);
    let name = "file";
    try {
      name = lastPart(decodeURIComponent(new URL(value.url).pathname));
    } catch {
    }
    return { blob: await value.blob(), name };
  }
  if (typeof value === "object" && value !== null && typeof value.blob === "function") {
    const file = value;
    return { blob: await file.blob(), name: isText2(file.name) && file.name ? lastPart(file.name) : "file" };
  }
  throw new NovitoraError('files.upload() takes a file: a Blob, bytes, a Response, or fromPath("…").');
};
var formOf = async (fields) => {
  const boundary = `novitora-${crypto.randomUUID()}`;
  const quoted2 = (text) => text.replace(/["\r\n]/g, (character) => encodeURIComponent(character));
  const pieces = [];
  for (const [field, value] of fields) {
    const head = `--${boundary}\r
Content-Disposition: form-data; name="${quoted2(field)}"`;
    if (isText2(value)) {
      pieces.push(new Blob([`${head}\r
\r
${value}\r
`]));
      continue;
    }
    const type2 = /^[\w.+-]+\/[\w.+-]+$/.test(value.blob.type) ? value.blob.type : "application/octet-stream";
    const start = `${head}; filename="${quoted2(value.name)}"\r
Content-Type: ${type2}\r
\r
`;
    pieces.push(new Blob([start]), value.blob, new Blob(["\r\n"]));
  }
  pieces.push(new Blob([`--${boundary}--\r
`]));
  const form = (parts) => new Blob(parts, { type: `multipart/form-data; boundary=${boundary}` });
  const whole = form(pieces);
  if (whole.size === pieces.reduce((sum, { size }) => sum + size, 0))
    return whole;
  return form(await Promise.all(pieces.map((piece) => piece.arrayBuffer())));
};
var forEach = async (all, signal, work2) => {
  const stop2 = new AbortController();
  const both = signal ? AbortSignal.any([signal, stop2.signal]) : stop2.signal;
  let failure;
  const waiting = all.values();
  const worker = async () => {
    for (const one of waiting) {
      if (stop2.signal.aborted)
        return;
      try {
        await work2(one, both);
      } catch (error) {
        failure ??= error;
        stop2.abort();
      }
    }
  };
  await Promise.all(Array.from({ length: AT_ONCE }, worker));
  if (failure !== void 0)
    throw failure;
};
var sendFile = async (client, file, key, limit, options, patient = false) => {
  const { blob, name } = file;
  const own = { ...options, idempotencyKey: key };
  if (blob.size <= ONE_REQUEST) {
    const body = await formOf([["file", file]]);
    const headers = { "content-type": body.type };
    const call = { method: "POST", path: "/v1/files", body, headers, takesKey: true, patient };
    return limit(() => client.json(call, own), options.signal);
  }
  const ask2 = () => client.json({ method: "POST", path: "/v1/files/start-upload", json: { name, size: blob.size }, takesKey: true, patient }, own);
  let uploaded = await ask2();
  for (let round = 1; uploaded.upload; round++) {
    const { parts, headers } = uploaded.upload;
    const missing = parts.filter((part) => !part.received);
    const stop2 = new AbortController();
    const signal = options.signal ? AbortSignal.any([options.signal, stop2.signal]) : stop2.signal;
    let expired = false;
    let failure;
    await Promise.all(missing.map(async (part) => {
      const body = blob.slice(part.offset, part.offset + part.size);
      const call = { method: "PUT", path: part.url, body, headers, auth: false, patient };
      const put = async () => {
        if (expired)
          return;
        try {
          await client.json(call, { ...options, signal });
        } catch (error) {
          if (!(error instanceof APIError && error.status === 404))
            throw error;
          expired = true;
        }
      };
      try {
        await limit(put, signal);
      } catch (error) {
        failure ??= error;
        stop2.abort();
      }
    }));
    if (failure !== void 0 && !expired)
      throw failure;
    if (!expired)
      return client.json({ method: "GET", path: `/v1/files/${uploaded.id}`, patient }, options);
    if (round >= 5)
      throw new NovitoraError("The addresses for this upload ran out again and again: the connection is too slow.");
    uploaded = await ask2();
  }
  return uploaded;
};
var lookAt = (input2, entry = "") => {
  const json = {};
  const local2 = [];
  let named = 0;
  const look = (value, name, place, isMany, put) => {
    const wantsFile = name === "file" || name === "files" || name === "subtitles";
    if (typeof value !== "object" && !(wantsFile && isText2(value) && value) || value === null)
      return value;
    const field = `${entry}${name}`;
    const spot = isMany ? `${field}[${place}]` : field;
    const reference = referenceOf(value, spot);
    if (reference !== void 0) {
      named++;
      return reference;
    }
    if (!isFile(value)) {
      if (wantsFile)
        throw new NovitoraError(`\`${spot}\` is no file: give a link, an id, a job, a Blob, bytes, a Response, or fromPath("…").`);
      return value;
    }
    local2.push({ field, place, spot, value, put });
    return void 0;
  };
  for (const [name, value] of Object.entries(input2)) {
    if (Array.isArray(value)) {
      const list = [];
      json[name] = list;
      value.forEach((one, place) => {
        list[place] = look(one, name, place, true, (id) => {
          list[place] = id;
        });
      });
    } else {
      json[name] = look(value, name, 0, false, (id) => {
        json[name] = id;
      });
    }
  }
  return { json, local: local2, named };
};
var prepareInput = async (client, input2, key, limit, options) => {
  const { json, local: local2, named } = lookAt(input2);
  if (local2.length === 0)
    return { json };
  const files = await Promise.all(local2.map(async (one) => ({ ...one, opened: await openFile(one.value, one.field) })));
  const size = files.reduce((sum, { opened }) => sum + opened.blob.size, 0);
  if (named === 0 && size <= ONE_REQUEST) {
    const fields = [];
    for (const [field, value] of Object.entries(json)) {
      const here = files.filter((one) => one.field === field);
      if (here.length > 0)
        for (const { opened } of here)
          fields.push([field, opened]);
      else if (value !== void 0 && value !== null) {
        fields.push([field, typeof value === "object" ? jsonOf(value) : String(value)]);
      }
    }
    return { body: await formOf(fields) };
  }
  await forEach(files, options.signal, async ({ field, place, opened, put }, signal) => {
    put((await sendFile(client, opened, await uploadKey(key, field, place), limit, { ...options, signal })).id);
  });
  return { json };
};
var EMPTY = "data:application/octet-stream;base64,";
var prepareBatch = async (client, input2, key, limit, options) => {
  const { jobs, ...beside } = input2;
  const { json, local: local2 } = lookAt(beside);
  if (Array.isArray(jobs)) {
    json.jobs = jobs.map((job, place) => {
      if (typeof job !== "object" || job === null || Array.isArray(job) || isFile(job))
        throw new NovitoraError(`\`jobs[${place}]\` is not what one job takes, such as { file, to: "pdf" }. A list of files is \`files\`.`);
      const entry = lookAt(job, `jobs[${place}].`);
      local2.push(...entry.local);
      return entry.json;
    });
  } else if (jobs !== void 0)
    json.jobs = jobs;
  if (local2.length === 0)
    return json;
  const most = Math.max(...[json.files, json.jobs].map((list) => Array.isArray(list) ? list.length : 0));
  if (most > MOST_JOBS)
    throw new NovitoraError(`A batch takes ${MOST_JOBS} files or jobs, and this one has ${most}.`);
  const files = /* @__PURE__ */ new Map();
  for (const one of local2)
    files.set(one.value, [...files.get(one.value) ?? [], one]);
  const all = [...files.values()];
  await forEach(all, options.signal, async (places) => {
    const { spot, value } = places[0];
    checkAnswer(value, spot);
    await value.check?.();
  });
  await forEach(all, options.signal, async (places, signal) => {
    const { field, place, spot, value } = places[0];
    const opened = await openFile(value, spot);
    let id = EMPTY;
    if (opened.blob.size > 0) {
      const own = { ...options, signal };
      const sending = sendFile(client, opened, await uploadKey(key, field, place), limit, own, true);
      id = (await sending.catch((error) => Promise.reject(at(spot, opened.name, error)))).id;
    }
    for (const { put } of places)
      put(id);
  });
  return json;
};
var at = (spot, name, error) => {
  if (error instanceof InvalidRequestError) {
    error.message = `${spot} (${name}): ${error.message}`;
    Object.assign(error, { param: spot });
  }
  return error;
};

// node_modules/@novitora/sdk/dist/esm/pages.js
var Pages = class {
  #load;
  constructor(client, call, options) {
    this.#load = (cursor) => client.json({ ...call, query: cursor === void 0 ? call.query : { ...call.query, cursor } }, options);
  }
  // biome-ignore lint/suspicious/noThenProperty: a list is awaited for its first page, on purpose.
  then(resolve6, reject) {
    return this.#load().then(resolve6, reject);
  }
  async *[Symbol.asyncIterator]() {
    let page = await this.#load();
    for (; ; ) {
      yield* page.data;
      if (!page.next_cursor)
        return;
      page = await this.#load(page.next_cursor);
    }
  }
};

// node_modules/@novitora/sdk/dist/esm/generated/resources.js
var Tools = class {
  #client;
  constructor(client) {
    this.#client = client;
  }
  /** Every tool */
  list(query = {}, options = {}) {
    return new Pages(this.#client, { method: "GET", path: "/v1/tools", query, auth: false }, options);
  }
  /** One tool, with every option */
  get(tool2, query = {}, options = {}) {
    return this.#client.json({ method: "GET", path: `/v1/tools/${segment(tool2)}`, query, auth: false }, options);
  }
};
var Formats = class {
  #client;
  constructor(client) {
    this.#client = client;
  }
  /** Formats, and what each converts to */
  list(query = {}, options = {}) {
    return new Pages(this.#client, { method: "GET", path: "/v1/formats", query, auth: false }, options);
  }
};
var Files = class {
  #client;
  constructor(client) {
    this.#client = client;
  }
  /** Fetch a link that needs headers */
  importLink(input2, options = {}) {
    return this.#client.json({ method: "POST", path: "/v1/files/import", json: input2, takesKey: true }, options);
  }
  /** Read a file's details */
  get(id, options = {}) {
    return this.#client.json({ method: "GET", path: `/v1/files/${segment(id)}` }, options);
  }
  /** Delete a file now */
  delete(id, options = {}) {
    return this.#client.json({ method: "DELETE", path: `/v1/files/${segment(id)}` }, options);
  }
};
var Jobs = class {
  #client;
  constructor(client) {
    this.#client = client;
  }
  /** List jobs */
  list(query = {}, options = {}) {
    return new Pages(this.#client, { method: "GET", path: "/v1/jobs", query }, options);
  }
  /** Read a job */
  get(id, query = {}, options = {}) {
    return this.#client.json({ method: "GET", path: `/v1/jobs/${segment(id)}`, query }, options);
  }
  /** Delete a job and its files now */
  delete(id, options = {}) {
    return this.#client.json({ method: "DELETE", path: `/v1/jobs/${segment(id)}` }, options);
  }
  /** All files a job made */
  outputs(id, query = {}, options = {}) {
    return new Pages(this.#client, { method: "GET", path: `/v1/jobs/${segment(id)}/outputs`, query }, options);
  }
  /** Stop a job */
  cancel(id, options = {}) {
    return this.#client.json({ method: "POST", path: `/v1/jobs/${segment(id)}/cancel` }, options);
  }
  /** What checks calls to `webhook_url` */
  webhookSecret(options = {}) {
    return this.#client.json({ method: "GET", path: "/v1/webhook-secret" }, options);
  }
};
var Batches = class {
  #client;
  constructor(client) {
    this.#client = client;
  }
  /** List batches */
  list(query = {}, options = {}) {
    return new Pages(this.#client, { method: "GET", path: "/v1/batches", query }, options);
  }
  /** Read a batch */
  get(id, query = {}, options = {}) {
    return this.#client.json({ method: "GET", path: `/v1/batches/${segment(id)}`, query }, options);
  }
  /** Delete a batch, its jobs and all their files now */
  delete(id, options = {}) {
    return this.#client.json({ method: "DELETE", path: `/v1/batches/${segment(id)}` }, options);
  }
  /** Stop a batch */
  cancel(id, options = {}) {
    return this.#client.json({ method: "POST", path: `/v1/batches/${segment(id)}/cancel` }, options);
  }
};
var Webhooks = class {
  #client;
  constructor(client) {
    this.#client = client;
  }
  /** Add an address we call */
  create(input2, options = {}) {
    return this.#client.json({ method: "POST", path: "/v1/webhooks", json: input2, takesKey: true }, options);
  }
  /** List webhooks */
  list(query = {}, options = {}) {
    return new Pages(this.#client, { method: "GET", path: "/v1/webhooks", query }, options);
  }
  /** Read a webhook */
  get(id, options = {}) {
    return this.#client.json({ method: "GET", path: `/v1/webhooks/${segment(id)}` }, options);
  }
  /** Change a webhook */
  update(id, input2, options = {}) {
    return this.#client.json({ method: "PATCH", path: `/v1/webhooks/${segment(id)}`, json: input2 }, options);
  }
  /** Remove a webhook */
  delete(id, options = {}) {
    return this.#client.json({ method: "DELETE", path: `/v1/webhooks/${segment(id)}` }, options);
  }
  /** Send a sample event */
  test(id, options = {}) {
    return this.#client.json({ method: "POST", path: `/v1/webhooks/${segment(id)}/test`, repeat: "refused" }, options);
  }
  /** Get a new secret */
  rotateSecret(id, input2 = {}, options = {}) {
    return this.#client.json({ method: "POST", path: `/v1/webhooks/${segment(id)}/rotate-secret`, json: input2, repeat: "refused" }, options);
  }
  /** Our public keys */
  publicKeys(options = {}) {
    return this.#client.json({ method: "GET", path: "/v1/webhook-public-keys", auth: false }, options);
  }
};
var Deliveries = class {
  #client;
  constructor(client) {
    this.#client = client;
  }
  /** What we sent, and what came back */
  list(query = {}, options = {}) {
    return new Pages(this.#client, { method: "GET", path: "/v1/deliveries", query }, options);
  }
  /** Read a delivery */
  get(id, options = {}) {
    return this.#client.json({ method: "GET", path: `/v1/deliveries/${segment(id)}` }, options);
  }
  /** Send a delivery again */
  resend(id, options = {}) {
    return this.#client.json({ method: "POST", path: `/v1/deliveries/${segment(id)}/resend`, repeat: "refused" }, options);
  }
};
var Account = class {
  #client;
  constructor(client) {
    this.#client = client;
  }
  /** Who am I, and what is left */
  get(options = {}) {
    return this.#client.json({ method: "GET", path: "/v1/account" }, options);
  }
};
var Passes = class {
  #client;
  constructor(client) {
    this.#client = client;
  }
  /** Make a pass for a web page */
  create(input2, options = {}) {
    return this.#client.json({ method: "POST", path: "/v1/passes", json: input2, repeat: "refused" }, options);
  }
  /** End a pass now */
  delete(id, options = {}) {
    return this.#client.json({ method: "DELETE", path: `/v1/passes/${segment(id)}` }, options);
  }
};
var Fonts = class {
  #client;
  constructor(client) {
    this.#client = client;
  }
  /** List fonts */
  list(query = {}, options = {}) {
    return new Pages(this.#client, { method: "GET", path: "/v1/fonts", query }, options);
  }
  /** Read a font */
  get(id, options = {}) {
    return this.#client.json({ method: "GET", path: `/v1/fonts/${segment(id)}` }, options);
  }
  /** Delete a font */
  delete(id, options = {}) {
    return this.#client.json({ method: "DELETE", path: `/v1/fonts/${segment(id)}` }, options);
  }
};

// node_modules/@novitora/sdk/dist/esm/wait.js
var HOLD_SECONDS = 25;
var GRACE_MS = 1e4;
var ENDED = /* @__PURE__ */ new Set(["succeeded", "failed", "canceled", "finished"]);
var hasEnded = (thing) => ENDED.has(thing.status);
var JOB = {
  kind: "jobs",
  note: (error, job) => {
    error.job ??= job;
  }
};
var BATCH = {
  kind: "batches",
  note: (error, batch) => {
    error.batch ??= batch;
  }
};
var waitFor = async (client, { kind, note }, first, options, until, id = first?.id) => {
  const { maxWait: _, onUpdate, idempotencyKey: __, ...plain } = options;
  checkRequestOptions(plain);
  const path2 = `/v1/${kind}/${segment(id)}`;
  let thing = first?.status ? first : void 0;
  let heard = now();
  let failed = 0;
  let holds2 = true;
  try {
    while (!thing || !hasEnded(thing)) {
      const asked = now();
      const left = until - asked;
      if (thing && left <= 0)
        return thing;
      const hold = holds2 ? Math.max(0, Math.min(HOLD_SECONDS, Math.floor(left / 1e3) - 1)) : 0;
      const limit = Math.min(hold * 1e3 + GRACE_MS, left);
      let pause = 0;
      try {
        thing = await client.send(
          { method: "GET", path: path2, ...hold > 0 ? { query: { wait: hold } } : {} },
          // Sent once: the repeats are counted here. A job that nobody has read yet is read once in any case.
          { ...plain, retries: false, timeout: thing ? limit : Math.max(limit, GRACE_MS) },
          async (response) => {
            pause = (retryAfterSeconds(response.headers) ?? 0) * 1e3;
            return await readObject(response);
          }
        );
        heard = now();
        failed = 0;
      } catch (error) {
        if (thing && limit === left && error instanceof APITimeoutError)
          return thing;
        const answer = error instanceof APIError ? error : void 0;
        const isBreak = answer ? answer.retryable : error instanceof APIConnectionError;
        if (!isBreak || !client.repeats(plain))
          throw error;
        if (!answer)
          holds2 = false;
        failed++;
        pause = pauseBefore(failed, answer?.headers) ?? answer?.retryAfter * 1e3;
        const isOpen = until === Number.POSITIVE_INFINITY;
        if ((isOpen || !thing) && now() + pause >= (isOpen ? heard + PATIENCE_MS : until))
          throw error;
        await sleep(Math.min(pause, Math.max(0, until - now())), options.signal);
        continue;
      }
      onUpdate?.(thing);
      if (hasEnded(thing))
        break;
      const rest = Math.max(pause, 1e3 - (now() - asked));
      await sleep(Math.min(Math.max(0, rest), Math.max(0, until - now())), options.signal);
    }
  } catch (error) {
    if (error instanceof NovitoraError)
      note(error, thing ?? { id });
    throw error;
  }
  return thing;
};
var now = () => performance.now();
var deadline = (maxWait) => {
  if (maxWait === void 0)
    return Number.POSITIVE_INFINITY;
  if (typeof maxWait !== "number" || !(maxWait >= 0))
    throw new NovitoraError("maxWait is a number of milliseconds, 0 or more.");
  return now() + maxWait;
};
var secondsLeft = (until) => Math.max(0, Math.floor((until - now()) / 1e3));

// node_modules/@novitora/sdk/dist/esm/batches.js
var BatchesWithRun = class extends Batches {
  #client;
  #uploads;
  constructor(client, uploads) {
    super(client);
    this.#client = client;
    this.#uploads = uploads;
  }
  async run(tool2, input2, options = {}) {
    const { maxWait, onUpdate, ...plain } = options;
    const until = deadline(maxWait);
    const batch = await this.#start(tool2, input2, plain);
    onUpdate?.(batch);
    return waitFor(this.#client, BATCH, batch, options, until);
  }
  start(tool2, input2, options = {}) {
    return this.#start(tool2, input2, options);
  }
  /** Waits for a batch, given as it is or by its id, also from another program. The same rules as `run()`. */
  async wait(batch, options = {}) {
    const until = deadline(options.maxWait);
    return typeof batch === "string" ? waitFor(this.#client, BATCH, void 0, options, until, batch) : waitFor(this.#client, BATCH, batch, options, until);
  }
  async #start(tool2, input2, options) {
    if (typeof input2 !== "object" || input2 === null || Array.isArray(input2))
      throw new NovitoraError("The second value is an object with `files` and the tool's options, or with `jobs`.");
    const path2 = `/v1/batches/${segment(tool2)}`;
    const key = repeatKeyOf(options);
    return keyed(key, async () => {
      const json = await prepareBatch(this.#client, input2, key, uploadLimiter(this.#uploads), options);
      const call = { method: "POST", path: path2, takesKey: true, json, patient: true };
      return this.#client.json(call, { ...options, idempotencyKey: key });
    });
  }
};

// node_modules/@novitora/sdk/dist/esm/download.js
var SILENCE_MS = 6e4;
var PROGRESS = 64 * 1024;
var nameIn = (header) => {
  const encoded = header?.match(/filename\*\s*=\s*utf-8''([^;]+)/i)?.[1];
  if (encoded) {
    try {
      return decodeURIComponent(encoded.trim());
    } catch {
    }
  }
  return header?.match(/filename\s*=\s*"([^"]*)"/i)?.[1] ?? header?.match(/filename\s*=\s*([^;"]+)/i)?.[1]?.trim();
};
var ZIP_END = 20 + 22 + 65535;
var isWholeZip = (end, length) => {
  const view = new DataView(end.buffer, end.byteOffset, end.length);
  for (let at2 = end.length - 22; at2 >= 0; at2--) {
    if (view.getUint32(at2, true) !== 101010256 || at2 + 22 + view.getUint16(at2 + 20, true) !== end.length)
      continue;
    const place = length - end.length + at2;
    if (view.getUint32(at2 + 12, true) + view.getUint32(at2 + 16, true) === place)
      return true;
    if (at2 < 20 || view.getUint32(at2 - 20, true) !== 117853008)
      continue;
    if (Number(view.getBigUint64(at2 - 12, true)) === place - 76)
      return true;
  }
  return false;
};
var Download = class {
  name;
  size;
  contentType;
  stream;
  isZip;
  constructor(name, size, contentType, stream, isZip = false) {
    this.name = name;
    this.size = size;
    this.contentType = contentType;
    this.stream = stream;
    this.isZip = isZip;
  }
  async blob() {
    return new Response(this.stream, { headers: { "content-type": this.contentType ?? "" } }).blob();
  }
  async bytes() {
    return new Uint8Array(await new Response(this.stream).arrayBuffer());
  }
  async text() {
    return new Response(this.stream).text();
  }
};
var placeOf = async (client, source, options, origin) => {
  if (typeof source !== "string" && typeof source?.id !== "string")
    throw new NovitoraError("download() takes a job, a batch or a file, or the id of one.");
  const id = typeof source === "string" ? source : source.id;
  const kind = id.startsWith("job_") ? "jobs" : id.startsWith("batch_") ? "batches" : "files";
  const isRead = typeof source !== "string" && (kind === "files" || "status" in source);
  const thing = isRead ? source : await client.json({ method: "GET", path: `/v1/${kind}/${segment(id)}` }, options);
  origin.thing = thing;
  if ("counts" in thing) {
    const batch = thing;
    const call2 = batch.download_url ? { method: "GET", path: batch.download_url, auth: false } : { method: "GET", path: `/v1/batches/${segment(batch.id)}/content` };
    return { call: call2, file: void 0 };
  }
  const isJob = "outputs" in thing;
  if (isJob) {
    const job = thing;
    if (job.status === "succeeded" && job.output_count === 0) {
      throw new NovitoraError(`The job ${job.id} made no file. What it found is in \`data\`.`);
    }
    const results = job.outputs.filter((file2) => file2.label === null);
    const call2 = job.download_url ? { method: "GET", path: job.download_url, auth: false } : { method: "GET", path: `/v1/jobs/${segment(job.id)}/content` };
    return { call: call2, file: results.length === 1 ? results[0] : void 0 };
  }
  const file = thing;
  const call = file.url ? { method: "GET", path: file.url, auth: false } : { method: "GET", path: `/v1/files/${segment(file.id)}/content` };
  return { call, file };
};
var notTheResult = (why) => new NovitoraError(`This is not the result: ${why}.`);
var about = ({ thing }, error) => {
  const kind = /^(job|batch)_/.exec(thing?.id)?.[1];
  if (kind && error instanceof NovitoraError && !error[kind])
    Object.defineProperty(error, kind, { value: thing, enumerable: false });
  return error;
};
var download = async (client, source, options) => {
  const origin = { thing: typeof source === "string" ? { id: source } : source };
  try {
    return await begin(client, source, options, origin);
  } catch (error) {
    throw about(origin, error);
  }
};
var begin = async (client, source, options, origin) => {
  const { call, file } = await placeOf(client, source, options, origin);
  const plain = { ...call, headers: { "accept-encoding": "identity" } };
  const open4 = (from, mark, own = options) => client.send(from === 0 ? plain : { ...plain, headers: { ...plain.headers, range: `bytes=${from}-`, ...mark ? { "if-range": mark } : {} } }, own, async (response, opened, before) => {
    opened();
    tried = Math.max(tried, before);
    return response;
  });
  let size = file?.size ?? null;
  let strong = null;
  let packed = false;
  let reader;
  let received = 0;
  let since = 0;
  let tried = 1;
  let skip = 0;
  let isZip = false;
  const last2 = [];
  let kept = 0;
  const hasEnd = () => isZip;
  const check = ({ status, headers }) => {
    if (status === 204)
      throw notTheResult("an empty answer came");
    const tag = headers.get("etag");
    if (received > 0) {
      if (tag !== strong)
        throw new NovitoraError("The file changed while it was being downloaded.");
      skip = status === 206 ? 0 : received;
    }
    if (status === 206) {
      const [, start, whole] = headers.get("content-range")?.match(/^bytes (\d+)-\d+\/(\d+)?/) ?? [];
      if (Number(start) !== received)
        throw new NovitoraError("The server sent another part of the file than asked for.");
      if (whole)
        size ??= Number(whole);
      if (size === null)
        throw new NovitoraError("The server does not say how much of the file is missing.");
    }
    if (received > 0)
      return;
    packed = /\S/.test((headers.get("content-encoding") ?? "").replace(/identity|,/gi, ""));
    const length = headers.get("content-length");
    const told = length !== null && !packed && status !== 206 ? Number(length) : null;
    size ??= told;
    if (!file && /^text\/html\b/i.test(headers.get("content-type") ?? ""))
      throw notTheResult("a web page came instead of the files");
    if (told !== null && told !== size)
      throw notTheResult(`${told} bytes came, and it has ${size}`);
    strong = tag && !tag.startsWith("W/") ? tag : null;
    isZip = !file && /^application\/zip\b/i.test(headers.get("content-type") ?? "");
  };
  const take = async (response) => {
    try {
      check(response);
    } catch (error) {
      await response.body?.cancel().catch(() => {
      });
      throw error;
    }
    reader = response.body?.getReader();
    since = received;
  };
  const first = await open4(0, null);
  await take(first);
  const askAgain = async (cause) => {
    for (let last3 = cause; ; ) {
      if (options.signal?.aborted)
        throw new AbortError();
      const answer = last3 instanceof APIError ? last3 : void 0;
      const pause = answer && !answer.retryable ? void 0 : pauseBefore(tried, answer?.headers);
      const lost = packed || received > 0 && !strong || !client.repeats(options);
      if (lost || tried >= TRIES || pause === void 0) {
        throw last3 instanceof NovitoraError ? last3 : new APIConnectionError("The download broke off.", { cause: last3 });
      }
      await sleep(pause, options.signal);
      tried++;
      try {
        return await open4(received, strong, { ...options, retries: false });
      } catch (error) {
        last3 = error;
      }
    }
  };
  const readOn = async () => {
    for (; ; ) {
      let timer;
      try {
        const silence = new Promise((_, reject) => {
          timer = setTimeout(() => reject(new Error("no bytes came for a minute")), SILENCE_MS);
        });
        const part = reader ? await Promise.race([reader.read(), silence]) : { done: true, value: void 0 };
        if (part.done) {
          const missing = Math.max(skip, (size ?? 0) - received);
          if (missing > 0)
            throw new Error(`${missing} bytes are missing`);
          if (hasEnd() && !isWholeZip(new Uint8Array(await new Blob(last2).arrayBuffer()), received)) {
            size = null;
            throw new Error("the end of the ZIP is missing");
          }
          return void 0;
        }
        let bytes = part.value;
        if (skip > 0) {
          const cut = Math.min(skip, bytes.length);
          skip -= cut;
          bytes = bytes.subarray(cut);
        }
        if (bytes.length === 0)
          continue;
        received += bytes.length;
        if (size !== null && received > size)
          throw notTheResult(`more than its ${size} bytes came`);
        if (received - since >= PROGRESS)
          tried = 1;
        if (hasEnd()) {
          const piece = bytes.slice(-ZIP_END);
          last2.push(piece);
          kept += piece.length;
          for (let first2 = last2[0]; first2 && kept - first2.length >= ZIP_END; first2 = last2[0]) {
            kept -= first2.length;
            last2.shift();
          }
        }
        return bytes;
      } catch (cause) {
        await reader?.cancel().catch(() => {
        });
        if (cause instanceof NovitoraError)
          throw cause;
        await take(await askAgain(cause));
      } finally {
        clearTimeout(timer);
      }
    }
  };
  const stream = new ReadableStream({
    async pull(controller) {
      const bytes = await readOn().catch((error) => {
        throw about(origin, error);
      });
      if (bytes)
        controller.enqueue(bytes);
      else
        controller.close();
    },
    async cancel(reason) {
      await reader?.cancel(reason);
    }
  }, { highWaterMark: 0 });
  const type2 = first.headers.get("content-type");
  const unnamed = isZip ? "result.zip" : "result";
  const given = file?.name ?? nameIn(first.headers.get("content-disposition")) ?? unnamed;
  const safe = given.split(/[\\/]/).pop()?.replace(new RegExp("\\p{Cc}", "gu"), "");
  return new Download(!safe || safe === "." || safe === ".." ? unnamed : safe, size, type2, stream, isZip);
};

// node_modules/@novitora/sdk/dist/esm/client.js
var carried = (body) => "body" in body ? { ...body, headers: { "content-type": body.body.type } } : body;
var FilesWithUpload = class extends Files {
  #client;
  #uploads;
  constructor(client, uploads) {
    super(client);
    this.#client = client;
    this.#uploads = uploads;
  }
  /** Sends a file once, to use it in several tools. For one tool you do not need this: `run()` sends files itself. */
  async upload(file, options = {}) {
    const key = repeatKeyOf(options);
    const opened = await openFile(file, "file");
    return keyed(key, () => sendFile(this.#client, opened, key, uploadLimiter(this.#uploads), options));
  }
};
var FontsWithAdd = class extends Fonts {
  #client;
  #uploads;
  constructor(client, uploads) {
    super(client);
    this.#client = client;
    this.#uploads = uploads;
  }
  /**
   * Adds a font to those of your team, so that its files are drawn in it. `licensed: true` is your word that the
   * font's licence allows that. It takes some seconds until the font is `ready`: read it again with `get()`.
   */
  async add(input2, options = {}) {
    const key = repeatKeyOf(options);
    return keyed(key, async () => {
      const body = await prepareInput(this.#client, input2, key, uploadLimiter(this.#uploads), options);
      const call = { method: "POST", path: "/v1/fonts", takesKey: true, ...carried(body) };
      return this.#client.json(call, { ...options, idempotencyKey: key });
    });
  }
};
var Novitora = class {
  account;
  batches;
  deliveries;
  files;
  fonts;
  formats;
  jobs;
  passes;
  tools;
  webhooks;
  #client;
  #uploads = canWaitForOthers() ? uploadLimiter() : void 0;
  constructor(options = {}) {
    const client = new Transport(options);
    this.#client = client;
    this.account = new Account(client);
    this.batches = new BatchesWithRun(client, this.#uploads);
    this.deliveries = new Deliveries(client);
    this.files = new FilesWithUpload(client, this.#uploads);
    this.fonts = new FontsWithAdd(client, this.#uploads);
    this.formats = new Formats(client);
    this.jobs = new Jobs(client);
    this.passes = new Passes(client);
    this.tools = new Tools(client);
    this.webhooks = new Webhooks(client);
  }
  /** The API's address. */
  get baseURL() {
    return this.#client.baseURL;
  }
  async run(tool2, input2, options = {}) {
    const { maxWait, onUpdate, ...plain } = options;
    const until = deadline(maxWait);
    const job = await this.#start(tool2, input2, plain, until);
    onUpdate?.(job);
    return this.#wait(job, options, until);
  }
  start(tool2, input2, options = {}) {
    return this.#start(tool2, input2, options);
  }
  /** Waits for a job, given as it is or by its id. The same rules as `run()`. */
  async wait(job, options = {}) {
    const until = deadline(options.maxWait);
    const known = typeof job === "string" ? void 0 : job;
    const id = typeof job === "string" ? job : job?.id;
    if (typeof id !== "string")
      throw new NovitoraError("wait() takes a job, or its id.");
    return await this.#wait(known, options, until, id);
  }
  /**
   * Fetches a result: of a job (a ZIP when it made several files), of a batch (a ZIP) or one file. It uses the link, or the API itself
   * when there is none, and goes on where it stopped when the connection breaks.
   */
  download(source, options = {}) {
    return download(this.#client, source, options);
  }
  /** Any call of the API, also one that is newer than this library. */
  request(method, path2, call = {}, options = {}) {
    if (typeof method !== "string" || !/^[\w-]+$/.test(method))
      throw new NovitoraError("The method is a text, such as GET.");
    if (typeof path2 !== "string" || !path2.startsWith("/") || path2.startsWith("//"))
      throw new NovitoraError("The path has to begin with /, such as /v1/jobs.");
    const safe = ["GET", "PUT", "DELETE"].includes(method.toUpperCase());
    return this.#client.json({
      ...call,
      method: method.toUpperCase(),
      path: path2,
      repeat: safe ? "always" : "refused",
      mayBeEmpty: true,
      ...options.idempotencyKey === void 0 ? {} : { takesKey: true }
    }, options);
  }
  /** With `until`, the answer may wait for the end of the job, as long as there is time. */
  async #start(tool2, input2, options, until = now()) {
    if (typeof input2 !== "object" || input2 === null)
      throw new NovitoraError("The second value is an object with the tool's fields.");
    const path2 = `/v1/tools/${segment(tool2)}`;
    const key = repeatKeyOf(options);
    return keyed(key, async () => {
      const body = await prepareInput(this.#client, input2, key, uploadLimiter(this.#uploads), options);
      const hold = Math.min(HOLD_SECONDS, secondsLeft(until));
      const call = {
        method: "POST",
        path: path2,
        takesKey: true,
        ...carried(body),
        ...hold > 0 ? { query: { wait: hold }, hold } : {}
      };
      return this.#client.json(call, { ...options, idempotencyKey: key });
    });
  }
  async #wait(first, options, until, id) {
    const job = await waitFor(this.#client, JOB, first, options, until, id);
    if (hasEnded(job) && job.status !== "succeeded")
      throw new JobFailedError(job);
    return job;
  }
};

// node_modules/@novitora/sdk/dist/esm/webhooks.js
var encoder = new TextEncoder();

// node_modules/@novitora/sdk/dist/esm/node.js
runtime.fetch = nodeFetch;
var FOUR_GIB = 2 ** 32;
var WHY = {
  ENOENT: "it is not there",
  EACCES: "permission denied",
  EPERM: "permission denied",
  EEXIST: "a file is in the way",
  ENOTDIR: "a file is in the way",
  ENOSPC: "the disk is full",
  EMFILE: "this program has too many files open"
};
var aboutFile = (what, cause) => {
  const { code: code2 } = cause ?? {};
  if (cause instanceof NovitoraError || typeof code2 !== "string" || !/^E[A-Z0-9]+$/.test(code2))
    return cause;
  const why = WHY[code2];
  return Object.assign(new NovitoraError(`${what}: ${why ? `${why} (${code2})` : code2}.`, { cause }), { code: code2 });
};
var tryToOpen = async (path2) => (await open(path2)).close();
var openPath = async (path2) => {
  try {
    const info = await stat(path2);
    if (!info.isFile())
      throw new NovitoraError(`${JSON.stringify(path2)} is not a file, perhaps a folder.`);
    if (process.platform === "win32")
      await tryToOpen(path2);
    else
      await access(path2, constants.R_OK).catch(() => tryToOpen(path2));
    const blob = await openAsBlob(path2);
    if (info.size >= FOUR_GIB && blob.size !== info.size) {
      const what = `${JSON.stringify(path2)} has ${info.size} bytes`;
      throw new NovitoraError(`${what}, too many for this version of Node.js to read.`);
    }
    return blob;
  } catch (error) {
    throw aboutFile(`The file ${resolve(path2)} cannot be read`, error);
  }
};
var fromPath = (path2, options = {}) => {
  checkNames(options, { name: true });
  if (typeof path2 !== "string" && !(path2 instanceof URL))
    throw new NovitoraError("fromPath() takes a path.");
  const place = path2 instanceof URL ? fileURLToPath(path2) : path2;
  return { name: options.name ?? basename(place), blob: () => openPath(place), check: () => openPath(place) };
};
var save = async (result, path2) => {
  const download2 = await result;
  if (typeof path2 !== "string") {
    await download2.stream.cancel().catch(() => {
    });
    throw new NovitoraError("save() takes a path.");
  }
  const isFolder = path2.endsWith("/") || path2.endsWith(sep) || await stat(path2).then((info) => info.isDirectory(), () => false);
  const target = resolve(isFolder ? join(path2, basename(download2.name)) : path2);
  const partial = join(dirname(target), `.novitora-${randomBytes(6).toString("hex")}.part`);
  try {
    if (download2.isZip && !/\.zip$/i.test(target)) {
      throw new NovitoraError("The result is several files, so it comes as a ZIP. End the path with .zip, or take the files one by one: `jobs.outputs(id)` has those of a job, and `jobs.list({ batch_id })` the jobs of a batch.");
    }
    const there = await stat(target).catch(() => void 0);
    if (there && !there.isFile())
      throw new NovitoraError(`${JSON.stringify(target)} is not a file, perhaps a folder.`);
    await mkdir(dirname(target), { recursive: true });
    const source = Readable2.fromWeb(download2.stream);
    await pipeline2(source, createWriteStream(partial, { flags: "wx" }));
    await rename(partial, target);
  } catch (error) {
    await download2.stream.cancel().catch(() => {
    });
    await rm(partial, { force: true }).catch(() => {
    });
    throw aboutFile(`The result cannot be saved as ${target}`, error);
  }
  return target;
};

// node_modules/novitora/node_modules/commander/lib/error.js
var CommanderError = class extends Error {
  /**
   * Constructs the CommanderError class
   * @param {number} exitCode suggested exit code which could be used with process.exit
   * @param {string} code an id string representing the error
   * @param {string} message human-readable description of the error
   */
  constructor(exitCode, code2, message) {
    super(message);
    Error.captureStackTrace(this, this.constructor);
    this.name = this.constructor.name;
    this.code = code2;
    this.exitCode = exitCode;
    this.nestedError = void 0;
  }
};
var InvalidArgumentError = class extends CommanderError {
  /**
   * Constructs the InvalidArgumentError class
   * @param {string} [message] explanation of why argument is invalid
   */
  constructor(message) {
    super(1, "commander.invalidArgument", message);
    Error.captureStackTrace(this, this.constructor);
    this.name = this.constructor.name;
  }
};

// node_modules/novitora/node_modules/commander/lib/argument.js
var Argument = class {
  /**
   * Initialize a new command argument with the given name and description.
   * The default is that the argument is required, and you can explicitly
   * indicate this with <> around the name. Put [] around the name for an optional argument.
   *
   * @param {string} name
   * @param {string} [description]
   */
  constructor(name, description) {
    this.description = description || "";
    this.variadic = false;
    this.parseArg = void 0;
    this.defaultValue = void 0;
    this.defaultValueDescription = void 0;
    this.argChoices = void 0;
    switch (name[0]) {
      case "<":
        this.required = true;
        this._name = name.slice(1, -1);
        break;
      case "[":
        this.required = false;
        this._name = name.slice(1, -1);
        break;
      default:
        this.required = true;
        this._name = name;
        break;
    }
    if (this._name.endsWith("...")) {
      this.variadic = true;
      this._name = this._name.slice(0, -3);
    }
  }
  /**
   * Return argument name.
   *
   * @return {string}
   */
  name() {
    return this._name;
  }
  /**
   * @package
   */
  _collectValue(value, previous) {
    if (previous === this.defaultValue || !Array.isArray(previous)) {
      return [value];
    }
    previous.push(value);
    return previous;
  }
  /**
   * Set the default value, and optionally supply the description to be displayed in the help.
   *
   * @param {*} value
   * @param {string} [description]
   * @return {Argument}
   */
  default(value, description) {
    this.defaultValue = value;
    this.defaultValueDescription = description;
    return this;
  }
  /**
   * Set the custom handler for processing CLI command arguments into argument values.
   *
   * @param {Function} [fn]
   * @return {Argument}
   */
  argParser(fn) {
    this.parseArg = fn;
    return this;
  }
  /**
   * Only allow argument value to be one of choices.
   *
   * @param {string[]} values
   * @return {Argument}
   */
  choices(values) {
    this.argChoices = values.slice();
    this.parseArg = (arg, previous) => {
      if (!this.argChoices.includes(arg)) {
        throw new InvalidArgumentError(
          `Allowed choices are ${this.argChoices.join(", ")}.`
        );
      }
      if (this.variadic) {
        return this._collectValue(arg, previous);
      }
      return arg;
    };
    return this;
  }
  /**
   * Make argument required.
   *
   * @returns {Argument}
   */
  argRequired() {
    this.required = true;
    return this;
  }
  /**
   * Make argument optional.
   *
   * @returns {Argument}
   */
  argOptional() {
    this.required = false;
    return this;
  }
};
function humanReadableArgName(arg) {
  const nameOutput = arg.name() + (arg.variadic === true ? "..." : "");
  return arg.required ? "<" + nameOutput + ">" : "[" + nameOutput + "]";
}

// node_modules/novitora/node_modules/commander/lib/command.js
import { EventEmitter } from "node:events";
import childProcess from "node:child_process";
import path from "node:path";
import fs from "node:fs";
import process2 from "node:process";
import { stripVTControlCharacters as stripVTControlCharacters2 } from "node:util";

// node_modules/novitora/node_modules/commander/lib/help.js
import { stripVTControlCharacters } from "node:util";
var Help = class {
  constructor() {
    this.helpWidth = void 0;
    this.minWidthToWrap = 40;
    this.sortSubcommands = false;
    this.sortOptions = false;
    this.showGlobalOptions = false;
  }
  /**
   * prepareContext is called by Commander after applying overrides from `Command.configureHelp()`
   * and just before calling `formatHelp()`.
   *
   * Commander just uses the helpWidth and the rest is provided for optional use by more complex subclasses.
   *
   * @param {{ error?: boolean, helpWidth?: number, outputHasColors?: boolean }} contextOptions
   */
  prepareContext(contextOptions) {
    this.helpWidth = this.helpWidth ?? contextOptions.helpWidth ?? 80;
  }
  /**
   * Get an array of the visible subcommands. Includes a placeholder for the implicit help command, if there is one.
   *
   * @param {Command} cmd
   * @returns {Command[]}
   */
  visibleCommands(cmd) {
    const visibleCommands = cmd.commands.filter((cmd2) => !cmd2._hidden);
    const helpCommand = cmd._getHelpCommand();
    if (helpCommand && !helpCommand._hidden) {
      visibleCommands.push(helpCommand);
    }
    if (this.sortSubcommands) {
      visibleCommands.sort((a, b) => {
        return a.name().localeCompare(b.name());
      });
    }
    return visibleCommands;
  }
  /**
   * Compare options for sort.
   *
   * @param {Option} a
   * @param {Option} b
   * @returns {number}
   */
  compareOptions(a, b) {
    const getSortKey = (option) => {
      return option.short ? option.short.replace(/^-/, "") : option.long.replace(/^--/, "");
    };
    return getSortKey(a).localeCompare(getSortKey(b));
  }
  /**
   * Get an array of the visible options. Includes a placeholder for the implicit help option, if there is one.
   *
   * @param {Command} cmd
   * @returns {Option[]}
   */
  visibleOptions(cmd) {
    const visibleOptions = cmd.options.filter((option) => !option.hidden);
    const helpOption = cmd._getHelpOption();
    if (helpOption && !helpOption.hidden) {
      const removeShort = helpOption.short && cmd._findOption(helpOption.short);
      const removeLong = helpOption.long && cmd._findOption(helpOption.long);
      if (!removeShort && !removeLong) {
        visibleOptions.push(helpOption);
      } else if (helpOption.long && !removeLong) {
        visibleOptions.push(
          cmd.createOption(helpOption.long, helpOption.description).helpGroup(helpOption.helpGroupHeading)
        );
      } else if (helpOption.short && !removeShort) {
        visibleOptions.push(
          cmd.createOption(helpOption.short, helpOption.description).helpGroup(helpOption.helpGroupHeading)
        );
      }
    }
    if (this.sortOptions) {
      visibleOptions.sort(this.compareOptions);
    }
    return visibleOptions;
  }
  /**
   * Get an array of the visible global options. (Not including help.)
   *
   * @param {Command} cmd
   * @returns {Option[]}
   */
  visibleGlobalOptions(cmd) {
    if (!this.showGlobalOptions) return [];
    const globalOptions = [];
    for (let ancestorCmd = cmd.parent; ancestorCmd; ancestorCmd = ancestorCmd.parent) {
      const visibleOptions = ancestorCmd.options.filter(
        (option) => !option.hidden
      );
      globalOptions.push(...visibleOptions);
    }
    if (this.sortOptions) {
      globalOptions.sort(this.compareOptions);
    }
    return globalOptions;
  }
  /**
   * Get an array of the arguments if any have a description.
   *
   * @param {Command} cmd
   * @returns {Argument[]}
   */
  visibleArguments(cmd) {
    if (cmd._argsDescription) {
      cmd.registeredArguments.forEach((argument) => {
        argument.description = argument.description || cmd._argsDescription[argument.name()] || "";
      });
    }
    if (cmd.registeredArguments.find((argument) => argument.description)) {
      return cmd.registeredArguments;
    }
    return [];
  }
  /**
   * Get the command term to show in the list of subcommands.
   *
   * @param {Command} cmd
   * @returns {string}
   */
  subcommandTerm(cmd) {
    const args = cmd.registeredArguments.map((arg) => humanReadableArgName(arg)).join(" ");
    return cmd._name + (cmd._aliases[0] ? "|" + cmd._aliases[0] : "") + (cmd.options.length ? " [options]" : "") + // simplistic check for non-help option
    (args ? " " + args : "");
  }
  /**
   * Get the option term to show in the list of options.
   *
   * @param {Option} option
   * @returns {string}
   */
  optionTerm(option) {
    return option.flags;
  }
  /**
   * Get the argument term to show in the list of arguments.
   *
   * @param {Argument} argument
   * @returns {string}
   */
  argumentTerm(argument) {
    return argument.name();
  }
  /**
   * Get the longest command term length.
   *
   * @param {Command} cmd
   * @param {Help} helper
   * @returns {number}
   */
  longestSubcommandTermLength(cmd, helper) {
    return helper.visibleCommands(cmd).reduce((max, command) => {
      return Math.max(
        max,
        this.displayWidth(
          helper.styleSubcommandTerm(helper.subcommandTerm(command))
        )
      );
    }, 0);
  }
  /**
   * Get the longest option term length.
   *
   * @param {Command} cmd
   * @param {Help} helper
   * @returns {number}
   */
  longestOptionTermLength(cmd, helper) {
    return helper.visibleOptions(cmd).reduce((max, option) => {
      return Math.max(
        max,
        this.displayWidth(helper.styleOptionTerm(helper.optionTerm(option)))
      );
    }, 0);
  }
  /**
   * Get the longest global option term length.
   *
   * @param {Command} cmd
   * @param {Help} helper
   * @returns {number}
   */
  longestGlobalOptionTermLength(cmd, helper) {
    return helper.visibleGlobalOptions(cmd).reduce((max, option) => {
      return Math.max(
        max,
        this.displayWidth(helper.styleOptionTerm(helper.optionTerm(option)))
      );
    }, 0);
  }
  /**
   * Get the longest argument term length.
   *
   * @param {Command} cmd
   * @param {Help} helper
   * @returns {number}
   */
  longestArgumentTermLength(cmd, helper) {
    return helper.visibleArguments(cmd).reduce((max, argument) => {
      return Math.max(
        max,
        this.displayWidth(
          helper.styleArgumentTerm(helper.argumentTerm(argument))
        )
      );
    }, 0);
  }
  /**
   * Get the command usage to be displayed at the top of the built-in help.
   *
   * @param {Command} cmd
   * @returns {string}
   */
  commandUsage(cmd) {
    let cmdName = cmd._name;
    if (cmd._aliases[0]) {
      cmdName = cmdName + "|" + cmd._aliases[0];
    }
    let ancestorCmdNames = "";
    for (let ancestorCmd = cmd.parent; ancestorCmd; ancestorCmd = ancestorCmd.parent) {
      ancestorCmdNames = ancestorCmd.name() + " " + ancestorCmdNames;
    }
    return ancestorCmdNames + cmdName + " " + cmd.usage();
  }
  /**
   * Get the description for the command.
   *
   * @param {Command} cmd
   * @returns {string}
   */
  commandDescription(cmd) {
    return cmd.description();
  }
  /**
   * Get the subcommand summary to show in the list of subcommands.
   * (Fallback to description for backwards compatibility.)
   *
   * @param {Command} cmd
   * @returns {string}
   */
  subcommandDescription(cmd) {
    return cmd.summary() || cmd.description();
  }
  /**
   * Get the option description to show in the list of options.
   *
   * @param {Option} option
   * @return {string}
   */
  optionDescription(option) {
    const extraInfo = [];
    if (option.argChoices) {
      extraInfo.push(
        // use stringify to match the display of the default value
        `choices: ${option.argChoices.map((choice) => JSON.stringify(choice)).join(", ")}`
      );
    }
    if (option.defaultValue !== void 0) {
      const showDefault = option.required || option.optional || option.isBoolean() && typeof option.defaultValue === "boolean";
      if (showDefault) {
        extraInfo.push(
          `default: ${option.defaultValueDescription || JSON.stringify(option.defaultValue)}`
        );
      }
    }
    if (option.presetArg !== void 0 && option.optional) {
      extraInfo.push(`preset: ${JSON.stringify(option.presetArg)}`);
    }
    if (option.envVar !== void 0) {
      extraInfo.push(`env: ${option.envVar}`);
    }
    if (extraInfo.length > 0) {
      const extraDescription = `(${extraInfo.join(", ")})`;
      if (option.description) {
        return `${option.description} ${extraDescription}`;
      }
      return extraDescription;
    }
    return option.description;
  }
  /**
   * Get the argument description to show in the list of arguments.
   *
   * @param {Argument} argument
   * @return {string}
   */
  argumentDescription(argument) {
    const extraInfo = [];
    if (argument.argChoices) {
      extraInfo.push(
        // use stringify to match the display of the default value
        `choices: ${argument.argChoices.map((choice) => JSON.stringify(choice)).join(", ")}`
      );
    }
    if (argument.defaultValue !== void 0) {
      extraInfo.push(
        `default: ${argument.defaultValueDescription || JSON.stringify(argument.defaultValue)}`
      );
    }
    if (extraInfo.length > 0) {
      const extraDescription = `(${extraInfo.join(", ")})`;
      if (argument.description) {
        return `${argument.description} ${extraDescription}`;
      }
      return extraDescription;
    }
    return argument.description;
  }
  /**
   * Format a list of items, given a heading and an array of formatted items.
   *
   * @param {string} heading
   * @param {string[]} items
   * @param {Help} helper
   * @returns string[]
   */
  formatItemList(heading, items, helper) {
    if (items.length === 0) return [];
    return [helper.styleTitle(heading), ...items, ""];
  }
  /**
   * Group items by their help group heading.
   *
   * @param {Command[] | Option[]} unsortedItems
   * @param {Command[] | Option[]} visibleItems
   * @param {Function} getGroup
   * @returns {Map<string, Command[] | Option[]>}
   */
  groupItems(unsortedItems, visibleItems, getGroup) {
    const result = /* @__PURE__ */ new Map();
    unsortedItems.forEach((item) => {
      const group = getGroup(item);
      if (!result.has(group)) result.set(group, []);
    });
    visibleItems.forEach((item) => {
      const group = getGroup(item);
      if (!result.has(group)) {
        result.set(group, []);
      }
      result.get(group).push(item);
    });
    return result;
  }
  /**
   * Generate the built-in help text.
   *
   * @param {Command} cmd
   * @param {Help} helper
   * @returns {string}
   */
  formatHelp(cmd, helper) {
    const termWidth = helper.padWidth(cmd, helper);
    const helpWidth = helper.helpWidth ?? 80;
    function callFormatItem(term, description) {
      return helper.formatItem(term, termWidth, description, helper);
    }
    let output = [
      `${helper.styleTitle("Usage:")} ${helper.styleUsage(helper.commandUsage(cmd))}`,
      ""
    ];
    const commandDescription = helper.commandDescription(cmd);
    if (commandDescription.length > 0) {
      output = output.concat([
        helper.boxWrap(
          helper.styleCommandDescription(commandDescription),
          helpWidth
        ),
        ""
      ]);
    }
    const argumentList = helper.visibleArguments(cmd).map((argument) => {
      return callFormatItem(
        helper.styleArgumentTerm(helper.argumentTerm(argument)),
        helper.styleArgumentDescription(helper.argumentDescription(argument))
      );
    });
    output = output.concat(
      this.formatItemList("Arguments:", argumentList, helper)
    );
    const optionGroups = this.groupItems(
      cmd.options,
      helper.visibleOptions(cmd),
      (option) => option.helpGroupHeading ?? "Options:"
    );
    optionGroups.forEach((options, group) => {
      const optionList = options.map((option) => {
        return callFormatItem(
          helper.styleOptionTerm(helper.optionTerm(option)),
          helper.styleOptionDescription(helper.optionDescription(option))
        );
      });
      output = output.concat(this.formatItemList(group, optionList, helper));
    });
    if (helper.showGlobalOptions) {
      const globalOptionList = helper.visibleGlobalOptions(cmd).map((option) => {
        return callFormatItem(
          helper.styleOptionTerm(helper.optionTerm(option)),
          helper.styleOptionDescription(helper.optionDescription(option))
        );
      });
      output = output.concat(
        this.formatItemList("Global Options:", globalOptionList, helper)
      );
    }
    const commandGroups = this.groupItems(
      cmd.commands,
      helper.visibleCommands(cmd),
      (sub) => sub.helpGroup() || "Commands:"
    );
    commandGroups.forEach((commands, group) => {
      const commandList = commands.map((sub) => {
        return callFormatItem(
          helper.styleSubcommandTerm(helper.subcommandTerm(sub)),
          helper.styleSubcommandDescription(helper.subcommandDescription(sub))
        );
      });
      output = output.concat(this.formatItemList(group, commandList, helper));
    });
    return output.join("\n");
  }
  /**
   * Return display width of string, ignoring ANSI escape sequences. Used in padding and wrapping calculations.
   *
   * @param {string} str
   * @returns {number}
   */
  displayWidth(str) {
    return stripVTControlCharacters(str).length;
  }
  /**
   * Style the title for displaying in the help. Called with 'Usage:', 'Options:', etc.
   *
   * @param {string} str
   * @returns {string}
   */
  styleTitle(str) {
    return str;
  }
  styleUsage(str) {
    return str.split(" ").map((word) => {
      if (word === "[options]") return this.styleOptionText(word);
      if (word === "[command]") return this.styleSubcommandText(word);
      if (word[0] === "[" || word[0] === "<")
        return this.styleArgumentText(word);
      return this.styleCommandText(word);
    }).join(" ");
  }
  styleCommandDescription(str) {
    return this.styleDescriptionText(str);
  }
  styleOptionDescription(str) {
    return this.styleDescriptionText(str);
  }
  styleSubcommandDescription(str) {
    return this.styleDescriptionText(str);
  }
  styleArgumentDescription(str) {
    return this.styleDescriptionText(str);
  }
  styleDescriptionText(str) {
    return str;
  }
  styleOptionTerm(str) {
    return this.styleOptionText(str);
  }
  styleSubcommandTerm(str) {
    return str.split(" ").map((word) => {
      if (word === "[options]") return this.styleOptionText(word);
      if (word[0] === "[" || word[0] === "<")
        return this.styleArgumentText(word);
      return this.styleSubcommandText(word);
    }).join(" ");
  }
  styleArgumentTerm(str) {
    return this.styleArgumentText(str);
  }
  styleOptionText(str) {
    return str;
  }
  styleArgumentText(str) {
    return str;
  }
  styleSubcommandText(str) {
    return str;
  }
  styleCommandText(str) {
    return str;
  }
  /**
   * Calculate the pad width from the maximum term length.
   *
   * @param {Command} cmd
   * @param {Help} helper
   * @returns {number}
   */
  padWidth(cmd, helper) {
    return Math.max(
      helper.longestOptionTermLength(cmd, helper),
      helper.longestGlobalOptionTermLength(cmd, helper),
      helper.longestSubcommandTermLength(cmd, helper),
      helper.longestArgumentTermLength(cmd, helper)
    );
  }
  /**
   * Detect manually wrapped and indented strings by checking for line break followed by whitespace.
   *
   * @param {string} str
   * @returns {boolean}
   */
  preformatted(str) {
    return /\n[^\S\r\n]/.test(str);
  }
  /**
   * Format the "item", which consists of a term and description. Pad the term and wrap the description, indenting the following lines.
   *
   * So "TTT", 5, "DDD DDDD DD DDD" might be formatted for this.helpWidth=17 like so:
   *   TTT  DDD DDDD
   *        DD DDD
   *
   * @param {string} term
   * @param {number} termWidth
   * @param {string} description
   * @param {Help} helper
   * @returns {string}
   */
  formatItem(term, termWidth, description, helper) {
    const itemIndent = 2;
    const itemIndentStr = " ".repeat(itemIndent);
    if (!description) return itemIndentStr + term;
    const paddedTerm = term.padEnd(
      termWidth + term.length - helper.displayWidth(term)
    );
    const spacerWidth = 2;
    const helpWidth = this.helpWidth ?? 80;
    const remainingWidth = helpWidth - termWidth - spacerWidth - itemIndent;
    let formattedDescription;
    if (remainingWidth < this.minWidthToWrap || helper.preformatted(description)) {
      formattedDescription = description;
    } else {
      const wrappedDescription = helper.boxWrap(description, remainingWidth);
      formattedDescription = wrappedDescription.replace(
        /\n/g,
        "\n" + " ".repeat(termWidth + spacerWidth)
      );
    }
    return itemIndentStr + paddedTerm + " ".repeat(spacerWidth) + formattedDescription.replace(/\n/g, `
${itemIndentStr}`);
  }
  /**
   * Wrap a string at whitespace, preserving existing line breaks.
   * Wrapping is skipped if the width is less than `minWidthToWrap`.
   *
   * @param {string} str
   * @param {number} width
   * @returns {string}
   */
  boxWrap(str, width) {
    if (width < this.minWidthToWrap) return str;
    const rawLines = str.split(/\r\n|\n/);
    const chunkPattern = /[\s]*[^\s]+/g;
    const wrappedLines = [];
    rawLines.forEach((line) => {
      const chunks = line.match(chunkPattern);
      if (chunks === null) {
        wrappedLines.push("");
        return;
      }
      let sumChunks = [chunks.shift()];
      let sumWidth = this.displayWidth(sumChunks[0]);
      chunks.forEach((chunk) => {
        const visibleWidth = this.displayWidth(chunk);
        if (sumWidth + visibleWidth <= width) {
          sumChunks.push(chunk);
          sumWidth += visibleWidth;
          return;
        }
        wrappedLines.push(sumChunks.join(""));
        const nextChunk = chunk.trimStart();
        sumChunks = [nextChunk];
        sumWidth = this.displayWidth(nextChunk);
      });
      wrappedLines.push(sumChunks.join(""));
    });
    return wrappedLines.join("\n");
  }
};

// node_modules/novitora/node_modules/commander/lib/option.js
var Option = class {
  /**
   * Initialize a new `Option` with the given `flags` and `description`.
   *
   * @param {string} flags
   * @param {string} [description]
   */
  constructor(flags, description) {
    this.flags = flags;
    this.description = description || "";
    this.required = flags.includes("<");
    this.optional = flags.includes("[");
    this.variadic = new RegExp("\\p{ID_Continue}\\.\\.\\.[>\\]]$", "u").test(flags);
    this.mandatory = false;
    const optionFlags = splitOptionFlags(flags);
    this.short = optionFlags.shortFlag;
    this.long = optionFlags.longFlag;
    this.negate = false;
    if (this.long) {
      this.negate = this.long.startsWith("--no-");
    }
    this.defaultValue = void 0;
    this.defaultValueDescription = void 0;
    this.presetArg = void 0;
    this.envVar = void 0;
    this.parseArg = void 0;
    this.hidden = false;
    this.argChoices = void 0;
    this.conflictsWith = [];
    this.implied = void 0;
    this.helpGroupHeading = void 0;
  }
  /**
   * Set the default value, and optionally supply the description to be displayed in the help.
   *
   * @param {*} value
   * @param {string} [description]
   * @return {Option}
   */
  default(value, description) {
    this.defaultValue = value;
    this.defaultValueDescription = description;
    return this;
  }
  /**
   * Preset to use when option used without option-argument, especially optional but also boolean and negated.
   * The custom processing (parseArg) is called.
   *
   * @example
   * new Option('--color').default('GREYSCALE').preset('RGB');
   * new Option('--donate [amount]').preset('20').argParser(parseFloat);
   *
   * @param {*} arg
   * @return {Option}
   */
  preset(arg) {
    this.presetArg = arg;
    return this;
  }
  /**
   * Add option name(s) that conflict with this option.
   * An error will be displayed if conflicting options are found during parsing.
   *
   * @example
   * new Option('--rgb').conflicts('cmyk');
   * new Option('--js').conflicts(['ts', 'jsx']);
   *
   * @param {(string | string[])} names
   * @return {Option}
   */
  conflicts(names) {
    this.conflictsWith = this.conflictsWith.concat(names);
    return this;
  }
  /**
   * Specify implied option values for when this option is set and the implied options are not.
   *
   * The custom processing (parseArg) is not called on the implied values.
   *
   * @example
   * program
   *   .addOption(new Option('--log', 'write logging information to file'))
   *   .addOption(new Option('--trace', 'log extra details').implies({ log: 'trace.txt' }));
   *
   * @param {object} impliedOptionValues
   * @return {Option}
   */
  implies(impliedOptionValues) {
    let newImplied = impliedOptionValues;
    if (typeof impliedOptionValues === "string") {
      newImplied = { [impliedOptionValues]: true };
    }
    this.implied = Object.assign(this.implied || {}, newImplied);
    return this;
  }
  /**
   * Set environment variable to check for option value.
   *
   * An environment variable is only used if when processed the current option value is
   * undefined, or the source of the current value is 'default' or 'config' or 'env'.
   *
   * @param {string} name
   * @return {Option}
   */
  env(name) {
    this.envVar = name;
    return this;
  }
  /**
   * Set the custom handler for processing CLI option arguments into option values.
   *
   * @param {Function} [fn]
   * @return {Option}
   */
  argParser(fn) {
    this.parseArg = fn;
    return this;
  }
  /**
   * Whether the option is mandatory and must have a value after parsing.
   *
   * @param {boolean} [mandatory=true]
   * @return {Option}
   */
  makeOptionMandatory(mandatory = true) {
    this.mandatory = !!mandatory;
    return this;
  }
  /**
   * Hide option in help.
   *
   * @param {boolean} [hide=true]
   * @return {Option}
   */
  hideHelp(hide = true) {
    this.hidden = !!hide;
    return this;
  }
  /**
   * @package
   */
  _collectValue(value, previous) {
    if (previous === this.defaultValue || !Array.isArray(previous)) {
      return [value];
    }
    previous.push(value);
    return previous;
  }
  /**
   * Only allow option value to be one of choices.
   *
   * @param {string[]} values
   * @return {Option}
   */
  choices(values) {
    this.argChoices = values.slice();
    this.parseArg = (arg, previous) => {
      if (!this.argChoices.includes(arg)) {
        throw new InvalidArgumentError(
          `Allowed choices are ${this.argChoices.join(", ")}.`
        );
      }
      if (this.variadic) {
        return this._collectValue(arg, previous);
      }
      return arg;
    };
    return this;
  }
  /**
   * Return option name.
   *
   * @return {string}
   */
  name() {
    if (this.long) {
      return this.long.replace(/^--/, "");
    }
    return this.short.replace(/^-/, "");
  }
  /**
   * Return option name, in a camelcase format that can be used
   * as an object attribute key.
   *
   * @return {string}
   */
  attributeName() {
    if (this.negate) {
      return camelcase(this.name().replace(/^no-/, ""));
    }
    return camelcase(this.name());
  }
  /**
   * Set the help group heading.
   *
   * @param {string} heading
   * @return {Option}
   */
  helpGroup(heading) {
    this.helpGroupHeading = heading;
    return this;
  }
  /**
   * Check if `arg` matches the short or long flag.
   *
   * @param {string} arg
   * @return {boolean}
   * @package
   */
  is(arg) {
    return this.short === arg || this.long === arg;
  }
  /**
   * Return whether a boolean option.
   *
   * Options are one of boolean, negated, required argument, or optional argument.
   *
   * @return {boolean}
   * @package
   */
  isBoolean() {
    return !this.required && !this.optional && !this.negate;
  }
};
var DualOptions = class {
  /**
   * @param {Option[]} options
   */
  constructor(options) {
    this.positiveOptions = /* @__PURE__ */ new Map();
    this.negativeOptions = /* @__PURE__ */ new Map();
    this.dualOptions = /* @__PURE__ */ new Set();
    options.forEach((option) => {
      if (option.negate) {
        this.negativeOptions.set(option.attributeName(), option);
      } else {
        this.positiveOptions.set(option.attributeName(), option);
      }
    });
    this.negativeOptions.forEach((value, key) => {
      if (this.positiveOptions.has(key)) {
        this.dualOptions.add(key);
      }
    });
  }
  /**
   * Did the value come from the option, and not from possible matching dual option?
   *
   * @param {*} value
   * @param {Option} option
   * @returns {boolean}
   */
  valueFromOption(value, option) {
    const optionKey = option.attributeName();
    if (!this.dualOptions.has(optionKey)) return true;
    const preset = this.negativeOptions.get(optionKey).presetArg;
    const negativeValue = preset !== void 0 ? preset : false;
    return option.negate === (negativeValue === value);
  }
};
function camelcase(str) {
  return str.split("-").reduce((str2, word) => {
    return str2 + word[0].toUpperCase() + word.slice(1);
  });
}
function splitOptionFlags(flags) {
  let shortFlag;
  let longFlag;
  const shortFlagExp = /^-[^-]$/;
  const longFlagExp = /^--[^-]/;
  const flagParts = flags.split(/[ |,]+/).concat("guard");
  if (shortFlagExp.test(flagParts[0])) shortFlag = flagParts.shift();
  if (longFlagExp.test(flagParts[0])) longFlag = flagParts.shift();
  if (!shortFlag && shortFlagExp.test(flagParts[0]))
    shortFlag = flagParts.shift();
  if (!shortFlag && longFlagExp.test(flagParts[0])) {
    shortFlag = longFlag;
    longFlag = flagParts.shift();
  }
  if (flagParts[0].startsWith("-")) {
    const unsupportedFlag = flagParts[0];
    const baseError = `option creation failed due to '${unsupportedFlag}' in option flags '${flags}'`;
    if (/^-[^-][^-]/.test(unsupportedFlag))
      throw new Error(
        `${baseError}
- a short flag is a single dash and a single character
  - either use a single dash and a single character (for a short flag)
  - or use a double dash for a long option (and can have two, like '--ws, --workspace')`
      );
    if (shortFlagExp.test(unsupportedFlag))
      throw new Error(`${baseError}
- too many short flags`);
    if (longFlagExp.test(unsupportedFlag))
      throw new Error(`${baseError}
- too many long flags`);
    throw new Error(`${baseError}
- unrecognised flag format`);
  }
  if (shortFlag === void 0 && longFlag === void 0)
    throw new Error(
      `option creation failed due to no flags found in '${flags}'.`
    );
  return { shortFlag, longFlag };
}

// node_modules/novitora/node_modules/commander/lib/suggestSimilar.js
var maxDistance = 3;
function editDistance(a, b) {
  if (Math.abs(a.length - b.length) > maxDistance)
    return Math.max(a.length, b.length);
  const d = [];
  for (let i = 0; i <= a.length; i++) {
    d[i] = [i];
  }
  for (let j = 0; j <= b.length; j++) {
    d[0][j] = j;
  }
  for (let j = 1; j <= b.length; j++) {
    for (let i = 1; i <= a.length; i++) {
      let cost;
      if (a[i - 1] === b[j - 1]) {
        cost = 0;
      } else {
        cost = 1;
      }
      d[i][j] = Math.min(
        d[i - 1][j] + 1,
        // deletion
        d[i][j - 1] + 1,
        // insertion
        d[i - 1][j - 1] + cost
        // substitution
      );
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
  }
  return d[a.length][b.length];
}
function suggestSimilar(word, candidates) {
  if (!candidates || candidates.length === 0) return "";
  candidates = Array.from(new Set(candidates));
  const searchingOptions = word.startsWith("--");
  if (searchingOptions) {
    word = word.slice(2);
    candidates = candidates.map((candidate) => candidate.slice(2));
  }
  let similar = [];
  let bestDistance = maxDistance;
  const minSimilarity = 0.4;
  candidates.forEach((candidate) => {
    if (candidate.length <= 1) return;
    const distance = editDistance(word, candidate);
    const length = Math.max(word.length, candidate.length);
    const similarity = (length - distance) / length;
    if (similarity > minSimilarity) {
      if (distance < bestDistance) {
        bestDistance = distance;
        similar = [candidate];
      } else if (distance === bestDistance) {
        similar.push(candidate);
      }
    }
  });
  similar.sort((a, b) => a.localeCompare(b));
  if (searchingOptions) {
    similar = similar.map((candidate) => `--${candidate}`);
  }
  if (similar.length > 1) {
    return `
(Did you mean one of ${similar.join(", ")}?)`;
  }
  if (similar.length === 1) {
    return `
(Did you mean ${similar[0]}?)`;
  }
  return "";
}

// node_modules/novitora/node_modules/commander/lib/command.js
var Command = class _Command extends EventEmitter {
  /**
   * Initialize a new `Command`.
   *
   * @param {string} [name]
   */
  constructor(name) {
    super();
    this.commands = [];
    this.options = [];
    this.parent = null;
    this._allowUnknownOption = false;
    this._allowExcessArguments = false;
    this.registeredArguments = [];
    this._args = this.registeredArguments;
    this.args = [];
    this.rawArgs = [];
    this.processedArgs = [];
    this._scriptPath = null;
    this._name = name || "";
    this._optionValues = {};
    this._optionValueSources = {};
    this._storeOptionsAsProperties = false;
    this._actionHandler = null;
    this._executableHandler = false;
    this._executableFile = null;
    this._executableDir = null;
    this._defaultCommandName = null;
    this._exitCallback = null;
    this._aliases = [];
    this._combineFlagAndOptionalValue = true;
    this._description = "";
    this._summary = "";
    this._argsDescription = void 0;
    this._enablePositionalOptions = false;
    this._passThroughOptions = false;
    this._lifeCycleHooks = {};
    this._showHelpAfterError = false;
    this._showSuggestionAfterError = true;
    this._savedState = null;
    this._outputConfiguration = {
      writeOut: (str) => process2.stdout.write(str),
      writeErr: (str) => process2.stderr.write(str),
      outputError: (str, write2) => write2(str),
      getOutHelpWidth: () => process2.stdout.isTTY ? process2.stdout.columns : void 0,
      getErrHelpWidth: () => process2.stderr.isTTY ? process2.stderr.columns : void 0,
      getOutHasColors: () => useColor() ?? (process2.stdout.isTTY && process2.stdout.hasColors?.()),
      getErrHasColors: () => useColor() ?? (process2.stderr.isTTY && process2.stderr.hasColors?.()),
      stripColor: (str) => stripVTControlCharacters2(str)
    };
    this._hidden = false;
    this._helpOption = void 0;
    this._addImplicitHelpCommand = void 0;
    this._helpCommand = void 0;
    this._helpConfiguration = {};
    this._helpGroupHeading = void 0;
    this._defaultCommandGroup = void 0;
    this._defaultOptionGroup = void 0;
  }
  /**
   * Copy settings that are useful to have in common across root command and subcommands.
   *
   * (Used internally when adding a command using `.command()` so subcommands inherit parent settings.)
   *
   * @param {Command} sourceCommand
   * @return {Command} `this` command for chaining
   */
  copyInheritedSettings(sourceCommand) {
    this._outputConfiguration = sourceCommand._outputConfiguration;
    this._helpOption = sourceCommand._helpOption;
    this._helpCommand = sourceCommand._helpCommand;
    this._helpConfiguration = sourceCommand._helpConfiguration;
    this._exitCallback = sourceCommand._exitCallback;
    this._storeOptionsAsProperties = sourceCommand._storeOptionsAsProperties;
    this._combineFlagAndOptionalValue = sourceCommand._combineFlagAndOptionalValue;
    this._allowExcessArguments = sourceCommand._allowExcessArguments;
    this._enablePositionalOptions = sourceCommand._enablePositionalOptions;
    this._showHelpAfterError = sourceCommand._showHelpAfterError;
    this._showSuggestionAfterError = sourceCommand._showSuggestionAfterError;
    return this;
  }
  /**
   * @returns {Command[]}
   * @private
   */
  _getCommandAndAncestors() {
    const result = [];
    for (let command = this; command; command = command.parent) {
      result.push(command);
    }
    return result;
  }
  /**
   * Define a command.
   *
   * There are two styles of command: pay attention to where to put the description.
   *
   * @example
   * // Command implemented using action handler (description is supplied separately to `.command`)
   * program
   *   .command('clone <source> [destination]')
   *   .description('clone a repository into a newly created directory')
   *   .action((source, destination) => {
   *     console.log('clone command called');
   *   });
   *
   * // Command implemented using separate executable file (description is second parameter to `.command`)
   * program
   *   .command('start <service>', 'start named service')
   *   .command('stop [service]', 'stop named service, or all if no name supplied');
   *
   * @param {string} nameAndArgs - command name and arguments, args are `<required>` or `[optional]` and last may also be `variadic...`
   * @param {(object | string)} [actionOptsOrExecDesc] - configuration options (for action), or description (for executable)
   * @param {object} [execOpts] - configuration options (for executable)
   * @return {Command} returns new command for action handler, or `this` for executable command
   */
  command(nameAndArgs, actionOptsOrExecDesc, execOpts) {
    let desc = actionOptsOrExecDesc;
    let opts = execOpts;
    if (typeof desc === "object" && desc !== null) {
      opts = desc;
      desc = null;
    }
    opts = opts || {};
    const [, name, args] = nameAndArgs.match(/([^ ]+) *(.*)/);
    const cmd = this.createCommand(name);
    if (desc) {
      cmd.description(desc);
      cmd._executableHandler = true;
    }
    if (opts.isDefault) this._defaultCommandName = cmd._name;
    cmd._hidden = !!(opts.noHelp || opts.hidden);
    cmd._executableFile = opts.executableFile || null;
    if (args) cmd.arguments(args);
    this._registerCommand(cmd);
    cmd.parent = this;
    cmd.copyInheritedSettings(this);
    if (desc) return this;
    return cmd;
  }
  /**
   * Factory routine to create a new unattached command.
   *
   * See .command() for creating an attached subcommand, which uses this routine to
   * create the command. You can override createCommand to customise subcommands.
   *
   * @param {string} [name]
   * @return {Command} new command
   */
  createCommand(name) {
    return new _Command(name);
  }
  /**
   * You can customise the help with a subclass of Help by overriding createHelp,
   * or by overriding Help properties using configureHelp().
   *
   * @return {Help}
   */
  createHelp() {
    return Object.assign(new Help(), this.configureHelp());
  }
  /**
   * You can customise the help by overriding Help properties using configureHelp(),
   * or with a subclass of Help by overriding createHelp().
   *
   * @param {object} [configuration] - configuration options
   * @return {(Command | object)} `this` command for chaining, or stored configuration
   */
  configureHelp(configuration) {
    if (configuration === void 0) return this._helpConfiguration;
    this._helpConfiguration = configuration;
    return this;
  }
  /**
   * The default output goes to stdout and stderr. You can customise this for special
   * applications. You can also customise the display of errors by overriding outputError.
   *
   * The configuration properties are all functions:
   *
   *     // change how output being written, defaults to stdout and stderr
   *     writeOut(str)
   *     writeErr(str)
   *     // change how output being written for errors, defaults to writeErr
   *     outputError(str, write) // used for displaying errors and not used for displaying help
   *     // specify width for wrapping help
   *     getOutHelpWidth()
   *     getErrHelpWidth()
   *     // color support, currently only used with Help
   *     getOutHasColors()
   *     getErrHasColors()
   *     stripColor() // used to remove ANSI escape codes if output does not have colors
   *
   * @param {object} [configuration] - configuration options
   * @return {(Command | object)} `this` command for chaining, or stored configuration
   */
  configureOutput(configuration) {
    if (configuration === void 0) return this._outputConfiguration;
    this._outputConfiguration = {
      ...this._outputConfiguration,
      ...configuration
    };
    return this;
  }
  /**
   * Display the help or a custom message after an error occurs.
   *
   * @param {(boolean|string)} [displayHelp]
   * @return {Command} `this` command for chaining
   */
  showHelpAfterError(displayHelp = true) {
    if (typeof displayHelp !== "string") displayHelp = !!displayHelp;
    this._showHelpAfterError = displayHelp;
    return this;
  }
  /**
   * Display suggestion of similar commands for unknown commands, or options for unknown options.
   *
   * @param {boolean} [displaySuggestion]
   * @return {Command} `this` command for chaining
   */
  showSuggestionAfterError(displaySuggestion = true) {
    this._showSuggestionAfterError = !!displaySuggestion;
    return this;
  }
  /**
   * Add a prepared subcommand.
   *
   * See .command() for creating an attached subcommand which inherits settings from its parent.
   *
   * @param {Command} cmd - new subcommand
   * @param {object} [opts] - configuration options
   * @return {Command} `this` command for chaining
   */
  addCommand(cmd, opts) {
    if (!cmd._name) {
      throw new Error(`Command passed to .addCommand() must have a name
- specify the name in Command constructor or using .name()`);
    }
    opts = opts || {};
    if (opts.isDefault) this._defaultCommandName = cmd._name;
    if (opts.noHelp || opts.hidden) cmd._hidden = true;
    this._registerCommand(cmd);
    cmd.parent = this;
    cmd._checkForBrokenPassThrough();
    return this;
  }
  /**
   * Factory routine to create a new unattached argument.
   *
   * See .argument() for creating an attached argument, which uses this routine to
   * create the argument. You can override createArgument to return a custom argument.
   *
   * @param {string} name
   * @param {string} [description]
   * @return {Argument} new argument
   */
  createArgument(name, description) {
    return new Argument(name, description);
  }
  /**
   * Define argument syntax for command.
   *
   * The default is that the argument is required, and you can explicitly
   * indicate this with <> around the name. Put [] around the name for an optional argument.
   *
   * @example
   * program.argument('<input-file>');
   * program.argument('[output-file]');
   *
   * @param {string} name
   * @param {string} [description]
   * @param {(Function|*)} [parseArg] - custom argument processing function or default value
   * @param {*} [defaultValue]
   * @return {Command} `this` command for chaining
   */
  argument(name, description, parseArg, defaultValue) {
    const argument = this.createArgument(name, description);
    if (typeof parseArg === "function") {
      argument.default(defaultValue).argParser(parseArg);
    } else {
      argument.default(parseArg);
    }
    this.addArgument(argument);
    return this;
  }
  /**
   * Define argument syntax for command, adding multiple at once (without descriptions).
   *
   * See also .argument().
   *
   * @example
   * program.arguments('<cmd> [env]');
   *
   * @param {string} names
   * @return {Command} `this` command for chaining
   */
  arguments(names) {
    names.trim().split(/ +/).forEach((detail) => {
      this.argument(detail);
    });
    return this;
  }
  /**
   * Define argument syntax for command, adding a prepared argument.
   *
   * @param {Argument} argument
   * @return {Command} `this` command for chaining
   */
  addArgument(argument) {
    const previousArgument = this.registeredArguments.slice(-1)[0];
    if (previousArgument?.variadic) {
      throw new Error(
        `only the last argument can be variadic '${previousArgument.name()}'`
      );
    }
    if (argument.required && argument.defaultValue !== void 0 && argument.parseArg === void 0) {
      throw new Error(
        `a default value for a required argument is never used: '${argument.name()}'`
      );
    }
    this.registeredArguments.push(argument);
    return this;
  }
  /**
   * Customise or override default help command. By default a help command is automatically added if your command has subcommands.
   *
   * @example
   *    program.helpCommand('help [cmd]');
   *    program.helpCommand('help [cmd]', 'show help');
   *    program.helpCommand(false); // suppress default help command
   *    program.helpCommand(true); // add help command even if no subcommands
   *
   * @param {string|boolean} enableOrNameAndArgs - enable with custom name and/or arguments, or boolean to override whether added
   * @param {string} [description] - custom description
   * @return {Command} `this` command for chaining
   */
  helpCommand(enableOrNameAndArgs, description) {
    if (typeof enableOrNameAndArgs === "boolean") {
      this._addImplicitHelpCommand = enableOrNameAndArgs;
      if (enableOrNameAndArgs && this._defaultCommandGroup) {
        this._initCommandGroup(this._getHelpCommand());
      }
      return this;
    }
    const nameAndArgs = enableOrNameAndArgs ?? "help [command]";
    const [, helpName, helpArgs] = nameAndArgs.match(/([^ ]+) *(.*)/);
    const helpDescription = description ?? "display help for command";
    const helpCommand = this.createCommand(helpName);
    helpCommand.helpOption(false);
    if (helpArgs) helpCommand.arguments(helpArgs);
    if (helpDescription) helpCommand.description(helpDescription);
    this._addImplicitHelpCommand = true;
    this._helpCommand = helpCommand;
    if (enableOrNameAndArgs || description) this._initCommandGroup(helpCommand);
    return this;
  }
  /**
   * Add prepared custom help command.
   *
   * @param {(Command|string|boolean)} helpCommand - custom help command, or deprecated enableOrNameAndArgs as for `.helpCommand()`
   * @param {string} [deprecatedDescription] - deprecated custom description used with custom name only
   * @return {Command} `this` command for chaining
   */
  addHelpCommand(helpCommand, deprecatedDescription) {
    if (typeof helpCommand !== "object") {
      this.helpCommand(helpCommand, deprecatedDescription);
      return this;
    }
    this._addImplicitHelpCommand = true;
    this._helpCommand = helpCommand;
    this._initCommandGroup(helpCommand);
    return this;
  }
  /**
   * Lazy create help command.
   *
   * @return {(Command|null)}
   * @package
   */
  _getHelpCommand() {
    const hasImplicitHelpCommand = this._addImplicitHelpCommand ?? (this.commands.length && !this._actionHandler && !this._findCommand("help"));
    if (hasImplicitHelpCommand) {
      if (this._helpCommand === void 0) {
        this.helpCommand(void 0, void 0);
      }
      return this._helpCommand;
    }
    return null;
  }
  /**
   * Add hook for life cycle event.
   *
   * @param {string} event
   * @param {Function} listener
   * @return {Command} `this` command for chaining
   */
  hook(event, listener) {
    const allowedValues = ["preSubcommand", "preAction", "postAction"];
    if (!allowedValues.includes(event)) {
      throw new Error(`Unexpected value for event passed to hook : '${event}'.
Expecting one of '${allowedValues.join("', '")}'`);
    }
    if (this._lifeCycleHooks[event]) {
      this._lifeCycleHooks[event].push(listener);
    } else {
      this._lifeCycleHooks[event] = [listener];
    }
    return this;
  }
  /**
   * Register callback to use as replacement for calling process.exit.
   *
   * @param {Function} [fn] optional callback which will be passed a CommanderError, defaults to throwing
   * @return {Command} `this` command for chaining
   */
  exitOverride(fn) {
    if (fn) {
      this._exitCallback = fn;
    } else {
      this._exitCallback = (err) => {
        if (err.code !== "commander.executeSubCommandAsync") {
          throw err;
        } else {
        }
      };
    }
    return this;
  }
  /**
   * Call process.exit, and _exitCallback if defined.
   *
   * @param {number} exitCode exit code for using with process.exit
   * @param {string} code an id string representing the error
   * @param {string} message human-readable description of the error
   * @return never
   * @private
   */
  _exit(exitCode, code2, message) {
    if (this._exitCallback) {
      this._exitCallback(new CommanderError(exitCode, code2, message));
    }
    process2.exit(exitCode);
  }
  /**
   * Register callback `fn` for the command.
   *
   * @example
   * program
   *   .command('serve')
   *   .description('start service')
   *   .action(function() {
   *      // do work here
   *   });
   *
   * @param {Function} fn
   * @return {Command} `this` command for chaining
   */
  action(fn) {
    const listener = (args) => {
      const expectedArgsCount = this.registeredArguments.length;
      const actionArgs = args.slice(0, expectedArgsCount);
      if (this._storeOptionsAsProperties) {
        actionArgs[expectedArgsCount] = this;
      } else {
        actionArgs[expectedArgsCount] = this.opts();
      }
      actionArgs.push(this);
      return fn.apply(this, actionArgs);
    };
    this._actionHandler = listener;
    return this;
  }
  /**
   * Factory routine to create a new unattached option.
   *
   * See .option() for creating an attached option, which uses this routine to
   * create the option. You can override createOption to return a custom option.
   *
   * @param {string} flags
   * @param {string} [description]
   * @return {Option} new option
   */
  createOption(flags, description) {
    return new Option(flags, description);
  }
  /**
   * Wrap parseArgs to catch 'commander.invalidArgument'.
   *
   * @param {(Option | Argument)} target
   * @param {string} value
   * @param {*} previous
   * @param {string} invalidArgumentMessage
   * @private
   */
  _callParseArg(target, value, previous, invalidArgumentMessage) {
    try {
      return target.parseArg(value, previous);
    } catch (err) {
      if (err.code === "commander.invalidArgument") {
        const message = `${invalidArgumentMessage} ${err.message}`;
        this.error(message, { exitCode: err.exitCode, code: err.code });
      }
      throw err;
    }
  }
  /**
   * Check for option flag conflicts.
   * Register option if no conflicts found, or throw on conflict.
   *
   * @param {Option} option
   * @private
   */
  _registerOption(option) {
    const matchingOption = option.short && this._findOption(option.short) || option.long && this._findOption(option.long);
    if (matchingOption) {
      const matchingFlag = option.long && this._findOption(option.long) ? option.long : option.short;
      throw new Error(`Cannot add option '${option.flags}'${this._name && ` to command '${this._name}'`} due to conflicting flag '${matchingFlag}'
-  already used by option '${matchingOption.flags}'`);
    }
    this._initOptionGroup(option);
    this.options.push(option);
  }
  /**
   * Check for command name and alias conflicts with existing commands.
   * Register command if no conflicts found, or throw on conflict.
   *
   * @param {Command} command
   * @private
   */
  _registerCommand(command) {
    const knownBy = (cmd) => {
      return [cmd.name()].concat(cmd.aliases());
    };
    const alreadyUsed = knownBy(command).find(
      (name) => this._findCommand(name)
    );
    if (alreadyUsed) {
      const existingCmd = knownBy(this._findCommand(alreadyUsed)).join("|");
      const newCmd = knownBy(command).join("|");
      throw new Error(
        `cannot add command '${newCmd}' as already have command '${existingCmd}'`
      );
    }
    this._initCommandGroup(command);
    this.commands.push(command);
  }
  /**
   * Add an option.
   *
   * @param {Option} option
   * @return {Command} `this` command for chaining
   */
  addOption(option) {
    this._registerOption(option);
    const oname = option.name();
    const name = option.attributeName();
    if (option.defaultValue !== void 0) {
      this.setOptionValueWithSource(name, option.defaultValue, "default");
    }
    const handleOptionValue = (val, invalidValueMessage, valueSource) => {
      if (val == null && option.presetArg !== void 0) {
        val = option.presetArg;
      }
      const oldValue = this.getOptionValue(name);
      if (val !== null && option.parseArg) {
        val = this._callParseArg(option, val, oldValue, invalidValueMessage);
      } else if (val !== null && option.variadic) {
        val = option._collectValue(val, oldValue);
      }
      if (val == null) {
        if (option.negate) {
          val = false;
        } else if (option.isBoolean() || option.optional) {
          val = true;
        } else {
          val = "";
        }
      }
      this.setOptionValueWithSource(name, val, valueSource);
    };
    this.on("option:" + oname, (val) => {
      const invalidValueMessage = `error: option '${option.flags}' argument '${val}' is invalid.`;
      handleOptionValue(val, invalidValueMessage, "cli");
    });
    if (option.envVar) {
      this.on("optionEnv:" + oname, (val) => {
        const invalidValueMessage = `error: option '${option.flags}' value '${val}' from env '${option.envVar}' is invalid.`;
        handleOptionValue(val, invalidValueMessage, "env");
      });
    }
    return this;
  }
  /**
   * Internal implementation shared by .option() and .requiredOption()
   *
   * @return {Command} `this` command for chaining
   * @private
   */
  _optionEx(config, flags, description, fn, defaultValue) {
    if (typeof flags === "object" && flags instanceof Option) {
      throw new Error(
        "To add an Option object use addOption() instead of option() or requiredOption()"
      );
    }
    const option = this.createOption(flags, description);
    option.makeOptionMandatory(!!config.mandatory);
    if (typeof fn === "function") {
      option.default(defaultValue).argParser(fn);
    } else if (fn instanceof RegExp) {
      const regex = fn;
      fn = (val, def) => {
        const m = regex.exec(val);
        return m ? m[0] : def;
      };
      option.default(defaultValue).argParser(fn);
    } else {
      option.default(fn);
    }
    return this.addOption(option);
  }
  /**
   * Define option with `flags`, `description`, and optional argument parsing function or `defaultValue` or both.
   *
   * The `flags` string contains the short and/or long flags, separated by comma, a pipe or space. A required
   * option-argument is indicated by `<>` and an optional option-argument by `[]`.
   *
   * See the README for more details, and see also addOption() and requiredOption().
   *
   * @example
   * program
   *     .option('-p, --pepper', 'add pepper')
   *     .option('--pt, --pizza-type <TYPE>', 'type of pizza') // required option-argument
   *     .option('-c, --cheese [CHEESE]', 'add extra cheese', 'mozzarella') // optional option-argument with default
   *     .option('-t, --tip <VALUE>', 'add tip to purchase cost', parseFloat) // custom parse function
   *
   * @param {string} flags
   * @param {string} [description]
   * @param {(Function|*)} [parseArg] - custom option processing function or default value
   * @param {*} [defaultValue]
   * @return {Command} `this` command for chaining
   */
  option(flags, description, parseArg, defaultValue) {
    return this._optionEx({}, flags, description, parseArg, defaultValue);
  }
  /**
   * Add a required option which must have a value after parsing. This usually means
   * the option must be specified on the command line. (Otherwise the same as .option().)
   *
   * The `flags` string contains the short and/or long flags, separated by comma, a pipe or space.
   *
   * @param {string} flags
   * @param {string} [description]
   * @param {(Function|*)} [parseArg] - custom option processing function or default value
   * @param {*} [defaultValue]
   * @return {Command} `this` command for chaining
   */
  requiredOption(flags, description, parseArg, defaultValue) {
    return this._optionEx(
      { mandatory: true },
      flags,
      description,
      parseArg,
      defaultValue
    );
  }
  /**
   * Alter parsing of short flags with optional values.
   *
   * @example
   * // for `.option('-f,--flag [value]'):
   * program.combineFlagAndOptionalValue(true);  // `-f80` is treated like `--flag=80`, this is the default behaviour
   * program.combineFlagAndOptionalValue(false) // `-fb` is treated like `-f -b`
   *
   * @param {boolean} [combine] - if `true` or omitted, an optional value can be specified directly after the flag.
   * @return {Command} `this` command for chaining
   */
  combineFlagAndOptionalValue(combine = true) {
    this._combineFlagAndOptionalValue = !!combine;
    return this;
  }
  /**
   * Allow unknown options on the command line.
   *
   * @param {boolean} [allowUnknown] - if `true` or omitted, no error will be thrown for unknown options.
   * @return {Command} `this` command for chaining
   */
  allowUnknownOption(allowUnknown = true) {
    this._allowUnknownOption = !!allowUnknown;
    return this;
  }
  /**
   * Allow excess command-arguments on the command line. Pass false to make excess arguments an error.
   *
   * @param {boolean} [allowExcess] - if `true` or omitted, no error will be thrown for excess arguments.
   * @return {Command} `this` command for chaining
   */
  allowExcessArguments(allowExcess = true) {
    this._allowExcessArguments = !!allowExcess;
    return this;
  }
  /**
   * Enable positional options. Positional means global options are specified before subcommands which lets
   * subcommands reuse the same option names, and also enables subcommands to turn on passThroughOptions.
   * The default behaviour is non-positional and global options may appear anywhere on the command line.
   *
   * @param {boolean} [positional]
   * @return {Command} `this` command for chaining
   */
  enablePositionalOptions(positional = true) {
    this._enablePositionalOptions = !!positional;
    return this;
  }
  /**
   * Pass through options that come after command-arguments rather than treat them as command-options,
   * so actual command-options come before command-arguments. Turning this on for a subcommand requires
   * positional options to have been enabled on the program (parent commands).
   * The default behaviour is non-positional and options may appear before or after command-arguments.
   *
   * @param {boolean} [passThrough] for unknown options.
   * @return {Command} `this` command for chaining
   */
  passThroughOptions(passThrough = true) {
    this._passThroughOptions = !!passThrough;
    this._checkForBrokenPassThrough();
    return this;
  }
  /**
   * @private
   */
  _checkForBrokenPassThrough() {
    if (this.parent && this._passThroughOptions && !this.parent._enablePositionalOptions) {
      throw new Error(
        `passThroughOptions cannot be used for '${this._name}' without turning on enablePositionalOptions for parent command(s)`
      );
    }
  }
  /**
   * Whether to store option values as properties on command object,
   * or store separately (specify false). In both cases the option values can be accessed using .opts().
   *
   * @param {boolean} [storeAsProperties=true]
   * @return {Command} `this` command for chaining
   */
  storeOptionsAsProperties(storeAsProperties = true) {
    if (this.options.length) {
      throw new Error("call .storeOptionsAsProperties() before adding options");
    }
    if (Object.keys(this._optionValues).length) {
      throw new Error(
        "call .storeOptionsAsProperties() before setting option values"
      );
    }
    this._storeOptionsAsProperties = !!storeAsProperties;
    return this;
  }
  /**
   * Retrieve option value.
   *
   * @param {string} key
   * @return {object} value
   */
  getOptionValue(key) {
    if (this._storeOptionsAsProperties) {
      return this[key];
    }
    return this._optionValues[key];
  }
  /**
   * Store option value.
   *
   * @param {string} key
   * @param {object} value
   * @return {Command} `this` command for chaining
   */
  setOptionValue(key, value) {
    return this.setOptionValueWithSource(key, value, void 0);
  }
  /**
   * Store option value and where the value came from.
   *
   * @param {string} key
   * @param {object} value
   * @param {string} source - expected values are default/config/env/cli/implied
   * @return {Command} `this` command for chaining
   */
  setOptionValueWithSource(key, value, source) {
    if (this._storeOptionsAsProperties) {
      this[key] = value;
    } else {
      this._optionValues[key] = value;
    }
    this._optionValueSources[key] = source;
    return this;
  }
  /**
   * Get source of option value.
   * Expected values are default | config | env | cli | implied
   *
   * @param {string} key
   * @return {string}
   */
  getOptionValueSource(key) {
    return this._optionValueSources[key];
  }
  /**
   * Get source of option value. See also .optsWithGlobals().
   * Expected values are default | config | env | cli | implied
   *
   * @param {string} key
   * @return {string}
   */
  getOptionValueSourceWithGlobals(key) {
    let source;
    this._getCommandAndAncestors().forEach((cmd) => {
      if (Object.hasOwn(cmd._optionValueSources, key)) {
        source = cmd.getOptionValueSource(key);
      }
    });
    return source;
  }
  /**
   * Get user arguments from implied or explicit arguments.
   * Side-effects: set _scriptPath if args included script. Used for default program name, and subcommand searches.
   *
   * @private
   */
  _prepareUserArgs(argv, parseOptions) {
    if (argv !== void 0 && !Array.isArray(argv)) {
      throw new Error("first parameter to parse must be array or undefined");
    }
    parseOptions = parseOptions || {};
    if (argv === void 0 && parseOptions.from === void 0) {
      if (process2.versions?.electron) {
        parseOptions.from = "electron";
      }
      const execArgv = process2.execArgv ?? [];
      if (execArgv.includes("-e") || execArgv.includes("--eval") || execArgv.includes("-p") || execArgv.includes("--print")) {
        parseOptions.from = "eval";
      }
    }
    if (argv === void 0) {
      argv = process2.argv;
    }
    this.rawArgs = argv.slice();
    let userArgs;
    switch (parseOptions.from) {
      case void 0:
      case "node":
        this._scriptPath = argv[1];
        userArgs = argv.slice(2);
        break;
      case "electron":
        if (process2.defaultApp) {
          this._scriptPath = argv[1];
          userArgs = argv.slice(2);
        } else {
          userArgs = argv.slice(1);
        }
        break;
      case "user":
        userArgs = argv.slice(0);
        break;
      case "eval":
        userArgs = argv.slice(1);
        break;
      default:
        throw new Error(
          `unexpected parse option { from: '${parseOptions.from}' }`
        );
    }
    if (!this._name && this._scriptPath)
      this.nameFromFilename(this._scriptPath);
    this._name = this._name || "program";
    return userArgs;
  }
  /**
   * Parse `argv`, setting options and invoking commands when defined.
   *
   * Use parseAsync instead of parse if any of your action handlers are async.
   *
   * Call with no parameters to parse `process.argv`. Detects Electron and special node options like `node --eval`. Easy mode!
   *
   * Or call with an array of strings to parse, and optionally where the user arguments start by specifying where the arguments are `from`:
   * - `'node'`: default, `argv[0]` is the application and `argv[1]` is the script being run, with user arguments after that
   * - `'electron'`: `argv[0]` is the application and `argv[1]` varies depending on whether the electron application is packaged
   * - `'user'`: just user arguments
   *
   * @example
   * program.parse(); // parse process.argv and auto-detect electron and special node flags
   * program.parse(process.argv); // assume argv[0] is app and argv[1] is script
   * program.parse(my-args, { from: 'user' }); // just user supplied arguments, nothing special about argv[0]
   *
   * @param {string[]} [argv] - optional, defaults to process.argv
   * @param {object} [parseOptions] - optionally specify style of options with from: node/user/electron
   * @param {string} [parseOptions.from] - where the args are from: 'node', 'user', 'electron'
   * @return {Command} `this` command for chaining
   */
  parse(argv, parseOptions) {
    this._prepareForParse();
    const userArgs = this._prepareUserArgs(argv, parseOptions);
    this._parseCommand([], userArgs);
    return this;
  }
  /**
   * Parse `argv`, setting options and invoking commands when defined.
   *
   * Call with no parameters to parse `process.argv`. Detects Electron and special node options like `node --eval`. Easy mode!
   *
   * Or call with an array of strings to parse, and optionally where the user arguments start by specifying where the arguments are `from`:
   * - `'node'`: default, `argv[0]` is the application and `argv[1]` is the script being run, with user arguments after that
   * - `'electron'`: `argv[0]` is the application and `argv[1]` varies depending on whether the electron application is packaged
   * - `'user'`: just user arguments
   *
   * @example
   * await program.parseAsync(); // parse process.argv and auto-detect electron and special node flags
   * await program.parseAsync(process.argv); // assume argv[0] is app and argv[1] is script
   * await program.parseAsync(my-args, { from: 'user' }); // just user supplied arguments, nothing special about argv[0]
   *
   * @param {string[]} [argv]
   * @param {object} [parseOptions]
   * @param {string} parseOptions.from - where the args are from: 'node', 'user', 'electron'
   * @return {Promise}
   */
  async parseAsync(argv, parseOptions) {
    this._prepareForParse();
    const userArgs = this._prepareUserArgs(argv, parseOptions);
    await this._parseCommand([], userArgs);
    return this;
  }
  _prepareForParse() {
    if (this._savedState === null) {
      this.options.filter(
        (option) => option.negate && option.defaultValue === void 0 && this.getOptionValue(option.attributeName()) === void 0
      ).forEach((option) => {
        const positiveLongFlag = option.long.replace(/^--no-/, "--");
        if (!this._findOption(positiveLongFlag)) {
          this.setOptionValueWithSource(
            option.attributeName(),
            true,
            "default"
          );
        }
      });
      this.saveStateBeforeParse();
    } else {
      this.restoreStateBeforeParse();
    }
  }
  /**
   * Called the first time parse is called to save state and allow a restore before subsequent calls to parse.
   * Not usually called directly, but available for subclasses to save their custom state.
   *
   * This is called in a lazy way. Only commands used in parsing chain will have state saved.
   */
  saveStateBeforeParse() {
    this._savedState = {
      // name is stable if supplied by author, but may be unspecified for root command and deduced during parsing
      _name: this._name,
      // option values before parse have default values (including false for negated options)
      // shallow clones
      _optionValues: { ...this._optionValues },
      _optionValueSources: { ...this._optionValueSources }
    };
  }
  /**
   * Restore state before parse for calls after the first.
   * Not usually called directly, but available for subclasses to save their custom state.
   *
   * This is called in a lazy way. Only commands used in parsing chain will have state restored.
   */
  restoreStateBeforeParse() {
    if (this._storeOptionsAsProperties)
      throw new Error(`Can not call parse again when storeOptionsAsProperties is true.
- either make a new Command for each call to parse, or stop storing options as properties`);
    this._name = this._savedState._name;
    this._scriptPath = null;
    this.rawArgs = [];
    this._optionValues = { ...this._savedState._optionValues };
    this._optionValueSources = { ...this._savedState._optionValueSources };
    this.args = [];
    this.processedArgs = [];
  }
  /**
   * Throw if expected executable is missing. Add lots of help for author.
   *
   * @param {string} executableFile
   * @param {string} executableDir
   * @param {string} subcommandName
   */
  _checkForMissingExecutable(executableFile, executableDir, subcommandName) {
    if (fs.existsSync(executableFile)) return;
    const executableDirMessage = executableDir ? `searched for local subcommand relative to directory '${executableDir}'` : "no directory for search for local subcommand, use .executableDir() to supply a custom directory";
    const executableMissing = `'${executableFile}' does not exist
 - if '${subcommandName}' is not meant to be an executable command, remove description parameter from '.command()' and use '.description()' instead
 - if the default executable name is not suitable, use the executableFile option to supply a custom name or path
 - ${executableDirMessage}`;
    throw new Error(executableMissing);
  }
  /**
   * Execute a sub-command executable.
   *
   * @private
   */
  _executeSubCommand(subcommand, args) {
    args = args.slice();
    const sourceExt = [".js", ".ts", ".tsx", ".mjs", ".cjs"];
    function findFile(baseDir, baseName) {
      const localBin = path.resolve(baseDir, baseName);
      if (fs.existsSync(localBin)) return localBin;
      if (sourceExt.includes(path.extname(baseName))) return void 0;
      const foundExt = sourceExt.find(
        (ext) => fs.existsSync(`${localBin}${ext}`)
      );
      if (foundExt) return `${localBin}${foundExt}`;
      return void 0;
    }
    this._checkForMissingMandatoryOptions();
    this._checkForConflictingOptions();
    let executableFile = subcommand._executableFile || `${this._name}-${subcommand._name}`;
    let executableDir = this._executableDir || "";
    if (this._scriptPath) {
      let resolvedScriptPath;
      try {
        resolvedScriptPath = fs.realpathSync(this._scriptPath);
      } catch {
        resolvedScriptPath = this._scriptPath;
      }
      executableDir = path.resolve(
        path.dirname(resolvedScriptPath),
        executableDir
      );
    }
    if (executableDir) {
      let localFile = findFile(executableDir, executableFile);
      if (!localFile && !subcommand._executableFile && this._scriptPath) {
        const legacyName = path.basename(
          this._scriptPath,
          path.extname(this._scriptPath)
        );
        if (legacyName !== this._name) {
          localFile = findFile(
            executableDir,
            `${legacyName}-${subcommand._name}`
          );
        }
      }
      executableFile = localFile || executableFile;
    }
    const launchWithNode = sourceExt.includes(path.extname(executableFile));
    let proc;
    if (process2.platform !== "win32") {
      if (launchWithNode) {
        args.unshift(executableFile);
        args = incrementNodeInspectorPort(process2.execArgv).concat(args);
        proc = childProcess.spawn(process2.argv[0], args, { stdio: "inherit" });
      } else {
        proc = childProcess.spawn(executableFile, args, { stdio: "inherit" });
      }
    } else {
      this._checkForMissingExecutable(
        executableFile,
        executableDir,
        subcommand._name
      );
      args.unshift(executableFile);
      args = incrementNodeInspectorPort(process2.execArgv).concat(args);
      proc = childProcess.spawn(process2.execPath, args, { stdio: "inherit" });
    }
    if (!proc.killed) {
      const signals = ["SIGUSR1", "SIGUSR2", "SIGTERM", "SIGINT", "SIGHUP"];
      signals.forEach((signal) => {
        process2.on(signal, () => {
          if (proc.killed === false && proc.exitCode === null) {
            proc.kill(signal);
          }
        });
      });
    }
    const exitCallback = this._exitCallback;
    proc.on("close", (code2) => {
      code2 = code2 ?? 1;
      if (!exitCallback) {
        process2.exit(code2);
      } else {
        exitCallback(
          new CommanderError(
            code2,
            "commander.executeSubCommandAsync",
            "(close)"
          )
        );
      }
    });
    proc.on("error", (err) => {
      if (err.code === "ENOENT") {
        this._checkForMissingExecutable(
          executableFile,
          executableDir,
          subcommand._name
        );
      } else if (err.code === "EACCES") {
        throw new Error(`'${executableFile}' not executable`);
      }
      if (!exitCallback) {
        process2.exit(1);
      } else {
        const wrappedError = new CommanderError(
          1,
          "commander.executeSubCommandAsync",
          "(error)"
        );
        wrappedError.nestedError = err;
        exitCallback(wrappedError);
      }
    });
    this.runningCommand = proc;
  }
  /**
   * @private
   */
  _dispatchSubcommand(commandName, operands, unknown) {
    const subCommand = this._findCommand(commandName);
    if (!subCommand) this.help({ error: true });
    subCommand._prepareForParse();
    let promiseChain;
    promiseChain = this._chainOrCallSubCommandHook(
      promiseChain,
      subCommand,
      "preSubcommand"
    );
    promiseChain = this._chainOrCall(promiseChain, () => {
      if (subCommand._executableHandler) {
        this._executeSubCommand(subCommand, operands.concat(unknown));
      } else {
        return subCommand._parseCommand(operands, unknown);
      }
    });
    return promiseChain;
  }
  /**
   * Invoke help directly if possible, or dispatch if necessary.
   * e.g. help foo
   *
   * @private
   */
  _dispatchHelpCommand(subcommandName) {
    if (!subcommandName) {
      this.help();
    }
    const subCommand = this._findCommand(subcommandName);
    if (subCommand && !subCommand._executableHandler) {
      subCommand.help();
    }
    return this._dispatchSubcommand(
      subcommandName,
      [],
      [this._getHelpOption()?.long ?? this._getHelpOption()?.short ?? "--help"]
    );
  }
  /**
   * Check this.args against expected this.registeredArguments.
   *
   * @private
   */
  _checkNumberOfArguments() {
    this.registeredArguments.forEach((arg, i) => {
      if (arg.required && this.args[i] == null) {
        this.missingArgument(arg.name());
      }
    });
    if (this.registeredArguments.length > 0 && this.registeredArguments[this.registeredArguments.length - 1].variadic) {
      return;
    }
    if (this.args.length > this.registeredArguments.length) {
      this._excessArguments(this.args);
    }
  }
  /**
   * Process this.args using this.registeredArguments and save as this.processedArgs!
   *
   * @private
   */
  _processArguments() {
    const myParseArg = (argument, value, previous) => {
      let parsedValue = value;
      if (value !== null && argument.parseArg) {
        const invalidValueMessage = `error: command-argument value '${value}' is invalid for argument '${argument.name()}'.`;
        parsedValue = this._callParseArg(
          argument,
          value,
          previous,
          invalidValueMessage
        );
      }
      return parsedValue;
    };
    this._checkNumberOfArguments();
    const processedArgs = [];
    this.registeredArguments.forEach((declaredArg, index) => {
      let value = declaredArg.defaultValue;
      if (declaredArg.variadic) {
        if (index < this.args.length) {
          value = this.args.slice(index);
          if (declaredArg.parseArg) {
            value = value.reduce((processed, v) => {
              return myParseArg(declaredArg, v, processed);
            }, declaredArg.defaultValue);
          }
        } else if (value === void 0) {
          value = [];
        }
      } else if (index < this.args.length) {
        value = this.args[index];
        if (declaredArg.parseArg) {
          value = myParseArg(declaredArg, value, declaredArg.defaultValue);
        }
      }
      processedArgs[index] = value;
    });
    this.processedArgs = processedArgs;
  }
  /**
   * Once we have a promise we chain, but call synchronously until then.
   *
   * @param {(Promise|undefined)} promise
   * @param {Function} fn
   * @return {(Promise|undefined)}
   * @private
   */
  _chainOrCall(promise2, fn) {
    if (promise2?.then && typeof promise2.then === "function") {
      return promise2.then(() => fn());
    }
    return fn();
  }
  /**
   *
   * @param {(Promise|undefined)} promise
   * @param {string} event
   * @return {(Promise|undefined)}
   * @private
   */
  _chainOrCallHooks(promise2, event) {
    let result = promise2;
    const hooks = [];
    this._getCommandAndAncestors().reverse().filter((cmd) => cmd._lifeCycleHooks[event] !== void 0).forEach((hookedCommand) => {
      hookedCommand._lifeCycleHooks[event].forEach((callback2) => {
        hooks.push({ hookedCommand, callback: callback2 });
      });
    });
    if (event === "postAction") {
      hooks.reverse();
    }
    hooks.forEach((hookDetail) => {
      result = this._chainOrCall(result, () => {
        return hookDetail.callback(hookDetail.hookedCommand, this);
      });
    });
    return result;
  }
  /**
   *
   * @param {(Promise|undefined)} promise
   * @param {Command} subCommand
   * @param {string} event
   * @return {(Promise|undefined)}
   * @private
   */
  _chainOrCallSubCommandHook(promise2, subCommand, event) {
    let result = promise2;
    if (this._lifeCycleHooks[event] !== void 0) {
      this._lifeCycleHooks[event].forEach((hook) => {
        result = this._chainOrCall(result, () => {
          return hook(this, subCommand);
        });
      });
    }
    return result;
  }
  /**
   * Process arguments in context of this command.
   * Returns action result, in case it is a promise.
   *
   * @private
   */
  _parseCommand(operands, unknown) {
    const parsed = this.parseOptions(unknown);
    this._parseOptionsEnv();
    this._parseOptionsImplied();
    operands = operands.concat(parsed.operands);
    unknown = parsed.unknown;
    this.args = operands.concat(unknown);
    if (operands && this._findCommand(operands[0])) {
      return this._dispatchSubcommand(operands[0], operands.slice(1), unknown);
    }
    if (this._getHelpCommand() && operands[0] === this._getHelpCommand().name()) {
      return this._dispatchHelpCommand(operands[1]);
    }
    if (this._defaultCommandName) {
      this._outputHelpIfRequested(unknown);
      return this._dispatchSubcommand(
        this._defaultCommandName,
        operands,
        unknown
      );
    }
    if (this.commands.length && this.args.length === 0 && !this._actionHandler && !this._defaultCommandName) {
      this.help({ error: true });
    }
    this._outputHelpIfRequested(parsed.unknown);
    this._checkForMissingMandatoryOptions();
    this._checkForConflictingOptions();
    const checkForUnknownOptions = () => {
      if (parsed.unknown.length > 0) {
        this.unknownOption(parsed.unknown[0]);
      }
    };
    const commandEvent = `command:${this.name()}`;
    if (this._actionHandler) {
      checkForUnknownOptions();
      this._processArguments();
      let promiseChain;
      promiseChain = this._chainOrCallHooks(promiseChain, "preAction");
      promiseChain = this._chainOrCall(
        promiseChain,
        () => this._actionHandler(this.processedArgs)
      );
      if (this.parent) {
        promiseChain = this._chainOrCall(promiseChain, () => {
          this.parent.emit(commandEvent, operands, unknown);
        });
      }
      promiseChain = this._chainOrCallHooks(promiseChain, "postAction");
      return promiseChain;
    }
    if (this.parent?.listenerCount(commandEvent)) {
      checkForUnknownOptions();
      this._processArguments();
      this.parent.emit(commandEvent, operands, unknown);
    } else if (operands.length) {
      if (this._findCommand("*")) {
        return this._dispatchSubcommand("*", operands, unknown);
      }
      if (this.listenerCount("command:*")) {
        this.emit("command:*", operands, unknown);
      } else if (this.commands.length) {
        this.unknownCommand();
      } else {
        checkForUnknownOptions();
        this._processArguments();
      }
    } else if (this.commands.length) {
      checkForUnknownOptions();
      this.help({ error: true });
    } else {
      checkForUnknownOptions();
      this._processArguments();
    }
  }
  /**
   * Find matching command.
   *
   * @private
   * @return {Command | undefined}
   */
  _findCommand(name) {
    if (!name) return void 0;
    return this.commands.find(
      (cmd) => cmd._name === name || cmd._aliases.includes(name)
    );
  }
  /**
   * Return an option matching `arg` if any.
   *
   * @param {string} arg
   * @return {Option}
   * @package
   */
  _findOption(arg) {
    return this.options.find((option) => option.is(arg));
  }
  /**
   * Display an error message if a mandatory option does not have a value.
   * Called after checking for help flags in leaf subcommand.
   *
   * @private
   */
  _checkForMissingMandatoryOptions() {
    this._getCommandAndAncestors().forEach((cmd) => {
      cmd.options.forEach((anOption) => {
        if (anOption.mandatory && cmd.getOptionValue(anOption.attributeName()) === void 0) {
          cmd.missingMandatoryOptionValue(anOption);
        }
      });
    });
  }
  /**
   * Display an error message if conflicting options are used together in this.
   *
   * @private
   */
  _checkForConflictingLocalOptions() {
    const definedNonDefaultOptions = this.options.filter((option) => {
      const optionKey = option.attributeName();
      if (this.getOptionValue(optionKey) === void 0) {
        return false;
      }
      return this.getOptionValueSource(optionKey) !== "default";
    });
    const optionsWithConflicting = definedNonDefaultOptions.filter(
      (option) => option.conflictsWith.length > 0
    );
    optionsWithConflicting.forEach((option) => {
      const conflictingAndDefined = definedNonDefaultOptions.find(
        (defined) => option.conflictsWith.includes(defined.attributeName())
      );
      if (conflictingAndDefined) {
        this._conflictingOption(option, conflictingAndDefined);
      }
    });
  }
  /**
   * Display an error message if conflicting options are used together.
   * Called after checking for help flags in leaf subcommand.
   *
   * @private
   */
  _checkForConflictingOptions() {
    this._getCommandAndAncestors().forEach((cmd) => {
      cmd._checkForConflictingLocalOptions();
    });
  }
  /**
   * Parse options from `argv` removing known options,
   * and return argv split into operands and unknown arguments.
   *
   * Side effects: modifies command by storing options. Does not reset state if called again.
   *
   * Examples:
   *
   *     argv => operands, unknown
   *     --known kkk op => [op], []
   *     op --known kkk => [op], []
   *     sub --unknown uuu op => [sub], [--unknown uuu op]
   *     sub -- --unknown uuu op => [sub --unknown uuu op], []
   *
   * @param {string[]} args
   * @return {{operands: string[], unknown: string[]}}
   */
  parseOptions(args) {
    const operands = [];
    const unknown = [];
    let dest = operands;
    function maybeOption(arg) {
      return arg.length > 1 && arg[0] === "-";
    }
    const negativeNumberArg = (arg) => {
      if (!/^-(\d+|\d*\.\d+)([eE][+-]?\d+)?$/.test(arg)) return false;
      return !this._getCommandAndAncestors().some(
        (cmd) => cmd.options.map((opt) => opt.short).some((short) => /^-\d$/.test(short))
      );
    };
    let activeVariadicOption = null;
    let activeGroup = null;
    let i = 0;
    while (i < args.length || activeGroup) {
      const arg = activeGroup ?? args[i++];
      activeGroup = null;
      if (arg === "--") {
        if (dest === unknown) dest.push(arg);
        dest.push(...args.slice(i));
        break;
      }
      if (activeVariadicOption && (!maybeOption(arg) || negativeNumberArg(arg))) {
        this.emit(`option:${activeVariadicOption.name()}`, arg);
        continue;
      }
      activeVariadicOption = null;
      if (maybeOption(arg)) {
        const option = this._findOption(arg);
        if (option) {
          if (option.required) {
            const value = args[i++];
            if (value === void 0) this.optionMissingArgument(option);
            this.emit(`option:${option.name()}`, value);
          } else if (option.optional) {
            let value = null;
            if (i < args.length && (!maybeOption(args[i]) || negativeNumberArg(args[i]))) {
              value = args[i++];
            }
            this.emit(`option:${option.name()}`, value);
          } else {
            this.emit(`option:${option.name()}`);
          }
          activeVariadicOption = option.variadic ? option : null;
          continue;
        }
      }
      if (arg.length > 2 && arg[0] === "-" && arg[1] !== "-") {
        const option = this._findOption(`-${arg[1]}`);
        if (option) {
          if (option.required || option.optional && this._combineFlagAndOptionalValue) {
            this.emit(`option:${option.name()}`, arg.slice(2));
          } else {
            this.emit(`option:${option.name()}`);
            activeGroup = `-${arg.slice(2)}`;
          }
          continue;
        }
      }
      if (/^--[^=]+=/.test(arg)) {
        const index = arg.indexOf("=");
        const option = this._findOption(arg.slice(0, index));
        if (option && (option.required || option.optional)) {
          this.emit(`option:${option.name()}`, arg.slice(index + 1));
          continue;
        }
      }
      if (dest === operands && maybeOption(arg) && !(this.commands.length === 0 && negativeNumberArg(arg))) {
        dest = unknown;
      }
      if ((this._enablePositionalOptions || this._passThroughOptions) && operands.length === 0 && unknown.length === 0) {
        if (this._findCommand(arg)) {
          operands.push(arg);
          unknown.push(...args.slice(i));
          break;
        } else if (this._getHelpCommand() && arg === this._getHelpCommand().name()) {
          operands.push(arg, ...args.slice(i));
          break;
        } else if (this._defaultCommandName) {
          unknown.push(arg, ...args.slice(i));
          break;
        }
      }
      if (this._passThroughOptions) {
        dest.push(arg, ...args.slice(i));
        break;
      }
      dest.push(arg);
    }
    return { operands, unknown };
  }
  /**
   * Return an object containing local option values as key-value pairs.
   *
   * @return {object}
   */
  opts() {
    if (this._storeOptionsAsProperties) {
      const result = {};
      const len = this.options.length;
      for (let i = 0; i < len; i++) {
        const key = this.options[i].attributeName();
        result[key] = key === this._versionOptionName ? this._version : this[key];
      }
      return result;
    }
    return this._optionValues;
  }
  /**
   * Return an object containing merged local and global option values as key-value pairs.
   *
   * @return {object}
   */
  optsWithGlobals() {
    return this._getCommandAndAncestors().reduce(
      (combinedOptions, cmd) => Object.assign(combinedOptions, cmd.opts()),
      {}
    );
  }
  /**
   * Display error message and exit (or call exitOverride).
   *
   * @param {string} message
   * @param {object} [errorOptions]
   * @param {string} [errorOptions.code] - an id string representing the error
   * @param {number} [errorOptions.exitCode] - used with process.exit
   */
  error(message, errorOptions) {
    this._outputConfiguration.outputError(
      `${message}
`,
      this._outputConfiguration.writeErr
    );
    if (typeof this._showHelpAfterError === "string") {
      this._outputConfiguration.writeErr(`${this._showHelpAfterError}
`);
    } else if (this._showHelpAfterError) {
      this._outputConfiguration.writeErr("\n");
      this.outputHelp({ error: true });
    }
    const config = errorOptions || {};
    const exitCode = config.exitCode || 1;
    const code2 = config.code || "commander.error";
    this._exit(exitCode, code2, message);
  }
  /**
   * Apply any option related environment variables, if option does
   * not have a value from cli or client code.
   *
   * @private
   */
  _parseOptionsEnv() {
    this.options.forEach((option) => {
      if (option.envVar && option.envVar in process2.env) {
        const optionKey = option.attributeName();
        if (this.getOptionValue(optionKey) === void 0 || ["default", "config", "env"].includes(
          this.getOptionValueSource(optionKey)
        )) {
          if (option.required || option.optional) {
            this.emit(`optionEnv:${option.name()}`, process2.env[option.envVar]);
          } else {
            this.emit(`optionEnv:${option.name()}`);
          }
        }
      }
    });
  }
  /**
   * Apply any implied option values, if option is undefined or default value.
   *
   * @private
   */
  _parseOptionsImplied() {
    const dualHelper = new DualOptions(this.options);
    const hasCustomOptionValue = (optionKey) => {
      return this.getOptionValue(optionKey) !== void 0 && !["default", "implied"].includes(this.getOptionValueSource(optionKey));
    };
    this.options.filter(
      (option) => option.implied !== void 0 && hasCustomOptionValue(option.attributeName()) && dualHelper.valueFromOption(
        this.getOptionValue(option.attributeName()),
        option
      )
    ).forEach((option) => {
      Object.keys(option.implied).filter((impliedKey) => !hasCustomOptionValue(impliedKey)).forEach((impliedKey) => {
        this.setOptionValueWithSource(
          impliedKey,
          option.implied[impliedKey],
          "implied"
        );
      });
    });
  }
  /**
   * Argument `name` is missing.
   *
   * @param {string} name
   * @private
   */
  missingArgument(name) {
    const message = `error: missing required argument '${name}'`;
    this.error(message, { code: "commander.missingArgument" });
  }
  /**
   * `Option` is missing an argument.
   *
   * @param {Option} option
   * @private
   */
  optionMissingArgument(option) {
    const message = `error: option '${option.flags}' argument missing`;
    this.error(message, { code: "commander.optionMissingArgument" });
  }
  /**
   * `Option` does not have a value, and is a mandatory option.
   *
   * @param {Option} option
   * @private
   */
  missingMandatoryOptionValue(option) {
    const message = `error: required option '${option.flags}' not specified`;
    this.error(message, { code: "commander.missingMandatoryOptionValue" });
  }
  /**
   * `Option` conflicts with another option.
   *
   * @param {Option} option
   * @param {Option} conflictingOption
   * @private
   */
  _conflictingOption(option, conflictingOption) {
    const findBestOptionFromValue = (option2) => {
      const optionKey = option2.attributeName();
      const optionValue = this.getOptionValue(optionKey);
      const negativeOption = this.options.find(
        (target) => target.negate && optionKey === target.attributeName()
      );
      const positiveOption = this.options.find(
        (target) => !target.negate && optionKey === target.attributeName()
      );
      if (negativeOption && (negativeOption.presetArg === void 0 && optionValue === false || negativeOption.presetArg !== void 0 && optionValue === negativeOption.presetArg)) {
        return negativeOption;
      }
      return positiveOption || option2;
    };
    const getErrorMessage = (option2) => {
      const bestOption = findBestOptionFromValue(option2);
      const optionKey = bestOption.attributeName();
      const source = this.getOptionValueSource(optionKey);
      if (source === "env") {
        return `environment variable '${bestOption.envVar}'`;
      }
      return `option '${bestOption.flags}'`;
    };
    const message = `error: ${getErrorMessage(option)} cannot be used with ${getErrorMessage(conflictingOption)}`;
    this.error(message, { code: "commander.conflictingOption" });
  }
  /**
   * Unknown option `flag`.
   *
   * @param {string} flag
   * @private
   */
  unknownOption(flag2) {
    if (this._allowUnknownOption) return;
    let suggestion = "";
    if (flag2.startsWith("--") && this._showSuggestionAfterError) {
      let candidateFlags = [];
      let command = this;
      do {
        const moreFlags = command.createHelp().visibleOptions(command).filter((option) => option.long).map((option) => option.long);
        candidateFlags = candidateFlags.concat(moreFlags);
        command = command.parent;
      } while (command && !command._enablePositionalOptions);
      suggestion = suggestSimilar(flag2, candidateFlags);
    }
    const message = `error: unknown option '${flag2}'${suggestion}`;
    this.error(message, { code: "commander.unknownOption" });
  }
  /**
   * Excess arguments, more than expected.
   *
   * @param {string[]} receivedArgs
   * @private
   */
  _excessArguments(receivedArgs) {
    if (this._allowExcessArguments) return;
    const expected = this.registeredArguments.length;
    const s = expected === 1 ? "" : "s";
    const received = receivedArgs.length;
    const forSubcommand = this.parent ? ` for '${this.name()}'` : "";
    const details = receivedArgs.join(", ");
    const message = `error: too many arguments${forSubcommand}. Expected ${expected} argument${s} but got ${received}: ${details}.`;
    this.error(message, { code: "commander.excessArguments" });
  }
  /**
   * Unknown command.
   *
   * @private
   */
  unknownCommand() {
    const unknownName = this.args[0];
    let suggestion = "";
    if (this._showSuggestionAfterError) {
      const candidateNames = [];
      this.createHelp().visibleCommands(this).forEach((command) => {
        candidateNames.push(command.name());
        if (command.alias()) candidateNames.push(command.alias());
      });
      suggestion = suggestSimilar(unknownName, candidateNames);
    }
    const message = `error: unknown command '${unknownName}'${suggestion}`;
    this.error(message, { code: "commander.unknownCommand" });
  }
  /**
   * Get or set the program version.
   *
   * This method auto-registers the "-V, --version" option which will print the version number.
   *
   * You can optionally supply the flags and description to override the defaults.
   *
   * @param {string} [str]
   * @param {string} [flags]
   * @param {string} [description]
   * @return {(this | string | undefined)} `this` command for chaining, or version string if no arguments
   */
  version(str, flags, description) {
    if (str === void 0) return this._version;
    this._version = str;
    flags = flags || "-V, --version";
    description = description || "output the version number";
    const versionOption = this.createOption(flags, description);
    this._versionOptionName = versionOption.attributeName();
    this._registerOption(versionOption);
    this.on("option:" + versionOption.name(), () => {
      this._outputConfiguration.writeOut(`${str}
`);
      this._exit(0, "commander.version", str);
    });
    return this;
  }
  /**
   * Set the description.
   *
   * @param {string} [str]
   * @param {object} [argsDescription]
   * @return {(string|Command)}
   */
  description(str, argsDescription) {
    if (str === void 0 && argsDescription === void 0)
      return this._description;
    this._description = str;
    if (argsDescription) {
      this._argsDescription = argsDescription;
    }
    return this;
  }
  /**
   * Set the summary. Used when listed as subcommand of parent.
   *
   * @param {string} [str]
   * @return {(string|Command)}
   */
  summary(str) {
    if (str === void 0) return this._summary;
    this._summary = str;
    return this;
  }
  /**
   * Set an alias for the command.
   *
   * You may call more than once to add multiple aliases. Only the first alias is shown in the auto-generated help.
   *
   * @param {string} [alias]
   * @return {(string|Command)}
   */
  alias(alias) {
    if (alias === void 0) return this._aliases[0];
    let command = this;
    if (this.commands.length !== 0 && this.commands[this.commands.length - 1]._executableHandler) {
      command = this.commands[this.commands.length - 1];
    }
    if (alias === command._name)
      throw new Error("Command alias can't be the same as its name");
    const matchingCommand = this.parent?._findCommand(alias);
    if (matchingCommand) {
      const existingCmd = [matchingCommand.name()].concat(matchingCommand.aliases()).join("|");
      throw new Error(
        `cannot add alias '${alias}' to command '${this.name()}' as already have command '${existingCmd}'`
      );
    }
    command._aliases.push(alias);
    return this;
  }
  /**
   * Set aliases for the command.
   *
   * Only the first alias is shown in the auto-generated help.
   *
   * @param {string[]} [aliases]
   * @return {(string[]|Command)}
   */
  aliases(aliases) {
    if (aliases === void 0) return this._aliases;
    aliases.forEach((alias) => this.alias(alias));
    return this;
  }
  /**
   * Set / get the command usage `str`.
   *
   * @param {string} [str]
   * @return {(string|Command)}
   */
  usage(str) {
    if (str === void 0) {
      if (this._usage) return this._usage;
      const args = this.registeredArguments.map((arg) => {
        return humanReadableArgName(arg);
      });
      return [].concat(
        this.options.length || this._helpOption !== null ? "[options]" : [],
        this.commands.length ? "[command]" : [],
        this.registeredArguments.length ? args : []
      ).join(" ");
    }
    this._usage = str;
    return this;
  }
  /**
   * Get or set the name of the command.
   *
   * @param {string} [str]
   * @return {(string|Command)}
   */
  name(str) {
    if (str === void 0) return this._name;
    this._name = str;
    return this;
  }
  /**
   * Set/get the help group heading for this subcommand in parent command's help.
   *
   * @param {string} [heading]
   * @return {Command | string}
   */
  helpGroup(heading) {
    if (heading === void 0) return this._helpGroupHeading ?? "";
    this._helpGroupHeading = heading;
    return this;
  }
  /**
   * Set/get the default help group heading for subcommands added to this command.
   * (This does not override a group set directly on the subcommand using .helpGroup().)
   *
   * @example
   * program.commandsGroup('Development Commands:');
   * program.command('watch')...
   * program.command('lint')...
   * ...
   *
   * @param {string} [heading]
   * @returns {Command | string}
   */
  commandsGroup(heading) {
    if (heading === void 0) return this._defaultCommandGroup ?? "";
    this._defaultCommandGroup = heading;
    return this;
  }
  /**
   * Set/get the default help group heading for options added to this command.
   * (This does not override a group set directly on the option using .helpGroup().)
   *
   * @example
   * program
   *   .optionsGroup('Development Options:')
   *   .option('-d, --debug', 'output extra debugging')
   *   .option('-p, --profile', 'output profiling information')
   *
   * @param {string} [heading]
   * @returns {Command | string}
   */
  optionsGroup(heading) {
    if (heading === void 0) return this._defaultOptionGroup ?? "";
    this._defaultOptionGroup = heading;
    return this;
  }
  /**
   * @param {Option} option
   * @private
   */
  _initOptionGroup(option) {
    if (this._defaultOptionGroup && !option.helpGroupHeading)
      option.helpGroup(this._defaultOptionGroup);
  }
  /**
   * @param {Command} cmd
   * @private
   */
  _initCommandGroup(cmd) {
    if (this._defaultCommandGroup && !cmd.helpGroup())
      cmd.helpGroup(this._defaultCommandGroup);
  }
  /**
   * Set the name of the command from script filename, such as process.argv[1],
   * or import.meta.filename.
   *
   * (Used internally and public although not documented in README.)
   *
   * @example
   * program.nameFromFilename(import.meta.filename);
   *
   * @param {string} filename
   * @return {Command}
   */
  nameFromFilename(filename) {
    this._name = path.basename(filename, path.extname(filename));
    return this;
  }
  /**
   * Get or set the directory for searching for executable subcommands of this command.
   *
   * @example
   * program.executableDir(import.meta.dirname);
   * // or
   * program.executableDir('subcommands');
   *
   * @param {string} [path]
   * @return {(string|null|Command)}
   */
  executableDir(path2) {
    if (path2 === void 0) return this._executableDir;
    this._executableDir = path2;
    return this;
  }
  /**
   * Return program help documentation.
   *
   * @param {{ error: boolean }} [contextOptions] - pass {error:true} to wrap for stderr instead of stdout
   * @return {string}
   */
  helpInformation(contextOptions) {
    const helper = this.createHelp();
    const context = this._getOutputContext(contextOptions);
    helper.prepareContext({
      error: context.error,
      helpWidth: context.helpWidth,
      outputHasColors: context.hasColors
    });
    const text = helper.formatHelp(this, helper);
    if (context.hasColors) return text;
    return this._outputConfiguration.stripColor(text);
  }
  /**
   * @typedef HelpContext
   * @type {object}
   * @property {boolean} error
   * @property {number} helpWidth
   * @property {boolean} hasColors
   * @property {function} write - includes stripColor if needed
   *
   * @returns {HelpContext}
   * @private
   */
  _getOutputContext(contextOptions) {
    contextOptions = contextOptions || {};
    const error = !!contextOptions.error;
    let baseWrite;
    let hasColors;
    let helpWidth;
    if (error) {
      baseWrite = (str) => this._outputConfiguration.writeErr(str);
      hasColors = this._outputConfiguration.getErrHasColors();
      helpWidth = this._outputConfiguration.getErrHelpWidth();
    } else {
      baseWrite = (str) => this._outputConfiguration.writeOut(str);
      hasColors = this._outputConfiguration.getOutHasColors();
      helpWidth = this._outputConfiguration.getOutHelpWidth();
    }
    const write2 = (str) => {
      if (!hasColors) str = this._outputConfiguration.stripColor(str);
      return baseWrite(str);
    };
    return { error, write: write2, hasColors, helpWidth };
  }
  /**
   * Output help information for this command.
   *
   * Outputs built-in help, and custom text added using `.addHelpText()`.
   *
   * @param {{ error: boolean } | Function} [contextOptions] - pass {error:true} to write to stderr instead of stdout
   */
  outputHelp(contextOptions) {
    let deprecatedCallback;
    if (typeof contextOptions === "function") {
      deprecatedCallback = contextOptions;
      contextOptions = void 0;
    }
    const outputContext = this._getOutputContext(contextOptions);
    const eventContext = {
      error: outputContext.error,
      write: outputContext.write,
      command: this
    };
    this._getCommandAndAncestors().reverse().forEach((command) => command.emit("beforeAllHelp", eventContext));
    this.emit("beforeHelp", eventContext);
    let helpInformation = this.helpInformation({ error: outputContext.error });
    if (deprecatedCallback) {
      helpInformation = deprecatedCallback(helpInformation);
      if (typeof helpInformation !== "string" && !Buffer.isBuffer(helpInformation)) {
        throw new Error("outputHelp callback must return a string or a Buffer");
      }
    }
    outputContext.write(helpInformation);
    if (this._getHelpOption()?.long) {
      this.emit(this._getHelpOption().long);
    }
    this.emit("afterHelp", eventContext);
    this._getCommandAndAncestors().forEach(
      (command) => command.emit("afterAllHelp", eventContext)
    );
  }
  /**
   * You can pass in flags and a description to customise the built-in help option.
   * Pass in false to disable the built-in help option.
   *
   * @example
   * program.helpOption('-?, --help', 'show help'); // customise
   * program.helpOption(false); // disable
   *
   * @param {(string | boolean)} flags
   * @param {string} [description]
   * @return {Command} `this` command for chaining
   */
  helpOption(flags, description) {
    if (typeof flags === "boolean") {
      if (flags) {
        if (this._helpOption === null) this._helpOption = void 0;
        if (this._defaultOptionGroup) {
          this._initOptionGroup(this._getHelpOption());
        }
      } else {
        this._helpOption = null;
      }
      return this;
    }
    this._helpOption = this.createOption(
      flags ?? "-h, --help",
      description ?? "display help for command"
    );
    if (flags || description) this._initOptionGroup(this._helpOption);
    return this;
  }
  /**
   * Lazy create help option.
   * Returns null if has been disabled with .helpOption(false).
   *
   * @returns {(Option | null)} the help option
   * @package
   */
  _getHelpOption() {
    if (this._helpOption === void 0) {
      this.helpOption(void 0, void 0);
    }
    return this._helpOption;
  }
  /**
   * Supply your own option to use for the built-in help option.
   * This is an alternative to using helpOption() to customise the flags and description etc.
   *
   * @param {Option} option
   * @return {Command} `this` command for chaining
   */
  addHelpOption(option) {
    this._helpOption = option;
    this._initOptionGroup(option);
    return this;
  }
  /**
   * Output help information and exit.
   *
   * Outputs built-in help, and custom text added using `.addHelpText()`.
   *
   * @param {{ error: boolean }} [contextOptions] - pass {error:true} to write to stderr instead of stdout
   */
  help(contextOptions) {
    this.outputHelp(contextOptions);
    let exitCode = Number(process2.exitCode ?? 0);
    if (exitCode === 0 && contextOptions && typeof contextOptions !== "function" && contextOptions.error) {
      exitCode = 1;
    }
    this._exit(exitCode, "commander.help", "(outputHelp)");
  }
  /**
   * // Do a little typing to coordinate emit and listener for the help text events.
   * @typedef HelpTextEventContext
   * @type {object}
   * @property {boolean} error
   * @property {Command} command
   * @property {function} write
   */
  /**
   * Add additional text to be displayed with the built-in help.
   *
   * Position is 'before' or 'after' to affect just this command,
   * and 'beforeAll' or 'afterAll' to affect this command and all its subcommands.
   *
   * @param {string} position - before or after built-in help
   * @param {(string | Function)} text - string to add, or a function returning a string
   * @return {Command} `this` command for chaining
   */
  addHelpText(position, text) {
    const allowedValues = ["beforeAll", "before", "after", "afterAll"];
    if (!allowedValues.includes(position)) {
      throw new Error(`Unexpected value for position to addHelpText.
Expecting one of '${allowedValues.join("', '")}'`);
    }
    const helpEvent = `${position}Help`;
    this.on(helpEvent, (context) => {
      let helpStr;
      if (typeof text === "function") {
        helpStr = text({ error: context.error, command: context.command });
      } else {
        helpStr = text;
      }
      if (helpStr) {
        context.write(`${helpStr}
`);
      }
    });
    return this;
  }
  /**
   * Output help information if help flags specified
   *
   * @param {Array} args - array of options to search for help flags
   * @private
   */
  _outputHelpIfRequested(args) {
    const helpOption = this._getHelpOption();
    const helpRequested = helpOption && args.find((arg) => helpOption.is(arg));
    if (helpRequested) {
      this.outputHelp();
      this._exit(0, "commander.helpDisplayed", "(outputHelp)");
    }
  }
};
function incrementNodeInspectorPort(args) {
  return args.map((arg) => {
    if (!arg.startsWith("--inspect")) {
      return arg;
    }
    let debugOption;
    let debugHost = "127.0.0.1";
    let debugPort = "9229";
    let match;
    if ((match = arg.match(/^(--inspect(-brk|-wait)?)$/)) !== null) {
      debugOption = match[1];
    } else if ((match = arg.match(
      /^(--inspect(-brk|-port|-wait)?)=(\[[^\]]+\]|[^:]+)$/
    )) !== null) {
      debugOption = match[1];
      if (/^\d+$/.test(match[3])) {
        debugPort = match[3];
      } else {
        debugHost = match[3];
      }
    } else if ((match = arg.match(
      /^(--inspect(-brk|-port|-wait)?)=(\[[^\]]+\]|[^:]+):(\d+)$/
    )) !== null) {
      debugOption = match[1];
      debugHost = match[3];
      debugPort = match[4];
    }
    if (debugOption && debugPort !== "0") {
      return `${debugOption}=${debugHost}:${parseInt(debugPort) + 1}`;
    }
    return arg;
  });
}
function useColor() {
  if (process2.env.NO_COLOR || process2.env.FORCE_COLOR === "0" || process2.env.FORCE_COLOR === "false")
    return false;
  if (process2.env.FORCE_COLOR || process2.env.CLICOLOR_FORCE !== void 0)
    return true;
  return void 0;
}

// node_modules/novitora/node_modules/commander/index.js
var program = new Command();

// node_modules/novitora/dist/completion.js
import { createHash, randomBytes as randomBytes2 } from "node:crypto";
import { mkdir as mkdir2, readFile, rename as rename2, rm as rm2, stat as stat2, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { extname, join as join2 } from "node:path";

// node_modules/novitora/dist/webhooks/events.js
import { randomInt } from "node:crypto";
var EVENTS = ["job.succeeded", "job.failed", "job.canceled", "batch.finished", "batch.canceled"];
var TEST_EVENT = "webhook.test";
var DAY_MS = 24 * 60 * 60 * 1e3;
var eventOf = (kind, ended) => ({
  id: `evt_${ended.id.slice(ended.id.indexOf("_") + 1)}`,
  type: `${kind}.${ended.status}`,
  timestamp: ended.finished_at,
  data: ended
});
var SIGNS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
var newId = (kind) => `${kind}_${Array.from({ length: 18 }, () => SIGNS[randomInt(SIGNS.length)]).join("")}`;
var LINK = "https://novitora.com/samples/offer.pdf";
var SIZE = 36928;
var sampleEvent = (type2, { code: code2, isLate, now: now2 }) => {
  const end = now2 - (isLate ? DAY_MS + 6e4 : 0);
  const time = (seconds2) => `${new Date(end + seconds2 * 1e3).toISOString().slice(0, 19)}Z`;
  const [kind, word] = type2 === TEST_EVENT ? ["job", "succeeded"] : type2.split(".");
  const id = newId(kind);
  const link2 = isLate ? null : LINK;
  const common = {
    id,
    tool: "convert",
    status: word,
    reference: "order-1042",
    flow: null,
    test: true,
    created_at: time(-4),
    started_at: time(-3),
    finished_at: time(0),
    expires_at: time(DAY_MS / 1e3)
  };
  const event = (data) => ({
    id: `evt_${id.slice(id.indexOf("_") + 1)}`,
    type: type2,
    timestamp: common.finished_at,
    data
  });
  if (kind === "batch") {
    const done = word === "finished" ? 2 : 1;
    return event({
      ...common,
      counts: { total: 2, queued: 0, running: 0, succeeded: done, failed: 0, canceled: 2 - done },
      failures: [],
      download_url: word === "finished" ? link2 : null,
      credits: 0
    });
  }
  const file = (name, content_type, more) => ({
    id: newId("file"),
    name,
    content_type,
    size: 48213,
    status: isLate ? "deleted" : "ready",
    label: null,
    page: null,
    url: null,
    upload: null,
    error: null,
    created_at: common.created_at,
    expires_at: common.expires_at,
    ...more
  });
  const works = word === "succeeded";
  const why = word === "canceled" ? "job_canceled" : code2;
  const docx = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
  return event({
    ...common,
    progress: works ? 100 : null,
    options: { to: "pdf" },
    inputs: [file("offer.docx", docx, {})],
    input_count: 1,
    input_jobs: [],
    outputs: works ? [file("offer.pdf", "application/pdf", { size: SIZE, url: link2, created_at: common.finished_at })] : [],
    output_count: works ? 1 : 0,
    download_url: works ? link2 : null,
    data: null,
    error: works ? null : {
      code: why,
      message: word === "canceled" ? "The job was canceled." : `This is a sample of a job that failed: ${why}.`,
      param: null,
      retryable: false,
      docs_url: `https://novitora.com/docs/api/errors/${why}`,
      request_id: newId("req")
    },
    warnings: [],
    credits: 0,
    run_seconds: works ? 2.8 : null,
    batch_id: null,
    batch_index: null,
    delivery: null
  });
};

// node_modules/novitora/dist/completion.js
var DAY_MS2 = 24 * 60 * 6e4;
var PATIENCE_MS2 = 3e3;
var cacheFolder = (env3) => {
  if (env3.XDG_CACHE_HOME)
    return join2(env3.XDG_CACHE_HOME, "novitora");
  const home = env3.HOME || homedir();
  if (process.platform === "win32")
    return join2(env3.LOCALAPPDATA || join2(home, "AppData", "Local"), "novitora", "cache");
  return process.platform === "darwin" ? join2(home, "Library", "Caches", "novitora") : join2(home, ".cache", "novitora");
};
var namesOf = (client, env3, signal) => {
  const options = { retries: false, signal };
  const kept = async (name, fetch2) => {
    const place = createHash("sha256").update(`${client.baseURL} ${name}`).digest("hex").slice(0, 32);
    const path2 = join2(cacheFolder(env3), `${place}.json`);
    const read2 = async () => JSON.parse(await readFile(path2, "utf8"));
    const age = await stat2(path2).then(({ mtimeMs }) => Date.now() - mtimeMs, () => Number.POSITIVE_INFINITY);
    if (Math.abs(age) < DAY_MS2) {
      try {
        return await read2();
      } catch {
      }
    }
    let fresh;
    try {
      fresh = await fetch2();
    } catch {
      return read2().catch(() => void 0);
    }
    const partial = `${path2}.${randomBytes2(6).toString("hex")}`;
    try {
      await mkdir2(cacheFolder(env3), { recursive: true });
      await writeFile(partial, JSON.stringify(fresh));
      await rename2(partial, path2);
    } catch {
      await rm2(partial, { force: true }).catch(() => {
      });
    }
    return fresh;
  };
  const all = async (pages) => {
    const found = [];
    for await (const one of pages)
      found.push(one);
    return found;
  };
  return {
    tools: async () => await kept("tools", () => all(client.tools.list({}, options))) ?? [],
    formats: async () => await kept("formats", () => all(client.formats.list({}, options))) ?? [],
    tool: (name) => kept(`tool ${name}`, () => client.tools.get(name, {}, options))
  };
};
var flagOf = (command, word) => command.options.find(({ long, short }) => long === word || short === word);
var takesValue = (option) => option?.required === true || option?.optional === true;
var nameOf = (option) => option.long?.replace(/^--/, "") ?? "";
var readLine = (program2, words) => {
  const line = { command: program2, plain: [], given: /* @__PURE__ */ new Map(), open: void 0, isPlain: false };
  for (const word of words) {
    if (line.open) {
      line.given.set(nameOf(line.open), word);
      line.open = void 0;
    } else if (line.isPlain)
      line.plain.push(word);
    else if (word === "--")
      line.isPlain = true;
    else if (word.startsWith("-") && word !== "-") {
      const [flag2 = "", value] = word.split(/=(.*)/s);
      const option = flagOf(line.command, flag2);
      if (!takesValue(option))
        continue;
      if (value === void 0)
        line.open = option;
      else
        line.given.set(nameOf(option), value);
    } else {
      const next = line.plain.length === 0 && line.command.commands.find((one) => one.name() === word);
      if (next)
        line.command = next;
      else
        line.plain.push(word);
    }
  }
  return line;
};
var toolOn = ({ command, plain }) => {
  if (command.name() === "convert")
    return "convert";
  return command.registeredArguments[0]?.name() === "tool" ? plain[0] : void 0;
};
var optionsOf = (tool2) => {
  const files = new Set(tool2.file_fields.map(({ name }) => name));
  return [tool2.input_schema, tool2.settings_schema].flatMap(({ properties = {} }) => Object.entries(properties)).filter(([name]) => !files.has(name));
};
var pairs = async (names, line, word) => {
  const tool2 = await names.tool(toolOn(line) ?? "");
  if (!tool2)
    return [];
  const [name = "", value] = word.split(/=(.*)/s);
  const options = optionsOf(tool2);
  if (value === void 0)
    return options.map(([one, { description }]) => [`${one}=`, description]);
  const field = options.find(([one]) => one === name)?.[1];
  const values = field?.enum ?? field?.["x-extensible-enum"] ?? (field?.type === "boolean" ? ["true", "false"] : []);
  return values.map((one) => [`${name}=${one}`]);
};
var formats = async (names, line, isTarget) => {
  const all = await names.formats();
  if (!isTarget)
    return all.map(({ name }) => [name]);
  const files = line.command.name() === "convert" ? line.plain : line.plain.slice(1);
  const from = line.given.get("from") ?? extname(files[0] ?? "").slice(1);
  const known = all.find(({ name }) => name === from.toLowerCase().replace(/^\./, ""));
  return [...new Set(known ? known.converts_to : all.flatMap(({ converts_to }) => converts_to))].map((one) => [one]);
};
var toolNames = async (names) => (await names.tools()).map(({ name, title }) => [name, title]);
var valuesOf = async (names, line, option, word) => {
  switch (nameOf(option)) {
    case "to":
      return option.flags.includes("<format>") ? formats(names, line, true) : [];
    case "from":
      return formats(names, line, false);
    case "tool":
      return toolNames(names);
    case "option":
      return pairs(names, line, word);
    case "option-env":
      return word.includes("=") ? [] : pairs(names, line, word);
    case "file": {
      if (word.includes("="))
        return void 0;
      const [, ...beside] = (await names.tool(toolOn(line) ?? ""))?.file_fields ?? [];
      return beside.filter(({ name }) => name !== "files").map(({ name }) => [`${name}=`]);
    }
    case "events":
      return EVENTS.map((one) => [one]);
    case "out":
      return void 0;
    default:
      return option.argChoices?.map((one) => [one]) ?? [];
  }
};
var offersFor = async (program2, names, before, word) => {
  const line = readLine(program2, before);
  if (line.open)
    return valuesOf(names, line, line.open, word);
  const { command, plain, isPlain } = line;
  if (!isPlain && word.startsWith("-")) {
    const [, flag2 = "", value] = word.match(/^(--[^=]+)=(.*)$/s) ?? [];
    const option = flagOf(command, flag2);
    if (value !== void 0 && takesValue(option))
      return (await valuesOf(names, line, option, value))?.map(([one, about2]) => [`${flag2}=${one}`, about2]);
    return [
      ...command.options.filter(({ hidden }) => !hidden).map(({ long, description }) => [long ?? "", description]),
      ["--help", "show how it is used"]
    ];
  }
  if (command.commands.length > 0 && plain.length === 0)
    return command.commands.map((one) => [one.name(), one.description()]);
  const wanted = command.registeredArguments;
  const argument = wanted[plain.length] ?? wanted.find(({ variadic }) => variadic);
  if (argument?.name() === "tool")
    return toolNames(names);
  if (argument?.name() === "type")
    return [...EVENTS, TEST_EVENT].map((one) => [one]);
  return argument?.variadic ? void 0 : argument?.argChoices?.map((one) => [one]) ?? [];
};
var joined = (words) => {
  const whole = [];
  words.forEach((word, at2) => {
    const isValue = words[at2 - 1] === "=" && at2 > 1;
    if (whole.length > 0 && (word === "=" || isValue))
      whole.push(`${whole.pop()}${word}`);
    else
      whole.push(word);
  });
  return whole;
};
var complete = async (program2, [shell = "", ...rest], client, env3, signal) => {
  const isBash = shell === "bash";
  const given = rest[0] === "--" ? rest.slice(1) : rest;
  const words = isBash ? joined(given) : given;
  const word = (words.pop() ?? "").trim();
  const patience = AbortSignal.any([signal, AbortSignal.timeout(PATIENCE_MS2)]);
  const offers = await offersFor(program2, namesOf(client, env3, patience), words, word);
  if (!offers) {
    const isField = ["-F", "--file"].includes(words.at(-1) ?? "");
    const [before = ""] = word.match(isField ? /^\w+=/ : /^(--file=\w+=|--[\w-]+=)/) ?? [];
    return ["zsh", "fish"].includes(shell) ? `files
${before}
` : "files\n";
  }
  const cut = isBash ? word.lastIndexOf("=") + 1 : 0;
  const lines = offers.filter(([one]) => one.startsWith(word) && /^[\w.=-]+$/.test(one)).map(([one, about2 = ""]) => {
    const [first = ""] = about2.replace(/[\p{Cc}`$\\]/gu, " ").split(/(?<=[.:]) /);
    return `${one.slice(cut)}	${first.length > 80 ? `${first.slice(0, 79)}…` : first}
`;
  });
  return `words
${lines.join("")}`;
};
var BASH = `# novitora: what the Tab key offers in bash. Load it with: source <(novitora completion bash)
_novitora() {
  local line kind=""
  COMPREPLY=()
  while IFS= read -r line; do
    if [ -z "$kind" ]; then kind="$line"; else COMPREPLY+=("\${line%%$'\\t'*}"); fi
  done < <(novitora __complete bash -- "\${COMP_WORDS[@]:1:COMP_CWORD}" 2>/dev/null)
  if [ "$kind" = files ]; then
    # Nothing is offered from here: bash completes the path itself, and puts a backslash before what is special in it.
    compopt -o default 2>/dev/null
  elif [ "\${#COMPREPLY[@]}" -gt 0 ] && [[ "\${COMPREPLY[0]}" == *= ]]; then
    compopt -o nospace 2>/dev/null
  fi
  return 0
}
# The bash of macOS has no compopt, so there a path is offered wherever nothing else fits.
if type compopt >/dev/null 2>&1; then
  complete -F _novitora novitora
else
  complete -o default -F _novitora novitora
fi
`;
var ZSH = `#compdef novitora
# novitora: what the Tab key offers in zsh. Load it behind compinit with: source <(novitora completion zsh)
_novitora() {
  local line word
  local -a lines open closed about_open about_closed
  lines=("\${(@f)$(novitora __complete zsh -- "\${(@)words[2,CURRENT]}" 2>/dev/null)}")
  if [[ "$lines[1]" == files ]]; then
    [[ -n "$lines[2]" ]] && compset -p \${#lines[2]}
    _files
    return
  fi
  for line in "\${(@)lines[2,-1]}"; do
    word="\${line%%$'\\t'*}"
    [[ -n "$word" ]] || continue
    if [[ "$word" == *= ]]; then
      open+=("$word"); about_open+=("$word  \${line#*$'\\t'}")
    else
      closed+=("$word"); about_closed+=("$word  \${line#*$'\\t'}")
    fi
  done
  (( $#open )) && compadd -S '' -l -d about_open -a open
  (( $#closed )) && compadd -l -d about_closed -a closed
  (( $#open + $#closed ))
}
if [[ "$funcstack[1]" == _novitora ]]; then _novitora "$@"; else compdef _novitora novitora; fi
`;
var FISH = `# novitora: what the Tab key offers in fish. Load it with: novitora completion fish | source
function __novitora_complete
  set -l words (commandline -opc)
  set -l word (commandline -ct)
  set -l lines (novitora __complete fish -- $words[2..-1] "$word" 2>/dev/null)
  if test "$lines[1]" = files
    set -l before "$lines[2]"
    set -l start (math (string length -- "$before") + 1)
    for path in (__fish_complete_path (string sub -s $start -- "$word"))
      printf '%s%s\\n' "$before" $path
    end
  else
    printf '%s\\n' $lines[2..-1]
  end
end
complete -c novitora -f -a '(__novitora_complete)'
`;
var POWERSHELL = `# novitora: what the Tab key offers in PowerShell.
# Load it with: novitora completion powershell | Out-String | Invoke-Expression
Register-ArgumentCompleter -Native -CommandName novitora -ScriptBlock {
  param($word, $line, $cursor)
  $words = @($line.CommandElements | Select-Object -Skip 1 |
    Where-Object { $_.Extent.EndOffset -lt $cursor } | ForEach-Object { $_.Extent.Text.Trim('"', "'") })
  $words += if ($word) { "$word" } else { ' ' }
  $lines = @(novitora __complete powershell '--' @words 2>$null)
  if ($lines.Count -lt 2 -or $lines[0] -eq 'files') { return }
  $lines | Select-Object -Skip 1 | ForEach-Object {
    $text, $about = $_ -split "\`t", 2
    if (-not $about) { $about = $text }
    [System.Management.Automation.CompletionResult]::new($text, $text, 'ParameterValue', $about)
  }
}
`;
var SCRIPTS = { bash: BASH, zsh: ZSH, fish: FISH, powershell: POWERSHELL };

// node_modules/novitora/dist/doctor.js
import { randomBytes as randomBytes3 } from "node:crypto";
import { open as open2, rm as rm3, statfs } from "node:fs/promises";
import { release, type } from "node:os";
import { join as join3, sep as sep2 } from "node:path";
import { fileURLToPath as fileURLToPath2 } from "node:url";

// node_modules/novitora/dist/version.js
var VERSION2 = "1.3.1";

// node_modules/novitora/dist/doctor.js
var OURS = "https://api.novitora.com";
var OTHERS = [
  { name: "uploads", host: "upload.novitora.com", without: "Without it no big file can be sent." },
  { name: "results", host: "novitorafiles.com", without: "Without it no result can be saved." }
];
var KEY_ENV = "NOVITORA_API_KEY";
var KEYS_PAGE = "novitora.com/account/api-keys";
var PATIENCE_MS3 = 1e4;
var MOST_OFF_MS = 6e4;
var ok = (name, message) => ({ name, status: "ok", message, hint: null });
var warn = (name, message, hint = null) => ({
  name,
  status: "warn",
  message,
  hint
});
var fail = (name, message, hint = null) => ({
  name,
  status: "fail",
  message,
  hint
});
var ask = async (client, url, signal) => {
  const began = Date.now();
  try {
    const thing = { id: "file_doctor", name: "doctor", size: null, url };
    const { stream, contentType } = await client.download(thing, { retries: false, timeout: PATIENCE_MS3, signal });
    stream.cancel().catch(() => {
    });
    return { isOurs: false, status: 200, isApi: /json/i.test(contentType ?? "") };
  } catch (error) {
    if (!(error instanceof APIError))
      return { isOurs: false, error };
    const theirs = Date.parse(error.headers.get("date") ?? "");
    const { status } = error;
    if (status === 407 || status >= 500)
      return { isOurs: false, status };
    const kind = error.headers.get("content-type") ?? "";
    const isApi = /json/i.test(kind) || status === 401 && !/html/i.test(kind);
    if (error.code === void 0)
      return { isOurs: false, status, isApi };
    return { isOurs: true, ...Number.isNaN(theirs) ? {} : { ahead: (began + Date.now()) / 2 - theirs } };
  }
};
var NO_NAME = ["ENOTFOUND", "EAI_AGAIN"];
var NO_WAY = [...NO_NAME, "ENETUNREACH", "ENETDOWN", "EHOSTUNREACH", "EADDRNOTAVAIL"];
var causeOf = (answer) => {
  if (answer.isOurs)
    return {};
  const cause = answer.error?.cause ?? {};
  const { code: code2, statusCode, hostname, port, errors = [] } = cause;
  const one = errors.find((inner) => !NO_WAY.includes(inner.code ?? "")) ?? errors[0];
  return { code: code2 || one?.code, statusCode, hostname, port: port ?? one?.port };
};
var WRONG_TIME = ["CERT_HAS_EXPIRED", "CERT_NOT_YET_VALID"];
var UNKNOWN_SIGNER2 = /^(UNABLE_TO_(GET_ISSUER|VERIFY)|(DEPTH_ZERO_)?SELF_SIGNED|CERT_UNTRUSTED)/;
var proxyFor = (url, env3) => {
  const name = url.startsWith("https:") ? "https_proxy" : "http_proxy";
  const variable = [name, name.toUpperCase()].find((one) => env3[one]);
  if (!variable)
    return void 0;
  const address = env3[variable];
  return { variable, ...URL.canParse(address) ? { url: new URL(address) } : {} };
};
var proxyFault = (answers, url, env3) => {
  const proxy = proxyFor(url, env3);
  if (!proxy)
    return void 0;
  const { variable, url: address } = proxy;
  const isPast = /\*|novitora/i.test(env3.no_proxy || env3.NO_PROXY || "");
  const isSilent = (one) => !one.isOurs && one.error instanceof APITimeoutError;
  if (answers.length > 1 && !isPast && answers.every(isSilent))
    return fail("proxy", `the one in ${variable} does not answer`, `Correct the address in ${variable}, or clear the variable when this network needs no proxy.`);
  const port = Number(address?.port || (address?.protocol === "https:" ? 443 : 80));
  for (const answer of answers) {
    if (answer.isOurs)
      continue;
    const { code: code2 = "", statusCode, hostname, port: tried } = causeOf(answer);
    if (statusCode === 407 || answer.status === 407)
      return fail("proxy", `the one in ${variable} wants a name and a password (407)`, `Write them into ${variable} before its address, as name:password@. In a password %2F stands for / and %40 for @.`);
    const isItself = address && hostname === address.hostname && NO_NAME.includes(code2) || tried === port && /^E(CONN|HOST|NET|TIMEDOUT)/.test(code2);
    const isUnreadable = answer.error instanceof NovitoraError && answer.error.name === "NovitoraError";
    if (isItself || isUnreadable)
      return fail("proxy", `the one in ${variable} ${isUnreadable ? "has an address that cannot be used" : `cannot be reached (${code2})`}`, `Correct the address in ${variable}, or clear the variable when this network needs no proxy.`);
  }
  return void 0;
};
var reasonOf2 = (answer) => {
  const { code: code2 = "", statusCode } = causeOf(answer);
  if (statusCode !== void 0)
    return { message: `the proxy refuses it (${statusCode})` };
  if (answer.error instanceof APITimeoutError)
    return { message: `no answer within ${PATIENCE_MS3 / 1e3} seconds` };
  if (answer.status !== void 0 && answer.status >= 500)
    return {
      message: `it answers with ${answer.status}`,
      hint: "That passes by itself as a rule. Try again in a few minutes."
    };
  if (answer.status !== void 0)
    return {
      message: `something else answers in its place (${answer.status})`,
      hint: "Is this a network that wants you to sign in first? Open a web page to see. Else a filter stands between."
    };
  if (WRONG_TIME.includes(code2))
    return { message: `its certificate is not good at the time of this computer (${code2})` };
  if (UNKNOWN_SIGNER2.test(code2))
    return {
      message: `nobody that this computer knows has signed its certificate (${code2})`,
      hint: "Does a proxy open the traffic? Then NODE_EXTRA_CA_CERTS has to name the file with your company's certificate."
    };
  if (NO_NAME.includes(code2))
    return { message: `this network does not know its name (${code2})` };
  return { message: `the connection fails${code2 ? ` (${code2})` : ""}` };
};
var shownKey = (key) => {
  const [, start, rest = ""] = key.match(/^(nvt_[a-z0-9]{1,8}_[a-z0-9]{1,8}_)(.+)$/i) ?? [];
  return start && /^[\w-]{16,}$/.test(rest) ? `${start}…${rest.slice(-4)}` : start && `${start}…`;
};
var checkKey = async (given, makeClient, { first, isOurs, signal }) => {
  const notAsked = warn("credits", "not known without a key that works");
  const isNew = `Make a new one at ${KEYS_PAGE}, and set it as ${KEY_ENV}.`;
  const key = given?.trim();
  if (!key)
    return [
      fail("key", `there is none: ${KEY_ENV} is not set`, `Make one at ${KEYS_PAGE}, and set it as ${KEY_ENV}.`),
      notAsked
    ];
  const shown = shownKey(key);
  const about2 = `${shown ? `${shown} from` : "the one in"} ${KEY_ENV}`;
  if (/^["'“‘]|["'”’]$/.test(key))
    return [fail("key", `${about2} has quotation marks around it`, "Set the variable without them."), notAsked];
  if (/^bearer\b/i.test(key))
    return [fail("key", `${about2} begins with the word Bearer`, "Set the variable to the key alone."), notAsked];
  let client;
  try {
    client = makeClient();
  } catch {
    const isOwn = /^nvt_[a-z0-9]+_self_[\w-]+$/.test(key);
    return isOwn ? [
      fail("key", `${about2} belongs to an API in your own network`, "Set NOVITORA_BASE_URL to its address."),
      notAsked
    ] : [
      fail("key", `${about2} has a space or another character that no key has`, `Copy it once more. ${isNew}`),
      notAsked
    ];
  }
  const isReached = first?.isOurs === true || !isOurs && first?.isOurs === false && first.isApi === true;
  if (!isReached)
    return [warn("key", `${about2}, not tried: the API cannot be reached`), notAsked];
  try {
    const { test, credits } = await client.account.get({ retries: false, timeout: PATIENCE_MS3, signal });
    const { available } = credits;
    return [
      ok("key", `${about2}, a ${test ? "test" : "live"} key that works`),
      available === null ? ok("credits", test ? "a test key needs none" : "nothing can run out") : available > 0 ? ok("credits", available.toLocaleString("en")) : fail("credits", "none are left", "Buy some at novitora.com/pricing, or use a test key with our sample files.")
    ];
  } catch (error) {
    if (!(error instanceof APIError) || error.status >= 500)
      return [warn("key", `${about2}, not tried: its question got no answer. Try again`), notAsked];
    const { status } = error;
    if (status !== 401) {
      const code2 = isOurs && /^[a-z_]{1,60}$/.test(error.code ?? "") ? `${error.code}, ${status}` : status;
      return [fail("key", `${about2} is refused for now (${code2})`, `Look at the key at ${KEYS_PAGE}.`), notAsked];
    }
    if (!shown)
      return [fail("key", `${about2} is no key of this API: those begin with nvt_live_ or nvt_test_`, isNew), notAsked];
    return [
      fail("key", `${about2} is not valid: copied in part, deleted, or its time is over`, `Copy it whole. ${isNew}`),
      notAsked
    ];
  }
};
var numbersOf = (version) => (version.match(/^\d+\.\d+\.\d+/)?.[0] ?? "0.0.0").split(".").map(Number);
var isNewer = (one, other) => {
  const [a, b] = [numbersOf(one), numbersOf(other)];
  const at2 = a.findIndex((number, place) => number !== b[place]);
  return at2 >= 0 && a[at2] > b[at2];
};
var installLine = (cwd) => {
  const here = fileURLToPath2(import.meta.url);
  if (here.includes(`${sep2}_npx${sep2}`))
    return "npx novitora@latest";
  return `npm install ${here.startsWith(join3(cwd, "node_modules", sep2)) ? "" : "--global "}novitora@latest`;
};
var checkVersion = async (client, { env: env3, cwd, signal }) => {
  const registry = env3.npm_config_registry || env3.NPM_CONFIG_REGISTRY || "https://registry.npmjs.org";
  try {
    const url = `${registry.replace(/\/+$/, "")}/novitora/latest`;
    const thing = { id: "file_doctor", name: "latest", size: null, url };
    const limit = AbortSignal.any([signal, AbortSignal.timeout(PATIENCE_MS3)]);
    const answer = await client.download(thing, { retries: false, timeout: PATIENCE_MS3, signal: limit });
    const newest = String(JSON.parse(await answer.text()).version);
    if (!/^\d+\.\d+\.\d+$/.test(newest))
      throw new Error("This is no version.");
    if (isNewer(newest, VERSION2))
      return warn("version", `${VERSION2}, and ${newest} is out`, `Install it with: ${installLine(cwd)}`);
    return ok("version", `${VERSION2}, the newest`);
  } catch {
    return warn("version", `${VERSION2}. npm did not say whether there is a newer one`);
  }
};
var checkClock = (answers) => {
  if (answers.some((one) => WRONG_TIME.includes(causeOf(one).code ?? "")))
    return fail("clock", `this computer says ${(/* @__PURE__ */ new Date()).toISOString().slice(0, 16)} UTC, and no certificate is good then`, "Set the clock of this computer, best by itself from the internet.");
  const ahead = answers.flatMap((one) => one.isOurs && one.ahead !== void 0 ? [one.ahead] : [])[0];
  if (ahead === void 0)
    return warn("clock", "not compared, because no answer of ours told the time");
  const off = Math.abs(ahead);
  if (off <= MOST_OFF_MS)
    return ok("clock", "right");
  const minutes = Math.round(off / 6e4);
  const [count, unit] = minutes < 120 ? [minutes, "minute"] : minutes < 2880 ? [Math.round(minutes / 60), "hour"] : [Math.round(minutes / 1440), "day"];
  return fail("clock", `${count} ${unit}${count === 1 ? "" : "s"} ${ahead > 0 ? "ahead" : "behind"}`, "Set the clock of this computer, best by itself from the internet. Webhooks and earlier results are checked by it.");
};
var checkFolder = async (cwd) => {
  const path2 = join3(cwd, `.novitora-doctor-${randomBytes3(6).toString("hex")}`);
  try {
    const file = await open2(path2, "wx");
    try {
      await file.writeFile(Buffer.alloc(256 * 1024));
      await file.sync();
    } finally {
      await file.close();
      await rm3(path2, { force: true });
    }
    const free = await statfs(cwd).then(({ bavail, bsize }) => bavail * bsize, () => void 0);
    const size = free === void 0 ? "" : `, ${free >= 1e9 ? `${Math.floor(free / 1e9)} GB` : `${Math.floor(free / 1e6)} MB`} free`;
    return ok("folder", `files can be saved in this one${size}`);
  } catch (error) {
    const { code: code2 = "" } = error;
    if (["ENOSPC", "EDQUOT"].includes(code2))
      return fail("folder", `the disk is full (${code2})`, "Make room on it, or let the results go elsewhere with --out.");
    return fail("folder", `nothing can be saved in this one (${code2})`, "Go to a folder of your own, or name one with --out.");
  }
};
var examine = async ({ env: env3, cwd, signal, client: more }) => {
  const options = { userAgent: `novitora-cli/${VERSION2}`, ...more };
  const asker = new Novitora({ apiKey: null, baseURL: OURS, ...options });
  let base;
  try {
    base = new Novitora({ apiKey: null, baseURL: env3.NOVITORA_BASE_URL || OURS, ...options }).baseURL;
  } catch {
  }
  const isOurs = base === OURS;
  const [checkedVersion, folder, ...answers] = await Promise.all([
    checkVersion(asker, { env: env3, cwd, signal }),
    checkFolder(cwd),
    ...base ? [ask(asker, `${base}/v1/account`, signal)] : [],
    ...isOurs ? OTHERS.map(({ host }) => ask(asker, `https://${host}/doctor`, signal)) : []
  ]);
  const first = answers[0];
  const makeClient = () => new Novitora({ apiKey: env3[KEY_ENV] ?? "", baseURL: base ?? OURS, ...options });
  const [key, credits] = base ? await checkKey(env3[KEY_ENV], makeClient, { first, isOurs, signal }) : [
    warn("key", "not tried, because there is no address to ask"),
    warn("credits", "not known without a key that works")
  ];
  signal.throwIfAborted();
  const used2 = ["HTTPS_PROXY", "HTTP_PROXY"].flatMap((name) => [name, name.toLowerCase()]).filter((name) => env3[name]);
  const broken = base ? proxyFault(answers, base, env3) : void 0;
  const proxy = broken ?? ok("proxy", used2.length > 0 ? `set by ${used2.join(" and ")}` : "none is set");
  const isOffline = !broken && answers.length > 1 && answers.every((one) => NO_WAY.includes(causeOf(one).code ?? ""));
  const places = [
    {
      name: "api",
      host: isOurs ? "api.novitora.com" : "the address in NOVITORA_BASE_URL",
      without: "Without it nothing works."
    },
    ...OTHERS
  ];
  const addresses = answers.map((answer, at2) => {
    const { name, host, without } = places[at2];
    if (answer.isOurs || at2 === 0 && key.status === "ok")
      return ok(name, `${host} answers`);
    if (broken)
      return fail(name, `${host} is not reached: see proxy`);
    if (isOffline) {
      const { code: code2 } = causeOf(answer);
      return at2 === 0 ? fail(name, `${host} is not reached: no network (${code2})`, "Connect this computer to the internet. A container or a build can have none by its settings.") : fail(name, `${host} is not reached: no network (${code2})`);
    }
    const { message, hint } = reasonOf2(answer);
    const ask2 = isOurs ? `Ask whoever runs the network to let ${host} through.` : "Is the address right, and is its server up?";
    return fail(name, `${host}: ${message}`, `${hint ?? ask2} ${without}`);
  });
  if (!base)
    addresses.push(fail("api", "NOVITORA_BASE_URL is no whole address", "It has to be whole, with https at its beginning, and hold no name, password or question mark. Clear it to use ours."));
  const checks = [
    checkedVersion,
    ok("node", process.version),
    ok("system", `${type()} ${release()}, ${process.arch}`),
    key,
    credits,
    proxy,
    checkClock(answers),
    ...addresses,
    folder
  ];
  return { version: VERSION2, ok: checks.every(({ status }) => status !== "fail"), checks };
};
var linesOf = ({ checks }) => {
  const width = Math.max(...checks.map(({ name }) => name.length));
  return checks.map(({ name, status, message, hint }) => {
    const line = `${status.padEnd(4)}  ${name.padEnd(width)}  ${message}
`;
    return hint ? `${line}${" ".repeat(width + 8)}${hint}
` : line;
  }).join("");
};

// node_modules/novitora/dist/inputs.js
import { createHash as createHash2 } from "node:crypto";
import { createReadStream } from "node:fs";
import { stat as stat4 } from "node:fs/promises";
import { basename as basename3, dirname as dirname3, extname as extname2, join as join4, resolve as resolve4, sep as sep4 } from "node:path";

// node_modules/novitora/node_modules/tinyglobby/dist/index.mjs
import { readdir, readdirSync, realpath, realpathSync, stat as stat3, statSync } from "fs";
import { isAbsolute, posix, resolve as resolve3 } from "path";
import { fileURLToPath as fileURLToPath3 } from "url";

// node_modules/novitora/node_modules/fdir/dist/index.mjs
import { createRequire } from "module";
import { basename as basename2, dirname as dirname2, normalize, relative, resolve as resolve2, sep as sep3 } from "path";
import * as nativeFs from "fs";
var __require = /* @__PURE__ */ createRequire(import.meta.url);
function cleanPath(path2) {
  let normalized = normalize(path2);
  if (normalized.length > 1 && normalized[normalized.length - 1] === sep3) normalized = normalized.substring(0, normalized.length - 1);
  return normalized;
}
var SLASHES_REGEX = /[\\/]/g;
function convertSlashes(path2, separator) {
  return path2.replace(SLASHES_REGEX, separator);
}
var WINDOWS_ROOT_DIR_REGEX = /^[a-z]:[\\/]$/i;
function isRootDirectory(path2) {
  return path2 === "/" || WINDOWS_ROOT_DIR_REGEX.test(path2);
}
function normalizePath(path2, options) {
  const { resolvePaths, normalizePath: normalizePath$1, pathSeparator } = options;
  const pathNeedsCleaning = process.platform === "win32" && path2.includes("/") || path2.startsWith(".");
  if (resolvePaths) path2 = resolve2(path2);
  if (normalizePath$1 || pathNeedsCleaning) path2 = cleanPath(path2);
  if (path2 === ".") return "";
  const needsSeperator = path2[path2.length - 1] !== pathSeparator;
  return convertSlashes(needsSeperator ? path2 + pathSeparator : path2, pathSeparator);
}
function joinPathWithBasePath(filename, directoryPath) {
  return directoryPath + filename;
}
function joinPathWithRelativePath(root, options) {
  return function(filename, directoryPath) {
    const sameRoot = directoryPath.startsWith(root);
    if (sameRoot) return directoryPath.slice(root.length) + filename;
    else return convertSlashes(relative(root, directoryPath), options.pathSeparator) + options.pathSeparator + filename;
  };
}
function joinPath(filename) {
  return filename;
}
function joinDirectoryPath(filename, directoryPath, separator) {
  return directoryPath + filename + separator;
}
function build$7(root, options) {
  const { relativePaths, includeBasePath } = options;
  return relativePaths && root ? joinPathWithRelativePath(root, options) : includeBasePath ? joinPathWithBasePath : joinPath;
}
function pushDirectoryWithRelativePath(root) {
  return function(directoryPath, paths) {
    paths.push(directoryPath.substring(root.length) || ".");
  };
}
function pushDirectoryFilterWithRelativePath(root) {
  return function(directoryPath, paths, filters) {
    const relativePath = directoryPath.substring(root.length) || ".";
    if (filters.every((filter) => filter(relativePath, true))) paths.push(relativePath);
  };
}
var pushDirectory = (directoryPath, paths) => {
  paths.push(directoryPath || ".");
};
var pushDirectoryFilter = (directoryPath, paths, filters) => {
  const path2 = directoryPath || ".";
  if (filters.every((filter) => filter(path2, true))) paths.push(path2);
};
var empty$2 = () => {
};
function build$6(root, options) {
  const { includeDirs, filters, relativePaths } = options;
  if (!includeDirs) return empty$2;
  if (relativePaths) return filters && filters.length ? pushDirectoryFilterWithRelativePath(root) : pushDirectoryWithRelativePath(root);
  return filters && filters.length ? pushDirectoryFilter : pushDirectory;
}
var pushFileFilterAndCount = (filename, _paths, counts, filters) => {
  if (filters.every((filter) => filter(filename, false))) counts.files++;
};
var pushFileFilter = (filename, paths, _counts, filters) => {
  if (filters.every((filter) => filter(filename, false))) paths.push(filename);
};
var pushFileCount = (_filename, _paths, counts, _filters) => {
  counts.files++;
};
var pushFile = (filename, paths) => {
  paths.push(filename);
};
var empty$1 = () => {
};
function build$5(options) {
  const { excludeFiles, filters, onlyCounts } = options;
  if (excludeFiles) return empty$1;
  if (filters && filters.length) return onlyCounts ? pushFileFilterAndCount : pushFileFilter;
  else if (onlyCounts) return pushFileCount;
  else return pushFile;
}
var getArray = (paths) => {
  return paths;
};
var getArrayGroup = () => {
  return [""].slice(0, 0);
};
function build$4(options) {
  return options.group ? getArrayGroup : getArray;
}
var groupFiles = (groups, directory, files) => {
  groups.push({
    directory,
    files,
    dir: directory
  });
};
var empty = () => {
};
function build$3(options) {
  return options.group ? groupFiles : empty;
}
var resolveSymlinksAsync = function(path2, state, callback$1) {
  const { queue, fs: fs2, options: { suppressErrors } } = state;
  queue.enqueue();
  fs2.realpath(path2, (error, resolvedPath) => {
    if (error) return queue.dequeue(suppressErrors ? null : error, state);
    fs2.stat(resolvedPath, (error$1, stat5) => {
      if (error$1) return queue.dequeue(suppressErrors ? null : error$1, state);
      if (stat5.isDirectory() && isRecursive(path2, resolvedPath, state)) return queue.dequeue(null, state);
      callback$1(stat5, resolvedPath);
      queue.dequeue(null, state);
    });
  });
};
var resolveSymlinks = function(path2, state, callback$1) {
  const { queue, fs: fs2, options: { suppressErrors } } = state;
  queue.enqueue();
  try {
    const resolvedPath = fs2.realpathSync(path2);
    const stat5 = fs2.statSync(resolvedPath);
    if (stat5.isDirectory() && isRecursive(path2, resolvedPath, state)) return;
    callback$1(stat5, resolvedPath);
  } catch (e) {
    if (!suppressErrors) throw e;
  }
};
function build$2(options, isSynchronous) {
  if (!options.resolveSymlinks || options.excludeSymlinks) return null;
  return isSynchronous ? resolveSymlinks : resolveSymlinksAsync;
}
function isRecursive(path2, resolved, state) {
  if (state.options.useRealPaths) return isRecursiveUsingRealPaths(resolved, state);
  let parent = dirname2(path2);
  let depth = 1;
  while (parent !== state.root && depth < 2) {
    const resolvedPath = state.symlinks.get(parent);
    const isSameRoot = !!resolvedPath && (resolvedPath === resolved || resolvedPath.startsWith(resolved) || resolved.startsWith(resolvedPath));
    if (isSameRoot) depth++;
    else parent = dirname2(parent);
  }
  state.symlinks.set(path2, resolved);
  return depth > 1;
}
function isRecursiveUsingRealPaths(resolved, state) {
  return state.visited.includes(resolved + state.options.pathSeparator);
}
var onlyCountsSync = (state) => {
  return state.counts;
};
var groupsSync = (state) => {
  return state.groups;
};
var defaultSync = (state) => {
  return state.paths;
};
var limitFilesSync = (state) => {
  return state.paths.slice(0, state.options.maxFiles);
};
var onlyCountsAsync = (state, error, callback$1) => {
  report(error, callback$1, state.counts, state.options.suppressErrors);
  return null;
};
var defaultAsync = (state, error, callback$1) => {
  report(error, callback$1, state.paths, state.options.suppressErrors);
  return null;
};
var limitFilesAsync = (state, error, callback$1) => {
  report(error, callback$1, state.paths.slice(0, state.options.maxFiles), state.options.suppressErrors);
  return null;
};
var groupsAsync = (state, error, callback$1) => {
  report(error, callback$1, state.groups, state.options.suppressErrors);
  return null;
};
function report(error, callback$1, output, suppressErrors) {
  if (error && !suppressErrors) callback$1(error, output);
  else callback$1(null, output);
}
function build$1(options, isSynchronous) {
  const { onlyCounts, group, maxFiles } = options;
  if (onlyCounts) return isSynchronous ? onlyCountsSync : onlyCountsAsync;
  else if (group) return isSynchronous ? groupsSync : groupsAsync;
  else if (maxFiles) return isSynchronous ? limitFilesSync : limitFilesAsync;
  else return isSynchronous ? defaultSync : defaultAsync;
}
var readdirOpts = { withFileTypes: true };
var walkAsync = (state, crawlPath, directoryPath, currentDepth, callback$1) => {
  state.queue.enqueue();
  if (currentDepth < 0) return state.queue.dequeue(null, state);
  const { fs: fs2 } = state;
  state.visited.push(crawlPath);
  state.counts.directories++;
  fs2.readdir(crawlPath || ".", readdirOpts, (error, entries = []) => {
    callback$1(entries, directoryPath, currentDepth);
    state.queue.dequeue(state.options.suppressErrors ? null : error, state);
  });
};
var walkSync = (state, crawlPath, directoryPath, currentDepth, callback$1) => {
  const { fs: fs2 } = state;
  if (currentDepth < 0) return;
  state.visited.push(crawlPath);
  state.counts.directories++;
  let entries = [];
  try {
    entries = fs2.readdirSync(crawlPath || ".", readdirOpts);
  } catch (e) {
    if (!state.options.suppressErrors) throw e;
  }
  callback$1(entries, directoryPath, currentDepth);
};
function build(isSynchronous) {
  return isSynchronous ? walkSync : walkAsync;
}
var Queue = class {
  count = 0;
  constructor(onQueueEmpty) {
    this.onQueueEmpty = onQueueEmpty;
  }
  enqueue() {
    this.count++;
    return this.count;
  }
  dequeue(error, output) {
    if (this.onQueueEmpty && (--this.count <= 0 || error)) {
      this.onQueueEmpty(error, output);
      if (error) {
        output.controller.abort();
        this.onQueueEmpty = void 0;
      }
    }
  }
};
var Counter = class {
  _files = 0;
  _directories = 0;
  set files(num) {
    this._files = num;
  }
  get files() {
    return this._files;
  }
  set directories(num) {
    this._directories = num;
  }
  get directories() {
    return this._directories;
  }
  /**
  * @deprecated use `directories` instead
  */
  /* c8 ignore next 3 */
  get dirs() {
    return this._directories;
  }
};
var Aborter = class {
  aborted = false;
  abort() {
    this.aborted = true;
  }
};
var Walker = class {
  root;
  isSynchronous;
  state;
  joinPath;
  pushDirectory;
  pushFile;
  getArray;
  groupFiles;
  resolveSymlink;
  walkDirectory;
  callbackInvoker;
  constructor(root, options, callback$1) {
    this.isSynchronous = !callback$1;
    this.callbackInvoker = build$1(options, this.isSynchronous);
    this.root = normalizePath(root, options);
    this.state = {
      root: isRootDirectory(this.root) ? this.root : this.root.slice(0, -1),
      paths: [""].slice(0, 0),
      groups: [],
      counts: new Counter(),
      options,
      queue: new Queue((error, state) => this.callbackInvoker(state, error, callback$1)),
      symlinks: /* @__PURE__ */ new Map(),
      visited: [""].slice(0, 0),
      controller: new Aborter(),
      fs: options.fs || nativeFs
    };
    this.joinPath = build$7(this.root, options);
    this.pushDirectory = build$6(this.root, options);
    this.pushFile = build$5(options);
    this.getArray = build$4(options);
    this.groupFiles = build$3(options);
    this.resolveSymlink = build$2(options, this.isSynchronous);
    this.walkDirectory = build(this.isSynchronous);
  }
  start() {
    this.pushDirectory(this.root, this.state.paths, this.state.options.filters);
    this.walkDirectory(this.state, this.root, this.root, this.state.options.maxDepth, this.walk);
    return this.isSynchronous ? this.callbackInvoker(this.state, null) : null;
  }
  walk = (entries, directoryPath, depth) => {
    const { paths, options: { filters, resolveSymlinks: resolveSymlinks$1, excludeSymlinks, exclude, maxFiles, signal, useRealPaths, pathSeparator }, controller } = this.state;
    if (controller.aborted || signal && signal.aborted || maxFiles && paths.length > maxFiles) return;
    const files = this.getArray(this.state.paths);
    for (let i = 0; i < entries.length; ++i) {
      const entry = entries[i];
      if (entry.isFile() || entry.isSymbolicLink() && !resolveSymlinks$1 && !excludeSymlinks) {
        const filename = this.joinPath(entry.name, directoryPath);
        this.pushFile(filename, files, this.state.counts, filters);
      } else if (entry.isDirectory()) {
        let path2 = joinDirectoryPath(entry.name, directoryPath, this.state.options.pathSeparator);
        if (exclude && exclude(entry.name, path2)) continue;
        this.pushDirectory(path2, paths, filters);
        this.walkDirectory(this.state, path2, path2, depth - 1, this.walk);
      } else if (this.resolveSymlink && entry.isSymbolicLink()) {
        let path2 = joinPathWithBasePath(entry.name, directoryPath);
        this.resolveSymlink(path2, this.state, (stat5, resolvedPath) => {
          if (stat5.isDirectory()) {
            resolvedPath = normalizePath(resolvedPath, this.state.options);
            if (exclude && exclude(entry.name, useRealPaths ? resolvedPath : path2 + pathSeparator)) return;
            this.walkDirectory(this.state, resolvedPath, useRealPaths ? resolvedPath : path2 + pathSeparator, depth - 1, this.walk);
          } else {
            resolvedPath = useRealPaths ? resolvedPath : path2;
            const filename = basename2(resolvedPath);
            const directoryPath$1 = normalizePath(dirname2(resolvedPath), this.state.options);
            resolvedPath = this.joinPath(filename, directoryPath$1);
            this.pushFile(resolvedPath, files, this.state.counts, filters);
          }
        });
      }
    }
    this.groupFiles(this.state.groups, directoryPath, files);
  };
};
function promise(root, options) {
  return new Promise((resolve$1, reject) => {
    callback(root, options, (err, output) => {
      if (err) return reject(err);
      resolve$1(output);
    });
  });
}
function callback(root, options, callback$1) {
  let walker = new Walker(root, options, callback$1);
  walker.start();
}
function sync(root, options) {
  const walker = new Walker(root, options);
  return walker.start();
}
var APIBuilder = class {
  constructor(root, options) {
    this.root = root;
    this.options = options;
  }
  withPromise() {
    return promise(this.root, this.options);
  }
  withCallback(cb) {
    callback(this.root, this.options, cb);
  }
  sync() {
    return sync(this.root, this.options);
  }
};
var pm = null;
try {
  __require.resolve("picomatch");
  pm = __require("picomatch");
} catch {
}
var Builder = class {
  globCache = {};
  options = {
    maxDepth: Infinity,
    suppressErrors: true,
    pathSeparator: sep3,
    filters: []
  };
  globFunction;
  constructor(options) {
    this.options = {
      ...this.options,
      ...options
    };
    this.globFunction = this.options.globFunction;
  }
  group() {
    this.options.group = true;
    return this;
  }
  withPathSeparator(separator) {
    this.options.pathSeparator = separator;
    return this;
  }
  withBasePath() {
    this.options.includeBasePath = true;
    return this;
  }
  withRelativePaths() {
    this.options.relativePaths = true;
    return this;
  }
  withDirs() {
    this.options.includeDirs = true;
    return this;
  }
  withMaxDepth(depth) {
    this.options.maxDepth = depth;
    return this;
  }
  withMaxFiles(limit) {
    this.options.maxFiles = limit;
    return this;
  }
  withFullPaths() {
    this.options.resolvePaths = true;
    this.options.includeBasePath = true;
    return this;
  }
  withErrors() {
    this.options.suppressErrors = false;
    return this;
  }
  withSymlinks({ resolvePaths = true } = {}) {
    this.options.resolveSymlinks = true;
    this.options.useRealPaths = resolvePaths;
    return this.withFullPaths();
  }
  withAbortSignal(signal) {
    this.options.signal = signal;
    return this;
  }
  normalize() {
    this.options.normalizePath = true;
    return this;
  }
  filter(predicate) {
    this.options.filters.push(predicate);
    return this;
  }
  onlyDirs() {
    this.options.excludeFiles = true;
    this.options.includeDirs = true;
    return this;
  }
  exclude(predicate) {
    this.options.exclude = predicate;
    return this;
  }
  onlyCounts() {
    this.options.onlyCounts = true;
    return this;
  }
  crawl(root) {
    return new APIBuilder(root || ".", this.options);
  }
  withGlobFunction(fn) {
    this.globFunction = fn;
    return this;
  }
  /**
  * @deprecated Pass options using the constructor instead:
  * ```ts
  * new fdir(options).crawl("/path/to/root");
  * ```
  * This method will be removed in v7.0
  */
  /* c8 ignore next 4 */
  crawlWithOptions(root, options) {
    this.options = {
      ...this.options,
      ...options
    };
    return new APIBuilder(root || ".", this.options);
  }
  glob(...patterns) {
    if (this.globFunction) return this.globWithOptions(patterns);
    return this.globWithOptions(patterns, ...[{ dot: true }]);
  }
  globWithOptions(patterns, ...options) {
    const globFn = this.globFunction || pm;
    if (!globFn) throw new Error("Please specify a glob function to use glob matching.");
    var isMatch = this.globCache[patterns.join("\0")];
    if (!isMatch) {
      isMatch = globFn(patterns, ...options);
      this.globCache[patterns.join("\0")] = isMatch;
    }
    this.options.filters.push((path2) => isMatch(path2));
    return this;
  }
};

// node_modules/novitora/node_modules/tinyglobby/dist/index.mjs
var import_picomatch = __toESM(require_picomatch2(), 1);
var isReadonlyArray = Array.isArray;
var BACKSLASHES = /\\/g;
var DRIVE_RELATIVE_PATH = /^[A-Za-z]:$/;
var isWin = process.platform === "win32";
var ONLY_PARENT_DIRECTORIES = /^(\/?\.\.)+$/;
function getPartialMatcher(patterns, options = {}) {
  const patternsCount = patterns.length;
  const patternsParts = Array(patternsCount);
  const matchers = Array(patternsCount);
  let i, j;
  for (i = 0; i < patternsCount; i++) {
    const parts = splitPattern(patterns[i]);
    patternsParts[i] = parts;
    const partsCount = parts.length;
    const partMatchers = Array(partsCount);
    for (j = 0; j < partsCount; j++) partMatchers[j] = (0, import_picomatch.default)(parts[j], options);
    matchers[i] = partMatchers;
  }
  return (input2) => {
    const inputParts = input2.split("/");
    if (inputParts[0] === ".." && ONLY_PARENT_DIRECTORIES.test(input2)) return true;
    for (i = 0; i < patternsCount; i++) {
      const patternParts = patternsParts[i];
      const matcher = matchers[i];
      const inputPatternCount = inputParts.length;
      const minParts = Math.min(inputPatternCount, patternParts.length);
      j = 0;
      while (j < minParts) {
        const part = patternParts[j];
        if (part.includes("/")) return true;
        if (!matcher[j](inputParts[j])) break;
        if (!options.noglobstar && part === "**") return true;
        j++;
      }
      if (j === inputPatternCount) return true;
    }
    return false;
  };
}
var WIN32_ROOT_DIR = /^[A-Z]:\/$/i;
var isRoot = isWin ? (p) => WIN32_ROOT_DIR.test(p) : (p) => p === "/";
function buildFormat(cwd, root, absolute) {
  if (cwd === root || root.startsWith(`${cwd}/`)) {
    if (absolute) {
      const start = cwd.length + +!isRoot(cwd);
      return (p, isDir) => p.slice(start, isDir ? -1 : void 0) || ".";
    }
    const prefix = root.slice(cwd.length + 1);
    if (prefix) return (p, isDir) => {
      if (p === ".") return prefix;
      const result = `${prefix}/${p}`;
      return isDir ? result.slice(0, -1) : result;
    };
    return (p, isDir) => isDir && p !== "." ? p.slice(0, -1) : p;
  }
  if (absolute) return (p) => posix.relative(cwd, p) || ".";
  return (p) => posix.relative(cwd, `${root}/${p}`) || ".";
}
function buildRelative(cwd, root) {
  if (root.startsWith(`${cwd}/`)) {
    const prefix = root.slice(cwd.length + 1);
    return (p) => `${prefix}/${p}`;
  }
  return (p) => {
    const result = posix.relative(cwd, `${root}/${p}`);
    return p[p.length - 1] === "/" && result !== "" ? `${result}/` : result || ".";
  };
}
function ensureNonDriveRelativePath(path2) {
  return path2.replace(DRIVE_RELATIVE_PATH, (match) => `${match}/`);
}
var splitPatternOptions = { parts: true };
function splitPattern(path2) {
  var _result$parts;
  const result = import_picomatch.default.scan(path2, splitPatternOptions);
  return ((_result$parts = result.parts) === null || _result$parts === void 0 ? void 0 : _result$parts.length) ? result.parts : [path2];
}
var POSIX_UNESCAPED_GLOB_SYMBOLS = /(?<!\\)([()[\]{}*?|]|^!|[!+@](?=\()|\\(?![()[\]{}!*+?@|]))/g;
var WIN32_UNESCAPED_GLOB_SYMBOLS = /(?<!\\)([()[\]{}]|^!|[!+@](?=\())/g;
var escapePosixPath = (path2) => path2.replace(POSIX_UNESCAPED_GLOB_SYMBOLS, "\\$&");
var escapeWin32Path = (path2) => path2.replace(WIN32_UNESCAPED_GLOB_SYMBOLS, "\\$&");
var escapePath = isWin ? escapeWin32Path : escapePosixPath;
function isDynamicPattern(pattern, options) {
  if ((options === null || options === void 0 ? void 0 : options.caseSensitiveMatch) === false) return true;
  const scan = import_picomatch.default.scan(pattern);
  return scan.isGlob || scan.negated;
}
function log(...tasks) {
  console.log(`[tinyglobby ${(/* @__PURE__ */ new Date()).toLocaleTimeString("es")}]`, ...tasks);
}
function ensureStringArray(value) {
  return typeof value === "string" ? [value] : value !== null && value !== void 0 ? value : [];
}
var PARENT_DIRECTORY = /^(\/?\.\.)+/;
var ESCAPING_BACKSLASHES = /\\(?=[()[\]{}!*+?@|])/g;
function normalizePattern(pattern, opts, props, isIgnore) {
  var _PARENT_DIRECTORY$exe;
  const cwd = opts.cwd;
  let result = pattern;
  if (pattern[pattern.length - 1] === "/") result = pattern.slice(0, -1);
  if (result[result.length - 1] !== "*" && opts.expandDirectories) result += "/**";
  const escapedCwd = escapePath(cwd);
  result = isAbsolute(result.replace(ESCAPING_BACKSLASHES, "")) ? posix.relative(escapedCwd, result) : posix.normalize(result);
  const parentDir = (_PARENT_DIRECTORY$exe = PARENT_DIRECTORY.exec(result)) === null || _PARENT_DIRECTORY$exe === void 0 ? void 0 : _PARENT_DIRECTORY$exe[0];
  const parts = splitPattern(result);
  if (parentDir) {
    const n = (parentDir.length + 1) / 3;
    let i = 0;
    const cwdParts = escapedCwd.split("/");
    while (i < n && parts[i + n] === cwdParts[cwdParts.length + i - n]) {
      result = result.slice(0, (n - i - 1) * 3) + result.slice((n - i) * 3 + parts[i + n].length + 1) || ".";
      i++;
    }
    const potentialRoot = posix.join(cwd, parentDir.slice(i * 3));
    if (potentialRoot[0] !== "." && props.root.length > potentialRoot.length) {
      props.root = ensureNonDriveRelativePath(potentialRoot);
      props.depthOffset = -n + i;
    }
  }
  if (!isIgnore && props.depthOffset >= 0) {
    var _props$commonPath;
    (_props$commonPath = props.commonPath) !== null && _props$commonPath !== void 0 || (props.commonPath = parts);
    const newCommonPath = [];
    const length = Math.min(props.commonPath.length, parts.length);
    for (let i = 0; i < length; i++) {
      const part = parts[i];
      if (part === "**" && !parts[i + 1]) {
        newCommonPath.pop();
        break;
      }
      if (i === parts.length - 1 || part !== props.commonPath[i] || isDynamicPattern(part)) break;
      newCommonPath.push(part);
    }
    props.depthOffset = newCommonPath.length;
    props.commonPath = newCommonPath;
    props.root = ensureNonDriveRelativePath(newCommonPath.length > 0 ? posix.join(cwd, ...newCommonPath) : cwd);
  }
  return result;
}
function processPatterns(options, patterns, props) {
  const matchPatterns = [];
  const ignorePatterns = [];
  for (const pattern of options.ignore) {
    if (!pattern) continue;
    if (pattern[0] !== "!" || pattern[1] === "(") ignorePatterns.push(normalizePattern(pattern, options, props, true));
  }
  for (const pattern of patterns) {
    if (!pattern) continue;
    if (pattern[0] !== "!" || pattern[1] === "(") matchPatterns.push(normalizePattern(pattern, options, props, false));
    else if (pattern[1] !== "!" || pattern[2] === "(") ignorePatterns.push(normalizePattern(pattern.slice(1), options, props, true));
  }
  return {
    match: matchPatterns,
    ignore: ignorePatterns
  };
}
function buildCrawler(options, patterns) {
  const cwd = options.cwd;
  const props = {
    root: cwd,
    depthOffset: 0
  };
  const processed = processPatterns(options, patterns, props);
  if (options.debug) log("internal processing patterns:", processed);
  const { absolute, caseSensitiveMatch, debug, dot, followSymbolicLinks, onlyDirectories } = options;
  const root = props.root.replace(BACKSLASHES, "");
  const matchOptions = {
    dot,
    nobrace: options.braceExpansion === false,
    nocase: !caseSensitiveMatch,
    noextglob: options.extglob === false,
    noglobstar: options.globstar === false,
    posix: true
  };
  const matcher = (0, import_picomatch.default)(processed.match, matchOptions);
  const ignore = (0, import_picomatch.default)(processed.ignore, matchOptions);
  const partialMatcher = getPartialMatcher(processed.match, matchOptions);
  const format = buildFormat(cwd, root, absolute);
  const excludeFormatter = absolute ? format : buildFormat(cwd, root, true);
  const excludePredicate = (_, p) => {
    const relativePath = excludeFormatter(p, true);
    return relativePath !== "." && !partialMatcher(relativePath) || ignore(relativePath);
  };
  let maxDepth;
  if (options.deep !== void 0) maxDepth = Math.round(options.deep - props.depthOffset);
  const crawler = new Builder({
    filters: [debug ? (p, isDirectory) => {
      const path2 = format(p, isDirectory);
      const matches = matcher(path2) && !ignore(path2);
      if (matches) log(`matched ${path2}`);
      return matches;
    } : (p, isDirectory) => {
      const path2 = format(p, isDirectory);
      return matcher(path2) && !ignore(path2);
    }],
    exclude: debug ? (_, p) => {
      const skipped = excludePredicate(_, p);
      log(`${skipped ? "skipped" : "crawling"} ${p}`);
      return skipped;
    } : excludePredicate,
    fs: options.fs,
    pathSeparator: "/",
    relativePaths: !absolute,
    resolvePaths: absolute,
    includeBasePath: absolute,
    resolveSymlinks: followSymbolicLinks,
    excludeSymlinks: !followSymbolicLinks,
    excludeFiles: onlyDirectories,
    includeDirs: onlyDirectories || !options.onlyFiles,
    maxDepth,
    signal: options.signal
  }).crawl(root);
  if (options.debug) log("internal properties:", {
    ...props,
    root
  });
  return [crawler, cwd !== root && !absolute && buildRelative(cwd, root)];
}
function formatPaths(paths, mapper) {
  if (mapper) for (let i = paths.length - 1; i >= 0; i--) paths[i] = mapper(paths[i]);
  return paths;
}
var defaultOptions = {
  caseSensitiveMatch: true,
  debug: !!process.env.TINYGLOBBY_DEBUG,
  expandDirectories: true,
  followSymbolicLinks: true,
  onlyFiles: true
};
function getOptions(options) {
  const opts = Object.assign({}, options);
  for (const key in defaultOptions) if (opts[key] === void 0) Object.assign(opts, { [key]: defaultOptions[key] });
  opts.cwd = (opts.cwd instanceof URL ? fileURLToPath3(opts.cwd) : resolve3(opts.cwd || process.cwd())).replace(BACKSLASHES, "/");
  opts.ignore = ensureStringArray(opts.ignore);
  opts.fs && (opts.fs = {
    readdir: opts.fs.readdir || readdir,
    readdirSync: opts.fs.readdirSync || readdirSync,
    realpath: opts.fs.realpath || realpath,
    realpathSync: opts.fs.realpathSync || realpathSync,
    stat: opts.fs.stat || stat3,
    statSync: opts.fs.statSync || statSync
  });
  if (opts.debug) log("globbing with options:", opts);
  return opts;
}
function getCrawler(globInput, inputOptions = {}) {
  var _ref;
  if (globInput && (inputOptions === null || inputOptions === void 0 ? void 0 : inputOptions.patterns)) throw new Error("Cannot pass patterns as both an argument and an option");
  const isModern = isReadonlyArray(globInput) || typeof globInput === "string";
  const patterns = ensureStringArray((_ref = isModern ? globInput : globInput.patterns) !== null && _ref !== void 0 ? _ref : "**/*");
  const options = getOptions(isModern ? inputOptions : globInput);
  return patterns.length > 0 ? buildCrawler(options, patterns) : [];
}
async function glob(globInput, options) {
  const [crawler, relative3] = getCrawler(globInput, options);
  return crawler ? formatPaths(await crawler.withPromise(), relative3) : [];
}

// node_modules/novitora/dist/inputs.js
var UsageError = class extends Error {
};
var oneLine = (text) => text.replace(new RegExp("\\p{Cc}", "gu"), " ");
var quotable = (text) => {
  const isLink = /^(https?:)?\/*[^/]*\.\w+(:\d+)?\//i.test(text) || /[?#].*=/s.test(text) || /^(?![a-z]:[\\/]).*:.*@/is.test(text);
  if (!isLink)
    return text;
  const [, start, place, rest] = text.match(/^((?:https?:)?\/*)(?:[^/?#]*@)?([^/?#@:]*(?::\d+)?(?:\/[^?#]*)?)(.*)$/is);
  return `${start}${place?.replace(/[^/]*:[^/]*@/g, "")}${rest && "…"}`;
};
var keyOf = (path2) => oneLine(path2.normalize().toLowerCase());
var infoOf = (path2) => stat4(path2).catch(() => void 0);
var pathsOf = (sources) => new Set(sources.flatMap(({ path: path2 }) => path2 === void 0 ? [] : [keyOf(path2)]));
var sha256 = async (path2) => {
  const hash = createHash2("sha256");
  for await (const chunk of createReadStream(path2))
    hash.update(chunk);
  return hash.digest("hex");
};
var local = (path2, below = "") => {
  let known;
  return {
    shown: path2,
    value: fromPath(path2),
    path: path2,
    name: basename3(path2),
    below,
    fixed: true,
    identity: () => {
      known ??= sha256(path2).then((sum) => [basename3(path2), sum]);
      return known;
    }
  };
};
var inside = (folder, path2) => local(resolve4(folder, path2), dirname3(path2) === "." ? "" : oneLine(dirname3(path2)));
var linked = (text) => {
  let url;
  try {
    url = new URL(text);
  } catch {
    throw new UsageError("One of the https:// links is not an address.");
  }
  return {
    shown: `${url.origin}${url.pathname}`,
    value: text,
    below: "",
    fixed: false,
    identity: async () => [text]
  };
};
var pipedIn = (pipe, format) => {
  const ending = String(format ?? "").toLowerCase().replace(/^\./, "");
  if (!/^\w+$/.test(ending))
    throw new UsageError("Say with --from what comes through the pipe, such as --from docx.");
  pipe.take();
  const name = `stdin.${ending}`;
  let known;
  return {
    shown: "-",
    value: { name, blob: () => fromPath(pipe.path).blob() },
    name,
    below: "",
    fixed: true,
    identity: () => {
      known ??= sha256(pipe.path).then((sum) => [name, sum]);
      return known;
    }
  };
};
var sourceOf = async (text, cwd) => {
  if (text.trim() === "")
    throw new UsageError("One of the files has an empty name. Is a variable not set?");
  if (/^https:\/\//i.test(text))
    return linked(text);
  const other = text.match(/^([a-z][a-z0-9+.-]*):\/\//i);
  if (other)
    throw new UsageError(`A link has to start with https://, not ${other[1]}://.`);
  const path2 = resolve4(cwd, text);
  if ((await infoOf(path2))?.isFile())
    return local(path2);
  if (!/^(file|job)_[A-Za-z0-9]+$/.test(text))
    return void 0;
  return { shown: text, value: text, below: "", fixed: true, identity: async () => [text] };
};
var endingOf = (path2) => extname2(path2).slice(1).toLowerCase();
var { compare } = new Intl.Collator("en", { numeric: true });
var byName = (a, b) => compare(a, b) || (a < b ? -1 : 1);
var PACKAGES = "**/node_modules/**";
var search = async (pattern, folder, { out }) => {
  const found = await glob(pattern, {
    cwd: folder,
    onlyFiles: true,
    expandDirectories: false,
    // A symbolic link leads elsewhere, perhaps to a file that nobody meant to send. It is followed when it is named.
    followSymbolicLinks: false,
    ignore: pattern.includes("node_modules") ? [] : [PACKAGES]
  });
  const here = keyOf(join4(folder, sep4));
  const results = keyOf(join4(out.folder ?? folder, sep4));
  const isResult = (one) => {
    const key = keyOf(resolve4(folder, one));
    return key === keyOf(out.file ?? "") || results !== here && results.startsWith(here) && key.startsWith(results);
  };
  const files = found.filter((one) => !isResult(one)).sort(byName);
  return { files, hint: files.length < found.length ? " Files that lie where the results go do not count." : "" };
};
var filesIn = async (text, folder, rules) => {
  if (rules.needsOut)
    throw new UsageError(`${text} is a folder: say with --out where the results go.`);
  const { files: all, hint } = await search("**/*", folder, rules);
  const fitting = await rules.fits([...new Set(all.map(endingOf))]);
  const taken = all.filter((one) => fitting.has(endingOf(one)));
  if (taken.length === 0)
    throw new UsageError(`There is no file in ${text} ${rules.wanted}.${hint}`);
  if (taken.length < all.length) {
    const left = all.filter((one) => !fitting.has(endingOf(one)));
    const kinds = [...new Set(left.map((one) => extname2(one).toLowerCase() || "no ending"))].sort();
    const shown = kinds.length > 6 ? [...kinds.slice(0, 6), "…"] : kinds;
    rules.warn(`${left.length} ${left.length === 1 ? "file" : "files"} in ${text} left out (${shown.join(", ")}).`);
  }
  return taken.map((one) => inside(folder, one));
};
var withPlainParentheses = (pattern) => {
  const groups = [];
  return pattern.replace(/\\.|!\(|[@+*?]\((?=[^()]*\|)|[()]/g, (found) => {
    if (found.startsWith("\\"))
      return found;
    if (found !== ")")
      groups.push(found.length === 2);
    const isGroup = found === ")" ? groups.pop() : groups.at(-1);
    return isGroup ? found : `\\${found}`;
  });
};
var filesLike = async (text, cwd, rules) => {
  const parts = (process.platform === "win32" ? text.replaceAll("\\", "/") : text).split("/");
  const folderOf = (depth2) => depth2 === 0 ? cwd : resolve4(cwd, `${parts.slice(0, depth2).join("/")}/`);
  let depth = parts.length - 1;
  while (depth > 0 && !(await infoOf(folderOf(depth)))?.isDirectory())
    depth--;
  const folder = folderOf(depth);
  const { files, hint } = await search(withPlainParentheses(parts.slice(depth).join("/")), folder, rules);
  if (files.length === 0)
    throw new UsageError(`No files match "${quotable(text)}".${hint}`);
  return files.map((one) => inside(folder, one));
};
var expandInputs = async (texts, cwd, rules) => {
  const found = /* @__PURE__ */ new Map();
  const add = (source) => {
    const key = source.path ?? (typeof source.value === "string" ? source.value : source.shown);
    if (!found.has(key))
      found.set(key, source);
  };
  for (const text of texts) {
    const one = text === "-" ? rules.piped() : await sourceOf(text, cwd);
    if (one) {
      add(one);
      continue;
    }
    const path2 = resolve4(cwd, text);
    if ((await infoOf(path2))?.isDirectory()) {
      (await filesIn(text, path2, rules)).forEach(add);
      continue;
    }
    if (!isDynamicPattern(text))
      throw new UsageError(`No file at ${resolve4(cwd, quotable(text))}.`);
    (await filesLike(text, cwd, rules)).forEach(add);
  }
  return [...found.values()];
};

// node_modules/novitora/dist/pipe.js
import { createWriteStream as createWriteStream2, rmSync } from "node:fs";
import { mkdtemp, rm as rm4 } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join as join5 } from "node:path";
import { Transform } from "node:stream";
import { pipeline as pipeline3 } from "node:stream/promises";
var PipedFile = class {
  ends;
  folder;
  isTaken = false;
  /** A second Ctrl-C ends the program at once, and then nothing waits. */
  removeNow = () => {
    if (this.folder)
      rmSync(this.folder, { recursive: true, force: true });
  };
  constructor(ends) {
    this.ends = ends;
  }
  /** It can be read once, so only one thing can stand for it. */
  take() {
    if (this.isTaken)
      throw new UsageError("Only one thing can come through the pipe, so - can stand only once.");
    if (this.ends.isTerminal.stdin)
      throw new UsageError("- reads a pipe, and there is none. Such as: cat report.docx | novitora convert - …");
    this.isTaken = true;
  }
  get path() {
    if (!this.folder)
      throw new Error("The pipe was not read yet.");
    return join5(this.folder, "file");
  }
  /** Reads it to its end. A pipe can have none, so it stops where the tool would refuse the file. */
  async read(most, signal) {
    if (!this.isTaken)
      return;
    this.folder = await mkdtemp(join5(tmpdir(), "novitora-"));
    process.once("exit", this.removeNow);
    let size = 0;
    const count = new Transform({
      transform(chunk, _, next) {
        size += chunk.length;
        if (most !== null && size > most)
          next(new UsageError(`More than ${most} bytes came through the pipe, and the tool takes no bigger file.`));
        else
          next(null, chunk);
      }
    });
    await pipeline3(this.ends.stdinBytes(), count, createWriteStream2(this.path, { mode: 384 }), { signal });
    if (size === 0)
      throw new UsageError("Nothing came through the pipe. Did the command before it fail?");
  }
  async remove() {
    if (this.folder)
      await rm4(this.folder, { recursive: true, force: true });
    process.off("exit", this.removeNow);
  }
};
var sendOn = async (download2, { stdoutBytes, isTerminal }, signal) => {
  const stopped = new Promise((_, reject) => {
    signal.addEventListener("abort", () => reject(signal.reason), { once: true });
  });
  stopped.catch(() => {
  });
  const write2 = async (bytes) => {
    try {
      await Promise.race([stdoutBytes(bytes), stopped]);
      return true;
    } catch (error) {
      if (["EPIPE", "ERR_STREAM_DESTROYED"].includes(error.code ?? ""))
        return false;
      throw error;
    }
  };
  const text = new TextDecoder();
  const shown = (bytes) => Buffer.from(text.decode(bytes, { stream: bytes !== void 0 }).replace(new RegExp("(?![\\n\\r\\t])\\p{Cc}", "gu"), "�"));
  for await (const bytes of download2.stream) {
    if (isTerminal.stdout && bytes.includes(0))
      throw new NovitoraError("The result is no text, so it is not shown here. Pipe it on, or give --out a file.");
    if (!await write2(isTerminal.stdout ? shown(bytes) : bytes))
      return;
  }
  if (isTerminal.stdout)
    await write2(shown());
};

// node_modules/novitora/dist/plan.js
import { basename as basename5, dirname as dirname5, extname as extname4, join as join7 } from "node:path";

// node_modules/novitora/dist/results.js
import { access as access2, constants as constants2 } from "node:fs/promises";
import { basename as basename4, dirname as dirname4, extname as extname3, join as join6, resolve as resolve5 } from "node:path";

// node_modules/novitora/dist/zip.js
import { open as open3 } from "node:fs/promises";
var sizesInZip = async (path2) => {
  const file = await open3(path2);
  try {
    const { size } = await file.stat();
    const read2 = async (start2, length2) => (await file.read(Buffer.alloc(length2), 0, length2, start2)).buffer;
    const tail = await read2(Math.max(0, size - 65557), Math.min(size, 65557));
    const end = tail.lastIndexOf("PK", void 0, "latin1");
    if (end < 0)
      return [];
    const [length, start] = [tail.readUInt32LE(end + 12), tail.readUInt32LE(end + 16)];
    if (start + length > size)
      return [];
    const list = await read2(start, length);
    const sizes = [];
    for (let at2 = 0; at2 + 46 <= length; ) {
      sizes.push(list.readUInt32LE(at2 + 24));
      at2 += 46 + list.readUInt16LE(at2 + 28) + list.readUInt16LE(at2 + 30) + list.readUInt16LE(at2 + 32);
    }
    return sizes;
  } finally {
    await file.close();
  }
};

// node_modules/novitora/dist/results.js
var stemOf = (name) => basename4(name, extname3(name));
var outOf = async ({ out, each }, cwd) => {
  if (out === void 0)
    return {};
  if (out.trim() === "")
    throw new UsageError("--out is empty. Is a variable not set?");
  if (out === "-") {
    if (each)
      throw new UsageError("--each can make several files, and the pipe takes one. Give --out a folder.");
    return { pipe: true };
  }
  const path2 = resolve5(cwd, out);
  const there = await infoOf(path2);
  const isFolder = /[\\/]$/.test(out) || (there ? there.isDirectory() : extname3(path2) === "");
  if (!isFolder && each)
    throw new UsageError("--each can make several files, so --out has to be a folder. End it with /.");
  return isFolder ? { folder: path2 } : { file: path2 };
};
var checkFolder2 = async (folder) => {
  let there = folder;
  while (!await infoOf(there) && dirname4(there) !== there)
    there = dirname4(there);
  if (!(await infoOf(there))?.isDirectory())
    throw new UsageError(`${there} is not a folder, so nothing can go there.`);
  await access2(there, constants2.W_OK).catch(() => {
    throw new UsageError(`No file can be saved in ${there}: it is not writable. Say with --out where the results go.`);
  });
};
var joined2 = (stem, more, bytes) => {
  const letters = [...stem];
  while (letters.length > 1 && Buffer.byteLength(letters.join("") + more) > bytes)
    letters.pop();
  return letters.join("") + more;
};
var bodyOf = ({ input: input2, keepsEnding, more }, ending) => joined2(keepsEnding && keyOf(extname3(input2)) !== keyOf(ending) ? input2 : stemOf(input2), more, 240);
var endOf = (tool2, count) => count === 0 ? "" : `-${tool2}${count === 1 ? "" : `-${count}`}`;
var freeEnd = (tool2, isFree) => {
  for (let count = 0; ; count++)
    if (isFree(endOf(tool2, count)))
      return endOf(tool2, count);
};
var pathFor = ({ file, folder, name: own, tool: tool2, isTaken }, name) => {
  if (file)
    return file;
  const given = basename4(name);
  const plain = ["", ".", ".."].includes(given) ? "result" : given;
  const ending = extname3(plain);
  const pathWith = (end) => {
    const body = own && ending ? bodyOf({ ...own, more: own.more + end }, ending) : joined2(stemOf(plain), end, 255 - Buffer.byteLength(ending));
    return join6(folder, oneLine(body + ending));
  };
  return pathWith(freeEnd(tool2, (end) => !isTaken(pathWith(end))));
};
var isMain = ({ label }) => label === null;
var mainOf = (job) => job.outputs.filter(isMain);
var hasResult = (job) => mainOf(job).length > 0 || job.download_url !== null;
var outputsOf = async (client, job, signal) => {
  if (job.output_count <= job.outputs.length)
    return job.outputs;
  const all = [];
  for await (const file of client.jobs.outputs(job.id, {}, { signal }))
    all.push(file);
  return all;
};
var withResult = async (client, job, signal) => mainOf(job).length > 0 ? job : { ...job, outputs: await outputsOf(client, job, signal) };
var zipOf = ({ options, inputs }) => {
  const { file_name: wanted } = options;
  return `${typeof wanted === "string" ? wanted : stemOf(inputs[0]?.name ?? "result")}.zip`;
};
var isMisnamed = (job, { each, file }) => !each && file !== void 0 && mainOf(job).length > 1 && keyOf(extname3(file)) !== ".zip";
var placesOf = ({ files, place }) => {
  const own = pathsOf(files.map(([, one]) => one));
  const isTaken = (path2) => own.has(keyOf(path2));
  const { name, tool: tool2 } = place;
  if (!name)
    return [[{ ...place, isTaken }], [place]];
  const named = (keepsEnding, counts) => counts.map((count) => ({ ...place, name: { ...name, keepsEnding, more: endOf(tool2, count) }, isTaken }));
  return [named(true, [2, 1, 0]), named(false, [0, 1, 2]), [place]];
};
var wantedOf = (job, outputs, { each }) => {
  const files = outputs.filter((file) => each || isMain(file));
  const isZip = !each && files.length > 1;
  return { files, isZip, wanted: isZip ? [{ name: zipOf(job), size: null }] : files };
};
var goalsOf = async (client, job, place, signal) => wantedOf(job, await outputsOf(client, job, signal), place).wanted.map(({ name }) => pathFor(place, name));
var resultsHere = async (client, job, { place }, places, signal, claimed = /* @__PURE__ */ new Set()) => {
  const outputs = await outputsOf(client, job, signal);
  const here = [];
  for (const one of places) {
    const since = one === place ? 0 : Date.parse(job.created_at) - 6e4;
    if (isMisnamed(job, one))
      continue;
    const { files, isZip, wanted } = wantedOf(job, outputs, one);
    const paths = [];
    for (const { name, size } of wanted) {
      const path2 = pathFor(one, name);
      if (one.isTaken(path2) || claimed.has(keyOf(path2)))
        continue;
      if (isZip ? await holds(path2, files, since) : await isThere(path2, size, since))
        paths.push(path2);
    }
    here.push(...paths);
    if (paths.length > 0 && paths.length === wanted.length)
      return { paths: here, whole: paths };
  }
  return { paths: here, whole: void 0 };
};
var sizeOf = async (path2, since) => {
  const info = await infoOf(path2);
  return info?.isFile() && info.mtimeMs >= since ? info.size : void 0;
};
var holds = async (zip, files, since) => {
  const sizes = await sizeOf(zip, since) === void 0 ? [] : await sizesInZip(zip).catch(() => []);
  return `${sizes.sort()}` === `${files.map(({ size }) => size).sort()}`;
};
var isThere = async (path2, size, since = 0) => await sizeOf(path2, since) === size;
var checkFree = async (path2, overwrite) => {
  const there = await infoOf(path2);
  if (there && !there.isFile())
    throw new NovitoraError(`${path2} is ${there.isDirectory() ? "a folder" : "not a file"}, so nothing can go there.`);
  if (there && !overwrite)
    throw new NovitoraError(`${path2} exists. Pass --overwrite to replace it, or --out to save elsewhere.`);
};
var pipeJob = async (client, ended, ends, signal, tell) => {
  const job = await withResult(client, ended, signal);
  if (!hasResult(job))
    return false;
  if (mainOf(job).length > 1)
    tell("The result is several files, so a ZIP goes into the pipe.");
  await sendOn(await client.download(job, { signal }), ends, signal);
  return true;
};
var saveJob = async (client, ended, place, signal, { claimed = /* @__PURE__ */ new Set(), isKnown = false } = {}) => {
  const keep = async (download2) => {
    const path2 = pathFor(place, download2.name);
    try {
      if (claimed.has(keyOf(path2)))
        throw new NovitoraError(`Another result of this run is saved as ${path2}.`);
      claimed.add(keyOf(path2));
      await checkFree(path2, place.overwrite);
    } catch (error) {
      await download2.stream.cancel();
      throw error;
    }
    return save(download2, path2);
  };
  const job = await withResult(client, ended, signal);
  if (isMisnamed(job, place))
    throw new NovitoraError("The result is several files. End --out with .zip, or with / and add --each.");
  if (!place.each)
    return hasResult(job) ? [await keep(await client.download(job, { signal }))] : [];
  const paths = [];
  for (const file of await outputsOf(client, job, signal)) {
    const path2 = pathFor(place, file.name);
    if (isKnown && !claimed.has(keyOf(path2)) && await isThere(path2, file.size)) {
      claimed.add(keyOf(path2));
      paths.push(path2);
    } else
      paths.push(await keep(await client.download(file, { signal })));
  }
  return paths;
};

// node_modules/novitora/dist/plan.js
var pairOf = (text, flag2, example) => {
  const at2 = text.indexOf("=");
  if (at2 < 1)
    throw new UsageError(`${flag2} needs a name and a value, such as ${flag2} ${example}.`);
  return [text.slice(0, at2).trim(), text.slice(at2 + 1)];
};
var fieldsOf = async (flags, env3, stdin) => {
  const fields = {};
  if (flags.options !== void 0) {
    let given;
    try {
      given = JSON.parse(flags.options === "-" ? await stdin() : flags.options);
    } catch {
      throw new UsageError("--options is not JSON.");
    }
    if (typeof given !== "object" || given === null || Array.isArray(given)) {
      throw new UsageError('--options has to be a JSON object, such as {"to":"pdf"}.');
    }
    Object.assign(fields, given);
  }
  for (const text of flags.option ?? []) {
    const [name, value] = pairOf(text, "--option", "every=6");
    fields[name] = value;
  }
  for (const text of flags.optionEnv ?? []) {
    const [name, variable] = pairOf(text, "--option-env", "password=PDF_PASSWORD");
    const value = env3[variable];
    if (!value)
      throw new UsageError(`The environment variable ${variable} is empty or not set.`);
    fields[name] = value;
  }
  const format = (text) => text.toLowerCase().replace(/^\./, "");
  if (flags.to !== void 0)
    fields.to = format(flags.to);
  if (flags.from !== void 0)
    fields.from_format = format(flags.from);
  return fields;
};
var toolOf = async (client, name, fields, signal) => {
  const formats2 = {};
  if (name === "convert" && fields.to)
    formats2.to = String(fields.to);
  if (name === "convert" && fields.from_format)
    formats2.from_format = String(fields.from_format);
  try {
    return await client.tools.get(name, formats2, { signal });
  } catch (error) {
    if (error instanceof NotFoundError)
      throw new UsageError(`There is no tool \`${name}\`. \`novitora tools\` lists them.`);
    if (error instanceof APIError && error.status === 422)
      throw new UsageError(`${error.message} \`novitora formats\` lists what can become what.`);
    throw error;
  }
};
var isFile2 = (tool2, name) => tool2.file_fields.some((one) => one.name === name);
var isEmpty = (value) => value === void 0 || value === null || value === "";
var checkFields = (tool2, fields, files) => {
  const schemas = [tool2.input_schema, tool2.settings_schema];
  const known = new Set(schemas.flatMap((one) => Object.keys(one.properties ?? {})));
  const see = `\`novitora tools ${tool2.name}\` shows what it takes.`;
  for (const name of Object.keys(fields)) {
    if (isFile2(tool2, name))
      throw new UsageError(`\`${name}\` is a file, not an option. ${see}`);
    if (!known.has(name) && schemas.every((one) => one.additionalProperties === false))
      throw new UsageError(`${tool2.name} has no option \`${name}\`${tool2.name === "convert" && fields.to ? ` when it makes ${fields.to}` : ""}. ${see}`);
  }
  const isGiven = (name) => files.has(name) || !isEmpty(fields[name]);
  for (const name of schemas.flatMap((one) => one.required ?? []).filter((one) => !isGiven(one))) {
    if (name === "to")
      throw new UsageError("Say with --to what to make, such as --to pdf.");
    throw new UsageError(`${tool2.name} also needs ${isFile2(tool2, name) ? `--file ${name}=<path>` : `--option ${name}=…`}.`);
  }
  if (tool2.needs_one_of.length > 0 && !tool2.needs_one_of.some(isGiven))
    throw new UsageError(`${tool2.name} needs at least one of these options: ${tool2.needs_one_of.join(", ")}.`);
};
var bare = (path2) => join7(dirname5(path2), stemOf(path2));
var planTasks = async (tool2, fields, texts, flags, { client, cwd, signal, pipe }, warn2) => {
  const first = flags.together ? tool2.file_fields.find((one) => one.max_files > 1) : tool2.file_fields[0];
  if (flags.together && !first)
    throw new UsageError(`${tool2.name} takes one file for each job, so --together does not fit.`);
  if (!first && texts.length > 0)
    throw new UsageError(`${tool2.name} takes no files.`);
  const isOneOf = first !== void 0 && tool2.needs_one_of.includes(first.name);
  const others = isOneOf ? tool2.needs_one_of.filter((name) => !isFile2(tool2, name)) : [];
  const instead = others.map((name) => fields[name]).filter((value) => !isEmpty(value));
  const isText3 = instead.length > 0 && !instead.some((value) => /^\s*https?:\/\/\S+\s*$/i.test(String(value)));
  if (first && texts.length === 0 && instead.length === 0 && (isOneOf || first.min_files > 0)) {
    const or = others.map((name) => ` Or give --option ${name}=….`).join("");
    throw new UsageError(`Say which files: paths, patterns, a folder or https:// links.${or}`);
  }
  const main = texts.length > 0 ? first : void 0;
  const isTogether = main !== void 0 && main.max_files > 1;
  const beside = [];
  for (const text of flags.file ?? []) {
    const [field, value] = pairOf(text, "--file", "subtitles=film.srt");
    if ([main?.name, "file", "files"].includes(field))
      throw new UsageError(`The files for \`${field}\` stand after the name of the tool, without --file.`);
    const most = tool2.file_fields.find((one) => one.name === field)?.max_files;
    if (!most)
      throw new UsageError(`${tool2.name} takes no file as \`${field}\`.`);
    if (beside.filter(([name]) => name === field).length === most)
      throw new UsageError(`${tool2.name} takes only ${most === 1 ? "one file" : `${most} files`} as \`${field}\`.`);
    if (value === "-")
      throw new UsageError("Only the file of the tool itself can come through the pipe, not one of --file.");
    const source = await sourceOf(value, cwd);
    if (!source)
      throw new UsageError(`No file at ${quotable(value)}.`);
    beside.push([field, source]);
  }
  const format = fields.from_format;
  const isPiped = main !== void 0 && texts.includes("-");
  if (isPiped && !tool2.input_schema.properties?.from_format)
    delete fields.from_format;
  checkFields(tool2, fields, /* @__PURE__ */ new Set([...main ? [main.name] : [], ...beside.map(([field]) => field)]));
  const out = await outOf(flags, cwd);
  const savesFiles = flags.wait && tool2.returns_files;
  if (out.pipe && flags.json)
    throw new UsageError("--json and --out - both write to the standard output. Take one of them.");
  if (out.pipe && !flags.wait)
    throw new UsageError("--no-wait only starts the job, so there is no result for the pipe. Leave --no-wait or --out - out.");
  if (!savesFiles && !out.pipe && (flags.out !== void 0 || flags.each))
    warn2(`${flags.wait ? `${tool2.name} makes no files` : "--no-wait only starts the jobs"}, so nothing is saved.`);
  const needsOut = savesFiles && flags.out === void 0;
  if (isTogether && needsOut)
    throw new UsageError("Say with --out what the one result becomes, such as --out all.pdf.");
  const isConvert = tool2.name === "convert" && !isTogether;
  const fits = async (endings2) => {
    const formats2 = new Set(isConvert ? [] : main?.accepts);
    if (isConvert)
      for await (const one of client.formats.list({ to: String(fields.to) }, { signal }))
        formats2.add(one.name);
    const fitting = /* @__PURE__ */ new Set();
    for (const ending of endings2) {
      const names = formats2.has(ending) || ending === "" ? [ending] : [];
      if (names.length === 0)
        for await (const one of client.formats.list({ from_format: ending }, { signal }))
          names.push(one.name);
      if (ending === "" ? fields.from_format !== void 0 : names.some((one) => formats2.has(one)))
        fitting.add(ending);
    }
    return fitting;
  };
  const found = main ? await expandInputs(texts, cwd, {
    out,
    needsOut,
    fits,
    wanted: isConvert ? `that can become ${fields.to}` : `that ${tool2.name} takes`,
    warn: warn2,
    piped: () => pipedIn(pipe, format)
  }) : [];
  const folderOf = ({ path: path2, below }) => out.folder ? join7(out.folder, isTogether ? "" : below) : path2 === void 0 ? cwd : dirname5(path2);
  const endings = fields.to ? [`.${fields.to}`, ".zip"] : void 0;
  const made = /* @__PURE__ */ new Set();
  for (const one of tool2.returns_files && !out.file && !out.pipe ? found : []) {
    if (!one.path || keyOf(dirname5(one.path)) !== keyOf(folderOf(one)))
      continue;
    for (const keepsEnding of [true, false]) {
      const name = { input: basename5(one.path), keepsEnding, more: `-${tool2.name}` };
      made.add(keyOf(join7(folderOf(one), bodyOf(name, "*"))));
    }
  }
  const isMade = ({ path: path2 = "" }) => [bare(path2), bare(path2).replace(/-\d+$/, "")].some((one) => made.has(keyOf(one))) && (!endings || endings.some((one) => keyOf(one) === keyOf(extname4(path2))));
  const sources = found.filter((one) => !isMade(one));
  const tasksOf = (sources2, kept = /* @__PURE__ */ new Map()) => {
    const taken = /* @__PURE__ */ new Map();
    const take = (path2, ending, whose) => taken.set(keyOf(path2), [...taken.get(keyOf(path2)) ?? [], [keyOf(ending), whose]]);
    const isTaken = (path2, ending, by) => (taken.get(keyOf(path2)) ?? []).some(([other, whose]) => (whose === void 0 || whose !== by) && (other === "*" || ending === "*" || other === keyOf(ending)));
    for (const { path: path2 } of [...sources2, ...beside.map(([, one]) => one)])
      if (path2)
        take(bare(path2), extname4(path2));
    for (const path2 of [...kept.values()].flat())
      take(bare(path2), extname4(path2));
    const isOurs = !isTogether && !fields.file_name;
    const local2 = sources2.flatMap((one) => isOurs && one.name ? [{ one, input: one.name, key: keyOf(one.path ?? one.name) }] : []).sort((a, b) => a.key < b.key ? -1 : 1);
    const stems = /* @__PURE__ */ new Map();
    for (const { one, input: input2 } of local2) {
      const key = keyOf(join7(folderOf(one), stemOf(input2)));
      stems.set(key, (stems.get(key) ?? 0) + 1);
    }
    const names = /* @__PURE__ */ new Map();
    for (const { one, input: input2 } of local2) {
      const stem = join7(folderOf(one), stemOf(input2));
      if (flags.each) {
        take(stem, "*", one);
        continue;
      }
      if (kept.has(one))
        continue;
      const keepsEnding = (stems.get(keyOf(stem)) ?? 0) > 1;
      const placesOf2 = (more2) => (endings ?? [extname4(input2), "*"]).map((ending) => {
        const path2 = join7(folderOf(one), bodyOf({ input: input2, keepsEnding, more: more2 }, ending));
        return { path: path2, ending };
      });
      const more = freeEnd(tool2.name, (end) => !placesOf2(end).some(({ path: path2, ending }) => isTaken(path2, ending)));
      for (const { path: path2, ending } of placesOf2(more))
        take(path2, ending, one);
      names.set(one, { input: input2, keepsEnding, more });
    }
    const taskOf = (files) => {
      const [first2] = files;
      const own = [...files, ...beside.map(([, one]) => one)];
      const name = first2 && names.get(first2);
      const place = {
        tool: tool2.name,
        ...out.file ? { file: out.file } : {},
        folder: first2 ? folderOf(first2) : out.folder ?? cwd,
        name,
        isTaken: (path2) => isTaken(bare(path2), extname4(path2), first2),
        each: flags.each === true,
        overwrite: flags.overwrite === true,
        ...out.pipe ? { pipe: true } : {}
      };
      const isKnown = savesFiles && !out.pipe && (out.file || name && fields.to);
      return {
        files: [...files.map((one) => [main?.name, one]), ...beside],
        place,
        expected: isKnown ? pathFor(place, `x.${fields.to}`) : void 0,
        isFixed: !flags.again && (own.length > 0 ? own.every((one) => one.fixed) : isText3)
      };
    };
    return !main || isTogether ? [taskOf(sources2)] : sources2.map((one) => taskOf([one]));
  };
  const check = (sources2, certain = sources2) => {
    if (main && isTogether) {
      const least = sources2.some(({ value }) => /^job_/.test(String(value))) ? 1 : main.min_files;
      if (sources2.length < least || sources2.length > main.max_files)
        throw new UsageError(`${tool2.name} takes ${main.min_files} to ${main.max_files} files, not ${sources2.length}.`);
      return;
    }
    if (certain.length > 1) {
      if (out.pipe)
        throw new UsageError(`--out - takes one result, but there are ${sources2.length}. Give --out a folder instead.`);
      if (out.file)
        throw new UsageError(`--out ${flags.out} is one file, but there are ${sources2.length} results. End it with / for a folder.`);
      if (flags.each && needsOut)
        throw new UsageError("With --each and several files, say with --out where the results go.");
      if (fields.file_name)
        throw new UsageError(`\`file_name\` names one result, but there are ${sources2.length}.`);
    }
    const seen = /* @__PURE__ */ new Map();
    for (const one of savesFiles && !out.pipe ? certain : []) {
      if (!one.name)
        continue;
      const key = keyOf(join7(folderOf(one), flags.each ? stemOf(one.name) : one.name));
      const other = seen.get(key);
      if (other)
        throw new UsageError(`The results of ${other.shown} and ${one.shown} would have the same names in ${folderOf(one)}. Give each its own --out, or the folder they are in: it keeps its subfolders.`);
      seen.set(key, one);
    }
  };
  const checkFirst = (looksBack) => {
    const places = new Set(sources.map((one) => keyOf(out.file ?? folderOf(one))));
    const isCertain = ({ path: path2 }) => !path2 || !places.has(keyOf(out.file ? path2 : dirname5(path2))) || endings?.every((one) => keyOf(one) !== keyOf(extname4(path2)));
    check(sources, looksBack ? sources.filter(isCertain) : sources);
  };
  return { sources, left: found.length - sources.length, tasksOf, check, checkFirst };
};

// node_modules/novitora/dist/run.js
import { createHmac, randomUUID } from "node:crypto";
import { readdir as readdir2 } from "node:fs/promises";
import { dirname as dirname6, join as join8 } from "node:path";
var EXIT_OK = 0;
var EXIT_FAILED = 1;
var EXIT_USAGE = 2;
var EXIT_REFUSED = 3;
var EXIT_NOT_READY = 4;
var EXIT_STOPPED = 130;
var nameOfWork = async (apiKey, tool2, fields, { files }) => {
  const parts = [];
  for (const [field, source] of files)
    parts.push([field, ...await source.identity()]);
  const options = Object.entries(fields).map(([name, value]) => [name, typeof value === "object" ? JSON.stringify(value) : String(value)]).sort(([a], [b]) => a < b ? -1 : 1);
  const work2 = JSON.stringify([tool2, options, parts]);
  return `cli-${createHmac("sha256", apiKey).update(work2).digest("hex")}`;
};
var describe = (error) => {
  const { code: code2, param, requestId } = error;
  const text = (value) => error instanceof NovitoraError && typeof value === "string" ? value : null;
  if (error instanceof UsageError)
    return { message: error.message, code: "wrong_command", param: null, request_id: null };
  return {
    message: error instanceof Error ? error.message : String(error),
    code: text(code2),
    param: text(param),
    request_id: text(requestId)
  };
};
var blankResult = (inputs = []) => ({
  inputs,
  job_id: null,
  status: "not_started",
  outputs: [],
  data: null,
  credits: null,
  warnings: [],
  error: null
});
var say = (io, text) => io.stderr(`novitora: ${oneLine(text)}
`);
var printPath = (io, path2) => io.stdout(`${oneLine(path2)}
`);
var sayError = (io, about2, error) => say(io, `${about2}${error.message}${error.request_id ? ` (request ${error.request_id})` : ""}`);
var NotReadyError = class extends NovitoraError {
  constructor(seconds2 = 0) {
    super(`It is not ready after ${plural(seconds2, "second")}.`);
  }
};
var hasCode = (error, codes) => codes.includes(error.code ?? "");
var isRefused = (error) => error instanceof APIError && [401, 403, 429].includes(error.status) || hasCode(error, ["insufficient_credits", "spending_cap_reached", "upload_limit_reached"]);
var exitOf = (error) => isRefused(error) ? EXIT_REFUSED : error instanceof NotReadyError ? EXIT_NOT_READY : EXIT_FAILED;
var isForAll = (error) => isRefused(error) || hasCode(error, [
  "unknown_option",
  "invalid_option",
  "missing_option",
  "no_longer_offered",
  "temporarily_unavailable",
  // The disk is full, or takes nothing.
  "ENOSPC",
  "EDQUOT",
  "EROFS"
]);
var plural = (count, one) => `${count} ${one}${count === 1 ? "" : "s"}`;
var inLanes = async (items, lanes, work2) => {
  const left = items.values();
  const lane = async () => {
    for (const item of left)
      await work2(item);
  };
  await Promise.all(Array.from({ length: Math.min(lanes, items.length) }, lane));
};
var firstOf = ({ files }) => files[0]?.[1];
var findEarlier = async (tasks, nameOf3, { lanes, needsData }, { client, signal }) => {
  const folders = /* @__PURE__ */ new Map();
  const mayBeHere = async ({ files, place: { file, folder, name } }) => {
    if (file)
      return await infoOf(file) !== void 0;
    const inside2 = folders.get(folder) ?? readdir2(folder).catch(() => []);
    folders.set(folder, inside2);
    const own = pathsOf(files.map(([, one]) => one));
    const start = name ? keyOf(stemOf(name.input)).slice(0, 50) : "";
    return (await inside2).some((one) => keyOf(one).startsWith(start) && !own.has(keyOf(join8(folder, one))));
  };
  const newestJob = async (reference) => {
    try {
      for await (const job of client.jobs.list({ reference, status: "succeeded", limit: 1 }, { signal }))
        return job;
    } catch (error) {
      if (!(error instanceof PermissionDeniedError))
        throw error;
    }
    return void 0;
  };
  const found = /* @__PURE__ */ new Map();
  await inLanes(tasks, lanes, async (task) => {
    if (signal.aborted || !await mayBeHere(task))
      return;
    const reference = await nameOf3(task).catch(() => void 0);
    const job = reference === void 0 ? void 0 : await newestJob(reference);
    if (!job)
      return;
    const { paths } = await resultsHere(client, job, task, placesOf(task).flat(), signal);
    const isShown = paths.length > 0 && needsData;
    const whole = isShown ? await client.jobs.get(job.id, {}, { signal }).catch(() => job) : job;
    found.set(firstOf(task), { job: whole, paths });
  });
  return found;
};
var isGone = (job) => job.outputs.some(({ status }) => status === "deleted");
var runTool = async (name, texts, flags, context) => {
  const { client, io, signal } = context;
  const tell = (text) => say(io, text);
  if (flags.options === "-" && texts.includes("-"))
    throw new UsageError("Only one thing can come through the pipe: a file or the options. Give the other one by its path or with --option.");
  const fields = await fieldsOf(flags, context.env, io.stdin);
  const tool2 = await toolOf(client, name, fields, signal);
  const formats2 = tool2.input_schema.properties?.to?.enum;
  if (fields.to && formats2?.length === 1)
    fields.to = formats2[0];
  const plan = await planTasks(tool2, fields, texts, flags, context, tell);
  const looksBack = tool2.returns_files && !fields.reference && flags.out !== "-";
  if (texts.includes("-"))
    plan.checkFirst(looksBack);
  await context.pipe.read(tool2.max_file_size, signal);
  const nameOf3 = (task) => nameOfWork(context.apiKey, tool2.name, fields, task);
  const found = looksBack ? await findEarlier(plan.tasksOf(plan.sources), nameOf3, { lanes: flags.concurrency, needsData: flags.json === true }, context) : /* @__PURE__ */ new Map();
  const isHere = new Set([...found.values()].flatMap(({ paths }) => paths.map(keyOf)));
  const own = plan.sources.filter(({ path: path2 }) => !path2 || !isHere.has(keyOf(path2)));
  const left = plan.left + plan.sources.length - own.length;
  if (left > 0)
    tell(`${plural(left, "file")} left out: an earlier run made ${left === 1 ? "it" : "them"}.`);
  plan.check(own);
  const stays = /* @__PURE__ */ new Map();
  const claimed = /* @__PURE__ */ new Set();
  const before = flags.wait && !flags.again ? plan.tasksOf(own) : [];
  for (const at2 of [0, 1, 2]) {
    for (const task of before) {
      const job = found.get(firstOf(task))?.job;
      const places = placesOf(task)[at2];
      if (!job || !places || stays.has(firstOf(task)))
        continue;
      if (flags.overwrite && !(isGone(job) && task.isFixed))
        continue;
      const { whole } = await resultsHere(client, job, task, places, signal, claimed);
      if (!whole)
        continue;
      stays.set(firstOf(task), whole);
      for (const path2 of whole)
        claimed.add(keyOf(path2));
    }
  }
  const tasks = plan.tasksOf(own, stays);
  const results = /* @__PURE__ */ new Map();
  const resultOf = (task) => {
    const known = results.get(task);
    if (known)
      return known;
    const result = blankResult(task.files.map(([, one]) => one.shown));
    results.set(task, result);
    return result;
  };
  const note = (task, { id, status, data, credits, warnings }) => Object.assign(resultOf(task), { job_id: id, status, data, credits, warnings });
  const isList = flags.json === true || flags.wait && !tool2.returns_files && tasks.length > 1;
  const give = (task, paths) => {
    resultOf(task).outputs = paths;
    if (!isList)
      for (const path2 of paths)
        printPath(io, path2);
  };
  const open4 = [];
  for (const task of tasks) {
    const job = found.get(firstOf(task))?.job;
    const paths = stays.get(firstOf(task));
    if (job && paths) {
      note(task, job);
      give(task, paths);
    } else
      open4.push(task);
  }
  if (tool2.returns_files && flags.wait) {
    const folders = open4.flatMap(({ place }) => place.pipe ? [] : [place.file === void 0 ? place.folder : dirname6(place.file)]);
    for (const folder of new Set(folders))
      await checkFolder2(folder);
  }
  const kept = tasks.length - open4.length;
  let done = kept;
  let unsent = 0;
  let isHopeless = false;
  const ends = [];
  const work2 = async (task) => {
    if (signal.aborted)
      return;
    const { inputs } = resultOf(task);
    if (isHopeless) {
      unsent++;
      const message = "Not sent, because another file failed for a reason that holds for all.";
      resultOf(task).error = { message, code: null, param: null, request_id: null };
      return;
    }
    const about2 = inputs.length === 0 ? "" : `${inputs.length > 2 ? plural(inputs.length, "file") : inputs.join(", ")}: `;
    let job;
    let reference;
    const update = (one) => {
      job = one;
      note(task, one);
    };
    try {
      if (flags.wait) {
        let goals = task.expected === void 0 ? [] : [task.expected];
        const earlier = found.get(firstOf(task))?.job;
        if (earlier && (!task.isFixed || isGone(earlier)))
          goals = await goalsOf(client, earlier, task.place, signal);
        for (const goal of goals)
          await checkFree(goal, flags.overwrite === true);
      }
      const many = new Set(tool2.file_fields.filter((one) => one.max_files > 1).map((one) => one.name));
      reference = await nameOf3(task);
      const input2 = { reference, ...fields };
      for (const [field, { value }] of task.files)
        input2[field] = many.has(field) ? [...input2[field] ?? [], value] : value;
      const options = { idempotencyKey: task.isFixed ? reference : `cli-${randomUUID()}`, signal };
      if (!flags.wait) {
        const started = await client.start(tool2.name, input2, options);
        update(started);
        if (!isList)
          io.stdout(`${started.id}
`);
        done++;
        return;
      }
      const maxWait = flags.maxWait === void 0 ? {} : { maxWait: flags.maxWait * 1e3 };
      const ended = await client.run(tool2.name, input2, { ...options, ...maxWait, onUpdate: update });
      for (const one of ended.warnings)
        tell(`${about2}${one.message}`);
      if (!hasEnded(ended))
        throw new NotReadyError(flags.maxWait);
      if (task.place.pipe && await pipeJob(client, ended, io, signal, tell)) {
        done++;
        return;
      }
      const isKnown = !flags.overwrite && found.get(firstOf(task))?.job.id === ended.id;
      const paths = await saveJob(client, ended, task.place, signal, { claimed, isKnown });
      give(task, paths);
      if (paths.length === 0 && !isList)
        io.stdout(`${JSON.stringify(ended.data, null, 2)}
`);
      done++;
    } catch (error) {
      if (signal.aborted) {
        if (task.isFixed || !reference)
          return;
        const own2 = fields.reference ? "" : ` --reference ${reference}`;
        if (job)
          tell(`${about2}goes on as ${job.id}. Get it with: novitora jobs wait ${job.id}`);
        else
          tell(`${about2}its job may go on. Look for it with: novitora jobs list${own2}`);
        return;
      }
      const told = describe(error);
      if (told.code === "job_canceled" || told.code === "already_deleted")
        told.message += " To run it anew, pass --again.";
      else if (job && !(error instanceof JobFailedError))
        told.message += `${hasEnded(job) ? " The job is done and paid." : ""} Get the result with: novitora jobs wait ${job.id} --out <path>`;
      resultOf(task).error = told;
      sayError(io, told.message.startsWith(`${inputs[0]} `) ? "" : about2, told);
      ends.push(exitOf(error));
      isHopeless ||= isForAll(error);
    }
  };
  await inLanes(open4, flags.concurrency, work2);
  if (isList)
    io.stdout(`${JSON.stringify(tasks.map(resultOf), null, 2)}
`);
  if (kept > 0) {
    const [were, them] = kept === 1 ? ["was", "it"] : ["were", "them"];
    tell(`${plural(kept, "result")} ${were} here already, so nothing was sent for ${them}. --again --overwrite makes ${them} anew.`);
  }
  const progress = `${done} of ${plural(tasks.length, "file")} ${flags.wait ? "done" : "started"}`;
  if (signal.aborted) {
    const isSafe = tasks.every((task) => task.isFixed);
    const next = flags.again ? "With --again the same command begins anew, and costs again" : `The same command goes on from here, ${isSafe ? "and nothing is paid twice" : "but it reads links anew, and that costs again"}`;
    tell(`stopped, ${progress}. ${next}.`);
    return EXIT_STOPPED;
  }
  const waiting = ends.filter((one) => one === EXIT_NOT_READY).length;
  const failed = ends.length - waiting;
  const parts = [
    progress,
    ...failed > 0 ? [`${failed} failed`] : [],
    ...waiting > 0 ? [`${waiting} not ready yet`] : [],
    ...unsent > 0 ? [`${unsent} not sent, because the answer would be the same`] : []
  ];
  if (tasks.length > 1 && parts.length > 1)
    tell(`${parts.join(", ")}.`);
  return [EXIT_REFUSED, EXIT_FAILED, EXIT_NOT_READY].find((one) => ends.includes(one)) ?? EXIT_OK;
};

// node_modules/novitora/dist/webhooks/listen.js
import { setTimeout as sleep2 } from "node:timers/promises";

// node_modules/novitora/dist/webhooks/deliver.js
import { createHmac as createHmac2 } from "node:crypto";
import * as http2 from "node:http";
import * as https2 from "node:https";

// node_modules/novitora/dist/webhooks/near.js
import { lookup } from "node:dns";
import { BlockList, isIP } from "node:net";
import { networkInterfaces } from "node:os";
import { promisify } from "node:util";
var NETWORK = new BlockList();
NETWORK.addSubnet("127.0.0.0", 8);
NETWORK.addSubnet("10.0.0.0", 8);
NETWORK.addSubnet("172.16.0.0", 12);
NETWORK.addSubnet("192.168.0.0", 16);
NETWORK.addAddress("::1", "ipv6");
NETWORK.addSubnet("fc00::", 7, "ipv6");
var isNear = (ip) => NETWORK.check(ip, isIP(ip) === 6 ? "ipv6" : "ipv4") || Object.values(networkInterfaces()).some((all) => all?.some(({ address }) => address === ip));
var FarError = class extends Error {
};
var lookupNear = (name, options, done) => {
  const host = name.toLowerCase().endsWith(".localhost") ? "localhost" : name;
  lookup(host, { ...options, all: true }, (error, found) => {
    const near = found?.filter(({ address }) => isNear(address)) ?? [];
    const [first] = near;
    if (error || !first)
      return done(error ?? new FarError(`${name} is not in this network.`), "", 0);
    if (options.all)
      done(null, near);
    else
      done(null, first.address, first.family);
  });
};
var findNear = promisify(lookupNear);
var nearAddress = async (text) => {
  const typed = text.trim();
  const address = /^[a-z][a-z0-9+.-]*:\/\//i.test(typed) ? typed : `http://${typed}`;
  const url = URL.canParse(address) ? new URL(address) : void 0;
  if (!url || !["http:", "https:"].includes(url.protocol))
    throw new UsageError(`"${quotable(text)}" is not an address such as localhost:3000/novitora.`);
  if (url.username || url.password)
    throw new UsageError("The address of your program cannot have a password in it.");
  if (["0.0.0.0", "[::]"].includes(url.hostname))
    url.hostname = "localhost";
  const host = url.hostname.replace(/^\[|\]$/g, "");
  const far = new UsageError(`${host} is not on this computer or in its network. An event holds links that open without a key, so it goes nowhere else. For a server on the internet, make a webhook: https://novitora.com/docs/api/webhooks`);
  if (isIP(host)) {
    if (!isNear(host))
      throw far;
    return url;
  }
  await findNear(host, { all: true }).catch((error) => {
    throw error instanceof FarError ? far : new UsageError(`There is no computer called ${host} here.`);
  });
  return url;
};

// node_modules/novitora/dist/webhooks/deliver.js
var TIMEOUT_MS = 15e3;
var MOST_BYTES = 16 * 1024;
var MOST_SHOWN = 200;
var FIRST_PAUSE_SECONDS = 5;
var LONGEST_PAUSE_SECONDS2 = 12 * 60 * 60;
var signed = (id, body, secret) => {
  const seconds2 = String(Math.floor(Date.now() / 1e3));
  const key = Buffer.from(secret.slice("whsec_".length), "base64");
  const signature = createHmac2("sha256", key).update(`${id}.${seconds2}.${body}`).digest("base64");
  return { "webhook-id": id, "webhook-timestamp": seconds2, "webhook-signature": `v1,${signature}` };
};
var post = (url, headers, body, signal) => new Promise((resolve6, reject) => {
  const began = performance.now();
  const options = {
    method: "POST",
    headers: { ...headers, "content-length": String(Buffer.byteLength(body)) },
    lookup: lookupNear,
    // One of its own: the shared one may send everything through a proxy.
    agent: false,
    signal
  };
  if (/^(.+\.)?localhost$|^127(\.\d+){3}$|^\[::1\]$/i.test(url.hostname))
    options.rejectUnauthorized = false;
  const request = (url.protocol === "https:" ? https2 : http2).request(url, options, (message) => {
    const ms = Math.round(performance.now() - began);
    const { statusCode: status = 0, headers: received } = message;
    const chunks = [];
    let size = 0;
    const end = () => {
      resolve6({ status, headers: received, body: Buffer.concat(chunks).toString("utf8"), ms });
      message.destroy();
    };
    message.on("error", end);
    if (status >= 200 && status < 300)
      return end();
    message.on("end", end);
    message.on("data", (chunk) => {
      chunks.push(chunk);
      size += chunk.length;
      if (size >= MOST_BYTES)
        end();
    });
  });
  request.on("error", reject);
  request.end(body);
});
var LETTERS = { lt: "<", gt: ">", quot: '"', "#39": "'", nbsp: " ", amp: "&" };
var firstLine = (type2, body) => {
  let text = body;
  if (/html/i.test(type2)) {
    text = text.replace(/<(head|style|script)\b[\s\S]*?<\/\1>/gi, "").replace(/<[^>]*>/g, "\n").replace(/&(lt|gt|quot|#39|nbsp|amp);/g, (_, name) => LETTERS[name]);
  } else if (/json/i.test(type2)) {
    try {
      text = JSON.stringify(JSON.parse(text));
    } catch {
    }
  } else if (type2 && !/^\s*text\//i.test(type2))
    return "";
  const line = text.split(/[\r\n]+/).find((one) => one.trim() !== "") ?? "";
  const plain = oneLine(line).trim();
  return plain.length > MOST_SHOWN ? `${plain.slice(0, MOST_SHOWN)}…` : plain;
};
var pauseSeconds = (status, asked) => {
  if (![429, 503].includes(status) || !asked)
    return FIRST_PAUSE_SECONDS;
  const seconds2 = /^\d+$/.test(asked) ? Number(asked) : Math.ceil((Date.parse(asked) - Date.now()) / 1e3);
  return Math.min(Math.max(seconds2 || 0, FIRST_PAUSE_SECONDS), LONGEST_PAUSE_SECONDS2);
};
var inWords = (seconds2) => seconds2 < 120 ? `${seconds2} s` : seconds2 < 7200 ? `${Math.round(seconds2 / 60)} min` : `${Math.round(seconds2 / 3600)} h`;
var again = (seconds2) => `   Novitora would try again after ${inWords(seconds2)}`;
var describe2 = ({ status, headers, body, ms }) => {
  const answer = `${status} in ${ms} ms`;
  if (status >= 200 && status < 300)
    return answer;
  const said = firstLine(String(headers["content-type"] ?? ""), body);
  const parts = [answer];
  if (status >= 300 && status < 400) {
    const { location } = headers;
    parts.push(`it leads to ${location ? oneLine(quotable(location)) : "another address"}, and redirects are not followed`);
  } else if (said)
    parts.push(`your server says: ${said}`);
  const next = status === 410 ? "   Novitora would not call this address again" : again(pauseSeconds(status, headers["retry-after"]));
  return parts.join("   ") + next;
};
var whyNot = (error, url) => {
  const { code: code2 } = error;
  if (code2 === "ECONNREFUSED")
    return `nothing listens at ${url.host}`;
  if (code2 === "ECONNRESET")
    return "the connection broke off";
  return error instanceof Error && error.message ? oneLine(error.message) : "the connection failed";
};
var deliver = async (event, { url, secret, signal }) => {
  const body = JSON.stringify(event);
  const headers = {
    "content-type": "application/json",
    "user-agent": "Novitora-Webhooks/1.0",
    ...signed(event.id, body, secret)
  };
  const clock = new AbortController();
  const timer = setTimeout(() => clock.abort(), TIMEOUT_MS);
  const stop2 = () => clock.abort();
  signal.addEventListener("abort", stop2, { once: true });
  try {
    signal.throwIfAborted();
    const answer = await post(url, headers, body, clock.signal);
    signal.throwIfAborted();
    return { status: answer.status, text: describe2(answer) };
  } catch (error) {
    signal.throwIfAborted();
    const why = clock.signal.aborted ? `within ${TIMEOUT_MS / 1e3} seconds` : `(${whyNot(error, url)})`;
    return { status: null, text: `no answer ${why}${again(FIRST_PAUSE_SECONDS)}` };
  } finally {
    clearTimeout(timer);
    signal.removeEventListener("abort", stop2);
  }
};
var pad = (value) => String(value).padStart(2, "0");
var lineOf = (event, { text }) => {
  const now2 = /* @__PURE__ */ new Date();
  const time = [now2.getHours(), now2.getMinutes(), now2.getSeconds()].map(pad).join(":");
  return `${time}  ${event.type.padEnd(14)}  ${event.data.id}  ${text}
`;
};

// node_modules/novitora/dist/webhooks/settings.js
import { randomBytes as randomBytes4 } from "node:crypto";
import { link, mkdir as mkdir3, readFile as readFile2, rename as rename3, rm as rm5, writeFile as writeFile2 } from "node:fs/promises";
import { homedir as homedir2 } from "node:os";
import { dirname as dirname7, join as join9 } from "node:path";
var pathIn = (env3) => {
  const windows = process.platform === "win32" ? env3.APPDATA : void 0;
  return join9(env3.XDG_CONFIG_HOME || windows || join9(homedir2(), ".config"), "novitora", "webhook.json");
};
var read = async (path2) => {
  let text;
  try {
    text = await readFile2(path2, "utf8");
  } catch (error) {
    if (error.code === "ENOENT")
      return void 0;
    throw error;
  }
  try {
    const { secret, to } = JSON.parse(text);
    if (typeof secret === "string" && /^whsec_[A-Za-z0-9+/]{43}=$/.test(secret))
      return { secret, ...typeof to === "string" ? { to } : {} };
  } catch {
  }
  throw new UsageError(`${path2} holds no secret any more. Delete it, and a new secret is made.`);
};
var write = async (path2, settings, isFirst) => {
  await mkdir3(dirname7(path2), { recursive: true, mode: 448 });
  const part = `${path2}.${randomBytes4(6).toString("hex")}`;
  try {
    await writeFile2(part, `${JSON.stringify(settings, null, 2)}
`, { flag: "wx", mode: 384 });
    if (!isFirst)
      return await rename3(part, path2);
    await link(part, path2).catch((error) => {
      if (error.code !== "EEXIST")
        return rename3(part, path2);
    });
  } finally {
    await rm5(part, { force: true });
  }
};
var settingsOf = async (env3, to) => {
  const path2 = pathIn(env3);
  try {
    const known = await read(path2);
    if (!known)
      await write(path2, { secret: `whsec_${randomBytes4(32).toString("base64")}` }, true);
    const settings = known ?? await read(path2);
    if (to !== void 0 && settings.to !== to) {
      settings.to = to;
      await write(path2, settings, false);
    }
    return { ...settings, isNew: !known };
  } catch (error) {
    if (error instanceof UsageError)
      throw error;
    const { code: code2 } = error;
    throw new UsageError(`The secret for this computer cannot be kept in ${path2} (${code2}). XDG_CONFIG_HOME names another folder.`);
  }
};

// node_modules/novitora/dist/webhooks/listen.js
var EVERY_MS = 2e3;
var BATCHES_EVERY = 5;
var OVERLAP_MS = 6e4;
var LANES = 8;
var READS_EACH_LOOK = 20;
var LOOK = { retries: false, timeout: 1e4 };
var UNITS = { s: 1e3, m: 6e4, h: 36e5, d: 864e5 };
var durationOf = (text) => {
  const [, count, unit] = /^(\d+)([smhd])$/.exec(text.trim()) ?? [];
  const ms = Number(count) * (UNITS[unit ?? ""] ?? Number.NaN);
  if (!(ms <= 36500 * 864e5))
    throw new UsageError(`--since is a time such as 30m, 1h or 2d, not "${quotable(text)}".`);
  return ms;
};
var eventsOf = (texts = []) => {
  const names = texts.flatMap((one) => one.split(",")).map((one) => one.trim());
  const wrong = names.find((one) => !EVENTS.includes(one));
  if (wrong !== void 0)
    throw new UsageError(`There is no event "${quotable(wrong)}". There are ${EVENTS.join(", ")}.`);
  return new Set(names.length > 0 ? names : EVENTS);
};
var sightOf = ({ test, caller }) => {
  const world = test ? "test" : "live";
  const other = test ? "live" : "test";
  const name = `"${oneLine(caller.name)}"`;
  if (caller.type === "app")
    return `Signed in with ${name} (${world}). It sees only the ${world} jobs that ${name} itself started for you. If your program uses an API key, use that key here.`;
  const whose = { team: "a key of the team", person: "a personal key" }[caller.owner] ?? "a key";
  const key = `Uses the key ${name} (${world}, ${whose}, ${caller.scopes.includes("read") ? "with" : "without"} the right "read").`;
  const not = `It sees no ${other} jobs.`;
  if (!caller.scopes.includes("read"))
    return `${key} It sees only the ${world} jobs that this key itself started. If your program uses another key, use that one here, or one of the team with the right "read".`;
  if (caller.owner === "person")
    return `${key} It sees the ${world} jobs that its owner started, with any key or app. ${not} If your program uses a key of the team, use that one here.`;
  if (caller.owner === "team")
    return `${key} It sees every ${world} job of the team, whoever started it. ${not}`;
  return key;
};
var timeOfTheApi = async (client, options) => {
  try {
    await client.jobs.get("job_0", {}, options);
  } catch (error) {
    if (!(error instanceof NotFoundError))
      throw error;
    const time = Date.parse(error.headers.get("date") ?? "");
    if (!Number.isNaN(time))
      return time;
  }
  throw new Error("The API did not say what time it is.");
};
var usualOf = ({ name }) => name === "job" ? 1 : BATCHES_EVERY;
var listen = async (flags, context, everyMs = EVERY_MS) => {
  const { client, io, env: env3 } = context;
  const url = await nearAddress(flags.to);
  const wanted = eventsOf(flags.events);
  const since = flags.since === void 0 ? void 0 : durationOf(flags.since);
  const { secret } = await settingsOf(env3, url.href);
  const end = new AbortController();
  const stop2 = () => end.abort();
  context.signal.addEventListener("abort", stop2, { once: true });
  const { signal } = end;
  const head = (text) => io.stderr(`${oneLine(text)}
`);
  let isAway = false;
  const ask2 = async (call, pause = everyMs) => {
    for (; ; ) {
      const own = new AbortController();
      const cut = () => own.abort();
      signal.addEventListener("abort", cut, { once: true });
      try {
        signal.throwIfAborted();
        const answer = await call({ ...LOOK, signal: own.signal });
        if (isAway)
          say(io, "the API answers again. Nothing was missed.");
        isAway = false;
        return answer;
      } catch (error) {
        const isNo = error instanceof APIError && error.status < 500 && ![408, 425, 429].includes(error.status);
        if (signal.aborted || isNo || !(error instanceof NovitoraError))
          throw error;
        if (!isAway)
          sayError(io, "the API does not answer, so this tries again until it does. ", describe(error));
        isAway = true;
        const asked = error instanceof APIError ? (error.retryAfter ?? 0) * 1e3 : 0;
        await sleep2(Math.max(pause, asked), void 0, { signal });
      } finally {
        signal.removeEventListener("abort", cut);
      }
    }
  };
  const waiting = [];
  let busy = 0;
  let nextRead = 0;
  let fail2 = () => {
  };
  const failed = new Promise((_, reject) => {
    fail2 = reject;
  });
  const hand = async ({ name, id }) => {
    const now2 = performance.now();
    nextRead = Math.max(nextRead + everyMs / READS_EACH_LOOK, now2);
    if (nextRead > now2)
      await sleep2(nextRead - now2, void 0, { signal });
    const read2 = async (options) => {
      try {
        if (name === "job")
          return await client.jobs.get(id, {}, options);
        return await client.batches.get(id, {}, options);
      } catch (error) {
        if (error instanceof NotFoundError)
          return void 0;
        throw error;
      }
    };
    const ended = await ask2(read2);
    if (!ended)
      return say(io, `${id} was deleted before its event went out.`);
    const event = eventOf(name, ended);
    io.stdout(lineOf(event, await deliver(event, { url, secret, signal })));
  };
  const fill = () => {
    while (busy < LANES && !signal.aborted) {
      const one = waiting.shift();
      if (!one)
        return;
      busy++;
      hand(one).then(() => {
        busy--;
        fill();
      }, fail2);
    }
  };
  const look = async (kind) => {
    const pause = usualOf(kind) * everyMs;
    const query = { finished: true, finished_after: new Date(kind.from).toISOString(), limit: 100 };
    const now2 = kind.pages > 1 ? await ask2((options) => timeOfTheApi(client, options), pause) : 0;
    let count = 0;
    const found = await ask2(async (options) => {
      count = 0;
      const news = /* @__PURE__ */ new Map();
      const add = (id, status, at2, isAlone = true) => {
        count++;
        if (kind.seen.has(id))
          return;
        const isWanted = isAlone && wanted.has(`${kind.name}.${status}`);
        news.set(id, { name: kind.name, id, at: Date.parse(at2 ?? ""), isWanted });
      };
      if (kind.name === "batch") {
        for await (const one of client.batches.list(query, options))
          add(one.id, one.status, one.finished_at);
      } else {
        for await (const one of client.jobs.list(query, options))
          add(one.id, one.status, one.finished_at, !one.batch_id);
      }
      return [...news.values()];
    }, pause);
    kind.pages = found.length > 0 ? 1 : Math.ceil(count / 100);
    let newest = Math.max(kind.from + OVERLAP_MS, now2);
    for (const { id, at: at2 } of found) {
      kind.seen.set(id, at2);
      newest = Math.max(newest, at2);
    }
    kind.from = newest - OVERLAP_MS;
    for (const [id, at2] of kind.seen)
      if (at2 < kind.from)
        kind.seen.delete(id);
    return found.reverse().filter((one) => one.isWanted).sort((a, b) => a.at - b.at);
  };
  const watch = async () => {
    const account = await client.account.get({ signal });
    head(sightOf(account));
    head(`Secret for this computer: ${secret}   (set it as NOVITORA_WEBHOOK_SECRET)`);
    const start = await timeOfTheApi(client, { signal }) - (since ?? 0);
    const names = ["job", "batch"].filter((name) => [...wanted].some((one) => one.startsWith(name)));
    const kinds = names.map((name) => ({ name, from: start - OVERLAP_MS, pages: 1, seen: /* @__PURE__ */ new Map() }));
    const give = (found) => {
      for (const one of found)
        if (one.at >= start)
          waiting.push(one);
      fill();
    };
    for (const kind of kinds)
      give(await look(kind));
    head(`Waits for events and hands them to ${quotable(url.href)}. Ctrl-C ends it.`);
    const follow = async (kind) => {
      for (let next = performance.now(); ; ) {
        const looks = Math.max(usualOf(kind), kind.pages > 1 ? kind.pages + 1 : 1);
        next = Math.max(next + everyMs * looks, performance.now());
        await sleep2(Math.max(next - performance.now(), 0), void 0, { signal });
        give(await look(kind));
      }
    };
    return await Promise.race(kinds.map(follow));
  };
  try {
    return await Promise.race([watch(), failed]);
  } finally {
    const left = waiting.length + busy;
    end.abort();
    context.signal.removeEventListener("abort", stop2);
    if (left > 0)
      say(io, `${left} ${left === 1 ? "event was" : "events were"} not handed over. With --since they come again.`);
  }
};

// node_modules/novitora/dist/webhooks/trigger.js
var trigger = async (name, flags, { io, env: env3, signal }) => {
  const type2 = name ?? (flags.code === void 0 ? "job.succeeded" : "job.failed");
  const types = [...EVENTS, TEST_EVENT];
  if (!types.includes(type2))
    throw new UsageError(`There is no event "${quotable(type2)}". There are ${types.join(", ")}.`);
  if (flags.code !== void 0 && type2 !== "job.failed")
    throw new UsageError("--code says why a job failed, so it goes with job.failed.");
  const code2 = flags.code ?? "file_damaged";
  if (!/^[a-z][a-z0-9_]*$/.test(code2))
    throw new UsageError("--code is a code such as password_required.");
  const given = flags.to === void 0 ? void 0 : await nearAddress(flags.to);
  const { secret, to, isNew } = await settingsOf(env3);
  const tellSecret = () => io.stderr(`Secret for this computer: ${secret}   (set it as NOVITORA_WEBHOOK_SECRET)
`);
  if (isNew)
    tellSecret();
  if (!given && to === void 0)
    throw new UsageError("Say with --to where your program listens, such as --to localhost:3000/novitora.");
  const url = given ?? await nearAddress(to);
  if (!given)
    say(io, `hands it to ${quotable(url.href)}, as the last \`listen\` did.`);
  const event = sampleEvent(type2, { code: code2, isLate: flags.late === true, now: Date.now() });
  const signs = flags.wrongSignature ? `whsec_${Buffer.alloc(32).toString("base64")}` : secret;
  const statuses = [];
  for (let count = flags.twice ? 2 : 1; count > 0; count--) {
    const outcome = await deliver(event, { url, secret: signs, signal });
    io.stdout(lineOf(event, outcome));
    statuses.push(outcome.status);
  }
  const isTaken = statuses.every((one) => one !== null && one >= 200 && one < 300);
  const isRefused2 = statuses.every((one) => one !== null && [400, 401, 403].includes(one));
  if (flags.wrongSignature) {
    if (isTaken)
      say(io, "your program took an event with a wrong signature. Anybody could send it one, so it has to check them first.");
    else if (isRefused2)
      say(io, "that is right: the signature was wrong, and your program refused the event.");
    else if (!statuses.includes(null))
      say(io, "a program that checks the signature answers 400, 401 or 403 here.");
    return isRefused2 ? EXIT_OK : EXIT_FAILED;
  }
  if (isTaken && flags.twice)
    say(io, `both calls had the id ${event.id}. Your program has to count that event once.`);
  if (!isNew && isRefused2)
    tellSecret();
  return isTaken ? EXIT_OK : EXIT_FAILED;
};

// node_modules/novitora/dist/program.js
var wholeNumber = (value) => {
  if (!/^[1-9]\d*$/.test(value))
    throw new InvalidArgumentError("It has to be a whole number of 1 or more.");
  return Number(value);
};
var seconds = (value) => {
  if (!/^\d+(\.\d+)?$/.test(value))
    throw new InvalidArgumentError("It has to be a number of seconds.");
  return Number(value);
};
var collect = (value, previous = []) => [...previous, value];
var readStdin = async () => {
  let text = "";
  process.stdin.setEncoding("utf8");
  for await (const chunk of process.stdin)
    text += chunk;
  return text;
};
var processIo = {
  stdout: (text) => process.stdout.write(text),
  stderr: (text) => process.stderr.write(text),
  stdin: readStdin,
  stdinBytes: () => process.stdin,
  stdoutBytes: (bytes) => new Promise((resolve6, reject) => {
    process.stdout.write(bytes, (error) => error ? reject(error) : resolve6());
  }),
  isTerminal: {
    get stdin() {
      return process.stdin.isTTY === true;
    },
    get stdout() {
      return process.stdout.isTTY === true;
    }
  }
};
var EXAMPLES = `
Examples:
  $ export NOVITORA_API_KEY=nvt_live_eu_...
  $ novitora convert report.docx --to pdf
  $ novitora convert "docs/*.docx" --to pdf --out build/pdf
  $ novitora run compress-image photos --out small
  $ novitora run merge-pdf cover.pdf report.pdf --out all.pdf
  $ novitora run split-pdf https://example.com/book.pdf -O every=6 --each --out chapters/
  $ novitora tools compress-pdf
  $ novitora listen --to localhost:3000/novitora
  $ cat report.docx | novitora convert - --from docx --to pdf --out - > report.pdf

A folder stands for all files in it that fit, those of its subfolders too, and --out keeps the subfolders.
After a stop or a crash the same command goes on where it was, and nothing is paid twice. With --json, \`run\` and \`convert\` print a
list with an entry for each job: \`error\` says why one failed. Nothing ever asks a question.
Something does not work? \`novitora doctor\` looks at the key, the network and the folder, and says what to do.

Exit codes: 0 done, 1 a file failed, 2 wrong command line, 3 key, credits or a limit, 4 not ready within --max-wait,
130 stopped.

Docs: https://novitora.com/docs/api/cli`;
var buildProgram = (run2, io, pipe, heard, done) => {
  const env3 = run2.env ?? process.env;
  const cwd = run2.cwd ?? process.cwd();
  const signal = run2.signal ?? new AbortController().signal;
  const program2 = new Command();
  program2.name("novitora").description("Convert, compress, merge, split and edit files with the Novitora API.").version(VERSION2, "-v, --version").showHelpAfterError("Add --help to see how it is used.").exitOverride().configureOutput({ writeOut: io.stdout, writeErr: io.stderr }).addHelpText("after", EXAMPLES).hook("preSubcommand", (_, one) => {
    heard.command = [one.name()];
  });
  const contextFor = (needsKey = true) => {
    const apiKey = env3.NOVITORA_API_KEY?.trim();
    if (needsKey && !apiKey) {
      throw new UsageError("There is no API key: set NOVITORA_API_KEY. Make a key at https://novitora.com/account/api-keys.");
    }
    try {
      const client = new Novitora({
        apiKey: apiKey || null,
        ...env3.NOVITORA_BASE_URL ? { baseURL: env3.NOVITORA_BASE_URL } : {},
        // NOVITORA_USER_AGENT: a program that runs this one, such as our GitHub Action, puts its name first.
        userAgent: [env3.NOVITORA_USER_AGENT, `novitora-cli/${VERSION2}`].filter(Boolean).join(" "),
        ...run2.client
      });
      return { client, apiKey: apiKey ?? "", io, env: env3, cwd, signal, pipe };
    } catch (error) {
      throw new UsageError(error.message.replace(/^baseURL\b/, "NOVITORA_BASE_URL"));
    }
  };
  const print = (value) => io.stdout(`${JSON.stringify(value, null, 2)}
`);
  const withRunOptions = (command) => command.option("-t, --to <format>", "the format to make, such as pdf, webp or mp3").option("-f, --from <format>", "the format of the files, when their names do not say it").option("-O, --option <name=value>", "an option of the tool; repeat it for more", collect).option("-E, --option-env <name=VARIABLE>", "an option from an environment variable, such as a password", collect).option("--options <json>", "options as a JSON object; - reads it from the standard input").option("-F, --file <field=path>", "a file for another field of the tool, such as subtitles=film.srt", collect).option("-o, --out <path>", "a folder for the results, or the file when there is one result; - writes it to the standard output").option("--each", "save every file of a job on its own instead of one ZIP").option("--together", "one job with all the files, such as several pictures in one PDF").option("--overwrite", "replace files that exist").option("--again", "do the same work once more; it costs again").option("--json", "print one JSON list instead of paths").option("--no-wait", "only start the jobs and print their ids").option("--max-wait <seconds>", "stop waiting for a job after this long; the job goes on", seconds).option("-c, --concurrency <number>", "files at the same time", wholeNumber, 8);
  withRunOptions(program2.command("run")).description("Run a tool on files, folders, patterns or https:// links. `novitora tools` lists the tools.").argument("<tool>", "such as compress-pdf").argument("[files...]", 'such as report.pdf, photos/ or "docs/*.docx"; - reads the standard input').action(async (tool2, files, flags) => done(await runTool(tool2, files, flags, contextFor())));
  withRunOptions(program2.command("convert")).description("Turn files into another format. Short for `novitora run convert`.").argument("[files...]", 'such as report.docx, letters/ or "docs/*.docx"; - reads the standard input').action(async (files, flags) => done(await runTool("convert", files, flags, contextFor())));
  program2.command("tools").description("List the tools, or show what one of them takes.").argument("[tool]").option("-f, --from <format>", "for convert: only what fits files of this format").option("-t, --to <format>", "for convert: only what fits this new format").option("--json", "print as JSON").action(async (name, flags) => {
    const { client } = contextFor(false);
    if (!name) {
      const all = [];
      for await (const one of client.tools.list({}, { signal }))
        all.push(one);
      if (flags.json)
        return print(all);
      const width = Math.max(...all.map((one) => one.name.length));
      for (const one of all)
        io.stdout(`${one.name.padEnd(width)}  ${one.title}
`);
      return;
    }
    const tool2 = await toolOf(client, name, { to: flags.to, from_format: flags.from }, signal);
    if (flags.json)
      return print(tool2);
    io.stdout(`${tool2.name}: ${tool2.description}
`);
    const files = new Set(tool2.file_fields.map((one) => one.name));
    for (const one of tool2.file_fields) {
      const count = one.max_files > 1 ? `up to ${one.max_files} files: ` : "";
      io.stdout(`
  ${one.name}  (${count}${one.accepts.join(", ")})
`);
    }
    for (const { properties = {}, required = [] } of [tool2.input_schema, tool2.settings_schema]) {
      for (const [option, field] of Object.entries(properties)) {
        if (files.has(option))
          continue;
        const values = field.enum ?? field["x-extensible-enum"] ?? [field.type ?? []].flat();
        const facts = [values.join(" | ")];
        if (required.includes(option))
          facts.push("required");
        if (field.default !== void 0 && field.default !== null)
          facts.push(`${JSON.stringify(field.default)} when left out`);
        io.stdout(`
  ${option}  (${facts.join(", ")})
    ${field.description ?? ""}
`);
      }
    }
    if (tool2.needs_one_of.length > 0)
      io.stdout(`
At least one of these is needed: ${tool2.needs_one_of.join(", ")}
`);
    io.stdout(`
${tool2.docs_url}
`);
  });
  program2.command("formats").description("List what can be turned into what.").option("-f, --from <format>", "only from this format").option("-t, --to <format>", "only what can become this format").option("--json", "print as JSON").action(async (flags) => {
    const { client } = contextFor(false);
    const query = { ...flags.from ? { from_format: flags.from } : {}, ...flags.to ? { to: flags.to } : {} };
    const found = [];
    for await (const one of client.formats.list(query, { signal }))
      found.push(one);
    if (flags.json)
      print(found);
    else
      for (const one of found)
        io.stdout(`${one.name} -> ${flags.to ?? one.converts_to.join(", ")}
`);
    if (found.length === 0) {
      say(io, "There is no such conversion.");
      done(EXIT_FAILED);
    }
  });
  const jobs = program2.command("jobs").description("List, read, fetch, cancel or delete jobs.").hook("preSubcommand", (_, one) => {
    heard.command = ["jobs", one.name()];
  });
  jobs.command("list").description("List the newest jobs.").option("--status <status>", "only jobs in this state, such as failed").option("--tool <tool>", "only jobs of this tool").option("--reference <text>", "only jobs with this reference").option("-n, --limit <number>", "how many", wholeNumber, 20).option("--json", "print as JSON").action(async (flags) => {
    const { json, limit, ...query } = flags;
    const found = [];
    for await (const one of contextFor().client.jobs.list({ ...query, limit: Math.min(limit, 100) }, { signal })) {
      found.push(one);
      if (found.length >= limit)
        break;
    }
    if (json)
      return print(found);
    for (const one of found)
      io.stdout(`${one.id}  ${one.status.padEnd(9)}  ${one.created_at}  ${one.tool}
`);
  });
  jobs.command("get").description("Print a job as JSON.").argument("<id>").option("--json", "print as JSON, which it does in any case").action(async (id) => {
    const job = await contextFor().client.jobs.get(id, {}, { signal });
    print(job);
    if (job.status === "failed")
      done(EXIT_FAILED);
  });
  jobs.command("wait").description("Wait for a job and save its result.").argument("<id>").option("-o, --out <path>", "a folder, or the file to save it as; - is the standard output; else the current folder").option("--each", "save every file on its own instead of one ZIP").option("--overwrite", "replace files that exist").option("--max-wait <seconds>", "stop waiting after this long; the job goes on", seconds).option("--json", "print one JSON list instead of paths").action(async (id, flags) => {
    const context = contextFor();
    const out = await outOf(flags, cwd);
    if (out.pipe && flags.json)
      throw new UsageError("--json and --out - both write to the standard output. Take one of them.");
    const folder = out.folder ?? (out.file ? dirname8(out.file) : cwd);
    if (flags.out !== void 0 && !out.pipe)
      await checkFolder2(folder);
    if (out.file)
      await checkFree(out.file, flags.overwrite === true);
    const maxWait = flags.maxWait === void 0 ? {} : { maxWait: flags.maxWait * 1e3 };
    const result = { ...blankResult(), job_id: id };
    const note = ({ inputs, status, data, credits, warnings }) => Object.assign(result, { inputs: inputs.map(({ name }) => name), status, data, credits, warnings });
    try {
      const job = await context.client.wait(id, { signal, ...maxWait, onUpdate: note });
      note(job);
      if (!hasEnded(job))
        throw new NotReadyError(flags.maxWait);
      if (out.pipe && await pipeJob(context.client, job, io, signal, (text) => say(io, text)))
        return;
      if (job.output_count > 0 && !out.pipe)
        await checkFolder2(folder);
      const place = {
        folder,
        name: void 0,
        isTaken: () => false,
        tool: job.tool,
        overwrite: flags.overwrite === true,
        each: flags.each === true,
        ...out
      };
      result.outputs = await saveJob(context.client, job, place, signal);
      if (flags.json)
        return print([result]);
      for (const path2 of result.outputs)
        printPath(io, path2);
      if (result.outputs.length === 0)
        print(job.data);
    } catch (error) {
      if (!flags.json || signal.aborted)
        throw error;
      result.error = describe(error);
      sayError(io, "", result.error);
      print([result]);
      done(error instanceof UsageError ? EXIT_USAGE : exitOf(error));
    }
  });
  jobs.command("cancel").description("Stop a job.").argument("<id>").option("--json", "print the job as JSON").action(async (id, flags) => {
    const job = await contextFor().client.jobs.cancel(id, { signal });
    if (flags.json)
      return print(job);
    io.stdout(`${job.status}
`);
  });
  jobs.command("delete").description("Delete a job with its files now, not after 24 hours.").argument("<id>").option("--json", "print as JSON").action(async (id, flags) => {
    await contextFor().client.jobs.delete(id, { signal });
    if (flags.json)
      return print({ id, deleted: true });
    io.stdout("deleted\n");
  });
  program2.command("listen").description("Receive webhooks on this computer: each job that ends goes to your program as a signed event.").requiredOption("--to <address>", "where your program listens, such as localhost:3000/novitora").option("--events <types>", "only these, such as job.failed,batch.finished; repeat it for more", collect).option("--since <time>", "also what ended before now, such as 30m, 1h or 2d").action(async (flags) => {
    await listen(flags, contextFor(), run2.lookEvery);
  });
  program2.command("trigger").description("Send your program a sample event, without a job and without a key.").argument("[type]", "such as job.succeeded, job.failed or batch.finished").option("--to <address>", "where your program listens; that of the last `novitora listen` when left out").option("--code <code>", "why the job failed, such as password_required").option("--late", "an event that comes a day late: its files are deleted").option("--twice", "the same event two times").option("--wrong-signature", "an event that your program has to refuse").action(async (type2, flags) => done(await trigger(type2, flags, { io, env: env3, signal })));
  program2.command("account").description("Show credits and limits as JSON.").option("--json", "print as JSON, which it does in any case").action(async () => print(await contextFor().client.account.get({ signal })));
  program2.command("doctor").description("Look at the version, the key, the network and the folder, and say what to do. Shows no key.").option("--json", "print as JSON").action(async (flags) => {
    const report3 = await examine({ env: env3, cwd, signal, ...run2.client ? { client: run2.client } : {} });
    if (flags.json)
      print(report3);
    else
      io.stdout(linesOf(report3));
    const failed = report3.checks.filter(({ status }) => status === "fail").map(({ name }) => name);
    if (failed.length > 0)
      done(failed.some((one) => one === "key" || one === "credits") ? EXIT_REFUSED : EXIT_FAILED);
  });
  program2.command("completion").description("Print the script that lets the Tab key complete commands, tools, options and formats.").addArgument(new Argument("<shell>").choices(Object.keys(SCRIPTS))).action((shell) => {
    io.stdout(SCRIPTS[shell]);
  });
  return program2;
};
var wantsJson = (argv) => {
  const end = argv.indexOf("--");
  return (end < 0 ? argv : argv.slice(0, end)).includes("--json");
};
var LISTS = ["run", "convert", "jobs wait"];
var offer = async (argv, program2, options, io) => {
  const env3 = options.env ?? process.env;
  const address = env3.NOVITORA_BASE_URL ? { baseURL: env3.NOVITORA_BASE_URL } : {};
  const client = new Novitora({ apiKey: null, ...address, userAgent: `novitora-cli/${VERSION2}`, ...options.client });
  io.stdout(await complete(program2, argv, client, env3, options.signal ?? new AbortController().signal));
};
var run = async (argv, options = {}) => {
  const io = { ...processIo, ...options.io };
  const pipe = new PipedFile(io);
  const heard = { command: [] };
  let code2 = EXIT_OK;
  const program2 = buildProgram(options, io, pipe, heard, (one) => {
    code2 = one;
  });
  const tellJson = (error) => {
    if (!wantsJson(argv))
      return;
    const answer = LISTS.includes(heard.command.join(" ")) ? [{ ...blankResult(), error }] : { error };
    io.stdout(`${JSON.stringify(answer, null, 2)}
`);
  };
  try {
    if (argv[0] === "__complete")
      await offer(argv.slice(1), program2, options, io).catch(() => {
      });
    else
      await program2.parseAsync(argv, { from: "user" });
    return code2;
  } catch (error) {
    if (options.signal?.aborted) {
      say(io, "stopped.");
      tellJson({ message: "Stopped.", code: "stopped", param: null, request_id: null });
      return EXIT_STOPPED;
    }
    if (error instanceof CommanderError) {
      if (error.exitCode === 0)
        return EXIT_OK;
      const message = oneLine(error.message.replace(/^error: /, ""));
      tellJson({ message, code: "wrong_command", param: null, request_id: null });
      return EXIT_USAGE;
    }
    const told = describe(error);
    tellJson(told);
    if (error instanceof UsageError) {
      say(io, error.message);
      return EXIT_USAGE;
    }
    sayError(io, "", told);
    return exitOf(error);
  } finally {
    await pipe.remove();
  }
};

// src/main.ts
var { env: env2 } = process;
var workspace = env2.GITHUB_WORKSPACE || process.cwd();
var InputError = class extends Error {
};
var input = (name) => (env2[`INPUT_${name.toUpperCase()}`] ?? "").trim();
var filled = (name) => {
  const value = input(name);
  if (!value) throw new InputError(`${name} is empty. Is a variable not set?`);
  return value;
};
var linesOf2 = (text) => text.split("\n").map((line) => line.trim()).filter((line) => line !== "");
var flag = (name) => {
  const value = input(name).toLowerCase();
  if (!["", "true", "false"].includes(value)) throw new InputError(`${name} has to be true or false.`);
  return value === "true" ? [`--${name}`] : [];
};
var optionsOf2 = (text) => {
  if (text.startsWith("{")) return text;
  const pairs2 = linesOf2(text).map((line, at2) => {
    const [, name, value] = /^(\w+)\s*=\s*(.*)$/.exec(line) ?? [];
    if (name === void 0)
      throw new InputError(
        `Line ${at2 + 1} of options is not name=value. Write the options as JSON when a text has several lines.`
      );
    return [name, value];
  });
  return JSON.stringify(Object.fromEntries(pairs2));
};
var tellRunner = (command, text) => {
  const line = text.replaceAll("%", "%25").replaceAll("\r", "%0D").replaceAll("\n", "%0A");
  console.log(`::${command}::${line}`);
};
console.warn = (text) => tellRunner("warning title=Novitora", withoutControls(text));
var log2 = (text) => console.log(`novitora: ${text}`.replace(new RegExp("\\p{Cc}", "gu"), " ").replaceAll("##[", "## ["));
var setOutput = (name, value) => {
  const end = randomUUID2();
  if (env2.GITHUB_OUTPUT) appendFileSync(env2.GITHUB_OUTPUT, `${name}<<${end}
${value}
${end}
`);
};
var fromWorkspace = (path2) => isAbsolute2(path2) ? relative2(workspace, path2).split(sep5).join("/") : path2;
var some = (all, most) => all.length > most ? [...all.slice(0, most), `and ${all.length - most} more`] : all;
var withoutControls = (text) => text.replace(new RegExp("(?![\\r\\n])\\p{Cc}", "gu"), " ");
var html = (text) => withoutControls(text).replace(/[&<>"'\r\n]/g, (one) => `&#${one.charCodeAt(0)};`);
var summaryOf = (tool2, report3) => {
  const sorted = [...report3].sort((a, b) => Number(b.error !== null) - Number(a.error !== null));
  const cell = (texts) => `<td>${some(texts, 5).map(html).join("<br>")}</td>`;
  const rows = sorted.slice(0, 500).map(
    ({ inputs, outputs, status, error }) => [inputs, error ? [error.message] : outputs, [status]].map(cell).join("")
  );
  if (sorted.length > rows.length) rows.push(`<td>and ${sorted.length - rows.length} more</td>`);
  const table = ["<th>File</th><th>Result</th><th>Status</th>", ...rows].map((row) => `<tr>${row}</tr>`).join("\n");
  return `<h3>Novitora: ${html(tool2)}</h3>
<table>
${table}
</table>

`;
};
var work = async (tool2, signal) => {
  const apiKey = input("api-key");
  for (const line of linesOf2(apiKey)) tellRunner("add-mask", line);
  if (!apiKey)
    throw new InputError(
      `api-key is empty. Give it a secret, such as \${{ secrets.NOVITORA_API_KEY }}. A run for a pull request from a fork or from Dependabot gets no secrets.`
    );
  const args = [
    "run",
    "--json",
    "--overwrite",
    `--out=${filled("output-dir")}/`,
    "--options=-",
    ...flag("together"),
    ...flag("each"),
    ...flag("again")
  ];
  for (const name of ["to", "from"]) if (input(name)) args.push(`--${name}=${input(name)}`);
  for (const line of linesOf2(input("file-fields"))) args.push(`--file=${line}`);
  args.push("--", tool2, ...linesOf2(input("files")));
  const options = optionsOf2(input("options"));
  const version = (env2.GITHUB_ACTION_REF ?? "").replace(/[^\w.-]/g, "-");
  let out = "";
  let last2 = "";
  let endsWithWords = false;
  const code2 = await run(args, {
    cwd: workspace,
    // Nothing else of the environment: a step before this one can have set an address there, which would get the key.
    env: {
      NOVITORA_API_KEY: apiKey,
      NOVITORA_BASE_URL: filled("base-url"),
      NOVITORA_USER_AGENT: version ? `novitora-action/${version}` : "novitora-action"
    },
    signal,
    io: {
      stdout: (text) => {
        out += text;
        endsWithWords = false;
      },
      stderr: (text) => {
        last2 = text.replace(/^novitora: /, "").replace("NOVITORA_BASE_URL", "base-url").trimEnd();
        log2(last2);
        endsWithWords = true;
      },
      stdin: async () => options
    }
  });
  const isJob = ({ inputs, job_id, error }) => inputs.length > 0 || job_id !== null || error === null || !(endsWithWords || ["wrong_command", "stopped"].includes(error.code ?? ""));
  const report3 = (out ? JSON.parse(out) : []).filter(isJob);
  for (const one of report3) {
    one.inputs = one.inputs.map(fromWorkspace);
    one.outputs = one.outputs.map(fromWorkspace);
  }
  return { code: code2, report: report3, last: last2 };
};
var stop = new AbortController();
for (const signal of ["SIGINT", "SIGTERM"]) process.once(signal, () => stop.abort());
var tool = input("tool") || "convert";
var { code, report: report2, last } = await work(tool, stop.signal).catch((error) => {
  if (!(error instanceof InputError)) throw error;
  return { code: EXIT_USAGE, report: [], last: error.message };
});
setOutput("paths", report2.flatMap(({ outputs }) => outputs).join("\n"));
setOutput("json", JSON.stringify(report2));
if (report2.length > 0 && env2.GITHUB_STEP_SUMMARY) appendFileSync(env2.GITHUB_STEP_SUMMARY, summaryOf(tool, report2));
var nameOf2 = ({ inputs }) => some(inputs, 2).join(", ") || tool;
for (const one of report2) for (const path2 of one.outputs) log2(`${nameOf2(one)} -> ${path2}`);
if (code !== 0) {
  const failed = report2.find(({ error }) => error !== null);
  const about2 = failed ? `${nameOf2(failed)}: ${failed.error?.message}` : last;
  tellRunner("error title=Novitora", withoutControls(failed && report2.length > 1 ? `${about2} ${last}` : about2));
}
process.exitCode = code;
