
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import subprocess
import json

app = FastAPI()

# Allow CORS for the frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins
    allow_credentials=True,
    allow_methods=["*"],  # Allows all methods
    allow_headers=["*"],  # Allows all headers
)

class Code(BaseModel):
    code: str

@app.get("/")
def read_root():
    return {"Hello": "World"}

@app.post("/api/execute")
async def execute_code(code: Code):
    try:
        parts = code.code.split("### JAVASCRIPT")
        python_code = parts[0].replace("### PYTHON", "").strip()
        javascript_code = parts[1].strip() if len(parts) > 1 else ""

        # Execute python code in a separate process
        process = subprocess.run(
            ['python', '-c', python_code],
            capture_output=True,
            text=True,
            timeout=10 # 10 second timeout for safety
        )

        if process.returncode != 0:
            return {
                "error": "Python execution failed",
                "stderr": process.stderr
            }

        python_stdout = process.stdout.strip()
        python_data = None
        try:
            # Assume the last line of stdout is the JSON data
            last_line = python_stdout.splitlines()[-1] if python_stdout else "{}"
            python_data = json.loads(last_line)
        except (json.JSONDecodeError, IndexError):
            # Could not parse JSON from python's output
            python_data = None

        return {
            "javascript_code": javascript_code,
            "python_output": python_stdout,
            "python_data": python_data,
            "stderr": process.stderr
        }

    except Exception as e:
        return {"error": str(e)}
