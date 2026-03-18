
import yaml

def load_config(*paths):
    cfg = {}
    for path in paths:
        with open(path, "r") as f:
            data = yaml.safe_load(f)
            if data:
                cfg.update(data)
    return cfg
