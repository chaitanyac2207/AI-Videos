# Video 4 — Input, Type Conversion and Strings (Video Pack v1.0)
- **Course**: Complete AI Engineer Course · Module 1 (Python foundations) · Video 4 of 45 · written 28 Nov 2026
- **Target Length**: 35 minutes
- **Tools**: Python 3.14.2+ (3.13.x works identically), VS Code (Light Modern theme, editor font ≥ 24px, terminal ≥ 22px), project `.venv` from Video 2.
- **Files Made**: `user_input.py`, `add_text_numbers.py`, `add_numbers.py`, `add_decimals.py`, `type_conversion.py`, `strings_lab.py`, `string_methods.py`, `string_extras.py`, `immutable_methods.py`, `concat_fstring.py`, `student_card.py`, `shop_bill_input.py`, plus `advanced_traps.py` and 4 error demos (`err_immutable.py`, `err_concat.py`, `err_int_decimal.py`, `err_int_word.py`).

## Verification Log
1. **Pack Linux Runs (28 Nov 2026)**: Interactive programs run inside pseudo-terminal on Linux Python `3.14.6`, `3.13.14`, and `3.12.3`. Outputs identical across `3.13` and `3.14`; `3.12` prints an extra `^` underline in five error messages and terminals on `3.13`/`3.14` may show error text in colour.
2. **Local Windows Python `3.13.7` Execution (28 Nov 2026)**:
   - `type_conversion`: `20, 92.5, 100, 20, -20, 7.0, 20`.
   - `strings_lab`: `P Y N PYT THO PYT HON NOHTYP PTO 6`.
   - `string_methods` & `string_extras`: `'  HELLO PYTHON  '`, `'  Hello Python  '`, `'hello python'`, `'  hello AI  '`, lengths `16 -> 12`; `['hello', 'python']`, `'AI-Engineer-Course'`, `True, True, 2, 6, -1`.
   - `concat_fstring`: `'Asha is 19 years old and scored 72.5%'`, `'Rs 1,234,567'`, `'[      Asha] [Asha      ] [  19   ]'`, `'ababab'`.
   - `advanced_traps`: `round(20.5/21.5/22.5)` -> `20, 22, 22`; `bool("False") -> True`; `int(" 20 ") -> 20`; `"²".isdigit() -> True` (`int("²") -> ValueError`); `len("नमस्ते") -> 6`; `len("తెలుగు") -> 6`.
   - `student_card` (`20.5` run): `Asha Rao, Age 20, 88.0%, A, 8`.
   - `shop_bill_input` (`249.5, 3, 18`): `Sunita Devi, Rs 748.50, Rs 134.73, Rs 883.23`.
   - Errors verified: `ValueError` (`twenty`, `20.5`, `nineteen`), `TypeError` (concat `int` to `str`, immutable item assignment), `EOFError`.
3. **Sources (checked 28 Nov 2026)**:
   - Python documentation for built-in `input()`, `int()`, `float()`, `str()` (`docs.python.org`, secondary/older phrasing copies verified directly via Python interpreter).
