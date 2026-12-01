# -*- coding: utf-8 -*-
"""
Enrich C04-C10 in src/AICourseV3/scenes/all.tsx with comprehensive traces and step-by-step alignment
"""

with open("src/AICourseV3/scenes/all.tsx", "r", encoding="utf-8") as f:
    text = f.read()

# Replace C04
old_c04_hl = """        hl={[
          { line: 3, from: L[3], to: L[7], color: C.violet },
          { line: 4, from: L[3], to: L[7], color: C.violet },
          { line: 5, from: L[7], to: L[10], color: C.green },
          { line: 8, from: L[10], to: L[12], color: C.amber },
        ]}"""

new_c04_hl = """        hl={[
          { line: 1, from: L[5], to: L[6], color: C.cyan, trace: "a = 100 (Allocates memory slot)" },
          { line: 2, from: L[5], to: L[6], color: C.blue, trace: "b = 100 (Reuses cached -5 to 256 slot)" },
          { line: 3, from: L[6], to: L[7], color: C.violet, trace: "id(a) ➔ Memory address in RAM" },
          { line: 4, from: L[6], to: L[7], color: C.violet, trace: "id(b) ➔ Same exact address in RAM!" },
          { line: 5, from: L[7], to: L[9], color: C.green, trace: "a is b ➔ True (Small Integer Caching)" },
          { line: 7, from: L[11], to: L[12], color: C.amber, trace: "x = 1000 (Outside -5 to 256 cache)" },
          { line: 8, from: L[11], to: L[12], color: C.amber, trace: "y = 1000 (Allocates separate memory slot)" },
          { line: 11, from: L[12], to: L[14], color: C.rose, trace: "x is y ➔ False (Separate RAM objects)" },
        ]}"""

if old_c04_hl in text:
    text = text.replace(old_c04_hl, new_c04_hl)
    print("Updated C04 hl!")

# Replace C05
old_c05_hl = """        hl={[
          { line: 1, from: L[2], to: L[6], color: C.blue },
          { line: 4, from: L[6], to: L[9], color: C.rose },
          { line: 8, from: L[9], to: L[11], color: C.amber },
          { line: 11, from: L[11], to: L[15], color: C.green },
        ]}"""

new_c05_hl = """        hl={[
          { line: 1, from: L[5], to: L[6], color: C.blue, trace: "Initial score = 50 in RAM" },
          { line: 3, from: L[6], to: L[7], color: C.rose, trace: "score = score + 10 ➔ Creates NEW object 60!" },
          { line: 4, from: L[7], to: L[9], color: C.rose, trace: "id(score) changed completely (Immutable!)" },
          { line: 7, from: L[9], to: L[10], color: C.amber, trace: "tokens = [101, 2054] (List created in RAM)" },
          { line: 9, from: L[10], to: L[12], color: C.green, trace: "tokens.append(3000) ➔ Same address (Mutable!)" },
        ]}"""

if old_c05_hl in text:
    text = text.replace(old_c05_hl, new_c05_hl)
    print("Updated C05 hl!")

# Replace C06
old_c06_hl = """        hl={[
          { line: 3, from: L[2], to: L[5], color: C.blue },
          { line: 6, from: L[6], to: L[9], color: C.amber },
          { line: 7, from: L[9], to: L[11], color: C.cyan },
          { line: 10, from: L[11], to: L[15], color: C.green },
        ]}"""

new_c06_hl = """        hl={[
          { line: 1, from: L[5], to: L[6], color: C.blue, trace: "raw_input = '100' (String text)" },
          { line: 2, from: L[6], to: L[7], color: C.cyan, trace: "int('100') ➔ Converted to Integer 100" },
          { line: 4, from: L[7], to: L[8], color: C.amber, trace: "float('0.0005') ➔ Converted to Float 0.0005" },
          { line: 8, from: L[11], to: L[12], color: C.rose, trace: "bool(0) ➔ False (Zero is Falsy)" },
          { line: 9, from: L[11], to: L[12], color: C.green, trace: "bool(42) ➔ True (Non-zero is Truthy)" },
          { line: 10, from: L[12], to: L[13], color: C.rose, trace: "bool('') ➔ False (Empty string is Falsy)" },
          { line: 11, from: L[12], to: L[13], color: C.green, trace: "bool('AI') ➔ True (Non-empty is Truthy)" },
        ]}"""

if old_c06_hl in text:
    text = text.replace(old_c06_hl, new_c06_hl)
    print("Updated C06 hl!")

# Replace C07
old_c07_hl = """        hl={[
          { line: 1, from: L[3], to: L[5], color: C.blue },
          { line: 2, from: L[5], to: L[7], color: C.cyan },
          { line: 3, from: L[6], to: L[8], color: C.amber },
          { line: 9, from: L[10], to: L[14], color: C.green },
        ]}"""

new_c07_hl = """        hl={[
          { line: 1, from: L[8], to: L[9], color: C.blue, trace: "a = 17, b = 5" },
          { line: 3, from: L[9], to: L[10], color: C.cyan, trace: "a + b ➔ 22 (Addition)" },
          { line: 4, from: L[9], to: L[10], color: C.amber, trace: "a // b ➔ 3 (Floor Division integer)" },
          { line: 5, from: L[9], to: L[10], color: C.violet, trace: "a % b ➔ 2 (Modulo remainder)" },
          { line: 6, from: L[9], to: L[10], color: C.rose, trace: "a ** 2 ➔ 289 (Exponentiation power)" },
          { line: 8, from: L[10], to: L[11], color: C.cyan, trace: "loss = 1.5" },
          { line: 9, from: L[11], to: L[13], color: C.green, trace: "loss -= 0.1 ➔ Updated loss: 1.4" },
        ]}"""

