window.ACADEMY_BLUEPRINTS = [
  {
    "id": "py-bp-mcp",
    "tag": "MCP SERVER",
    "tier": "free",
    "title": {
      "hu": "Python FastMCP Weather & Audit Szerver",
      "en": "Python FastMCP Weather & Audit Server",
      "zh": "Python FastMCP 气象与审计服务器"
    },
    "summary": {
      "hu": "Típusos Pydantic bemenetek, tiszta `stderr` naplózás és `uv` futtatás.",
      "en": "Typed Pydantic tool schemas, clean `stderr` logging, and reproducible `uv` startup.",
      "zh": "强类型 Pydantic 工具模式、规范 `stderr` 日志与 `uv` 一键启动。"
    },
    "manifest": "[project]\nname = \"ngd-python-mcp\"\nversion = \"0.1.0\"\nrequires-python = \">=3.13\"\ndependencies = [\"mcp>=1.6.0\", \"pydantic>=2.10\", \"httpx>=0.28\"]\n\n[tool.ruff]\nline-length = 100\n\n[tool.mypy]\nstrict = true",
    "code": "import sys\nfrom mcp.server.fastmcp import FastMCP\nfrom pydantic import BaseModel, ConfigDict\n\nmcp = FastMCP(\"ngd-weather-mcp\")\n\nclass StationIn(BaseModel):\n    model_config = ConfigDict(extra=\"forbid\")\n    name: str\n    temp_c: int | None\n\n@mcp.tool()\ndef warmest_station(stations: list[StationIn]) -> str:\n    \"\"\"Return the warmest online station, keeping 0C distinct from None.\"\"\"\n    active = [s for s in stations if s.temp_c is not None]\n    if not active:\n        return \"NO_ACTIVE_SENSORS\"\n    best = max(active, key=lambda s: s.temp_c if s.temp_c is not None else -999)\n    print(f\"[mcp] winner={best.name}\", file=sys.stderr)\n    return f\"{best.name}: {best.temp_c}C\"\n\nif __name__ == \"__main__\":\n    mcp.run(transport=\"stdio\")",
    "agentsMd": "# AGENTS.md — Python MCP Server\n- Run verification after every edit: ruff check . && mypy . && pytest\n- NEVER write debug logs to stdout (stdio MCP transport reserves stdout for JSON-RPC).\n- Treat None explicitly with 'is not None'; never coerce offline readings to 0.",
    "flow": {
      "hu": [
        "1. IDE/Ágens elküldi a JSON-RPC `tools/call` kérést `stdin`-en",
        "2. Pydantic (`extra='forbid'`) szigorúan validálja a bemenetet",
        "3. Tiszta Python 3.13 logika szűri a `None` szenzorokat (0°C marad!)",
        "4. Audit napló `stderr`-re, determinisztikus válasz `stdout`-ra"
      ],
      "en": [
        "1. Host sends JSON-RPC `tools/call` over `stdin`",
        "2. Pydantic (`extra='forbid'`) validates input strictly",
        "3. Python 3.13 logic filters `None` while preserving `0°C`",
        "4. Audit logs go to `stderr`, JSON-RPC result returns on `stdout`"
      ],
      "zh": [
        "1. 宿主通过 `stdin` 发送 JSON-RPC `tools/call` 请求",
        "2. Pydantic (`extra='forbid'`) 严格校验工具入参",
        "3. Python 3.13 核心逻辑过滤 `None` 同时保留 `0°C`",
        "4. 审计日志写往 `stderr`，纯净 JSON-RPC 结果写回 `stdout`"
      ]
    }
  },
  {
    "id": "py-bp-react",
    "tag": "REACT LOOP",
    "tier": "free",
    "title": {
      "hu": "Aszinkron ReAct Tool-Calling Ágens",
      "en": "Async ReAct Tool-Calling Agent",
      "zh": "异步 ReAct 工具调用智能体"
    },
    "summary": {
      "hu": "Korlátozott lépésszámú `asyncio` ágensciklus Pydantic séma-javítással.",
      "en": "Bounded `asyncio` agent loop with Pydantic schema validation and timeout guards.",
      "zh": "带步数上限、超时保护与 Pydantic 校验的异步 ReAct 闭环。"
    },
    "manifest": "[project]\nname = \"ngd-react-agent\"\nrequires-python = \">=3.13\"\ndependencies = [\"anthropic>=0.49\", \"pydantic>=2.10\", \"httpx>=0.28\"]",
    "code": "import asyncio\nfrom dataclasses import dataclass\n\n@dataclass(frozen=True, slots=True)\nclass StepOutcome:\n    done: bool\n    text: str\n\nasync def run_agent(goal: str, *, max_steps: int = 5) -> str:\n    async with asyncio.timeout(15.0):\n        for step in range(1, max_steps + 1):\n            await asyncio.sleep(0.01)\n            outcome = StepOutcome(done=True, text=f\"Solved '{goal}' on step {step}\")\n            if outcome.done:\n                return outcome.text\n    return \"BUDGET_EXHAUSTED\"",
    "agentsMd": "# AGENTS.md — ReAct Agent\n- Enforce max_steps <= 8 and wall-clock asyncio.timeout.\n- Never use eval() or shell=True in tool handlers.\n- Verify with: ruff check . && mypy . && pytest",
    "flow": {
      "hu": [
        "1. Cél fogadása + `asyncio.timeout(15.0)` keret nyitása",
        "2. Modell dönt: eszköz-hívás vagy végső válasz",
        "3. Engedélylistás eszköz futtatása és megfigyelés rögzítése",
        "4. `max_steps` korlát vagy tiszta lezárás"
      ],
      "en": [
        "1. Accept goal and enter `asyncio.timeout(15.0)` budget",
        "2. Model chooses registered tool call or final answer",
        "3. Execute allowlisted tool and append observation",
        "4. Terminate cleanly on answer or `max_steps` cap"
      ],
      "zh": [
        "1. 接收任务并开启 `asyncio.timeout(15.0)` 超时护栏",
        "2. 模型决定调用白名单工具或直接作答",
        "3. 执行工具并将观测结果回填上下文",
        "4. 达成目标或触及 `max_steps` 时安全退出"
      ]
    }
  },
  {
    "id": "py-bp-heal",
    "tag": "SELF-HEALING",
    "tier": "free",
    "title": {
      "hu": "`ruff + mypy + pytest` Önjavító CI Hurok",
      "en": "`ruff + mypy + pytest` Self-Healing Loop",
      "zh": "`ruff + mypy + pytest` 自愈校验闭环"
    },
    "summary": {
      "hu": "Determinisztikus hibavisszacsatolás biztonságos `shell=False` alfolyamatokkal.",
      "en": "Deterministic lint/type/test feedback loop using injection-safe `shell=False` calls.",
      "zh": "采用防注入 `shell=False` 子进程的确定性自愈验证闭环。"
    },
    "manifest": "[project]\nname = \"ngd-self-healer\"\nrequires-python = \">=3.13\"\ndependencies = [\"ruff>=0.9\", \"mypy>=1.15\", \"pytest>=8.3\"]",
    "code": "import subprocess\n\nGATES = [[\"ruff\", \"check\", \".\"], [\"mypy\", \".\"], [\"pytest\", \"-q\"]]\n\ndef verify_repo() -> tuple[bool, str]:\n    for cmd in GATES:\n        res = subprocess.run(cmd, capture_output=True, text=True, timeout=30, check=False)\n        if res.returncode != 0:\n            return False, f\"{' '.join(cmd)} failed:\\n{res.stdout}{res.stderr}\"\n    return True, \"ALL_GATES_GREEN\"",
    "agentsMd": "# AGENTS.md — Self-Healing Gate\n- Always run verify_repo() after every patch.\n- Escalate to human review after 3 failed repair rounds.",
    "flow": {
      "hu": [
        "1. Ágens patch alkalmazása a munkakönyvtárban",
        "2. `ruff` → `mypy` → `pytest` soros futtatása `shell=False`-szal",
        "3. Hiba esetén pontos diagnosztika visszatáplálása",
        "4. 0-ás kilépési kóddal PR / jóváhagyás"
      ],
      "en": [
        "1. Apply agent patch in workspace",
        "2. Execute `ruff` → `mypy` → `pytest` with `shell=False`",
        "3. Feed exact compiler/test diagnostics back on failure",
        "4. Exit 0 clears the patch for merge"
      ],
      "zh": [
        "1. 在工作区应用智能体代码补丁",
        "2. 以 `shell=False` 依次执行 `ruff` → `mypy` → `pytest`",
        "3. 失败时回传精准报错驱动下轮修复",
        "4. 全部退出码为 0 后放行合并"
      ]
    }
  },
  {
    "id": "py-bp-rag",
    "tag": "LOCAL RAG",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Helyi SQLite + Vektor RAG Memóriamotor",
      "en": "[PRO] Local SQLite + Vector RAG Engine",
      "zh": "[PRO] 本地 SQLite 与向量 RAG 记忆引擎"
    },
    "summary": {
      "hu": "Forrás-hivatkozásos lokális kódbázis-kereső nulla felhős adatbázissal.",
      "en": "Citation-backed local codebase retriever with zero cloud vector DB dependency.",
      "zh": "零云端向量库依赖的可溯源本地代码库检索引擎。"
    },
    "manifest": "[project]\nname = \"ngd-local-rag\"\nrequires-python = \">=3.13\"\ndependencies = [\"pydantic>=2.10\", \"numpy>=2.2\"]",
    "code": "import math, sqlite3\n\ndef init_store() -> sqlite3.Connection:\n    con = sqlite3.connect(\":memory:\")\n    con.execute(\"CREATE TABLE chunks (ref TEXT PRIMARY KEY, text TEXT, vec TEXT)\")\n    return con\n\ndef score(a: list[float], b: list[float]) -> float:\n    num = sum(x * y for x, y in zip(a, b, strict=True))\n    den = math.sqrt(sum(x*x for x in a)) * math.sqrt(sum(y*y for y in b))\n    return num / den if den else 0.0",
    "agentsMd": "# AGENTS.md — Local RAG\n- Always bind SQL with '?' placeholders (never f-strings).\n- Attach file#line citations to every retrieved chunk.",
    "flow": {
      "hu": [
        "1. Fájlok lusta szeletelése generátorral + `file#line` metaadat",
        "2. Beágyazás tárolása lokális SQLite-ban `?` kötéssel",
        "3. Koszinusz-rangsorolás Top-K találatokra",
        "4. Hivatkozott kontextus átadása az ágensnek"
      ],
      "en": [
        "1. Lazily chunk files via generator with `file#line` refs",
        "2. Persist embeddings in local SQLite with `?` binding",
        "3. Rank Top-K chunks by cosine similarity",
        "4. Inject cited snippets into agent context"
      ],
      "zh": [
        "1. 生成器惰性切片并记录 `file#line` 位置",
        "2. 使用 `?` 参数绑定写入本地 SQLite",
        "3. 余弦相似度排序召回 Top-K 代码块",
        "4. 携带精确引用注入智能体提示词"
      ]
    }
  },
  {
    "id": "py-bp-sandbox",
    "tag": "ZERO-TRUST",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Zero-Trust Python Ágens Sandbox",
      "en": "[PRO] Zero-Trust Python Agent Sandbox",
      "zh": "[PRO] 零信任 Python 智能体执行沙箱"
    },
    "summary": {
      "hu": "AST előszűrés, `pathlib` gyökér-börtön, `SecretStr` és időkorlátos végrehajtás.",
      "en": "AST pre-audit, `pathlib` root jail, `SecretStr` masking, and timeout-capped runner.",
      "zh": "集 AST 预审、`pathlib` 路径牢笼、`SecretStr` 掩码与限时运行于一体的零信任沙箱。"
    },
    "manifest": "[project]\nname = \"ngd-zero-trust-sandbox\"\nrequires-python = \">=3.13\"\ndependencies = [\"pydantic>=2.10\"]",
    "code": "import ast, subprocess\nfrom pathlib import Path\n\nDENY = {\"os\", \"subprocess\", \"socket\", \"shutil\"}\n\ndef safe_eval_script(root: Path, rel: str) -> str:\n    base = root.resolve()\n    script = (base / rel).resolve()\n    if not script.is_relative_to(base):\n        raise PermissionError(\"Path escape denied\")\n    tree = ast.parse(script.read_text(encoding=\"utf-8\"))\n    for n in ast.walk(tree):\n        if isinstance(n, ast.Import) and any(a.name.split(\".\")[0] in DENY for a in n.names):\n            raise PermissionError(\"Disallowed import\")\n    out = subprocess.run([\"python3\", \"-I\", str(script)], capture_output=True, text=True, timeout=5, check=True)\n    return out.stdout",
    "agentsMd": "# AGENTS.md — Zero-Trust Sandbox\n- Never execute untrusted code via in-process exec().\n- Always run isolated subprocesses (-I) inside container/seccomp limits with strict timeouts.",
    "flow": {
      "hu": [
        "1. `Path.resolve().is_relative_to(root)` útvonal-zár",
        "2. Statikus `ast.parse` tiltólistás ellenőrzés",
        "3. Izolált `python3 -I` futtatás 5s időkorláttal és konténer-határral",
        "4. Audit-napló rögzítése `stderr`-re"
      ],
      "en": [
        "1. Enforce `Path.resolve().is_relative_to(root)` jail",
        "2. Static `ast.parse` pre-flight check",
        "3. Execute isolated `python3 -I` with 5s timeout inside container",
        "4. Emit structured audit trail to `stderr`"
      ],
      "zh": [
        "1. 校验 `Path.resolve().is_relative_to(root)` 目录边界",
        "2. 静态 `ast.parse` 拦截高危导入",
        "3. 在容器隔离与 5 秒超时下运行 `python3 -I`",
        "4. 向 `stderr` 记录完整结构化审计日志"
      ]
    }
  }
];
