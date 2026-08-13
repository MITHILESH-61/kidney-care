from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import StandardScaler
from diet_engine import generate_diet_plan

from food_chat import process_food_query


# ======================================================
# App Setup
# ======================================================
app = Flask(__name__)
CORS(app)


@app.route("/chat_food", methods=["POST"])
def chat_food():
    data = request.json

    question = data.get("question", "").lower()
    stage = int(data.get("stage", 3))
    bmi = float(data.get("bmi", 22))

    response = process_food_query(question, stage, bmi)

    return jsonify(response)


# ======================================================
# Load Dataset (KEEP CSV IN SAME FOLDER)
# ======================================================
DATA_PATH = "ckddataset.csv"   # <-- CSV must be here

df = pd.read_csv(DATA_PATH, encoding="latin1")


# ======================================================
# Normalize Column Names (VERY IMPORTANT)
# ======================================================
df.columns = df.columns.str.strip().str.lower()

df = df.rename(columns={
    "bp_systolic": "systolic_bp",
    "bp_diastolic": "diastolic_bp",
    "creatinine": "serum_creatinine"
})


# ======================================================
# Feature Set
# ======================================================
FEATURES = [
    "age", "bmi",
    "systolic_bp", "diastolic_bp",
    "fasting_sugar", "post_meal_sugar",
    "hemoglobin",
    "serum_urea", "serum_creatinine",
    "egfr", "urine_albumin",
    "sodium", "potassium", "chloride",
    "calcium", "phosphorus"
]

TARGET = "ckd"


# ======================================================
# Prepare Training Data
# ======================================================
X = df[FEATURES].copy()
y = df[TARGET]

X = X.fillna(X.median())

scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)


# ======================================================
# Train CKD Prediction Model
# ======================================================
model = RandomForestClassifier(
    n_estimators=300,
    max_depth=12,
    min_samples_split=5,
    random_state=42
)

model.fit(X_scaled, y)


# ======================================================
# Train CKD Stage Model (from dataset)
# ======================================================
STAGE_TARGET = "ckd_stage"

stage_y = df[STAGE_TARGET]

stage_model = RandomForestClassifier(
    n_estimators=300,
    max_depth=12,
    min_samples_split=5,
    random_state=42
)

stage_model.fit(X_scaled, stage_y)


# ======================================================
# Utility Functions
# ======================================================
def to_float(v):
    try:
        return float(v)
    except:
        return np.nan


def calculate_bmi(weight, height):
    """
    Height accepted in:
    - cm (>=100)
    - feet (<10)
    """
    if height < 10:          # feet → cm
        height = height * 30.48

    height_m = height / 100
    bmi = weight / (height_m ** 2)
    return round(bmi, 2)


# def get_ckd_stage(egfr, creatinine):
#     if not np.isnan(egfr):
#         if egfr >= 90: return "Stage 1"
#         if egfr >= 60: return "Stage 2"
#         if egfr >= 30: return "Stage 3"
#         if egfr >= 15: return "Stage 4"
#         return "Stage 5"
#
#     if creatinine < 1.3: return "Stage 1"
#     if creatinine < 2.0: return "Stage 2"
#     if creatinine < 3.5: return "Stage 3"
#     if creatinine < 5.0: return "Stage 4"
#     return "Stage 5"


# ======================================================
# Prediction API
# ======================================================
@app.route("/predict", methods=["POST"])
def predict():

    data = request.get_json()

    age = to_float(data.get("age"))
    height = to_float(data.get("height"))
    weight = to_float(data.get("weight"))

    if any(np.isnan(v) for v in [age, height, weight]):
        return jsonify({"error": "Age, height and weight are required"}), 400

    bmi = calculate_bmi(weight, height)

    input_row = {
        "age": age,
        "bmi": bmi,
        "systolic_bp": to_float(data.get("systolic_bp")),
        "diastolic_bp": to_float(data.get("diastolic_bp")),
        "fasting_sugar": to_float(data.get("fasting_sugar")),
        "post_meal_sugar": to_float(data.get("post_meal_sugar")),
        "hemoglobin": to_float(data.get("hemoglobin")),
        "serum_urea": to_float(data.get("serum_urea")),
        "serum_creatinine": to_float(data.get("serum_creatinine")),
        "egfr": to_float(data.get("egfr")),
        "urine_albumin": to_float(data.get("urine_albumin")),
        "sodium": to_float(data.get("sodium")),
        "potassium": to_float(data.get("potassium")),
        "chloride": to_float(data.get("chloride")),
        "calcium": to_float(data.get("calcium")),
        "phosphorus": to_float(data.get("phosphorus")),
    }

    input_df = pd.DataFrame([input_row])
    input_df = input_df.fillna(X.median())

    input_scaled = scaler.transform(input_df)

    rf_pred = model.predict(input_scaled)[0]
    rf_conf = model.predict_proba(input_scaled)[0][rf_pred]

    # ==================================================
    # CLINICAL SAFETY OVERRIDE (VERY IMPORTANT)
    # ==================================================
    egfr = input_row["egfr"]
    creatinine = input_row["serum_creatinine"]

    # if (not np.isnan(egfr) and egfr < 60) or (not np.isnan(creatinine) and creatinine > 1.5):
    #     prediction = 1
    # else:
    prediction = rf_pred


    # ==================================================
    # RESPONSE
    # ==================================================
    if prediction == 0:
        return jsonify({
            "ckd_prediction": "No CKD",
            "ckd_stage": "Normal",
            "bmi_calculated": bmi,
            "confidence": round(rf_conf * 100, 2),
            "egfr_used": not np.isnan(egfr)
        })


    # Stage prediction from dataset model
    stage_pred = stage_model.predict(input_scaled)[0]

    # ==================================================
    # Clinical Stage Override using eGFR
    # ==================================================
    egfr = input_row["egfr"]

    if not np.isnan(egfr):
        if egfr >= 90:
            stage_pred = 1
        elif egfr >= 60:
            stage_pred = 2
        elif egfr >= 30:
            stage_pred = 3
        elif egfr >= 15:
            stage_pred = 4
        else:
            stage_pred = 5

    stage_map = {
        0: "Normal",
        1: "Stage 1",
        2: "Stage 2",
        3: "Stage 3",
        4: "Stage 4",
        5: "Stage 5"
    }

    stage = stage_map.get(stage_pred, "Unknown")

    return jsonify({
        "ckd_prediction": "CKD Detected",
        "ckd_stage": stage,
        "bmi_calculated": bmi,
        "confidence": round(rf_conf * 100, 2),
        "egfr_used": not np.isnan(egfr)
    })

@app.route("/generate_diet", methods=["POST"])
def generate_diet():

    data = request.get_json()

    # VERY IMPORTANT:
    # Diet engine expects these values
    # You must pass same inputData from frontend

    diet_output = generate_diet_plan(data)

    return jsonify(diet_output)


# ======================================================
# Run Server
# ======================================================
if __name__ == "__main__":
    app.run(debug=True)