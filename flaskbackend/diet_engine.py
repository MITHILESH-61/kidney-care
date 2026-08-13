import pandas as pd
import hashlib

def stable_seed(stage, bmi):
    seed_string = f"{stage}-{bmi}"
    return int(hashlib.md5(seed_string.encode()).hexdigest(), 16) % (10**8)

# ==============================
# LOAD DATASET
# ==============================

diet_df = pd.read_excel("food.xlsx")
diet_df.columns = diet_df.columns.str.strip().str.lower()

numeric_cols = [
    "energy_kcal",
    "protein_g",
    "fat_g",
    "carbohydrate_g",
    "fiber_g",
    "calcium_mg",
    "iron_mg",
    "phosphorus_mg",
    "potassium_mg",
    "sodium_mg",
    "magnesium_mg"
]

for col in numeric_cols:
    diet_df[col] = pd.to_numeric(diet_df[col], errors="coerce")

diet_df = diet_df.fillna(0)

print("DATASET LOADED:", len(diet_df))


# ==============================
# JSON SAFE CONVERTER
# ==============================

def clean_for_json(obj):
    if isinstance(obj, dict):
        return {str(k): clean_for_json(v) for k, v in obj.items()}
    elif isinstance(obj, list):
        return [clean_for_json(i) for i in obj]
    elif hasattr(obj, "item"):
        return obj.item()
    else:
        return obj


# ==============================
# STAGE THRESHOLDS
# ==============================

def get_thresholds(stage):

    if stage in [4, 5]:
        return 200, 300, 100, 150, 120, 200
    elif stage == 3:
        return 250, 350, 150, 200, 150, 250
    else:
        return 350, 450, 200, 300, 250, 350


# ==============================
# CLASSIFICATION
# ==============================

def classify(row, stage):

    k_green, k_limit, s_green, s_limit, p_green, p_limit = get_thresholds(stage)

    k = row["potassium_mg"]
    s = row["sodium_mg"]
    p = row["phosphorus_mg"]

    if k <= k_green and s <= s_green and p <= p_green:
        return "go_green"
    elif k <= k_limit and s <= s_limit and p <= p_limit:
        return "be_limit"
    else:
        return "avoid"


# ==============================
# MAIN FUNCTION
# ==============================

