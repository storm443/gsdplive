import os
import yaml
import hashlib
import pandas as pd
import json


# Load Dataset Manifest


def load_manifest(manifest):
    if not os.path.exists(manifest):
        raise FileNotFoundError(f"Manifest not found: {manifest}")

    with open(manifest, "r") as f:
        manifest = yaml.safe_load(f)

    return manifest

# Generate Data Fingerprint

def generate_fingerprint(df):
    """
    Generates:
    - row count
    - column count
    - schema hash
    - data hash
    """

    row_count = len(df)
    column_count = len(df.columns)

    # schema hash
    schema_string = ",".join(df.columns)
    schema_hash = hashlib.md5(schema_string.encode()).hexdigest()

    # data hash (first 1000 rows only for speed)
    data_sample = df.head(1000).to_csv(index=False)
    data_hash = hashlib.md5(data_sample.encode()).hexdigest()

    return {
        "row_count": row_count,
        "column_count": column_count,
        "schema_hash": schema_hash,
        "data_hash_sample": data_hash,
    }


# Validate Dataset Against Manifest

def validate_dataset(df, manifest):
    errors = []

    # Check row count
    expected_rows = manifest.get("data_fingerprint", {}).get("expected_rows")
    if expected_rows and len(df) != expected_rows:
        errors.append(
            f"Row count mismatch: expected {expected_rows}, got {len(df)}"
        )

    # Check target column
    if "target" not in manifest or "column" not in manifest["target"]:
        errors.append("Manifest missing target.column definition")
    else:
        target_col = manifest["target"]["column"]
        if target_col not in df.columns:
            errors.append(f"Missing target column: {target_col}")

    # Check feature columns
    declared_features = []
    features = manifest.get("features")

    if isinstance(features, list):
        declared_features = features
    elif isinstance(features, dict):
        for key in features:
            declared_features.extend(features[key])
    else:
        declared_features = []

    missing_cols = [
        col for col in declared_features if col not in df.columns
    ]

    if missing_cols:
        errors.append(f"Missing declared feature columns: {missing_cols}")

    if errors:
        raise ValueError("Dataset validation failed:\n" + "\n".join(errors))



# Load + Validate + Fingerprint

def load_and_validate(data_path, manifest, save_fingerprint=True):

    manifest = load_manifest(manifest)

    df = pd.read_csv(data_path)

    validate_dataset(df, manifest)

    fingerprint = generate_fingerprint(df)

    if save_fingerprint:
        artifact_dir = f"artifacts/{manifest['dataset_name']}"
        os.makedirs(artifact_dir, exist_ok=True)

        with open(f"{artifact_dir}/data_fingerprint.json", "w") as f:
            json.dump(fingerprint, f, indent=4)

    return df, manifest, fingerprint
