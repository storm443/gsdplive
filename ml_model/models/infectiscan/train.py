from models.common.utils import load_config
from models.common.base_trainer import train_and_eval
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parents[2]

cfg = load_config(
    BASE_DIR / "configs" / "defaults.yaml",
    BASE_DIR / "models" / "infectiscan" / "config.yaml"
)

model, metrics = train_and_eval(cfg)

print("Final Metrics:", metrics)
