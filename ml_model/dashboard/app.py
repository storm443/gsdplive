import streamlit as st
import requests

API_URL = "http://127.0.0.1:8000"
API_KEY = "gsdp-phoenix-labs-global"

st.title("GSDP Risk Dashboard")

headers = {"x-api-key": API_KEY}
if "accepted" not in st.session_state:
    st.session_state.accepted = False

if not st.session_state.accepted:
    st.warning("This tool is NOT for medical diagnosis. It is for research/demo purposes only.")
    if st.button("I Understand"):
        st.session_state.accepted = True
    st.stop()
# -------------------------
# Load available models
# -------------------------
models_response = requests.get(
    f"{API_URL}/models",
    headers=headers
)

if models_response.status_code != 200:
    st.error(f"Models API error: {models_response.status_code}")
    st.write(models_response.text)
    st.stop()

try:
    models_data = models_response.json()
except Exception as e:
    st.error("Invalid JSON from /models endpoint")
    st.write(models_response.text)
    st.stop()


models = models_data["available_models"]

model_name = st.selectbox(
    "Select Disease",
    [m["slug"] for m in models]
)

# Load schema safely
schema_response = requests.get(
    f"{API_URL}/schema/{model_name}",
    headers=headers
)

if schema_response.status_code != 200:
    st.error(f"Schema API error: {schema_response.status_code}")
    st.write(schema_response.text)
    st.stop()

try:
    schema = schema_response.json()
except Exception:
    st.error("Invalid JSON from /schema endpoint")
    st.write(schema_response.text)
    st.stop()

features = {}

st.subheader("Enter Patient Data")

feature_types = schema.get("feature_types", {})
categorical_values = schema.get("categorical_values", {})

for feature in schema["feature_names"]:

    if feature_types.get(feature) == "categorical":

        selected = st.selectbox(
            feature,
            categorical_values.get(feature, [])
        )

        features[feature] = selected

    else:
        features[feature] = st.number_input(
            feature,
            value=0.0
        )

# -------------------------
# Predict
# -------------------------
if st.button("Predict"):

    predict_response = requests.post(
        f"{API_URL}/predict/{model_name}",
        headers=headers,
        json={"features": features}
    )

    if predict_response.status_code != 200:
        st.error(f"Prediction failed: {predict_response.status_code}")
        st.write(predict_response.text)
        st.stop()

    try:
        result = predict_response.json()
    except Exception:
        st.error("Invalid JSON from /predict endpoint")
        st.write(predict_response.text)
        st.stop()
    
    st.success(f"Risk Score: {result.get('risk_score', 0):.3f}")
    st.info(f"Prediction: {result.get('prediction', 'N/A')}")
    st.warning(f"Recommendation: {result['recommendation']}")
    card_response = requests.get(f"{API_URL}/model-info/{model_name}")
    if card_response.status_code == 200:
        st.markdown(card_response.text)
    st.warning(""" This tool is for research and educational purposes only.
               Not for medical diagnosis or treatment.
               Always consult a licensed healthcare professional.
               """)