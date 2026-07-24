import type { Play } from './types';

export const PLAYS: Play[] = [
  {
    "id": "play-001",
    "slug": "back-cut",
    "index": 1,
    "name": "Back Cut",
    "aliases": [],
    "category": "cut",
    "difficulty": "intro",
    "definition": "A back cut is any cut behind the defense towards the rim.",
    "coachingTips": [
      "Set up with a hard jab or V-cut first.",
      "Show hands for the bounce pass."
    ],
    "tags": [
      "cut",
      "rim"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Setup",
        "players": [
          {
            "id": 1,
            "x": 3,
            "y": 7,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 11,
            "x": 18,
            "y": 18,
            "hasBall": false,
            "isDefense": true
          }
        ],
        "actions": [],
        "caption": "Left corner — denied. Prepare the V-cut."
      },
      {
        "index": 1,
        "label": "V-cut → back cut",
        "players": [
          {
            "id": 1,
            "x": 3,
            "y": 7,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 11,
            "x": 18,
            "y": 18,
            "hasBall": false,
            "isDefense": true
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 1,
            "to": {
              "x": 8,
              "y": 28
            }
          },
          {
            "kind": "move",
            "fromPlayer": 11,
            "to": {
              "x": 18,
              "y": 26
            }
          },
          {
            "kind": "move",
            "fromPlayer": 1,
            "to": {
              "x": 48,
              "y": 11
            }
          }
        ],
        "caption": "V-cut to the wing, wait for the follow, then cut behind to the rim."
      }
    ]
  },
  {
    "id": "play-002",
    "slug": "bulldog",
    "index": 2,
    "name": "Bulldog",
    "aliases": [],
    "category": "set",
    "difficulty": "advanced",
    "definition": "Bulldog is when a ball screen and cross screen are being set simultaneously.",
    "coachingTips": [
      "Time both screens together.",
      "Look high-low after the cross."
    ],
    "tags": [
      "ball-screen",
      "cross"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Setup",
        "players": [
          {
            "id": 1,
            "x": 30,
            "y": 64,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 8,
            "y": 44,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 38,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [],
        "caption": "1 in the left slot — 4 and 2 ready to screen."
      },
      {
        "index": 1,
        "label": "Bulldog",
        "players": [
          {
            "id": 1,
            "x": 30,
            "y": 64,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 8,
            "y": 44,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 38,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "arc",
            "showArrow": false,
            "via": [
              {
                "x": 52,
                "y": 68
              }
            ],
            "to": {
              "x": 38,
              "y": 64
            }
          },
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "arc",
            "parallel": true,
            "showArrow": false,
            "via": [
              {
                "x": 72,
                "y": 28
              }
            ],
            "to": {
              "x": 48,
              "y": 16
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 1,
            "to": {
              "x": 38,
              "y": 64
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "screen",
            "fromPlayer": 2,
            "forPlayer": 5,
            "to": {
              "x": 48,
              "y": 16
            },
            "screenAlign": "sideline",
            "parallel": true
          },
          {
            "kind": "dribble",
            "fromPlayer": 1,
            "style": "arc",
            "via": [
              {
                "x": 40,
                "y": 74
              },
              {
                "x": 52,
                "y": 72
              },
              {
                "x": 62,
                "y": 68
              }
            ],
            "to": {
              "x": 70,
              "y": 64
            }
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 48,
                "y": 26
              },
              {
                "x": 56,
                "y": 22
              }
            ],
            "to": {
              "x": 62,
              "y": 16
            }
          }
        ],
        "caption": "4 screens for 1 as 2 screens for 5 — both attack off the screens together."
      }
    ]
  },
  {
    "id": "play-003",
    "slug": "bump",
    "index": 3,
    "name": "Bump",
    "aliases": [],
    "category": "screen",
    "difficulty": "intermediate",
    "definition": "A bump is a short, physical contact screen used to free a cutter or create separation without a full hold.",
    "coachingTips": [
      "Angle the body — don’t reach."
    ],
    "tags": [
      "screen"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Setup",
        "players": [
          {
            "id": 1,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 8,
            "y": 44,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 96,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [],
        "caption": "3 holds on the left wing — 2 ready to come off the bump."
      },
      {
        "index": 1,
        "label": "Bump",
        "players": [
          {
            "id": 1,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 8,
            "y": 44,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 96,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "arc",
            "showArrow": false,
            "via": [
              {
                "x": 66,
                "y": 22
              }
            ],
            "to": {
              "x": 68,
              "y": 30
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 5,
            "forPlayer": 2,
            "to": {
              "x": 68,
              "y": 30
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "arc",
            "parallel": true,
            "showArrow": false,
            "via": [
              {
                "x": 82,
                "y": 36
              }
            ],
            "to": {
              "x": 72,
              "y": 32
            }
          },
          {
            "kind": "move",
            "fromPlayer": 1,
            "style": "arc",
            "showArrow": false,
            "via": [
              {
                "x": 66,
                "y": 52
              }
            ],
            "to": {
              "x": 68,
              "y": 40
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 1,
            "forPlayer": 2,
            "to": {
              "x": 68,
              "y": 40
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "arc",
            "via": [
              {
                "x": 74,
                "y": 46
              },
              {
                "x": 68,
                "y": 56
              },
              {
                "x": 58,
                "y": 64
              }
            ],
            "to": {
              "x": 55,
              "y": 68
            }
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 50,
                "y": 24
              }
            ],
            "to": {
              "x": 38,
              "y": 16
            }
          }
        ],
        "caption": "5 downs for 2 — 1 bumps at the elbow as 2 flares to the top and 5 rolls."
      }
    ]
  },
  {
    "id": "play-004",
    "slug": "carolina",
    "index": 4,
    "name": "Carolina",
    "aliases": [],
    "category": "set",
    "difficulty": "advanced",
    "definition": "Carolina is a named set that typically pairs a ball-side action with weak-side screening to create a primary scorer look.",
    "coachingTips": [
      "Know your secondary if the first option is covered."
    ],
    "tags": [
      "set"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Setup",
        "players": [
          {
            "id": 1,
            "x": 6,
            "y": 52,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 4,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 96,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 50,
            "y": 68,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 38,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [],
        "caption": "1 deep on the left wing — 4 at the top of the 3."
      },
      {
        "index": 1,
        "label": "Carolina",
        "players": [
          {
            "id": 1,
            "x": 6,
            "y": 52,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 4,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 96,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 50,
            "y": 68,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 38,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 3,
            "style": "arc",
            "showArrow": false,
            "via": [
              {
                "x": 70,
                "y": 20
              },
              {
                "x": 52,
                "y": 36
              }
            ],
            "to": {
              "x": 50,
              "y": 58
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 3,
            "forPlayer": 4,
            "to": {
              "x": 50,
              "y": 58
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 58,
                "y": 52
              },
              {
                "x": 64,
                "y": 36
              },
              {
                "x": 64,
                "y": 24
              }
            ],
            "to": {
              "x": 62,
              "y": 16
            }
          }
        ],
        "caption": "3 screens above 4 — 4 cuts angled right to the right block."
      }
    ]
  },
  {
    "id": "play-005",
    "slug": "celtic",
    "index": 5,
    "name": "Celtic",
    "aliases": [],
    "category": "set",
    "difficulty": "advanced",
    "definition": "Celtic is a named action/set often built around staggered or sequential screens to free a shooter or cutter.",
    "coachingTips": [
      "Sprint the second screen — that’s the money look."
    ],
    "tags": [
      "set",
      "stagger"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Setup",
        "players": [
          {
            "id": 1,
            "x": 72,
            "y": 74,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [],
        "caption": "2 on the right wing — 1 deep in the right slot, 3 on the right block."
      },
      {
        "index": 1,
        "label": "Celtic",
        "players": [
          {
            "id": 1,
            "x": 72,
            "y": 74,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 3,
            "style": "arc",
            "showArrow": false,
            "via": [
              {
                "x": 68,
                "y": 36
              }
            ],
            "to": {
              "x": 72,
              "y": 62
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 3,
            "forPlayer": 1,
            "to": {
              "x": 72,
              "y": 62
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "move",
            "fromPlayer": 1,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 80,
                "y": 58
              },
              {
                "x": 78,
                "y": 40
              },
              {
                "x": 70,
                "y": 24
              }
            ],
            "to": {
              "x": 62,
              "y": 16
            }
          },
          {
            "kind": "move",
            "fromPlayer": 3,
            "style": "arc",
            "showArrow": false,
            "via": [
              {
                "x": 78,
                "y": 52
              }
            ],
            "to": {
              "x": 84,
              "y": 44
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 3,
            "forPlayer": 2,
            "to": {
              "x": 84,
              "y": 44
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "dribble",
            "fromPlayer": 2,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 76,
                "y": 52
              },
              {
                "x": 62,
                "y": 54
              },
              {
                "x": 52,
                "y": 50
              }
            ],
            "to": {
              "x": 50,
              "y": 46
            }
          }
        ],
        "caption": "3 downs for 1 to the block, then ballscreens for 2 into the middle."
      }
    ]
  },
  {
    "id": "play-006",
    "slug": "chicago",
    "index": 6,
    "name": "Chicago",
    "aliases": [
      "Pin Down DHO"
    ],
    "category": "handoff",
    "difficulty": "intermediate",
    "definition": "Chicago combines a pin-down with a dribble handoff, giving the receiver momentum into the catch.",
    "coachingTips": [
      "Receiver must sprint off the pin into the DHO."
    ],
    "tags": [
      "dho",
      "pin-down"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Setup",
        "players": [
          {
            "id": 1,
            "x": 50,
            "y": 68,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 6,
            "y": 18,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 34,
            "y": 40,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [],
        "caption": "1 at the top — 2 in the high left corner, 5 ready to pin."
      },
      {
        "index": 1,
        "label": "Chicago",
        "players": [
          {
            "id": 1,
            "x": 50,
            "y": 68,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 6,
            "y": 18,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 34,
            "y": 40,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "arc",
            "showArrow": false,
            "via": [
              {
                "x": 22,
                "y": 30
              }
            ],
            "to": {
              "x": 16,
              "y": 24
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 5,
            "forPlayer": 2,
            "to": {
              "x": 16,
              "y": 24
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "dribble",
            "fromPlayer": 1,
            "style": "arc",
            "via": [
              {
                "x": 32,
                "y": 58
              }
            ],
            "to": {
              "x": 22,
              "y": 40
            }
          },
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 10,
                "y": 28
              },
              {
                "x": 14,
                "y": 34
              }
            ],
            "to": {
              "x": 20,
              "y": 42
            }
          }
        ],
        "caption": "5 pins for 2 — 1 and 2 meet on the left wing for the DHO."
      }
    ]
  },
  {
    "id": "play-007",
    "slug": "chin",
    "index": 7,
    "name": "Chin",
    "aliases": [],
    "category": "set",
    "difficulty": "advanced",
    "definition": "Chin is a continuity-style set featuring UCLA-style cutting and post screening actions.",
    "coachingTips": [
      "Cut hard — soft cuts kill continuity."
    ],
    "tags": [
      "continuity",
      "ucla"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Setup",
        "players": [
          {
            "id": 1,
            "x": 70,
            "y": 64,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 8,
            "y": 44,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 30,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 50,
            "y": 40,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [],
        "caption": "1 in the right slot — 5 at the nail, 4 in the left slot."
      },
      {
        "index": 1,
        "label": "Chin",
        "players": [
          {
            "id": 1,
            "x": 70,
            "y": 64,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 8,
            "y": 44,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 30,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 50,
            "y": 40,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 30,
              "y": 52
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 5,
            "forPlayer": 4,
            "to": {
              "x": 30,
              "y": 52
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "pass",
            "fromPlayer": 1,
            "toPlayer": 2
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "arc",
            "via": [
              {
                "x": 24,
                "y": 48
              },
              {
                "x": 36,
                "y": 32
              },
              {
                "x": 52,
                "y": 20
              }
            ],
            "to": {
              "x": 62,
              "y": 16
            }
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "arc",
            "showArrow": false,
            "via": [
              {
                "x": 48,
                "y": 58
              }
            ],
            "to": {
              "x": 62,
              "y": 64
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 5,
            "forPlayer": 1,
            "to": {
              "x": 62,
              "y": 64
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "move",
            "fromPlayer": 1,
            "style": "arc",
            "via": [
              {
                "x": 58,
                "y": 72
              },
              {
                "x": 42,
                "y": 74
              }
            ],
            "to": {
              "x": 30,
              "y": 64
            }
          }
        ],
        "caption": "5 screens for 4 to the block, then ballscreens 1 into the left slot."
      }
    ]
  },
  {
    "id": "play-008",
    "slug": "chop",
    "index": 8,
    "name": "Chop",
    "aliases": [],
    "category": "cut",
    "difficulty": "intermediate",
    "definition": "Chop is a sharp change-of-direction cut, often used to shed a defender before receiving on the wing or slot.",
    "coachingTips": [
      "Plant and explode — sell the fake."
    ],
    "tags": [
      "cut"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Setup",
        "players": [
          {
            "id": 1,
            "x": 58,
            "y": 74,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 4,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 30,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [],
        "caption": "1 deep left of the right slot — 4 ready to chop across."
      },
      {
        "index": 1,
        "label": "Chop",
        "players": [
          {
            "id": 1,
            "x": 58,
            "y": 74,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 4,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 30,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 50,
              "y": 74
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 1,
            "to": {
              "x": 50,
              "y": 74
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "dribble",
            "fromPlayer": 1,
            "style": "arc",
            "via": [
              {
                "x": 42,
                "y": 70
              },
              {
                "x": 24,
                "y": 58
              }
            ],
            "to": {
              "x": 12,
              "y": 48
            }
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "arc",
            "parallel": true,
            "showArrow": false,
            "via": [
              {
                "x": 48,
                "y": 56
              }
            ],
            "to": {
              "x": 46,
              "y": 40
            }
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "arc",
            "via": [
              {
                "x": 42,
                "y": 28
              }
            ],
            "to": {
              "x": 38,
              "y": 16
            }
          },
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 82,
                "y": 50
              },
              {
                "x": 70,
                "y": 48
              }
            ],
            "to": {
              "x": 62,
              "y": 40
            }
          }
        ],
        "caption": "4 chops for 1, then dives — 2 fills the elbow as 4 clears the nail."
      }
    ]
  },
  {
    "id": "play-009",
    "slug": "clear",
    "index": 9,
    "name": "Clear",
    "aliases": [],
    "category": "spacing",
    "difficulty": "intro",
    "definition": "Clear means vacating a side of the floor to create isolation space or open driving lanes.",
    "coachingTips": [
      "Clear early so help can’t recover late."
    ],
    "tags": [
      "spacing",
      "iso"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Setup",
        "players": [
          {
            "id": 1,
            "x": 70,
            "y": 64,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 8,
            "y": 44,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 30,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 50,
            "y": 40,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [],
        "caption": "Clear the side — 2 and 5 ready to relocate."
      },
      {
        "index": 1,
        "label": "Clear",
        "players": [
          {
            "id": 1,
            "x": 70,
            "y": 64,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 8,
            "y": 44,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 30,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 50,
            "y": 40,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "arc",
            "via": [
              {
                "x": 88,
                "y": 28
              },
              {
                "x": 50,
                "y": 12
              },
              {
                "x": 20,
                "y": 10
              }
            ],
            "to": {
              "x": 4,
              "y": 8
            }
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "line",
            "parallel": true,
            "to": {
              "x": 70,
              "y": 40
            }
          }
        ],
        "caption": "2 clears to the left corner as 5 slides to the right elbow."
      }
    ]
  },
  {
    "id": "play-010",
    "slug": "cross-screen",
    "index": 10,
    "name": "Cross Screen",
    "aliases": [],
    "category": "screen",
    "difficulty": "intro",
    "definition": "A cross screen is set horizontally across the lane to free a post or cutter to the opposite block.",
    "coachingTips": [
      "Screen the body, not the air."
    ],
    "tags": [
      "screen",
      "post"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Setup",
        "players": [
          {
            "id": 1,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 38,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [],
        "caption": "5 on the left block — 1 on the right block."
      },
      {
        "index": 1,
        "label": "Cross screen",
        "players": [
          {
            "id": 1,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 38,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 1,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 48,
              "y": 16
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 1,
            "forPlayer": 5,
            "to": {
              "x": 48,
              "y": 16
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 48,
                "y": 28
              },
              {
                "x": 58,
                "y": 24
              }
            ],
            "to": {
              "x": 62,
              "y": 16
            }
          }
        ],
        "caption": "1 crosses for 5 — 5 cuts right-angled to the right block."
      }
    ]
  },
  {
    "id": "play-011",
    "slug": "cyclone",
    "index": 11,
    "name": "Cyclone",
    "aliases": [],
    "category": "set",
    "difficulty": "advanced",
    "definition": "Cyclone is a rotating screening action that whirls cutters through multiple screen angles.",
    "coachingTips": [
      "Keep spacing while rotating."
    ],
    "tags": [
      "set"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Setup",
        "players": [
          {
            "id": 1,
            "x": 50,
            "y": 68,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 4,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 38,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 34,
            "y": 40,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [],
        "caption": "1 at the top — corners and post ready to cyclone."
      },
      {
        "index": 1,
        "label": "Cyclone",
        "players": [
          {
            "id": 1,
            "x": 50,
            "y": 68,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 4,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 38,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 34,
            "y": 40,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 3,
            "style": "arc",
            "via": [
              {
                "x": 30,
                "y": 10
              },
              {
                "x": 70,
                "y": 12
              }
            ],
            "to": {
              "x": 94,
              "y": 16
            }
          },
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 78,
                "y": 18
              },
              {
                "x": 50,
                "y": 10
              },
              {
                "x": 24,
                "y": 8
              }
            ],
            "to": {
              "x": 4,
              "y": 8
            }
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "line",
            "parallel": true,
            "showArrow": false,
            "to": {
              "x": 46,
              "y": 16
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 2,
            "to": {
              "x": 46,
              "y": 16
            },
            "screenAlign": "sideline",
            "parallel": true
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "arc",
            "showArrow": false,
            "via": [
              {
                "x": 40,
                "y": 32
              }
            ],
            "to": {
              "x": 44,
              "y": 26
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 5,
            "forPlayer": 4,
            "to": {
              "x": 44,
              "y": 26
            },
            "screenAlign": "baseline",
            "parallel": true
          },
          {
            "kind": "dribble",
            "fromPlayer": 1,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 30,
                "y": 60
              }
            ],
            "to": {
              "x": 12,
              "y": 48
            }
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "arc",
            "via": [
              {
                "x": 36,
                "y": 36
              },
              {
                "x": 40,
                "y": 52
              }
            ],
            "to": {
              "x": 50,
              "y": 68
            }
          }
        ],
        "caption": "Corners swap, 4 screens, 5 downs — 4 flares to the top as 1 clears left."
      }
    ]
  },
  {
    "id": "play-012",
    "slug": "diamond",
    "index": 12,
    "name": "Diamond",
    "aliases": [],
    "category": "set",
    "difficulty": "intermediate",
    "definition": "Diamond aligns four players in a diamond shape around the ball to create cut and handoff options.",
    "coachingTips": [
      "Hold shape until the read triggers."
    ],
    "tags": [
      "set",
      "spacing"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Setup",
        "players": [
          {
            "id": 1,
            "x": 50,
            "y": 80,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 50,
            "y": 18,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 50,
            "y": 50,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 66,
            "y": 40,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 34,
            "y": 40,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [],
        "caption": "Diamond set — elbows and nail ready to screen."
      },
      {
        "index": 1,
        "label": "Diamond",
        "players": [
          {
            "id": 1,
            "x": 50,
            "y": 80,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 50,
            "y": 18,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 50,
            "y": 50,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 66,
            "y": 40,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 34,
            "y": 40,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 40,
              "y": 18
            }
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "line",
            "parallel": true,
            "showArrow": false,
            "to": {
              "x": 58,
              "y": 50
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 5,
            "forPlayer": 2,
            "to": {
              "x": 40,
              "y": 18
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 3,
            "to": {
              "x": 58,
              "y": 50
            },
            "screenAlign": "sideline",
            "parallel": true
          },
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "arc",
            "via": [
              {
                "x": 28,
                "y": 12
              },
              {
                "x": 14,
                "y": 26
              }
            ],
            "to": {
              "x": 8,
              "y": 44
            }
          },
          {
            "kind": "move",
            "fromPlayer": 3,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 62,
                "y": 58
              },
              {
                "x": 78,
                "y": 52
              }
            ],
            "to": {
              "x": 93,
              "y": 42
            }
          }
        ],
        "caption": "Elbows screen together — 2 and 3 flare to opposite wings."
      }
    ]
  },
  {
    "id": "play-013",
    "slug": "dive",
    "index": 13,
    "name": "Dive",
    "aliases": [],
    "category": "cut",
    "difficulty": "intro",
    "definition": "A dive is a hard cut to the rim, often by a screener or big after an initial action.",
    "coachingTips": [
      "Dive with hands ready — expect the bounce pass."
    ],
    "tags": [
      "cut",
      "rim"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Setup",
        "players": [
          {
            "id": 1,
            "x": 8,
            "y": 44,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 34,
            "y": 40,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [],
        "caption": "1 holds on the left wing — 5 starts at the left elbow."
      },
      {
        "index": 1,
        "label": "Dive",
        "players": [
          {
            "id": 1,
            "x": 8,
            "y": 44,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 34,
            "y": 40,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "arc",
            "via": [
              {
                "x": 36,
                "y": 28
              }
            ],
            "to": {
              "x": 38,
              "y": 16
            }
          }
        ],
        "caption": "5 dives from the left elbow to the left block."
      }
    ]
  },
  {
    "id": "play-014",
    "slug": "double-drag",
    "index": 14,
    "name": "Double Drag",
    "aliases": [],
    "category": "ball_screen",
    "difficulty": "intermediate",
    "definition": "A double drag is when two trailing players set a ball screen.",
    "coachingTips": [
      "First screen sets up the second — don’t bunch."
    ],
    "tags": [
      "drag",
      "pnr"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Setup",
        "players": [
          {
            "id": 1,
            "x": 82,
            "y": 78,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 52,
            "y": 68,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 40,
            "y": 68,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [],
        "caption": "1 brings it up the high wing — 4 and 5 trail for the double drag."
      },
      {
        "index": 1,
        "label": "Double drag",
        "players": [
          {
            "id": 1,
            "x": 82,
            "y": 78,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 52,
            "y": 68,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 40,
            "y": 68,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 4,
            "to": {
              "x": 74,
              "y": 72
            }
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "to": {
              "x": 66,
              "y": 68
            },
            "parallel": true
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 1,
            "to": {
              "x": 74,
              "y": 72
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 5,
            "forPlayer": 1,
            "to": {
              "x": 66,
              "y": 68
            },
            "parallel": true
          },
          {
            "kind": "dribble",
            "fromPlayer": 1,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 90,
                "y": 76
              },
              {
                "x": 78,
                "y": 82
              },
              {
                "x": 56,
                "y": 70
              },
              {
                "x": 44,
                "y": 52
              }
            ],
            "to": {
              "x": 40,
              "y": 40
            }
          }
        ],
        "caption": "4 sets the first drag; 5 trails with the second screen."
      }
    ]
  },
  {
    "id": "play-015",
    "slug": "double-screen",
    "index": 15,
    "name": "Double Screen",
    "aliases": [],
    "category": "screen",
    "difficulty": "intermediate",
    "definition": "A double screen uses two screeners together (side-by-side or stacked) to free a cutter.",
    "coachingTips": [
      "Communicate which door the cutter wants."
    ],
    "tags": [
      "screen"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Setup",
        "players": [
          {
            "id": 1,
            "x": 50,
            "y": 68,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 50,
            "y": 10,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 96,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 30,
            "y": 24,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 40,
            "y": 30,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [],
        "caption": "2 starts under the basket — 4 and 5 prepare the double screen."
      },
      {
        "index": 1,
        "label": "Double screen",
        "players": [
          {
            "id": 1,
            "x": 50,
            "y": 68,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 50,
            "y": 10,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 96,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 30,
            "y": 24,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 40,
            "y": 30,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 34,
              "y": 18
            }
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "line",
            "parallel": true,
            "showArrow": false,
            "to": {
              "x": 42,
              "y": 22
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 2,
            "to": {
              "x": 34,
              "y": 18
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "screen",
            "fromPlayer": 5,
            "forPlayer": 2,
            "to": {
              "x": 42,
              "y": 22
            },
            "screenAlign": "baseline",
            "parallel": true
          },
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "arc",
            "via": [
              {
                "x": 38,
                "y": 8
              },
              {
                "x": 20,
                "y": 16
              }
            ],
            "to": {
              "x": 8,
              "y": 44
            }
          }
        ],
        "caption": "4 and 5 screen together — 2 curls baseline-side to the left wing."
      }
    ]
  },
  {
    "id": "play-016",
    "slug": "down-screen",
    "index": 16,
    "name": "Down Screen",
    "aliases": [
      "Pin Down"
    ],
    "category": "screen",
    "difficulty": "intro",
    "definition": "A down screen (pin down) is set toward the baseline so a player can come up to catch on the perimeter.",
    "coachingTips": [
      "Set it at an angle the defender can’t squeeze through."
    ],
    "tags": [
      "pin-down",
      "screen"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Setup",
        "players": [
          {
            "id": 1,
            "x": 30,
            "y": 64,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [],
        "caption": "1 in the left slot — 3 ready to pin down for 2."
      },
      {
        "index": 1,
        "label": "Pin down",
        "players": [
          {
            "id": 1,
            "x": 30,
            "y": 64,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 3,
            "style": "arc",
            "showArrow": false,
            "via": [
              {
                "x": 76,
                "y": 52
              }
            ],
            "to": {
              "x": 82,
              "y": 36
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 3,
            "forPlayer": 2,
            "to": {
              "x": 82,
              "y": 36
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "arc",
            "via": [
              {
                "x": 90,
                "y": 32
              },
              {
                "x": 92,
                "y": 44
              },
              {
                "x": 84,
                "y": 56
              }
            ],
            "to": {
              "x": 70,
              "y": 64
            }
          }
        ],
        "caption": "3 pins down — 2 sets up the cut and wraps to the right slot."
      }
    ]
  },
  {
    "id": "play-017",
    "slug": "drag",
    "index": 17,
    "name": "Drag",
    "aliases": [],
    "category": "ball_screen",
    "difficulty": "intro",
    "definition": "A drag is a ball screen set by a trailer in transition or early offense.",
    "coachingTips": [
      "Set it early before the defense loads the paint."
    ],
    "tags": [
      "transition",
      "pnr"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Setup",
        "players": [
          {
            "id": 1,
            "x": 72,
            "y": 76,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 28,
            "y": 76,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [],
        "caption": "1 brings it up the right slot — 4 trails on the left."
      },
      {
        "index": 1,
        "label": "Drag",
        "players": [
          {
            "id": 1,
            "x": 72,
            "y": 76,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 28,
            "y": 76,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 64,
              "y": 72
            }
          },
          {
            "kind": "dribble",
            "fromPlayer": 1,
            "parallel": true,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 80,
              "y": 72
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 1,
            "to": {
              "x": 64,
              "y": 72
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "dribble",
            "fromPlayer": 1,
            "style": "line",
            "via": [
              {
                "x": 74,
                "y": 82
              }
            ],
            "to": {
              "x": 50,
              "y": 70
            }
          }
        ],
        "caption": "4 drags into the screen — 1 snakes over the top to the point."
      }
    ]
  },
  {
    "id": "play-018",
    "slug": "dribble-handoff",
    "index": 18,
    "name": "Dribble Handoff",
    "aliases": [
      "DHO"
    ],
    "category": "handoff",
    "difficulty": "intro",
    "definition": "A dribble handoff is an exchange where the ball handler dribbles to a teammate and hands the ball off for an attack.",
    "coachingTips": [
      "Hand off on the move — freeze frames get tipped."
    ],
    "tags": [
      "dho"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Dribble Handoff",
        "players": [
          {
            "id": 1,
            "x": 50,
            "y": 70,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "dribble",
            "fromPlayer": 1,
            "style": "line",
            "to": {
              "x": 84,
              "y": 36
            }
          },
          {
            "kind": "pass",
            "fromPlayer": 1,
            "toPlayer": 2
          }
        ],
        "caption": "1 dribbles to the upper-left of 2, then delivers the handoff."
      }
    ]
  },
  {
    "id": "play-019",
    "slug": "dribble-push",
    "index": 19,
    "name": "Dribble Push",
    "aliases": [],
    "category": "spacing",
    "difficulty": "intro",
    "definition": "A dribble push advances the ball quickly up the floor to force early advantage before the defense sets.",
    "coachingTips": [
      "Push middle — force help decisions."
    ],
    "tags": [
      "transition"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Dribble Push",
        "players": [
          {
            "id": 1,
            "x": 72,
            "y": 76,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "dribble",
            "fromPlayer": 1,
            "style": "line",
            "to": {
              "x": 93,
              "y": 42
            }
          },
          {
            "kind": "move",
            "fromPlayer": 2,
            "parallel": true,
            "style": "arc",
            "via": [
              {
                "x": 55,
                "y": 16
              }
            ],
            "to": {
              "x": 4,
              "y": 8
            }
          }
        ],
        "caption": "1 pushes to the right wing as 2 cuts along the baseline to the left corner."
      }
    ]
  },
  {
    "id": "play-020",
    "slug": "drift",
    "index": 20,
    "name": "Drift",
    "aliases": [
      "Stunt"
    ],
    "category": "spacing",
    "difficulty": "intermediate",
    "definition": "A drift (or stunt) is a short move toward the ball or help gap to occupy a defender, then recover to space.",
    "coachingTips": [
      "Drift with purpose — fake help, then space."
    ],
    "tags": [
      "spacing"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Drift",
        "players": [
          {
            "id": 1,
            "x": 60,
            "y": 67,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 66,
            "y": 40,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 1,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 58,
              "y": 40
            }
          },
          {
            "kind": "move",
            "fromPlayer": 1,
            "style": "line",
            "to": {
              "x": 70,
              "y": 64
            }
          }
        ],
        "caption": "1 drifts into the foul-line gap, then recovers to the right slot."
      }
    ]
  },
  {
    "id": "play-021",
    "slug": "duck-in",
    "index": 21,
    "name": "Duck-In",
    "aliases": [],
    "category": "post",
    "difficulty": "intermediate",
    "definition": "A duck-in is a post sealing move where the big drops a shoulder and establishes deep position for a catch.",
    "coachingTips": [
      "Seal first, then show hands."
    ],
    "tags": [
      "post"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Duck-In",
        "players": [
          {
            "id": 1,
            "x": 93,
            "y": 42,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 53,
              "y": 11
            }
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "line",
            "to": {
              "x": 62,
              "y": 24
            }
          }
        ],
        "caption": "5 ducks in toward the rim, then works back to the high post."
      }
    ]
  },
  {
    "id": "play-022",
    "slug": "elevate",
    "index": 22,
    "name": "Elevate",
    "aliases": [
      "Lift"
    ],
    "category": "spacing",
    "difficulty": "intro",
    "definition": "Elevate (lift) means relocating up the floor or to a higher spot to create driving space or a catch-and-shoot lane.",
    "coachingTips": [
      "Lift as the ball penetrates."
    ],
    "tags": [
      "spacing"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Pin & lift",
        "players": [
          {
            "id": 4,
            "x": 30,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 8,
            "y": 44,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 50,
            "y": 50,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 1,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 30,
              "y": 58
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 1,
            "forPlayer": 4,
            "to": {
              "x": 30,
              "y": 58
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "arc",
            "via": [
              {
                "x": 20,
                "y": 40
              }
            ],
            "to": {
              "x": 38,
              "y": 16
            }
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "parallel": true,
            "style": "line",
            "to": {
              "x": 70,
              "y": 64
            }
          }
        ],
        "caption": "1 pins down for 4 — 5 lifts to the right slot while 2 holds the wing."
      },
      {
        "index": 1,
        "label": "Elevate",
        "players": [
          {
            "id": 3,
            "x": 8,
            "y": 44,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 28,
            "y": 76,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 56,
            "y": 62,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 96,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 40,
              "y": 72
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 1,
            "to": {
              "x": 40,
              "y": 72
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "line",
            "to": {
              "x": 93,
              "y": 42
            }
          },
          {
            "kind": "dribble",
            "fromPlayer": 1,
            "parallel": true,
            "style": "arc",
            "via": [
              {
                "x": 44,
                "y": 80
              }
            ],
            "to": {
              "x": 70,
              "y": 40
            }
          }
        ],
        "caption": "4 screens for 1 — 1 elevates around it to the right elbow area."
      }
    ]
  },
  {
    "id": "play-023",
    "slug": "elevator",
    "index": 23,
    "name": "Elevator",
    "aliases": [
      "Gate",
      "Fence",
      "Gator"
    ],
    "category": "screen",
    "difficulty": "intermediate",
    "definition": "An elevator (gate/fence) has a cutter run between two screeners who close together like elevator doors.",
    "coachingTips": [
      "Doors close on the defender’s hips."
    ],
    "tags": [
      "screen",
      "shooter"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Elevator",
        "players": [
          {
            "id": 1,
            "x": 50,
            "y": 50,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 50,
            "y": 12,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 26,
            "y": 40,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 18,
            "y": 32,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "arc",
            "via": [
              {
                "x": 22,
                "y": 36
              }
            ],
            "to": {
              "x": 8,
              "y": 44
            }
          },
          {
            "kind": "move",
            "fromPlayer": 3,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 20,
              "y": 36
            }
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "parallel": true,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 26,
              "y": 36
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 3,
            "forPlayer": 2,
            "to": {
              "x": 20,
              "y": 36
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 2,
            "parallel": true,
            "to": {
              "x": 26,
              "y": 36
            },
            "screenAlign": "sideline"
          }
        ],
        "caption": "2 runs through the open doors to the left wing, then 3 and 4 close the gap."
      }
    ]
  },
  {
    "id": "play-024",
    "slug": "fade",
    "index": 24,
    "name": "Fade",
    "aliases": [],
    "category": "cut",
    "difficulty": "intro",
    "definition": "A fade is a cut or relocate away from the ball into space, often for a three after a drive.",
    "coachingTips": [
      "Fade to your shot pocket."
    ],
    "tags": [
      "spacing",
      "3pt"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Fade",
        "players": [
          {
            "id": 1,
            "x": 30,
            "y": 64,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 90,
            "y": 34,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 85,
              "y": 38
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 2,
            "to": {
              "x": 85,
              "y": 38
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "arc",
            "via": [
              {
                "x": 88,
                "y": 42
              },
              {
                "x": 96,
                "y": 34
              }
            ],
            "to": {
              "x": 96,
              "y": 8
            }
          },
          {
            "kind": "dribble",
            "fromPlayer": 1,
            "parallel": true,
            "style": "line",
            "to": {
              "x": 70,
              "y": 64
            }
          }
        ],
        "caption": "4 pins below — 2 fades off it to the corner as 1 slides over."
      }
    ]
  },
  {
    "id": "play-025",
    "slug": "fill-cut",
    "index": 25,
    "name": "Fill Cut",
    "aliases": [],
    "category": "cut",
    "difficulty": "intro",
    "definition": "A fill cut replaces an empty spot on the perimeter after a teammate cuts or drives.",
    "coachingTips": [
      "Fill behind the ball — keep the floor balanced."
    ],
    "tags": [
      "cut",
      "spacing"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Fill Cut",
        "players": [
          {
            "id": 1,
            "x": 8,
            "y": 44,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "line",
            "to": {
              "x": 30,
              "y": 64
            }
          },
          {
            "kind": "move",
            "fromPlayer": 3,
            "parallel": true,
            "style": "line",
            "to": {
              "x": 70,
              "y": 64
            }
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "parallel": true,
            "style": "line",
            "to": {
              "x": 93,
              "y": 42
            }
          }
        ],
        "caption": "2, 3, and 4 fill the open perimeter spots together."
      }
    ]
  },
  {
    "id": "play-026",
    "slug": "flare",
    "index": 26,
    "name": "Flare",
    "aliases": [
      "Fan Screen"
    ],
    "category": "screen",
    "difficulty": "intermediate",
    "definition": "A flare (fan) screen is set so the cutter moves away from the ball to the perimeter for a catch-and-shoot.",
    "coachingTips": [
      "Screener’s back faces the ball."
    ],
    "tags": [
      "screen",
      "3pt"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Flare",
        "players": [
          {
            "id": 1,
            "x": 30,
            "y": 64,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 3,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 70,
              "y": 61
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 3,
            "forPlayer": 2,
            "to": {
              "x": 70,
              "y": 61
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "arc",
            "via": [
              {
                "x": 84,
                "y": 58
              }
            ],
            "to": {
              "x": 93,
              "y": 42
            }
          }
        ],
        "caption": "3 flare screens — 2 angles off it to the right wing."
      }
    ]
  },
  {
    "id": "play-027",
    "slug": "flash",
    "index": 27,
    "name": "Flash",
    "aliases": [],
    "category": "cut",
    "difficulty": "intro",
    "definition": "A flash is a hard cut from the weak side or baseline into the middle (often the elbow or nail) to catch and attack.",
    "coachingTips": [
      "Flash with hands high — present a target."
    ],
    "tags": [
      "cut"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Flash",
        "players": [
          {
            "id": 4,
            "x": 38,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 70,
            "y": 64,
            "hasBall": true,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "line",
            "to": {
              "x": 62,
              "y": 40
            }
          }
        ],
        "caption": "4 flashes hard from the left block to the right elbow."
      }
    ]
  },
  {
    "id": "play-028",
    "slug": "flat",
    "index": 28,
    "name": "Flat",
    "aliases": [],
    "category": "ball_screen",
    "difficulty": "intermediate",
    "definition": "A flat ball screen is set more horizontally (parallel to the baseline) to force a specific coverage or middle drive.",
    "coachingTips": [
      "Angle forces the defender over or under."
    ],
    "tags": [
      "pnr"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Flat",
        "players": [
          {
            "id": 1,
            "x": 28,
            "y": 76,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 50,
              "y": 63
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 5,
            "forPlayer": 1,
            "to": {
              "x": 50,
              "y": 63
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "dribble",
            "fromPlayer": 1,
            "style": "arc",
            "via": [
              {
                "x": 50,
                "y": 71
              },
              {
                "x": 40,
                "y": 58
              }
            ],
            "to": {
              "x": 38,
              "y": 40
            }
          }
        ],
        "caption": "5 sets the flat screen — 1 loops below it and curls to the left elbow."
      }
    ]
  },
  {
    "id": "play-029",
    "slug": "flex",
    "index": 29,
    "name": "Flex",
    "aliases": [],
    "category": "set",
    "difficulty": "intermediate",
    "definition": "Flex is a continuity offense built on down screens and flex (baseline) cuts off screens away from the ball.",
    "coachingTips": [
      "Cut off the screener’s shoulder."
    ],
    "tags": [
      "continuity"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Flex",
        "players": [
          {
            "id": 5,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 96,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 8,
            "y": 44,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 30,
            "y": 64,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 68,
              "y": 16
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 5,
            "forPlayer": 3,
            "to": {
              "x": 68,
              "y": 16
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "move",
            "fromPlayer": 3,
            "style": "arc",
            "via": [
              {
                "x": 78,
                "y": 24
              }
            ],
            "to": {
              "x": 38,
              "y": 16
            }
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 68,
              "y": 30
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 5,
            "to": {
              "x": 68,
              "y": 30
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "arc",
            "via": [
              {
                "x": 86,
                "y": 42
              }
            ],
            "to": {
              "x": 70,
              "y": 64
            }
          }
        ],
        "caption": "5 flex screens for 3, then uses 4’s screen to curl into the right slot."
      }
    ]
  },
  {
    "id": "play-030",
    "slug": "flip",
    "index": 30,
    "name": "Flip",
    "aliases": [],
    "category": "ball_screen",
    "difficulty": "intermediate",
    "definition": "A flip reverses the ball-screen angle — the screener resets to the opposite side to attack a new coverage.",
    "coachingTips": [
      "Communicate the flip before you reset."
    ],
    "tags": [
      "pnr"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Flip",
        "players": [
          {
            "id": 1,
            "x": 8,
            "y": 44,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 30,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 38,
            "y": 40,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "arc",
            "showArrow": false,
            "via": [
              {
                "x": 18,
                "y": 48
              }
            ],
            "to": {
              "x": 28,
              "y": 28
            }
          },
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 38,
              "y": 34
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 2,
            "forPlayer": 4,
            "to": {
              "x": 38,
              "y": 34
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "arc",
            "via": [
              {
                "x": 52,
                "y": 30
              }
            ],
            "to": {
              "x": 38,
              "y": 16
            }
          }
        ],
        "caption": "2 flips into the screen above 4 — 4 curls off it to the left block."
      }
    ]
  },
  {
    "id": "play-031",
    "slug": "flip-ball-screen",
    "index": 31,
    "name": "Flip Ball Screen",
    "aliases": [],
    "category": "ball_screen",
    "difficulty": "intermediate",
    "definition": "A flip ball screen is the re-angled screen after an initial rejected or covered pick-and-roll.",
    "coachingTips": [
      "Reject first, then flip if help loads."
    ],
    "tags": [
      "pnr"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Flip Ball Screen",
        "players": [
          {
            "id": 1,
            "x": 82,
            "y": 70,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 74,
              "y": 64
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 1,
            "to": {
              "x": 74,
              "y": 64
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "arc",
            "showArrow": false,
            "via": [
              {
                "x": 78,
                "y": 50
              }
            ],
            "to": {
              "x": 84,
              "y": 56
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 1,
            "to": {
              "x": 84,
              "y": 56
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "dribble",
            "fromPlayer": 1,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 76,
              "y": 68
            }
          },
          {
            "kind": "dribble",
            "fromPlayer": 1,
            "style": "arc",
            "via": [
              {
                "x": 88,
                "y": 58
              }
            ],
            "to": {
              "x": 84,
              "y": 32
            }
          }
        ],
        "caption": "4 flips the ball screen from left to right — 1 attacks the wing off the second angle."
      }
    ]
  },
  {
    "id": "play-032",
    "slug": "flood",
    "index": 32,
    "name": "Flood",
    "aliases": [],
    "category": "spacing",
    "difficulty": "intermediate",
    "definition": "Flood overloads one side of the floor with multiple players, opening the weak side for drives or skips.",
    "coachingTips": [
      "Don’t clog the strong-side drive lane."
    ],
    "tags": [
      "spacing",
      "overload"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Flood",
        "players": [
          {
            "id": 2,
            "x": 8,
            "y": 44,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 30,
            "y": 64,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 38,
            "y": 40,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 62,
            "y": 40,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "line",
            "to": {
              "x": 80,
              "y": 12
            }
          },
          {
            "kind": "move",
            "fromPlayer": 2,
            "parallel": true,
            "style": "line",
            "to": {
              "x": 96,
              "y": 8
            }
          }
        ],
        "caption": "4 and 2 flood the right baseline together."
      }
    ]
  },
  {
    "id": "play-033",
    "slug": "floppy",
    "index": 33,
    "name": "Floppy",
    "aliases": [
      "Single Double"
    ],
    "category": "set",
    "difficulty": "advanced",
    "definition": "Floppy (single-double) sends a baseline runner into either a single screen or a double screen based on the read.",
    "coachingTips": [
      "Call your side early with a hand signal."
    ],
    "tags": [
      "shooter",
      "set"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Setup",
        "players": [
          {
            "id": 1,
            "x": 50,
            "y": 78,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 50,
            "y": 14,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 24,
            "y": 40,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 30,
            "y": 28,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 66,
            "y": 28,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [],
        "caption": "1 holds at the top — 2 reads double (3/4) or single (5)."
      },
      {
        "index": 1,
        "label": "Double → left wing",
        "players": [
          {
            "id": 1,
            "x": 50,
            "y": 78,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 50,
            "y": 14,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 24,
            "y": 40,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 30,
            "y": 28,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 66,
            "y": 28,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "line",
            "to": {
              "x": 40,
              "y": 20
            }
          },
          {
            "kind": "move",
            "fromPlayer": 3,
            "style": "line",
            "to": {
              "x": 34,
              "y": 30
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 2,
            "to": {
              "x": 40,
              "y": 20
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 3,
            "forPlayer": 2,
            "to": {
              "x": 34,
              "y": 30
            },
            "parallel": true
          },
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 42,
                "y": 16
              },
              {
                "x": 32,
                "y": 24
              },
              {
                "x": 22,
                "y": 36
              }
            ],
            "to": {
              "x": 16,
              "y": 48
            }
          }
        ],
        "caption": "3 & 4 step in for the stagger — 2 curls to the left wing."
      },
      {
        "index": 2,
        "label": "Single → right wing",
        "players": [
          {
            "id": 1,
            "x": 50,
            "y": 78,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 50,
            "y": 14,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 24,
            "y": 40,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 30,
            "y": 28,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 66,
            "y": 28,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "line",
            "to": {
              "x": 58,
              "y": 22
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 5,
            "forPlayer": 2,
            "to": {
              "x": 58,
              "y": 22
            }
          },
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 60,
                "y": 16
              },
              {
                "x": 68,
                "y": 24
              },
              {
                "x": 78,
                "y": 36
              }
            ],
            "to": {
              "x": 84,
              "y": 48
            }
          }
        ],
        "caption": "5 steps in for the screen — 2 curls to the right wing."
      }
    ]
  },
  {
    "id": "play-034",
    "slug": "gaggle",
    "index": 34,
    "name": "Gaggle",
    "aliases": [],
    "category": "set",
    "difficulty": "advanced",
    "definition": "Gaggle clusters multiple screeners together to create chaos and free a designated shooter or cutter.",
    "coachingTips": [
      "Stay connected — gaps kill the gaggle."
    ],
    "tags": [
      "set"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Gaggle",
        "players": [
          {
            "id": 2,
            "x": 8,
            "y": 44,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 30,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 38,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 1,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 80,
              "y": 46
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 1,
            "forPlayer": 3,
            "to": {
              "x": 80,
              "y": 46
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 62,
              "y": 48
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 3,
            "to": {
              "x": 62,
              "y": 48
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "move",
            "fromPlayer": 3,
            "style": "arc",
            "via": [
              {
                "x": 78,
                "y": 52
              },
              {
                "x": 62,
                "y": 72
              }
            ],
            "to": {
              "x": 50,
              "y": 70
            }
          },
          {
            "kind": "move",
            "fromPlayer": 1,
            "parallel": true,
            "style": "arc",
            "via": [
              {
                "x": 42,
                "y": 8
              }
            ],
            "to": {
              "x": 4,
              "y": 8
            }
          }
        ],
        "caption": "1 and 4 gaggle the screens — 3 loops to the top, 1 clears to the corner."
      }
    ]
  },
  {
    "id": "play-035",
    "slug": "gaggle-post",
    "index": 35,
    "name": "Gaggle Post",
    "aliases": [],
    "category": "post",
    "difficulty": "advanced",
    "definition": "Gaggle Post uses clustered screening action to free a post catch or duck-in near the rim.",
    "coachingTips": [
      "Seal after the scramble."
    ],
    "tags": [
      "post",
      "set"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Gaggle Post",
        "players": [
          {
            "id": 2,
            "x": 8,
            "y": 44,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 30,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 93,
            "y": 42,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 20,
              "y": 46
            }
          },
          {
            "kind": "move",
            "fromPlayer": 1,
            "parallel": true,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 38,
              "y": 48
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 2,
            "to": {
              "x": 20,
              "y": 46
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "screen",
            "fromPlayer": 1,
            "forPlayer": 2,
            "parallel": true,
            "to": {
              "x": 38,
              "y": 48
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "arc",
            "via": [
              {
                "x": 22,
                "y": 52
              },
              {
                "x": 38,
                "y": 72
              }
            ],
            "to": {
              "x": 50,
              "y": 70
            }
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "parallel": true,
            "style": "arc",
            "via": [
              {
                "x": 58,
                "y": 8
              }
            ],
            "to": {
              "x": 96,
              "y": 8
            }
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "parallel": true,
            "style": "line",
            "to": {
              "x": 38,
              "y": 16
            }
          }
        ],
        "caption": "4 and 1 gaggle the screens — 2 loops to the top as 4 clears and 5 posts opposite."
      }
    ]
  },
  {
    "id": "play-036",
    "slug": "hammer",
    "index": 36,
    "name": "Hammer",
    "aliases": [],
    "category": "set",
    "difficulty": "advanced",
    "definition": "Hammer is a backdoor / weak-side action often triggered after a drive or skip, hitting a cutter behind the help.",
    "coachingTips": [
      "Weak-side cutter times the help collapse."
    ],
    "tags": [
      "backdoor",
      "set"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Hammer",
        "players": [
          {
            "id": 1,
            "x": 18,
            "y": 54,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 88,
              "y": 28
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 2,
            "to": {
              "x": 88,
              "y": 28
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "arc",
            "via": [
              {
                "x": 96,
                "y": 30
              }
            ],
            "to": {
              "x": 96,
              "y": 8
            }
          },
          {
            "kind": "dribble",
            "fromPlayer": 1,
            "parallel": true,
            "style": "line",
            "to": {
              "x": 4,
              "y": 8
            }
          }
        ],
        "caption": "4 hammers the corner screen — 2 fades off it as 1 clears weak."
      }
    ]
  },
  {
    "id": "play-037",
    "slug": "hawk",
    "index": 37,
    "name": "Hawk",
    "aliases": [],
    "category": "set",
    "difficulty": "advanced",
    "definition": "Hawk is a named set typically featuring wing ball-screen or handoff actions with weak-side screening.",
    "coachingTips": [
      "Second side is often the cleanest look."
    ],
    "tags": [
      "set"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Hawk",
        "players": [
          {
            "id": 1,
            "x": 6,
            "y": 72,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 28,
            "y": 76,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 38,
            "y": 40,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 38,
              "y": 48
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 5,
            "forPlayer": 4,
            "to": {
              "x": 38,
              "y": 48
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "dribble",
            "fromPlayer": 1,
            "style": "line",
            "to": {
              "x": 8,
              "y": 44
            }
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "parallel": true,
            "style": "arc",
            "via": [
              {
                "x": 24,
                "y": 48
              }
            ],
            "to": {
              "x": 38,
              "y": 16
            }
          }
        ],
        "caption": "5 steps up to screen — 1 fills the wing as 4 curls to the block."
      }
    ]
  },
  {
    "id": "play-038",
    "slug": "hi-lo",
    "index": 38,
    "name": "Hi/Lo",
    "aliases": [],
    "category": "post",
    "difficulty": "intro",
    "definition": "Hi/Lo is high-post to low-post passing after a seal, creating an interior scoring chance.",
    "coachingTips": [
      "High post must see the seal before feeding."
    ],
    "tags": [
      "post"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Hi/Lo",
        "players": [
          {
            "id": 4,
            "x": 50,
            "y": 70,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 15,
            "x": 68,
            "y": 19,
            "hasBall": false,
            "isDefense": true
          },
          {
            "id": 1,
            "x": 93,
            "y": 42,
            "hasBall": true,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "pass",
            "fromPlayer": 1,
            "toPlayer": 4
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "line",
            "to": {
              "x": 55,
              "y": 10
            }
          }
        ],
        "caption": "1 hits 4 at the top — 5 seals and ducks in toward the rim."
      }
    ]
  },
  {
    "id": "play-039",
    "slug": "hook",
    "index": 39,
    "name": "Hook",
    "aliases": [],
    "category": "screen",
    "difficulty": "intermediate",
    "definition": "A hook screen is angled to “hook” a defender and free a cutter curling or fading to space.",
    "coachingTips": [
      "Wide base, hold the contact legally."
    ],
    "tags": [
      "screen"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Hook",
        "players": [
          {
            "id": 1,
            "x": 50,
            "y": 78,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 94,
            "y": 18,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 3,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 86,
              "y": 28
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 3,
            "forPlayer": 2,
            "to": {
              "x": 86,
              "y": 28
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "arc",
            "via": [
              {
                "x": 78,
                "y": 48
              }
            ],
            "to": {
              "x": 38,
              "y": 28
            }
          },
          {
            "kind": "move",
            "fromPlayer": 3,
            "style": "arc",
            "showArrow": false,
            "via": [
              {
                "x": 82,
                "y": 58
              }
            ],
            "to": {
              "x": 70,
              "y": 64
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 3,
            "forPlayer": 1,
            "to": {
              "x": 70,
              "y": 64
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "dribble",
            "fromPlayer": 1,
            "style": "arc",
            "via": [
              {
                "x": 68,
                "y": 78
              }
            ],
            "to": {
              "x": 93,
              "y": 42
            }
          }
        ],
        "caption": "3 hooks for 2 to the elbow, then flips into a ball screen for 1."
      }
    ]
  },
  {
    "id": "play-040",
    "slug": "hook-double",
    "index": 40,
    "name": "Hook Double",
    "aliases": [],
    "category": "screen",
    "difficulty": "advanced",
    "definition": "Hook Double pairs two hook-style screens in sequence or together for a primary cutter.",
    "coachingTips": [
      "Stagger the timing so the second screen bites."
    ],
    "tags": [
      "screen"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Hook Double",
        "players": [
          {
            "id": 1,
            "x": 50,
            "y": 78,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 94,
            "y": 18,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 96,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 3,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 86,
              "y": 28
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 3,
            "forPlayer": 2,
            "to": {
              "x": 86,
              "y": 28
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "arc",
            "via": [
              {
                "x": 78,
                "y": 48
              }
            ],
            "to": {
              "x": 38,
              "y": 28
            }
          },
          {
            "kind": "move",
            "fromPlayer": 3,
            "style": "arc",
            "showArrow": false,
            "via": [
              {
                "x": 82,
                "y": 58
              }
            ],
            "to": {
              "x": 70,
              "y": 64
            }
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "parallel": true,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 76,
              "y": 54
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 3,
            "forPlayer": 1,
            "to": {
              "x": 70,
              "y": 64
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 1,
            "parallel": true,
            "to": {
              "x": 76,
              "y": 54
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "dribble",
            "fromPlayer": 1,
            "style": "arc",
            "via": [
              {
                "x": 68,
                "y": 78
              }
            ],
            "to": {
              "x": 93,
              "y": 42
            }
          }
        ],
        "caption": "Same hook action — 4 stacks behind 3 for the double ball screen."
      }
    ]
  },
  {
    "id": "play-041",
    "slug": "hoosier",
    "index": 41,
    "name": "Hoosier",
    "aliases": [],
    "category": "set",
    "difficulty": "advanced",
    "definition": "Hoosier is a named set emphasizing motion cutting, screening, and reading help defense.",
    "coachingTips": [
      "Play out of reads, not memorized spots only."
    ],
    "tags": [
      "set"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Hoosier",
        "players": [
          {
            "id": 1,
            "x": 30,
            "y": 64,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 38,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 40,
              "y": 64
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 1,
            "to": {
              "x": 40,
              "y": 64
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "dribble",
            "fromPlayer": 1,
            "style": "arc",
            "via": [
              {
                "x": 46,
                "y": 74
              }
            ],
            "to": {
              "x": 70,
              "y": 64
            }
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 38,
              "y": 28
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 3,
            "to": {
              "x": 38,
              "y": 28
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "move",
            "fromPlayer": 3,
            "style": "arc",
            "via": [
              {
                "x": 24,
                "y": 32
              }
            ],
            "to": {
              "x": 30,
              "y": 64
            }
          }
        ],
        "caption": "4 screens for 1 across, then pins for 3 up the slot."
      }
    ]
  },
  {
    "id": "play-042",
    "slug": "iso",
    "index": 42,
    "name": "Iso",
    "aliases": [],
    "category": "spacing",
    "difficulty": "intro",
    "definition": "Iso clears space for a one-on-one attack by a designated scorer.",
    "coachingTips": [
      "Corners stay deep — don’t help the help."
    ],
    "tags": [
      "iso"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Iso",
        "players": [
          {
            "id": 4,
            "x": 4,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 8,
            "y": 44,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 30,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 38,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": true,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "dribble",
            "fromPlayer": 2,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 84,
              "y": 42
            }
          },
          {
            "kind": "dribble",
            "fromPlayer": 2,
            "style": "line",
            "to": {
              "x": 62,
              "y": 16
            }
          }
        ],
        "caption": "Floor cleared left — 2 attacks off the right wing."
      }
    ]
  },
  {
    "id": "play-043",
    "slug": "jayhawk",
    "index": 43,
    "name": "Jayhawk",
    "aliases": [],
    "category": "set",
    "difficulty": "advanced",
    "definition": "Jayhawk is a named action/set often built around ball-screen entries and weak-side lifts.",
    "coachingTips": [
      "Lift opposite the screen to open the pocket."
    ],
    "tags": [
      "set"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Jayhawk",
        "players": [
          {
            "id": 1,
            "x": 72,
            "y": 76,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 94,
            "y": 18,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "dribble",
            "fromPlayer": 1,
            "style": "arc",
            "via": [
              {
                "x": 70,
                "y": 52
              }
            ],
            "to": {
              "x": 82,
              "y": 38
            }
          },
          {
            "kind": "move",
            "fromPlayer": 2,
            "parallel": true,
            "style": "line",
            "to": {
              "x": 93,
              "y": 42
            }
          },
          {
            "kind": "pass",
            "fromPlayer": 1,
            "toPlayer": 2
          }
        ],
        "caption": "1 works to the high mid post as 2 lifts — then the kick-out."
      }
    ]
  },
  {
    "id": "play-044",
    "slug": "jazz",
    "index": 44,
    "name": "Jazz",
    "aliases": [
      "Utah PTP"
    ],
    "category": "set",
    "difficulty": "advanced",
    "definition": "Jazz (Utah PTP) is point-to-post action: feed the post, then cut or screen around the catch.",
    "coachingTips": [
      "Cut with purpose after the entry pass."
    ],
    "tags": [
      "ptp",
      "post"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Jazz",
        "players": [
          {
            "id": 2,
            "x": 8,
            "y": 44,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 50,
            "y": 78,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 38,
            "y": 40,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 62,
            "y": 40,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "pass",
            "fromPlayer": 1,
            "toPlayer": 2
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 38,
              "y": 48
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 1,
            "to": {
              "x": 38,
              "y": 48
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "move",
            "fromPlayer": 1,
            "style": "arc",
            "via": [
              {
                "x": 28,
                "y": 40
              }
            ],
            "to": {
              "x": 38,
              "y": 16
            }
          },
          {
            "kind": "move",
            "fromPlayer": 1,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 50,
              "y": 26
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 1,
            "forPlayer": 5,
            "to": {
              "x": 50,
              "y": 26
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "arc",
            "via": [
              {
                "x": 56,
                "y": 28
              }
            ],
            "to": {
              "x": 38,
              "y": 16
            }
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 50,
              "y": 40
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 1,
            "to": {
              "x": 50,
              "y": 40
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "move",
            "fromPlayer": 1,
            "style": "arc",
            "via": [
              {
                "x": 58,
                "y": 48
              }
            ],
            "to": {
              "x": 30,
              "y": 64
            }
          }
        ],
        "caption": "Point-to-post Jazz — screens cascade into the left-side finish."
      }
    ]
  },
  {
    "id": "play-045",
    "slug": "lob",
    "index": 45,
    "name": "Lob",
    "aliases": [],
    "category": "cut",
    "difficulty": "intermediate",
    "definition": "A lob is an alley-oop style pass to a diving cutter or roller above the rim.",
    "coachingTips": [
      "Throw it where only your teammate can finish."
    ],
    "tags": [
      "rim",
      "pnr"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Lob",
        "players": [
          {
            "id": 2,
            "x": 8,
            "y": 44,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 88,
            "y": 68,
            "hasBall": true,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 12,
              "y": 50
            }
          },
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "line",
            "to": {
              "x": 50,
              "y": 12
            }
          },
          {
            "kind": "pass",
            "fromPlayer": 1,
            "toPlayer": 2
          }
        ],
        "caption": "2 V-cuts, then dives for the lob from 1."
      }
    ]
  },
  {
    "id": "play-046",
    "slug": "lobo",
    "index": 46,
    "name": "Lobo",
    "aliases": [],
    "category": "set",
    "difficulty": "advanced",
    "definition": "Lobo is a named set featuring screening sequences designed to free a cutter toward the rim or perimeter.",
    "coachingTips": [
      "Know the counter if the lob is taken away."
    ],
    "tags": [
      "set"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Lobo",
        "players": [
          {
            "id": 2,
            "x": 30,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 70,
            "y": 64,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 50,
            "y": 40,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 30,
              "y": 56
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 2,
            "to": {
              "x": 30,
              "y": 56
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "arc",
            "via": [
              {
                "x": 20,
                "y": 40
              }
            ],
            "to": {
              "x": 50,
              "y": 12
            }
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 60,
              "y": 64
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 1,
            "to": {
              "x": 60,
              "y": 64
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "dribble",
            "fromPlayer": 1,
            "style": "arc",
            "via": [
              {
                "x": 58,
                "y": 74
              }
            ],
            "to": {
              "x": 38,
              "y": 48
            }
          }
        ],
        "caption": "4 pins for 2’s dive, then ballscreens 1 to the high left elbow."
      }
    ]
  },
  {
    "id": "play-047",
    "slug": "logo-pnr",
    "index": 47,
    "name": "Logo PNR",
    "aliases": [],
    "category": "ball_screen",
    "difficulty": "intermediate",
    "definition": "Logo PNR is a pick-and-roll initiated near the logo / high perimeter for space and pull-up threes.",
    "coachingTips": [
      "Big must sprint into the screen from deep."
    ],
    "tags": [
      "pnr"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Logo PNR",
        "players": [
          {
            "id": 5,
            "x": 4,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 8,
            "y": 44,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 93,
            "y": 42,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 3,
            "style": "line",
            "to": {
              "x": 74,
              "y": 18
            }
          },
          {
            "kind": "pass",
            "fromPlayer": 1,
            "toPlayer": 3
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 84,
              "y": 42
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 1,
            "to": {
              "x": 84,
              "y": 42
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "move",
            "fromPlayer": 1,
            "style": "arc",
            "via": [
              {
                "x": 96,
                "y": 52
              }
            ],
            "to": {
              "x": 70,
              "y": 64
            }
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 68,
              "y": 24
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 3,
            "to": {
              "x": 68,
              "y": 24
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "dribble",
            "fromPlayer": 3,
            "style": "arc",
            "via": [
              {
                "x": 62,
                "y": 30
              }
            ],
            "to": {
              "x": 50,
              "y": 32
            }
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "parallel": true,
            "style": "line",
            "to": {
              "x": 55,
              "y": 14
            }
          }
        ],
        "caption": "3 catches, 1 relocates off 4, then 3 attacks middle as 4 rolls."
      }
    ]
  },
  {
    "id": "play-048",
    "slug": "loop",
    "index": 48,
    "name": "Loop",
    "aliases": [
      "Triple Stagger"
    ],
    "category": "screen",
    "difficulty": "advanced",
    "definition": "Loop (triple stagger) sends a cutter around three staggered screens into a catch.",
    "coachingTips": [
      "Patience — let each screen develop."
    ],
    "tags": [
      "stagger",
      "shooter"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Loop",
        "players": [
          {
            "id": 2,
            "x": 8,
            "y": 44,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 38,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 50,
            "y": 82,
            "hasBall": true,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 30,
              "y": 16
            }
          },
          {
            "kind": "move",
            "fromPlayer": 3,
            "parallel": true,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 50,
              "y": 14
            }
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "parallel": true,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 58,
              "y": 16
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 2,
            "to": {
              "x": 30,
              "y": 16
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "screen",
            "fromPlayer": 3,
            "forPlayer": 2,
            "parallel": true,
            "to": {
              "x": 50,
              "y": 14
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "screen",
            "fromPlayer": 5,
            "forPlayer": 2,
            "parallel": true,
            "to": {
              "x": 58,
              "y": 16
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "arc",
            "showArrow": false,
            "via": [
              {
                "x": 28,
                "y": 8
              }
            ],
            "to": {
              "x": 50,
              "y": 10
            }
          },
          {
            "kind": "dribble",
            "fromPlayer": 1,
            "parallel": true,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 8,
              "y": 44
            }
          },
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "arc",
            "via": [
              {
                "x": 78,
                "y": 8
              }
            ],
            "to": {
              "x": 93,
              "y": 42
            }
          },
          {
            "kind": "dribble",
            "fromPlayer": 1,
            "parallel": true,
            "style": "line",
            "to": {
              "x": 30,
              "y": 64
            }
          },
          {
            "kind": "move",
            "fromPlayer": 3,
            "parallel": true,
            "style": "arc",
            "via": [
              {
                "x": 24,
                "y": 10
              }
            ],
            "to": {
              "x": 8,
              "y": 44
            }
          }
        ],
        "caption": "Triple stagger along the baseline — 2 loops, then 1 and 3 relocate."
      }
    ]
  },
  {
    "id": "play-049",
    "slug": "miami",
    "index": 49,
    "name": "Miami",
    "aliases": [],
    "category": "set",
    "difficulty": "advanced",
    "definition": "Miami is a named DHO / pin-down family used to get shooters downhill or into catch-and-shoot rhythm.",
    "coachingTips": [
      "Attack the handoff downhill."
    ],
    "tags": [
      "dho",
      "set"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Miami",
        "players": [
          {
            "id": 2,
            "x": 8,
            "y": 44,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 38,
            "y": 40,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 38,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "pass",
            "fromPlayer": 2,
            "toPlayer": 5
          },
          {
            "kind": "move",
            "fromPlayer": 1,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 14,
              "y": 34
            }
          },
          {
            "kind": "move",
            "fromPlayer": 3,
            "parallel": true,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 62,
              "y": 16
            }
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "parallel": true,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 72,
              "y": 26
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 1,
            "forPlayer": 2,
            "to": {
              "x": 14,
              "y": 34
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "screen",
            "fromPlayer": 3,
            "forPlayer": 2,
            "parallel": true,
            "to": {
              "x": 62,
              "y": 16
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 2,
            "parallel": true,
            "to": {
              "x": 72,
              "y": 26
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "arc",
            "via": [
              {
                "x": 30,
                "y": 8
              },
              {
                "x": 55,
                "y": 8
              },
              {
                "x": 78,
                "y": 16
              }
            ],
            "to": {
              "x": 93,
              "y": 42
            }
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 22,
              "y": 38
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 5,
            "forPlayer": 1,
            "to": {
              "x": 22,
              "y": 38
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "move",
            "fromPlayer": 1,
            "style": "arc",
            "via": [
              {
                "x": 10,
                "y": 36
              }
            ],
            "to": {
              "x": 8,
              "y": 44
            }
          },
          {
            "kind": "pass",
            "fromPlayer": 5,
            "toPlayer": 1
          }
        ],
        "caption": "2 loops weak after the entry — 5 pins for 1 and hits the catch."
      }
    ]
  },
  {
    "id": "play-050",
    "slug": "moon",
    "index": 50,
    "name": "Moon",
    "aliases": [],
    "category": "set",
    "difficulty": "advanced",
    "definition": "Moon is a named set that typically creates a looping cut or screen path for a primary option.",
    "coachingTips": [
      "Maintain spacing on the weak side."
    ],
    "tags": [
      "set"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Moon",
        "players": [
          {
            "id": 2,
            "x": 8,
            "y": 44,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 38,
            "y": 40,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 38,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 3,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 62,
              "y": 16
            }
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "parallel": true,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 72,
              "y": 26
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 3,
            "forPlayer": 1,
            "to": {
              "x": 62,
              "y": 16
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 1,
            "parallel": true,
            "to": {
              "x": 72,
              "y": 26
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "move",
            "fromPlayer": 1,
            "style": "arc",
            "via": [
              {
                "x": 30,
                "y": 8
              },
              {
                "x": 55,
                "y": 8
              },
              {
                "x": 78,
                "y": 16
              }
            ],
            "to": {
              "x": 93,
              "y": 42
            }
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 20,
              "y": 44
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 5,
            "forPlayer": 2,
            "to": {
              "x": 20,
              "y": 44
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "dribble",
            "fromPlayer": 2,
            "style": "arc",
            "via": [
              {
                "x": 22,
                "y": 56
              }
            ],
            "to": {
              "x": 30,
              "y": 64
            }
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "parallel": true,
            "style": "line",
            "to": {
              "x": 50,
              "y": 12
            }
          }
        ],
        "caption": "1 loops weak — 5 ballscreens 2 and rolls to the rim."
      }
    ]
  },
  {
    "id": "play-051",
    "slug": "orlando",
    "index": 51,
    "name": "Orlando",
    "aliases": [
      "DHO Pin Down"
    ],
    "category": "handoff",
    "difficulty": "intermediate",
    "definition": "Orlando pairs a dribble handoff with a pin-down, combining two actions into one scoring sequence.",
    "coachingTips": [
      "Pin-down first, then flow into the DHO."
    ],
    "tags": [
      "dho",
      "pin-down"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Orlando",
        "players": [
          {
            "id": 3,
            "x": 30,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 70,
            "y": 64,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 3,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 72,
              "y": 56
            }
          },
          {
            "kind": "dribble",
            "fromPlayer": 1,
            "parallel": true,
            "style": "line",
            "to": {
              "x": 84,
              "y": 36
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 3,
            "forPlayer": 2,
            "to": {
              "x": 72,
              "y": 56
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "pass",
            "fromPlayer": 1,
            "toPlayer": 2
          },
          {
            "kind": "dribble",
            "fromPlayer": 2,
            "style": "arc",
            "via": [
              {
                "x": 78,
                "y": 58
              }
            ],
            "to": {
              "x": 50,
              "y": 70
            }
          }
        ],
        "caption": "3 pins at the elbow — 1 hands off to 2, who comes over the top."
      }
    ]
  },
  {
    "id": "play-052",
    "slug": "phoenix",
    "index": 52,
    "name": "Phoenix",
    "aliases": [],
    "category": "set",
    "difficulty": "advanced",
    "definition": "Phoenix is a named set emphasizing pace, spacing, and sequential screening for open threes.",
    "coachingTips": [
      "Sprint transitions into the set."
    ],
    "tags": [
      "set"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Phoenix",
        "players": [
          {
            "id": 2,
            "x": 8,
            "y": 44,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 30,
            "y": 64,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 84,
              "y": 32
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 5,
            "forPlayer": 3,
            "to": {
              "x": 84,
              "y": 32
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "move",
            "fromPlayer": 3,
            "style": "arc",
            "via": [
              {
                "x": 70,
                "y": 12
              }
            ],
            "to": {
              "x": 38,
              "y": 16
            }
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 74,
              "y": 58
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 5,
            "forPlayer": 1,
            "to": {
              "x": 74,
              "y": 58
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "move",
            "fromPlayer": 1,
            "style": "arc",
            "via": [
              {
                "x": 86,
                "y": 48
              }
            ],
            "to": {
              "x": 62,
              "y": 16
            }
          },
          {
            "kind": "pass",
            "fromPlayer": 4,
            "toPlayer": 5
          },
          {
            "kind": "dribble",
            "fromPlayer": 5,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 86,
              "y": 42
            }
          },
          {
            "kind": "move",
            "fromPlayer": 1,
            "parallel": true,
            "style": "line",
            "to": {
              "x": 93,
              "y": 42
            }
          },
          {
            "kind": "pass",
            "fromPlayer": 5,
            "toPlayer": 1
          }
        ],
        "caption": "5 screens both sides, then hands off to 1 on the right wing."
      }
    ]
  },
  {
    "id": "play-053",
    "slug": "pick-pop",
    "index": 53,
    "name": "Pick & Pop",
    "aliases": [],
    "category": "ball_screen",
    "difficulty": "intro",
    "definition": "Pick & pop is a ball screen where the screener relocates to space for a jump shot instead of rolling.",
    "coachingTips": [
      "Pop to your range immediately after contact."
    ],
    "tags": [
      "pnr",
      "3pt"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Setup",
        "players": [
          {
            "id": 1,
            "x": 18,
            "y": 48,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 96,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 38,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [],
        "caption": "1 on the left wing — 5 starts on the left block."
      },
      {
        "index": 1,
        "label": "Pick & pop",
        "players": [
          {
            "id": 1,
            "x": 18,
            "y": 48,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 96,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 38,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "arc",
            "showArrow": false,
            "via": [
              {
                "x": 50,
                "y": 24
              },
              {
                "x": 42,
                "y": 38
              }
            ],
            "to": {
              "x": 26,
              "y": 48
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 5,
            "forPlayer": 1,
            "to": {
              "x": 26,
              "y": 48
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "dribble",
            "fromPlayer": 1,
            "style": "arc",
            "parallel": true,
            "showArrow": false,
            "via": [
              {
                "x": 24,
                "y": 50
              }
            ],
            "to": {
              "x": 34,
              "y": 48
            }
          },
          {
            "kind": "dribble",
            "fromPlayer": 1,
            "style": "arc",
            "via": [
              {
                "x": 42,
                "y": 46
              }
            ],
            "to": {
              "x": 50,
              "y": 40
            }
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 16,
                "y": 36
              }
            ],
            "to": {
              "x": 8,
              "y": 32
            }
          }
        ],
        "caption": "Same ball-screen action — 5 pops to the left low wing instead of rolling."
      }
    ]
  },
  {
    "id": "play-054",
    "slug": "pick-roll",
    "index": 54,
    "name": "Pick & Roll",
    "aliases": [],
    "category": "ball_screen",
    "difficulty": "intro",
    "definition": "Pick & roll is a ball screen followed by the screener rolling to the rim while the handler attacks.",
    "coachingTips": [
      "Read the coverage: reject, split, or pocket pass."
    ],
    "tags": [
      "pnr"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Setup",
        "players": [
          {
            "id": 1,
            "x": 18,
            "y": 48,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 96,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 38,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [],
        "caption": "1 on the left wing — 5 starts on the left block."
      },
      {
        "index": 1,
        "label": "Pick & roll",
        "players": [
          {
            "id": 1,
            "x": 18,
            "y": 48,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 96,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 38,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "arc",
            "showArrow": false,
            "via": [
              {
                "x": 50,
                "y": 24
              },
              {
                "x": 42,
                "y": 38
              }
            ],
            "to": {
              "x": 26,
              "y": 48
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 5,
            "forPlayer": 1,
            "to": {
              "x": 26,
              "y": 48
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "dribble",
            "fromPlayer": 1,
            "style": "arc",
            "parallel": true,
            "showArrow": false,
            "via": [
              {
                "x": 24,
                "y": 50
              }
            ],
            "to": {
              "x": 34,
              "y": 48
            }
          },
          {
            "kind": "dribble",
            "fromPlayer": 1,
            "style": "arc",
            "via": [
              {
                "x": 42,
                "y": 46
              }
            ],
            "to": {
              "x": 50,
              "y": 40
            }
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 30,
                "y": 38
              },
              {
                "x": 36,
                "y": 24
              }
            ],
            "to": {
              "x": 42,
              "y": 12
            }
          }
        ],
        "caption": "5 curves into a sideline-parallel screen — 1 clears it, then 5 rolls."
      }
    ]
  },
  {
    "id": "play-055",
    "slug": "pinch-post",
    "index": 55,
    "name": "Pinch Post",
    "aliases": [],
    "category": "post",
    "difficulty": "intermediate",
    "definition": "Pinch post feeds the elbow/high post, then plays two-man game (cut, handoff, or rip) from there.",
    "coachingTips": [
      "Elbow catch must see both sides."
    ],
    "tags": [
      "post",
      "two-man"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Pinch Post",
        "players": [
          {
            "id": 2,
            "x": 4,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 8,
            "y": 44,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 38,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 50,
            "y": 82,
            "hasBall": true,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "line",
            "to": {
              "x": 62,
              "y": 40
            }
          },
          {
            "kind": "pass",
            "fromPlayer": 1,
            "toPlayer": 5
          }
        ],
        "caption": "5 flashes to the right elbow — 1 hits the entry pass."
      }
    ]
  },
  {
    "id": "play-056",
    "slug": "pistol",
    "index": 56,
    "name": "Pistol",
    "aliases": [],
    "category": "set",
    "difficulty": "intermediate",
    "definition": "Pistol is early-offense side action combining a wing catch with a drag/DHO or ball screen.",
    "coachingTips": [
      "Keep it early — don’t let the defense set."
    ],
    "tags": [
      "early",
      "dho"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Pistol",
        "players": [
          {
            "id": 3,
            "x": 8,
            "y": 30,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 30,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 10,
            "y": 78,
            "hasBall": true,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 3,
            "style": "line",
            "to": {
              "x": 18,
              "y": 44
            }
          },
          {
            "kind": "pass",
            "fromPlayer": 1,
            "toPlayer": 3
          },
          {
            "kind": "move",
            "fromPlayer": 1,
            "style": "line",
            "to": {
              "x": 14,
              "y": 48
            }
          },
          {
            "kind": "pass",
            "fromPlayer": 3,
            "toPlayer": 1
          },
          {
            "kind": "dribble",
            "fromPlayer": 1,
            "style": "arc",
            "via": [
              {
                "x": 22,
                "y": 28
              }
            ],
            "to": {
              "x": 42,
              "y": 12
            }
          }
        ],
        "caption": "3 steps in front of the wing — DHO to 1, who attacks the rim."
      }
    ]
  },
  {
    "id": "play-057",
    "slug": "piston",
    "index": 57,
    "name": "Piston",
    "aliases": [
      "Iverson"
    ],
    "category": "set",
    "difficulty": "advanced",
    "definition": "Piston (Iverson) cuts a player across staggered screens along the free-throw line extended.",
    "coachingTips": [
      "Come off tight — no looping wide."
    ],
    "tags": [
      "iverson",
      "stagger"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Piston",
        "players": [
          {
            "id": 3,
            "x": 8,
            "y": 44,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 38,
            "y": 40,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 62,
            "y": 40,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 50,
            "y": 82,
            "hasBall": true,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 38,
              "y": 48
            }
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "parallel": true,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 62,
              "y": 48
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 5,
            "forPlayer": 3,
            "to": {
              "x": 38,
              "y": 48
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 3,
            "parallel": true,
            "to": {
              "x": 62,
              "y": 48
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "move",
            "fromPlayer": 3,
            "style": "arc",
            "via": [
              {
                "x": 50,
                "y": 56
              }
            ],
            "to": {
              "x": 93,
              "y": 42
            }
          },
          {
            "kind": "move",
            "fromPlayer": 2,
            "parallel": true,
            "style": "line",
            "to": {
              "x": 4,
              "y": 8
            }
          },
          {
            "kind": "pass",
            "fromPlayer": 1,
            "toPlayer": 3
          }
        ],
        "caption": "4 and 5 step up — 3 comes over the top as 2 clears, then the skip."
      }
    ]
  },
  {
    "id": "play-058",
    "slug": "pitch",
    "index": 58,
    "name": "Pitch",
    "aliases": [],
    "category": "handoff",
    "difficulty": "intro",
    "definition": "A pitch is a quick handoff or short pass exchange, often in transition or as a pitch-ahead.",
    "coachingTips": [
      "Pitch ahead before the defense loads."
    ],
    "tags": [
      "handoff",
      "transition"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Pitch",
        "players": [
          {
            "id": 1,
            "x": 50,
            "y": 82,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 96,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "dribble",
            "fromPlayer": 1,
            "style": "arc",
            "via": [
              {
                "x": 72,
                "y": 48
              }
            ],
            "to": {
              "x": 62,
              "y": 16
            }
          },
          {
            "kind": "move",
            "fromPlayer": 2,
            "parallel": true,
            "style": "line",
            "to": {
              "x": 93,
              "y": 42
            }
          },
          {
            "kind": "pass",
            "fromPlayer": 1,
            "toPlayer": 2
          }
        ],
        "caption": "1 attacks the right block as 2 lifts — then the pitch."
      }
    ]
  },
  {
    "id": "play-059",
    "slug": "point",
    "index": 59,
    "name": "Point",
    "aliases": [],
    "category": "set",
    "difficulty": "intermediate",
    "definition": "Point is a named entry/set that starts with the point initiating screening or cutting sequences.",
    "coachingTips": [
      "Point must dictate tempo with the first pass."
    ],
    "tags": [
      "set"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Point",
        "players": [
          {
            "id": 3,
            "x": 8,
            "y": 44,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 30,
            "y": 64,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 38,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 44,
              "y": 24
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 5,
            "to": {
              "x": 44,
              "y": 24
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "arc",
            "via": [
              {
                "x": 52,
                "y": 22
              }
            ],
            "to": {
              "x": 62,
              "y": 40
            }
          },
          {
            "kind": "pass",
            "fromPlayer": 1,
            "toPlayer": 5
          }
        ],
        "caption": "4 pins for 5 — 5 flashes to the right elbow for the entry."
      }
    ]
  },
  {
    "id": "play-060",
    "slug": "post-cutting",
    "index": 60,
    "name": "Post Cutting",
    "aliases": [],
    "category": "post",
    "difficulty": "intermediate",
    "definition": "Post cutting uses the post as a hub — cutters move off the post catch for layups, kick-outs, or reseals.",
    "coachingTips": [
      "Cut after the catch, not before."
    ],
    "tags": [
      "post",
      "cut"
    ],
    "frames": [
      {
        "index": 0,
        "label": "First cutter",
        "players": [
          {
            "id": 5,
            "x": 62,
            "y": 16,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 30,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 8,
            "y": 44,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 62,
              "y": 40
            }
          },
          {
            "kind": "move",
            "fromPlayer": 1,
            "parallel": true,
            "style": "line",
            "to": {
              "x": 93,
              "y": 42
            }
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "parallel": true,
            "style": "line",
            "to": {
              "x": 70,
              "y": 64
            }
          },
          {
            "kind": "move",
            "fromPlayer": 3,
            "parallel": true,
            "style": "line",
            "to": {
              "x": 30,
              "y": 64
            }
          },
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "line",
            "to": {
              "x": 38,
              "y": 16
            }
          }
        ],
        "caption": "2 cuts elbow-to-block — 1, 4, and 3 fill behind."
      },
      {
        "index": 1,
        "label": "Second cutter",
        "players": [
          {
            "id": 5,
            "x": 62,
            "y": 16,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 30,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 8,
            "y": 44,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "line",
            "to": {
              "x": 96,
              "y": 8
            }
          },
          {
            "kind": "move",
            "fromPlayer": 1,
            "parallel": true,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 62,
              "y": 40
            }
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "parallel": true,
            "style": "line",
            "to": {
              "x": 70,
              "y": 64
            }
          },
          {
            "kind": "move",
            "fromPlayer": 3,
            "parallel": true,
            "style": "line",
            "to": {
              "x": 30,
              "y": 64
            }
          },
          {
            "kind": "move",
            "fromPlayer": 1,
            "style": "line",
            "to": {
              "x": 38,
              "y": 16
            }
          }
        ],
        "caption": "2 spaces to the corner — 1 cuts elbow-to-block as 4 and 3 fill."
      },
      {
        "index": 2,
        "label": "Third cutter",
        "players": [
          {
            "id": 5,
            "x": 62,
            "y": 16,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 30,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 8,
            "y": 44,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "line",
            "to": {
              "x": 96,
              "y": 8
            }
          },
          {
            "kind": "move",
            "fromPlayer": 1,
            "parallel": true,
            "style": "line",
            "to": {
              "x": 93,
              "y": 42
            }
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "parallel": true,
            "style": "line",
            "to": {
              "x": 38,
              "y": 16
            }
          },
          {
            "kind": "move",
            "fromPlayer": 3,
            "parallel": true,
            "style": "line",
            "to": {
              "x": 50,
              "y": 70
            }
          }
        ],
        "caption": "2 to the corner — 4 cuts to the block as 1 and 3 refill."
      },
      {
        "index": 3,
        "label": "Screen & cut",
        "players": [
          {
            "id": 5,
            "x": 62,
            "y": 16,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 30,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 8,
            "y": 44,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 78,
              "y": 58
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 2,
            "forPlayer": 1,
            "to": {
              "x": 78,
              "y": 58
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "move",
            "fromPlayer": 1,
            "style": "arc",
            "via": [
              {
                "x": 88,
                "y": 56
              }
            ],
            "to": {
              "x": 93,
              "y": 42
            }
          },
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "line",
            "to": {
              "x": 38,
              "y": 16
            }
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "parallel": true,
            "style": "line",
            "to": {
              "x": 70,
              "y": 64
            }
          },
          {
            "kind": "move",
            "fromPlayer": 3,
            "parallel": true,
            "style": "line",
            "to": {
              "x": 30,
              "y": 64
            }
          }
        ],
        "caption": "2 screens for 1 to the wing, then cuts to the block as 4 and 3 fill."
      }
    ]
  },
  {
    "id": "play-061",
    "slug": "power",
    "index": 61,
    "name": "Power",
    "aliases": [],
    "category": "ball_screen",
    "difficulty": "intermediate",
    "definition": "Power is a strong-side ball-screen attack designed to create a downhill drive or dump-off.",
    "coachingTips": [
      "Big seals the roller lane after the screen."
    ],
    "tags": [
      "pnr"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Power",
        "players": [
          {
            "id": 3,
            "x": 8,
            "y": 44,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 50,
            "y": 82,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 38,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "pass",
            "fromPlayer": 1,
            "toPlayer": 2
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 44,
              "y": 18
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 5,
            "to": {
              "x": 44,
              "y": 18
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "arc",
            "via": [
              {
                "x": 50,
                "y": 28
              }
            ],
            "to": {
              "x": 62,
              "y": 16
            }
          }
        ],
        "caption": "1 hits 2 — 4 cross-screens for 5 to the right block."
      }
    ]
  },
  {
    "id": "play-062",
    "slug": "power-ram",
    "index": 62,
    "name": "Power Ram",
    "aliases": [],
    "category": "ball_screen",
    "difficulty": "advanced",
    "definition": "Power Ram combines a ram screen into a power ball-screen look for a downhill advantage.",
    "coachingTips": [
      "Ram timing must arrive as the handler commits."
    ],
    "tags": [
      "ram",
      "pnr"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Power Ram",
        "players": [
          {
            "id": 3,
            "x": 8,
            "y": 44,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 50,
            "y": 82,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 38,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 1,
            "style": "line",
            "to": {
              "x": 30,
              "y": 64
            }
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 44,
              "y": 18
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 5,
            "to": {
              "x": 44,
              "y": 18
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "arc",
            "showArrow": false,
            "via": [
              {
                "x": 50,
                "y": 28
              },
              {
                "x": 70,
                "y": 36
              }
            ],
            "to": {
              "x": 82,
              "y": 42
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 5,
            "forPlayer": 2,
            "to": {
              "x": 82,
              "y": 42
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "dribble",
            "fromPlayer": 2,
            "style": "arc",
            "via": [
              {
                "x": 78,
                "y": 52
              }
            ],
            "to": {
              "x": 62,
              "y": 40
            }
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "parallel": true,
            "style": "line",
            "to": {
              "x": 55,
              "y": 14
            }
          }
        ],
        "caption": "4 rams 5 into the ball screen — 2 turns the corner to the right elbow as 5 rolls."
      }
    ]
  },
  {
    "id": "play-063",
    "slug": "ram",
    "index": 63,
    "name": "Ram",
    "aliases": [],
    "category": "ball_screen",
    "difficulty": "intermediate",
    "definition": "A ram is a screen set for the screener — freeing the big to sprint into a ball screen with momentum.",
    "coachingTips": [
      "Ram the big into the PNR — don’t jog it."
    ],
    "tags": [
      "ram",
      "pnr"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Ram",
        "players": [
          {
            "id": 3,
            "x": 4,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 38,
            "y": 40,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 62,
            "y": 40,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 50,
            "y": 82,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 96,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 22,
              "y": 28
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 3,
            "to": {
              "x": 22,
              "y": 28
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "move",
            "fromPlayer": 3,
            "style": "arc",
            "showArrow": false,
            "via": [
              {
                "x": 14,
                "y": 40
              }
            ],
            "to": {
              "x": 38,
              "y": 76
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 3,
            "forPlayer": 1,
            "to": {
              "x": 38,
              "y": 76
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "dribble",
            "fromPlayer": 1,
            "style": "arc",
            "via": [
              {
                "x": 28,
                "y": 78
              }
            ],
            "to": {
              "x": 8,
              "y": 44
            }
          }
        ],
        "caption": "4 rams 3 into the ball screen — 1 turns the corner to the left wing."
      }
    ]
  },
  {
    "id": "play-064",
    "slug": "ram-double",
    "index": 64,
    "name": "Ram Double",
    "aliases": [],
    "category": "ball_screen",
    "difficulty": "advanced",
    "definition": "Ram Double uses two ram-style screens or a double action to free the ball-screen setter.",
    "coachingTips": [
      "Second ram is the misdirection."
    ],
    "tags": [
      "ram"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Ram Double",
        "players": [
          {
            "id": 3,
            "x": 4,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 38,
            "y": 40,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 62,
            "y": 40,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 50,
            "y": 82,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 96,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 22,
              "y": 28
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 3,
            "to": {
              "x": 22,
              "y": 28
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "move",
            "fromPlayer": 3,
            "style": "arc",
            "showArrow": false,
            "via": [
              {
                "x": 14,
                "y": 40
              }
            ],
            "to": {
              "x": 38,
              "y": 76
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 3,
            "forPlayer": 1,
            "to": {
              "x": 38,
              "y": 76
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 28,
              "y": 68
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 1,
            "to": {
              "x": 28,
              "y": 68
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "dribble",
            "fromPlayer": 1,
            "style": "arc",
            "via": [
              {
                "x": 28,
                "y": 78
              }
            ],
            "to": {
              "x": 8,
              "y": 44
            }
          }
        ],
        "caption": "Same ram — 4 trails behind 3 for the double ball screen."
      }
    ]
  },
  {
    "id": "play-065",
    "slug": "re-screen",
    "index": 65,
    "name": "Re-Screen",
    "aliases": [],
    "category": "ball_screen",
    "difficulty": "intermediate",
    "definition": "A re-screen is a second ball screen after the first is rejected, slipped, or covered.",
    "coachingTips": [
      "Reset spacing before the second screen."
    ],
    "tags": [
      "pnr"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Re-Screen",
        "players": [
          {
            "id": 3,
            "x": 4,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 30,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 93,
            "y": 42,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 96,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 18,
              "y": 36
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 3,
            "to": {
              "x": 18,
              "y": 36
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "move",
            "fromPlayer": 3,
            "style": "arc",
            "via": [
              {
                "x": 10,
                "y": 40
              }
            ],
            "to": {
              "x": 30,
              "y": 64
            }
          },
          {
            "kind": "move",
            "fromPlayer": 3,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 22,
              "y": 44
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 3,
            "forPlayer": 4,
            "to": {
              "x": 22,
              "y": 44
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "arc",
            "via": [
              {
                "x": 12,
                "y": 48
              }
            ],
            "to": {
              "x": 30,
              "y": 64
            }
          }
        ],
        "caption": "4 pins for 3 to the slot — then they flip and re-screen."
      }
    ]
  },
  {
    "id": "play-066",
    "slug": "reverse-seal",
    "index": 66,
    "name": "Reverse Seal",
    "aliases": [],
    "category": "post",
    "difficulty": "advanced",
    "definition": "A reverse seal flips the post sealing angle to catch on the opposite shoulder or reverse pivot.",
    "coachingTips": [
      "Feel the defender, then reverse the pin."
    ],
    "tags": [
      "post"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Reverse Seal",
        "players": [
          {
            "id": 3,
            "x": 8,
            "y": 44,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 30,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 15,
            "x": 66,
            "y": 20,
            "hasBall": false,
            "isDefense": true
          }
        ],
        "actions": [
          {
            "kind": "pass",
            "fromPlayer": 2,
            "toPlayer": 1
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "line",
            "to": {
              "x": 55,
              "y": 10
            }
          },
          {
            "kind": "pass",
            "fromPlayer": 1,
            "toPlayer": 5
          }
        ],
        "caption": "2 reverses to 1 — 5 seals to the rim for the post entry."
      }
    ]
  },
  {
    "id": "play-067",
    "slug": "rip",
    "index": 67,
    "name": "Rip",
    "aliases": [],
    "category": "cut",
    "difficulty": "intermediate",
    "definition": "A rip is a hard cut off a post or elbow catch, ripping toward the rim or baseline.",
    "coachingTips": [
      "Rip off the defender’s high side."
    ],
    "tags": [
      "cut",
      "post"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Rip",
        "players": [
          {
            "id": 2,
            "x": 4,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 30,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 70,
            "y": 64,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 96,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 18,
              "y": 36
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 2,
            "to": {
              "x": 18,
              "y": 36
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "arc",
            "via": [
              {
                "x": 10,
                "y": 40
              }
            ],
            "to": {
              "x": 30,
              "y": 64
            }
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 28,
              "y": 34
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 5,
            "forPlayer": 4,
            "to": {
              "x": 28,
              "y": 34
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "arc",
            "via": [
              {
                "x": 42,
                "y": 14
              }
            ],
            "to": {
              "x": 62,
              "y": 16
            }
          }
        ],
        "caption": "4 pins for 2 — then 5 screens for 4’s rip to the block."
      }
    ]
  },
  {
    "id": "play-068",
    "slug": "rip-double",
    "index": 68,
    "name": "Rip Double",
    "aliases": [],
    "category": "screen",
    "difficulty": "advanced",
    "definition": "Rip Double layers a rip cut with double-screen assistance for the cutter.",
    "coachingTips": [
      "Screens must land as the rip starts."
    ],
    "tags": [
      "cut",
      "screen"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Rip Double",
        "players": [
          {
            "id": 2,
            "x": 4,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 30,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 70,
            "y": 64,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 96,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 18,
              "y": 36
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 2,
            "to": {
              "x": 18,
              "y": 36
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "arc",
            "via": [
              {
                "x": 10,
                "y": 40
              }
            ],
            "to": {
              "x": 30,
              "y": 64
            }
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 28,
              "y": 34
            }
          },
          {
            "kind": "move",
            "fromPlayer": 3,
            "parallel": true,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 42,
              "y": 26
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 5,
            "forPlayer": 4,
            "to": {
              "x": 28,
              "y": 34
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "screen",
            "fromPlayer": 3,
            "forPlayer": 4,
            "parallel": true,
            "to": {
              "x": 42,
              "y": 26
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "arc",
            "via": [
              {
                "x": 42,
                "y": 14
              }
            ],
            "to": {
              "x": 62,
              "y": 16
            }
          }
        ],
        "caption": "Same rip — 3 doubles behind 5 as 4 cuts to the block."
      }
    ]
  },
  {
    "id": "play-069",
    "slug": "rocket",
    "index": 69,
    "name": "Rocket",
    "aliases": [],
    "category": "set",
    "difficulty": "advanced",
    "definition": "Rocket is a named quick-hitting action designed to create an early open look off transition or entry.",
    "coachingTips": [
      "Play it fast — hesitation kills rocket."
    ],
    "tags": [
      "set"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Rocket",
        "players": [
          {
            "id": 5,
            "x": 38,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 8,
            "y": 44,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 96,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 15,
            "x": 42,
            "y": 20,
            "hasBall": false,
            "isDefense": true
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 22,
              "y": 48
            }
          },
          {
            "kind": "move",
            "fromPlayer": 15,
            "parallel": true,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 28,
              "y": 48
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 5,
            "forPlayer": 2,
            "to": {
              "x": 22,
              "y": 48
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "dribble",
            "fromPlayer": 2,
            "style": "arc",
            "via": [
              {
                "x": 24,
                "y": 58
              }
            ],
            "to": {
              "x": 30,
              "y": 64
            }
          },
          {
            "kind": "move",
            "fromPlayer": 15,
            "parallel": true,
            "style": "line",
            "to": {
              "x": 32,
              "y": 56
            }
          },
          {
            "kind": "pass",
            "fromPlayer": 2,
            "toPlayer": 4
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "line",
            "to": {
              "x": 48,
              "y": 18
            }
          },
          {
            "kind": "pass",
            "fromPlayer": 4,
            "toPlayer": 5
          }
        ],
        "caption": "2 comes off the screen, kicks to 4 — 5 rolls for the pocket pass."
      }
    ]
  },
  {
    "id": "play-070",
    "slug": "roll-replace",
    "index": 70,
    "name": "Roll/Replace",
    "aliases": [
      "Trade"
    ],
    "category": "ball_screen",
    "difficulty": "intermediate",
    "definition": "Roll/Replace (trade) has the roller dive while another big or wing replaces behind into space.",
    "coachingTips": [
      "Replace as soon as the roll clears the paint."
    ],
    "tags": [
      "pnr",
      "spacing"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Roll/Replace",
        "players": [
          {
            "id": 3,
            "x": 4,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 30,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 72,
            "y": 76,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 96,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 52,
              "y": 72
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 1,
            "to": {
              "x": 52,
              "y": 72
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "dribble",
            "fromPlayer": 1,
            "style": "arc",
            "via": [
              {
                "x": 52,
                "y": 82
              }
            ],
            "to": {
              "x": 30,
              "y": 64
            }
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "line",
            "to": {
              "x": 38,
              "y": 16
            }
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "parallel": true,
            "style": "line",
            "to": {
              "x": 70,
              "y": 64
            }
          }
        ],
        "caption": "4 screens for 1, rolls — 5 replaces into the right slot."
      }
    ]
  },
  {
    "id": "play-071",
    "slug": "roll-short-roll",
    "index": 71,
    "name": "Roll/Short Roll",
    "aliases": [
      "Hoiberg Roll"
    ],
    "category": "ball_screen",
    "difficulty": "intermediate",
    "definition": "A short roll stops above the charge circle as a passer/connector instead of finishing at the rim.",
    "coachingTips": [
      "Short roll = playmaker — find the kick-out."
    ],
    "tags": [
      "pnr"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Roll/Short Roll",
        "players": [
          {
            "id": 3,
            "x": 4,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 30,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 72,
            "y": 76,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 96,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 52,
              "y": 72
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 1,
            "to": {
              "x": 52,
              "y": 72
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "dribble",
            "fromPlayer": 1,
            "style": "arc",
            "via": [
              {
                "x": 52,
                "y": 82
              }
            ],
            "to": {
              "x": 30,
              "y": 64
            }
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "line",
            "to": {
              "x": 54,
              "y": 40
            }
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "parallel": true,
            "style": "line",
            "to": {
              "x": 38,
              "y": 16
            }
          }
        ],
        "caption": "Same ball screen — 4 short-rolls to the elbow as 5 fills the block."
      }
    ]
  },
  {
    "id": "play-072",
    "slug": "rub",
    "index": 72,
    "name": "Rub",
    "aliases": [],
    "category": "screen",
    "difficulty": "intermediate",
    "definition": "A rub is a moving brush screen — light contact used to free a cutter without a full stationary hold.",
    "coachingTips": [
      "Keep moving legally through the rub."
    ],
    "tags": [
      "screen"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Rub",
        "players": [
          {
            "id": 3,
            "x": 8,
            "y": 44,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 30,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 70,
            "y": 64,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "line",
            "to": {
              "x": 62,
              "y": 40
            }
          },
          {
            "kind": "dribble",
            "fromPlayer": 1,
            "style": "line",
            "to": {
              "x": 38,
              "y": 40
            }
          },
          {
            "kind": "move",
            "fromPlayer": 3,
            "parallel": true,
            "style": "line",
            "to": {
              "x": 4,
              "y": 8
            }
          }
        ],
        "caption": "4 flashes the right elbow as 1 attacks left and 3 spaces to the corner."
      }
    ]
  },
  {
    "id": "play-073",
    "slug": "rub-double",
    "index": 73,
    "name": "Rub Double",
    "aliases": [],
    "category": "screen",
    "difficulty": "advanced",
    "definition": "Rub Double uses two consecutive rub screens to free a cutter into space.",
    "coachingTips": [
      "Chain the rubs without traveling wide."
    ],
    "tags": [
      "screen"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Rub Double",
        "players": [
          {
            "id": 3,
            "x": 8,
            "y": 44,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 30,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 1,
            "style": "line",
            "to": {
              "x": 96,
              "y": 8
            }
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "parallel": true,
            "style": "line",
            "to": {
              "x": 78,
              "y": 30
            }
          },
          {
            "kind": "dribble",
            "fromPlayer": 2,
            "style": "arc",
            "via": [
              {
                "x": 84,
                "y": 48
              }
            ],
            "to": {
              "x": 50,
              "y": 40
            }
          }
        ],
        "caption": "1 and 4 rub clear — 2 attacks middle off the double brush."
      }
    ]
  },
  {
    "id": "play-074",
    "slug": "runner",
    "index": 74,
    "name": "Runner",
    "aliases": [],
    "category": "cut",
    "difficulty": "intermediate",
    "definition": "A runner sprints a designated path (often baseline or slot) into a screen or scoring catch.",
    "coachingTips": [
      "Full speed — jogging runners get trailed."
    ],
    "tags": [
      "cut"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Runner",
        "players": [
          {
            "id": 3,
            "x": 8,
            "y": 44,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 50,
            "y": 82,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 50,
            "y": 40,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 3,
            "style": "arc",
            "via": [
              {
                "x": 20,
                "y": 8
              },
              {
                "x": 50,
                "y": 8
              },
              {
                "x": 78,
                "y": 10
              }
            ],
            "to": {
              "x": 96,
              "y": 8
            }
          }
        ],
        "caption": "3 runs the baseline under 5 into the right corner."
      }
    ]
  },
  {
    "id": "play-075",
    "slug": "scissor",
    "index": 75,
    "name": "Scissor",
    "aliases": [],
    "category": "cut",
    "difficulty": "intermediate",
    "definition": "Scissor cuts are crossing cuts that slice past each other off a post or high stack.",
    "coachingTips": [
      "Cross tight — leave no gap for a switch."
    ],
    "tags": [
      "cut"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Scissor",
        "players": [
          {
            "id": 3,
            "x": 8,
            "y": 44,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 50,
            "y": 70,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 38,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 62,
            "y": 40,
            "hasBall": true,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 1,
            "style": "arc",
            "via": [
              {
                "x": 74,
                "y": 48
              }
            ],
            "to": {
              "x": 68,
              "y": 22
            }
          },
          {
            "kind": "move",
            "fromPlayer": 2,
            "parallel": true,
            "style": "arc",
            "via": [
              {
                "x": 70,
                "y": 48
              }
            ],
            "to": {
              "x": 50,
              "y": 34
            }
          }
        ],
        "caption": "1 and 2 scissor off 5 looking for the handoff."
      }
    ]
  },
  {
    "id": "play-076",
    "slug": "shallow-cut",
    "index": 76,
    "name": "Shallow Cut",
    "aliases": [],
    "category": "cut",
    "difficulty": "intro",
    "definition": "A shallow cut is a short exchange cut across the perimeter (often slot-to-wing) to relocate the ball handler.",
    "coachingTips": [
      "Cut shallow, then space deep."
    ],
    "tags": [
      "cut",
      "spacing"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Shallow to corner",
        "players": [
          {
            "id": 3,
            "x": 8,
            "y": 44,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 30,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 1,
            "style": "line",
            "to": {
              "x": 96,
              "y": 8
            }
          }
        ],
        "caption": "1 shallow-cuts to the right corner."
      },
      {
        "index": 1,
        "label": "Shallow to wing",
        "players": [
          {
            "id": 3,
            "x": 4,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 30,
            "y": 64,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 1,
            "style": "line",
            "to": {
              "x": 8,
              "y": 44
            }
          }
        ],
        "caption": "1 shallow-cuts across to the left wing."
      }
    ]
  },
  {
    "id": "play-077",
    "slug": "short-roll",
    "index": 77,
    "name": "Short Roll",
    "aliases": [
      "Draymond Roll"
    ],
    "category": "ball_screen",
    "difficulty": "intermediate",
    "definition": "A short roll (Draymond roll) is a playmaking roll to the nail/elbow area to dish rather dunk.",
    "coachingTips": [
      "Catch, pivot, and find the open man."
    ],
    "tags": [
      "pnr",
      "pass"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Short Roll",
        "players": [
          {
            "id": 3,
            "x": 4,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 40,
            "y": 70,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 74,
            "y": 66,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 96,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 52,
              "y": 68
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 1,
            "to": {
              "x": 52,
              "y": 68
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "dribble",
            "fromPlayer": 1,
            "style": "arc",
            "via": [
              {
                "x": 52,
                "y": 78
              }
            ],
            "to": {
              "x": 70,
              "y": 64
            }
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "line",
            "to": {
              "x": 50,
              "y": 50
            }
          }
        ],
        "caption": "4 screens for 1 — then short-rolls above the foul line."
      }
    ]
  },
  {
    "id": "play-078",
    "slug": "shuffle",
    "index": 78,
    "name": "Shuffle",
    "aliases": [
      "Badger"
    ],
    "category": "set",
    "difficulty": "advanced",
    "definition": "Shuffle/Badger is a continuity-style action with shuffle cuts off post screens and weak-side motion.",
    "coachingTips": [
      "Cut off the post screener’s hip."
    ],
    "tags": [
      "continuity"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Above",
        "players": [
          {
            "id": 3,
            "x": 8,
            "y": 44,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 30,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 78,
              "y": 28
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 5,
            "forPlayer": 2,
            "to": {
              "x": 78,
              "y": 28
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 86,
                "y": 40
              },
              {
                "x": 70,
                "y": 40
              },
              {
                "x": 52,
                "y": 28
              }
            ],
            "to": {
              "x": 38,
              "y": 16
            }
          }
        ],
        "caption": "5 screens for 2 — 2 shuffle-cuts above to the left block."
      },
      {
        "index": 1,
        "label": "Below",
        "players": [
          {
            "id": 3,
            "x": 8,
            "y": 44,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 30,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 78,
              "y": 28
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 5,
            "forPlayer": 2,
            "to": {
              "x": 78,
              "y": 28
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 86,
                "y": 24
              },
              {
                "x": 70,
                "y": 12
              },
              {
                "x": 52,
                "y": 10
              }
            ],
            "to": {
              "x": 38,
              "y": 16
            }
          }
        ],
        "caption": "5 screens for 2 — 2 shuffle-cuts below to the left block."
      }
    ]
  },
  {
    "id": "play-079",
    "slug": "slash",
    "index": 79,
    "name": "Slash",
    "aliases": [
      "Open"
    ],
    "category": "cut",
    "difficulty": "intro",
    "definition": "A slash (open) is an aggressive drive cut toward the rim into open space.",
    "coachingTips": [
      "Slash when help is late or loaded elsewhere."
    ],
    "tags": [
      "cut",
      "drive"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Slash",
        "players": [
          {
            "id": 3,
            "x": 4,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 8,
            "y": 44,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 12,
            "x": 72,
            "y": 40,
            "hasBall": false,
            "isDefense": true
          },
          {
            "id": 5,
            "x": 38,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "arc",
            "via": [
              {
                "x": 84,
                "y": 52
              },
              {
                "x": 68,
                "y": 52
              },
              {
                "x": 56,
                "y": 42
              }
            ],
            "to": {
              "x": 50,
              "y": 32
            }
          },
          {
            "kind": "pass",
            "fromPlayer": 1,
            "toPlayer": 2
          }
        ],
        "caption": "2 cuts above help into the lane — 1 hits 2."
      }
    ]
  },
  {
    "id": "play-080",
    "slug": "slice",
    "index": 80,
    "name": "Slice",
    "aliases": [],
    "category": "cut",
    "difficulty": "intermediate",
    "definition": "A slice is a diagonal cut through the defense, often from wing to opposite block or nail.",
    "coachingTips": [
      "Slice behind the help, not into it."
    ],
    "tags": [
      "cut"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Slice",
        "players": [
          {
            "id": 2,
            "x": 4,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 8,
            "y": 44,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 38,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 96,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 93,
            "y": 42,
            "hasBall": true,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "arc",
            "via": [
              {
                "x": 28,
                "y": 8
              },
              {
                "x": 48,
                "y": 12
              },
              {
                "x": 52,
                "y": 36
              }
            ],
            "to": {
              "x": 50,
              "y": 68
            }
          }
        ],
        "caption": "2 slices below 4 up to the top of the key."
      }
    ]
  },
  {
    "id": "play-081",
    "slug": "slide",
    "index": 81,
    "name": "Slide",
    "aliases": [],
    "category": "spacing",
    "difficulty": "intro",
    "definition": "A slide is a short lateral relocate to maintain spacing or open a passing lane.",
    "coachingTips": [
      "Slide as the ball moves — don’t ball-watch."
    ],
    "tags": [
      "spacing"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Slide",
        "players": [
          {
            "id": 2,
            "x": 4,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 96,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 50,
            "y": 82,
            "hasBall": true,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 3,
            "style": "arc",
            "via": [
              {
                "x": 78,
                "y": 58
              }
            ],
            "to": {
              "x": 50,
              "y": 68
            }
          },
          {
            "kind": "dribble",
            "fromPlayer": 1,
            "style": "line",
            "to": {
              "x": 70,
              "y": 64
            }
          },
          {
            "kind": "move",
            "fromPlayer": 3,
            "style": "arc",
            "via": [
              {
                "x": 28,
                "y": 64
              }
            ],
            "to": {
              "x": 8,
              "y": 44
            }
          },
          {
            "kind": "pass",
            "fromPlayer": 1,
            "toPlayer": 3
          }
        ],
        "caption": "3 slides across the top to the left wing — 1 fills the right slot and hits 3."
      }
    ]
  },
  {
    "id": "play-082",
    "slug": "slip",
    "index": 82,
    "name": "Slip",
    "aliases": [
      "Silver"
    ],
    "category": "ball_screen",
    "difficulty": "intermediate",
    "definition": "A slip (silver) is when the screener abandons the screen early and cuts to the rim as the defense overplays.",
    "coachingTips": [
      "Slip when you feel the switch/hedge early."
    ],
    "tags": [
      "pnr"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Slip",
        "players": [
          {
            "id": 1,
            "x": 4,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 8,
            "y": 44,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 30,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 15,
            "x": 68,
            "y": 20,
            "hasBall": false,
            "isDefense": true
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 12,
            "x": 86,
            "y": 40,
            "hasBall": false,
            "isDefense": true
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 80,
              "y": 46
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 5,
            "forPlayer": 2,
            "to": {
              "x": 80,
              "y": 46
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "move",
            "fromPlayer": 15,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 74,
                "y": 36
              }
            ],
            "to": {
              "x": 84,
              "y": 50
            }
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "arc",
            "via": [
              {
                "x": 62,
                "y": 32
              }
            ],
            "to": {
              "x": 50,
              "y": 18
            }
          },
          {
            "kind": "pass",
            "fromPlayer": 2,
            "toPlayer": 5
          }
        ],
        "caption": "5 fakes the ball screen, slips to the rim as the defender hedges — 2 hits 5."
      },
      {
        "index": 1,
        "label": "Trail",
        "players": [
          {
            "id": 2,
            "x": 8,
            "y": 44,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 38,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 30,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "arc",
            "showArrow": false,
            "via": [
              {
                "x": 78,
                "y": 56
              }
            ],
            "to": {
              "x": 84,
              "y": 50
            }
          },
          {
            "kind": "move",
            "fromPlayer": 1,
            "parallel": true,
            "style": "arc",
            "showArrow": false,
            "via": [
              {
                "x": 48,
                "y": 68
              }
            ],
            "to": {
              "x": 66,
              "y": 60
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 3,
            "to": {
              "x": 84,
              "y": 50
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "screen",
            "fromPlayer": 1,
            "forPlayer": 3,
            "parallel": true,
            "to": {
              "x": 66,
              "y": 60
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "move",
            "fromPlayer": 3,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 90,
                "y": 52
              },
              {
                "x": 82,
                "y": 62
              },
              {
                "x": 72,
                "y": 72
              }
            ],
            "to": {
              "x": 50,
              "y": 68
            }
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "arc",
            "via": [
              {
                "x": 68,
                "y": 36
              }
            ],
            "to": {
              "x": 50,
              "y": 18
            }
          }
        ],
        "caption": "1 and 4 trail-screen for 3 — 3 comes over the top as 4 slips to the rim."
      }
    ]
  },
  {
    "id": "play-083",
    "slug": "slot-screen",
    "index": 83,
    "name": "Slot Screen",
    "aliases": [],
    "category": "screen",
    "difficulty": "intermediate",
    "definition": "A slot screen is set in the slot area for a ball handler or cutter coming off the slot.",
    "coachingTips": [
      "Keep the slot open for the second side."
    ],
    "tags": [
      "screen"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Left",
        "players": [
          {
            "id": 3,
            "x": 8,
            "y": 44,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 38,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 30,
            "y": 64,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 3,
            "style": "line",
            "to": {
              "x": 4,
              "y": 8
            }
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 24,
              "y": 54
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 5,
            "forPlayer": 1,
            "to": {
              "x": 24,
              "y": 54
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "dribble",
            "fromPlayer": 1,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 18,
                "y": 62
              },
              {
                "x": 12,
                "y": 56
              }
            ],
            "to": {
              "x": 8,
              "y": 44
            }
          }
        ],
        "caption": "3 clears to the corner — 5 screens left for 1 into the left wing."
      },
      {
        "index": 1,
        "label": "Right",
        "players": [
          {
            "id": 3,
            "x": 8,
            "y": 44,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 38,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 30,
            "y": 64,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "line",
            "to": {
              "x": 96,
              "y": 8
            }
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "parallel": true,
            "style": "line",
            "to": {
              "x": 93,
              "y": 42
            }
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 36,
              "y": 54
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 5,
            "forPlayer": 1,
            "to": {
              "x": 36,
              "y": 54
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "dribble",
            "fromPlayer": 1,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 42,
                "y": 62
              },
              {
                "x": 48,
                "y": 56
              }
            ],
            "to": {
              "x": 50,
              "y": 44
            }
          }
        ],
        "caption": "2 clears and 4 fills — 5 screens right for 1 into the middle."
      }
    ]
  },
  {
    "id": "play-084",
    "slug": "snap",
    "index": 84,
    "name": "Snap",
    "aliases": [],
    "category": "set",
    "difficulty": "advanced",
    "definition": "Snap is a quick-hitting named action designed to create an immediate open catch or drive.",
    "coachingTips": [
      "Execute on the catch — no extra dribbles."
    ],
    "tags": [
      "set"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Snap",
        "players": [
          {
            "id": 1,
            "x": 6,
            "y": 52,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 38,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 44,
            "y": 10,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 96,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "arc",
            "via": [
              {
                "x": 30,
                "y": 10
              },
              {
                "x": 24,
                "y": 22
              },
              {
                "x": 32,
                "y": 32
              },
              {
                "x": 50,
                "y": 30
              },
              {
                "x": 60,
                "y": 22
              }
            ],
            "to": {
              "x": 62,
              "y": 16
            }
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "line",
            "to": {
              "x": 28,
              "y": 26
            }
          },
          {
            "kind": "pass",
            "fromPlayer": 1,
            "toPlayer": 4
          }
        ],
        "caption": "2 curls above 4 to the right block — 4 steps to 1 for the catch."
      }
    ]
  },
  {
    "id": "play-085",
    "slug": "spain",
    "index": 85,
    "name": "Spain",
    "aliases": [],
    "category": "ball_screen",
    "difficulty": "advanced",
    "definition": "Spain PNR adds a back screen for the roller after the initial ball screen.",
    "coachingTips": [
      "Back screener times the roll — late screens foul."
    ],
    "tags": [
      "spain",
      "pnr"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Setup",
        "players": [
          {
            "id": 1,
            "x": 38,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 8,
            "y": 44,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 34,
            "y": 40,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [],
        "caption": "2 on the left wing — 5 at the left elbow, 1 on the left block."
      },
      {
        "index": 1,
        "label": "Spain PNR",
        "players": [
          {
            "id": 1,
            "x": 38,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 8,
            "y": 44,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 34,
            "y": 40,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "arc",
            "showArrow": false,
            "via": [
              {
                "x": 40,
                "y": 44
              }
            ],
            "to": {
              "x": 26,
              "y": 48
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 5,
            "forPlayer": 2,
            "to": {
              "x": 26,
              "y": 48
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "dribble",
            "fromPlayer": 2,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 16,
                "y": 48
              },
              {
                "x": 28,
                "y": 54
              },
              {
                "x": 40,
                "y": 48
              }
            ],
            "to": {
              "x": 46,
              "y": 42
            }
          },
          {
            "kind": "move",
            "fromPlayer": 1,
            "style": "line",
            "parallel": true,
            "showArrow": false,
            "to": {
              "x": 26,
              "y": 38
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 1,
            "forPlayer": 5,
            "to": {
              "x": 26,
              "y": 38
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "arc",
            "via": [
              {
                "x": 22,
                "y": 34
              },
              {
                "x": 32,
                "y": 22
              }
            ],
            "to": {
              "x": 40,
              "y": 12
            }
          }
        ],
        "caption": "5 screens for 2 — as 2 clears, 1 back-screens and 5 rolls left of 1."
      }
    ]
  },
  {
    "id": "play-086",
    "slug": "stack",
    "index": 86,
    "name": "Stack",
    "aliases": [],
    "category": "set",
    "difficulty": "intermediate",
    "definition": "Stack aligns players in a stacked formation (often baseline or elbow) before breaking into cuts and screens.",
    "coachingTips": [
      "Break the stack on a clear cue."
    ],
    "tags": [
      "set"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Stack",
        "players": [
          {
            "id": 4,
            "x": 38,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 38,
            "y": 24,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 8,
            "y": 44,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 50,
            "y": 82,
            "hasBall": true,
            "isDefense": false
          }
        ],
        "actions": [],
        "caption": "4 and 5 stacked on the left block — 1 at the logo."
      },
      {
        "index": 1,
        "label": "Top",
        "players": [
          {
            "id": 1,
            "x": 50,
            "y": 78,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 4,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 96,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 50,
            "y": 52,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 50,
            "y": 60,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [],
        "caption": "4 and 5 stack at the top of the 3 — corners deep, 1 with the ball."
      }
    ]
  },
  {
    "id": "play-087",
    "slug": "stagger-screen",
    "index": 87,
    "name": "Stagger Screen",
    "aliases": [],
    "category": "screen",
    "difficulty": "intro",
    "definition": "Stagger screens are two (or more) screens set in a staggered line for one cutter.",
    "coachingTips": [
      "First screen softens, second screen frees."
    ],
    "tags": [
      "stagger"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Stagger Screen",
        "players": [
          {
            "id": 1,
            "x": 8,
            "y": 44,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 38,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 30,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "arc",
            "showArrow": false,
            "via": [
              {
                "x": 78,
                "y": 56
              }
            ],
            "to": {
              "x": 84,
              "y": 50
            }
          },
          {
            "kind": "move",
            "fromPlayer": 2,
            "parallel": true,
            "style": "arc",
            "showArrow": false,
            "via": [
              {
                "x": 48,
                "y": 68
              }
            ],
            "to": {
              "x": 66,
              "y": 60
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 3,
            "to": {
              "x": 84,
              "y": 50
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "screen",
            "fromPlayer": 2,
            "forPlayer": 3,
            "parallel": true,
            "to": {
              "x": 66,
              "y": 60
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "move",
            "fromPlayer": 3,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 90,
                "y": 52
              },
              {
                "x": 82,
                "y": 62
              },
              {
                "x": 72,
                "y": 72
              }
            ],
            "to": {
              "x": 50,
              "y": 68
            }
          }
        ],
        "caption": "2 and 4 stagger-screen for 3 — 3 comes over the top."
      }
    ]
  },
  {
    "id": "play-088",
    "slug": "stagger-wheel",
    "index": 88,
    "name": "Stagger Wheel",
    "aliases": [],
    "category": "screen",
    "difficulty": "advanced",
    "definition": "Stagger Wheel combines staggered screens with a wheeling cut path around the perimeter.",
    "coachingTips": [
      "Wheel keeps you coming to the ball."
    ],
    "tags": [
      "stagger"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Stagger Wheel",
        "players": [
          {
            "id": 3,
            "x": 4,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 38,
            "y": 60,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 62,
            "y": 60,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 50,
            "y": 82,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 96,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "arc",
            "showArrow": false,
            "via": [
              {
                "x": 28,
                "y": 52
              },
              {
                "x": 18,
                "y": 44
              }
            ],
            "to": {
              "x": 14,
              "y": 38
            }
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "parallel": true,
            "style": "arc",
            "showArrow": false,
            "via": [
              {
                "x": 50,
                "y": 52
              },
              {
                "x": 36,
                "y": 50
              }
            ],
            "to": {
              "x": 22,
              "y": 50
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 3,
            "to": {
              "x": 14,
              "y": 38
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "screen",
            "fromPlayer": 5,
            "forPlayer": 3,
            "parallel": true,
            "to": {
              "x": 22,
              "y": 50
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "move",
            "fromPlayer": 1,
            "parallel": true,
            "style": "arc",
            "via": [
              {
                "x": 68,
                "y": 72
              }
            ],
            "to": {
              "x": 82,
              "y": 52
            }
          },
          {
            "kind": "move",
            "fromPlayer": 3,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 8,
                "y": 22
              },
              {
                "x": 10,
                "y": 42
              },
              {
                "x": 18,
                "y": 56
              }
            ],
            "to": {
              "x": 30,
              "y": 64
            }
          },
          {
            "kind": "pass",
            "fromPlayer": 1,
            "toPlayer": 3
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "arc",
            "showArrow": false,
            "via": [
              {
                "x": 34,
                "y": 34
              },
              {
                "x": 40,
                "y": 20
              }
            ],
            "to": {
              "x": 46,
              "y": 12
            }
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "parallel": true,
            "style": "arc",
            "showArrow": false,
            "via": [
              {
                "x": 30,
                "y": 28
              },
              {
                "x": 48,
                "y": 18
              }
            ],
            "to": {
              "x": 60,
              "y": 14
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 5,
            "forPlayer": 2,
            "to": {
              "x": 46,
              "y": 12
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 2,
            "parallel": true,
            "to": {
              "x": 60,
              "y": 14
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 82,
                "y": 8
              },
              {
                "x": 55,
                "y": 6
              },
              {
                "x": 28,
                "y": 8
              }
            ],
            "to": {
              "x": 6,
              "y": 18
            }
          },
          {
            "kind": "pass",
            "fromPlayer": 3,
            "toPlayer": 2
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "arc",
            "showArrow": false,
            "via": [
              {
                "x": 68,
                "y": 24
              },
              {
                "x": 74,
                "y": 30
              }
            ],
            "to": {
              "x": 78,
              "y": 34
            }
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "parallel": true,
            "style": "arc",
            "showArrow": false,
            "via": [
              {
                "x": 56,
                "y": 18
              },
              {
                "x": 64,
                "y": 20
              }
            ],
            "to": {
              "x": 68,
              "y": 22
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 1,
            "to": {
              "x": 78,
              "y": 34
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "screen",
            "fromPlayer": 5,
            "forPlayer": 1,
            "parallel": true,
            "to": {
              "x": 68,
              "y": 22
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "move",
            "fromPlayer": 3,
            "parallel": true,
            "style": "arc",
            "via": [
              {
                "x": 40,
                "y": 68
              }
            ],
            "to": {
              "x": 50,
              "y": 68
            }
          },
          {
            "kind": "move",
            "fromPlayer": 2,
            "parallel": true,
            "style": "line",
            "to": {
              "x": 8,
              "y": 44
            }
          },
          {
            "kind": "move",
            "fromPlayer": 1,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 84,
                "y": 28
              },
              {
                "x": 70,
                "y": 14
              },
              {
                "x": 40,
                "y": 8
              },
              {
                "x": 18,
                "y": 6
              }
            ],
            "to": {
              "x": 4,
              "y": 8
            }
          }
        ],
        "caption": "Stagger wheel continues — 4/5 screen for 1 to the left corner as 3 and 2 fill."
      }
    ]
  },
  {
    "id": "play-089",
    "slug": "step-up",
    "index": 89,
    "name": "Step-Up",
    "aliases": [
      "Knicks"
    ],
    "category": "ball_screen",
    "difficulty": "intermediate",
    "definition": "A step-up (Knicks) is a ball screen set from below/side so the handler turns downhill toward the rim.",
    "coachingTips": [
      "Step up into the defender’s path."
    ],
    "tags": [
      "pnr"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Step-Up",
        "players": [
          {
            "id": 4,
            "x": 4,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 8,
            "y": 44,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 50,
            "y": 68,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 84,
              "y": 30
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 5,
            "forPlayer": 2,
            "to": {
              "x": 84,
              "y": 30
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "dribble",
            "fromPlayer": 2,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 90,
                "y": 28
              },
              {
                "x": 84,
                "y": 18
              }
            ],
            "to": {
              "x": 70,
              "y": 14
            }
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "arc",
            "via": [
              {
                "x": 72,
                "y": 40
              },
              {
                "x": 58,
                "y": 36
              }
            ],
            "to": {
              "x": 50,
              "y": 18
            }
          }
        ],
        "caption": "5 steps up flat — 2 turns baseline below the screen as 5 rolls."
      }
    ]
  },
  {
    "id": "play-090",
    "slug": "sts",
    "index": 90,
    "name": "STS",
    "aliases": [
      "PTP"
    ],
    "category": "set",
    "difficulty": "advanced",
    "definition": "STS (screen-the-screener / PTP variants) screens for a player who just set a screen, creating layered confusion.",
    "coachingTips": [
      "Second screen is the money action."
    ],
    "tags": [
      "sts"
    ],
    "frames": [
      {
        "index": 0,
        "label": "STS",
        "players": [
          {
            "id": 1,
            "x": 50,
            "y": 82,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 38,
            "y": 40,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 62,
            "y": 40,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 38,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 1,
            "style": "arc",
            "via": [
              {
                "x": 28,
                "y": 70
              }
            ],
            "to": {
              "x": 8,
              "y": 44
            }
          },
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 56,
              "y": 34
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 2,
            "forPlayer": 5,
            "to": {
              "x": 56,
              "y": 34
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 58,
                "y": 24
              },
              {
                "x": 48,
                "y": 12
              }
            ],
            "to": {
              "x": 38,
              "y": 16
            }
          },
          {
            "kind": "move",
            "fromPlayer": 3,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 50,
              "y": 42
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 3,
            "forPlayer": 2,
            "to": {
              "x": 50,
              "y": 42
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 52,
                "y": 52
              },
              {
                "x": 40,
                "y": 60
              }
            ],
            "to": {
              "x": 30,
              "y": 64
            }
          }
        ],
        "caption": "2 screens for 5, then 3 screens for 2 — STS into the left slot."
      }
    ]
  },
  {
    "id": "play-091",
    "slug": "tandem-double",
    "index": 91,
    "name": "Tandem Double",
    "aliases": [],
    "category": "screen",
    "difficulty": "advanced",
    "definition": "Tandem Double uses two screeners working in tandem as a double for one cutter.",
    "coachingTips": [
      "Stay shoulder-to-shoulder until the cutter clears."
    ],
    "tags": [
      "screen"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Tandem Double",
        "players": [
          {
            "id": 3,
            "x": 4,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 8,
            "y": 44,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 30,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 72,
            "y": 76,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 96,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 62,
              "y": 72
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 5,
            "forPlayer": 1,
            "to": {
              "x": 62,
              "y": 72
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "dribble",
            "fromPlayer": 1,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 68,
                "y": 82
              },
              {
                "x": 52,
                "y": 78
              }
            ],
            "to": {
              "x": 40,
              "y": 70
            }
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "arc",
            "via": [
              {
                "x": 64,
                "y": 56
              }
            ],
            "to": {
              "x": 62,
              "y": 40
            }
          }
        ],
        "caption": "5 screens for 1 — 1 comes over the top left as 5 rolls to the right elbow."
      }
    ]
  },
  {
    "id": "play-092",
    "slug": "tandem-single",
    "index": 92,
    "name": "Tandem Single",
    "aliases": [],
    "category": "screen",
    "difficulty": "intermediate",
    "definition": "Tandem Single is a single-screen look out of a tandem alignment, keeping a second screener as decoy or next action.",
    "coachingTips": [
      "Decoy must still sell the fake screen."
    ],
    "tags": [
      "screen"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Tandem Single",
        "players": [
          {
            "id": 3,
            "x": 4,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 8,
            "y": 44,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 28,
            "y": 76,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 96,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 38,
              "y": 72
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 5,
            "forPlayer": 1,
            "to": {
              "x": 38,
              "y": 72
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "dribble",
            "fromPlayer": 1,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 32,
                "y": 82
              },
              {
                "x": 48,
                "y": 78
              }
            ],
            "to": {
              "x": 60,
              "y": 70
            }
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "arc",
            "via": [
              {
                "x": 36,
                "y": 56
              }
            ],
            "to": {
              "x": 38,
              "y": 40
            }
          }
        ],
        "caption": "5 screens for 1 — 1 comes over the top right as 5 rolls to the left elbow."
      }
    ]
  },
  {
    "id": "play-093",
    "slug": "throw-back",
    "index": 93,
    "name": "Throw Back",
    "aliases": [],
    "category": "spacing",
    "difficulty": "intro",
    "definition": "A throw back is a pass back opposite the drive or swing to punish overhelping.",
    "coachingTips": [
      "Throw back early — late skips get tipped."
    ],
    "tags": [
      "pass",
      "spacing"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Throw Back",
        "players": [
          {
            "id": 2,
            "x": 8,
            "y": 44,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 38,
            "y": 40,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 38,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 18,
              "y": 48
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 5,
            "forPlayer": 2,
            "to": {
              "x": 18,
              "y": 48
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "dribble",
            "fromPlayer": 2,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 14,
                "y": 56
              },
              {
                "x": 22,
                "y": 62
              }
            ],
            "to": {
              "x": 30,
              "y": 64
            }
          },
          {
            "kind": "move",
            "fromPlayer": 1,
            "parallel": true,
            "style": "line",
            "to": {
              "x": 8,
              "y": 44
            }
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "arc",
            "via": [
              {
                "x": 28,
                "y": 32
              }
            ],
            "to": {
              "x": 38,
              "y": 16
            }
          },
          {
            "kind": "pass",
            "fromPlayer": 2,
            "toPlayer": 1,
            "parallel": true
          },
          {
            "kind": "pass",
            "fromPlayer": 1,
            "toPlayer": 5
          }
        ],
        "caption": "5 screens for 2 — 2 comes over the top, throws back to 1 as 5 rolls."
      }
    ]
  },
  {
    "id": "play-094",
    "slug": "thunder",
    "index": 94,
    "name": "Thunder",
    "aliases": [],
    "category": "set",
    "difficulty": "advanced",
    "definition": "Thunder is a named set built for pace and spaced ball-screen or DHO attacks.",
    "coachingTips": [
      "Play in transition mentality."
    ],
    "tags": [
      "set"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Thunder",
        "players": [
          {
            "id": 2,
            "x": 4,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 28,
            "y": 76,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 3,
            "style": "arc",
            "showArrow": false,
            "via": [
              {
                "x": 68,
                "y": 40
              }
            ],
            "to": {
              "x": 62,
              "y": 28
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 3,
            "forPlayer": 4,
            "to": {
              "x": 62,
              "y": 28
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 68,
                "y": 22
              },
              {
                "x": 70,
                "y": 36
              },
              {
                "x": 56,
                "y": 44
              }
            ],
            "to": {
              "x": 38,
              "y": 40
            }
          }
        ],
        "caption": "3 screens for 4 — 4 comes above to the left elbow."
      }
    ]
  },
  {
    "id": "play-095",
    "slug": "tops",
    "index": 95,
    "name": "Tops",
    "aliases": [],
    "category": "set",
    "difficulty": "intermediate",
    "definition": "Tops initiates action from the top of the key with screening or two-man game options.",
    "coachingTips": [
      "Keep corners deep for drive-and-kick."
    ],
    "tags": [
      "set"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Tops",
        "players": [
          {
            "id": 3,
            "x": 8,
            "y": 44,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 30,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": true,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "line",
            "to": {
              "x": 46,
              "y": 40
            }
          },
          {
            "kind": "move",
            "fromPlayer": 1,
            "style": "arc",
            "showArrow": false,
            "via": [
              {
                "x": 58,
                "y": 52
              }
            ],
            "to": {
              "x": 50,
              "y": 44
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 1,
            "forPlayer": 4,
            "to": {
              "x": 50,
              "y": 44
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 42,
                "y": 50
              },
              {
                "x": 44,
                "y": 62
              }
            ],
            "to": {
              "x": 50,
              "y": 68
            }
          },
          {
            "kind": "pass",
            "fromPlayer": 2,
            "toPlayer": 4
          },
          {
            "kind": "pass",
            "fromPlayer": 4,
            "toPlayer": 3
          },
          {
            "kind": "move",
            "fromPlayer": 1,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 42,
              "y": 48
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 1,
            "forPlayer": 4,
            "to": {
              "x": 42,
              "y": 48
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 36,
                "y": 58
              },
              {
                "x": 30,
                "y": 40
              },
              {
                "x": 34,
                "y": 24
              }
            ],
            "to": {
              "x": 38,
              "y": 16
            }
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "arc",
            "via": [
              {
                "x": 70,
                "y": 40
              }
            ],
            "to": {
              "x": 70,
              "y": 64
            }
          },
          {
            "kind": "move",
            "fromPlayer": 1,
            "parallel": true,
            "style": "arc",
            "via": [
              {
                "x": 34,
                "y": 56
              }
            ],
            "to": {
              "x": 30,
              "y": 64
            }
          }
        ],
        "caption": "1 screens 4 to the top, then again to the left block as 5 and 1 fill."
      }
    ]
  },
  {
    "id": "play-096",
    "slug": "twirl",
    "index": 96,
    "name": "Twirl",
    "aliases": [],
    "category": "cut",
    "difficulty": "intermediate",
    "definition": "A twirl is a spinning or curling cut path off a screen into a catch.",
    "coachingTips": [
      "Twirl tight to the screener."
    ],
    "tags": [
      "cut"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Twirl",
        "players": [
          {
            "id": 3,
            "x": 4,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 30,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 70,
            "y": 64,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 96,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "arc",
            "showArrow": false,
            "via": [
              {
                "x": 20,
                "y": 40
              }
            ],
            "to": {
              "x": 14,
              "y": 22
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 3,
            "to": {
              "x": 14,
              "y": 22
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "move",
            "fromPlayer": 3,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 8,
                "y": 20
              },
              {
                "x": 16,
                "y": 34
              },
              {
                "x": 30,
                "y": 28
              }
            ],
            "to": {
              "x": 38,
              "y": 16
            }
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "arc",
            "via": [
              {
                "x": 10,
                "y": 34
              }
            ],
            "to": {
              "x": 8,
              "y": 44
            }
          },
          {
            "kind": "pass",
            "fromPlayer": 1,
            "toPlayer": 4
          }
        ],
        "caption": "4 screens for 3’s twirl to the block — then pops to the wing for the catch."
      }
    ]
  },
  {
    "id": "play-097",
    "slug": "twist",
    "index": 97,
    "name": "Twist",
    "aliases": [],
    "category": "ball_screen",
    "difficulty": "advanced",
    "definition": "A twist flips or twists the ball-screen coverage with a second angle or reject-to-rescreen sequence.",
    "coachingTips": [
      "Twist after reading the first coverage."
    ],
    "tags": [
      "pnr"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Twist",
        "players": [
          {
            "id": 3,
            "x": 4,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 96,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 38,
            "y": 40,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 62,
            "y": 40,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 50,
            "y": 82,
            "hasBall": true,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 40,
              "y": 74
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 5,
            "forPlayer": 1,
            "to": {
              "x": 40,
              "y": 74
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "dribble",
            "fromPlayer": 1,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 36,
                "y": 82
              },
              {
                "x": 26,
                "y": 70
              }
            ],
            "to": {
              "x": 20,
              "y": 54
            }
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "arc",
            "via": [
              {
                "x": 50,
                "y": 62
              },
              {
                "x": 48,
                "y": 36
              }
            ],
            "to": {
              "x": 38,
              "y": 16
            }
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "arc",
            "showArrow": false,
            "via": [
              {
                "x": 48,
                "y": 48
              }
            ],
            "to": {
              "x": 30,
              "y": 56
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 1,
            "to": {
              "x": 30,
              "y": 56
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "dribble",
            "fromPlayer": 1,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 34,
                "y": 66
              },
              {
                "x": 50,
                "y": 70
              }
            ],
            "to": {
              "x": 70,
              "y": 64
            }
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "arc",
            "via": [
              {
                "x": 18,
                "y": 48
              }
            ],
            "to": {
              "x": 8,
              "y": 44
            }
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "parallel": true,
            "style": "arc",
            "via": [
              {
                "x": 50,
                "y": 14
              }
            ],
            "to": {
              "x": 62,
              "y": 16
            }
          }
        ],
        "caption": "5 screens left, then 4 screens right — 1 twists over the top to the right slot."
      }
    ]
  },
  {
    "id": "play-098",
    "slug": "two-man-action",
    "index": 98,
    "name": "Two Man Action",
    "aliases": [],
    "category": "ball_screen",
    "difficulty": "intro",
    "definition": "Two-man action is any pick-and-roll, DHO, or give-and-go between a pair while others space.",
    "coachingTips": [
      "Other three must space — don’t crowd two-man."
    ],
    "tags": [
      "two-man"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Two Man Action",
        "players": [
          {
            "id": 1,
            "x": 8,
            "y": 44,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 38,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 96,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 22,
              "y": 48
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 5,
            "forPlayer": 1,
            "to": {
              "x": 22,
              "y": 48
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "dribble",
            "fromPlayer": 1,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 20,
                "y": 58
              },
              {
                "x": 26,
                "y": 64
              }
            ],
            "to": {
              "x": 30,
              "y": 64
            }
          }
        ],
        "caption": "5 screens right for 1 — 1 comes over the top into the left slot."
      }
    ]
  },
  {
    "id": "play-099",
    "slug": "ucla",
    "index": 99,
    "name": "UCLA",
    "aliases": [
      "Up/Back Screen"
    ],
    "category": "set",
    "difficulty": "intermediate",
    "definition": "UCLA (up/back) features a pass to the wing and a cut off a high-post screen toward the rim.",
    "coachingTips": [
      "Cut off the screener — don’t loop wide."
    ],
    "tags": [
      "ucla"
    ],
    "frames": [
      {
        "index": 0,
        "label": "UCLA",
        "players": [
          {
            "id": 3,
            "x": 8,
            "y": 44,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 30,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 70,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": true,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 62,
              "y": 40
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 5,
            "forPlayer": 1,
            "to": {
              "x": 62,
              "y": 40
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "move",
            "fromPlayer": 1,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 72,
                "y": 56
              },
              {
                "x": 70,
                "y": 36
              },
              {
                "x": 66,
                "y": 22
              }
            ],
            "to": {
              "x": 62,
              "y": 16
            }
          }
        ],
        "caption": "5 screens at the right elbow — 1 UCLA-cuts right to the right block."
      }
    ]
  },
  {
    "id": "play-100",
    "slug": "valpo",
    "index": 100,
    "name": "Valpo",
    "aliases": [],
    "category": "set",
    "difficulty": "advanced",
    "definition": "Valpo is a named set often associated with screening actions that free a cutter or shooter from stacked alignments.",
    "coachingTips": [
      "Know the counter cut if denied."
    ],
    "tags": [
      "set"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Valpo",
        "players": [
          {
            "id": 2,
            "x": 6,
            "y": 72,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 94,
            "y": 72,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 50,
            "y": 82,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 62,
            "y": 40,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 38,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "pass",
            "fromPlayer": 1,
            "toPlayer": 4
          },
          {
            "kind": "move",
            "fromPlayer": 3,
            "style": "line",
            "to": {
              "x": 93,
              "y": 42
            }
          },
          {
            "kind": "pass",
            "fromPlayer": 4,
            "toPlayer": 3
          }
        ],
        "caption": "1 hits 4 — 3 fills the right wing and gets the swing."
      }
    ]
  },
  {
    "id": "play-101",
    "slug": "veer",
    "index": 101,
    "name": "Veer",
    "aliases": [],
    "category": "ball_screen",
    "difficulty": "intermediate",
    "definition": "A veer is when the screener slips or veers toward the rim or a new angle instead of finishing the original screen.",
    "coachingTips": [
      "Veer when the defender jumps the screen early."
    ],
    "tags": [
      "pnr",
      "slip"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Veer",
        "players": [
          {
            "id": 1,
            "x": 50,
            "y": 82,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 4,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 96,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "arc",
            "showArrow": false,
            "via": [
              {
                "x": 50,
                "y": 40
              },
              {
                "x": 50,
                "y": 68
              },
              {
                "x": 30,
                "y": 48
              }
            ],
            "to": {
              "x": 18,
              "y": 30
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 5,
            "forPlayer": 3,
            "to": {
              "x": 18,
              "y": 30
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "dribble",
            "fromPlayer": 1,
            "parallel": true,
            "style": "arc",
            "via": [
              {
                "x": 62,
                "y": 74
              }
            ],
            "to": {
              "x": 70,
              "y": 64
            }
          },
          {
            "kind": "move",
            "fromPlayer": 3,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 6,
                "y": 18
              },
              {
                "x": 10,
                "y": 32
              }
            ],
            "to": {
              "x": 8,
              "y": 44
            }
          },
          {
            "kind": "pass",
            "fromPlayer": 1,
            "toPlayer": 3
          }
        ],
        "caption": "5 veers to the top then screens — 3 comes tight to the left wing and gets the ball."
      }
    ]
  },
  {
    "id": "play-102",
    "slug": "weave",
    "index": 102,
    "name": "Weave",
    "aliases": [
      "Nova"
    ],
    "category": "handoff",
    "difficulty": "intermediate",
    "definition": "Weave/Nova is continuous handoff action across the perimeter, probing for an open drive or three.",
    "coachingTips": [
      "Keep the weave tight and on schedule."
    ],
    "tags": [
      "dho",
      "weave"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Weave",
        "players": [
          {
            "id": 3,
            "x": 8,
            "y": 44,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 38,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 50,
            "y": 68,
            "hasBall": true,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "dribble",
            "fromPlayer": 1,
            "style": "arc",
            "via": [
              {
                "x": 64,
                "y": 56
              }
            ],
            "to": {
              "x": 80,
              "y": 48
            }
          },
          {
            "kind": "move",
            "fromPlayer": 2,
            "parallel": true,
            "style": "arc",
            "via": [
              {
                "x": 90,
                "y": 48
              }
            ],
            "to": {
              "x": 82,
              "y": 58
            }
          },
          {
            "kind": "pass",
            "fromPlayer": 1,
            "toPlayer": 2
          },
          {
            "kind": "move",
            "fromPlayer": 1,
            "style": "line",
            "to": {
              "x": 93,
              "y": 42
            }
          },
          {
            "kind": "dribble",
            "fromPlayer": 2,
            "parallel": true,
            "style": "arc",
            "via": [
              {
                "x": 68,
                "y": 56
              }
            ],
            "to": {
              "x": 50,
              "y": 68
            }
          },
          {
            "kind": "dribble",
            "fromPlayer": 2,
            "style": "arc",
            "via": [
              {
                "x": 36,
                "y": 56
              }
            ],
            "to": {
              "x": 20,
              "y": 48
            }
          },
          {
            "kind": "move",
            "fromPlayer": 3,
            "parallel": true,
            "style": "arc",
            "via": [
              {
                "x": 10,
                "y": 48
              }
            ],
            "to": {
              "x": 18,
              "y": 58
            }
          },
          {
            "kind": "pass",
            "fromPlayer": 2,
            "toPlayer": 3
          },
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "line",
            "to": {
              "x": 8,
              "y": 44
            }
          },
          {
            "kind": "dribble",
            "fromPlayer": 3,
            "parallel": true,
            "style": "arc",
            "via": [
              {
                "x": 32,
                "y": 56
              }
            ],
            "to": {
              "x": 50,
              "y": 68
            }
          }
        ],
        "caption": "Weave DHOs both ways — 1/2 on the right, then 2/3 on the left."
      }
    ]
  },
  {
    "id": "play-103",
    "slug": "wheel",
    "index": 103,
    "name": "Wheel",
    "aliases": [],
    "category": "cut",
    "difficulty": "intermediate",
    "definition": "A wheel is a continuous cutting path that wheels a player around screens toward the ball.",
    "coachingTips": [
      "Keep coming — wheel doesn’t stop early."
    ],
    "tags": [
      "cut"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Wheel",
        "players": [
          {
            "id": 3,
            "x": 4,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 38,
            "y": 40,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 50,
            "y": 68,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 38,
              "y": 58
            }
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "parallel": true,
            "style": "line",
            "showArrow": false,
            "to": {
              "x": 54,
              "y": 14
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 1,
            "to": {
              "x": 38,
              "y": 58
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "screen",
            "fromPlayer": 5,
            "forPlayer": 3,
            "parallel": true,
            "to": {
              "x": 54,
              "y": 14
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "move",
            "fromPlayer": 1,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 32,
                "y": 68
              },
              {
                "x": 20,
                "y": 58
              }
            ],
            "to": {
              "x": 8,
              "y": 44
            }
          },
          {
            "kind": "move",
            "fromPlayer": 3,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 30,
                "y": 6
              },
              {
                "x": 64,
                "y": 6
              }
            ],
            "to": {
              "x": 96,
              "y": 8
            }
          },
          {
            "kind": "pass",
            "fromPlayer": 2,
            "toPlayer": 3
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 2,
            "to": {
              "x": 38,
              "y": 58
            },
            "screenAlign": "sideline",
            "showArrow": false
          },
          {
            "kind": "screen",
            "fromPlayer": 5,
            "forPlayer": 1,
            "parallel": true,
            "to": {
              "x": 54,
              "y": 14
            },
            "screenAlign": "sideline",
            "showArrow": false
          },
          {
            "kind": "move",
            "fromPlayer": 1,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 20,
                "y": 20
              },
              {
                "x": 40,
                "y": 8
              },
              {
                "x": 70,
                "y": 6
              }
            ],
            "to": {
              "x": 96,
              "y": 8
            }
          },
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 70,
                "y": 58
              },
              {
                "x": 48,
                "y": 68
              },
              {
                "x": 28,
                "y": 62
              }
            ],
            "to": {
              "x": 8,
              "y": 44
            }
          },
          {
            "kind": "move",
            "fromPlayer": 3,
            "style": "line",
            "parallel": true,
            "to": {
              "x": 93,
              "y": 42
            }
          }
        ],
        "caption": "Screens hold — 1 and 2 wheel again as 3 fills the right wing."
      }
    ]
  },
  {
    "id": "play-104",
    "slug": "wide-pin-down",
    "index": 104,
    "name": "Wide Pin Down",
    "aliases": [
      "Wave"
    ],
    "category": "screen",
    "difficulty": "intermediate",
    "definition": "A wide pin down (wave) is a pin-down set from a wider angle to free a shooter coming to the wing.",
    "coachingTips": [
      "Wide angle creates catch space."
    ],
    "tags": [
      "pin-down"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Wide Pin Down",
        "players": [
          {
            "id": 3,
            "x": 4,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 30,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 70,
            "y": 64,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 96,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "arc",
            "showArrow": false,
            "via": [
              {
                "x": 16,
                "y": 36
              }
            ],
            "to": {
              "x": 10,
              "y": 16
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 3,
            "to": {
              "x": 10,
              "y": 16
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "move",
            "fromPlayer": 3,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 4,
                "y": 18
              },
              {
                "x": 4,
                "y": 32
              }
            ],
            "to": {
              "x": 8,
              "y": 44
            }
          }
        ],
        "caption": "4 pins close for 3 — 3 comes left around to the left wing."
      }
    ]
  },
  {
    "id": "play-105",
    "slug": "wing-exchange",
    "index": 105,
    "name": "Wing Exchange",
    "aliases": [],
    "category": "spacing",
    "difficulty": "intro",
    "definition": "A wing exchange swaps two perimeter players’ spots to relocate defenders and refresh spacing.",
    "coachingTips": [
      "Exchange with purpose — cut through, don’t stroll."
    ],
    "tags": [
      "spacing"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Wing Exchange",
        "players": [
          {
            "id": 3,
            "x": 8,
            "y": 44,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 50,
            "y": 68,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 38,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 3,
            "style": "arc",
            "via": [
              {
                "x": 24,
                "y": 10
              },
              {
                "x": 50,
                "y": 8
              },
              {
                "x": 76,
                "y": 10
              }
            ],
            "to": {
              "x": 93,
              "y": 42
            }
          },
          {
            "kind": "move",
            "fromPlayer": 2,
            "parallel": true,
            "style": "arc",
            "via": [
              {
                "x": 76,
                "y": 10
              },
              {
                "x": 50,
                "y": 8
              },
              {
                "x": 24,
                "y": 10
              }
            ],
            "to": {
              "x": 8,
              "y": 44
            }
          }
        ],
        "caption": "3 and 2 exchange wings — cutting below 4 and 5 on the blocks."
      }
    ]
  },
  {
    "id": "play-106",
    "slug": "x",
    "index": 106,
    "name": "X",
    "aliases": [],
    "category": "cut",
    "difficulty": "intermediate",
    "definition": "X action features crossing cuts that form an X pattern, often off a post or stack.",
    "coachingTips": [
      "Cross simultaneously for maximum confusion."
    ],
    "tags": [
      "cut"
    ],
    "frames": [
      {
        "index": 0,
        "label": "X",
        "players": [
          {
            "id": 3,
            "x": 8,
            "y": 44,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 50,
            "y": 68,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 93,
            "y": 42,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 62,
            "y": 40,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "pass",
            "fromPlayer": 2,
            "toPlayer": 1
          },
          {
            "kind": "pass",
            "fromPlayer": 1,
            "toPlayer": 3
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "parallel": true,
            "style": "arc",
            "via": [
              {
                "x": 50,
                "y": 28
              }
            ],
            "to": {
              "x": 38,
              "y": 16
            }
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "parallel": true,
            "style": "arc",
            "via": [
              {
                "x": 50,
                "y": 28
              }
            ],
            "to": {
              "x": 38,
              "y": 40
            }
          }
        ],
        "caption": "Ball swings 2 to 1 to 3 — then 5 and 4 cut across in an X."
      }
    ]
  },
  {
    "id": "play-107",
    "slug": "zaga",
    "index": 107,
    "name": "Zaga",
    "aliases": [],
    "category": "set",
    "difficulty": "advanced",
    "definition": "Zaga is a named set using layered screens and cuts to create a primary scoring window.",
    "coachingTips": [
      "Execute the first action to set up the second."
    ],
    "tags": [
      "set"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Zaga",
        "players": [
          {
            "id": 2,
            "x": 4,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 1,
            "x": 8,
            "y": 44,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 30,
            "y": 64,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 38,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 96,
            "y": 8,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "arc",
            "showArrow": false,
            "via": [
              {
                "x": 28,
                "y": 40
              }
            ],
            "to": {
              "x": 26,
              "y": 16
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 2,
            "to": {
              "x": 26,
              "y": 16
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 16,
                "y": 6
              },
              {
                "x": 22,
                "y": 8
              },
              {
                "x": 18,
                "y": 28
              },
              {
                "x": 22,
                "y": 48
              }
            ],
            "to": {
              "x": 30,
              "y": 64
            }
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 50,
                "y": 16
              },
              {
                "x": 50,
                "y": 40
              }
            ],
            "to": {
              "x": 50,
              "y": 68
            }
          },
          {
            "kind": "pass",
            "fromPlayer": 1,
            "toPlayer": 2
          },
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "line",
            "to": {
              "x": 4,
              "y": 8
            }
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "arc",
            "showArrow": false,
            "via": [
              {
                "x": 44,
                "y": 64
              }
            ],
            "to": {
              "x": 42,
              "y": 58
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 5,
            "forPlayer": 2,
            "to": {
              "x": 42,
              "y": 58
            },
            "screenAlign": "sideline"
          },
          {
            "kind": "dribble",
            "fromPlayer": 2,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 40,
                "y": 68
              },
              {
                "x": 52,
                "y": 64
              },
              {
                "x": 60,
                "y": 52
              }
            ],
            "to": {
              "x": 62,
              "y": 40
            }
          },
          {
            "kind": "move",
            "fromPlayer": 5,
            "style": "arc",
            "via": [
              {
                "x": 34,
                "y": 48
              },
              {
                "x": 40,
                "y": 28
              }
            ],
            "to": {
              "x": 50,
              "y": 18
            }
          }
        ],
        "caption": "4 clears — 5 screens for 2 to the right elbow, then rolls to the rim."
      }
    ]
  },
  {
    "id": "play-108",
    "slug": "zipper",
    "index": 108,
    "name": "Zipper",
    "aliases": [],
    "category": "cut",
    "difficulty": "intro",
    "definition": "A zipper cut sends a baseline player straight up the lane line (zipping up) to the slot or wing.",
    "coachingTips": [
      "Zipper hard — use the screener if present."
    ],
    "tags": [
      "cut",
      "entry"
    ],
    "frames": [
      {
        "index": 0,
        "label": "Setup",
        "players": [
          {
            "id": 1,
            "x": 93,
            "y": 42,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 8,
            "y": 44,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 60,
            "y": 70,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 38,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [],
        "caption": "2 on the right block — 4 starts right of the top of the key."
      },
      {
        "index": 1,
        "label": "Zipper",
        "players": [
          {
            "id": 1,
            "x": 93,
            "y": 42,
            "hasBall": true,
            "isDefense": false
          },
          {
            "id": 2,
            "x": 62,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 3,
            "x": 8,
            "y": 44,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 4,
            "x": 60,
            "y": 70,
            "hasBall": false,
            "isDefense": false
          },
          {
            "id": 5,
            "x": 38,
            "y": 16,
            "hasBall": false,
            "isDefense": false
          }
        ],
        "actions": [
          {
            "kind": "move",
            "fromPlayer": 4,
            "style": "arc",
            "showArrow": false,
            "via": [
              {
                "x": 66,
                "y": 50
              }
            ],
            "to": {
              "x": 64,
              "y": 28
            }
          },
          {
            "kind": "screen",
            "fromPlayer": 4,
            "forPlayer": 2,
            "to": {
              "x": 64,
              "y": 28
            },
            "screenAlign": "baseline"
          },
          {
            "kind": "move",
            "fromPlayer": 2,
            "style": "arc",
            "parallel": true,
            "via": [
              {
                "x": 70,
                "y": 24
              },
              {
                "x": 74,
                "y": 40
              },
              {
                "x": 72,
                "y": 54
              }
            ],
            "to": {
              "x": 70,
              "y": 64
            }
          },
          {
            "kind": "pass",
            "fromPlayer": 1,
            "toPlayer": 2
          }
        ],
        "caption": "4 screens below 2 — 2 zips up into the right slot and gets the ball."
      }
    ]
  }
] as Play[];

export const PLAY_COUNT = PLAYS.length;

export function getPlayBySlug(slug: string): Play | undefined {
  return PLAYS.find((p) => p.slug === slug);
}

export function getPlayById(id: string): Play | undefined {
  return PLAYS.find((p) => p.id === id);
}

export function searchPlays(query: string): Play[] {
  const q = query.trim().toLowerCase();
  if (!q) return PLAYS;
  return PLAYS.filter((p) => {
    const hay = [p.name, p.definition, ...p.aliases, ...p.tags].join(' ').toLowerCase();
    return hay.includes(q);
  });
}
