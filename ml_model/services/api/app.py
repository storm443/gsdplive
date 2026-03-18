import streamlit as st
import requests

API_URL = "http://127.0.0.1:8000"
API_KEY = "gsdp-phoenix-labs-global"

st.set_page_config(page_title="GSDP Risk Dashboard", layout="centered")

st.title("GSDP Risk Dashboard")

# -----------------------------
# Get available models
# -----------------------------

try:
    models_response = requests.get(
        f"{API_URL}/models",
        headers={"x-api-key": API_KEY}
    )

    if models_response.status_code != 200:
        st.error("Failed to fetch models from API")
        st.stop()

    models = models_response.json()["available_models"]

except Exception as e:
    st.error(f"API Connection Failed: {e}")
    st.stop()


# -----------------------------
# Model Selection
# -----------------------------

model_name = st.selectbox("Select Model", models)


# -----------------------------
# Load Schema
# -----------------------------

try:
    schema_response = requests.get(
        f"{API_URL}/schema/{model_name}",
        headers={"x-api-key": API_KEY}
    )

    if schema_response.status_code != 200:
        st.error("Failed to fetch schema")
        st.stop()

    schema = schema_response.json()
    feature_names = schema["feature_names"]

except Exception as e:
    st.error(f"Schema Load Failed: {e}")
    st.stop()


# -----------------------------
# Input Fields
# -----------------------------

st.subheader("Enter Patient Data")

features = {}

st.subheader("Enter Patient Data")

for feature in schema["feature_names"]:

    # Handle categorical features
    if feature.lower() in ["gender", "sex"]:
        selected = st.selectbox(feature, ["Male", "Female"])
        features[feature] = 1 if selected == "Female" else 0

    else:
        features[feature] = st.number_input(
            feature,
            min_value=0.0,
            step=0.1
        )


# -----------------------------
# Predict Button
# -----------------------------

if st.button("Predict Risk"):

    try:
        response = requests.post(
            f"{API_URL}/predict/{model_name}",
            headers={"x-api-key": API_KEY},
            json={"features": features}  # IMPORTANT: nested JSON
        )

        if response.status_code != 200:
            st.error(f"Prediction Failed: {response.status_code}")
            st.write(response.text)
            st.stop()

        result = response.json()

        st.success("Prediction Complete")

        st.write(f"### Risk Score: {round(result['risk_score'], 4)}")
        st.write(f"### Prediction: {result['prediction']}")

        # Explainability
        if result.get("explanation_available", False):
            if st.button("View Explanation"):
                st.image(f"{API_URL}/explain/{model_name}")

    except Exception as e:
        st.error(f"Prediction Error: {e}")