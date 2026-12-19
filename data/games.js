window.ACADEMY_GAMES = {
  "predict": [
    {
      "title": {
        "hu": "0°C vs `None` csapda",
        "en": "The 0°C vs `None` Trap",
        "zh": "0°C 与 `None` 陷阱"
      },
      "prompt": {
        "hu": "Mit ír ki ez a Python 3.13 kódrészlet?",
        "en": "What does this Python 3.13 snippet print?",
        "zh": "以下 Python 3.13 代码会输出什么？"
      },
      "code": "temps = [0, None, -5]\nvalid = [t for t in temps if t is not None]\nprint(max(valid))",
      "options": [
        {
          "hu": "0",
          "en": "0",
          "zh": "0"
        },
        {
          "hu": "-5",
          "en": "-5",
          "zh": "-5"
        },
        {
          "hu": "TypeError",
          "en": "TypeError",
          "zh": "TypeError"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Az `is not None` megtartja a `0`-t és `-5`-öt, a `max([0, -5])` pedig `0`.",
        "en": "`is not None` keeps `0` and `-5`, and `max([0, -5])` is `0`.",
        "zh": "`is not None` 保留了 `0` 与 `-5`，`max([0, -5])` 结果为 `0`。"
      }
    },
    {
      "title": {
        "hu": "Mutábilis alapérték",
        "en": "Mutable Default Behavior",
        "zh": "可变默认参数行为"
      },
      "prompt": {
        "hu": "Mit ad ki a második `print` hívás?",
        "en": "What does the second `print` output?",
        "zh": "第二次 `print` 会输出什么？"
      },
      "code": "def push(x, box=None):\n    box = [] if box is None else box\n    box.append(x)\n    return box\n\npush(1)\nprint(push(2))",
      "options": [
        {
          "hu": "[1, 2]",
          "en": "[1, 2]",
          "zh": "[1, 2]"
        },
        {
          "hu": "[2]",
          "en": "[2]",
          "zh": "[2]"
        },
        {
          "hu": "None",
          "en": "None",
          "zh": "None"
        }
      ],
      "answer": 1,
      "explain": {
        "hu": "A `None` őrszem miatt minden hívás friss listát hoz létre, így a kimenet `[2]`.",
        "en": "Because of the `None` sentinel, each call creates a fresh list, outputting `[2]`.",
        "zh": "使用 `None` 哨兵后每次调用都会新建列表，因此输出 `[2]`。"
      }
    },
    {
      "title": {
        "hu": "Szótár egyesítés `|`",
        "en": "Dictionary Merge `|`",
        "zh": "字典合并运算符 `|`"
      },
      "prompt": {
        "hu": "Mi lesz `merged['timeout']` értéke?",
        "en": "What is `merged['timeout']`?",
        "zh": "`merged['timeout']` 的值是多少？"
      },
      "code": "a = {\"timeout\": 5, \"retries\": 2}\nb = {\"timeout\": 20}\nmerged = a | b\nprint(merged[\"timeout\"])",
      "options": [
        {
          "hu": "5",
          "en": "5",
          "zh": "5"
        },
        {
          "hu": "20",
          "en": "20",
          "zh": "20"
        },
        {
          "hu": "25",
          "en": "25",
          "zh": "25"
        }
      ],
      "answer": 1,
      "explain": {
        "hu": "A `|` operátornál a jobb oldali szótár kulcsai felülírják a bal oldaliakat.",
        "en": "With `|`, right-hand keys override left-hand keys without mutating `a`.",
        "zh": "`|` 合并时右侧字典的键值覆盖左侧，且不修改原字典。"
      }
    },
    {
      "title": {
        "hu": "`deque` gördülő ablak",
        "en": "Bounded `deque` Window",
        "zh": "有界 `deque` 滑动窗口"
      },
      "prompt": {
        "hu": "Mi marad a `q` sorban a ciklus végén?",
        "en": "What remains in `q` after the loop?",
        "zh": "循环结束后 `q` 中剩余哪些元素？"
      },
      "code": "from collections import deque\nq = deque(maxlen=2)\nfor x in [10, 20, 30]:\n    q.append(x)\nprint(list(q))",
      "options": [
        {
          "hu": "[10, 20]",
          "en": "[10, 20]",
          "zh": "[10, 20]"
        },
        {
          "hu": "[20, 30]",
          "en": "[20, 30]",
          "zh": "[20, 30]"
        },
        {
          "hu": "[10, 20, 30]",
          "en": "[10, 20, 30]",
          "zh": "[10, 20, 30]"
        }
      ],
      "answer": 1,
      "explain": {
        "hu": "A `maxlen=2` automatikusan kidobja a legrégebbi `10`-est.",
        "en": "`maxlen=2` automatically evicts the oldest item `10`.",
        "zh": "`maxlen=2` 自动淘汰最旧的 `10`。"
      }
    },
    {
      "title": {
        "hu": "Strukturális `match`",
        "en": "Structural `match`",
        "zh": "结构化模式匹配"
      },
      "prompt": {
        "hu": "Melyik eredményt adja vissza `dispatch`?",
        "en": "Which string does `dispatch` return?",
        "zh": "`dispatch` 返回哪个字符串？"
      },
      "code": "def dispatch(msg):\n    match msg:\n        case {\"ok\": True, \"val\": v}:\n            return f\"VAL:{v}\"\n        case _:\n            return \"ERR\"\nprint(dispatch({\"ok\": True, \"val\": 0}))",
      "options": [
        {
          "hu": "VAL:0",
          "en": "VAL:0",
          "zh": "VAL:0"
        },
        {
          "hu": "ERR",
          "en": "ERR",
          "zh": "ERR"
        },
        {
          "hu": "None",
          "en": "None",
          "zh": "None"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `v` változó elkapja a `0` értéket, mert a mintaillesztés kulcs- és értékalapú, nem truthiness alapú.",
        "en": "Pattern matching binds `v = 0` cleanly regardless of truthiness.",
        "zh": "模式匹配直接绑定 `v = 0`，不受真假值影响。"
      }
    }
  ],
  "builder": [
    {
      "title": {
        "hu": "Építs `None`-biztos `warmest` függvényt",
        "en": "Build a `None`-safe `warmest` function",
        "zh": "组装防 `None` 的 `warmest` 函数"
      },
      "correctLines": [
        "def warmest(readings: list[int | None]) -> int | None:",
        "    online = [t for t in readings if t is not None]",
        "    if not online:",
        "        return None",
        "    return max(online)"
      ],
      "scrambledOrder": [
        2,
        0,
        4,
        1,
        3
      ],
      "hint": {
        "hu": "Először függvényfej, aztán `is not None` szűrés, üres ellenőrzés, végül `max`.",
        "en": "Start with `def`, filter with `is not None`, guard empty list, then return `max`.",
        "zh": "先写函数头，再过滤 `is not None`，判空兜底，最后返回 `max`。"
      }
    },
    {
      "title": {
        "hu": "Strukturált `asyncio.TaskGroup` időkorláttal",
        "en": "Structured `asyncio.TaskGroup` with Timeout",
        "zh": "带超时的 `asyncio.TaskGroup` 结构"
      },
      "correctLines": [
        "async def run_all() -> tuple[str, str]:",
        "    async with asyncio.timeout(5.0):",
        "        async with asyncio.TaskGroup() as tg:",
        "            a = tg.create_task(fetch('Hill'))",
        "            b = tg.create_task(fetch('Park'))",
        "    return a.result(), b.result()"
      ],
      "scrambledOrder": [
        1,
        0,
        3,
        2,
        5,
        4
      ],
      "hint": {
        "hu": "A `timeout` fogja körbe a `TaskGroup`-ot, a `.result()` a blokkon kívül fut.",
        "en": "Wrap `TaskGroup` inside `timeout`, then read `.result()` after the `async with`.",
        "zh": "`timeout` 包裹 `TaskGroup`，退出块后再取 `.result()`。"
      }
    },
    {
      "title": {
        "hu": "Biztonságos `pathlib` sandbox ellenőrzés",
        "en": "Safe `pathlib` Sandbox Check",
        "zh": "安全的 `pathlib` 路径沙箱校验"
      },
      "correctLines": [
        "def safe_path(root: Path, rel: str) -> Path:",
        "    base = root.resolve()",
        "    target = (base / rel).resolve()",
        "    if not target.is_relative_to(base):",
        "        raise PermissionError('Escape blocked')",
        "    return target"
      ],
      "scrambledOrder": [
        3,
        0,
        2,
        1,
        5,
        4
      ],
      "hint": {
        "hu": "Előbb mindkét útvonal `.resolve()`-olása, csak utána `is_relative_to`.",
        "en": "Resolve both paths first, then enforce `is_relative_to(base)`.",
        "zh": "先对基准和目标路径分别 `.resolve()`，再检查 `is_relative_to`。"
      }
    },
    {
      "title": {
        "hu": "Pydantic v2 eszköz-bemeneti modell",
        "en": "Pydantic v2 Tool Input Schema",
        "zh": "Pydantic v2 工具输入模型"
      },
      "correctLines": [
        "from pydantic import BaseModel, Field",
        "class SearchArgs(BaseModel):",
        "    query: str = Field(min_length=2)",
        "    limit: int = Field(ge=1, le=20, default=5)",
        "schema = SearchArgs.model_json_schema()"
      ],
      "scrambledOrder": [
        4,
        1,
        0,
        3,
        2
      ],
      "hint": {
        "hu": "Import, osztálydefiníció, kötelező mező, alapértékes mező, séma-export.",
        "en": "Import first, class header, required field, defaulted field, then schema export.",
        "zh": "依次为导入、类定义、必填字段、默认值字段、导出 Schema。"
      }
    }
  ],
  "arena": [
    {
      "title": {
        "hu": "Async & Typing Aréna #1: Blokkoló hívás",
        "en": "Async & Typing Arena #1: Blocking Call",
        "zh": "异步与类型竞技场 #1：阻塞调用"
      },
      "prompt": {
        "hu": "Egy FastAPI `async def` végpont hirtelen minden felhasználót lefagyaszt 2 másodpercre. Melyik sor a hibás?",
        "en": "A FastAPI `async def` route freezes all concurrent users for 2 seconds. Which line is the culprit?",
        "zh": "某 FastAPI `async def` 接口导致所有并发请求卡顿 2 秒，罪魁祸首是哪一行？"
      },
      "code": "async def report():\n    data = requests.get(\"https://slow.api\", timeout=2)\n    return data.json()",
      "options": [
        {
          "hu": "A szinkron `requests.get` blokkolja az eseményciklust — cseréld `await httpx.AsyncClient.get`-re!",
          "en": "Synchronous `requests.get` blocks the event loop—switch to `await httpx.AsyncClient.get`!",
          "zh": "同步 `requests.get` 阻塞了事件循环——应改为 `await httpx.AsyncClient.get`！"
        },
        {
          "hu": "A `return data.json()` tilos async függvényben",
          "en": "`return data.json()` is invalid in async functions",
          "zh": "async 函数中不能写 `return data.json()`"
        },
        {
          "hu": "A `timeout=2` túl rövid",
          "en": "`timeout=2` is too short",
          "zh": "`timeout=2` 太短"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Async végpontban mindig nem-blokkoló `httpx` klienst vagy `asyncio.to_thread`-et használj.",
        "en": "Never perform blocking I/O on the event loop; use async `httpx` or `asyncio.to_thread`.",
        "zh": "绝不要在事件循环上执行阻塞 I/O，应使用异步 `httpx` 或 `asyncio.to_thread`。"
      }
    },
    {
      "title": {
        "hu": "Async & Typing Aréna #2: `mypy --strict`",
        "en": "Async & Typing Arena #2: `mypy --strict`",
        "zh": "异步与类型竞技场 #2：`mypy --strict`"
      },
      "prompt": {
        "hu": "Miért jelzi hibásnak a `mypy` a `temp + 1` műveletet az alábbi kódban?",
        "en": "Why does `mypy` reject `temp + 1` in the snippet below?",
        "zh": "为什么 `mypy` 会在下面代码的 `temp + 1` 处报错？"
      },
      "code": "def bump(temp: int | None) -> int:\n    return temp + 1",
      "options": [
        {
          "hu": "Mert `temp` lehet `None`, és `None + 1` futásidőben `TypeError`-t dobna",
          "en": "Because `temp` may be `None`, and `None + 1` raises `TypeError` at runtime",
          "zh": "因为 `temp` 可能为 `None`，运行时 `None + 1` 会报 `TypeError`"
        },
        {
          "hu": "Mert az `int | None` szintaxis hibás",
          "en": "Because `int | None` is invalid syntax",
          "zh": "因为 `int | None` 语法错误"
        },
        {
          "hu": "Mert az `1` float típusú",
          "en": "Because `1` is a float",
          "zh": "因为 `1` 是浮点数"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Típusszűkítés (`if temp is None: ...`) szükséges a művelet előtt.",
        "en": "Type narrowing (`if temp is None: ...`) must guard the arithmetic.",
        "zh": "算术运算前必须通过 `if temp is None:` 完成类型收窄。"
      }
    },
    {
      "title": {
        "hu": "Async & Typing Aréna #3: Dekorátor metaadat",
        "en": "Async & Typing Arena #3: Decorator Metadata",
        "zh": "异步与类型竞技场 #3：装饰器元数据"
      },
      "prompt": {
        "hu": "Egy FastMCP eszköz neve váratlanul `'wrapper'` lett a kliensben. Mi maradt le?",
        "en": "A FastMCP tool suddenly appears named `'wrapper'` in the client. What is missing?",
        "zh": "某个 FastMCP 工具在客户端中名称变成了 `'wrapper'`，遗漏了什么？"
      },
      "code": "def trace(fn):\n    def wrapper(*a, **kw):\n        return fn(*a, **kw)\n    return wrapper",
      "options": [
        {
          "hu": "`@functools.wraps(fn)` a `wrapper` fölött",
          "en": "`@functools.wraps(fn)` above `wrapper`",
          "zh": "在 `wrapper` 上方添加 `@functools.wraps(fn)`"
        },
        {
          "hu": "`global fn`",
          "en": "`global fn`",
          "zh": "`global fn`"
        },
        {
          "hu": "`async def`",
          "en": "`async def`",
          "zh": "`async def`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "`@wraps(fn)` nélkül a függvény `__name__` attribútuma `'wrapper'` lesz.",
        "en": "Without `@wraps(fn)`, `__name__` and `__doc__` are overwritten by `wrapper`.",
        "zh": "缺少 `@wraps(fn)` 会覆盖原函数的 `__name__` 和 `__doc__`。"
      }
    },
    {
      "title": {
        "hu": "Async & Typing Aréna #4: Rate limit védelem",
        "en": "Async & Typing Arena #4: Rate-Limit Shield",
        "zh": "异步与类型竞技场 #4：并发限流保护"
      },
      "prompt": {
        "hu": "500 dokumentumot akarsz beágyazni `asyncio`-val, de az API max 5 párhuzamos kérést bír. Mit használsz?",
        "en": "You need to embed 500 docs via `asyncio`, but the API allows at most 5 concurrent requests. What should you use?",
        "zh": "需要用 `asyncio` 向量化 500 篇文档，但上游 API 最多允许 5 个并发请求，应使用什么？"
      },
      "options": [
        {
          "hu": "`asyncio.Semaphore(5)` az `async with sem:` blokkal",
          "en": "`asyncio.Semaphore(5)` with `async with sem:`",
          "zh": "使用 `asyncio.Semaphore(5)` 配合 `async with sem:`"
        },
        {
          "hu": "`time.sleep(5)` minden hívás előtt",
          "en": "`time.sleep(5)` before each call",
          "zh": "每次调用前 `time.sleep(5)`"
        },
        {
          "hu": "500 külön OS folyamat indítása",
          "en": "Spawn 500 OS processes",
          "zh": "启动 500 个系统进程"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `Semaphore(5)` pontosan 5-ön tartja a párhuzamosságot maximális áteresztőképesség mellett.",
        "en": "`Semaphore(5)` maintains max throughput while respecting the 5-request concurrency cap.",
        "zh": "`Semaphore(5)` 在不触碰并发红线的同时实现最高吞吐。"
      }
    },
    {
      "title": {
        "hu": "Async & Typing Aréna #5: Atomikus mentés",
        "en": "Async & Typing Arena #5: Atomic Save",
        "zh": "异步与类型竞技场 #5：原子保存"
      },
      "prompt": {
        "hu": "Hogyan akadályozod meg, hogy áramszünetnél megsérüljön az ágens `state.json` fájlja?",
        "en": "How do you prevent a power cut from corrupting an agent's `state.json`?",
        "zh": "如何防止断电损坏智能体的 `state.json` 文件？"
      },
      "options": [
        {
          "hu": "Írás `.tmp` fájlba, majd atomikus `os.replace(tmp, path)`",
          "en": "Write to a `.tmp` file then atomically swap with `os.replace(tmp, path)`",
          "zh": "先写 `.tmp` 临时文件，再用 `os.replace(tmp, path)` 原子替换"
        },
        {
          "hu": "Közvetlen felülírás `open('state.json', 'w')`-vel",
          "en": "Direct overwrite via `open('state.json', 'w')`",
          "zh": "直接 `open('state.json', 'w')` 覆盖"
        },
        {
          "hu": "Szöveg hozzáfűzése `'a'` módban",
          "en": "Append mode `'a'`",
          "zh": "使用 `'a'` 追加模式"
        }
      ],
      "answer": 0,
      "exp": {
        "hu": "Az `os.replace` atomikus fájlrendszer-művelet, így a célfájl sosem félig írt.",
        "en": "`os.replace` performs an atomic rename so the target file is never half-written.",
        "zh": "`os.replace` 执行原子重命名，目标文件永远完整。"
      },
      "explain": {
        "hu": "Az `os.replace` atomikus fájlrendszer-művelet, így a célfájl sosem félig írt.",
        "en": "`os.replace` performs an atomic rename so the target file is never half-written.",
        "zh": "`os.replace` 执行原子重命名，目标文件永远完整。"
      }
    }
  ],
  "agentRouter": [
    {
      "title": {
        "hu": "Ágens Router #1: Nagy tábla elemzése",
        "en": "Agent Router #1: 2GB Telemetry CSV",
        "zh": "智能体路由 #1：2GB 遥测 CSV 分析"
      },
      "scenario": {
        "hu": "A felhasználó 2 GB-os szenzor CSV-ből kéri a havi átlaghőmérsékletet. Mit válasszon az ágens?",
        "en": "A user asks for monthly average temperatures from a 2GB sensor CSV. Which tool should the agent route to?",
        "zh": "用户要求统计 2GB 传感器 CSV 的月均温，智能体应路由到哪个工具？"
      },
      "options": [
        {
          "hu": "Összes sor bemásolása az LLM promptba",
          "en": "Paste every CSV row into the LLM prompt",
          "zh": "将全部 CSV 行粘贴进提示词"
        },
        {
          "hu": "Determinisztikus Polars / DuckDB aggregációs eszköz futtatása, majd a summary értelmezése",
          "en": "Run a deterministic Polars / DuckDB aggregation tool, then summarize results",
          "zh": "调用确定性 Polars / DuckDB 聚合工具，再总结统计结果"
        },
        {
          "hu": "Véletlenszerű 5 sor kiválasztása",
          "en": "Sample 5 random rows only",
          "zh": "只随机抽样 5 行"
        }
      ],
      "answer": 1,
      "explain": {
        "hu": "A számolást mindig determinisztikus Python/Polars motor végezze, ne a nyelvi modell!",
        "en": "Always delegate numeric aggregation to deterministic code, never LLM guessing.",
        "zh": "数值聚合应始终交由确定性代码引擎执行。"
      }
    },
    {
      "title": {
        "hu": "Ágens Router #2: Javítás utáni ellenőrzés",
        "en": "Agent Router #2: Post-Edit Verification",
        "zh": "智能体路由 #2：修改后的验证闭环"
      },
      "scenario": {
        "hu": "A kódoló ágens módosította a `weather.py` fájlt. Mi legyen a következő kötelező lépés?",
        "en": "The coding agent just edited `weather.py`. What is the mandatory next action?",
        "zh": "编码智能体刚修改完 `weather.py`，下一步必须执行什么？"
      },
      "options": [
        {
          "hu": "Azonnal késznek jelenteni a felhasználónak",
          "en": "Immediately report success to the user",
          "zh": "直接向用户汇报完成"
        },
        {
          "hu": "`ruff check . && mypy . && pytest` futtatása és hibák visszacsatolása",
          "en": "Run `ruff check . && mypy . && pytest` and feed any failures back for repair",
          "zh": "运行 `ruff check . && mypy . && pytest` 并将错误回传自愈"
        },
        {
          "hu": "Törölni a teszteket, ha nem passzolnak",
          "en": "Delete failing tests",
          "zh": "删除失败的测试用例"
        }
      ],
      "answer": 1,
      "explain": {
        "hu": "A fordító/linter/teszt kapu garantálja a valódi regressziómentességet.",
        "en": "Linter + type-check + test gates verify real correctness before handoff.",
        "zh": "Lint + 类型检查 + 单元测试门禁是交付质量的硬保障。"
      }
    },
    {
      "title": {
        "hu": "Ágens Router #3: Költségkeret védelme",
        "en": "Agent Router #3: Subagent Fan-Out",
        "zh": "智能体路由 #3：多子智能体并发管控"
      },
      "scenario": {
        "hu": "Három alágens párhuzamosan vizsgál egy repót. Hogyan előzöd meg az elszabadult költségeket?",
        "en": "Three subagents inspect a repo in parallel. How do you cap spend and prevent hangs?",
        "zh": "三个子智能体并发审计仓库，如何防止超支和挂起？"
      },
      "options": [
        {
          "hu": "`asyncio.TaskGroup` + `asyncio.timeout` + közös `BudgetGuard`",
          "en": "`asyncio.TaskGroup` + `asyncio.timeout` + shared `BudgetGuard`",
          "zh": "`asyncio.TaskGroup` + `asyncio.timeout` + 共享 `BudgetGuard`"
        },
        {
          "hu": "Korlátlan `while True:` ciklusok",
          "en": "Unbounded `while True:` loops",
          "zh": "无上限 `while True:` 循环"
        },
        {
          "hu": "Külön cron job minden sorra",
          "en": "A cron job per line of code",
          "zh": "为每行代码建定时任务"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Strukturált konkurencia + idő- és token-korlát = biztonságos raj-irányítás.",
        "en": "Structured concurrency paired with wall-clock and token budgets keeps swarms bounded.",
        "zh": "结构化并发配合时间与 token 双预算确保多智能体完全可控。"
      }
    },
    {
      "title": {
        "hu": "Ágens Router #4: Titokvédelem",
        "en": "Agent Router #4: Secret Hygiene",
        "zh": "智能体路由 #4：密钥防泄漏"
      },
      "scenario": {
        "hu": "Az ágensnek API-kulcsot kell betöltenie a `.env`-ből, de minden kérését naplózzuk. Mit válassz?",
        "en": "Your agent loads an API key from `.env` while logging full config objects. What should you use?",
        "zh": "智能体需从 `.env` 读取密钥且会打印配置对象，应采用哪种类型？"
      },
      "options": [
        {
          "hu": "Pydantic `SecretStr`, hogy a naplóban csak `**********` jelenjen meg",
          "en": "Pydantic `SecretStr` so logs always print `**********`",
          "zh": "使用 Pydantic `SecretStr` 确保日志中只显示 `**********`"
        },
        {
          "hu": "Sima `str` változó a forráskódba égetve",
          "en": "Plain hardcoded `str` in git",
          "zh": "明文硬编码进 Git"
        },
        {
          "hu": "Base64 szöveg a README-ben",
          "en": "Base64 string in README",
          "zh": "Base64 编码后放进 README"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `SecretStr` megakadályozza a véletlen napló- és trace-szivárgást.",
        "en": "`SecretStr` blocks accidental credential leakage in logs and telemetry.",
        "zh": "`SecretStr` 可杜绝日志与追踪中的凭据泄漏。"
      }
    }
  ],
  "mcpLab": [
    {
      "title": {
        "hu": "MCP & Biztonság #1: `stdout` szennyezés",
        "en": "MCP & Safety #1: `stdout` Corruption",
        "zh": "MCP 与安全 #1：`stdout` 污染故障"
      },
      "prompt": {
        "hu": "A Python MCP szervered induláskor eldobja a kapcsolatot Claude/Cursor-ral. Mi a hiba ebben a kódban?",
        "en": "Your Python MCP server disconnects immediately in Claude/Cursor. What is wrong here?",
        "zh": "Python MCP 服务器在连接客户端时立即断开，以下代码错在哪里？"
      },
      "code": "def handle_call(args):\n    print(\"DEBUG: calling weather tool\")\n    return {\"temp\": -2}",
      "options": [
        {
          "hu": "A `print(...)` a `stdout`-ra ír és tönkreteszi a JSON-RPC folyamot — használd `file=sys.stderr`-t!",
          "en": "`print(...)` writes to `stdout` and corrupts JSON-RPC framing—log to `sys.stderr`!",
          "zh": "`print(...)` 污染了 `stdout` JSON-RPC 帧——日志必须写往 `sys.stderr`！"
        },
        {
          "hu": "A `-2` negatív szám tilos MCP-ben",
          "en": "Negative numbers like `-2` are forbidden in MCP",
          "zh": "MCP 禁止返回负数"
        },
        {
          "hu": "A szótár nem adható vissza",
          "en": "Dicts cannot be returned",
          "zh": "不能返回字典"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Stdio MCP szerverben a `stdout` kizárólag a JSON-RPC protokollé.",
        "en": "In stdio MCP servers, `stdout` belongs exclusively to JSON-RPC protocol frames.",
        "zh": "在 stdio 模式下，`stdout` 必须专供 JSON-RPC 协议帧使用。"
      }
    },
    {
      "title": {
        "hu": "MCP & Biztonság #2: Parancs-injekció",
        "en": "MCP & Safety #2: Command Injection",
        "zh": "MCP 与安全 #2：命令注入防御"
      },
      "prompt": {
        "hu": "Melyik alfolyamat-hívás biztonságos egy MCP tesztfuttató eszközben?",
        "en": "Which subprocess call is safe inside an MCP test-runner tool?",
        "zh": "在 MCP 测试运行工具中，哪种 `subprocess` 调用才是安全的？"
      },
      "code": "# target comes from an LLM tool argument",
      "options": [
        {
          "hu": "`subprocess.run(f\"pytest {target}\", shell=True)`",
          "en": "`subprocess.run(f\"pytest {target}\", shell=True)`",
          "zh": "`subprocess.run(f\"pytest {target}\", shell=True)`"
        },
        {
          "hu": "`subprocess.run([\"pytest\", \"-q\", str(validated_path)], shell=False, timeout=30)`",
          "en": "`subprocess.run([\"pytest\", \"-q\", str(validated_path)], shell=False, timeout=30)`",
          "zh": "`subprocess.run([\"pytest\", \"-q\", str(validated_path)], shell=False, timeout=30)`"
        },
        {
          "hu": "`os.system(\"pytest \" + target)`",
          "en": "`os.system(\"pytest \" + target)`",
          "zh": "`os.system(\"pytest \" + target)`"
        }
      ],
      "answer": 1,
      "explain": {
        "hu": "Argumentumlista + `shell=False` + útvonal-validáció + `timeout` zárja ki a shell-injekciót.",
        "en": "Arg list + `shell=False` + resolved path check + `timeout` eliminates shell injection.",
        "zh": "参数列表 + `shell=False` + 路径校验 + 超时彻底封堵命令注入。"
      }
    },
    {
      "title": {
        "hu": "MCP & Biztonság #3: Útvonal-kiszökés",
        "en": "MCP & Safety #3: Path Traversal",
        "zh": "MCP 与安全 #3：路径穿越防御"
      },
      "prompt": {
        "hu": "Az LLM a `../../.ssh/id_rsa` argumentumot küldte a `read_repo_file` MCP eszköznek. Mi állítja meg?",
        "en": "An LLM sends `../../.ssh/id_rsa` to `read_repo_file`. What blocks it reliably?",
        "zh": "模型向 `read_repo_file` 传入 `../../.ssh/id_rsa`，什么能可靠拦截？"
      },
      "options": [
        {
          "hu": "`(root / arg).resolve().is_relative_to(root.resolve())` ellenőrzés",
          "en": "`(root / arg).resolve().is_relative_to(root.resolve())` guard",
          "zh": "`(root / arg).resolve().is_relative_to(root.resolve())` 校验"
        },
        {
          "hu": "`arg.startswith('/')` ellenőrzés",
          "en": "Checking `arg.startswith('/')` only",
          "zh": "仅检查 `arg.startswith('/')`"
        },
        {
          "hu": "Csak a fájlméret ellenőrzése",
          "en": "Checking file size only",
          "zh": "只检查文件大小"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `.resolve()` feloldja a `..` és symlink hivatkozásokat, mielőtt ellenőriznénk a gyökérkönyvtárat.",
        "en": "`.resolve()` collapses `..` and symlinks before verifying containment within `root`.",
        "zh": "`.resolve()` 先消除 `..` 与符号链接，再确认仍位于根目录内部。"
      }
    },
    {
      "title": {
        "hu": "MCP & Biztonság #4: Séma-szigor",
        "en": "MCP & Safety #4: Schema Strictness",
        "zh": "MCP 与安全 #4：严格模式校验"
      },
      "prompt": {
        "hu": "Miért adjuk meg a `extra='forbid'` beállítást a Pydantic MCP bemeneti modelleken?",
        "en": "Why set `model_config = ConfigDict(extra='forbid')` on Pydantic MCP tool inputs?",
        "zh": "为什么要在 Pydantic MCP 工具输入模型上启用 `extra='forbid'`？"
      },
      "options": [
        {
          "hu": "Azonnal visszautasítja az ismeretlen/hallucinált JSON kulcsokat csendes figyelmen kívül hagyás helyett",
          "en": "Immediately rejects unknown/hallucinated JSON keys instead of silently ignoring them",
          "zh": "立即拒绝未知或幻觉字段，而不是静默忽略"
        },
        {
          "hu": "Törli a meglévő mezőket",
          "en": "Deletes existing fields",
          "zh": "删除已有字段"
        },
        {
          "hu": "Engedélyezi az SQL-t a JSON-ban",
          "en": "Enables raw SQL inside JSON",
          "zh": "允许 JSON 中写原生 SQL"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A szigorú visszajelzés segít az ágensnek azonnal korrigálni a félreírt paraméterneveket.",
        "en": "Strict rejection lets the agent immediately self-correct misspelled parameter names.",
        "zh": "严格拒绝能让智能体第一时间发现并纠正拼写错误的参数名。"
      }
    }
  ]
};
