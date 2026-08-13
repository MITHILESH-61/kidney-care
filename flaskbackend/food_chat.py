import pandas as pd
import re
from diet_engine import generate_diet_plan   # ✅ reuse main logic

# ==============================
# LOAD FOOD DATASET
# ==============================

diet_df = pd.read_excel("food.xlsx")
diet_df.columns = diet_df.columns.str.strip().str.lower()

numeric_cols = [
    "energy_kcal",
    "protein_g",
    "potassium_mg",
    "sodium_mg",
    "phosphorus_mg"
]

for col in numeric_cols:
    if col in diet_df.columns:
        diet_df[col] = pd.to_numeric(diet_df[col], errors="coerce").fillna(0)


# ==============================
# CLEAN TEXT HELPER
# ==============================

def clean_text(text):
    text = text.lower()
    text = re.sub(r"[^a-zA-Z0-9\s]", "", text)
    return text


# ==============================
# MAIN CHAT FUNCTION
# ==============================

def process_food_query(question, stage, bmi):

    if not question:
        return {"reply": "Please ask a food related question."}

    question = clean_text(question)

    found_row = None

    # 🔍 Find food inside question
    for _, row in diet_df.iterrows():
        food_name = str(row["food_name"]).lower()

        if food_name in question:
            found_row = row
            break

    if found_row is None:
        return {"reply": "Food not found in database."}

    # ==============================
    # Extract Nutrients
    # ==============================

    food = str(found_row["food_name"])
    calories = float(found_row.get("energy_kcal", 0))
    protein = float(found_row.get("protein_g", 0))
    potassium = float(found_row.get("potassium_mg", 0))
    sodium = float(found_row.get("sodium_mg", 0))

    # ==============================
    # ✅ CALL MAIN DIET ENGINE (NO DUPLICATION)
    # ==============================

    patient = {
        "stage": stage,
        "bmi": bmi
    }

    diet_result = generate_diet_plan(patient)

    category_type = None

    # 🔍 Search in go_green
    for section, items in diet_result.get("go_green", {}).items():
        for item in items:
            if item["name"].lower() == food.lower():
                category_type = "go_green"
                break

    # 🔍 Search in be_limit
    if category_type is None:
        for section, items in diet_result.get("be_limit", {}).items():
            for item in items:
                if item["name"].lower() == food.lower():
                    category_type = "be_limit"
                    break

    # 🔍 Search in avoid
    if category_type is None:
        for section, items in diet_result.get("avoid", {}).items():
            for item in items:
                if item["name"].lower() == food.lower():
                    category_type = "avoid"
                    break

    # Fallback (edge case)
    if category_type is None:
        category_type = "be_limit"

    # ==============================
    # FINAL MESSAGE BASED ON CATEGORY
    # ==============================

    if category_type == "go_green":
        advice = "✅ This food is in GO GREEN category — safe to consume."
    elif category_type == "be_limit":
        advice = "⚠ This food is in BE LIMIT category — consume in moderation."
    else:
        advice = "❌ This food is in AVOID category — better to avoid."

    # ==============================
    # RESPONSE FORMAT (UNCHANGED)
    # ==============================

    reply_text = (
        f"{food} contains:\n\n"
        f"🔥 Calories: {round(calories,2)} kcal\n"
        f"🥩 Protein: {round(protein,2)} g\n"
        f"🧂 Sodium: {round(sodium,2)} mg\n"
        f"⚡ Potassium: {round(potassium,2)} mg\n\n"
        f"Advice for Stage {stage}: {advice}"
    )

    return {"reply": reply_text}