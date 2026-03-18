def generate_recommendation(model_name, risk_score):

    recommendations = {

        #  Diabetes
        "glucotrack": {
            "high": "High risk of diabetes. Consult a physician immediately. Blood sugar and HbA1c testing required.",
            "moderate": "Moderate diabetes risk. Improve diet, increase physical activity, and monitor blood sugar regularly.",
            "low": "Low diabetes risk. Maintain healthy diet and regular exercise."
        },

        #  Heart Disease
        "hyperwatch": {
            "high": "High risk of heart disease. Immediate cardiology consultation and ECG testing recommended.",
            "moderate": "Moderate heart risk. Monitor blood pressure and cholesterol levels regularly.",
            "low": "Low heart disease risk. Maintain heart-healthy lifestyle."
        },

        #  Breast Cancer
        "mammoscan": {
            "high": "High risk of breast cancer. Urgent mammography and specialist consultation advised.",
            "moderate": "Moderate risk detected. Schedule diagnostic screening soon.",
            "low": "Low breast cancer risk. Continue routine health screenings."
        },

        #  Prostate Cancer
        "prostacheck": {
            "high": "High prostate cancer risk. Urologist consultation and PSA testing required immediately.",
            "moderate": "Moderate prostate risk. Monitor PSA levels and consult doctor.",
            "low": "Low prostate cancer risk. Maintain regular screening schedule."
        },

        # Anemia / Blood Disorder
        "hemoguard": {
            "high": "High risk of blood disorder. Hematology consultation required urgently.",
            "moderate": "Moderate blood risk. Repeat blood tests recommended.",
            "low": "Low blood disorder risk. Maintain balanced diet rich in iron."
        },

        # Hepatitis / Liver Disease
        "hepataclear": {
            "high": "High liver disease risk. Immediate liver function testing and specialist consultation advised.",
            "moderate": "Moderate liver risk. Monitor liver enzymes and avoid alcohol.",
            "low": "Low liver disease risk. Maintain healthy lifestyle."
        },

        # HIV Progression
        "immunoshield": {
            "high": "High risk of HIV progression. Urgent specialist consultation required.",
            "moderate": "Moderate progression risk. Regular CD4 monitoring recommended.",
            "low": "Low progression risk. Continue prescribed treatment and monitoring."
        },

        #  Sepsis Risk
        "infectiscan": {
            "high": "High risk of severe infection. Immediate medical attention required.",
            "moderate": "Moderate infection risk. Clinical evaluation advised.",
            "low": "Low infection risk. Continue monitoring symptoms."
        },

        #  Lupus (SLE)
        "lupicare": {
            "high": "High lupus risk. Rheumatology consultation recommended urgently.",
            "moderate": "Moderate lupus risk. Further autoimmune testing advised.",
            "low": "Low lupus risk. Continue routine health monitoring."
        },

        #  Thalassemia
        "thalguard": {
            "high": "High thalassemia risk. Genetic counseling and hematology consultation advised.",
            "moderate": "Moderate thalassemia risk. Confirmatory blood testing recommended.",
            "low": "Low thalassemia risk. No immediate concern."
        }
    }

    # Determine risk level
    if risk_score >= 0.75:
        level = "high"
    elif risk_score >= 0.45:
        level = "moderate"
    else:
        level = "low"

    # Return disease-specific recommendation
    if model_name in recommendations:
        return recommendations[model_name][level]

    return "Consult a qualified healthcare professional for further evaluation."