if old_c07_hl in text:
    text = text.replace(old_c07_hl, new_c07_hl)
    print("Updated C07 hl!")

# Replace C08
old_c08_hl = """        hl={[
          { line: 4, from: L[4], to: L[7], color: C.green },
          { line: 7, from: L[7], to: L[10], color: C.rose },
          { line: 11, from: L[11], to: L[14], color: C.cyan },
        ]}"""

new_c08_hl = """        hl={[
          { line: 1, from: L[6], to: L[7], color: C.blue, trace: "list_a = [1, 2, 3] in heap memory" },
          { line: 2, from: L[6], to: L[7], color: C.blue, trace: "list_b = [1, 2, 3] in separate heap slot" },
          { line: 4, from: L[7], to: L[8], color: C.green, trace: "list_a == list_b ➔ True (Same values)" },
          { line: 5, from: L[8], to: L[9], color: C.rose, trace: "list_a is list_b ➔ False (Different addresses)" },
          { line: 7, from: L[10], to: L[11], color: C.cyan, trace: "list_c = list_a (Points to list_a address)" },
          { line: 8, from: L[11], to: L[12], color: C.green, trace: "list_c is list_a ➔ True (Exact same object)" },
          { line: 10, from: L[12], to: L[13], color: C.amber, trace: "model_weights = None" },
          { line: 11, from: L[13], to: L[14], color: C.violet, trace: "model_weights is None ➔ True (Pythonic check)" },
        ]}"""

if old_c08_hl in text:
    text = text.replace(old_c08_hl, new_c08_hl)
    print("Updated C08 hl!")

# Replace C09
old_c09_hl = """        hl={[
          { line: 3, from: L[1], to: L[5], color: C.blue },
          { line: 9, from: L[7], to: L[11], color: C.violet },
          { line: 10, from: L[10], to: L[13], color: C.green },
        ]}"""

new_c09_hl = """        hl={[
          { line: 1, from: L[5], to: L[6], color: C.blue, trace: "has_gpu = True, is_quantized = False" },
          { line: 3, from: L[6], to: L[7], color: C.cyan, trace: "has_gpu and not is_quantized ➔ True" },
          { line: 5, from: L[10], to: L[11], color: C.amber, trace: "mask_a = 5 (0101), mask_b = 3 (0011)" },
          { line: 7, from: L[11], to: L[12], color: C.green, trace: "Bitwise AND: 5 & 3 ➔ 1 (0001)" },
          { line: 8, from: L[11], to: L[12], color: C.violet, trace: "Bitwise OR:  5 | 3 ➔ 7 (0111)" },
          { line: 9, from: L[11], to: L[12], color: C.rose, trace: "Bitwise XOR: 5 ^ 3 ➔ 6 (0110)" },
        ]}"""

if old_c09_hl in text:
    text = text.replace(old_c09_hl, new_c09_hl)
    print("Updated C09 hl!")

# Replace C10
old_c10_hl = """        hl={[
          { line: 4, from: L[6], to: L[8], color: C.blue },
          { line: 8, from: L[8], to: L[11], color: C.green },
          { line: 11, from: L[11], to: L[13], color: C.cyan },
          { line: 15, from: L[13], to: L[16], color: C.amber },
        ]}"""

new_c10_hl = """        hl={[
          { line: 1, from: L[4], to: L[5], color: C.blue, trace: "model_name = 'GPT-4o'" },
          { line: 2, from: L[4], to: L[5], color: C.cyan, trace: "prompt_tokens = 1500, completion_tokens = 800" },
          { line: 4, from: L[5], to: L[6], color: C.green, trace: "total_tokens = 1500 + 800 ➔ 2300" },
          { line: 6, from: L[6], to: L[7], color: C.amber, trace: "Pricing: $2.50 input / $10.00 output per 1M" },
          { line: 8, from: L[7], to: L[8], color: C.violet, trace: "input_cost = (1500 / 1M) * 2.50" },
          { line: 9, from: L[8], to: L[9], color: C.rose, trace: "output_cost = (800 / 1M) * 10.00" },
          { line: 10, from: L[9], to: L[10], color: C.cyan, trace: "total_cost = input_cost + output_cost" },
          { line: 12, from: L[10], to: L[11], color: C.green, trace: "has_discount = 2300 > 2000 ➔ True" },
          { line: 14, from: L[11], to: L[12], color: C.amber, trace: "total_cost *= 0.90 (10% discount applied)" },
          { line: 16, from: L[12], to: L[14], color: C.blue, trace: "Outputs formatted invoice to terminal" },
        ]}"""

if old_c10_hl in text:
    text = text.replace(old_c10_hl, new_c10_hl)
    print("Updated C10 hl!")

with open("src/AICourseV3/scenes/all.tsx", "w", encoding="utf-8") as f:
    f.write(text)

print("Saved updated scenes/all.tsx!")
