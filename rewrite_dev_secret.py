from pathlib import Path
import re

path = Path("src/pages/developer/developer.tsx")
if path.exists():
    text = path.read_text()
    new = re.sub(r"(sk|pk)_(test|live)_[A-Za-z0-9]+", "[REMOVED_SECRET]", text)
    if new != text:
        path.write_text(new)
