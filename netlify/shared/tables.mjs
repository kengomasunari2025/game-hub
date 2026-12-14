// ゲームハブ（game-hub）のテーブル定義【第3版】（詳細設計書 第3版 4章・supabase/schema.sql と同じ内容）
// API（入力チェック・テーブル名の確認）と画面（変換・差分）の両方が読み込む。
export const APP_ID = 'game-hub';

export const TABLES = [
  {
    "table": "game_hub_rpg_hero",
    "label": "RPGのセーブデータ",
    "key": "rpg-hero",
    "kind": "single",
    "pk": [],
    "order": null,
    "columns": [
      {
        "name": "lv",
        "field": "lv",
        "type": "integer",
        "nullable": false,
        "default": 0
      },
      {
        "name": "hp",
        "field": "hp",
        "type": "integer",
        "nullable": false,
        "default": 0
      },
      {
        "name": "max_hp",
        "field": "maxHp",
        "type": "integer",
        "nullable": false,
        "default": 0
      },
      {
        "name": "mp",
        "field": "mp",
        "type": "integer",
        "nullable": false,
        "default": 0
      },
      {
        "name": "max_mp",
        "field": "maxMp",
        "type": "integer",
        "nullable": false,
        "default": 0
      },
      {
        "name": "atk",
        "field": "atk",
        "type": "integer",
        "nullable": false,
        "default": 0
      },
      {
        "name": "def",
        "field": "def",
        "type": "integer",
        "nullable": false,
        "default": 0
      },
      {
        "name": "exp",
        "field": "exp",
        "type": "integer",
        "nullable": false,
        "default": 0
      },
      {
        "name": "gold",
        "field": "gold",
        "type": "integer",
        "nullable": false,
        "default": 0
      },
      {
        "name": "potions",
        "field": "potions",
        "type": "integer",
        "nullable": false,
        "default": 0
      },
      {
        "name": "weapon",
        "field": "weapon",
        "type": "integer",
        "nullable": false,
        "default": 0
      }
    ]
  },
  {
    "table": "game_hub_sim_teams",
    "label": "野球シミュレーションのチーム",
    "key": "sim-teams",
    "kind": "seq",
    "pk": [
      "sort_order"
    ],
    "order": "sort_order",
    "columns": [
      {
        "name": "sort_order",
        "field": null,
        "type": "integer",
        "nullable": false,
        "default": 0,
        "min": 0
      },
      {
        "name": "name",
        "field": "name",
        "type": "text",
        "nullable": false,
        "default": ""
      },
      {
        "name": "bat",
        "field": "bat",
        "type": "integer",
        "nullable": false,
        "default": 0
      },
      {
        "name": "pitch",
        "field": "pitch",
        "type": "integer",
        "nullable": false,
        "default": 0
      }
    ]
  },
  {
    "table": "game_hub_sim_history",
    "label": "野球シミュレーションの最近の試合",
    "key": "sim-history",
    "kind": "seq",
    "pk": [
      "sort_order"
    ],
    "order": "sort_order",
    "columns": [
      {
        "name": "sort_order",
        "field": null,
        "type": "integer",
        "nullable": false,
        "default": 0,
        "min": 0
      },
      {
        "name": "at",
        "field": "at",
        "type": "text",
        "nullable": false,
        "default": ""
      },
      {
        "name": "a",
        "field": "a",
        "type": "text",
        "nullable": false,
        "default": ""
      },
      {
        "name": "b",
        "field": "b",
        "type": "text",
        "nullable": false,
        "default": ""
      },
      {
        "name": "ra",
        "field": "ra",
        "type": "integer",
        "nullable": false,
        "default": 0
      },
      {
        "name": "rb",
        "field": "rb",
        "type": "integer",
        "nullable": false,
        "default": 0
      }
    ]
  },
  {
    "table": "game_hub_lottery_history",
    "label": "抽選の履歴",
    "key": "lottery-history",
    "kind": "seq",
    "pk": [
      "sort_order"
    ],
    "order": "sort_order",
    "columns": [
      {
        "name": "sort_order",
        "field": null,
        "type": "integer",
        "nullable": false,
        "default": 0,
        "min": 0
      },
      {
        "name": "at",
        "field": "at",
        "type": "text",
        "nullable": false,
        "default": ""
      },
      {
        "name": "mode",
        "field": "mode",
        "type": "text",
        "nullable": false,
        "enum": [
          "one",
          "many",
          "group"
        ]
      },
      {
        "name": "result",
        "field": "result",
        "type": "jsonb_array",
        "nullable": false,
        "default": []
      }
    ]
  },
  {
    "table": "game_hub_lottery_won",
    "label": "抽選で当選済みの候補",
    "key": "lottery-won",
    "kind": "seq",
    "pk": [
      "sort_order"
    ],
    "order": "sort_order",
    "columns": [
      {
        "name": "sort_order",
        "field": null,
        "type": "integer",
        "nullable": false,
        "default": 0,
        "min": 0
      },
      {
        "name": "item",
        "field": "*",
        "type": "text",
        "nullable": false,
        "default": ""
      }
    ]
  },
  {
    "table": "game_hub_settings",
    "label": "設定・画面の状態",
    "key": null,
    "keys": [
      "othello-mode",
      "othello-record",
      "dodge-best",
      "bj-chips",
      "bj-stats",
      "puzzle-level",
      "puzzle-best",
      "rpg-cleared",
      "escape",
      "mini-tab",
      "reflex-best",
      "touch-best",
      "janken",
      "lottery-items",
      "lottery-norepeat"
    ],
    "kind": "settings",
    "pk": [
      "key"
    ],
    "order": "key",
    "columns": [
      {
        "name": "key",
        "field": "key",
        "type": "text",
        "nullable": false,
        "pattern": "^[a-z0-9-]{1,40}$"
      },
      {
        "name": "value",
        "field": "value",
        "type": "jsonb",
        "nullable": false
      }
    ],
    "emptyMarkers": [
      "sim-teams"
    ]
  }
];

export const tableByName = (name) => TABLES.find((t) => t.table === name);
