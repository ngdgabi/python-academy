window.ACADEMY_LESSONS_PART2 = [
  {
    "id": "py-28",
    "num": 28,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Fájlok, JSON és atomikus írás",
      "en": "Files, JSON & Atomic Writes",
      "zh": "文件读写、JSON 与原子写入"
    },
    "summary": {
      "hu": "UTF-8 fájlkezelés és biztonságos ideiglenes fájlcsere adatvesztés ellen.",
      "en": "UTF-8 JSON I/O with atomic temp-file replacement to prevent corruption.",
      "zh": "UTF-8 JSON 读写与临时文件原子替换，避免半写损坏。"
    },
    "agenticNote": {
      "hu": "Az ágens-állapotot mindig temp fájlba írd, majd `os.replace()`-szel cseréld ki, hogy összeomláskor se sérüljön a JSON!",
      "en": "Write agent checkpoints to a temp file then `os.replace()` so a crash never leaves half-written JSON!",
      "zh": "将智能体检查点写入临时文件再调用 `os.replace()`，崩溃也不会破坏 JSON！"
    },
    "code": "import json, os\nfrom pathlib import Path\n\ndef save_json(path: Path, data: dict[str, object]) -> None:\n    tmp = path.with_suffix(\".tmp\")\n    tmp.write_text(json.dumps(data, indent=2), encoding=\"utf-8\")\n    os.replace(tmp, path)\n\nprint(\"Atomic writer ready for state.json\")",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "tmp",
            "v": "state.tmp"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Először ideiglenes fájlba írjuk a teljes JSON tartalmat UTF-8 kódolással.",
          "en": "First write the complete UTF-8 JSON payload to a sibling `.tmp` file.",
          "zh": "先将完整 UTF-8 JSON 写入同目录 `.tmp` 临时文件。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "op",
            "v": "POSIX atomic rename"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `os.replace` atomikus operáció: az olvasó vagy a régi, vagy az új teljes fájlt látja.",
          "en": "`os.replace` is atomic: readers see either the old or new complete file, never partial bytes.",
          "zh": "`os.replace` 为原子操作，读取方永远不会看到残缺文件。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "status",
            "v": "crash-safe"
          }
        ],
        "out": [
          "Atomic writer ready for state.json"
        ],
        "explain": {
          "hu": "Megbízható állapotmentés hosszú futású ágensekhez.",
          "en": "Crash-safe persistence for long-running agents.",
          "zh": "为长周期智能体提供崩溃安全的持久化。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes ideiglenes fájlba írni, majd `os.replace()`-t hívni állapotmentéskor?",
        "en": "Why write to a temp file and call `os.replace()` when saving JSON state?",
        "zh": "为什么保存 JSON 状态时要先写临时文件再 `os.replace()`？"
      },
      "opts": [
        {
          "hu": "Hogy összeomlás vagy leállás esetén se maradjon félig kiírt, sérült fájl",
          "en": "So a crash or power cut never leaves a half-written corrupted file",
          "zh": "防止进程崩溃或中断留下残缺损坏的文件"
        },
        {
          "hu": "Mert a `json.dumps` nem támogatja a `.json` kiterjesztést",
          "en": "Because `json.dumps` rejects `.json` filenames",
          "zh": "因为 `json.dumps` 不支持 `.json` 后缀"
        },
        {
          "hu": "Mert tömöríti a fájlt ZIP-be",
          "en": "Because it compresses the file into a ZIP",
          "zh": "因为它会自动压缩为 ZIP"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Az atomikus fájlcsere alapvető produkciós minta állapotfájloknál és memóriatárolóknál.",
        "en": "Atomic rename is a foundational production pattern for checkpoints and agent memory stores.",
        "zh": "原子替换是生产级状态文件与智能体记忆库的标准实践。"
      }
    }
  },
  {
    "id": "py-29",
    "num": 29,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Aszinkron HTTP kliens: `httpx`",
      "en": "Async HTTP Client with `httpx`",
      "zh": "使用 `httpx` 发送异步 HTTP 请求"
    },
    "summary": {
      "hu": "Kapcsolat-újrahasznosítás, időkorlátok és HTTP státusz-ellenőrzés `httpx.AsyncClient`-tel.",
      "en": "Connection pooling, strict timeouts, and `raise_for_status()` with `httpx`.",
      "zh": "借助 `httpx.AsyncClient` 实现连接池复用、严格超时与状态码校验。"
    },
    "agenticNote": {
      "hu": "Mindig adj meg `httpx.Timeout(10.0)` korlátot a külső API eszközöknek, különben egy lógó szerver megakasztja az ágenst.",
      "en": "Always configure `httpx.Timeout(10.0)` on external tool clients so a stalled API never hangs your agent.",
      "zh": "务必为外部工具设置 `httpx.Timeout(10.0)`，避免上游卡死拖垮智能体。"
    },
    "code": "import httpx\n\ndef build_client() -> httpx.AsyncClient:\n    return httpx.AsyncClient(\n        base_url=\"https://api.example.com\",\n        timeout=httpx.Timeout(10.0, connect=3.0),\n        headers={\"User-Agent\": \"PythonAcademy/3.13\"},\n    )\n\nclient = build_client()\nprint(\"Timeout:\", client.timeout)",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "base_url",
            "v": "https://api.example.com"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A megosztott `AsyncClient` újrahasznosítja a TLS kapcsolatokat, így sokkal gyorsabb.",
          "en": "A shared `AsyncClient` reuses TLS connections via pooling.",
          "zh": "复用 `AsyncClient` 可共享 TLS 连接池，大幅降低延迟。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "timeout",
            "v": "10s total / 3s connect"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Külön csatlakozási és olvasási időkorlát véd a hálózati elakadástól.",
          "en": "Separate connect and read timeouts defend against hung sockets.",
          "zh": "区分连接超时与总超时，快速发现网络故障。"
        }
      },
      {
        "line": 10,
        "state": [
          {
            "k": "ready",
            "v": "AsyncClient configured"
          }
        ],
        "out": [
          "Timeout: Timeout(timeout=10.0, connect=3.0)"
        ],
        "explain": {
          "hu": "Használat után `async with client:` gondoskodik a lezárásról.",
          "en": "Use `async with client:` to close sockets cleanly on shutdown.",
          "zh": "配合 `async with client:` 在退出时安全关闭连接。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes `httpx.AsyncClient`-et használni a `requests` helyett `asyncio` alkalmazásokban?",
        "en": "Why prefer `httpx.AsyncClient` over `requests` inside `asyncio` apps?",
        "zh": "在 `asyncio` 应用中为什么应选用 `httpx.AsyncClient` 而非 `requests`？"
      },
      "opts": [
        {
          "hu": "Mert a `requests` blokkolja az eseményciklust, a `httpx` pedig natívan nem-blokkoló",
          "en": "`requests` blocks the event loop, while `httpx` is natively non-blocking",
          "zh": "`requests` 会阻塞事件循环，而 `httpx` 原生支持非阻塞异步 I/O"
        },
        {
          "hu": "Mert a `httpx` nem használ TCP-t",
          "en": "Because `httpx` skips TCP",
          "zh": "因为 `httpx` 不使用 TCP"
        },
        {
          "hu": "Mert a `requests` nem támogat JSON-t",
          "en": "Because `requests` cannot parse JSON",
          "zh": "因为 `requests` 不支持 JSON"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Az aszinkron `httpx` HTTP/2-t és kapcsolatpoolt is kínál blokkolás nélkül.",
        "en": "`httpx` supports async I/O, HTTP/2, and connection pooling without stalling coroutines.",
        "zh": "`httpx` 支持异步 I/O、HTTP/2 与连接池，绝不阻塞协程。"
      }
    }
  },
  {
    "id": "py-30",
    "num": 30,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "FastAPI webes API és OpenAPI séma",
      "en": "Building a Web API with FastAPI",
      "zh": "使用 FastAPI 构建现代 Web API"
    },
    "summary": {
      "hu": "Aszinkron végpontok, Pydantic kérés/válasz modellek és automatikus Swagger doksi.",
      "en": "Async routes, Pydantic request/response models, and automatic OpenAPI docs.",
      "zh": "异步路由、Pydantic 请求/响应校验与自动 OpenAPI 文档。"
    },
    "agenticNote": {
      "hu": "A FastAPI által generált `/openapi.json` közvetlenül importálható MCP- vagy OpenAI-eszközkatalógusként!",
      "en": "FastAPI's generated `/openapi.json` can be imported directly as an agent tool catalog!",
      "zh": "FastAPI 自动生成的 `/openapi.json` 可直接作为智能体工具目录导入！"
    },
    "code": "from fastapi import FastAPI\nfrom pydantic import BaseModel\n\napp = FastAPI(title=\"Weather API\")\n\nclass PingOut(BaseModel):\n    status: str\n    version: str\n\n@app.get(\"/health\", response_model=PingOut)\nasync def health() -> PingOut:\n    return PingOut(status=\"ok\", version=\"3.13\")",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "app",
            "v": "FastAPI('Weather API')"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `FastAPI` alkalmazás automatikusan regisztrálja a `/docs` és `/openapi.json` útvonalakat.",
          "en": "`FastAPI` automatically exposes `/docs` and `/openapi.json`.",
          "zh": "`FastAPI` 自动注册 `/docs` 交互文档与 `/openapi.json`。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "route",
            "v": "GET /health -> PingOut"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `response_model=PingOut` garantálja, hogy soha ne szivárogjon ki váratlan mező a válaszban.",
          "en": "`response_model=PingOut` filters responses so internal fields never leak.",
          "zh": "`response_model=PingOut` 过滤响应字段，避免内部隐私数据泄漏。"
        }
      },
      {
        "line": 11,
        "state": [
          {
            "k": "200 OK",
            "v": "{\"status\":\"ok\",\"version\":\"3.13\"}"
          }
        ],
        "out": [
          "GET /health -> 200 {\"status\":\"ok\",\"version\":\"3.13\"}"
        ],
        "explain": {
          "hu": "Típusbiztos, aszinkron JSON API 12 sorban.",
          "en": "Type-safe, async JSON API in 12 lines.",
          "zh": "12 行代码完成强类型异步 JSON API。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Milyen biztonsági szerepe van a `response_model` paraméternek FastAPI-ban?",
        "en": "What security benefit does `response_model` provide in FastAPI?",
        "zh": "FastAPI 中的 `response_model` 有何安全作用？"
      },
      "opts": [
        {
          "hu": "Kiszűri a modellben nem szereplő belső mezőket (pl. jelszó hash-t) a kimenetből",
          "en": "Strips undeclared internal fields (like password hashes) from responses",
          "zh": "自动过滤未声明的内部字段（如密码哈希），防止数据泄漏"
        },
        {
          "hu": "Titkosítja a merevlemezt",
          "en": "Encrypts the server hard drive",
          "zh": "加密服务器硬盘"
        },
        {
          "hu": "Kikapcsolja a HTTPS-t",
          "en": "Disables HTTPS",
          "zh": "关闭 HTTPS"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `response_model` kimeneti szűrőként és szerződés-ellenőrzőként is működik.",
        "en": "`response_model` acts as both a response serializer and a strict field allowlist.",
        "zh": "`response_model` 既是响应序列化器，也是严格的字段白名单。"
      }
    }
  },
  {
    "id": "py-31",
    "num": 31,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "FastAPI függőséginjektálás (`Depends`)",
      "en": "FastAPI Dependency Injection (`Depends`)",
      "zh": "FastAPI 依赖注入 (`Depends`)"
    },
    "summary": {
      "hu": "Auth-ellenőrzés, DB-munkamenet és tesztelhető `dependency_overrides`.",
      "en": "Clean auth guards, DB sessions, and testable `dependency_overrides`.",
      "zh": "优雅实现鉴权守卫、数据库会话与测试依赖覆盖。"
    },
    "agenticNote": {
      "hu": "A `Depends()` lehetővé teszi, hogy az ágens a teljes API-t valódi külső adatbázis nélkül, memóriában tesztelje!",
      "en": "`Depends()` lets coding agents test full API routes in-memory by swapping dependencies cleanly!",
      "zh": "`Depends()` 让智能体可在测试中轻松替换真实数据库或上游依赖！"
    },
    "code": "from fastapi import Depends, FastAPI, Header, HTTPException\n\napp = FastAPI()\n\ndef require_key(x_api_key: str = Header(...)) -> str:\n    if x_api_key != \"ngd-secret\":\n        raise HTTPException(status_code=401, detail=\"Invalid key\")\n    return x_api_key\n\n@app.get(\"/secure\")\nasync def secure(key: str = Depends(require_key)) -> dict[str, bool]:\n    return {\"authorized\": bool(key)}",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "dep",
            "v": "require_key(Header)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `Header(...)` automatikusan kiolvassa a `X-Api-Key` HTTP fejlécet.",
          "en": "`Header(...)` extracts and validates the `X-Api-Key` HTTP header.",
          "zh": "`Header(...)` 自动提取并校验 `X-Api-Key` 请求头。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "guard",
            "v": "401 Unauthorized"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Hibás kulcsnál a végpont törzse el sem indul, 401-es hiba megy vissza.",
          "en": "Invalid keys abort with HTTP 401 before the route handler ever runs.",
          "zh": "密钥无效时直接返回 401，业务逻辑根本不会执行。"
        }
      },
      {
        "line": 10,
        "state": [
          {
            "k": "Depends",
            "v": "injected cleanly"
          }
        ],
        "out": [
          "GET /secure -> 200 {\"authorized\": true}"
        ],
        "explain": {
          "hu": "Újrafelhasználható auth-réteg tetszőleges számú végponton.",
          "en": "Reusable auth guard across any number of endpoints.",
          "zh": "可在任意数量路由间复用的鉴权依赖。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hogyan cserélheted ki egy FastAPI végpont adatbázis-függőségét `pytest`-ben?",
        "en": "How do you swap a FastAPI route dependency during `pytest`?",
        "zh": "在 `pytest` 中如何替换 FastAPI 路由的依赖项？"
      },
      "opts": [
        {
          "hu": "`app.dependency_overrides[get_db] = fake_db`",
          "en": "`app.dependency_overrides[get_db] = fake_db`",
          "zh": "`app.dependency_overrides[get_db] = fake_db`"
        },
        {
          "hu": "Át kell írni az éles kódot minden teszt előtt",
          "en": "Edit production source files before each test",
          "zh": "每次测试前手动修改生产代码"
        },
        {
          "hu": "Csak Dockerben lehetséges",
          "en": "Only possible inside Docker",
          "zh": "只能在 Docker 中完成"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `dependency_overrides` tiszta, hivatalos mechanizmus izolált API tesztekhez.",
        "en": "`dependency_overrides` is FastAPI's built-in hook for clean, isolated route tests.",
        "zh": "`dependency_overrides` 是 FastAPI 官方内置的隔离测试机制。"
      }
    }
  },
  {
    "id": "py-32",
    "num": 32,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "SQLite3 és paraméterezett SQL (SQLi védelem)",
      "en": "SQLite3 & Parameterized Queries",
      "zh": "SQLite3 与参数化查询（防范 SQL 注入）"
    },
    "summary": {
      "hu": "Beépített lokális adatbázis biztonságos `?` helyőrzőkkel.",
      "en": "Zero-dependency local persistence with safe `?` parameter binding.",
      "zh": "零依赖本地持久化与严格防止注入的 `?` 参数绑定。"
    },
    "agenticNote": {
      "hu": "Soha ne használj f-stringet SQL lekérdezésben — az AI prompt-injekció azonnal SQL-injekcióvá válna!",
      "en": "Never interpolate f-strings into SQL—prompt injection against an agent becomes instant SQL injection!",
      "zh": "绝对禁止用 f-string 拼接 SQL，否则提示词注入会直接演变为 SQL 注入！"
    },
    "code": "import sqlite3\n\ncon = sqlite3.connect(\":memory:\")\ncon.execute(\"CREATE TABLE readings (station TEXT, temp INT)\")\ncon.execute(\"INSERT INTO readings VALUES (?, ?)\", (\"Park\", -2))\nrow = con.execute(\"SELECT station, temp FROM readings WHERE station = ?\", (\"Park\",)).fetchone()\nprint(row)",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "db",
            "v": "sqlite3 :memory:"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `:memory:` adatbázis tökéletes villámgyors integrációs tesztekhez.",
          "en": "`:memory:` databases make integration tests instant and isolated.",
          "zh": "`:memory:` 内存数据库非常适合极速隔离测试。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "binding",
            "v": "(\"Park\", -2)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `?` helyőrzők adatként, nem SQL kódként kötik be a paramétereket.",
          "en": "`?` placeholders bind values safely as data, never executable SQL.",
          "zh": "`?` 占位符将参数严格作为数据绑定，彻底杜绝注入。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "row",
            "v": "('Park', -2)"
          }
        ],
        "out": [
          "('Park', -2)"
        ],
        "explain": {
          "hu": "Biztonságos, gyors lekérdezés külső adatbázis-szerver nélkül.",
          "en": "Safe, fast local query with zero external services.",
          "zh": "无需外部服务即可完成安全快速的本地查询。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik SQLite lekérdezés védett SQL injekció ellen?",
        "en": "Which SQLite query is safe against SQL injection?",
        "zh": "以下哪种 SQLite 查询方式能有效防范 SQL 注入？"
      },
      "opts": [
        {
          "hu": "`con.execute(f\"SELECT * FROM u WHERE name='{user}'\")`",
          "en": "`con.execute(f\"SELECT * FROM u WHERE name='{user}'\")`",
          "zh": "`con.execute(f\"SELECT * FROM u WHERE name='{user}'\")`"
        },
        {
          "hu": "`con.execute(\"SELECT * FROM u WHERE name = ?\", (user,))`",
          "en": "`con.execute(\"SELECT * FROM u WHERE name = ?\", (user,))`",
          "zh": "`con.execute(\"SELECT * FROM u WHERE name = ?\", (user,))`"
        },
        {
          "hu": "`con.execute(\"SELECT * FROM u WHERE name = \" + user)`",
          "en": "`con.execute(\"SELECT * FROM u WHERE name = \" + user)`",
          "zh": "`con.execute(\"SELECT * FROM u WHERE name = \" + user)`"
        }
      ],
      "ans": 1,
      "exp": {
        "hu": "A `?` paraméter-kötés megakadályozza, hogy a felhasználói vagy LLM bemenet SQL parancsként fusson.",
        "en": "Parameterized `?` queries keep untrusted user or LLM text strictly separated from SQL syntax.",
        "zh": "参数化 `?` 绑定确保不可信文本与 SQL 语法完全隔离。"
      }
    }
  },
  {
    "id": "py-33",
    "num": 33,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "`collections`: `Counter`, `defaultdict`, `deque`",
      "en": "`collections`: `Counter`, `defaultdict`, `deque`",
      "zh": "`collections` 高效容器：`Counter` 与 `deque`"
    },
    "summary": {
      "hu": "Gyors gyakoriság-számlálás és fix méretű gördülő memóriapufferek.",
      "en": "Fast frequency counting and fixed-size rolling history buffers.",
      "zh": "高效词频统计与固定容量的滑动窗口缓存。"
    },
    "agenticNote": {
      "hu": "A `deque(maxlen=20)` ideális gördülő ablak az ágens utolsó 20 lépésének memóriában tartásához.",
      "en": "`deque(maxlen=20)` is ideal for a bounded sliding window of an agent's recent tool turns.",
      "zh": "`deque(maxlen=20)` 非常适合维护智能体最近 20 步的有界滑动记忆窗口。"
    },
    "code": "from collections import Counter, deque\n\nhistory: deque[str] = deque(maxlen=3)\nfor step in [\"plan\", \"read\", \"edit\", \"test\"]:\n    history.append(step)\ncounts = Counter([\"ok\", \"ok\", \"retry\"])\nprint(\"window=\", list(history), \"top=\", counts.most_common(1))",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "deque",
            "v": "maxlen=3"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `maxlen=3` automatikusan kidobja a legrégebbi elemet, ha új érkezik.",
          "en": "`maxlen=3` automatically evicts the oldest entry when full.",
          "zh": "`maxlen=3` 满容量时自动淘汰最旧元素，防止内存无限增长。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "history",
            "v": "['read', 'edit', 'test']"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `'plan'` automatikusan kikerült, O(1) idő alatt.",
          "en": "`'plan'` was evicted automatically in O(1) time.",
          "zh": "`'plan'` 以 O(1) 时间自动移出窗口。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "most_common",
            "v": "[('ok', 2)]"
          }
        ],
        "out": [
          "window= ['read', 'edit', 'test'] top= [('ok', 2)]"
        ],
        "explain": {
          "hu": "A `Counter` pillanatok alatt összegzi a hiba- és státuszstatisztikákat.",
          "en": "`Counter` tallies tool outcomes and error frequencies in one line.",
          "zh": "`Counter` 一行代码即可统计工具状态与错误分布。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi történik `deque(maxlen=5)` esetén, ha a 6. elemet is hozzáadod `.append()`-del?",
        "en": "What happens when you `.append()` a 6th item to `deque(maxlen=5)`?",
        "zh": "向 `deque(maxlen=5)` 追加第 6 个元素时会发生什么？"
      },
      "opts": [
        {
          "hu": "`IndexError` kivételt dob",
          "en": "Raises `IndexError`",
          "zh": "抛出 `IndexError`"
        },
        {
          "hu": "A legrégebbi (bal oldali) elem automatikusan törlődik O(1) időben",
          "en": "The oldest left-hand item is evicted automatically in O(1) time",
          "zh": "最左侧最旧元素以 O(1) 时间自动弹出"
        },
        {
          "hu": "Megduplázza a `maxlen` értékét",
          "en": "Doubles `maxlen` automatically",
          "zh": "自动将 `maxlen` 翻倍"
        }
      ],
      "ans": 1,
      "exp": {
        "hu": "Ezért ideális a `deque(maxlen=N)` korlátos napló- és kontextusablakokhoz.",
        "en": "Bounded `deque` prevents unbounded memory growth in telemetry and agent buffers.",
        "zh": "有界 `deque` 是防止日志与智能体上下文内存泄漏的利器。"
      }
    }
  },
  {
    "id": "py-34",
    "num": 34,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "`itertools` csővezetékek és `batched`",
      "en": "`itertools` Pipelines & `batched`",
      "zh": "`itertools` 流水线与 `batched` 分批"
    },
    "summary": {
      "hu": "Kötegelt feldolgozás (`itertools.batched`) memóriabarát módon.",
      "en": "Memory-friendly chunking with Python 3.12+ `itertools.batched`.",
      "zh": "使用 Python 3.12+ `itertools.batched` 实现省内存的分批处理。"
    },
    "agenticNote": {
      "hu": "Az embedding API-k általában 64–128 szöveget fogadnak egy kérésben — a `batched(docs, 64)` 1 sorban megoldja!",
      "en": "Embedding APIs take 64–128 texts per call—`batched(docs, 64)` chunks them cleanly in 1 line!",
      "zh": "向量化接口通常按批接收文档，`batched(docs, 64)` 一行代码搞定分批！"
    },
    "code": "from itertools import batched\n\ndocs = [\"doc1\", \"doc2\", \"doc3\", \"doc4\", \"doc5\"]\nfor idx, chunk in enumerate(batched(docs, 2), start=1):\n    print(f\"batch {idx}: {chunk}\")",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "itertools",
            "v": "batched (Py 3.12+)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `batched` lusta iterátor, amely fix méretű tuple kötegeket ad vissza.",
          "en": "`batched` lazily yields fixed-size tuples without copying the whole sequence.",
          "zh": "`batched` 惰性产出固定大小的元组批次，不复制整个列表。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "batch 1",
            "v": "('doc1', 'doc2')"
          }
        ],
        "out": [
          "batch 1: ('doc1', 'doc2')"
        ],
        "explain": {
          "hu": "Az első köteg két elemet tartalmaz.",
          "en": "The first batch contains two items.",
          "zh": "第一批包含两个元素。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "batch 3",
            "v": "('doc5',)"
          }
        ],
        "out": [
          "batch 1: ('doc1', 'doc2')",
          "batch 2: ('doc3', 'doc4')",
          "batch 3: ('doc5',)"
        ],
        "explain": {
          "hu": "Az utolsó maradék elem sem vész el, egyelemű tuple-ként érkezik.",
          "en": "The trailing remainder arrives cleanly as a 1-item tuple.",
          "zh": "末尾剩余元素以单元素元组完整输出。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit ad vissza a `list(batched([1, 2, 3, 4, 5], 2))` hívás?",
        "en": "What does `list(batched([1, 2, 3, 4, 5], 2))` return?",
        "zh": "`list(batched([1, 2, 3, 4, 5], 2))` 返回什么结果？"
      },
      "opts": [
        {
          "hu": "`[(1, 2), (3, 4), (5,)]`",
          "en": "`[(1, 2), (3, 4), (5,)]`",
          "zh": "`[(1, 2), (3, 4), (5,)]`"
        },
        {
          "hu": "`[(1, 2), (3, 4)]` (az 5 elvész)",
          "en": "`[(1, 2), (3, 4)]` (drops 5)",
          "zh": "`[(1, 2), (3, 4)]`（丢弃 5）"
        },
        {
          "hu": "`ValueError`",
          "en": "`ValueError`",
          "zh": "`ValueError`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Alapértelmezetten az utolsó köteg rövidebb lehet (`strict=True` kérhető, ha pontos oszthatóság kell).",
        "en": "By default the last batch may be shorter; pass `strict=True` only when exact divisibility is required.",
        "zh": "默认允许最后一批不足长度；需要严格整除时才传 `strict=True`。"
      }
    }
  },
  {
    "id": "py-35",
    "num": 35,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Időzóna-biztos dátumok (`datetime.UTC`)",
      "en": "Timezone-Aware Datetimes (`datetime.UTC`)",
      "zh": "带时区的日期时间 (`datetime.UTC`)"
    },
    "summary": {
      "hu": "Kerüld a naiv `utcnow()`-t — használj mindig `datetime.now(UTC)`-t.",
      "en": "Avoid naive `utcnow()`—always store UTC-aware ISO-8601 timestamps.",
      "zh": "告别已废弃的 `utcnow()`，统一使用带时区的 `datetime.now(UTC)`。"
    },
    "agenticNote": {
      "hu": "A határidőket és token-kvóta ablakokat mindig UTC-ben számold, hogy a nyári időszámítás ne okozzon hibát.",
      "en": "Compute rate-limit windows and deadlines in UTC so daylight saving shifts never break agent timers.",
      "zh": "限流窗口与截止时间一律采用 UTC，避免夏令时切换造成异常。"
    },
    "code": "from datetime import UTC, datetime, timedelta\n\nnow = datetime.now(UTC)\ndeadline = now + timedelta(seconds=30)\nprint(\"ISO:\", now.isoformat(timespec=\"seconds\"))\nprint(\"Valid:\", deadline > now)",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "tzinfo",
            "v": "datetime.UTC"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `datetime.now(UTC)` (Python 3.11+) időzóna-tudatos (`aware`) időbélyeget ad.",
          "en": "`datetime.now(UTC)` produces a timezone-aware timestamp.",
          "zh": "`datetime.now(UTC)` 生成带 UTC 时区信息的时间戳。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "budget",
            "v": "+30s"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `timedelta` tiszta időtartam-aritmetikát nyújt.",
          "en": "`timedelta` performs clean duration arithmetic.",
          "zh": "`timedelta` 提供清晰的时间差运算。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "comparison",
            "v": "True"
          }
        ],
        "out": [
          "ISO: 2026-12-19T17:35:00+00:00",
          "Valid: True"
        ],
        "explain": {
          "hu": "Az ISO-8601 `+00:00` formátum egyértelmű minden kliens és adatbázis számára.",
          "en": "ISO-8601 with `+00:00` is unambiguous across APIs, databases, and logs.",
          "zh": "带 `+00:00` 的 ISO-8601 格式在跨服务与日志中绝无歧义。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért elavult a `datetime.utcnow()` Python 3.12+ verzióban?",
        "en": "Why is `datetime.utcnow()` deprecated in Python 3.12+?",
        "zh": "为什么 `datetime.utcnow()` 在 Python 3.12+ 中被废弃？"
      },
      "opts": [
        {
          "hu": "Mert naiv (időzóna nélküli) objektumot ad vissza, ami összehasonlítási hibákat okoz",
          "en": "It returns a naive datetime without `tzinfo`, causing timezone bugs",
          "zh": "它返回不含时区的朴素时间对象，极易引发时区混用缺陷"
        },
        {
          "hu": "Mert nem ismeri a szökőéveket",
          "en": "It ignores leap years",
          "zh": "它不支持闰年"
        },
        {
          "hu": "Mert csak Linuxon működik",
          "en": "It only works on Linux",
          "zh": "仅在 Linux 下可用"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `datetime.now(UTC)` mindig időzónával együtt tárolja az időpontot.",
        "en": "`datetime.now(UTC)` explicitly attaches UTC `tzinfo` so comparisons stay safe.",
        "zh": "`datetime.now(UTC)` 显式附带 UTC 时区，确保时间比较安全一致。"
      }
    }
  },
  {
    "id": "py-36",
    "num": 36,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Exponenciális újrapróbálkozás (`retry` + jitter)",
      "en": "Exponential Backoff & Jitter Retries",
      "zh": "指数退避与抖动重试策略"
    },
    "summary": {
      "hu": "Átmeneti 429/503 hálózati hibák ellenálló kezelése jitterrel.",
      "en": "Resilient retries for transient 429/503 API errors with randomized jitter.",
      "zh": "使用带随机抖动的指数退避优雅处理 429/503 临时故障。"
    },
    "agenticNote": {
      "hu": "Csak idempotens olvasásokat és átmeneti hibákat próbálj újra — 400-as validációs hibánál sose várj feleslegesen!",
      "en": "Retry only transient 429/5xx failures, never 400 validation errors—and always cap max attempts.",
      "zh": "仅对 429/5xx 等临时错误重试，切勿对 400 参数错误盲目重试，并设最大次数上限。"
    },
    "code": "import random\n\ndef backoff_delay(attempt: int, base: float = 0.5) -> float:\n    cap = min(8.0, base * (2 ** attempt))\n    return round(cap + random.uniform(0.0, 0.25), 3)\n\nfor i in range(3):\n    print(f\"attempt {i}: sleep {backoff_delay(i)}s\")",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "cap",
            "v": "min(8.0, 0.5 * 2^attempt)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A felső korlát (`min(8.0, ...)`) megakadályozza a végtelen várakozást.",
          "en": "Capping exponential growth prevents unbounded wait times.",
          "zh": "设置等待上限避免退避时间无限膨胀。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "jitter",
            "v": "+0..0.25s random"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A véletlen jitter szétteríti a párhuzamos kliensek újrapróbálkozásait (thundering herd ellen).",
          "en": "Jitter desynchronizes concurrent workers to avoid thundering-herd retries.",
          "zh": "随机抖动错开并发客户端的重试时间，避免惊群效应。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "schedule",
            "v": "0.5s -> 1.0s -> 2.0s"
          }
        ],
        "out": [
          "attempt 0: sleep 0.612s",
          "attempt 1: sleep 1.148s",
          "attempt 2: sleep 2.083s"
        ],
        "explain": {
          "hu": "Kiszámítható, hálózatbarát újrapróbálkozási görbe.",
          "en": "Smooth, API-friendly backoff progression.",
          "zh": "平滑且对上游 API 友好的退避重试曲线。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért adunk véletlen jittert az exponenciális backoff késleltetéshez?",
        "en": "Why add random jitter to exponential backoff delays?",
        "zh": "为什么要在指数退避中加入随机抖动（jitter）？"
      },
      "opts": [
        {
          "hu": "Hogy ne egyszerre zúduljon vissza minden kliens az újrainduló szerverre",
          "en": "To prevent all retrying clients from hammering the server at the exact same instant",
          "zh": "防止所有客户端在同一时刻同时重试击垮刚恢复的服务"
        },
        {
          "hu": "Hogy növeljük a CPU terhelést",
          "en": "To maximize CPU utilization",
          "zh": "为了提高 CPU 利用率"
        },
        {
          "hu": "Mert a Python `sleep` csak véletlen számot fogad el",
          "en": "Because Python `sleep` requires random floats",
          "zh": "因为 Python `sleep` 只能接收随机数"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A jitter eloszlatja a terhelési csúcsokat több tucat párhuzamos ágens esetén is.",
        "en": "Jitter spreads retry bursts across time when dozens of workers recover together.",
        "zh": "抖动可将数十个并发工作节点的重试峰值均匀打散。"
      }
    }
  },
  {
    "id": "py-37",
    "num": 37,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "Anthropic Claude SDK Pythonban",
      "en": "Calling Claude with the Anthropic Python SDK",
      "zh": "在 Python 中调用 Anthropic Claude SDK"
    },
    "summary": {
      "hu": "Strukturált rendszerprompt, token-limitek és aszinkron `AsyncAnthropic` kliens.",
      "en": "System prompts, explicit token budgets, and `AsyncAnthropic` client calls.",
      "zh": "系统提示词、显式 token 预算与 `AsyncAnthropic` 异步调用。"
    },
    "agenticNote": {
      "hu": "Mindig állíts be `max_tokens` értéket és naplózd a `usage.input_tokens`/`output_tokens` költségeket minden hívásnál.",
      "en": "Always set explicit `max_tokens` and log `usage.input_tokens`/`output_tokens` per call.",
      "zh": "每次调用都应明确设置 `max_tokens` 并记录输入输出 token 消耗。"
    },
    "code": "from pydantic import BaseModel\n\nclass ClaudeRequest(BaseModel):\n    model: str = \"claude-sonnet-4-20250514\"\n    max_tokens: int = 512\n    system: str = \"You are a strict Python reviewer.\"\n    user_prompt: str\n\nreq = ClaudeRequest(user_prompt=\"Audit weather.py for None bugs\")\nprint(req.model, \"budget=\", req.max_tokens)",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "model",
            "v": "claude-sonnet-4-20250514"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A kérés paramétereinek Pydantic-be foglalása biztosítja a költség- és modell-kontrollt.",
          "en": "Wrapping request params in Pydantic enforces model and token-budget policy.",
          "zh": "使用 Pydantic 封装请求参数以统一管控模型名称与 token 预算。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "max_tokens",
            "v": "512"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `system` szerepkör elkülöníti az utasításokat a felhasználói bemenettől.",
          "en": "Separating `system` from `user_prompt` reduces prompt-injection surface.",
          "zh": "将 `system` 指令与用户输入隔离可降低提示词注入风险。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "ready",
            "v": "dispatch to AsyncAnthropic"
          }
        ],
        "out": [
          "claude-sonnet-4-20250514 budget= 512"
        ],
        "explain": {
          "hu": "Élesben `await client.messages.create(...)` küldi el a kérést.",
          "en": "In production, `await client.messages.create(...)` dispatches the call.",
          "zh": "生产环境通过 `await client.messages.create(...)` 发起请求。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes elkülöníteni a `system` promptot a felhasználói bemenettől?",
        "en": "Why separate the `system` prompt from user input in LLM SDK calls?",
        "zh": "在调用 LLM SDK 时为什么要将 `system` 与用户输入分离？"
      },
      "opts": [
        {
          "hu": "Tisztább szerep-hierarchiát ad és csökkenti a prompt-injekció kockázatát",
          "en": "Establishes clear instruction hierarchy and reduces prompt-injection risk",
          "zh": "建立清晰的指令优先级并降低提示词注入风险"
        },
        {
          "hu": "Ingyenessé teszi a hívást",
          "en": "Makes the API call free of charge",
          "zh": "使 API 调用完全免费"
        },
        {
          "hu": "Kikapcsolja a JSON kimenetet",
          "en": "Disables JSON output",
          "zh": "禁用 JSON 输出"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Az instrukciók és a nem megbízható adatok szétválasztása az ágens-biztonság alapelve.",
        "en": "Separating trusted instructions from untrusted user/file content is core to agent safety.",
        "zh": "将受信任指令与不可信外部内容隔离是智能体安全的基础原则。"
      }
    }
  },
  {
    "id": "py-38",
    "num": 38,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "Strukturált LLM kimenetek Pydantic-kel",
      "en": "Structured LLM Outputs with Pydantic",
      "zh": "基于 Pydantic 的结构化 LLM 输出"
    },
    "summary": {
      "hu": "Garantált típusú válaszok kinyerése séma-validációval és javító körrel.",
      "en": "Extract guaranteed typed objects from LLMs using JSON Schema + validation.",
      "zh": "通过 JSON Schema 约束与运行时校验获取强类型模型输出。"
    },
    "agenticNote": {
      "hu": "Ha a `model_validate_json()` hibát dob, küldd vissza a pontos Pydantic hibaüzenetet a modellnek 1 javító körre.",
      "en": "When `model_validate_json()` fails, feed the exact validation error back to the LLM for one repair turn.",
      "zh": "若 `model_validate_json()` 校验失败，可将精确错误信息反馈给模型进行单次自修复。"
    },
    "code": "from pydantic import BaseModel, Field\n\nclass BugReport(BaseModel):\n    file: str\n    severity: str = Field(pattern=\"^(low|medium|high)$\")\n    fix_summary: str\n\nraw = '{\"file\":\"weather.py\",\"severity\":\"high\",\"fix_summary\":\"Check is not None\"}'\nreport = BugReport.model_validate_json(raw)\nprint(report.severity, \"->\", report.fix_summary)",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "schema",
            "v": "BugReport"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `pattern` regex kizárja a kitalált súlyossági szinteket.",
          "en": "The `pattern` constraint rejects invented severity strings.",
          "zh": "`pattern` 约束阻止模型捏造非法严重级别。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "validated",
            "v": "True"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `model_validate_json` egy lépésben parsol és ellenőriz.",
          "en": "`model_validate_json` parses and validates raw LLM JSON in one fast call.",
          "zh": "`model_validate_json` 一步完成反序列化与严格校验。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "severity",
            "v": "\"high\""
          }
        ],
        "out": [
          "high -> Check is not None"
        ],
        "explain": {
          "hu": "A továbbiakban teljes IDE-kiegészítéssel és típusbiztonsággal dolgozhatsz.",
          "en": "Downstream code now operates on a verified, typed Python object.",
          "zh": "下游代码可直接安全操作经过验证的强类型对象。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a legjobb teendő, ha egy LLM érvénytelen JSON-t ad vissza `model_validate_json()` során?",
        "en": "What is the best recovery when an LLM returns invalid JSON to `model_validate_json()`?",
        "zh": "当 LLM 返回的 JSON 未通过 `model_validate_json()` 时最佳做法是什么？"
      },
      "opts": [
        {
          "hu": "Csendben `None`-t adni vissza",
          "en": "Silently return `None`",
          "zh": "静默返回 `None`"
        },
        {
          "hu": "Visszaküldeni a pontos `ValidationError` üzenetet egy korlátozott javító körre",
          "en": "Feed the exact `ValidationError` back for a bounded repair attempt",
          "zh": "将精确 `ValidationError` 回传模型进行有次数上限的修复"
        },
        {
          "hu": "Kikapcsolni a Pydantic validációt",
          "en": "Disable Pydantic validation",
          "zh": "关闭 Pydantic 校验"
        }
      ],
      "ans": 1,
      "exp": {
        "hu": "A pontos sémahiba megmutatja a modellnek, melyik mezőt kell kijavítania.",
        "en": "Targeted schema errors guide the model directly to fix the offending field.",
        "zh": "具体的模式错误可精准引导模型修正违规字段。"
      }
    }
  },
  {
    "id": "py-39",
    "num": 39,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "Valós idejű LLM streaming (`AsyncIterator` + SSE)",
      "en": "LLM Token Streaming (`AsyncIterator` & SSE)",
      "zh": "LLM 实时流式输出 (`AsyncIterator` 与 SSE)"
    },
    "summary": {
      "hu": "Alacsony késleltetésű token-folyamok `async for` és FastAPI `StreamingResponse` segítségével.",
      "en": "Low-latency token streaming via `async for` and FastAPI `StreamingResponse`.",
      "zh": "利用 `async for` 与 FastAPI `StreamingResponse` 打造低延迟流式体验。"
    },
    "agenticNote": {
      "hu": "A streaming nemcsak jobb UX-et ad, hanem korai megszakítást (`break`) is lehetővé tesz, ha a modell letér a feladatról.",
      "en": "Streaming improves perceived latency AND lets supervisors abort (`break`) runaway generations early.",
      "zh": "流式输出既能大幅降低首字延迟，也支持监督器在输出跑偏时提前中断。"
    },
    "code": "import asyncio\nfrom collections.abc import AsyncIterator\n\nasync def token_stream() -> AsyncIterator[str]:\n    for tok in [\"Python \", \"3.13 \", \"streams \", \"cleanly!\"]:\n        await asyncio.sleep(0.01)\n        yield tok\n\nasync def main() -> None:\n    chunks = [tok async for tok in token_stream()]\n    print(\"\".join(chunks))\n\nasyncio.run(main())",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "return",
            "v": "AsyncIterator[str]"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `async def` + `yield` aszinkron generátort hoz létre tokenekhez.",
          "en": "`async def` with `yield` creates an async generator for streamed tokens.",
          "zh": "`async def` 搭配 `yield` 创建异步生成器，逐个产出 token。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "consume",
            "v": "async for tok"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `async for` minden érkezett tokent azonnal továbbíthat SSE eseményként.",
          "en": "`async for` consumes each token as soon as it arrives over the wire.",
          "zh": "`async for` 在每个 token 到达瞬间即可向前端推送 SSE。"
        }
      },
      {
        "line": 10,
        "state": [
          {
            "k": "joined",
            "v": "4 chunks"
          }
        ],
        "out": [
          "Python 3.13 streams cleanly!"
        ],
        "explain": {
          "hu": "Nulla felesleges várakozás az első token megjelenéséig.",
          "en": "Minimal time-to-first-token with clean async backpressure.",
          "zh": "极低首字延迟且天然具备异步背压能力。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik szintaxissal fogyasztasz egy Python `AsyncIterator` token-folyamot?",
        "en": "Which syntax consumes a Python `AsyncIterator` token stream?",
        "zh": "消费 Python `AsyncIterator` 流应使用哪种语法？"
      },
      "opts": [
        {
          "hu": "`async for chunk in stream:`",
          "en": "`async for chunk in stream:`",
          "zh": "`async for chunk in stream:`"
        },
        {
          "hu": "`await for chunk in stream:`",
          "en": "`await for chunk in stream:`",
          "zh": "`await for chunk in stream:`"
        },
        {
          "hu": "`yield from stream`",
          "en": "`yield from stream`",
          "zh": "`yield from stream`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Az `async for` minden lépésben aszinkron módon várja meg a következő elemet az eseményciklus blokkolása nélkül.",
        "en": "`async for` awaits `__anext__()` on each iteration without blocking the event loop.",
        "zh": "`async for` 每次迭代异步等待 `__anext__()`，绝不阻塞事件循环。"
      }
    }
  },
  {
    "id": "py-40",
    "num": 40,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Időjárás 1: Állomások listája és szeletek",
      "en": "Weather 1: Station Lists & Slices",
      "zh": "气象实战 1：站点列表与切片"
    },
    "summary": {
      "hu": "A Weather Report záróprojekt indítása strukturált szenzorlistákkal.",
      "en": "Starting the Weather Report capstone with structured station lists.",
      "zh": "用结构化站点列表开启气象报告综合实战项目。"
    },
    "agenticNote": {
      "hu": "A valós telemetria sorozatoknál a típusos `tuple[str, ...]` és szeletelés tisztán tartja az adatfolyamot.",
      "en": "Immutable tuples and slices keep telemetry ingestion predictable for downstream agents.",
      "zh": "不可变元组与切片让遥测数据流对下游智能体完全可预测。"
    },
    "code": "stations: tuple[str, ...] = (\"Hill\", \"Park\", \"Lake\")\nfirst_two = stations[:2]\nprint(\"all=\", len(stations), \"subset=\", first_two)",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "stations",
            "v": "('Hill', 'Park', 'Lake')"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `tuple[str, ...]` rögzíti az állomások sorrendjét véletlen módosítás ellen.",
          "en": "`tuple[str, ...]` locks the station roster against accidental mutation.",
          "zh": "`tuple[str, ...]` 锁定站点列表，防止意外修改。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "first_two",
            "v": "('Hill', 'Park')"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `[:2]` szeletelés biztonságos: rövidebb listánál sem dob `IndexError`-t.",
          "en": "Slicing `[:2]` is bounds-safe and never raises `IndexError`.",
          "zh": "切片 `[:2]` 边界安全，长度不足时也不会报 `IndexError`。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "len",
            "v": "3"
          }
        ],
        "out": [
          "all= 3 subset= ('Hill', 'Park')"
        ],
        "explain": {
          "hu": "Készen áll az állomáslista a mérések csatolásához.",
          "en": "Station roster is ready to pair with live readings.",
          "zh": "站点清单准备就绪，下一步关联实时读数。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Dob-e `IndexError`-t a `stations[:10]` kifejezés egy 3 elemű tuple-ön?",
        "en": "Does `stations[:10]` raise `IndexError` on a 3-item tuple?",
        "zh": "对 3 元素元组执行 `stations[:10]` 会抛出 `IndexError` 吗？"
      },
      "opts": [
        {
          "hu": "Igen, mert 10 nagyobb mint 3",
          "en": "Yes, because 10 exceeds length 3",
          "zh": "会，因为 10 超过了长度 3"
        },
        {
          "hu": "Nem, biztonságosan visszaadja mind a 3 elemet",
          "en": "No, Python safely returns all 3 items",
          "zh": "不会，Python 会安全返回全部 3 个元素"
        },
        {
          "hu": "None értékekkel tölti fel 10-ig",
          "en": "Pads up to 10 with None",
          "zh": "用 None 补足到 10 个"
        }
      ],
      "ans": 1,
      "exp": {
        "hu": "A szeletelés határbiztos Pythonban, ellentétben a közvetlen `stations[10]` indexeléssel.",
        "en": "Python slicing clamps safely to sequence length, unlike direct indexing `stations[10]`.",
        "zh": "Python 切片会自动截断到序列边界，与直接索引不同。"
      }
    }
  },
  {
    "id": "py-41",
    "num": 41,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Időjárás 2: Név-hőmérséklet párok kicsomagolása",
      "en": "Weather 2: Unpacking Station Readings",
      "zh": "气象实战 2：解包站点与温度记录"
    },
    "summary": {
      "hu": "Tiszta kicsomagolás `(name, temp)` rekordoknál.",
      "en": "Readable `(name, temp)` unpacking across sensor batches.",
      "zh": "在传感器批次中优雅解包 `(name, temp)` 记录。"
    },
    "agenticNote": {
      "hu": "A nevesített változók (`name, temp`) sokkal kevesebb hibát okoznak, mint a `row[0]`/`row[1]` mágikus indexek.",
      "en": "Named unpacking (`name, temp`) eliminates magic-index `row[0]`/`row[1]` bugs.",
      "zh": "具名解包（`name, temp`）彻底消灭 `row[0]`/`row[1]` 魔法下标错误。"
    },
    "code": "batch: list[tuple[str, int]] = [(\"Hill\", -7), (\"Park\", -2)]\nfor name, temp in batch:\n    print(f\"{name} -> {temp}C\")",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "batch",
            "v": "2 tuples"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Minden rekord egy `(állomás, hőmérséklet)` pár.",
          "en": "Each entry pairs a station name with an integer Celsius reading.",
          "zh": "每条记录包含站点名与摄氏度整数读数。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "name",
            "v": "\"Hill\""
          },
          {
            "k": "temp",
            "v": "-7"
          }
        ],
        "out": [
          "Hill -> -7C"
        ],
        "explain": {
          "hu": "A ciklusfejben közvetlenül kicsomagoljuk a két mezőt.",
          "en": "The `for` header unpacks both fields directly.",
          "zh": "`for` 循环头直接解包两个字段。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "name",
            "v": "\"Park\""
          },
          {
            "k": "temp",
            "v": "-2"
          }
        ],
        "out": [
          "Hill -> -7C",
          "Park -> -2C"
        ],
        "explain": {
          "hu": "Mindkét fagyos állomás tisztán megjelenik.",
          "en": "Both sub-zero readings print cleanly.",
          "zh": "两个零下读数清晰呈现。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért jobb a `for name, temp in batch:` a `for row in batch: row[0], row[1]` helyett?",
        "en": "Why is `for name, temp in batch:` better than `row[0], row[1]`?",
        "zh": "为什么 `for name, temp in batch:` 优于 `row[0], row[1]`？"
      },
      "opts": [
        {
          "hu": "Öndokumentáló, olvashatóbb és azonnali `ValueError`-t dob rossz elemszámnál",
          "en": "Self-documenting and immediately raises `ValueError` if tuple length mismatches",
          "zh": "语义自解释，且元组长度不符时会立即报 `ValueError`"
        },
        {
          "hu": "Kétszer kevesebb RAM-ot használ",
          "en": "Uses half the RAM",
          "zh": "内存占用减半"
        },
        {
          "hu": "Automatikusan rendezi a listát",
          "en": "Automatically sorts the list",
          "zh": "自动排序列表"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A kicsomagolás egyben szerkezeti ellenőrzés is futásidőben.",
        "en": "Unpacking simultaneously improves readability and asserts tuple arity.",
        "zh": "解包同时提升了可读性与运行期结构校验。"
      }
    }
  },
  {
    "id": "py-42",
    "num": 42,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Időjárás 3: `int | None` — 0°C vs kikapcsolt szenzor",
      "en": "Weather 3: `int | None` — 0°C vs Offline",
      "zh": "气象实战 3：`int | None` 区分 0°C 与离线"
    },
    "summary": {
      "hu": "Miért tilos `0`-val helyettesíteni a hiányzó mérést, és hogyan működik az `is not None`.",
      "en": "Why substituting `0` corrupts cold-snap analytics and why `is not None` is mandatory.",
      "zh": "为什么绝不能用 `0` 替代缺失读数，以及必须使用 `is not None`。"
    },
    "agenticNote": {
      "hu": "Az LLM-ek gyakran írják a hibás `temp or 0` kifejezést! Tanítsd meg az `AGENTS.md`-ben az explicit `is None` ellenőrzést.",
      "en": "LLMs frequently write the buggy `temp or 0`! Enforce explicit `is not None` checks in `AGENTS.md`.",
      "zh": "模型常误写 `temp or 0`！务必在 `AGENTS.md` 中强制要求显式判断 `is not None`。"
    },
    "code": "def format_reading(name: str, temp: int | None) -> str:\n    if temp is None:\n        return f\"{name}: OFFLINE\"\n    return f\"{name}: {temp}C\"\n\nprint(format_reading(\"Hill\", 0))\nprint(format_reading(\"Lake\", None))",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "check",
            "v": "temp is None (identity)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `is None` pontosan megkülönbözteti a hiányzó adatot a valódi `0` foktól.",
          "en": "`is None` cleanly separates missing data from an authentic `0°C` reading.",
          "zh": "`is None` 精确区分缺失值与真实的 `0°C` 读数。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "Hill",
            "v": "0 -> 'Hill: 0C'"
          }
        ],
        "out": [
          "Hill: 0C"
        ],
        "explain": {
          "hu": "A `0` NEM `None`, így pontosan `Hill: 0C` jelenik meg!",
          "en": "`0` is NOT `None`, so `Hill: 0C` renders accurately!",
          "zh": "`0` 不是 `None`，因此正确输出 `Hill: 0C`！"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "Lake",
            "v": "None -> 'Lake: OFFLINE'"
          }
        ],
        "out": [
          "Hill: 0C",
          "Lake: OFFLINE"
        ],
        "explain": {
          "hu": "A kikapcsolt Lake állomás egyértelműen OFFLINE státuszt kap.",
          "en": "The offline Lake sensor clearly reports OFFLINE.",
          "zh": "离线的湖畔站清晰标记为 OFFLINE。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit adna vissza az `if not temp: return 'OFFLINE'` kód, ha `temp = 0`?",
        "en": "What would `if not temp: return 'OFFLINE'` return when `temp = 0`?",
        "zh": "当 `temp = 0` 时，`if not temp: return 'OFFLINE'` 会返回什么？"
      },
      "opts": [
        {
          "hu": "Tévesen `'OFFLINE'`-t, mert a `0` falsy Pythonban!",
          "en": "Incorrectly `'OFFLINE'`, because `0` is falsy in Python!",
          "zh": "错误返回 `'OFFLINE'`，因为 `0` 在 Python 中为假值！"
        },
        {
          "hu": "`'0C'`",
          "en": "`'0C'`",
          "zh": "`'0C'`"
        },
        {
          "hu": "`TypeError`",
          "en": "`TypeError`",
          "zh": "`TypeError`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Pythonban mindig `if temp is None:`-t használj opcionális számoknál!",
        "en": "Always write `if temp is None:` for optional numbers in Python!",
        "zh": "处理可选数值时，必须始终使用 `if temp is None:`！"
      }
    }
  },
  {
    "id": "py-43",
    "num": 43,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Időjárás 4: `Station` dataclass és metódusok",
      "en": "Weather 4: `Station` Dataclass & Methods",
      "zh": "气象实战 4：`Station` 数据类与方法"
    },
    "summary": {
      "hu": "Doménmodell építése `@property` és `is_online` segédmetódusokkal.",
      "en": "Domain modeling with `@dataclass`, `@property`, and clean helper methods.",
      "zh": "使用 `@dataclass` 与 `@property` 构建清晰的气象站点领域模型。"
    },
    "agenticNote": {
      "hu": "A doménlogika metódusokba szervezése csökkenti a duplikált `if x is not None` ellenőrzéseket a kódbázisban.",
      "en": "Encapsulating domain rules on `Station` prevents scattered, inconsistent `None` checks.",
      "zh": "将领域规则封装在 `Station` 模型中可避免项目中散落不一致的空值判断。"
    },
    "code": "from dataclasses import dataclass\n\n@dataclass(frozen=True, slots=True)\nclass Station:\n    name: str\n    temp_c: int | None\n\n    @property\n    def online(self) -> bool:\n        return self.temp_c is not None\n\ns = Station(\"Park\", 0)\nprint(s.name, \"online=\", s.online)",
    "steps": [
      {
        "line": 7,
        "state": [
          {
            "k": "@property",
            "v": "online -> bool"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `@property` olvasható tulajdonsággá teszi az `online` állapotot.",
          "en": "`@property` exposes computed state with clean attribute syntax.",
          "zh": "`@property` 以属性语法优雅暴露计算状态。"
        }
      },
      {
        "line": 11,
        "state": [
          {
            "k": "s",
            "v": "Station('Park', 0)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A 0°C-os Park állomás online!",
          "en": "Park at 0°C is genuinely online!",
          "zh": "读数为 0°C 的公园站处于在线状态！"
        }
      },
      {
        "line": 12,
        "state": [
          {
            "k": "s.online",
            "v": "True"
          }
        ],
        "out": [
          "Park online= True"
        ],
        "explain": {
          "hu": "Megbízható és típusbiztos modell a rendezéshez.",
          "en": "Reliable, strongly typed model ready for ranking.",
          "zh": "可靠且强类型的站点模型，为排序做好准备。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért jó megoldás az `online` tulajdonság `@property`-ként a külön `is_online: bool` mező helyett?",
        "en": "Why compute `online` as a `@property` instead of storing a separate `is_online: bool` field?",
        "zh": "为什么将 `online` 定义为 `@property` 优于单独存储 `is_online: bool` 字段？"
      },
      "opts": [
        {
          "hu": "Egyetlen igazságforrás: sose kerülhet ellentmondásba `temp_c`-vel (pl. `online=True, temp_c=None`)",
          "en": "Single source of truth—impossible to have contradictory `online=True, temp_c=None`",
          "zh": "单一事实来源，杜绝 `online=True` 却 `temp_c=None` 的状态矛盾"
        },
        {
          "hu": "Mert a dataclass nem támogatja a `bool` mezőket",
          "en": "Because dataclasses disallow `bool` fields",
          "zh": "因为 dataclass 不允许 `bool` 字段"
        },
        {
          "hu": "Mert kikapcsolja a `frozen=True`-t",
          "en": "Because it disables `frozen=True`",
          "zh": "因为它会关闭 `frozen=True`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A levezetett állapot kizárja az inkonzisztens objektumokat.",
        "en": "Deriving `online` from `temp_c is not None` makes invalid states impossible.",
        "zh": "通过派生属性可彻底杜绝非法状态组合。"
      }
    }
  },
  {
    "id": "py-44",
    "num": 44,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Időjárás 5: Rendezés kulcsfüggvénnyel és döntetlenek",
      "en": "Weather 5: Sorting by Key & Tie-Breaking",
      "zh": "气象实战 5：按键排序与平局处理"
    },
    "summary": {
      "hu": "Stabil `sorted(..., key=...)` és többkritériumos rendezés döntetleneknél.",
      "en": "Stable `sorted(..., key=...)` and deterministic tie-breaking.",
      "zh": "稳定排序 `sorted(..., key=...)` 与确定性平局规则。"
    },
    "agenticNote": {
      "hu": "Determinisztikus rendezéssel (`key=lambda s: (s.temp, s.name)`) a tesztek és az ágens-értékelések mindig azonos eredményt adnak.",
      "en": "Deterministic tie-breaking keys keep tests and agent benchmarks reproducible.",
      "zh": "确定性的平局排序键确保测试与智能体基准结果完全可复现。"
    },
    "code": "active = [(\"Hill\", 18), (\"Park\", 18), (\"Lake\", 12)]\nranked = sorted(active, key=lambda item: (-item[1], item[0]))\nprint(\"Warmest first:\", ranked)",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "tie",
            "v": "Hill=18, Park=18"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Hill és Park egyaránt 18°C-os: döntetlen van!",
          "en": "Hill and Park are tied at 18°C.",
          "zh": "山顶站与公园站同为 18°C，出现平局。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "key",
            "v": "(-temp, name)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `(-item[1], item[0])` tuple kulcs csökkenő hőmérséklet, majd ábécés név szerint rendez.",
          "en": "Tuple key `(-item[1], item[0])` sorts by temperature descending, then name ascending.",
          "zh": "元组键 `(-item[1], item[0])` 实现温度降序、名称升序的确定性排序。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "winner",
            "v": "('Hill', 18)"
          }
        ],
        "out": [
          "Warmest first: [('Hill', 18), ('Park', 18), ('Lake', 12)]"
        ],
        "explain": {
          "hu": "A `sorted()` új listát ad vissza, az eredetit nem módosítja.",
          "en": "`sorted()` returns a fresh list without mutating `active`.",
          "zh": "`sorted()` 返回全新列表，不修改原始数据。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit csinál a `key=lambda x: (-x[1], x[0])` rendezési kulcs?",
        "en": "What ordering does `key=lambda x: (-x[1], x[0])` produce?",
        "zh": "排序键 `key=lambda x: (-x[1], x[0])` 产生什么排序结果？"
      },
      "opts": [
        {
          "hu": "Csökkenő számérték, döntetlennél növekvő névsorrend",
          "en": "Descending numeric value, breaking ties alphabetically ascending",
          "zh": "数值降序，数值相同时按名称升序"
        },
        {
          "hu": "Növekvő számérték, csökkenő névsorrend",
          "en": "Ascending numeric value, descending name",
          "zh": "数值升序，名称降序"
        },
        {
          "hu": "Véletlen sorrend",
          "en": "Random order",
          "zh": "随机顺序"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A negált szám csökkenő sorrendet ad, míg a string változatlanul ábécérendben marad.",
        "en": "Negating the number sorts descending while keeping the string tie-breaker ascending.",
        "zh": "对数值取负实现降序，字符串字段保持升序打破平局。"
      }
    }
  },
  {
    "id": "py-45",
    "num": 45,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Időjárás 6 (Capstone): Teljes Weather Report (`None` vs 0°C)",
      "en": "Weather 6 (Capstone): Build the Weather Report",
      "zh": "气象实战 6（综合项目）：构建完整气象报告 (`None` vs 0°C)"
    },
    "summary": {
      "hu": "Teljes, fagyhullám- és áramszünet-biztos időjárás-jelentés Python 3.13-ban.",
      "en": "Complete cold-snap- and outage-safe Weather Report in idiomatic Python 3.13.",
      "zh": "用现代 Python 3.13 编写寒潮与全离线安全的完整气象报告系统。"
    },
    "agenticNote": {
      "hu": "Ez a klasszikus minta a típusos `None`-kezelésre: próbáld ki élőben a Weather Desk szimulátorban az Arcade fülön!",
      "en": "This capstone models strict `None` handling—test cold snaps, ties, and outages live in the Weather Desk Arcade!",
      "zh": "本综合项目演示严谨的 `None` 缺失值处理——快去互动实验室的气象站模拟中实测寒潮与全离线！"
    },
    "code": "from dataclasses import dataclass\n\n@dataclass(frozen=True, slots=True)\nclass Station:\n    name: str\n    temp_c: int | None\n\ndef warmest_station(stations: list[Station]) -> Station | None:\n    online = [s for s in stations if s.temp_c is not None]\n    if not online:\n        return None\n    return max(online, key=lambda s: s.temp_c if s.temp_c is not None else -999)\n\nreadings = [Station(\"Hill\", -7), Station(\"Park\", -2), Station(\"Lake\", None)]\nwinner = warmest_station(readings)\nprint(f\"Warmest: {winner.name} ({winner.temp_c}C)\" if winner else \"No active sensors\")",
    "steps": [
      {
        "line": 8,
        "state": [
          {
            "k": "online",
            "v": "[Hill(-7), Park(-2)]"
          },
          {
            "k": "skipped",
            "v": "Lake(None)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `s.temp_c is not None` kiszűri az offline Lake állomást, miközben a 0°C-ot megtartaná.",
          "en": "`s.temp_c is not None` excludes offline Lake while preserving any genuine `0°C` reading.",
          "zh": "`s.temp_c is not None` 排除离线湖畔站，同时完整保留真实的 `0°C`。"
        }
      },
      {
        "line": 11,
        "state": [
          {
            "k": "winner",
            "v": "Station('Park', -2)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A fagyhullámban Park (−2°C) a legmelegebb; a hiányzó Lake NEM válik hamis 0°C győztessé!",
          "en": "During the cold snap Park (−2°C) wins; offline Lake NEVER becomes a fake 0°C winner!",
          "zh": "寒潮中公园站（-2°C）胜出，离线湖畔站绝不会被误当成 0°C！"
        }
      },
      {
        "line": 15,
        "state": [
          {
            "k": "outage_safe",
            "v": "returns None if all offline"
          }
        ],
        "out": [
          "Warmest: Park (-2C)"
        ],
        "explain": {
          "hu": "Teljes áramszünetnél `winner` értéke `None`, így tisztán `'No active sensors'` íródik ki.",
          "en": "On total outage `winner` is `None`, cleanly printing `'No active sensors'` without crashing.",
          "zh": "全部离线时返回 `None`，优雅输出 `'No active sensors'` 而不崩溃。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért bukik el az a Weather Report, amely `temp_c or 0`-t használ az offline szenzorokra?",
        "en": "Why does a Weather Report fail if it converts offline sensors with `temp_c or 0`?",
        "zh": "为什么将离线传感器用 `temp_c or 0` 转换的气象报告会出错？"
      },
      "opts": [
        {
          "hu": "Fagyhullámban (−7°C, −2°C, None) az offline állomás 0°C-ként hamisan megnyerné a legmelegebb címet!",
          "en": "In a cold snap (−7°C, −2°C, None), the dead sensor falsely wins at 0°C!",
          "zh": "在寒潮（-7°C, -2°C, None）中，离线站点会变成 0°C 而误判为最温暖站点！"
        },
        {
          "hu": "Mert a Python nem tud negatív számokat összehasonlítani",
          "en": "Because Python cannot compare negative integers",
          "zh": "因为 Python 不能比较负数"
        },
        {
          "hu": "Mert a `max()` csak stringekre működik",
          "en": "Because `max()` only works on strings",
          "zh": "因为 `max()` 仅支持字符串"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A hiányzó adat (`None`) nem egyenlő a nullával (`0`). Mindig szűrd ki a `None`-t összehasonlítás előtt!",
        "en": "Absence of data (`None`) is never zero (`0`). Always filter `None` explicitly before aggregating!",
        "zh": "数据缺失（`None`）绝不等于零度（`0`），聚合前必须显式过滤！"
      }
    }
  },
  {
    "id": "py-46",
    "num": 46,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "ReAct & Tool-Calling ágens ciklus Pythonban",
      "en": "ReAct & Tool-Calling Agent Loop in Python",
      "zh": "Python 实现 ReAct 与工具调用智能体循环"
    },
    "summary": {
      "hu": "Korlátos lépésszámú Reason → Act → Observe ciklus Pydantic eszköz-validációval.",
      "en": "Bounded Reason → Act → Observe loop with strict Pydantic tool dispatch.",
      "zh": "带最大步数上限与 Pydantic 工具调度的 ReAct 智能体闭环。"
    },
    "agenticNote": {
      "hu": "Mindig szabj `max_steps` felső korlátot a ReAct ciklusnak, különben egy végtelen tool-hurok lemeríti az API keretet!",
      "en": "Always cap ReAct loops with `max_steps` so a stuck tool call never drains your API budget!",
      "zh": "务必为 ReAct 循环设置 `max_steps` 上限，防止死循环耗尽 API 费用！"
    },
    "code": "from typing import Callable\n\nTOOLS: dict[str, Callable[[str], str]] = {\n    \"weather\": lambda city: f\"{city}: -2C (Park online)\"\n}\n\ndef run_react(goal: str, max_steps: int = 4) -> str:\n    for step in range(1, max_steps + 1):\n        if \"weather\" in goal.lower():\n            obs = TOOLS[\"weather\"](\"Budapest\")\n            return f\"[step {step}] Answer: {obs}\"\n    return \"Max steps reached\"\n\nprint(run_react(\"Check Budapest weather\"))",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "TOOLS",
            "v": "explicit allowlist"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Csak a regisztrált eszközök hívhatók meg — soha ne használj `eval()`-t!",
          "en": "Only explicitly registered tools may run—never use `eval()`!",
          "zh": "仅允许调用白名单注册的工具，严禁使用 `eval()`！"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "max_steps",
            "v": "4 (bounded)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `max_steps` megállítja a megakadt vagy ismétlődő modell-hurkokat.",
          "en": "`max_steps` guarantees termination even if the model loops.",
          "zh": "`max_steps` 保证即使模型陷入重复也必然终止。"
        }
      },
      {
        "line": 13,
        "state": [
          {
            "k": "step",
            "v": "1 -> finished"
          }
        ],
        "out": [
          "[step 1] Answer: Budapest: -2C (Park online)"
        ],
        "explain": {
          "hu": "A megfigyelés (`obs`) visszakerül az ágens válaszába.",
          "en": "Tool observation flows cleanly into the final grounded answer.",
          "zh": "工具观测结果精准融合进最终回答。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért kötelező a `max_steps` korlát minden ReAct ágens ciklusban?",
        "en": "Why is a `max_steps` cap mandatory in every ReAct agent loop?",
        "zh": "为什么每个 ReAct 智能体循环都必须设置 `max_steps` 上限？"
      },
      "opts": [
        {
          "hu": "Megelőzi a végtelen ciklusokat és az elszálló LLM token-költségeket",
          "en": "Prevents infinite tool loops and runaway LLM token costs",
          "zh": "防止工具死循环与失控的 LLM token 账单"
        },
        {
          "hu": "Gyorsítja a Python importokat",
          "en": "Speeds up Python imports",
          "zh": "加快 Python 模块导入"
        },
        {
          "hu": "Kötelező JSON-RPC mező",
          "en": "Required by JSON syntax",
          "zh": "JSON 语法强制要求"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A költség-, idő- és lépéskorlátok teszik produkció-képessé az autonóm ágenseket.",
        "en": "Step, time, and token budgets make autonomous agents safe for production.",
        "zh": "步数、时间与 token 三重预算使自治智能体具备生产可用性。"
      }
    }
  },
  {
    "id": "py-47",
    "num": 47,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "MCP szerver építése Pythonban (FastMCP / JSON-RPC)",
      "en": "Building an MCP Server in Python",
      "zh": "用 Python 构建 MCP 服务器（FastMCP / JSON-RPC）"
    },
    "summary": {
      "hu": "Típusos MCP eszközök publikálása Claude, Cursor és Antigravity klienseknek.",
      "en": "Expose typed MCP tools over stdio JSON-RPC for Claude, Cursor, and Antigravity.",
      "zh": "通过 stdio JSON-RPC 向 Claude、Cursor 与 Antigravity 暴露强类型 MCP 工具。"
    },
    "agenticNote": {
      "hu": "A FastMCP automatikusan JSON Schemát generál a Python típusannotációkból és docstringből — a napló mindig `stderr`-re menjen!",
      "en": "FastMCP derives JSON Schemas straight from Python type hints and docstrings—keep all logs on `stderr`!",
      "zh": "FastMCP 直接从类型标注与文档字符串生成 JSON Schema，且所有日志必须输出到 `stderr`！"
    },
    "code": "import json, sys\n\ndef handle_rpc(req: dict[str, object]) -> dict[str, object]:\n    if req.get(\"method\") == \"tools/list\":\n        return {\"jsonrpc\": \"2.0\", \"id\": req[\"id\"], \"result\": {\n            \"tools\": [{\"name\": \"warmest_city\", \"description\": \"Find warmest active station\"}]\n        }}\n    return {\"jsonrpc\": \"2.0\", \"id\": req.get(\"id\"), \"error\": {\"code\": -32601, \"message\": \"Method not found\"}}\n\nresp = handle_rpc({\"jsonrpc\": \"2.0\", \"id\": 1, \"method\": \"tools/list\"})\nprint(json.dumps(resp), file=sys.stdout)",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "protocol",
            "v": "JSON-RPC 2.0"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Model Context Protocol szabványos JSON-RPC 2.0 üzeneteket cserél.",
          "en": "MCP exchanges standard JSON-RPC 2.0 envelopes over stdio or Streamable HTTP.",
          "zh": "MCP 基于 stdio 或 Streamable HTTP 交换标准 JSON-RPC 2.0 消息。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "method",
            "v": "\"tools/list\""
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `tools/list` fedezhetővé teszi az eszközöket minden kompatibilis AI IDE számára.",
          "en": "`tools/list` advertises tool names and schemas to any MCP-compatible host.",
          "zh": "`tools/list` 向兼容 MCP 的宿主 IDE 宣告工具列表与模式。"
        }
      },
      {
        "line": 10,
        "state": [
          {
            "k": "stdout",
            "v": "valid JSON-RPC"
          }
        ],
        "out": [
          "{\"jsonrpc\": \"2.0\", \"id\": 1, \"result\": {\"tools\": [{\"name\": \"warmest_city\", \"description\": \"Find warmest active station\"}]}}"
        ],
        "explain": {
          "hu": "Tiszta JSON-RPC válasz a `stdout`-on, extra szöveg nélkül.",
          "en": "Clean JSON-RPC response on `stdout` with zero stray logs.",
          "zh": "`stdout` 上仅输出纯净 JSON-RPC 响应，绝无杂音。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik MCP metódussal kérdezi le a kliens a szerver elérhető eszközeit?",
        "en": "Which MCP JSON-RPC method lists the tools exposed by a server?",
        "zh": "MCP 客户端通过哪个 JSON-RPC 方法发现服务端提供的工具？"
      },
      "opts": [
        {
          "hu": "`tools/list`",
          "en": "`tools/list`",
          "zh": "`tools/list`"
        },
        {
          "hu": "`server/dump`",
          "en": "`server/dump`",
          "zh": "`server/dump`"
        },
        {
          "hu": "`http/get_all`",
          "en": "`http/get_all`",
          "zh": "`http/get_all`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Az MCP kliens `initialize` után `tools/list`-tel fedezi fel az eszközöket, majd `tools/call`-lal futtatja őket.",
        "en": "After `initialize`, hosts call `tools/list` to discover tools and `tools/call` to execute them.",
        "zh": "完成 `initialize` 后，客户端调用 `tools/list` 发现工具，再用 `tools/call` 执行。"
      }
    }
  },
  {
    "id": "py-48",
    "num": 48,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "Többágenses `asyncio` hangszerelés és token-keretek",
      "en": "Multi-Agent `asyncio` Orchestration & Budgets",
      "zh": "多智能体 `asyncio` 编排与预算控制"
    },
    "summary": {
      "hu": "Párhuzamos kutató-, kódoló- és tesztelő-ágensek közös költségkerettel.",
      "en": "Fan-out researcher, coder, and reviewer agents under a shared timeout and token budget.",
      "zh": "在统一超时与 token 预算下并发编排研究、编码与审查多智能体。"
    },
    "agenticNote": {
      "hu": "Használj `TaskGroup` + közös `BudgetGuard` objektumot, így ha az egyik alágens elszáll, minden testvér-task azonnal leáll.",
      "en": "Combine `TaskGroup` with a shared `BudgetGuard` so overspending cancels sibling agents immediately.",
      "zh": "结合 `TaskGroup` 与共享 `BudgetGuard`，一旦超支立即取消所有兄弟智能体。"
    },
    "code": "import asyncio\n\nclass BudgetGuard:\n    def __init__(self, limit: int) -> None:\n        self.limit, self.used = limit, 0\n    def charge(self, tokens: int) -> None:\n        self.used += tokens\n        if self.used > self.limit:\n            raise RuntimeError(\"Token budget exceeded\")\n\nasync def worker(role: str, guard: BudgetGuard) -> str:\n    await asyncio.sleep(0.01)\n    guard.charge(400)\n    return f\"{role}:done\"\n\nasync def main() -> None:\n    g = BudgetGuard(1500)\n    async with asyncio.TaskGroup() as tg:\n        a = tg.create_task(worker(\"researcher\", g))\n        b = tg.create_task(worker(\"reviewer\", g))\n    print(a.result(), b.result(), \"used=\", g.used)\n\nasyncio.run(main())",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "BudgetGuard",
            "v": "limit=1500 tokens"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `BudgetGuard` központilag számolja az összes párhuzamos alágens token-fogyasztását.",
          "en": "`BudgetGuard` centrally accounts for tokens across all concurrent subagents.",
          "zh": "`BudgetGuard` 统一核算所有并发子智能体的 token 消耗。"
        }
      },
      {
        "line": 17,
        "state": [
          {
            "k": "fan-out",
            "v": "researcher + reviewer"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A két szakosodott ágens egyszerre dolgozik a `TaskGroup`-on belül.",
          "en": "Both specialized agents execute concurrently inside `TaskGroup`.",
          "zh": "两个专业化子智能体在 `TaskGroup` 内并发协作。"
        }
      },
      {
        "line": 20,
        "state": [
          {
            "k": "used",
            "v": "800 / 1500"
          }
        ],
        "out": [
          "researcher:done reviewer:done used= 800"
        ],
        "explain": {
          "hu": "Kereten belül, szivárgásmentesen lezárult a többágenses futás.",
          "en": "Multi-agent run finishes cleanly well within budget.",
          "zh": "多智能体任务在预算内安全完成。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi történik a fenti `TaskGroup`-ban, ha az egyik alágens túllépi a `BudgetGuard` limitet?",
        "en": "What happens inside `TaskGroup` if one subagent breaches `BudgetGuard`?",
        "zh": "在 `TaskGroup` 中若某个子智能体突破 `BudgetGuard` 限额会怎样？"
      },
      "opts": [
        {
          "hu": "`RuntimeError` keletkezik és a `TaskGroup` azonnal megszakítja a többi futó alágenst is",
          "en": "`RuntimeError` triggers automatic cancellation of all remaining sibling subagents",
          "zh": "抛出 `RuntimeError` 并由 `TaskGroup` 自动取消其余所有兄弟智能体"
        },
        {
          "hu": "Automatikusan megemeli a limitet",
          "en": "Automatically increases the budget limit",
          "zh": "自动提高预算上限"
        },
        {
          "hu": "Csak figyelmeztetést ír ki és folytatja",
          "en": "Logs a warning and keeps spending",
          "zh": "仅打印警告并继续消费"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A strukturált konkurencia gondoskodik a kollektív vészleállításról költségtúllépésnél.",
        "en": "Structured concurrency guarantees immediate swarm-wide cancellation on budget breach.",
        "zh": "结构化并发确保触发预算红线时全局即时熔断。"
      }
    }
  },
  {
    "id": "py-49",
    "num": 49,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "Önjavító ágensek: `ruff` + `mypy` + `pytest` hurok",
      "en": "Test-in-the-Loop Self-Healing Python Agents",
      "zh": "测试闭环自愈智能体：`ruff` + `mypy` + `pytest`"
    },
    "summary": {
      "hu": "Determinisztikus ellenőrző-javító ciklus valós hibajelzésekkel.",
      "en": "Deterministic verify-and-repair loops driven by real linter, type, and test diagnostics.",
      "zh": "由真实 Lint、类型检查与单元测试报错驱动的确定性自愈闭环。"
    },
    "agenticNote": {
      "hu": "Egy ágens soha ne jelentse késznek a kódot anélkül, hogy `ruff check . && mypy . && pytest` 0-ás kilépési kóddal lefutott volna!",
      "en": "An agent must never declare a patch done until `ruff check . && mypy . && pytest` exits 0!",
      "zh": "在 `ruff check . && mypy . && pytest` 返回 0 退出码前，智能体绝不能宣称修改完成！"
    },
    "code": "GATES = [\"ruff check .\", \"mypy .\", \"pytest -q\"]\n\ndef heal_loop(max_rounds: int = 3) -> str:\n    for r in range(1, max_rounds + 1):\n        diag = \"\" if r == 2 else \"mypy: Incompatible type None for int\"\n        if not diag:\n            return f\"GREEN on round {r} across {len(GATES)} gates\"\n        print(f\"round {r} repair -> {diag}\")\n    return \"ESCALATE_TO_HUMAN\"\n\nprint(heal_loop())",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "GATES",
            "v": "ruff + mypy + pytest"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A három rétegű kapu elkapja a stílus-, típus- és logikai hibákat is.",
          "en": "Three layered gates catch lint, type, and behavioral regressions.",
          "zh": "三层质量门禁同时捕获风格、类型与业务逻辑回归。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "round 1",
            "v": "mypy caught None bug"
          }
        ],
        "out": [
          "round 1 repair -> mypy: Incompatible type None for int"
        ],
        "explain": {
          "hu": "Az 1. körben a `mypy` visszajelez egy `None` típusütközést, amelyet az ágens javít.",
          "en": "Round 1 feeds the exact `mypy` diagnostic back so the agent patches the `None` bug.",
          "zh": "第 1 轮将 `mypy` 报错精确反馈给智能体完成补丁修复。"
        }
      },
      {
        "line": 10,
        "state": [
          {
            "k": "round 2",
            "v": "ALL GREEN"
          }
        ],
        "out": [
          "round 1 repair -> mypy: Incompatible type None for int",
          "GREEN on round 2 across 3 gates"
        ],
        "explain": {
          "hu": "Ha 3 kör után sem zöld, az ágens tisztán eszkalál emberi felülvizsgálatra.",
          "en": "If still red after 3 rounds, the loop escalates cleanly instead of thrashing.",
          "zh": "若 3 轮仍未通过则优雅升级人工介入，绝不盲目空转。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a helyes sorrend egy Python önjavító ágens ellenőrző kapujában?",
        "en": "What is the optimal verification gate order for a self-healing Python agent?",
        "zh": "Python 自愈智能体质量门禁的最佳执行顺序是什么？"
      },
      "opts": [
        {
          "hu": "Gyors `ruff` lint → `mypy` típusellenőrzés → `pytest` tesztek",
          "en": "Fast `ruff` lint → `mypy` static types → `pytest` unit/integration tests",
          "zh": "极速 `ruff` 检查 → `mypy` 静态类型 → `pytest` 单元测试"
        },
        {
          "hu": "Először éles deploy, majd tesztelés",
          "en": "Deploy to production first, then test",
          "zh": "先上线生产再补测"
        },
        {
          "hu": "Csak vizuális szemrevételezés",
          "en": "Visual inspection only",
          "zh": "仅靠人工目测"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A leggyorsabb, legolcsóbb hibákat szűrjük ki először (fail-fast), mielőtt lassabb tesztek futnának.",
        "en": "Fail fast on millisecond lint/type errors before spending time on heavier test suites.",
        "zh": "快速失败原则：先用毫秒级静态检查拦截低级错误，再运行重型测试。"
      }
    }
  },
  {
    "id": "py-50",
    "num": 50,
    "track": "agentic",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Helyi Vektor RAG & Koszinusz Keresés Pythonban",
      "en": "[PRO] Local Vector RAG & Cosine Retrieval",
      "zh": "[PRO] 本地向量 RAG 与余弦相似度检索"
    },
    "summary": {
      "hu": "Nulla külső felhős vektor-DB: lokális koszinusz-keresés és hibrid rangsorolás.",
      "en": "Zero external vector DB: fast local cosine similarity retrieval with grounded citations.",
      "zh": "零云端向量数据库依赖：本地余弦相似度检索与可溯源引用。"
    },
    "agenticNote": {
      "hu": "Mindig csatolj `source_path` + `chunk_id` metaadatot minden RAG találathoz, hogy az ágens ellenőrizhetően hivatkozzon.",
      "en": "Attach `source_path` + `chunk_id` metadata to every chunk so answers stay verifiable.",
      "zh": "为每个切片附带 `source_path` 与 `chunk_id`，确保智能体回答可溯源核验。"
    },
    "code": "import math\n\ndef cosine(a: list[float], b: list[float]) -> float:\n    dot = sum(x * y for x, y in zip(a, b, strict=True))\n    na = math.sqrt(sum(x * x for x in a))\n    nb = math.sqrt(sum(y * y for y in b))\n    return round(dot / (na * nb), 4) if na and nb else 0.0\n\ndocs = [(\"weather.py#L9\", [0.9, 0.1]), (\"billing.py#L4\", [0.1, 0.9])]\nq = [0.85, 0.15]\nranked = sorted(docs, key=lambda d: cosine(q, d[1]), reverse=True)\nprint(\"Top hit:\", ranked[0][0], \"score=\", cosine(q, ranked[0][1]))",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "metric",
            "v": "cosine similarity"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A koszinusz-hasonlóság az irányt méri, nulla-vektor elleni védelemmel (`if na and nb`).",
          "en": "Cosine similarity compares vector direction while guarding against zero-norm division.",
          "zh": "余弦相似度衡量向量方向夹角，同时防范零向量除零。"
        }
      },
      {
        "line": 10,
        "state": [
          {
            "k": "ranked[0]",
            "v": "weather.py#L9"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A lekérdezéshez legközelebbi kódrészlet az élre kerül.",
          "en": "The closest code chunk ranks first.",
          "zh": "与查询语义最接近的代码切片排在首位。"
        }
      },
      {
        "line": 11,
        "state": [
          {
            "k": "score",
            "v": "0.9985"
          }
        ],
        "out": [
          "Top hit: weather.py#L9 score= 0.9985"
        ],
        "explain": {
          "hu": "Forráshivatkozással együtt adható át az ágens kontextusába.",
          "en": "Ready to inject into the agent prompt with exact line citation.",
          "zh": "附带精确行号引用注入智能体上下文。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért fontos forrás-metaadatot (`file#line`) tárolni minden vektor-chunk mellett?",
        "en": "Why store source metadata (`file#line`) alongside every RAG vector chunk?",
        "zh": "为什么每个 RAG 向量切片都应保存来源元数据（`file#line`）？"
      },
      "opts": [
        {
          "hu": "Lehetővé teszi a visszakövethető hivatkozásokat és a hallucinációk kiszűrését",
          "en": "Enables verifiable citations and guards against hallucinations",
          "zh": "支持可验证的精确溯源，有效抑制模型幻觉"
        },
        {
          "hu": "Csökkenti a vektor dimenzióját",
          "en": "Reduces embedding dimensions",
          "zh": "降低向量维度"
        },
        {
          "hu": "Kiváltja a tokenizálást",
          "en": "Eliminates tokenization",
          "zh": "省去分词步骤"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A megbízható vállalati RAG rendszerek minden állítást pontos forráshelyhez kötnek.",
        "en": "Production RAG systems ground every claim to an auditable source reference.",
        "zh": "生产级 RAG 系统要求每条结论都能回溯到可审计的原文位置。"
      }
    }
  },
  {
    "id": "py-51",
    "num": 51,
    "track": "agentic",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Homokozós (Sandboxed) Python ágens-futtatás",
      "en": "[PRO] Sandboxed Agent Code Execution",
      "zh": "[PRO] 沙箱化 Python 智能体代码执行"
    },
    "summary": {
      "hu": "AST-alapú ellenőrzés, `subprocess` erőforráskorlátok és izolált munkakönyvtár.",
      "en": "AST pre-checks, timeout-capped subprocesses, and read-only policy enforcement.",
      "zh": "AST 预检、限时子进程与只读策略隔离的安全执行沙箱。"
    },
    "agenticNote": {
      "hu": "LLM által írt kódot SOHA ne futtass közvetlen `exec()`-kel a gazdafolyamatban — használj izolált konténert vagy korlátozott alfolyamatot!",
      "en": "NEVER run LLM-generated code via in-process `exec()`—isolate it with strict timeouts, AST checks, and container boundaries!",
      "zh": "绝不要在宿主进程中直接 `exec()` 执行 LLM 生成的代码——必须结合 AST 预检、超时限制与容器隔离！"
    },
    "code": "import ast\n\nBANNED = {\"os\", \"subprocess\", \"shutil\", \"socket\"}\n\ndef audit_ast(src: str) -> list[str]:\n    tree = ast.parse(src)\n    hits: list[str] = []\n    for node in ast.walk(tree):\n        if isinstance(node, ast.Import):\n            for a in node.names:\n                if a.name.split(\".\")[0] in BANNED:\n                    hits.append(a.name)\n    return hits\n\nprint(\"Blocked imports:\", audit_ast(\"import os\\nprint(1)\"))",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "BANNED",
            "v": "os, subprocess, shutil, socket"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A tiltólista csak az első védelmi réteg — élesben OS-szintű konténer/seccomp is kell hozzá!",
          "en": "An AST blocklist is layer 1—always combine with OS container/seccomp isolation in production!",
          "zh": "AST 黑名单是第一道防线，生产中务必叠加容器/seccomp 操作系统级隔离！"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "ast.parse",
            "v": "static inspection (no exec)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `ast.parse` végrehajtás nélkül elemzi a forráskódot.",
          "en": "`ast.parse` inspects code structure statically without running a single byte.",
          "zh": "`ast.parse` 在不执行代码的前提下完成静态语法树审计。"
        }
      },
      {
        "line": 14,
        "state": [
          {
            "k": "hits",
            "v": "['os']"
          }
        ],
        "out": [
          "Blocked imports: ['os']"
        ],
        "explain": {
          "hu": "A veszélyes import még a futtatás előtt lebukik.",
          "en": "Dangerous imports are caught before execution ever starts.",
          "zh": "危险导入在执行前即被拦截。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Elég-e önmagában egy Python `ast` tiltólista nem megbízható LLM-kód futtatásához?",
        "en": "Is a Python `ast` import blocklist alone sufficient to sandbox untrusted LLM code?",
        "zh": "仅靠 Python `ast` 导入黑名单足以沙箱隔离不可信的 LLM 代码吗？"
      },
      "opts": [
        {
          "hu": "Igen, 100%-osan áttörhetetlen",
          "en": "Yes, it is 100% unbreakable",
          "zh": "是的，100% 牢不可破"
        },
        {
          "hu": "Nem — csak előszűrő; valós izolációhoz OS konténer/VM/Wasm + idő- és memóriakorlát kell",
          "en": "No—use it as pre-filtering paired with OS container/VM/Wasm + CPU/RAM/network limits",
          "zh": "不够——只能作为前置过滤，真正隔离需要容器/VM/Wasm 及资源与网络限制"
        },
        {
          "hu": "Igen, ha `eval()`-t használunk",
          "en": "Yes, as long as we use `eval()`",
          "zh": "只要用 `eval()` 就够了"
        }
      ],
      "ans": 1,
      "exp": {
        "hu": "A többrétegű védelem (defense in depth) elengedhetetlen kód-végrehajtó ágenseknél.",
        "en": "Defense in depth (static check + OS sandbox + no egress + timeout) is mandatory for code-running agents.",
        "zh": "代码执行类智能体必须采取纵深防御（静态预检 + 系统沙箱 + 断网 + 超时）。"
      }
    }
  },
  {
    "id": "py-52",
    "num": 52,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Adatfolyamok & Zero-Copy szemlélet (`memoryview` / Polars)",
      "en": "[PRO] High-Throughput Data & `memoryview` / Polars",
      "zh": "[PRO] 高吞吐数据流水线与 `memoryview` / Polars"
    },
    "summary": {
      "hu": "Másolásmentes bájtszeletek (`memoryview`) és oszlopalapú elemzés nagy adathalmazokra.",
      "en": "Zero-copy byte slicing with `memoryview` and columnar Arrow/Polars pipelines.",
      "zh": "利用 `memoryview` 零拷贝切片与 Arrow/Polars 列式计算加速大数据处理。"
    },
    "agenticNote": {
      "hu": "Nagyméretű telemetria-fájlok elemzését oszlopalapú motorral végezd, az LLM-nek csak az aggregált összefoglalót add át!",
      "en": "Aggregate large datasets in columnar engines (Polars/DuckDB) and pass only concise summaries to LLMs!",
      "zh": "先用 Polars/DuckDB 完成列式聚合，仅将精炼统计结果交给 LLM 分析！"
    },
    "code": "raw = bytearray(b\"HEADER:TEMP=-2C\")\nview = memoryview(raw)\npayload = view[7:]  # zero-copy slice!\nprint(\"bytes=\", bytes(payload).decode(\"ascii\"), \"shared=\", payload.obj is raw)",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "view",
            "v": "memoryview (0 bytes copied)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `memoryview` közvetlenül az eredeti puffer memóriájára mutat másolás nélkül.",
          "en": "`memoryview` exposes the underlying buffer directly with zero allocation copy.",
          "zh": "`memoryview` 直接指向底层缓冲区，不产生拷贝。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "payload",
            "v": "slice [7:] zero-copy"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Szeleteléskor egyetlen bájt sem másolódik át új memóriaterületre.",
          "en": "Slicing a `memoryview` creates a lightweight pointer window without copying bytes.",
          "zh": "切片仅创建轻量指针视图，零字节复制。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "shared",
            "v": "True"
          }
        ],
        "out": [
          "bytes= TEMP=-2C shared= True"
        ],
        "explain": {
          "hu": "Ugyanez a zero-copy elv hajtja az Apache Arrow és Polars Python ökoszisztémát is.",
          "en": "The same zero-copy buffer protocol powers Apache Arrow and Polars in Python.",
          "zh": "同样的零拷贝缓冲协议正是 Apache Arrow 与 Polars 的性能引擎。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes nagy CSV/Parquet táblák elemzését Polars/DuckDB-vel végezni az LLM helyett?",
        "en": "Why aggregate large CSV/Parquet tables with Polars/DuckDB instead of pasting rows into an LLM?",
        "zh": "为什么应先用 Polars/DuckDB 聚合大表再把结果交给 LLM？"
      },
      "opts": [
        {
          "hu": "Determinisztikus, ezerszer gyorsabb, pontos aritmetikájú és töredék tokenbe kerül",
          "en": "Deterministic, orders of magnitude faster, exact math, and a fraction of token cost",
          "zh": "计算确定精确、速度快上千倍且大幅节省 token 成本"
        },
        {
          "hu": "Mert az LLM nem tud JSON-t olvasni",
          "en": "Because LLMs cannot read JSON",
          "zh": "因为 LLM 看不懂 JSON"
        },
        {
          "hu": "Mert a Polars csak 10 sorra működik",
          "en": "Because Polars only handles 10 rows",
          "zh": "因为 Polars 只能处理 10 行"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Az ágens írja meg a lekérdezést, a determinisztikus motor számoljon, a modell pedig értelmezze az eredményt.",
        "en": "Let the agent author queries, deterministic engines compute math, and the LLM synthesize insights.",
        "zh": "让智能体编写查询、确定性引擎执行计算、模型负责洞察总结。"
      }
    }
  },
  {
    "id": "py-53",
    "num": 53,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Produkciós FastAPI SSE & OpenTelemetry metrikák",
      "en": "[PRO] Production FastAPI SSE & Latency Metrics",
      "zh": "[PRO] 生产级 FastAPI SSE 流式接口与延迟监控"
    },
    "summary": {
      "hu": "Szerver-oldali eseményfolyam (`text/event-stream`) és milliszekundumos teljesítménymérés.",
      "en": "Server-Sent Events (`text/event-stream`) with monotonic latency instrumentation.",
      "zh": "服务端推送事件流（SSE）与单调时钟毫秒级延迟观测。"
    },
    "agenticNote": {
      "hu": "Időtartam-méréshez mindig `time.perf_counter()`-t használj (sose `time.time()`-ot!), hogy az NTP óraállítás ne okozzon negatív időt.",
      "en": "Always measure latencies with `time.perf_counter()`, never wall-clock `time.time()`, to stay immune to NTP jumps.",
      "zh": "耗时统计务必使用 `time.perf_counter()` 而非系统挂钟 `time.time()`，防止 NTP 校时导致负延迟。"
    },
    "code": "import time\n\ndef format_sse(event: str, data: str) -> str:\n    return f\"event: {event}\\ndata: {data}\\n\\n\"\n\nt0 = time.perf_counter()\nframe = format_sse(\"token\", '{\"delta\":\"ok\"}')\nms = (time.perf_counter() - t0) * 1000\nprint(frame.strip(), f\"| latency={ms:.3f}ms\")",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "SSE",
            "v": "event + data + blank line"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az SSE protokoll minden eseményt dupla sortöréssel (`\\n\\n`) zár le.",
          "en": "SSE frames terminate each message with a double newline (`\\n\\n`).",
          "zh": "SSE 协议规定每条消息必须以双换行符（`\\n\\n`）结束。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "clock",
            "v": "time.perf_counter()"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `perf_counter()` nagy pontosságú monoton óra.",
          "en": "`perf_counter()` is a high-resolution monotonic timer.",
          "zh": "`perf_counter()` 是高精度单调计时器。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "emitted",
            "v": "SSE frame + ms"
          }
        ],
        "out": [
          "event: token\ndata: {\"delta\":\"ok\"} | latency=0.008ms"
        ],
        "explain": {
          "hu": "Készen áll a FastAPI `StreamingResponse(..., media_type='text/event-stream')` kimenetre.",
          "en": "Ready to stream directly from FastAPI's `StreamingResponse`.",
          "zh": "可直接接入 FastAPI `StreamingResponse` 实现前端流式渲染。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért a `time.perf_counter()` a helyes választás API-késleltetés mérésére?",
        "en": "Why is `time.perf_counter()` the right clock for measuring API latency?",
        "zh": "为什么应使用 `time.perf_counter()` 测量接口耗时？"
      },
      "opts": [
        {
          "hu": "Monoton és nagy felbontású — a rendszeróra-állítás nem torzítja",
          "en": "Monotonic and high-resolution—unaffected by system wall-clock adjustments",
          "zh": "高精度且单调递增，不受系统时间回拨影响"
        },
        {
          "hu": "Visszaadja a pontos naptári évet",
          "en": "Returns the current calendar year",
          "zh": "返回当前公历年份"
        },
        {
          "hu": "Automatikusan naplózza a hibákat",
          "en": "Logs exceptions automatically",
          "zh": "自动记录异常"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A wall-clock (`time.time()`) vissza is ugorhat NTP szinkronnál; a `perf_counter()` mindig előre halad.",
        "en": "Wall-clock timers can jump backward on NTP sync; `perf_counter()` is strictly monotonic.",
        "zh": "挂钟可能因 NTP 同步回退，而 `perf_counter()` 严格单调递增。"
      }
    }
  },
  {
    "id": "py-54",
    "num": 54,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Záróprojekt: Autonóm Python Repo Auditor Ágens",
      "en": "[PRO] Capstone: Autonomous Python Repo Auditor Agent",
      "zh": "[PRO] 终极实战：自治 Python 仓库审计智能体"
    },
    "summary": {
      "hu": "Összeköti a `pathlib` sandboxot, AST-elemzést, Pydantic riportot és `ruff+mypy+pytest` kaput.",
      "en": "Unites `pathlib` sandboxing, AST security scans, Pydantic reports, and CI verification gates.",
      "zh": "融合 `pathlib` 沙箱、AST 安全扫描、Pydantic 报告与 CI 门禁的完整自治审计智能体。"
    },
    "agenticNote": {
      "hu": "Gratulálunk! Ez az architektúra a valódi vállalati Python ágensek alapmintája — exportáld az Ágens Stúdió Blueprintjeiből!",
      "en": "Congratulations! This architecture mirrors real production Python agents—grab the full blueprints in Agentic Studio!",
      "zh": "恭喜通关！该架构即真实企业级 Python 工程智能体蓝本——前往智能体工坊复制完整模板！"
    },
    "code": "from dataclasses import dataclass\n\n@dataclass(frozen=True, slots=True)\nclass AuditFinding:\n    file: str\n    rule: str\n    passed: bool\n\ndef run_repo_audit(checks: list[AuditFinding]) -> dict[str, object]:\n    failed = [c for c in checks if not c.passed]\n    return {\"status\": \"PASS\" if not failed else \"BLOCK\", \"failed\": len(failed)}\n\nreport = run_repo_audit([\n    AuditFinding(\"weather.py\", \"none-guard\", True),\n    AuditFinding(\"agent_mcp.py\", \"stderr-logs\", True),\n    AuditFinding(\"pyproject.toml\", \"uv-lock\", True),\n])\nprint(\"Repo Audit:\", report)",
    "steps": [
      {
        "line": 8,
        "state": [
          {
            "k": "auditor",
            "v": "3 automated checks"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az auditor összegyűjti a `None`-biztonsági, MCP naplózási és lockfile ellenőrzéseket.",
          "en": "The auditor aggregates `None`-safety, MCP logging, and lockfile compliance checks.",
          "zh": "审计智能体汇总空值安全、MCP 日志规范与锁文件合规项。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "failed",
            "v": "0"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Egyetlen bukott szabály is `BLOCK` státuszt ad a CI pipeline-ban.",
          "en": "Any single failed rule flips the release gate to `BLOCK`.",
          "zh": "任意一项检查失败都会将发布门禁置为 `BLOCK`。"
        }
      },
      {
        "line": 17,
        "state": [
          {
            "k": "status",
            "v": "PASS"
          }
        ],
        "out": [
          "Repo Audit: {'status': 'PASS', 'failed': 0}"
        ],
        "explain": {
          "hu": "Minden ellenőrzés zöld — a Python repó kész a produkciós kiadásra!",
          "en": "All gates green—the Python repository is cleared for release!",
          "zh": "全部门禁通过，Python 仓库可安全发布！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik 4 pillér tesz megbízhatóvá egy autonóm Python Repo Auditor ágenst?",
        "en": "Which 4 pillars make an autonomous Python Repo Auditor reliable?",
        "zh": "哪四大支柱保障自治 Python 仓库审计智能体的可靠性？"
      },
      "opts": [
        {
          "hu": "Path-sandbox, statikus AST/típus-kapuk (`ruff+mypy+pytest`), Pydantic séma, korlátozott lépés/költségkeret",
          "en": "Path sandbox, static/test gates (`ruff+mypy+pytest`), Pydantic schemas, and strict step/cost budgets",
          "zh": "路径沙箱、静态与测试门禁（`ruff+mypy+pytest`）、Pydantic 模式校验与步数/预算上限"
        },
        {
          "hu": "Végtelen ciklus, `shell=True`, csupasz `except:` és globális változók",
          "en": "Infinite loops, `shell=True`, bare `except:`, and global mutable state",
          "zh": "无限循环、`shell=True`、裸 `except:` 与全局可变状态"
        },
        {
          "hu": "Csak hosszú promptok validáció nélkül",
          "en": "Long prompts with no runtime validation",
          "zh": "仅依赖超长提示词且不做任何校验"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A determinisztikus eszközök és korlátok teszik kiszámíthatóvá a valószínűségi LLM modelleket.",
        "en": "Deterministic tooling and hard guardrails turn probabilistic LLMs into dependable engineering systems.",
        "zh": "确定性工程工具与硬性护栏，是将概率型大模型转化为可靠系统的关键。"
      }
    }
  }
];
window.ACADEMY_LESSONS = [...window.ACADEMY_LESSONS_PART1, ...window.ACADEMY_LESSONS_PART2];
