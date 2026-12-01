# Video 3 — Variables, Data Types and Operators (Video Pack v1.0)
- **Course**: Complete AI Engineer Course · Module 1 (Python foundations) · Video 3 of 45 · written 27 Nov 2026
- **Target Length**: 35 minutes
- **Tools**: Python 3.14.2+ (3.13.x works identically), VS Code (Light Modern theme, editor font ≥ 24px, terminal ≥ 22px), project `.venv` from Video 2.
- **Files Made**: `variables_basics.py`, `variables_reassign.py`, `arithmetic.py`, `precedence.py`, `float_trap.py`, `comparisons_logic.py`, `bill_calculator.py`, `report_card.py`, plus 8 one/two-line live error demos (`err_name_typo.py`, `err_invalid_1.py`..`4.py`, `err_case.py`, `err_divzero.py`, `err_assign_literal.py`) and practice `trip_cost.py`.

## Verification Log
1. **Pack Linux Runs (27 Nov 2026)**: All 16 lab/error scripts verified identical on Linux Python `3.14.6`, `3.13.14`, and `3.12.3` (`trip_cost.py` on `3.14.6`); `keyword` module verified `35` reserved keywords + `4` soft keywords (`_`, `case`, `match`, `type`).
2. **Local Windows Python `3.13.7` Execution (28 Nov 2026)**:
   - `variables_basics.py`: `250 <class 'int'>`, `249.5 <class 'float'>`, `Asha <class 'str'>`, `True <class 'bool'>`.
   - `variables_reassign.py`: `a is 5`, `b is 6`.
   - `arithmetic.py`: `22, 12, 85, 3.4, 3, 2, 1419857`, `type(10/2)=float (5.0)`, `type(10//2)=int (5)`.
   - `precedence.py`: `14, 20, 3, 512, -4, 4, -4, 2, 1267650600228229401496703205376`.
   - `float_trap.py`: `0.30000000000000004`, `False`, `0.3`, `True`, `True`, `0.3333333333333333`, `97.88000000000001`, `97.88`.
   - `comparisons_logic.py`: `True, False, True, False, True, True, False, True, <class 'bool'>, 2`.
   - `bill_calculator.py`: `750.0, 135.0, 885.0, False`; `report_card.py`: `90.0, True, True`; `trip_cost.py`: `7.5, 791.25, 941.25, False`.
   - Error demos: `NameError` (`Did you mean: 'price'?` and `Did you mean: 'Score'?`), `SyntaxError` (`invalid decimal literal`, `cannot assign to expression`, `invalid syntax`, `cannot assign to literal`), `ZeroDivisionError`.
3. **Sourced Documentation (checked 27 Nov 2026)**:
   - Python Tutorial: *Floating-Point Arithmetic: Issues and Limitations* (`docs.python.org`).
   - Python Language Reference: *Expressions* / *The power operator* (`docs.python.org`).