def generate_diet_plan(patient):

    stage = int(patient.get("stage", 3))
    bmi = float(patient.get("bmi", 22))

    fasting_sugar = float(patient.get("fasting_sugar", 0))
    post_meal_sugar = float(patient.get("post_meal_sugar", 0))
    systolic_bp = float(patient.get("systolic_bp", 0))
    diastolic_bp = float(patient.get("diastolic_bp", 0))
    serum_creatinine = float(patient.get("serum_creatinine", 0))

    sodium_val = float(patient.get("sodium", 0))
    potassium_val = float(patient.get("potassium", 0))
    phosphorus_val = float(patient.get("phosphorus", 0))

    is_diabetic = fasting_sugar >= 126 or post_meal_sugar >= 200
    is_hypertensive = systolic_bp >= 140 or diastolic_bp >= 90
    is_high_creatinine = serum_creatinine >= 1.5

    is_high_potassium = potassium_val > 5.0
    is_high_sodium = sodium_val > 145
    is_high_phosphorus = phosphorus_val > 4.5

    diet_df_sorted = diet_df.sort_values(
        by=["potassium_mg", "phosphorus_mg", "sodium_mg"]
    ).reset_index(drop=True)

    go_green = {}
    be_limit = {}
    avoid = {}

    def remove_if_exists(food_name):
        for d in [go_green, be_limit, avoid]:
            for k in list(d.keys()):
                d[k] = [item for item in d[k] if item["name"] != food_name]

    # =========================
    # MAIN LOOP
    # =========================
    for _, row in diet_df_sorted.iterrows():

        name = str(row["food_name"])
        section = str(row["category"])

        sodium = float(row["sodium_mg"])
        potassium = float(row["potassium_mg"])
        protein = float(row["protein_g"])
        carbs = float(row.get("carbohydrate_g", 0))
        calcium = float(row.get("calcium_mg", 0))
        chloride = float(row.get("chloride_mg", 0))
        phosphorus = float(row.get("phosphorus_mg", 0))

        score = 0

        if stage >= 4:
            if protein > 20: score -= 5
            if potassium > 300: score -= 3
            if phosphorus > 300: score -= 3
        elif stage == 3:
            if protein > 25: score -= 3

        if is_diabetic:
            if carbs > 35: score -= 4
            else: score += 1

        if is_hypertensive:
            if sodium > 150: score -= 4
            else: score += 1

        if is_high_creatinine:
            if protein > 20: score -= 4
            else: score += 1

        if is_high_potassium and potassium > 250:
            score -= 4

        if is_high_sodium and sodium > 150:
            score -= 3

        if is_high_phosphorus and phosphorus > 300:
            score -= 3

        if stage >= 4:
            if calcium > 500: score -= 2
            if chloride > 200: score -= 2

        if sodium < 100: score += 2
        if potassium < 200: score += 2
        if protein < 10: score += 2

        if score < 0:
            category_type = "avoid"
        elif score < 3:
            category_type = "be_limit"
        else:
            category_type = "go_green"

        # ✅ DAIRY RULE (ADDED ONLY)
        if section.lower() == "dairy":
            if stage in [4, 5]:
                category_type = "avoid"
            elif stage == 3:
                category_type = "be_limit"
        if section.lower() == "non veg":
            if stage in [4, 5]:
                category_type = "avoid"
            elif stage == 3:
                category_type = "be_limit"

        remove_if_exists(name)

        item = {
            "name": name,
            "quantity": "100g",
            "energy_kcal": float(row["energy_kcal"]),
            "protein_g": protein,
            "sodium_mg": sodium,
            "potassium_mg": potassium,
            "calcium_mg": calcium,
            "chloride_mg": chloride,
            "reason": f"Score:{score} | K:{potassium}mg | P:{phosphorus}mg | S:{sodium}mg"
        }

        if category_type == "go_green":
            go_green.setdefault(section, []).append(item)
        elif category_type == "be_limit":
            be_limit.setdefault(section, []).append(item)
        else:
            avoid.setdefault(section, []).append(item)

    # ==============================
    # LIMIT VEG & FRUITS
    # ==============================
    if "Vegetable" in go_green:
        go_green["Vegetable"] = go_green["Vegetable"][:6]

    if "Fruit" in go_green:
        go_green["Fruit"] = go_green["Fruit"][:6]

    # ==============================
    # OIL RULE
    # ==============================
    go_green["Oil"] = [
        {"name": "Olive Oil", "quantity": "1 tbsp", "reason": "Healthy fat"},
        {"name": "Rice Bran Oil", "quantity": "1 tbsp", "reason": "Heart friendly oil"}
    ]

    # ==============================
    # ✅ STAGE 3 AVOID CONTROL (ADDED ONLY)
    # ==============================
    # ==============================
    # ✅ STAGE 3 AVOID CONTROL (FIXED)
    # ==============================
    if stage == 3:

        avoid = {k: v for k, v in avoid.items() if len(v) > 0}

        sorted_sections = sorted(avoid.items(), key=lambda x: len(x[1]), reverse=True)

        new_avoid = {}

       # Step 1: strict (2–3 items)
        for sec, items in sorted_sections:
            if len(items) >= 2:
                new_avoid[sec] = items[:3]
            if len(new_avoid) >= 5:
                break

        # Step 2: fallback (ensure 4 sections)
        if len(new_avoid) < 4:
            for sec, items in sorted_sections:
                if sec not in new_avoid:
                    if len(items) >= 2:
                        new_avoid[sec] = items[:2]
                    else:
                        new_avoid[sec] = items[:1]
                if len(new_avoid) >= 4:
                    break

        avoid = new_avoid

    # ==============================
    # FINAL OUTPUT
    # ==============================
    result = {
        "stage": stage,
        "bmi": bmi,
        "protein_limit": float(round(0.6 * 60 if stage >= 3 else 1.0 * 60, 1)),
        "go_green": go_green,
        "be_limit": be_limit,
        "avoid": avoid
    }

    return clean_for_json(result)