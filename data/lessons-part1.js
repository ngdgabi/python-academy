window.ACADEMY_LESSONS_PART1 = [
  {
    "id": "py-01",
    "num": 1,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Helló, Python 3.13!",
      "en": "Hello, Python 3.13!",
      "zh": "你好，Python 3.13！"
    },
    "summary": {
      "hu": "Belépési pont, f-stringek és a tiszta Python szkript-indítás alapjai.",
      "en": "Entry points, f-strings, and clean Python script execution.",
      "zh": "程序入口、f-string 格式化与标准 Python 脚本运行方式。"
    },
    "agenticNote": {
      "hu": "Az AI ágensek első lépése mindig egy tiszta, mellékhatásmentes belépési pont ellenőrzése `python3 main.py`-val.",
      "en": "Coding agents always verify a clean, side-effect-free entry point first via `python3 main.py`.",
      "zh": "AI 智能体接手项目时，第一步总是通过 `python3 main.py` 验证干净的入口点。"
    },
    "code": "def greet(name: str) -> str:\n    return f\"Hello, {name} from Python 3.13!\"\n\nif __name__ == \"__main__\":\n    msg = greet(\"Budapest\")\n    print(msg)",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "def",
            "v": "greet(name: str) -> str"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `def` kulcsszó definiálja a típusannotált `greet` függvényt.",
          "en": "The `def` keyword defines a type-annotated `greet` function.",
          "zh": "使用 `def` 定义带类型标注的 `greet` 函数。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "__name__",
            "v": "\"__main__\""
          },
          {
            "k": "msg",
            "v": "\"Hello, Budapest from Python 3.13!\""
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `__main__` védőblokk megakadályozza, hogy importáláskor akaratlanul fusson a kód.",
          "en": "The `__main__` guard prevents unintended execution when imported as a module.",
          "zh": "`__main__` 守卫避免模块被导入时触发副作用代码。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "stdout",
            "v": "flushed"
          }
        ],
        "out": [
          "Hello, Budapest from Python 3.13!"
        ],
        "explain": {
          "hu": "A `print(msg)` kiírja a formázott f-stringet a szabványos kimenetre.",
          "en": "`print(msg)` writes the formatted f-string to stdout.",
          "zh": "`print(msg)` 将 f-string 格式化结果输出到标准输出。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért fontos az `if __name__ == \"__main__\":` blokk Python modulokban?",
        "en": "Why is `if __name__ == \"__main__\":` important in Python modules?",
        "zh": "为什么在 Python 模块中使用 `if __name__ == \"__main__\":`？"
      },
      "opts": [
        {
          "hu": "Gyorsítja a ciklusokat a JIT fordítóban",
          "en": "It accelerates loops inside the JIT compiler",
          "zh": "加速 JIT 编译器中的循环"
        },
        {
          "hu": "Megakadályozza, hogy a futtatható kód importáláskor is lefusson",
          "en": "It prevents script code from running when the file is imported",
          "zh": "防止文件作为模块被导入时自动执行脚本逻辑"
        },
        {
          "hu": "Kötelező szintaxis minden Python 3.13 fájlban",
          "en": "It is mandatory syntax in every Python 3.13 file",
          "zh": "Python 3.13 强制要求每个文件必须包含"
        }
      ],
      "ans": 1,
      "exp": {
        "hu": "Importáláskor `__name__` a modul neve lesz, így a `pytest` vagy egy ágens biztonságosan importálhatja a függvényeket.",
        "en": "On import `__name__` is the module name, letting `pytest` or an agent import functions safely.",
        "zh": "导入时 `__name__` 为模块名，使 `pytest` 或智能体能够安全导入函数。"
      }
    }
  },
  {
    "id": "py-02",
    "num": 2,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Változók és dinamikus típusannotációk",
      "en": "Variables & Type Annotations",
      "zh": "变量与现代类型标注"
    },
    "summary": {
      "hu": "Típusjelölések (`int`, `float`, `bool`) és statikus ellenőrzés `mypy`-jal.",
      "en": "Type hints (`int`, `float`, `bool`) paired with static `mypy` verification.",
      "zh": "基础类型标注（`int`、`float`、`bool`）及 `mypy` 静态检查。"
    },
    "agenticNote": {
      "hu": "A szigorú típusannotációk 60%-kal csökkentik az LLM által generált Python hibákat `mypy --strict` alatt.",
      "en": "Strict type annotations cut LLM-generated Python bugs dramatically under `mypy --strict`.",
      "zh": "在 `mypy --strict` 下，完整的类型标注能大幅降低 LLM 生成代码的运行时错误。"
    },
    "code": "temp_c: float = -3.5\nsensor_id: int = 42\nis_online: bool = True\nstatus: str = f\"#{sensor_id}: {temp_c:.1f}C (online={is_online})\"\nprint(status)",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "temp_c",
            "v": "-3.5 (float)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `: float` jelölés dokumentálja és ellenőrizhetővé teszi a típust `mypy` számára.",
          "en": "The `: float` annotation documents and enforces the type for `mypy`.",
          "zh": "`: float` 类型注解为 `mypy` 提供静态检查依据。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "sensor_id",
            "v": "42"
          },
          {
            "k": "is_online",
            "v": "True"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `{temp_c:.1f}` formátum pontosan egy tizedesjegyre kerekíti a hőmérsékletet.",
          "en": "`{temp_c:.1f}` formats the temperature to exactly one decimal place.",
          "zh": "`{temp_c:.1f}` 将温度格式化为一位小数。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "status",
            "v": "\"#42: -3.5C (online=True)\""
          }
        ],
        "out": [
          "#42: -3.5C (online=True)"
        ],
        "explain": {
          "hu": "A tiszta állapotüzenet megjelenik a konzolon.",
          "en": "The clean formatted status line prints to stdout.",
          "zh": "清晰的状态字符串输出至终端。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik eszköz ellenőrzi futtatás előtt a Python típusannotációkat?",
        "en": "Which tool checks Python type annotations before runtime?",
        "zh": "哪个工具在运行前检查 Python 类型标注？"
      },
      "opts": [
        {
          "hu": "mypy / pyright",
          "en": "mypy / pyright",
          "zh": "mypy / pyright"
        },
        {
          "hu": "pip freeze",
          "en": "pip freeze",
          "zh": "pip freeze"
        },
        {
          "hu": "json.dumps",
          "en": "json.dumps",
          "zh": "json.dumps"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `mypy` és `pyright` statikusan elemzik a típusjelöléseket futtatás nélkül.",
        "en": "`mypy` and `pyright` statically verify type hints without executing code.",
        "zh": "`mypy` 和 `pyright` 无需运行代码即可完成静态类型校验。"
      }
    }
  },
  {
    "id": "py-03",
    "num": 3,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Elágazások és `match`/`case` minták",
      "en": "Branching & Structural `match`/`case`",
      "zh": "条件分支与结构化 `match`/`case`"
    },
    "summary": {
      "hu": "Python 3.10+ strukturális mintaillesztés és `if`/`elif`/`else` vezérlés.",
      "en": "Structural pattern matching alongside `if`/`elif`/`else` control flow.",
      "zh": "Python 3.10+ 结构化模式匹配与 `if`/`elif`/`else` 控制流。"
    },
    "agenticNote": {
      "hu": "A `match`/`case` ideális JSON-RPC és ágens-eszköz válaszok determinisztikus szétválogatására.",
      "en": "`match`/`case` cleanly dispatches JSON-RPC and agent tool payloads without brittle nested `if` chains.",
      "zh": "`match`/`case` 非常适合无嵌套地分发 JSON-RPC 与智能体工具返回载荷。"
    },
    "code": "def route(event: dict[str, str]) -> str:\n    match event:\n        case {\"type\": \"alert\", \"level\": \"high\"}:\n            return \"PAGE_ONCALL\"\n        case {\"type\": \"metric\"}:\n            return \"RECORD_TSDB\"\n        case _:\n            return \"IGNORE\"\nprint(route({\"type\": \"alert\", \"level\": \"high\"}))",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "event",
            "v": "{\"type\":\"alert\",\"level\":\"high\"}"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `match` szerkezetileg vizsgálja a szótár kulcsait és értékeit.",
          "en": "`match` inspects dictionary keys and values structurally.",
          "zh": "`match` 按结构匹配字典中的键与值。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "matched",
            "v": "case 1 (high alert)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az első minta illeszkedik, így azonnal visszaadja a `PAGE_ONCALL` műveletet.",
          "en": "The first pattern matches and returns `PAGE_ONCALL` immediately.",
          "zh": "第一个分支命中，立即返回 `PAGE_ONCALL`。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "result",
            "v": "\"PAGE_ONCALL\""
          }
        ],
        "out": [
          "PAGE_ONCALL"
        ],
        "explain": {
          "hu": "A `case _:` védőág biztosítja, hogy ismeretlen eseménynél se omoljon össze a program.",
          "en": "The wildcard `case _:` safely catches any unknown event shape.",
          "zh": "兜底分支 `case _:` 确保未知事件不会导致异常。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit jelent a `case _:` ág a Python `match` utasításban?",
        "en": "What does `case _:` represent in a Python `match` statement?",
        "zh": "Python `match` 语句中的 `case _:` 代表什么？"
      },
      "opts": [
        {
          "hu": "Csak üres szótárra illeszkedik",
          "en": "Matches only an empty dictionary",
          "zh": "仅匹配空字典"
        },
        {
          "hu": "Minden más esetet elkapó alapértelmezett (wildcard) ág",
          "en": "A catch-all wildcard branch matching anything left",
          "zh": "匹配剩余所有情况的通配兜底分支"
        },
        {
          "hu": "Kivételt dob automatikusan",
          "en": "Automatically raises a ValueError",
          "zh": "自动抛出 ValueError"
        }
      ],
      "ans": 1,
      "exp": {
        "hu": "Az aláhúzás (`_`) minden fennmaradó értékre illeszkedik anélkül, hogy változóhoz kötné.",
        "en": "The underscore `_` matches any remaining value without binding a variable.",
        "zh": "下划线 `_` 作为通配符匹配所有未命中情况且不绑定变量。"
      }
    }
  },
  {
    "id": "py-04",
    "num": 4,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Ciklusok, `enumerate` és `zip`",
      "en": "Loops, `enumerate`, and `zip`",
      "zh": "循环、`enumerate` 与 `zip`"
    },
    "summary": {
      "hu": "Pitonikus iteráció kézi indexszámlálók nélkül.",
      "en": "Pythonic iteration without manual index counters.",
      "zh": "告别手动索引计数器的地道 Python 迭代写法。"
    },
    "agenticNote": {
      "hu": "Az `enumerate` és `zip(..., strict=True)` elkerüli a csendes csonkolást több szenzorlista összekapcsolásakor.",
      "en": "`zip(..., strict=True)` prevents silent truncation when aligning parallel telemetry lists.",
      "zh": "`zip(..., strict=True)` 可防止并行列表长度不一致时的静默截断错误。"
    },
    "code": "stations = [\"Hill\", \"Park\", \"Lake\"]\ntemps = [-7, -2, 4]\nfor idx, (name, t) in enumerate(zip(stations, temps, strict=True), start=1):\n    print(f\"{idx}. {name}: {t}C\")",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "zip",
            "v": "strict=True (len 3)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `zip(..., strict=True)` hibát dobna, ha a két lista hossza eltérne.",
          "en": "`zip(..., strict=True)` raises `ValueError` if input lengths differ.",
          "zh": "`zip(..., strict=True)` 在两个列表长度不同时会主动报错。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "idx",
            "v": "1"
          },
          {
            "k": "name",
            "v": "\"Hill\""
          },
          {
            "k": "t",
            "v": "-7"
          }
        ],
        "out": [
          "1. Hill: -7C"
        ],
        "explain": {
          "hu": "Az `enumerate(..., start=1)` 1-től sorszámozza az elemeket.",
          "en": "`enumerate(..., start=1)` produces 1-based numbering cleanly.",
          "zh": "`enumerate(..., start=1)` 生成从 1 开始的序号。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "idx",
            "v": "3"
          },
          {
            "k": "name",
            "v": "\"Lake\""
          },
          {
            "k": "t",
            "v": "4"
          }
        ],
        "out": [
          "1. Hill: -7C",
          "2. Park: -2C",
          "3. Lake: 4C"
        ],
        "explain": {
          "hu": "Minden pár egyszerre, tisztán kiolvasásra kerül.",
          "en": "All aligned station pairs print in order.",
          "zh": "全部站点与温度配对按序打印完成。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit csinál a `strict=True` opció a `zip(a, b, strict=True)` hívásban?",
        "en": "What does `strict=True` do in `zip(a, b, strict=True)`?",
        "zh": "`zip(a, b, strict=True)` 中的 `strict=True` 有何作用？"
      },
      "opts": [
        {
          "hu": "Rendezi az elemeket növekvő sorrendbe",
          "en": "Sorts items in ascending order",
          "zh": "按升序对元素排序"
        },
        {
          "hu": "ValueError kivételt dob, ha a bemenetek hossza nem egyezik",
          "en": "Raises ValueError if the iterables have different lengths",
          "zh": "当输入可迭代对象长度不一致时抛出 ValueError"
        },
        {
          "hu": "None értékekkel tölti fel a rövidebb listát",
          "en": "Pads the shorter list with None",
          "zh": "用 None 补齐较短列表"
        }
      ],
      "ans": 1,
      "exp": {
        "hu": "Python 3.10 óta a `strict=True` garantálja, hogy nem vesznek el csendben adatok eltérő listahossznál.",
        "en": "Since Python 3.10, `strict=True` prevents silent data loss on mismatched lengths.",
        "zh": "自 Python 3.10 起，`strict=True` 防止长度不匹配时数据被静默截断。"
      }
    }
  },
  {
    "id": "py-05",
    "num": 5,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Függvények, alapértékek és `*args`/`**kwargs`",
      "en": "Functions, Defaults & Keyword-Only Args",
      "zh": "函数、安全默认值与仅限关键字参数"
    },
    "summary": {
      "hu": "Kerüld el a mutábilis alapértelmezett argumentum csapdáját (`None` őrszemmel).",
      "en": "Avoid mutable default arguments using `None` sentinels and `*` keyword-only params.",
      "zh": "使用 `None` 哨兵值与 `*` 仅限关键字参数，避免可变默认参数陷阱。"
    },
    "agenticNote": {
      "hu": "Az AI eszközfüggvényeket mindig `*` utáni nevesített paraméterekkel tervezd, hogy az LLM ne cserélje fel a sorrendet.",
      "en": "Design agent tool functions with keyword-only parameters (`*`) so LLMs never swap positional arguments.",
      "zh": "为智能体工具函数使用 `*` 仅限关键字参数，防止模型传参顺序错位。"
    },
    "code": "def add_tag(item: str, *, tags: list[str] | None = None) -> list[str]:\n    out = list(tags) if tags is not None else []\n    out.append(item)\n    return out\n\nprint(add_tag(\"mcp\"))\nprint(add_tag(\"rag\"))",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "tags",
            "v": "None (safe sentinel)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Soha ne írj `tags: list[str] = []` alapértéket, mert az minden hívás között megosztott lenne!",
          "en": "Never write `tags: list[str] = []`, because Python shares a single default list across calls!",
          "zh": "切勿写 `tags: list[str] = []`，因为默认列表会在多次调用间共享！"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "out",
            "v": "[]"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Minden hívás friss listát kap, ha `tags is None`.",
          "en": "Each call gets a fresh list when `tags is None`.",
          "zh": "每次调用在 `tags is None` 时都会创建全新列表。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "call1",
            "v": "[\"mcp\"]"
          },
          {
            "k": "call2",
            "v": "[\"rag\"]"
          }
        ],
        "out": [
          "['mcp']",
          "['rag']"
        ],
        "explain": {
          "hu": "A két hívás teljesen független marad.",
          "en": "Both calls stay completely isolated.",
          "zh": "两次调用互不污染，结果完全独立。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a probléma a `def f(items=[]):` függvénydefinícióval?",
        "en": "What is wrong with `def f(items=[]):` in Python?",
        "zh": "`def f(items=[]):` 存在什么经典缺陷？"
      },
      "opts": [
        {
          "hu": "Szintaktikai hibát okoz Python 3.13-ban",
          "en": "It causes a SyntaxError in Python 3.13",
          "zh": "在 Python 3.13 中引发语法错误"
        },
        {
          "hu": "Az alapértelmezett lista egyszer jön létre, és minden hívás közösen módosítja",
          "en": "The default list is created once and mutated across calls",
          "zh": "默认列表仅在函数定义时创建一次，并在后续调用间共享修改"
        },
        {
          "hu": "Nem fogad el string elemeket",
          "en": "It cannot store string items",
          "zh": "无法存储字符串元素"
        }
      ],
      "ans": 1,
      "exp": {
        "hu": "A mutábilis alapértékek definíciókor jönnek létre. Használj `None`-t és hozz létre új listát a függvény belsejében.",
        "en": "Mutable defaults bind at definition time. Always default to `None` and instantiate inside.",
        "zh": "可变默认参数在定义时绑定，应始终默认 `None` 并在函数体内初始化。"
      }
    }
  },
  {
    "id": "py-06",
    "num": 6,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Listák, szeletelés és list comprehension",
      "en": "Lists, Slicing & Comprehensions",
      "zh": "列表、切片与列表推导式"
    },
    "summary": {
      "hu": "Tömör, olvasható adattranszformációk és szűrések listákon.",
      "en": "Expressive filtering and projection with list comprehensions.",
      "zh": "利用列表推导式实现简洁可读的数据过滤与变换。"
    },
    "agenticNote": {
      "hu": "A tiszta list comprehension csökkenti a token-számot és jól olvasható a kódellenőrző ágensek számára.",
      "en": "Clean comprehensions keep code compact, fast, and easy for review agents to audit.",
      "zh": "简洁的列表推导式既高效，又便于审查智能体快速理解数据流。"
    },
    "code": "readings = [14, None, -3, 0, 21]\nvalid = [t for t in readings if t is not None]\nfreezing = [t for t in valid if t <= 0]\nprint(f\"valid={valid}, freezing={freezing}\")",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "readings",
            "v": "[14, None, -3, 0, 21]"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A lista vegyesen tartalmaz valós hőmérsékleteket (köztük 0-t!) és `None`-t.",
          "en": "The list mixes real readings (including `0`) with missing `None`.",
          "zh": "列表中混合了真实温度（包含 0）与缺失值 `None`。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "valid",
            "v": "[14, -3, 0, 21]"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `if t is not None` megőrzi a `0` értéket, míg az `if t` tévesen eldobná!",
          "en": "`if t is not None` preserves `0`, whereas `if t` would mistakenly drop it!",
          "zh": "`if t is not None` 保留了 `0`，若写成 `if t` 会错误丢弃零度！"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "freezing",
            "v": "[-3, 0]"
          }
        ],
        "out": [
          "valid=[14, -3, 0, 21], freezing=[-3, 0]"
        ],
        "explain": {
          "hu": "A fagyos mérések pontosan tartalmazzák a 0 fokot is.",
          "en": "Freezing readings accurately include both `-3` and `0`.",
          "zh": "零下及零度读数被完整保留。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért veszélyes a `[x for x in readings if x]` szűrés hőmérsékleteknél?",
        "en": "Why is `[x for x in readings if x]` dangerous for temperature lists?",
        "zh": "为什么对温度列表写 `[x for x in readings if x]` 很危险？"
      },
      "opts": [
        {
          "hu": "Mert a `0` és `0.0` falsy érték, így eltűnik a 0°C-os mérés",
          "en": "Because `0` and `0.0` are falsy, dropping valid 0°C readings",
          "zh": "因为 `0` 和 `0.0` 为假值，会误删有效的 0°C 读数"
        },
        {
          "hu": "Mert a negatív számokat is eldobja",
          "en": "Because negative numbers are falsy in Python",
          "zh": "因为负数在 Python 中也是假值"
        },
        {
          "hu": "Mert lassabb a `while` ciklusnál",
          "en": "Because comprehensions are slower than while loops",
          "zh": "因为列表推导式比 while 循环慢"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Mindig `is not None`-t használj, ha a `0` vagy üres string érvényes adat lehet.",
        "en": "Always check `is not None` whenever `0` or empty values are valid readings.",
        "zh": "当 `0` 或空值属于合法数据时，必须显式判断 `is not None`。"
      }
    }
  },
  {
    "id": "py-07",
    "num": 7,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Szótárak (`dict`) és `get`/`setdefault`",
      "en": "Dictionaries (`dict`) & Safe Lookups",
      "zh": "字典 (`dict`) 与安全查询"
    },
    "summary": {
      "hu": "Kulcs-érték tárolás, `dict.get()`, egyesítés `|` operátorral.",
      "en": "Key-value stores, `.get()` defaults, and dictionary merge with `|`.",
      "zh": "键值映射、`.get()` 安全默认值与 `|` 字典合并运算符。"
    },
    "agenticNote": {
      "hu": "A `|` merge operátor mellékhatásmentesen fésüli össze az alap és környezeti ágens-konfigurációkat.",
      "en": "The `|` merge operator immutably combines base and override agent configs.",
      "zh": "`|` 运算符能以不可变方式安全合并默认与覆盖的智能体配置。"
    },
    "code": "base_cfg = {\"model\": \"gpt-4o-mini\", \"timeout\": 15}\nenv_cfg = {\"timeout\": 30}\ncfg = base_cfg | env_cfg\nretries = cfg.get(\"retries\", 3)\nprint(cfg, \"retries=\", retries)",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "cfg",
            "v": "{\"model\":\"gpt-4o-mini\",\"timeout\":30}"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `|` operátor új szótárat hoz létre anélkül, hogy módosítaná a `base_cfg`-t.",
          "en": "The `|` operator creates a new merged dict without mutating `base_cfg`.",
          "zh": "`|` 生成新字典，不会原地修改 `base_cfg`。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "retries",
            "v": "3 (default)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `.get(\"retries\", 3)` elkerüli a `KeyError` kivételt hiányzó kulcsnál.",
          "en": "`.get(\"retries\", 3)` prevents `KeyError` on missing keys.",
          "zh": "`.get(\"retries\", 3)` 在键缺失时返回默认值，避免 `KeyError`。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "base_cfg.timeout",
            "v": "15 (unchanged)"
          }
        ],
        "out": [
          "{'model': 'gpt-4o-mini', 'timeout': 30} retries= 3"
        ],
        "explain": {
          "hu": "Az összeolvasztott konfiguráció készen áll a futtatásra.",
          "en": "The merged config prints cleanly with its safe retry default.",
          "zh": "合并后的配置与安全重试次数清晰输出。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit eredményez a `d1 | d2` kifejezés két szótár között Python 3.9+ óta?",
        "en": "What does `d1 | d2` produce for two dicts in Python 3.9+?",
        "zh": "在 Python 3.9+ 中，两个字典执行 `d1 | d2` 会发生什么？"
      },
      "opts": [
        {
          "hu": "Csak a közös kulcsokat tartja meg",
          "en": "Keeps only shared keys",
          "zh": "仅保留共有键"
        },
        {
          "hu": "Új szótárat ad vissza, ahol ütközésnél `d2` értékei nyernek",
          "en": "Returns a new dict where `d2` overrides matching keys in `d1`",
          "zh": "返回合并后的新字典，键冲突时以 `d2` 为准"
        },
        {
          "hu": "Helyben törli a `d1` elemeit",
          "en": "Clears `d1` in place",
          "zh": "原地清空 `d1`"
        }
      ],
      "ans": 1,
      "exp": {
        "hu": "A `|` új szótárt ad vissza, a jobb oldali kulcsok felülírják a bal oldaliakat.",
        "en": "`|` returns a fresh dict with right-hand keys taking precedence.",
        "zh": "`|` 返回全新字典，右侧字典的键值覆盖左侧。"
      }
    }
  },
  {
    "id": "py-08",
    "num": 8,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Tuple kicsomagolás és halmazok (`set`)",
      "en": "Tuple Unpacking & Sets",
      "zh": "元组解包与集合 (`set`)"
    },
    "summary": {
      "hu": "Megváltoztathatatlan rekordok és O(1) tagságvizsgálat halmazokkal.",
      "en": "Immutable tuples, starred unpacking, and O(1) membership checks with sets.",
      "zh": "不可变元组、星号解包以及集合的 O(1) 成员判定。"
    },
    "agenticNote": {
      "hu": "Az engedélyezett MCP eszközök listáját mindig `frozenset`-ben tárold a gyors és manipulációmentes ellenőrzésért.",
      "en": "Store allowed MCP tool names in a `frozenset` for fast, tamper-proof permission checks.",
      "zh": "将允许调用的 MCP 工具白名单存入 `frozenset`，实现高效且不可篡改的权限校验。"
    },
    "code": "allowed_tools = frozenset({\"read_file\", \"run_tests\"})\nfirst, *rest = [\"read_file\", \"run_tests\", \"delete_db\"]\nblocked = set(rest) - allowed_tools\nprint(\"first=\", first, \"blocked=\", blocked)",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "allowed_tools",
            "v": "frozenset(2)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `frozenset` futás közben nem bővíthető véletlenül.",
          "en": "`frozenset` cannot be accidentally mutated at runtime.",
          "zh": "`frozenset` 在运行时不可修改，适合安全白名单。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "first",
            "v": "\"read_file\""
          },
          {
            "k": "rest",
            "v": "[\"run_tests\", \"delete_db\"]"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `*rest` elnyeli a maradék elemeket egy új listába.",
          "en": "`*rest` captures all remaining items into a list.",
          "zh": "`*rest` 收集剩余的所有元素。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "blocked",
            "v": "{\"delete_db\"}"
          }
        ],
        "out": [
          "first= read_file blocked= {'delete_db'}"
        ],
        "explain": {
          "hu": "A halmazkülönbség (`-`) azonnal kiszűri a nem engedélyezett műveletet.",
          "en": "Set difference (`-`) instantly isolates disallowed actions.",
          "zh": "集合差集（`-`）立即识别出未授权操作。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a fő különbség a `set` és a `frozenset` között?",
        "en": "What is the main difference between `set` and `frozenset`?",
        "zh": "`set` 与 `frozenset` 的核心区别是什么？"
      },
      "opts": [
        {
          "hu": "A `frozenset` megváltoztathatatlan (immutable) és hash-elhető",
          "en": "`frozenset` is immutable and hashable",
          "zh": "`frozenset` 不可变且可哈希"
        },
        {
          "hu": "A `frozenset` megőrzi a beszúrási sorrendet",
          "en": "`frozenset` preserves insertion order",
          "zh": "`frozenset` 严格保持插入顺序"
        },
        {
          "hu": "A `set` csak számokat tárolhat",
          "en": "`set` can only hold numbers",
          "zh": "`set` 只能存放数字"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Mivel a `frozenset` immutable, biztonságos szabálylistákhoz és akár szótárkulcsként is használható.",
        "en": "Being immutable makes `frozenset` safe for policy allowlists and usable as dict keys.",
        "zh": "不可变特性使 `frozenset` 适合作为安全白名单或字典键。"
      }
    }
  },
  {
    "id": "py-09",
    "num": 9,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Kivételkezelés és egyedi hibák",
      "en": "Exceptions & Custom Error Hierarchies",
      "zh": "异常处理与自定义异常体系"
    },
    "summary": {
      "hu": "Célzott `try`/`except`/`else`/`finally` és saját doménhibák.",
      "en": "Targeted `try`/`except`/`else`/`finally` and domain-specific exception subclasses.",
      "zh": "精准的 `try`/`except`/`else`/`finally` 与领域异常设计。"
    },
    "agenticNote": {
      "hu": "A csupasz `except:` elnyeli a `KeyboardInterrupt`-ot is — mindig specifikus kivételt kapj el, hogy az ágens tiszta hibajelzést kapjon.",
      "en": "Never use bare `except:`; catching specific exceptions gives coding agents actionable diagnostics.",
      "zh": "切勿使用裸 `except:`，捕获明确异常能让智能体精准定位修复方向。"
    },
    "code": "class SensorOfflineError(RuntimeError):\n    pass\n\ndef parse_temp(raw: str) -> float:\n    if raw == \"OFFLINE\":\n        raise SensorOfflineError(\"sensor unreachable\")\n    return float(raw)\n\ntry:\n    print(parse_temp(\"OFFLINE\"))\nexcept SensorOfflineError as err:\n    print(f\"Handled: {err}\")",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "SensorOfflineError",
            "v": "subclass of RuntimeError"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A doménspecifikus kivétel egyértelműen elkülöníti az offline szenzort az átalakítási hibától.",
          "en": "A domain exception distinguishes an offline sensor from bad numeric text.",
          "zh": "自定义领域异常将传感器离线与数字解析错误清晰区分。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "raised",
            "v": "SensorOfflineError"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `raise` jelzi a hívónak a kivételes állapotot.",
          "en": "`raise` propagates the structured error to the caller.",
          "zh": "`raise` 向调用方抛出结构化异常。"
        }
      },
      {
        "line": 11,
        "state": [
          {
            "k": "err",
            "v": "\"sensor unreachable\""
          }
        ],
        "out": [
          "Handled: sensor unreachable"
        ],
        "explain": {
          "hu": "Az `except SensorOfflineError` csak ezt a hibát kezeli, a váratlan bugokat nem rejti el.",
          "en": "Catching only `SensorOfflineError` avoids masking unrelated bugs.",
          "zh": "仅捕获 `SensorOfflineError`，避免掩盖其他程序漏洞。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért rossz gyakorlat a csupasz `except:` blokk használata?",
        "en": "Why is a bare `except:` block considered bad practice?",
        "zh": "为什么不推荐使用裸 `except:` 语句块？"
      },
      "opts": [
        {
          "hu": "Mert elkapja a `SystemExit` és `KeyboardInterrupt` jeleket és elrejti a bugokat",
          "en": "It catches `SystemExit`/`KeyboardInterrupt` and hides real bugs",
          "zh": "它会拦截 `SystemExit`/`KeyboardInterrupt` 并掩盖真实缺陷"
        },
        {
          "hu": "Mert Python 3-ban már nem létezik",
          "en": "It was removed in Python 3",
          "zh": "Python 3 已移除该语法"
        },
        {
          "hu": "Mert csak szintaktikai hibákat fog meg",
          "en": "It only catches syntax errors",
          "zh": "它仅能捕获语法错误"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Használj konkrét kivételosztályt (pl. `ValueError`, `TimeoutError`), vagy legfeljebb `except Exception as exc:`-et naplózással.",
        "en": "Catch concrete exception types (e.g., `ValueError`, `TimeoutError`) instead of bare `except:`.",
        "zh": "应捕获具体异常类型，避免拦截系统退出信号。"
      }
    }
  },
  {
    "id": "py-10",
    "num": 10,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Kontextuskezelők (`with`) és `pathlib`",
      "en": "Context Managers (`with`) & `pathlib`",
      "zh": "上下文管理器 (`with`) 与 `pathlib`"
    },
    "summary": {
      "hu": "Automatikus erőforrás-felszabadítás és platformfüggetlen fájlútvonalak.",
      "en": "Deterministic resource cleanup and cross-platform filesystem paths.",
      "zh": "确定性资源释放与跨平台文件路径操作。"
    },
    "agenticNote": {
      "hu": "A `Path.resolve().is_relative_to(root)` a legfontosabb védelem ágens-fájlolvasó eszközöknél path traversal ellen.",
      "en": "`Path.resolve().is_relative_to(root)` is the primary defense against path traversal in agent file tools.",
      "zh": "`Path.resolve().is_relative_to(root)` 是智能体文件工具防范路径穿越的核心防线。"
    },
    "code": "from pathlib import Path\n\nroot = Path(\"/workspace\").resolve()\ntarget = (root / \"notes.txt\").resolve()\nif not target.is_relative_to(root):\n    raise PermissionError(\"Path escape blocked\")\nprint(\"Safe path:\", target.name)",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "root",
            "v": "Path('/workspace')"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `Path` objektum a `/` operátorral tisztán fűzi össze az útvonalakat minden OS-en.",
          "en": "`Path` joins paths cleanly with `/` on macOS, Linux, and Windows.",
          "zh": "`Path` 使用 `/` 运算符即可在各操作系统上安全拼接路径。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "is_relative_to",
            "v": "True"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `is_relative_to(root)` garantálja, hogy `../../etc/passwd` nem szökhet ki a munkakönyvtárból.",
          "en": "`is_relative_to(root)` blocks `../../` escapes outside the sandbox.",
          "zh": "`is_relative_to(root)` 阻止 `../../` 越权逃逸沙箱目录。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "target.name",
            "v": "\"notes.txt\""
          }
        ],
        "out": [
          "Safe path: notes.txt"
        ],
        "explain": {
          "hu": "Ellenőrzött útvonalon biztonságosan megnyitható a fájl `with target.open()`-nel.",
          "en": "Once validated, opening via `with target.open()` guarantees clean closure.",
          "zh": "验证通过后再通过 `with target.open()` 打开即可确保资源自动关闭。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hogyan akadályozod meg `pathlib`-bel a `../` útvonal-kiszökést egy MCP fájlolvasóban?",
        "en": "How do you prevent `../` path traversal in an MCP file reader using `pathlib`?",
        "zh": "如何用 `pathlib` 防止 MCP 文件读取工具中的 `../` 路径穿越？"
      },
      "opts": [
        {
          "hu": "Csak megnézed, hogy `.txt`-re végződik-e",
          "en": "Only check whether the filename ends with `.txt`",
          "zh": "只检查文件名是否以 `.txt` 结尾"
        },
        {
          "hu": "Mindkettőt `.resolve()`-olod, majd ellenőrzöd az `is_relative_to(root)` feltételt",
          "en": "Call `.resolve()` on both paths and verify `target.is_relative_to(root)`",
          "zh": "对两个路径调用 `.resolve()` 并验证 `target.is_relative_to(root)`"
        },
        {
          "hu": "Használod az `os.system()` parancsot",
          "en": "Delegate path checks to `os.system()`",
          "zh": "交给 `os.system()` 处理"
        }
      ],
      "ans": 1,
      "exp": {
        "hu": "A `.resolve()` feloldja a szimbolikus linkeket és `..` szegmenseket, az `is_relative_to()` pedig biztosítja a könyvtárhatárt.",
        "en": "`.resolve()` canonicalizes symlinks and `..` segments before `is_relative_to()` enforces the boundary.",
        "zh": "`.resolve()` 规范化符号链接与 `..`，`is_relative_to()` 严格校验目录边界。"
      }
    }
  },
  {
    "id": "py-11",
    "num": 11,
    "track": "typing",
    "tier": "free",
    "title": {
      "hu": "`@dataclass(frozen=True, slots=True)`",
      "en": "Immutable Dataclasses with `slots=True`",
      "zh": "不可变数据类与 `slots=True`"
    },
    "summary": {
      "hu": "Gyors, memóriatakarékos és megváltoztathatatlan értékobjektumok.",
      "en": "Fast, memory-efficient, immutable value objects in modern Python.",
      "zh": "现代 Python 中高性能、省内存的不可变值对象。"
    },
    "agenticNote": {
      "hu": "A `frozen=True` rekordok megakadályozzák, hogy párhuzamos ágens-feladatok észrevétlenül felülírják egymás állapotát.",
      "en": "`frozen=True` records prevent concurrent agent tasks from mutating shared state.",
      "zh": "`frozen=True` 防止并发智能体任务意外修改共享状态。"
    },
    "code": "from dataclasses import dataclass\n\n@dataclass(frozen=True, slots=True)\nclass Reading:\n    station: str\n    temp_c: int | None\n\nr = Reading(\"Hill\", -7)\nprint(r)",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "frozen",
            "v": "True"
          },
          {
            "k": "slots",
            "v": "True"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `slots=True` elhagyja a példányszintű `__dict__`-et, csökkentve a memóriahasználatot.",
          "en": "`slots=True` eliminates per-instance `__dict__` overhead.",
          "zh": "`slots=True` 省去实例字典开销，提升内存效率。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "r",
            "v": "Reading(station='Hill', temp_c=-7)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A dataclass automatikusan generál `__init__`, `__repr__` és `__eq__` metódusokat.",
          "en": "`@dataclass` auto-generates `__init__`, `__repr__`, and `__eq__`.",
          "zh": "`@dataclass` 自动生成构造、表示与相等比较方法。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "immutable",
            "v": "enforced"
          }
        ],
        "out": [
          "Reading(station='Hill', temp_c=-7)"
        ],
        "explain": {
          "hu": "A `r.temp_c = 5` kísérlet `FrozenInstanceError`-t dobna.",
          "en": "Attempting `r.temp_c = 5` raises `FrozenInstanceError`.",
          "zh": "若尝试修改 `r.temp_c` 将触发 `FrozenInstanceError`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Milyen előnyt ad a `slots=True` egy `@dataclass` dekorátorban?",
        "en": "What benefit does `slots=True` provide on a `@dataclass`?",
        "zh": "在 `@dataclass` 中设置 `slots=True` 有什么好处？"
      },
      "opts": [
        {
          "hu": "Kisebb memóriafoglalás és gyorsabb attribútum-elérés `__dict__` nélkül",
          "en": "Lower memory footprint and faster attribute access without `__dict__`",
          "zh": "去除 `__dict__`，降低内存占用并加快属性访问"
        },
        {
          "hu": "Automatikusan menti az objektumot SQLite-ba",
          "en": "Automatically persists the object to SQLite",
          "zh": "自动持久化到 SQLite"
        },
        {
          "hu": "Engedélyezi az SQL lekérdezéseket",
          "en": "Enables inline SQL queries",
          "zh": "启用内联 SQL 查询"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Több ezer telemetria- vagy RAG-chunk objektumnál a `slots=True` látványosan csökkenti a RAM-igényt.",
        "en": "Across thousands of telemetry or RAG chunk objects, `slots=True` dramatically reduces RAM usage.",
        "zh": "面对成千上万个遥测或 RAG 切片对象时，`slots=True` 可显著减少内存消耗。"
      }
    }
  },
  {
    "id": "py-12",
    "num": 12,
    "track": "typing",
    "tier": "free",
    "title": {
      "hu": "`Protocol` és strukturális altípusozás",
      "en": "Protocols & Structural Typing",
      "zh": "`Protocol` 与结构化子类型"
    },
    "summary": {
      "hu": "Duck typing teljes statikus típusbiztonsággal öröklődés nélkül.",
      "en": "Type-safe duck typing without rigid inheritance hierarchies.",
      "zh": "无需繁重继承即可享受静态类型安全的鸭子类型。"
    },
    "agenticNote": {
      "hu": "A `Protocol` interfészekkel az LLM klienst 2 sorban mockolhatod `pytest`-ben hálózati hívás nélkül.",
      "en": "With `Protocol`, you can mock LLM providers in `pytest` in 2 lines with zero network calls.",
      "zh": "借助 `Protocol`，在 `pytest` 中无需联网即可轻松模拟 LLM 客户端。"
    },
    "code": "from typing import Protocol\n\nclass Tool(Protocol):\n    def run(self, arg: str) -> str: ...\n\nclass EchoTool:\n    def run(self, arg: str) -> str:\n        return f\"echo:{arg}\"\n\ndef invoke(tool: Tool, text: str) -> str:\n    return tool.run(text)\n\nprint(invoke(EchoTool(), \"ok\"))",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "Protocol",
            "v": "Tool.run(str)->str"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `Tool` nem ősosztály — bármely objektum megfelel neki, amely implementálja a `run` metódust.",
          "en": "`Tool` is structural: any object implementing `run(str) -> str` satisfies it.",
          "zh": "`Tool` 是结构化协议：任何实现了 `run(str) -> str` 的类都满足契约。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "EchoTool",
            "v": "no base class needed"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `EchoTool` nem örököl a `Tool`-ból, mégis átmegy a `mypy` ellenőrzésen.",
          "en": "`EchoTool` never inherits from `Tool`, yet passes `mypy` cleanly.",
          "zh": "`EchoTool` 无需显式继承即可通过 `mypy` 校验。"
        }
      },
      {
        "line": 12,
        "state": [
          {
            "k": "output",
            "v": "\"echo:ok\""
          }
        ],
        "out": [
          "echo:ok"
        ],
        "explain": {
          "hu": "Laza csatolás és 100% tesztelhetőség.",
          "en": "Loose coupling with 100% static checkability.",
          "zh": "实现低耦合与高可测性。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Kell-e örökölni egy `typing.Protocol` osztályból ahhoz, hogy megfeleljünk a típusnak?",
        "en": "Must a class explicitly inherit from a `typing.Protocol` to satisfy it?",
        "zh": "实现 `typing.Protocol` 是否必须显式继承它？"
      },
      "opts": [
        {
          "hu": "Igen, különben `TypeError` történik",
          "en": "Yes, otherwise Python raises TypeError",
          "zh": "是，否则会抛出 TypeError"
        },
        {
          "hu": "Nem, elegendő, ha a szükséges metódusok és szignatúrák megegyeznek",
          "en": "No, matching the required methods and signatures is enough",
          "zh": "不需要，只要具备匹配的方法与签名即可"
        },
        {
          "hu": "Csak `@dataclass` esetén nem kell",
          "en": "Only dataclasses may skip inheritance",
          "zh": "仅限 dataclass 可跳过继承"
        }
      ],
      "ans": 1,
      "exp": {
        "hu": "A `Protocol` strukturális altípusozást valósít meg — a Python „duck typing” filozófiájának típusos formája.",
        "en": "`Protocol` brings structural subtyping—typed duck typing—to Python.",
        "zh": "`Protocol` 是 Python 鸭子类型的静态类型化表达。"
      }
    }
  },
  {
    "id": "py-13",
    "num": 13,
    "track": "typing",
    "tier": "free",
    "title": {
      "hu": "Generikus típusok (Python 3.12+ PEP 695)",
      "en": "Modern Generics (PEP 695 Syntax)",
      "zh": "现代泛型语法 (PEP 695)"
    },
    "summary": {
      "hu": "Új `def first[T](items: list[T]) -> T | None:` generikus szintaxis.",
      "en": "Clean `def first[T](items: list[T]) -> T | None:` syntax without boilerplate `TypeVar`.",
      "zh": "无需冗长 `TypeVar` 的新一代 `[T]` 泛型语法。"
    },
    "agenticNote": {
      "hu": "A generikus `ToolResult[T]` burkoló egységes hiba- és metrikaszerkezetet ad minden MCP eszközhöz.",
      "en": "A generic `ToolResult[T]` wrapper enforces uniform error and latency envelopes across MCP tools.",
      "zh": "泛型 `ToolResult[T]` 为所有 MCP 工具提供统一的返回值与耗时封装。"
    },
    "code": "from dataclasses import dataclass\n\n@dataclass(frozen=True)\nclass ToolResult[T]:\n    ok: bool\n    data: T | None = None\n    error: str | None = None\n\nres = ToolResult[int](ok=True, data=200)\nprint(res)",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "Generic",
            "v": "ToolResult[T]"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A PEP 695 `[T]` szintaxis közvetlenül az osztály nevében deklarálja a típusparamétert.",
          "en": "PEP 695 `[T]` declares the type parameter directly on the class header.",
          "zh": "PEP 695 允许直接在类名后声明 `[T]` 泛型参数。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "res.data",
            "v": "200 (int)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A példányosításkor `T = int`, így a statikus elemző pontosan tudja a `data` típusát.",
          "en": "Instantiating with `[int]` lets static checkers infer `res.data` as `int | None`.",
          "zh": "实例化为 `[int]` 后，静态检查器即可推导 `res.data` 的精确类型。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "ok",
            "v": "True"
          }
        ],
        "out": [
          "ToolResult(ok=True, data=200, error=None)"
        ],
        "explain": {
          "hu": "Egységes, típusbiztos eredményburkoló.",
          "en": "Clean, strongly typed result envelope.",
          "zh": "获得清晰且强类型的结果封装对象。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit egyszerűsít le a PEP 695 (`class Box[T]:`) szintaxis Python 3.12+ verzióktól?",
        "en": "What does PEP 695 (`class Box[T]:`) simplify in Python 3.12+?",
        "zh": "Python 3.12+ 的 PEP 695 (`class Box[T]:`) 简化了什么？"
      },
      "opts": [
        {
          "hu": "Kiváltja a manuális `TypeVar` és `Generic[T]` boilerplate-et",
          "en": "Replaces manual `TypeVar` and `Generic[T]` boilerplate",
          "zh": "替代了繁琐的手动 `TypeVar` 与 `Generic[T]` 样板代码"
        },
        {
          "hu": "Eltávolítja a GIL-t automatikusan",
          "en": "Automatically removes the GIL",
          "zh": "自动移除 GIL"
        },
        {
          "hu": "C kóddá fordítja az osztályt",
          "en": "Compiles the class to C",
          "zh": "将类直接编译为 C 代码"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `[T]` szintaxis olvashatóbbá és lokálisan hatókörözötté teszi a típusparamétereket.",
        "en": "Inline `[T]` syntax makes type parameters concise and properly scoped.",
        "zh": "内联 `[T]` 语法使泛型参数更简洁且作用域清晰。"
      }
    }
  },
  {
    "id": "py-14",
    "num": 14,
    "track": "typing",
    "tier": "free",
    "title": {
      "hu": "Pydantic v2 séma-validáció",
      "en": "Pydantic v2 Schema Validation",
      "zh": "Pydantic v2 模式校验"
    },
    "summary": {
      "hu": "Rust-maggal gyorsított futásidejű validáció és JSON Schema generálás.",
      "en": "Rust-powered runtime validation and automatic JSON Schema generation.",
      "zh": "由 Rust 内核驱动的高速运行时校验与 JSON Schema 自动生成。"
    },
    "agenticNote": {
      "hu": "A `model_json_schema()` közvetlenül átadható az OpenAI, Anthropic vagy MCP tool-definícióinak!",
      "en": "`model_json_schema()` feeds directly into OpenAI, Anthropic, and MCP tool definitions!",
      "zh": "`model_json_schema()` 可直接输出给 OpenAI、Anthropic 及 MCP 工具定义！"
    },
    "code": "from pydantic import BaseModel, Field\n\nclass WeatherQuery(BaseModel):\n    city: str = Field(min_length=2)\n    days: int = Field(ge=1, le=7, default=3)\n\nq = WeatherQuery(city=\"Budapest\", days=5)\nprint(q.model_dump_json())",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "BaseModel",
            "v": "WeatherQuery"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `Field(ge=1, le=7)` deklaratív tartomány-korlátozást ad meg.",
          "en": "`Field(ge=1, le=7)` declares strict numeric bounds.",
          "zh": "`Field(ge=1, le=7)` 声明严格的数值边界。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "city",
            "v": "\"Budapest\""
          },
          {
            "k": "days",
            "v": "5"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Érvénytelen LLM bemenetnél (pl. `days=99`) a Pydantic azonnal strukturált `ValidationError`-t ad vissza.",
          "en": "If an LLM passes `days=99`, Pydantic rejects it with a structured `ValidationError`.",
          "zh": "若 LLM 传入 `days=99`，Pydantic 会立即返回结构化 `ValidationError`。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "json",
            "v": "serialized"
          }
        ],
        "out": [
          "{\"city\":\"Budapest\",\"days\":5}"
        ],
        "explain": {
          "hu": "A `model_dump_json()` villámgyorsan szerializál Rust (`pydantic-core`) alatt.",
          "en": "`model_dump_json()` serializes at native speed via `pydantic-core`.",
          "zh": "`model_dump_json()` 借助 `pydantic-core` 实现原生级序列化速度。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért alapvető a Pydantic v2 az AI ágenseknél?",
        "en": "Why is Pydantic v2 foundational for Python AI agents?",
        "zh": "为何 Pydantic v2 是 Python AI 智能体的基石？"
      },
      "opts": [
        {
          "hu": "Szigorúan validálja az LLM JSON kimeneteit és automatikus JSON Schemát generál",
          "en": "It strictly validates LLM JSON payloads and generates tool JSON Schemas",
          "zh": "严格校验 LLM 输出的 JSON 并自动生成工具 JSON Schema"
        },
        {
          "hu": "Kiváltja a Python értelmezőt",
          "en": "It replaces the CPython interpreter",
          "zh": "替代 CPython 解释器"
        },
        {
          "hu": "Csak képek átméretezésére szolgál",
          "en": "It only resizes images",
          "zh": "仅用于图像缩放"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Egyetlen Pydantic modell szolgálja ki a tool-séma exportot és a futásidejű bemenet-ellenőrzést.",
        "en": "A single Pydantic model serves both schema export and runtime input validation.",
        "zh": "单个 Pydantic 模型即可同时承担 Schema 导出与运行时校验。"
      }
    }
  },
  {
    "id": "py-15",
    "num": 15,
    "track": "typing",
    "tier": "free",
    "title": {
      "hu": "Generátorok és lusta adatfolyamok (`yield`)",
      "en": "Generators & Lazy Streams (`yield`)",
      "zh": "生成器与惰性数据流 (`yield`)"
    },
    "summary": {
      "hu": "Gigabájtos naplófájlok feldolgozása állandó O(1) memóriával.",
      "en": "Process multi-gigabyte logs in constant O(1) memory with generators.",
      "zh": "使用生成器以 O(1) 常量内存流式处理海量日志。"
    },
    "agenticNote": {
      "hu": "A dokumentum-chunkoló RAG pipeline-ok generátorral adagolják a szövegrészeket, elkerülve a memóriatúlcsordulást.",
      "en": "RAG chunking pipelines yield chunks lazily so huge codebases never exhaust RAM.",
      "zh": "RAG 切片流水线使用生成器按需产出文本块，避免超大代码库撑爆内存。"
    },
    "code": "from collections.abc import Iterator\n\ndef non_empty(lines: list[str]) -> Iterator[str]:\n    for line in lines:\n        clean = line.strip()\n        if clean:\n            yield clean\n\nfor item in non_empty([\"  ok \", \"\", \" done \"]):\n    print(item)",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "return",
            "v": "Iterator[str]"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `yield` jelenléte generátorfüggvénnyé alakítja a `non_empty`-t.",
          "en": "`yield` turns `non_empty` into a lazy generator function.",
          "zh": "`yield` 使 `non_empty` 成为惰性求值的生成器函数。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "yielded",
            "v": "\"ok\""
          }
        ],
        "out": [
          "ok"
        ],
        "explain": {
          "hu": "A függvény megáll a `yield`-nél és visszaadja az elemet anélkül, hogy új listát építene.",
          "en": "Execution suspends at `yield`, handing over one item without allocating a list.",
          "zh": "执行在 `yield` 处暂停并逐条吐出，无需构建完整列表。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "yielded",
            "v": "\"done\""
          }
        ],
        "out": [
          "ok",
          "done"
        ],
        "explain": {
          "hu": "Az üres sor kimarad, a második nem üres elem pedig kiíródik.",
          "en": "The blank line is skipped and the final item prints.",
          "zh": "空行被过滤，最后一条有效内容输出。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mennyi memóriát foglal egy generátor 10 millió sor feldolgozásánál?",
        "en": "How much memory does a streaming generator use across 10 million lines?",
        "zh": "流式生成器处理一千万行日志时的内存复杂度是多少？"
      },
      "opts": [
        {
          "hu": "O(N) — mind a 10 millió sort RAM-ba tölti",
          "en": "O(N) — loads all 10 million lines into RAM",
          "zh": "O(N) — 全部加载进内存"
        },
        {
          "hu": "O(1) — egyszerre csak az aktuális sort tartja memóriában",
          "en": "O(1) — holds only the current line in memory",
          "zh": "O(1) — 每次只在内存中保留当前行"
        },
        {
          "hu": "O(N log N)",
          "en": "O(N log N)",
          "zh": "O(N log N)"
        }
      ],
      "ans": 1,
      "exp": {
        "hu": "A generátorok elemenként állítják elő az adatot, így óriási adatfolyamoknál is állandó marad a memóriaigény.",
        "en": "Generators compute one element at a time, keeping memory constant regardless of stream size.",
        "zh": "生成器按需逐条生成数据，无论数据流多大都保持常量内存。"
      }
    }
  },
  {
    "id": "py-16",
    "num": 16,
    "track": "typing",
    "tier": "free",
    "title": {
      "hu": "Dekorátorok és `functools.wraps`",
      "en": "Decorators & `functools.wraps`",
      "zh": "装饰器与 `functools.wraps`"
    },
    "summary": {
      "hu": "Újrafelhasználható újrapróbálkozás, mérés és naplózás dekorátorokkal.",
      "en": "Reusable retry, timing, and audit wrappers with `functools.wraps`.",
      "zh": "使用 `functools.wraps` 编写可复用的重试、计时与审计装饰器。"
    },
    "agenticNote": {
      "hu": "A `@wraps(fn)` megőrzi a függvény nevét és docstringjét — enélkül az MCP vagy tool-regiszter elveszítené a leírást!",
      "en": "`@wraps(fn)` preserves `__name__` and `__doc__`—without it, MCP tool registries lose tool descriptions!",
      "zh": "`@wraps(fn)` 会保留 `__name__` 和 `__doc__`，否则 MCP 工具注册表将丢失工具说明！"
    },
    "code": "from functools import wraps\nfrom typing import Callable\n\ndef audit[R](fn: Callable[..., R]) -> Callable[..., R]:\n    @wraps(fn)\n    def wrapper(*args, **kwargs) -> R:\n        print(f\"[AUDIT] {fn.__name__}\")\n        return fn(*args, **kwargs)\n    return wrapper\n\n@audit\ndef ping() -> str:\n    return \"pong\"\n\nprint(ping())",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "@wraps",
            "v": "preserves metadata"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `@wraps(fn)` átmásolja az eredeti függvény nevét, dokumentációját és szignatúráját.",
          "en": "`@wraps(fn)` copies the original name, docstring, and signature.",
          "zh": "`@wraps(fn)` 保留原函数名、文档字符串和签名。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "fn.__name__",
            "v": "\"ping\""
          }
        ],
        "out": [
          "[AUDIT] ping"
        ],
        "explain": {
          "hu": "A burkoló naplózza a hívást az eredeti függvény futtatása előtt.",
          "en": "The wrapper logs the invocation before delegating to `fn`.",
          "zh": "包装函数在调用原函数前记录审计日志。"
        }
      },
      {
        "line": 14,
        "state": [
          {
            "k": "result",
            "v": "\"pong\""
          }
        ],
        "out": [
          "[AUDIT] ping",
          "pong"
        ],
        "explain": {
          "hu": "Az eredeti visszatérési érték sértetlenül érkezik meg.",
          "en": "The original return value flows back unchanged.",
          "zh": "原函数返回值原封不动返回。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért kötelező a `@functools.wraps(fn)` dekorátorok írásakor?",
        "en": "Why should decorators always apply `@functools.wraps(fn)`?",
        "zh": "编写装饰器时为何应当始终使用 `@functools.wraps(fn)`？"
      },
      "opts": [
        {
          "hu": "Megőrzi az eredeti függvény nevét, docstringjét és típusmetaadatait",
          "en": "It preserves the wrapped function's name, docstring, and metadata",
          "zh": "保留被装饰函数的名称、文档字符串与元数据"
        },
        {
          "hu": "Gyorsítótárazza a visszatérési értékeket",
          "en": "It caches return values automatically",
          "zh": "自动缓存返回值"
        },
        {
          "hu": "Aszinkronná alakítja a függvényt",
          "en": "It converts sync functions to async",
          "zh": "将同步函数转为异步"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "MCP szerverek és FastAPI route-ok a függvény metaadataiból és docstringjéből építik fel a dokumentációt.",
        "en": "FastAPI and MCP frameworks inspect `__name__` and `__doc__` to register routes and tools.",
        "zh": "FastAPI 与 MCP 框架依赖函数名和 docstring 自动生成接口与工具描述。"
      }
    }
  },
  {
    "id": "py-17",
    "num": 17,
    "track": "typing",
    "tier": "free",
    "title": {
      "hu": "Tesztelés `pytest`-tel és fixture-ökkel",
      "en": "Testing with `pytest` & Fixtures",
      "zh": "使用 `pytest` 与 Fixture 编写测试"
    },
    "summary": {
      "hu": "Paraméterezett tesztek, tiszta `assert` és determinisztikus ellenőrzés.",
      "en": "Parametrized tests, plain `assert` diffs, and deterministic checks.",
      "zh": "参数化测试、直观的 `assert` 断言与确定性回归验证。"
    },
    "agenticNote": {
      "hu": "A `pytest -q` a Python ágensek elsődleges önjavító visszacsatolási jele.",
      "en": "`pytest -q` is the primary verification oracle for self-healing Python coding agents.",
      "zh": "`pytest -q` 是 Python 编程智能体进行自愈循环的核心验证器。"
    },
    "code": "import pytest\n\ndef warmest(vals: list[int | None]) -> int | None:\n    active = [v for v in vals if v is not None]\n    return max(active) if active else None\n\n@pytest.mark.parametrize(\"vals,exp\", [([0, -4, None], 0), ([None], None)])\ndef test_warmest(vals, exp):\n    assert warmest(vals) == exp",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "active",
            "v": "[0, -4]"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `warmest` csak a `None` elemeket szűri ki, a `0`-t megtartja.",
          "en": "`warmest` filters out only `None`, keeping valid `0`.",
          "zh": "`warmest` 仅过滤 `None`，完整保留 `0`。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "cases",
            "v": "2 parametrized cases"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `parametrize` egyetlen tesztfüggvénnyel több peremesetet is lefuttat.",
          "en": "`parametrize` runs multiple edge cases cleanly from one test function.",
          "zh": "`parametrize` 用一个测试函数覆盖多个边界用例。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "pytest",
            "v": "2 passed"
          }
        ],
        "out": [
          "2 passed in 0.01s"
        ],
        "explain": {
          "hu": "Mind a 0°C-os, mind a teljes kimaradásos teszt zöld!",
          "en": "Both the 0°C case and full-outage case pass!",
          "zh": "零度与全部离线两个边界测试全部通过！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Milyen előnye van a `@pytest.mark.parametrize` használatának?",
        "en": "What is the main advantage of `@pytest.mark.parametrize`?",
        "zh": "`@pytest.mark.parametrize` 的主要优势是什么？"
      },
      "opts": [
        {
          "hu": "Minden tesztesetet önállóként riportál, kódismétlés nélkül",
          "en": "Reports each input case independently without duplicating test code",
          "zh": "无需重复代码即可将每个输入作为独立用例执行并报告"
        },
        {
          "hu": "Kihagyja a hibás teszteket",
          "en": "Skips failing assertions",
          "zh": "自动跳过失败断言"
        },
        {
          "hu": "Kizárólag aszinkron kódhoz használható",
          "en": "Works only on async functions",
          "zh": "仅适用于异步函数"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Így egyetlen teszthibánál pontosan látszik, melyik bemeneti peremeset bukott el.",
        "en": "When one edge case fails, pytest reports the exact parameter tuple that failed.",
        "zh": "某个边界失败时，pytest 会精准指出对应的参数组合。"
      }
    }
  },
  {
    "id": "py-18",
    "num": 18,
    "track": "typing",
    "tier": "free",
    "title": {
      "hu": "`Enum`, `Literal` és diszkriminált uniók",
      "en": "`Enum`, `Literal` & Discriminated Unions",
      "zh": "`Enum`、`Literal` 与可辨识联合类型"
    },
    "summary": {
      "hu": "Érvénytelen állapotok kizárása zárt értékhalmazokkal.",
      "en": "Make illegal states unrepresentable with `StrEnum` and `Literal`.",
      "zh": "利用 `StrEnum` 与 `Literal` 让非法状态无法被表示。"
    },
    "agenticNote": {
      "hu": "A `Literal[\"read\", \"write\"]` korlátozás megakadályozza, hogy az LLM kitalált jogosultságneveket adjon meg.",
      "en": "`Literal[\"read\", \"write\"]` prevents LLMs from hallucinating invalid permission names.",
      "zh": "`Literal[\"read\", \"write\"]` 阻止模型幻觉出不存在的权限名称。"
    },
    "code": "from enum import StrEnum\nfrom typing import Literal\n\nclass AgentState(StrEnum):\n    PLANNING = \"planning\"\n    EXECUTING = \"executing\"\n    DONE = \"done\"\n\ndef transition(mode: Literal[\"fast\", \"safe\"], s: AgentState) -> str:\n    return f\"{mode}:{s.value}\"\n\nprint(transition(\"safe\", AgentState.EXECUTING))",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "StrEnum",
            "v": "AgentState (3 states)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `StrEnum` (Python 3.11+) egyszerre szigorú Enum és JSON-barát string.",
          "en": "`StrEnum` (Python 3.11+) is both a strict Enum and a JSON-friendly string.",
          "zh": "`StrEnum` 既是严格枚举又可直接序列化为 JSON 字符串。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "mode",
            "v": "\"safe\""
          },
          {
            "k": "s",
            "v": "AgentState.EXECUTING"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `Literal` csak a pontosan felsorolt stringeket engedi át `mypy`-on.",
          "en": "`Literal` restricts arguments to the exact allowed string values.",
          "zh": "`Literal` 将参数限定为明确列举的字面量。"
        }
      },
      {
        "line": 11,
        "state": [
          {
            "k": "out",
            "v": "\"safe:executing\""
          }
        ],
        "out": [
          "safe:executing"
        ],
        "explain": {
          "hu": "Tiszta, elgépelésbiztos állapotgép.",
          "en": "Clean, typo-proof state machine transitions.",
          "zh": "清晰且杜绝拼写错误的状态机。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért előnyös a `StrEnum` JSON API-kban a sima `Enum` helyett?",
        "en": "Why is `StrEnum` convenient in JSON APIs compared to plain `Enum`?",
        "zh": "在 JSON API 中为什么 `StrEnum` 比普通 `Enum` 更方便？"
      },
      "opts": [
        {
          "hu": "Közvetlenül stringként viselkedik és könnyen szerializálható",
          "en": "Members behave directly as strings and serialize cleanly",
          "zh": "枚举成员本身就是字符串，可直接序列化"
        },
        {
          "hu": "Több szálat indít",
          "en": "It spawns background threads",
          "zh": "自动开启多线程"
        },
        {
          "hu": "Elfogad tetszőleges nem definiált stringeket",
          "en": "It accepts arbitrary undefined strings",
          "zh": "接受任意未定义字符串"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `StrEnum` értékei stringek, így JSON-ba és naplókba konverzió nélkül írhatók.",
        "en": "`StrEnum` members are strings, making JSON payloads and logs seamless.",
        "zh": "`StrEnum` 成员直接兼容字符串，极大简化 JSON 与日志处理。"
      }
    }
  },
  {
    "id": "py-19",
    "num": 19,
    "track": "async",
    "tier": "free",
    "title": {
      "hu": "`asyncio` alapok és `async`/`await`",
      "en": "`asyncio` Fundamentals & `async`/`await`",
      "zh": "`asyncio` 基础与 `async`/`await`"
    },
    "summary": {
      "hu": "Nem-blokkoló I/O korutinokkal egyetlen eseményciklusban.",
      "en": "Non-blocking I/O coroutines running on a single event loop.",
      "zh": "在单事件循环中以协程执行非阻塞 I/O。"
    },
    "agenticNote": {
      "hu": "Soha ne hívj blokkoló `time.sleep()`-et vagy `requests.get()`-et `async def` belsejében — lefagyasztja az összes párhuzamos ágenst!",
      "en": "Never call blocking `time.sleep()` or `requests.get()` inside `async def`—it freezes every concurrent agent!",
      "zh": "切勿在 `async def` 中调用阻塞式的 `time.sleep()` 或 `requests.get()`，否则会冻结全部并发智能体！"
    },
    "code": "import asyncio\n\nasync def fetch_sensor(name: str, delay: float) -> str:\n    await asyncio.sleep(delay)\n    return f\"{name}:ok\"\n\nasync def main() -> None:\n    res = await fetch_sensor(\"Park\", 0.05)\n    print(res)\n\nasyncio.run(main())",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "coro",
            "v": "fetch_sensor"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `async def` korutint definiál, amely `await` pontokon átadja a vezérlést.",
          "en": "`async def` defines a coroutine that yields control at `await` points.",
          "zh": "`async def` 定义协程，在 `await` 处让出控制权。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "event_loop",
            "v": "non-blocking wait 50ms"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `asyncio.sleep` nem blokkolja az eseményciklust, így más feladatok futhatnak közben.",
          "en": "`asyncio.sleep` yields to the event loop so sibling tasks make progress.",
          "zh": "`asyncio.sleep` 不会阻塞事件循环，其他任务可并行推进。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "res",
            "v": "\"Park:ok\""
          }
        ],
        "out": [
          "Park:ok"
        ],
        "explain": {
          "hu": "Az `asyncio.run(main())` elindítja, majd tisztán lezárja az eseményciklust.",
          "en": "`asyncio.run(main())` creates, runs, and cleanly closes the event loop.",
          "zh": "`asyncio.run(main())` 负责启动并安全关闭事件循环。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi történik, ha `time.sleep(5)`-öt hívsz egy `async def` függvényben?",
        "en": "What happens if you call `time.sleep(5)` inside an `async def` coroutine?",
        "zh": "如果在 `async def` 协程中调用 `time.sleep(5)` 会发生什么？"
      },
      "opts": [
        {
          "hu": "Csak az adott korutin alszik",
          "en": "Only that single coroutine sleeps",
          "zh": "仅当前协程休眠"
        },
        {
          "hu": "A teljes `asyncio` eseményciklus lefagy 5 másodpercre",
          "en": "The entire `asyncio` event loop freezes for 5 seconds",
          "zh": "整个 `asyncio` 事件循环被阻塞 5 秒"
        },
        {
          "hu": "Automatikusan `asyncio.sleep`-re cserélődik",
          "en": "Python auto-converts it to `asyncio.sleep`",
          "zh": "Python 自动转为 `asyncio.sleep`"
        }
      ],
      "ans": 1,
      "exp": {
        "hu": "A szinkron `time.sleep` blokkolja az OS szálat. Használj `await asyncio.sleep()`-et vagy `asyncio.to_thread()`-et.",
        "en": "Synchronous `time.sleep` blocks the event-loop thread. Use `await asyncio.sleep()` or `asyncio.to_thread()`.",
        "zh": "同步 `time.sleep` 会卡死事件循环线程，应改用 `await asyncio.sleep()`。"
      }
    }
  },
  {
    "id": "py-20",
    "num": 20,
    "track": "async",
    "tier": "free",
    "title": {
      "hu": "Strukturált konkurencia: `asyncio.TaskGroup`",
      "en": "Structured Concurrency with `TaskGroup`",
      "zh": "结构化并发：`asyncio.TaskGroup`"
    },
    "summary": {
      "hu": "Párhuzamos feladatok biztonságos leállítással és `asyncio.timeout()`-tal.",
      "en": "Parallel tasks with automatic cancellation and `asyncio.timeout()` budgets.",
      "zh": "带自动取消传播与 `asyncio.timeout()` 超时预算的并发任务组。"
    },
    "agenticNote": {
      "hu": "A `TaskGroup` + `asyncio.timeout(10)` biztosítja, hogy ne maradjanak árva LLM-hívások hiba vagy időtúllépés esetén.",
      "en": "`TaskGroup` + `asyncio.timeout(10)` guarantees zero leaked LLM calls on failure or timeout.",
      "zh": "`TaskGroup` 配合 `asyncio.timeout(10)` 确保出错或超时时不会泄漏孤儿 LLM 请求。"
    },
    "code": "import asyncio\n\nasync def check(site: str) -> str:\n    await asyncio.sleep(0.02)\n    return f\"{site}:200\"\n\nasync def main() -> None:\n    async with asyncio.timeout(2.0):\n        async with asyncio.TaskGroup() as tg:\n            t1 = tg.create_task(check(\"docs\"))\n            t2 = tg.create_task(check(\"api\"))\n    print(t1.result(), t2.result())\n\nasyncio.run(main())",
    "steps": [
      {
        "line": 7,
        "state": [
          {
            "k": "budget",
            "v": "2.0s timeout"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `asyncio.timeout(2.0)` felső időkorlátot szab az egész csoportnak.",
          "en": "`asyncio.timeout(2.0)` enforces an upper wall-clock budget for the whole group.",
          "zh": "`asyncio.timeout(2.0)` 为整个任务组设定总超时上限。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "t1, t2",
            "v": "running concurrently"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A két `create_task` párhuzamosan indul; ha bármelyik hibázik, a `TaskGroup` leállítja a másikat.",
          "en": "Both tasks run concurrently; if either fails, `TaskGroup` cancels the sibling cleanly.",
          "zh": "两个任务并发启动，任一失败时 `TaskGroup` 会自动取消其余任务。"
        }
      },
      {
        "line": 11,
        "state": [
          {
            "k": "results",
            "v": "docs:200, api:200"
          }
        ],
        "out": [
          "docs:200 api:200"
        ],
        "explain": {
          "hu": "A `with` blokkból kilépve biztosan mindkét task elkészült.",
          "en": "Exiting the `async with` guarantees both tasks have finished.",
          "zh": "退出 `async with` 块时确保所有子任务均已完成。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi történik `asyncio.TaskGroup`-ban, ha az egyik feladat kivételt dob?",
        "en": "In `asyncio.TaskGroup`, what happens if one task raises an exception?",
        "zh": "在 `asyncio.TaskGroup` 中，若某个子任务抛出异常会怎样？"
      },
      "opts": [
        {
          "hu": "A többi feladat örökre háttérben fut tovább",
          "en": "Sibling tasks keep running forever in the background",
          "zh": "其他子任务继续在后台无限运行"
        },
        {
          "hu": "A csoport automatikusan leállítja a többi feladatot és `ExceptionGroup`-ot dob",
          "en": "The group cancels remaining tasks and raises an `ExceptionGroup`",
          "zh": "任务组自动取消其余任务并抛出 `ExceptionGroup`"
        },
        {
          "hu": "Csendben `None`-t ad vissza",
          "en": "Silently returns `None`",
          "zh": "静默返回 `None`"
        }
      ],
      "ans": 1,
      "exp": {
        "hu": "Ez a strukturált konkurencia lényege: nincs elszabadult háttér-task.",
        "en": "That is the core guarantee of structured concurrency: no orphaned background tasks.",
        "zh": "这正是结构化并发的核心价值：杜绝失控的孤儿后台任务。"
      }
    }
  },
  {
    "id": "py-21",
    "num": 21,
    "track": "async",
    "tier": "free",
    "title": {
      "hu": "Aszinkron sorok (`asyncio.Queue`) és szemaforok",
      "en": "Async Queues & Semaphore Rate Limits",
      "zh": "异步队列与信号量限流"
    },
    "summary": {
      "hu": "Termelő-fogyasztó minták és párhuzamossági korlátok API-khoz.",
      "en": "Producer-consumer pipelines and bounded concurrency with `asyncio.Semaphore`.",
      "zh": "使用 `asyncio.Semaphore` 控制并发上限，避免触发 API 速率限制。"
    },
    "agenticNote": {
      "hu": "Mindig korlátozd a párhuzamos embedding- vagy LLM-hívásokat `Semaphore(4)`-gyel a 429-es rate-limit elkerülésére.",
      "en": "Always cap concurrent embedding or LLM requests with `Semaphore(4)` to avoid HTTP 429 errors.",
      "zh": "务必用 `Semaphore(4)` 限制并发向量化或模型请求，防止触发 429 限流。"
    },
    "code": "import asyncio\n\nsem = asyncio.Semaphore(2)\n\nasync def embed(doc_id: int) -> str:\n    async with sem:\n        await asyncio.sleep(0.01)\n        return f\"vec:{doc_id}\"\n\nasync def main() -> None:\n    out = await asyncio.gather(*(embed(i) for i in range(4)))\n    print(out)\n\nasyncio.run(main())",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "Semaphore",
            "v": "max_concurrent = 2"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A szemafor egyszerre legfeljebb 2 korutint enged be az `async with sem:` blokkba.",
          "en": "The semaphore allows at most 2 coroutines inside `async with sem:` at once.",
          "zh": "信号量最多同时允许 2 个协程进入临界区。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "in_flight",
            "v": "2 of 4"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A 3. és 4. feladat várakozik, amíg egy slot felszabadul.",
          "en": "Tasks 3 and 4 wait until a slot releases.",
          "zh": "第 3、4 个任务等待槽位释放后再执行。"
        }
      },
      {
        "line": 11,
        "state": [
          {
            "k": "done",
            "v": "4 vectors"
          }
        ],
        "out": [
          "['vec:0', 'vec:1', 'vec:2', 'vec:3']"
        ],
        "explain": {
          "hu": "Mind a 4 eredmény megőrzött sorrendben tér vissza.",
          "en": "All 4 embeddings complete in preserved input order.",
          "zh": "全部 4 个结果按原顺序返回。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mire való az `asyncio.Semaphore(5)` egy AI ágensben?",
        "en": "What is `asyncio.Semaphore(5)` used for in an AI agent?",
        "zh": "在 AI 智能体中使用 `asyncio.Semaphore(5)` 的目的是什么？"
      },
      "opts": [
        {
          "hu": "Legfeljebb 5 egyidejű API-hívást engedélyez egyszerre",
          "en": "Limits concurrent in-flight API calls to at most 5",
          "zh": "将并发 API 调用数量限制在最多 5 个"
        },
        {
          "hu": "5 másodpercenként újraindítja a szervert",
          "en": "Restarts the server every 5 seconds",
          "zh": "每 5 秒重启服务"
        },
        {
          "hu": "5 GB memóriát foglal le előre",
          "en": "Pre-allocates 5 GB of RAM",
          "zh": "预先分配 5 GB 内存"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A szemafor megvédi a külső API-kat és a saját token-keretedet a túlterheléstől.",
        "en": "Semaphores protect upstream APIs and token budgets from burst overload.",
        "zh": "信号量可保护上游 API 与预算不被突发并发击穿。"
      }
    }
  },
  {
    "id": "py-22",
    "num": 22,
    "track": "async",
    "tier": "free",
    "title": {
      "hu": "Python 3.13 Free-Threaded (No-GIL) és `ProcessPool`",
      "en": "Python 3.13 Free-Threading & CPU Pools",
      "zh": "Python 3.13 无 GIL 实验特性与进程池"
    },
    "summary": {
      "hu": "CPU-igényes feladatok párhuzamosítása `ProcessPoolExecutor`-ral és a 3.13-as szabad szálkezelés.",
      "en": "Scaling CPU-bound Python with `ProcessPoolExecutor` and Python 3.13 free-threading.",
      "zh": "利用进程池与 Python 3.13 Free-Threaded 模式突破 CPU 密集计算瓶颈。"
    },
    "agenticNote": {
      "hu": "Nehéz AST-elemzés vagy helyi koszinusz-hasonlóság számításakor használd a `ProcessPoolExecutor`-t vagy `asyncio.to_thread`-et.",
      "en": "Offload heavy AST scans or local cosine scoring to a worker pool so the MCP loop stays responsive.",
      "zh": "将繁重的 AST 扫描或本地向量计算卸载到工作池，保持 MCP 事件循环流畅响应。"
    },
    "code": "from concurrent.futures import ThreadPoolExecutor\nimport sys\n\ndef square(n: int) -> int:\n    return n * n\n\nwith ThreadPoolExecutor(max_workers=2) as pool:\n    nums = list(pool.map(square, [2, 3, 4]))\nprint(\"gil_enabled=\", sys._is_gil_enabled(), \"nums=\", nums)",
    "steps": [
      {
        "line": 6,
        "state": [
          {
            "k": "pool",
            "v": "2 worker threads"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `with` blokk automatikusan megvárja és lezárja a munkaszálakat.",
          "en": "The context manager cleanly joins and shuts down worker threads.",
          "zh": "上下文管理器自动等待并回收工作线程。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "nums",
            "v": "[4, 9, 16]"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `pool.map` megőrzi a bemeneti sorrendet a visszatéréskor.",
          "en": "`pool.map` preserves input ordering in its output.",
          "zh": "`pool.map` 保持输出顺序与输入一致。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "py3.13",
            "v": "sys._is_gil_enabled()"
          }
        ],
        "out": [
          "gil_enabled= True nums= [4, 9, 16]"
        ],
        "explain": {
          "hu": "Python 3.13-ban a `python3.13t` bináris már GIL nélkül (`False`) is futtatható!",
          "en": "In Python 3.13, the `python3.13t` build lets you run with GIL disabled (`False`)!",
          "zh": "在 Python 3.13 的 `python3.13t` 构建中可关闭 GIL 实现真正的多核线程并行！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik beépített függvénnyel ellenőrizheted Python 3.13-ban, hogy aktív-e a GIL?",
        "en": "Which built-in helper checks whether the GIL is active in Python 3.13?",
        "zh": "Python 3.13 中如何检查 GIL 是否启用？"
      },
      "opts": [
        {
          "hu": "`sys._is_gil_enabled()`",
          "en": "`sys._is_gil_enabled()`",
          "zh": "`sys._is_gil_enabled()`"
        },
        {
          "hu": "`os.gil_status()`",
          "en": "`os.gil_status()`",
          "zh": "`os.gil_status()`"
        },
        {
          "hu": "`math.isgil()`",
          "en": "`math.isgil()`",
          "zh": "`math.isgil()`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A Python 3.13 PEP 703 bevezette a `sys._is_gil_enabled()` lekérdezést a free-threaded futásokhoz.",
        "en": "PEP 703 in Python 3.13 introduced `sys._is_gil_enabled()` for free-threaded inspection.",
        "zh": "Python 3.13 的 PEP 703 引入了 `sys._is_gil_enabled()` 用于检测无 GIL 运行状态。"
      }
    }
  },
  {
    "id": "py-23",
    "num": 23,
    "track": "async",
    "tier": "free",
    "title": {
      "hu": "Modern csomagkezelés: `uv` és `pyproject.toml`",
      "en": "Modern Packaging: `uv` & `pyproject.toml`",
      "zh": "现代包管理：`uv` 与 `pyproject.toml`"
    },
    "summary": {
      "hu": "Reprodukálható virtuális környezetek, lockfájlok és ezredmásodperces függőség-telepítés.",
      "en": "Reproducible virtual environments, lockfiles, and millisecond installs with `uv`.",
      "zh": "使用 `uv` 与锁文件实现毫秒级依赖安装与可复现环境。"
    },
    "agenticNote": {
      "hu": "Az ágensek a `uv run pytest` paranccsal garantáltan a projekt izolált környezetében futtatnak parancsokat.",
      "en": "Agents running `uv run pytest` guarantee isolated, lockfile-pinned execution without polluting global Python.",
      "zh": "智能体使用 `uv run pytest` 可确保在锁定的隔离环境中执行，绝不污染全局环境。"
    },
    "code": "import tomllib\n\nMANIFEST = '''\n[project]\nname = \"weather-agent\"\nrequires-python = \">=3.13\"\ndependencies = [\"pydantic>=2.10\", \"httpx>=0.28\"]\n'''\ndata = tomllib.loads(MANIFEST)\nprint(data[\"project\"][\"name\"], data[\"project\"][\"dependencies\"])",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "tomllib",
            "v": "stdlib TOML parser"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `tomllib` Python 3.11 óta a standard könyvtár része — külső csomag nélkül olvassa a `pyproject.toml`-t.",
          "en": "`tomllib` is built into the stdlib since Python 3.11 for zero-dependency TOML parsing.",
          "zh": "自 Python 3.11 起标准库内置 `tomllib`，无需第三方依赖即可解析 TOML。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "name",
            "v": "\"weather-agent\""
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `pyproject.toml` egyetlen helyen deklarálja a függőségeket, `ruff` és `mypy` szabályokat.",
          "en": "`pyproject.toml` unifies dependencies, `ruff`, and `mypy` rules in one file.",
          "zh": "`pyproject.toml` 统一管理依赖、`ruff` 和 `mypy` 配置。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "deps",
            "v": "2 packages"
          }
        ],
        "out": [
          "weather-agent ['pydantic>=2.10', 'httpx>=0.28']"
        ],
        "explain": {
          "hu": "A `uv lock` ebből determinisztikus `uv.lock` fájlt készít.",
          "en": "`uv lock` resolves this manifest into a deterministic `uv.lock`.",
          "zh": "`uv lock` 据此生成跨平台确定性的 `uv.lock`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért részesítik előnyben a modern Python csapatok és ágensek a `pyproject.toml` + `uv.lock` párost?",
        "en": "Why do modern Python teams and agents prefer `pyproject.toml` + `uv.lock`?",
        "zh": "为什么现代 Python 团队和智能体偏好 `pyproject.toml` + `uv.lock`？"
      },
      "opts": [
        {
          "hu": "Determinisztikus, gyorsan reprodukálható környezetet biztosít minden gépen",
          "en": "Provides fast, deterministic, reproducible environments everywhere",
          "zh": "在任意机器上提供极速、确定、可复现的依赖环境"
        },
        {
          "hu": "Csak Windows-on működik",
          "en": "Works exclusively on Windows",
          "zh": "仅限 Windows 使用"
        },
        {
          "hu": "Kiváltja a Git verziókezelést",
          "en": "Replaces Git version control",
          "zh": "替代 Git 版本控制"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A zárolt verziók megakadályozzák a 'nálam működik' hibákat CI-ben és ágens sandboxokban.",
        "en": "Pinned lockfiles eliminate 'works on my machine' drift in CI and agent sandboxes.",
        "zh": "锁定依赖版本彻底消除 CI 与智能体沙箱中的环境漂移。"
      }
    }
  },
  {
    "id": "py-24",
    "num": 24,
    "track": "async",
    "tier": "free",
    "title": {
      "hu": "Kódminőség: `ruff` és `mypy` kapuk",
      "en": "Code Quality Gates: `ruff` & `mypy`",
      "zh": "代码质量门禁：`ruff` 与 `mypy`"
    },
    "summary": {
      "hu": "Villámgyors lintelés, formázás és szigorú típusellenőrzés egyetlen parancsban.",
      "en": "Blazing-fast linting, formatting, and strict type checking in one CI gate.",
      "zh": "一条命令完成极速 Lint、格式化与严格静态类型门禁。"
    },
    "agenticNote": {
      "hu": "Írd be az `AGENTS.md`-be: `ruff check . && mypy . && pytest` — ez a 3 lépéses kapu minden hibás ágens-módosítást megállít.",
      "en": "Put `ruff check . && mypy . && pytest` in `AGENTS.md`—this 3-stage gate catches regressions before merge.",
      "zh": "将 `ruff check . && mypy . && pytest` 写入 `AGENTS.md`，三道门禁在合并前拦截回归。"
    },
    "code": "import subprocess\n\ndef run_gate(cmd: list[str]) -> bool:\n    # Safe list args (never shell=True!)\n    proc = subprocess.run(cmd, capture_output=True, text=True, check=False)\n    return proc.returncode == 0\n\nprint(\"Gate ready:\", [\"ruff\", \"check\", \".\"])",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "cmd",
            "v": "list[str] (no shell)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A parancsot mindig string-listaként add át `subprocess.run`-nak, soha ne `shell=True`-val!",
          "en": "Always pass command args as a list to `subprocess.run`, never `shell=True`!",
          "zh": "务必以字符串列表传参给 `subprocess.run`，切忌 `shell=True`！"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "capture_output",
            "v": "True"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az elkapott `stdout`/`stderr` visszatáplálható az önjavító ágensnek.",
          "en": "Captured `stdout`/`stderr` feeds straight back into a self-healing agent loop.",
          "zh": "捕获的标准输出与错误可直接回传给自愈智能体进行修复。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "status",
            "v": "ready"
          }
        ],
        "out": [
          "Gate ready: ['ruff', 'check', '.']"
        ],
        "explain": {
          "hu": "Biztonságos, parancs-injekciótól védett ellenőrző kapu.",
          "en": "Safe verification gate immune to shell injection.",
          "zh": "免疫命令注入的安全校验门禁。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért veszélyes a `shell=True` használata `subprocess.run`-ban, ha LLM generálja az argumentumot?",
        "en": "Why is `shell=True` dangerous in `subprocess.run` when an LLM supplies arguments?",
        "zh": "当参数来自 LLM 时，`subprocess.run(..., shell=True)` 为何极其危险？"
      },
      "opts": [
        {
          "hu": "Shell command injection (pl. `; rm -rf /`) támadást tesz lehetővé",
          "en": "It enables shell command injection (e.g., `; rm -rf /`)",
          "zh": "会引发 Shell 命令注入漏洞（如 `; rm -rf /`）"
        },
        {
          "hu": "Nem ad vissza kilépési kódot",
          "en": "It cannot return an exit code",
          "zh": "无法返回退出码"
        },
        {
          "hu": "Csak Python 2-ben létezik",
          "en": "It only exists in Python 2",
          "zh": "仅存在于 Python 2"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A lista-argumentumú hívás (`shell=False`) közvetlenül az `execve`-t hívja meg, így a metakarakterek ártalmatlanok.",
        "en": "Argument lists with `shell=False` bypass the shell completely so metacharacters cannot execute.",
        "zh": "`shell=False` 配合参数列表直接执行目标程序，元字符不会被 Shell 解析。"
      }
    }
  },
  {
    "id": "py-25",
    "num": 25,
    "track": "async",
    "tier": "free",
    "title": {
      "hu": "Strukturált naplózás (`logging`) és nyomkövetés",
      "en": "Structured Logging & Trace IDs",
      "zh": "结构化日志与链路追踪 ID"
    },
    "summary": {
      "hu": "JSON-naplók korrelációs azonosítóval produkciós hibakereséshez.",
      "en": "JSON logs with correlation IDs for production debugging and observability.",
      "zh": "带有链路关联 ID 的 JSON 结构化日志，助力生产排障。"
    },
    "agenticNote": {
      "hu": "Minden MCP szerver a `stderr`-re naplózzon, mert a `stdout` kizárólag a JSON-RPC protokoll üzeneteié!",
      "en": "MCP stdio servers MUST log to `stderr` only—`stdout` is strictly reserved for JSON-RPC frames!",
      "zh": "MCP stdio 服务器必须仅向 `stderr` 输出日志，`stdout` 专用于 JSON-RPC 协议帧！"
    },
    "code": "import json, sys\n\ndef log_event(trace_id: str, event: str, **fields: object) -> None:\n    payload = {\"trace_id\": trace_id, \"event\": event, **fields}\n    print(json.dumps(payload), file=sys.stderr)\n\nlog_event(\"tr-901\", \"tool_call\", tool=\"weather\", ms=18)",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "trace_id",
            "v": "\"tr-901\""
          },
          {
            "k": "ms",
            "v": "18"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A strukturált mezők géppel kereshetők Grafana/Datadog vagy ágens-elemző számára.",
          "en": "Structured fields are machine-queryable in observability stacks and agent analyzers.",
          "zh": "结构化字段便于监控平台与排障智能体直接检索。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "stream",
            "v": "sys.stderr"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `file=sys.stderr` tisztán tartja a `stdout` csatornát.",
          "en": "`file=sys.stderr` keeps `stdout` completely clean for protocol output.",
          "zh": "`file=sys.stderr` 保证 `stdout` 协议通道不受污染。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "logged",
            "v": "JSON line"
          }
        ],
        "out": [
          "{\"trace_id\": \"tr-901\", \"event\": \"tool_call\", \"tool\": \"weather\", \"ms\": 18}"
        ],
        "explain": {
          "hu": "Egyetlen egysoros JSON-esemény rögzíti a teljes hívási kontextust.",
          "en": "One compact JSON line captures the entire tool invocation.",
          "zh": "单行 JSON 日志完整记录工具调用上下文。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik kimenetre kell naplóznia egy stdio-alapú Python MCP szervernek?",
        "en": "Which stream must a stdio-based Python MCP server write logs to?",
        "zh": "基于 stdio 的 Python MCP 服务器必须将日志写入哪个流？"
      },
      "opts": [
        {
          "hu": "`sys.stdout`",
          "en": "`sys.stdout`",
          "zh": "`sys.stdout`"
        },
        {
          "hu": "`sys.stderr`",
          "en": "`sys.stderr`",
          "zh": "`sys.stderr`"
        },
        {
          "hu": "`sys.stdin`",
          "en": "`sys.stdin`",
          "zh": "`sys.stdin`"
        }
      ],
      "ans": 1,
      "exp": {
        "hu": "A `stdout` a klienssel való JSON-RPC kommunikáció csatornája; bármilyen extra `print()` megtöri a protokollt.",
        "en": "`stdout` carries JSON-RPC frames; stray `print()` calls corrupt the MCP transport.",
        "zh": "`stdout` 承载 JSON-RPC 帧，任何多余的 `print()` 都会破坏 MCP 通信。"
      }
    }
  },
  {
    "id": "py-26",
    "num": 26,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "CLI eszközök `argparse` és `Typer` használatával",
      "en": "CLI Tools with `argparse` & Typer",
      "zh": "使用 `argparse` 与 Typer 构建 CLI 工具"
    },
    "summary": {
      "hu": "Típusos parancssori kapcsolók és súgógenerálás automatizáláshoz.",
      "en": "Typed command-line flags, exit codes, and auto-generated help text.",
      "zh": "强类型命令行参数、标准退出码与自动帮助文档。"
    },
    "agenticNote": {
      "hu": "A `--json` kimeneti kapcsolóval ellátott Python CLI eszközöket az ágensek 100%-os pontossággal tudják feldolgozni.",
      "en": "Adding a `--json` flag to Python CLIs lets coding agents parse output with 100% precision.",
      "zh": "为 Python CLI 增加 `--json` 输出选项可让编程智能体零误差解析结果。"
    },
    "code": "import argparse, json\n\nparser = argparse.ArgumentParser(prog=\"audit\")\nparser.add_argument(\"--city\", default=\"Budapest\")\nparser.add_argument(\"--json\", action=\"store_true\")\nargs = parser.parse_args([\"--city\", \"Szeged\", \"--json\"])\nprint(json.dumps({\"city\": args.city}) if args.json else args.city)",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "prog",
            "v": "\"audit\""
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `ArgumentParser` automatikusan generál `--help` súgót és hibaüzeneteket.",
          "en": "`ArgumentParser` auto-generates `--help` docs and validation errors.",
          "zh": "`ArgumentParser` 自动生成 `--help` 文档与参数校验报错。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "args.city",
            "v": "\"Szeged\""
          },
          {
            "k": "args.json",
            "v": "True"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Explicit listát adva a `parse_args()`-nak unit tesztekben is könnyedén tesztelhető a CLI.",
          "en": "Passing an explicit list to `parse_args()` makes CLI parsing trivial to unit-test.",
          "zh": "向 `parse_args()` 传入测试列表即可轻松编写单元测试。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "format",
            "v": "JSON"
          }
        ],
        "out": [
          "{\"city\": \"Szeged\"}"
        ],
        "explain": {
          "hu": "Gépbarát JSON kimenet csővezetékekhez és ágensekhez.",
          "en": "Machine-readable JSON output ready for pipelines and agents.",
          "zh": "面向管道与智能体的机器可读 JSON 输出。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes `--json` kapcsolót adni minden belső CLI eszközhöz?",
        "en": "Why is adding a `--json` output flag valuable for developer CLIs?",
        "zh": "为什么建议为内部 CLI 工具提供 `--json` 选项？"
      },
      "opts": [
        {
          "hu": "Szkriptek és AI ágensek stabilan, regex-tákolás nélkül tudják feldolgozni",
          "en": "Scripts and AI agents can parse structured output reliably without brittle regexes",
          "zh": "脚本与 AI 智能体无需脆弱正则即可稳定解析结果"
        },
        {
          "hu": "Gyorsítja a hálózati kártyát",
          "en": "Speeds up network cards",
          "zh": "加快网卡传输速度"
        },
        {
          "hu": "Kikapcsolja a hibakezelést",
          "en": "Disables error handling",
          "zh": "关闭错误处理"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A strukturált JSON kimenet elkerüli a táblázat-formázás miatti töréseket automatizáláskor.",
        "en": "Structured JSON avoids fragile text scraping when tools compose in CI or agent loops.",
        "zh": "结构化 JSON 避免自动化集成因排版变化而崩溃。"
      }
    }
  },
  {
    "id": "py-27",
    "num": 27,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Környezeti változók és titkok (`pydantic-settings`)",
      "en": "Environment Config & Secrets Safety",
      "zh": "环境配置与密钥安全管理"
    },
    "summary": {
      "hu": "API-kulcsok biztonságos betöltése `SecretStr`-rel, naplózási szivárgás nélkül.",
      "en": "Load API keys cleanly via environment variables and `SecretStr` masking.",
      "zh": "通过环境变量与 `SecretStr` 掩码安全加载 API 密钥，防止日志泄漏。"
    },
    "agenticNote": {
      "hu": "A `SecretStr` gondoskodik róla, hogy a `print(settings)` csak `**********`-ot mutasson, sose a valódi API-kulcsot!",
      "en": "`SecretStr` ensures `print(settings)` displays `**********` instead of leaking your API key into agent logs!",
      "zh": "`SecretStr` 确保 `print(settings)` 仅输出 `**********`，绝不将密钥泄漏到智能体日志！"
    },
    "code": "from pydantic import BaseModel, SecretStr\n\nclass Settings(BaseModel):\n    api_key: SecretStr\n    model: str = \"gemini-2.5-flash\"\n\ncfg = Settings(api_key=SecretStr(\"sk-demo-secret-999\"))\nprint(\"Safe repr:\", cfg.api_key)\nprint(\"Length:\", len(cfg.api_key.get_secret_value()))",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "api_key",
            "v": "SecretStr"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `SecretStr` elfedi a titkot reprezentációban és JSON exportban is.",
          "en": "`SecretStr` masks secrets in both `repr()` and default serialization.",
          "zh": "`SecretStr` 在打印与默认序列化时自动掩码敏感信息。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "repr",
            "v": "**********"
          }
        ],
        "out": [
          "Safe repr: **********"
        ],
        "explain": {
          "hu": "Véletlen `print()` vagy hibajelentés sem fedi fel a kulcsot.",
          "en": "Accidental logs or crash dumps never expose the raw secret.",
          "zh": "即使误打印或异常堆栈也不会暴露明文密钥。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "len",
            "v": "18"
          }
        ],
        "out": [
          "Safe repr: **********",
          "Length: 18"
        ],
        "explain": {
          "hu": "A valódi érték csak explicit `.get_secret_value()` hívással kérhető le a HTTP fejlécbe.",
          "en": "Only an explicit `.get_secret_value()` reveals the key when building the auth header.",
          "zh": "仅在构造鉴权请求头时显式调用 `.get_secret_value()`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit ír ki a `print(cfg.api_key)` egy Pydantic `SecretStr` mezőnél?",
        "en": "What does `print(cfg.api_key)` display for a Pydantic `SecretStr` field?",
        "zh": "对 Pydantic 的 `SecretStr` 字段执行 `print()` 会输出什么？"
      },
      "opts": [
        {
          "hu": "A teljes nyers API-kulcsot",
          "en": "The full raw API key",
          "zh": "完整的原始 API 密钥"
        },
        {
          "hu": "Maszkolt `**********` értéket",
          "en": "A masked `**********` placeholder",
          "zh": "掩码后的 `**********`"
        },
        {
          "hu": "Üres stringet",
          "en": "An empty string",
          "zh": "空字符串"
        }
      ],
      "ans": 1,
      "exp": {
        "hu": "A maszkolás megvédi a terminál- és CI-naplókat a titkok kiszivárgásától.",
        "en": "Automatic masking protects terminal logs, traces, and CI outputs from secret leaks.",
        "zh": "自动掩码可有效防止终端、链路追踪与 CI 日志泄漏密钥。"
      }
    }
  }
];
