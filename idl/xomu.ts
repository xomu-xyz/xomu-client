/**
 * Program IDL in camelCase format in order to be used in JS/TS.
 *
 * Note that this is only a type helper and is not the actual IDL. The original
 * IDL can be found at `target/idl/xomu.json`.
 */
export type Xomu = {
  "address": "JCercP3FHjUaCEA1NayxQhc5RFK9TxRCLVKszuJZQhnZ",
  "metadata": {
    "name": "xomu",
    "version": "0.1.0",
    "spec": "0.1.0",
    "description": "xomu launchpad: every coin hatches a beast"
  },
  "instructions": [
    {
      "name": "acceptAdmin",
      "discriminator": [
        112,
        42,
        45,
        90,
        116,
        181,
        13,
        170
      ],
      "accounts": [
        {
          "name": "pendingAdmin",
          "signer": true,
          "relations": [
            "config"
          ]
        },
        {
          "name": "config",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        }
      ],
      "args": []
    },
    {
      "name": "addGenomeName",
      "docs": [
        "appends a class (`element` false) or an element name to the Genome registry"
      ],
      "discriminator": [
        44,
        186,
        29,
        120,
        75,
        92,
        159,
        234
      ],
      "accounts": [
        {
          "name": "admin",
          "signer": true,
          "relations": [
            "config"
          ]
        },
        {
          "name": "config",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "genome",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  103,
                  101,
                  110,
                  111,
                  109,
                  101
                ]
              }
            ]
          }
        }
      ],
      "args": [
        {
          "name": "element",
          "type": "bool"
        },
        {
          "name": "name",
          "type": "string"
        }
      ]
    },
    {
      "name": "applyConfig",
      "docs": [
        "permissionless once the queued change is due"
      ],
      "discriminator": [
        121,
        42,
        53,
        8,
        51,
        150,
        105,
        249
      ],
      "accounts": [
        {
          "name": "config",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "pending",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  101,
                  110,
                  100,
                  105,
                  110,
                  103,
                  95,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "admin",
          "writable": true
        }
      ],
      "args": []
    },
    {
      "name": "awardPrize",
      "discriminator": [
        54,
        21,
        226,
        71,
        194,
        184,
        73,
        153
      ],
      "accounts": [
        {
          "name": "admin",
          "signer": true,
          "relations": [
            "config"
          ]
        },
        {
          "name": "config",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "prizeVault",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  114,
                  105,
                  122,
                  101
                ]
              }
            ]
          }
        },
        {
          "name": "recipient",
          "writable": true
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "amount",
          "type": "u64"
        }
      ]
    },
    {
      "name": "bindRandomness",
      "docs": [
        "VRF builds: binds a freshly committed Switchboard randomness account to a",
        "pending roll (the keeper, or the committer once the keeper has been gone a day)"
      ],
      "discriminator": [
        0,
        108,
        92,
        89,
        96,
        137,
        188,
        87
      ],
      "accounts": [
        {
          "name": "signer",
          "writable": true,
          "signer": true
        },
        {
          "name": "config",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "species",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  112,
                  101,
                  99,
                  105,
                  101,
                  115
                ]
              },
              {
                "kind": "account",
                "path": "species.mint",
                "account": "species"
              }
            ]
          }
        },
        {
          "name": "creature",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  114,
                  101,
                  97,
                  116,
                  117,
                  114,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "species"
              },
              {
                "kind": "account",
                "path": "creature.seed",
                "account": "creature"
              }
            ]
          }
        },
        {
          "name": "roll",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  114,
                  111,
                  108,
                  108
                ]
              },
              {
                "kind": "account",
                "path": "creature"
              }
            ]
          }
        },
        {
          "name": "randomness"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "buy",
      "discriminator": [
        102,
        6,
        61,
        18,
        1,
        218,
        235,
        234
      ],
      "accounts": [
        {
          "name": "buyer",
          "writable": true,
          "signer": true
        },
        {
          "name": "config",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "species",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  112,
                  101,
                  99,
                  105,
                  101,
                  115
                ]
              },
              {
                "kind": "account",
                "path": "species.mint",
                "account": "species"
              }
            ]
          }
        },
        {
          "name": "mint",
          "relations": [
            "species"
          ]
        },
        {
          "name": "vault",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "species"
              },
              {
                "kind": "account",
                "path": "tokenProgram"
              },
              {
                "kind": "account",
                "path": "mint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "buyerTokens",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "buyer"
              },
              {
                "kind": "account",
                "path": "tokenProgram"
              },
              {
                "kind": "account",
                "path": "mint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "tokenProgram"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "tokens",
          "type": "u64"
        },
        {
          "name": "maxSol",
          "type": "u64"
        }
      ]
    },
    {
      "name": "buyListing",
      "discriminator": [
        115,
        149,
        42,
        108,
        44,
        49,
        140,
        153
      ],
      "accounts": [
        {
          "name": "buyer",
          "writable": true,
          "signer": true
        },
        {
          "name": "config",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "species",
          "writable": true
        },
        {
          "name": "listing",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  108,
                  105,
                  115,
                  116,
                  105,
                  110,
                  103
                ]
              },
              {
                "kind": "account",
                "path": "listing.creature",
                "account": "listing"
              }
            ]
          }
        },
        {
          "name": "seller",
          "writable": true,
          "relations": [
            "listing"
          ]
        },
        {
          "name": "asset",
          "writable": true,
          "relations": [
            "listing"
          ]
        },
        {
          "name": "collection",
          "writable": true
        },
        {
          "name": "coreProgram",
          "address": "CoREENxT6tW1HoK8ypY1SxRMZTcVPm7R94rH4PZNhX7d"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "price",
          "type": "u64"
        }
      ]
    },
    {
      "name": "cancelBounty",
      "discriminator": [
        79,
        65,
        107,
        143,
        128,
        165,
        135,
        46
      ],
      "accounts": [
        {
          "name": "buyer",
          "writable": true,
          "signer": true,
          "relations": [
            "bounty"
          ]
        },
        {
          "name": "bounty",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  98,
                  111,
                  117,
                  110,
                  116,
                  121
                ]
              },
              {
                "kind": "account",
                "path": "buyer"
              },
              {
                "kind": "account",
                "path": "bounty.seed",
                "account": "bounty"
              }
            ]
          }
        }
      ],
      "args": []
    },
    {
      "name": "cancelConfig",
      "discriminator": [
        91,
        124,
        207,
        75,
        179,
        108,
        227,
        13
      ],
      "accounts": [
        {
          "name": "admin",
          "writable": true,
          "signer": true,
          "relations": [
            "config"
          ]
        },
        {
          "name": "config",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "pending",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  101,
                  110,
                  100,
                  105,
                  110,
                  103,
                  95,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        }
      ],
      "args": []
    },
    {
      "name": "claimCreatorFees",
      "discriminator": [
        0,
        23,
        125,
        234,
        156,
        118,
        134,
        89
      ],
      "accounts": [
        {
          "name": "creator",
          "writable": true,
          "signer": true,
          "relations": [
            "species"
          ]
        },
        {
          "name": "species",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  112,
                  101,
                  99,
                  105,
                  101,
                  115
                ]
              },
              {
                "kind": "account",
                "path": "species.mint",
                "account": "species"
              }
            ]
          }
        }
      ],
      "args": []
    },
    {
      "name": "collectPoolFees",
      "docs": [
        "permissionless: collects a graduated coin's Raydium creator fee and splits it"
      ],
      "discriminator": [
        145,
        113,
        45,
        27,
        77,
        181,
        241,
        69
      ],
      "accounts": [
        {
          "name": "payer",
          "writable": true,
          "signer": true
        },
        {
          "name": "species",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  112,
                  101,
                  99,
                  105,
                  101,
                  115
                ]
              },
              {
                "kind": "account",
                "path": "species.mint",
                "account": "species"
              }
            ]
          }
        },
        {
          "name": "mint",
          "relations": [
            "species"
          ]
        },
        {
          "name": "migrator",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  109,
                  105,
                  103,
                  114,
                  97,
                  116,
                  111,
                  114
                ]
              },
              {
                "kind": "account",
                "path": "species"
              }
            ]
          }
        },
        {
          "name": "migratorTokens",
          "writable": true
        },
        {
          "name": "migratorWsol",
          "writable": true
        },
        {
          "name": "wsolMint",
          "address": "So11111111111111111111111111111111111111112"
        },
        {
          "name": "cpmmProgram",
          "address": "DRaycpLY18LhpbydsBWbVJtxpNv9oXPgjRSfpF2bWpYb"
        },
        {
          "name": "ammConfig"
        },
        {
          "name": "cpmmAuthority"
        },
        {
          "name": "poolState",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  111,
                  111,
                  108
                ]
              },
              {
                "kind": "account",
                "path": "species"
              }
            ]
          }
        },
        {
          "name": "token0Vault",
          "writable": true
        },
        {
          "name": "token1Vault",
          "writable": true
        },
        {
          "name": "creatorFeeShare"
        },
        {
          "name": "tokenProgram"
        },
        {
          "name": "splTokenProgram",
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "crankBurn",
      "discriminator": [
        51,
        203,
        144,
        198,
        171,
        213,
        49,
        54
      ],
      "accounts": [
        {
          "name": "config",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "prizeVault",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  114,
                  105,
                  122,
                  101
                ]
              }
            ]
          }
        },
        {
          "name": "species",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  112,
                  101,
                  99,
                  105,
                  101,
                  115
                ]
              },
              {
                "kind": "account",
                "path": "species.mint",
                "account": "species"
              }
            ]
          }
        },
        {
          "name": "mint",
          "writable": true,
          "relations": [
            "species"
          ]
        },
        {
          "name": "vault",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "species"
              },
              {
                "kind": "account",
                "path": "tokenProgram"
              },
              {
                "kind": "account",
                "path": "mint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "tokenProgram"
        }
      ],
      "args": []
    },
    {
      "name": "createSpecies",
      "docs": [
        "`max_fee`: the most launch fee the creator accepts",
        "remaining accounts: the Genome registry, for classes and elements added later"
      ],
      "discriminator": [
        124,
        253,
        108,
        142,
        13,
        135,
        44,
        29
      ],
      "accounts": [
        {
          "name": "creator",
          "writable": true,
          "signer": true
        },
        {
          "name": "config",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "authority",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  117,
                  116,
                  104,
                  111,
                  114,
                  105,
                  116,
                  121
                ]
              }
            ]
          }
        },
        {
          "name": "mint",
          "writable": true,
          "signer": true
        },
        {
          "name": "species",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  112,
                  101,
                  99,
                  105,
                  101,
                  115
                ]
              },
              {
                "kind": "account",
                "path": "mint"
              }
            ]
          }
        },
        {
          "name": "vault",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "species"
              },
              {
                "kind": "account",
                "path": "tokenProgram"
              },
              {
                "kind": "account",
                "path": "mint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "collection",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  108,
                  108,
                  101,
                  99,
                  116,
                  105,
                  111,
                  110
                ]
              },
              {
                "kind": "account",
                "path": "species"
              }
            ]
          }
        },
        {
          "name": "tokenProgram",
          "address": "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "coreProgram",
          "address": "CoREENxT6tW1HoK8ypY1SxRMZTcVPm7R94rH4PZNhX7d"
        }
      ],
      "args": [
        {
          "name": "args",
          "type": {
            "defined": {
              "name": "speciesArgs"
            }
          }
        },
        {
          "name": "maxFee",
          "type": "u64"
        }
      ]
    },
    {
      "name": "createWildSpecies",
      "discriminator": [
        174,
        87,
        244,
        134,
        163,
        37,
        145,
        178
      ],
      "accounts": [
        {
          "name": "admin",
          "writable": true,
          "signer": true,
          "relations": [
            "config"
          ]
        },
        {
          "name": "config",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "authority",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  117,
                  116,
                  104,
                  111,
                  114,
                  105,
                  116,
                  121
                ]
              }
            ]
          }
        },
        {
          "name": "mint"
        },
        {
          "name": "species",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  112,
                  101,
                  99,
                  105,
                  101,
                  115
                ]
              },
              {
                "kind": "account",
                "path": "mint"
              }
            ]
          }
        },
        {
          "name": "vault",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "species"
              },
              {
                "kind": "account",
                "path": "tokenProgram"
              },
              {
                "kind": "account",
                "path": "mint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "collection",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  108,
                  108,
                  101,
                  99,
                  116,
                  105,
                  111,
                  110
                ]
              },
              {
                "kind": "account",
                "path": "species"
              }
            ]
          }
        },
        {
          "name": "tokenProgram"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "coreProgram",
          "address": "CoREENxT6tW1HoK8ypY1SxRMZTcVPm7R94rH4PZNhX7d"
        }
      ],
      "args": [
        {
          "name": "args",
          "type": {
            "defined": {
              "name": "wildSpeciesArgs"
            }
          }
        }
      ]
    },
    {
      "name": "delist",
      "discriminator": [
        55,
        136,
        205,
        107,
        107,
        173,
        4,
        31
      ],
      "accounts": [
        {
          "name": "seller",
          "writable": true,
          "signer": true,
          "relations": [
            "listing"
          ]
        },
        {
          "name": "species"
        },
        {
          "name": "listing",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  108,
                  105,
                  115,
                  116,
                  105,
                  110,
                  103
                ]
              },
              {
                "kind": "account",
                "path": "listing.creature",
                "account": "listing"
              }
            ]
          }
        },
        {
          "name": "asset",
          "writable": true,
          "relations": [
            "listing"
          ]
        },
        {
          "name": "collection",
          "writable": true
        },
        {
          "name": "coreProgram",
          "address": "CoREENxT6tW1HoK8ypY1SxRMZTcVPm7R94rH4PZNhX7d"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "fillBounty",
      "discriminator": [
        52,
        238,
        44,
        94,
        68,
        56,
        253,
        185
      ],
      "accounts": [
        {
          "name": "seller",
          "writable": true,
          "signer": true
        },
        {
          "name": "config",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "species",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  112,
                  101,
                  99,
                  105,
                  101,
                  115
                ]
              },
              {
                "kind": "account",
                "path": "species.mint",
                "account": "species"
              }
            ]
          }
        },
        {
          "name": "creature",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  114,
                  101,
                  97,
                  116,
                  117,
                  114,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "species"
              },
              {
                "kind": "account",
                "path": "creature.seed",
                "account": "creature"
              }
            ]
          }
        },
        {
          "name": "bounty",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  98,
                  111,
                  117,
                  110,
                  116,
                  121
                ]
              },
              {
                "kind": "account",
                "path": "bounty.buyer",
                "account": "bounty"
              },
              {
                "kind": "account",
                "path": "bounty.seed",
                "account": "bounty"
              }
            ]
          }
        },
        {
          "name": "buyer",
          "writable": true,
          "relations": [
            "bounty"
          ]
        },
        {
          "name": "asset",
          "writable": true,
          "relations": [
            "creature"
          ]
        },
        {
          "name": "collection",
          "writable": true
        },
        {
          "name": "coreProgram",
          "address": "CoREENxT6tW1HoK8ypY1SxRMZTcVPm7R94rH4PZNhX7d"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "price",
          "type": "u64"
        }
      ]
    },
    {
      "name": "fundBurn",
      "discriminator": [
        29,
        83,
        221,
        147,
        103,
        125,
        123,
        183
      ],
      "accounts": [
        {
          "name": "operator",
          "signer": true
        },
        {
          "name": "config",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "prizeVault",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  114,
                  105,
                  122,
                  101
                ]
              }
            ]
          }
        },
        {
          "name": "species",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  112,
                  101,
                  99,
                  105,
                  101,
                  115
                ]
              },
              {
                "kind": "account",
                "path": "species.mint",
                "account": "species"
              }
            ]
          }
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "amount",
          "type": "u64"
        }
      ]
    },
    {
      "name": "fuse",
      "discriminator": [
        217,
        196,
        80,
        243,
        178,
        186,
        12,
        156
      ],
      "accounts": [
        {
          "name": "fuser",
          "writable": true,
          "signer": true
        },
        {
          "name": "config",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "authority",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  117,
                  116,
                  104,
                  111,
                  114,
                  105,
                  116,
                  121
                ]
              }
            ]
          }
        },
        {
          "name": "parentA",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  112,
                  101,
                  99,
                  105,
                  101,
                  115
                ]
              },
              {
                "kind": "account",
                "path": "parent_a.mint",
                "account": "species"
              }
            ]
          }
        },
        {
          "name": "creatureA",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  114,
                  101,
                  97,
                  116,
                  117,
                  114,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "parentA"
              },
              {
                "kind": "account",
                "path": "creature_a.seed",
                "account": "creature"
              }
            ]
          }
        },
        {
          "name": "assetA"
        },
        {
          "name": "mintA",
          "writable": true
        },
        {
          "name": "vaultA",
          "writable": true
        },
        {
          "name": "parentB",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  112,
                  101,
                  99,
                  105,
                  101,
                  115
                ]
              },
              {
                "kind": "account",
                "path": "parent_b.mint",
                "account": "species"
              }
            ]
          }
        },
        {
          "name": "creatureB",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  114,
                  101,
                  97,
                  116,
                  117,
                  114,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "parentB"
              },
              {
                "kind": "account",
                "path": "creature_b.seed",
                "account": "creature"
              }
            ]
          }
        },
        {
          "name": "assetB"
        },
        {
          "name": "mintB",
          "writable": true
        },
        {
          "name": "vaultB",
          "writable": true
        },
        {
          "name": "mint",
          "writable": true,
          "signer": true
        },
        {
          "name": "species",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  112,
                  101,
                  99,
                  105,
                  101,
                  115
                ]
              },
              {
                "kind": "account",
                "path": "mint"
              }
            ]
          }
        },
        {
          "name": "vault",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "species"
              },
              {
                "kind": "account",
                "path": "tokenProgram"
              },
              {
                "kind": "account",
                "path": "mint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "collection",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  108,
                  108,
                  101,
                  99,
                  116,
                  105,
                  111,
                  110
                ]
              },
              {
                "kind": "account",
                "path": "species"
              }
            ]
          }
        },
        {
          "name": "tokenProgram",
          "address": "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "coreProgram",
          "address": "CoREENxT6tW1HoK8ypY1SxRMZTcVPm7R94rH4PZNhX7d"
        }
      ],
      "args": [
        {
          "name": "args",
          "type": {
            "defined": {
              "name": "fuseArgs"
            }
          }
        }
      ]
    },
    {
      "name": "hatch",
      "docs": [
        "remaining accounts, optional: the buyer's Referral and its referrer's wallet"
      ],
      "discriminator": [
        252,
        228,
        210,
        2,
        100,
        135,
        229,
        207
      ],
      "accounts": [
        {
          "name": "buyer",
          "writable": true,
          "signer": true
        },
        {
          "name": "config",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "species",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  112,
                  101,
                  99,
                  105,
                  101,
                  115
                ]
              },
              {
                "kind": "account",
                "path": "species.mint",
                "account": "species"
              }
            ]
          }
        },
        {
          "name": "creature",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  114,
                  101,
                  97,
                  116,
                  117,
                  114,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "species"
              },
              {
                "kind": "arg",
                "path": "seed"
              }
            ]
          }
        },
        {
          "name": "roll",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  114,
                  111,
                  108,
                  108
                ]
              },
              {
                "kind": "account",
                "path": "creature"
              }
            ]
          }
        },
        {
          "name": "asset",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  115,
                  115,
                  101,
                  116
                ]
              },
              {
                "kind": "account",
                "path": "creature"
              }
            ]
          }
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "maxSol",
          "type": "u64"
        },
        {
          "name": "seed",
          "type": "u64"
        }
      ]
    },
    {
      "name": "hatchWithTokens",
      "docs": [
        "`max_fee`: the most SOL fee (hatch fee or wild fee) the buyer accepts"
      ],
      "discriminator": [
        217,
        99,
        141,
        58,
        113,
        252,
        162,
        185
      ],
      "accounts": [
        {
          "name": "buyer",
          "writable": true,
          "signer": true
        },
        {
          "name": "config",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "species",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  112,
                  101,
                  99,
                  105,
                  101,
                  115
                ]
              },
              {
                "kind": "account",
                "path": "species.mint",
                "account": "species"
              }
            ]
          }
        },
        {
          "name": "creature",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  114,
                  101,
                  97,
                  116,
                  117,
                  114,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "species"
              },
              {
                "kind": "arg",
                "path": "seed"
              }
            ]
          }
        },
        {
          "name": "roll",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  114,
                  111,
                  108,
                  108
                ]
              },
              {
                "kind": "account",
                "path": "creature"
              }
            ]
          }
        },
        {
          "name": "asset",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  115,
                  115,
                  101,
                  116
                ]
              },
              {
                "kind": "account",
                "path": "creature"
              }
            ]
          }
        },
        {
          "name": "mint",
          "writable": true,
          "relations": [
            "species"
          ]
        },
        {
          "name": "vault",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "species"
              },
              {
                "kind": "account",
                "path": "tokenProgram"
              },
              {
                "kind": "account",
                "path": "mint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "buyerTokens",
          "writable": true
        },
        {
          "name": "tokenProgram"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "seed",
          "type": "u64"
        },
        {
          "name": "maxFee",
          "type": "u64"
        }
      ]
    },
    {
      "name": "initGenome",
      "discriminator": [
        41,
        146,
        24,
        244,
        79,
        142,
        146,
        112
      ],
      "accounts": [
        {
          "name": "admin",
          "writable": true,
          "signer": true,
          "relations": [
            "config"
          ]
        },
        {
          "name": "config",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "genome",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  103,
                  101,
                  110,
                  111,
                  109,
                  101
                ]
              }
            ]
          }
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "initialize",
      "discriminator": [
        175,
        175,
        109,
        31,
        13,
        152,
        155,
        237
      ],
      "accounts": [
        {
          "name": "admin",
          "writable": true,
          "signer": true
        },
        {
          "name": "program",
          "address": "JCercP3FHjUaCEA1NayxQhc5RFK9TxRCLVKszuJZQhnZ"
        },
        {
          "name": "programData"
        },
        {
          "name": "config",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "prizeVault",
          "docs": [
            "lamports-only PDA holding the Coin Wars prize pool"
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  114,
                  105,
                  122,
                  101
                ]
              }
            ]
          }
        },
        {
          "name": "authority",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  117,
                  116,
                  104,
                  111,
                  114,
                  105,
                  116,
                  121
                ]
              }
            ]
          }
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "treasury",
          "type": "pubkey"
        },
        {
          "name": "params",
          "type": {
            "defined": {
              "name": "configParams"
            }
          }
        },
        {
          "name": "nftUriBase",
          "type": "string"
        }
      ]
    },
    {
      "name": "leaveNest",
      "discriminator": [
        65,
        41,
        120,
        244,
        190,
        146,
        224,
        254
      ],
      "accounts": [
        {
          "name": "owner",
          "writable": true,
          "signer": true,
          "relations": [
            "nest"
          ]
        },
        {
          "name": "config",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "authority",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  117,
                  116,
                  104,
                  111,
                  114,
                  105,
                  116,
                  121
                ]
              }
            ]
          }
        },
        {
          "name": "species",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  112,
                  101,
                  99,
                  105,
                  101,
                  115
                ]
              },
              {
                "kind": "account",
                "path": "species.mint",
                "account": "species"
              }
            ]
          }
        },
        {
          "name": "creature",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  114,
                  101,
                  97,
                  116,
                  117,
                  114,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "species"
              },
              {
                "kind": "account",
                "path": "creature.seed",
                "account": "creature"
              }
            ]
          }
        },
        {
          "name": "nest",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  110,
                  101,
                  115,
                  116
                ]
              },
              {
                "kind": "account",
                "path": "creature"
              }
            ]
          }
        },
        {
          "name": "asset",
          "writable": true,
          "relations": [
            "creature"
          ]
        },
        {
          "name": "collection",
          "writable": true
        },
        {
          "name": "coreProgram",
          "address": "CoREENxT6tW1HoK8ypY1SxRMZTcVPm7R94rH4PZNhX7d"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "list",
      "discriminator": [
        54,
        174,
        193,
        67,
        17,
        41,
        132,
        38
      ],
      "accounts": [
        {
          "name": "seller",
          "writable": true,
          "signer": true
        },
        {
          "name": "config",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "species",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  112,
                  101,
                  99,
                  105,
                  101,
                  115
                ]
              },
              {
                "kind": "account",
                "path": "species.mint",
                "account": "species"
              }
            ]
          }
        },
        {
          "name": "creature",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  114,
                  101,
                  97,
                  116,
                  117,
                  114,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "species"
              },
              {
                "kind": "account",
                "path": "creature.seed",
                "account": "creature"
              }
            ]
          }
        },
        {
          "name": "listing",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  108,
                  105,
                  115,
                  116,
                  105,
                  110,
                  103
                ]
              },
              {
                "kind": "account",
                "path": "creature"
              }
            ]
          }
        },
        {
          "name": "asset",
          "writable": true,
          "relations": [
            "creature"
          ]
        },
        {
          "name": "collection",
          "writable": true
        },
        {
          "name": "coreProgram",
          "address": "CoREENxT6tW1HoK8ypY1SxRMZTcVPm7R94rH4PZNhX7d"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "price",
          "type": "u64"
        }
      ]
    },
    {
      "name": "melt",
      "discriminator": [
        42,
        127,
        85,
        29,
        150,
        84,
        21,
        158
      ],
      "accounts": [
        {
          "name": "owner",
          "writable": true,
          "signer": true
        },
        {
          "name": "species",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  112,
                  101,
                  99,
                  105,
                  101,
                  115
                ]
              },
              {
                "kind": "account",
                "path": "species.mint",
                "account": "species"
              }
            ]
          }
        },
        {
          "name": "creature",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  114,
                  101,
                  97,
                  116,
                  117,
                  114,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "species"
              },
              {
                "kind": "account",
                "path": "creature.seed",
                "account": "creature"
              }
            ]
          }
        },
        {
          "name": "asset",
          "writable": true,
          "relations": [
            "creature"
          ]
        },
        {
          "name": "collection",
          "writable": true
        },
        {
          "name": "mint",
          "relations": [
            "species"
          ]
        },
        {
          "name": "vault",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "species"
              },
              {
                "kind": "account",
                "path": "tokenProgram"
              },
              {
                "kind": "account",
                "path": "mint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "ownerTokens",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "owner"
              },
              {
                "kind": "account",
                "path": "tokenProgram"
              },
              {
                "kind": "account",
                "path": "mint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "tokenProgram"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "coreProgram",
          "address": "CoREENxT6tW1HoK8ypY1SxRMZTcVPm7R94rH4PZNhX7d"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "migratePool",
      "discriminator": [
        55,
        170,
        171,
        123,
        210,
        69,
        39,
        172
      ],
      "accounts": [
        {
          "name": "payer",
          "writable": true,
          "signer": true
        },
        {
          "name": "config",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "species",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  112,
                  101,
                  99,
                  105,
                  101,
                  115
                ]
              },
              {
                "kind": "account",
                "path": "species.mint",
                "account": "species"
              }
            ]
          }
        },
        {
          "name": "mint",
          "docs": [
            "writable: tokens priced below the curve are burned before the pool opens"
          ],
          "writable": true,
          "relations": [
            "species"
          ]
        },
        {
          "name": "vault",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "species"
              },
              {
                "kind": "account",
                "path": "tokenProgram"
              },
              {
                "kind": "account",
                "path": "mint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "migrator",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  109,
                  105,
                  103,
                  114,
                  97,
                  116,
                  111,
                  114
                ]
              },
              {
                "kind": "account",
                "path": "species"
              }
            ]
          }
        },
        {
          "name": "migratorTokens",
          "writable": true
        },
        {
          "name": "migratorWsol",
          "writable": true
        },
        {
          "name": "wsolMint",
          "address": "So11111111111111111111111111111111111111112"
        },
        {
          "name": "prizeVault",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  114,
                  105,
                  122,
                  101
                ]
              }
            ]
          }
        },
        {
          "name": "cpmmProgram",
          "address": "DRaycpLY18LhpbydsBWbVJtxpNv9oXPgjRSfpF2bWpYb"
        },
        {
          "name": "ammConfig",
          "address": "D54obxXaLWDSxVstfFYRHy2MHVQSvpr1H6nCP9D3fMDf"
        },
        {
          "name": "cpmmAuthority"
        },
        {
          "name": "poolState",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  111,
                  111,
                  108
                ]
              },
              {
                "kind": "account",
                "path": "species"
              }
            ]
          }
        },
        {
          "name": "lpMint",
          "writable": true
        },
        {
          "name": "migratorLp",
          "writable": true
        },
        {
          "name": "token0Vault",
          "writable": true
        },
        {
          "name": "token1Vault",
          "writable": true
        },
        {
          "name": "createPoolFee",
          "writable": true
        },
        {
          "name": "observationState",
          "writable": true
        },
        {
          "name": "tokenProgram"
        },
        {
          "name": "splTokenProgram",
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        },
        {
          "name": "associatedTokenProgram",
          "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "rent",
          "address": "SysvarRent111111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "nest",
      "discriminator": [
        50,
        5,
        14,
        244,
        149,
        22,
        90,
        42
      ],
      "accounts": [
        {
          "name": "owner",
          "writable": true,
          "signer": true
        },
        {
          "name": "config",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "authority",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  117,
                  116,
                  104,
                  111,
                  114,
                  105,
                  116,
                  121
                ]
              }
            ]
          }
        },
        {
          "name": "species",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  112,
                  101,
                  99,
                  105,
                  101,
                  115
                ]
              },
              {
                "kind": "account",
                "path": "species.mint",
                "account": "species"
              }
            ]
          }
        },
        {
          "name": "creature",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  114,
                  101,
                  97,
                  116,
                  117,
                  114,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "species"
              },
              {
                "kind": "account",
                "path": "creature.seed",
                "account": "creature"
              }
            ]
          }
        },
        {
          "name": "nest",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  110,
                  101,
                  115,
                  116
                ]
              },
              {
                "kind": "account",
                "path": "creature"
              }
            ]
          }
        },
        {
          "name": "asset",
          "writable": true,
          "relations": [
            "creature"
          ]
        },
        {
          "name": "collection",
          "writable": true
        },
        {
          "name": "coreProgram",
          "address": "CoREENxT6tW1HoK8ypY1SxRMZTcVPm7R94rH4PZNhX7d"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "payWarChest",
      "discriminator": [
        55,
        63,
        23,
        83,
        73,
        97,
        139,
        172
      ],
      "accounts": [
        {
          "name": "operator",
          "signer": true
        },
        {
          "name": "config",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "species",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  112,
                  101,
                  99,
                  105,
                  101,
                  115
                ]
              },
              {
                "kind": "account",
                "path": "species.mint",
                "account": "species"
              }
            ]
          }
        },
        {
          "name": "recipient",
          "writable": true
        }
      ],
      "args": [
        {
          "name": "amount",
          "type": "u64"
        }
      ]
    },
    {
      "name": "postBounty",
      "discriminator": [
        40,
        217,
        222,
        103,
        151,
        83,
        147,
        130
      ],
      "accounts": [
        {
          "name": "buyer",
          "writable": true,
          "signer": true
        },
        {
          "name": "config",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "bounty",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  98,
                  111,
                  117,
                  110,
                  116,
                  121
                ]
              },
              {
                "kind": "account",
                "path": "buyer"
              },
              {
                "kind": "arg",
                "path": "seed"
              }
            ]
          }
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "seed",
          "type": "u64"
        },
        {
          "name": "args",
          "type": {
            "defined": {
              "name": "bountyArgs"
            }
          }
        }
      ]
    },
    {
      "name": "proposeAdmin",
      "discriminator": [
        121,
        214,
        199,
        212,
        87,
        39,
        117,
        234
      ],
      "accounts": [
        {
          "name": "admin",
          "signer": true,
          "relations": [
            "config"
          ]
        },
        {
          "name": "config",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        }
      ],
      "args": [
        {
          "name": "pending",
          "type": "pubkey"
        }
      ]
    },
    {
      "name": "proposeConfig",
      "docs": [
        "queues new fee terms and treasury behind a timelock"
      ],
      "discriminator": [
        163,
        247,
        238,
        160,
        236,
        129,
        153,
        160
      ],
      "accounts": [
        {
          "name": "admin",
          "writable": true,
          "signer": true,
          "relations": [
            "config"
          ]
        },
        {
          "name": "config",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "pending",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  101,
                  110,
                  100,
                  105,
                  110,
                  103,
                  95,
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "treasury",
          "type": "pubkey"
        },
        {
          "name": "params",
          "type": {
            "defined": {
              "name": "configParams"
            }
          }
        }
      ]
    },
    {
      "name": "rebirth",
      "discriminator": [
        143,
        241,
        154,
        79,
        116,
        226,
        255,
        144
      ],
      "accounts": [
        {
          "name": "owner",
          "writable": true,
          "signer": true
        },
        {
          "name": "config",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "authority",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  117,
                  116,
                  104,
                  111,
                  114,
                  105,
                  116,
                  121
                ]
              }
            ]
          }
        },
        {
          "name": "species",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  112,
                  101,
                  99,
                  105,
                  101,
                  115
                ]
              },
              {
                "kind": "account",
                "path": "species.mint",
                "account": "species"
              }
            ]
          }
        },
        {
          "name": "creature",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  114,
                  101,
                  97,
                  116,
                  117,
                  114,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "species"
              },
              {
                "kind": "account",
                "path": "creature.seed",
                "account": "creature"
              }
            ]
          }
        },
        {
          "name": "roll",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  114,
                  111,
                  108,
                  108
                ]
              },
              {
                "kind": "account",
                "path": "creature"
              }
            ]
          }
        },
        {
          "name": "asset",
          "writable": true,
          "relations": [
            "creature"
          ]
        },
        {
          "name": "collection",
          "writable": true
        },
        {
          "name": "mint",
          "writable": true,
          "relations": [
            "species"
          ]
        },
        {
          "name": "vault",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "species"
              },
              {
                "kind": "account",
                "path": "tokenProgram"
              },
              {
                "kind": "account",
                "path": "mint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "tokenProgram"
        },
        {
          "name": "coreProgram",
          "address": "CoREENxT6tW1HoK8ypY1SxRMZTcVPm7R94rH4PZNhX7d"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "maxSol",
          "type": "u64"
        }
      ]
    },
    {
      "name": "rebirthWithTokens",
      "discriminator": [
        75,
        212,
        168,
        246,
        41,
        216,
        69,
        21
      ],
      "accounts": [
        {
          "name": "owner",
          "writable": true,
          "signer": true
        },
        {
          "name": "config",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "authority",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  117,
                  116,
                  104,
                  111,
                  114,
                  105,
                  116,
                  121
                ]
              }
            ]
          }
        },
        {
          "name": "species",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  112,
                  101,
                  99,
                  105,
                  101,
                  115
                ]
              },
              {
                "kind": "account",
                "path": "species.mint",
                "account": "species"
              }
            ]
          }
        },
        {
          "name": "creature",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  114,
                  101,
                  97,
                  116,
                  117,
                  114,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "species"
              },
              {
                "kind": "account",
                "path": "creature.seed",
                "account": "creature"
              }
            ]
          }
        },
        {
          "name": "roll",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  114,
                  111,
                  108,
                  108
                ]
              },
              {
                "kind": "account",
                "path": "creature"
              }
            ]
          }
        },
        {
          "name": "asset",
          "writable": true,
          "relations": [
            "creature"
          ]
        },
        {
          "name": "collection",
          "writable": true
        },
        {
          "name": "mint",
          "writable": true,
          "relations": [
            "species"
          ]
        },
        {
          "name": "ownerTokens",
          "writable": true
        },
        {
          "name": "tokenProgram"
        },
        {
          "name": "coreProgram",
          "address": "CoREENxT6tW1HoK8ypY1SxRMZTcVPm7R94rH4PZNhX7d"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "maxFee",
          "type": "u64"
        }
      ]
    },
    {
      "name": "release",
      "discriminator": [
        253,
        249,
        15,
        206,
        28,
        127,
        193,
        241
      ],
      "accounts": [
        {
          "name": "owner",
          "writable": true,
          "signer": true
        },
        {
          "name": "config",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "species",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  112,
                  101,
                  99,
                  105,
                  101,
                  115
                ]
              },
              {
                "kind": "account",
                "path": "species.mint",
                "account": "species"
              }
            ]
          }
        },
        {
          "name": "creature",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  114,
                  101,
                  97,
                  116,
                  117,
                  114,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "species"
              },
              {
                "kind": "account",
                "path": "creature.seed",
                "account": "creature"
              }
            ]
          }
        },
        {
          "name": "asset",
          "writable": true,
          "relations": [
            "creature"
          ]
        },
        {
          "name": "collection",
          "writable": true
        },
        {
          "name": "coreProgram",
          "address": "CoREENxT6tW1HoK8ypY1SxRMZTcVPm7R94rH4PZNhX7d"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "minSol",
          "type": "u64"
        }
      ]
    },
    {
      "name": "reveal",
      "docs": [
        "remaining accounts: the Genome registry, for classes and elements added later"
      ],
      "discriminator": [
        9,
        35,
        59,
        190,
        167,
        249,
        76,
        115
      ],
      "accounts": [
        {
          "name": "payer",
          "writable": true,
          "signer": true
        },
        {
          "name": "config",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "authority",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  117,
                  116,
                  104,
                  111,
                  114,
                  105,
                  116,
                  121
                ]
              }
            ]
          }
        },
        {
          "name": "species",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  112,
                  101,
                  99,
                  105,
                  101,
                  115
                ]
              },
              {
                "kind": "account",
                "path": "species.mint",
                "account": "species"
              }
            ]
          }
        },
        {
          "name": "creature",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  114,
                  101,
                  97,
                  116,
                  117,
                  114,
                  101
                ]
              },
              {
                "kind": "account",
                "path": "species"
              },
              {
                "kind": "account",
                "path": "creature.seed",
                "account": "creature"
              }
            ]
          }
        },
        {
          "name": "asset",
          "writable": true,
          "relations": [
            "creature"
          ]
        },
        {
          "name": "collection",
          "writable": true
        },
        {
          "name": "committer",
          "writable": true,
          "relations": [
            "creature"
          ]
        },
        {
          "name": "slotHashes",
          "address": "SysvarS1otHashes111111111111111111111111111"
        },
        {
          "name": "coreProgram",
          "address": "CoREENxT6tW1HoK8ypY1SxRMZTcVPm7R94rH4PZNhX7d"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "roll",
          "docs": [
            "Empty only for a creature committed before rolls existed, which SlotHashes builds",
            "still reveal. Not optional, so nobody can skip a roll that exists."
          ],
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  114,
                  111,
                  108,
                  108
                ]
              },
              {
                "kind": "account",
                "path": "creature"
              }
            ]
          }
        },
        {
          "name": "randomness",
          "docs": [
            "and read in its reveal slot. SlotHashes builds ignore it."
          ]
        }
      ],
      "args": []
    },
    {
      "name": "sell",
      "discriminator": [
        51,
        230,
        133,
        164,
        1,
        127,
        131,
        173
      ],
      "accounts": [
        {
          "name": "seller",
          "writable": true,
          "signer": true
        },
        {
          "name": "config",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "species",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  112,
                  101,
                  99,
                  105,
                  101,
                  115
                ]
              },
              {
                "kind": "account",
                "path": "species.mint",
                "account": "species"
              }
            ]
          }
        },
        {
          "name": "mint",
          "relations": [
            "species"
          ]
        },
        {
          "name": "vault",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "account",
                "path": "species"
              },
              {
                "kind": "account",
                "path": "tokenProgram"
              },
              {
                "kind": "account",
                "path": "mint"
              }
            ],
            "program": {
              "kind": "const",
              "value": [
                140,
                151,
                37,
                143,
                78,
                36,
                137,
                241,
                187,
                61,
                16,
                41,
                20,
                142,
                13,
                131,
                11,
                90,
                19,
                153,
                218,
                255,
                16,
                132,
                4,
                142,
                123,
                216,
                219,
                233,
                248,
                89
              ]
            }
          }
        },
        {
          "name": "sellerTokens",
          "writable": true
        },
        {
          "name": "tokenProgram"
        }
      ],
      "args": [
        {
          "name": "tokens",
          "type": "u64"
        },
        {
          "name": "minSol",
          "type": "u64"
        }
      ]
    },
    {
      "name": "setReferrer",
      "discriminator": [
        115,
        251,
        55,
        0,
        166,
        189,
        25,
        74
      ],
      "accounts": [
        {
          "name": "user",
          "writable": true,
          "signer": true
        },
        {
          "name": "referral",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  114,
                  101,
                  102,
                  101,
                  114,
                  114,
                  97,
                  108
                ]
              },
              {
                "kind": "account",
                "path": "user"
              }
            ]
          }
        },
        {
          "name": "referrer"
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": []
    },
    {
      "name": "settleParentFees",
      "discriminator": [
        255,
        96,
        75,
        108,
        116,
        170,
        83,
        107
      ],
      "accounts": [
        {
          "name": "species",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  112,
                  101,
                  99,
                  105,
                  101,
                  115
                ]
              },
              {
                "kind": "account",
                "path": "species.mint",
                "account": "species"
              }
            ]
          }
        },
        {
          "name": "parentA",
          "writable": true
        },
        {
          "name": "parentB",
          "writable": true
        }
      ],
      "args": []
    },
    {
      "name": "swapGraduated",
      "docs": [
        "a graduated coin's trade on its Raydium pool through xomu; remaining accounts: the",
        "trader's Referral and the referrer's wallet, paid 0.1% out of the creator fees"
      ],
      "discriminator": [
        41,
        2,
        61,
        234,
        209,
        3,
        169,
        85
      ],
      "accounts": [
        {
          "name": "trader",
          "writable": true,
          "signer": true
        },
        {
          "name": "species",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  112,
                  101,
                  99,
                  105,
                  101,
                  115
                ]
              },
              {
                "kind": "account",
                "path": "species.mint",
                "account": "species"
              }
            ]
          }
        },
        {
          "name": "mint",
          "relations": [
            "species"
          ]
        },
        {
          "name": "wsolMint",
          "address": "So11111111111111111111111111111111111111112"
        },
        {
          "name": "traderWsol",
          "writable": true
        },
        {
          "name": "traderTokens",
          "writable": true
        },
        {
          "name": "cpmmProgram",
          "address": "DRaycpLY18LhpbydsBWbVJtxpNv9oXPgjRSfpF2bWpYb"
        },
        {
          "name": "cpmmAuthority"
        },
        {
          "name": "ammConfig"
        },
        {
          "name": "poolState",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  111,
                  111,
                  108
                ]
              },
              {
                "kind": "account",
                "path": "species"
              }
            ]
          }
        },
        {
          "name": "token0Vault",
          "writable": true
        },
        {
          "name": "token1Vault",
          "writable": true
        },
        {
          "name": "observationState",
          "writable": true
        },
        {
          "name": "tokenProgram"
        },
        {
          "name": "splTokenProgram",
          "address": "TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA"
        }
      ],
      "args": [
        {
          "name": "amountIn",
          "type": "u64"
        },
        {
          "name": "minOut",
          "type": "u64"
        },
        {
          "name": "buy",
          "type": "bool"
        }
      ]
    },
    {
      "name": "sweepFees",
      "discriminator": [
        175,
        225,
        98,
        71,
        118,
        66,
        34,
        148
      ],
      "accounts": [
        {
          "name": "config",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "species",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  115,
                  112,
                  101,
                  99,
                  105,
                  101,
                  115
                ]
              },
              {
                "kind": "account",
                "path": "species.mint",
                "account": "species"
              }
            ]
          }
        },
        {
          "name": "treasury",
          "writable": true
        },
        {
          "name": "prizeVault",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  112,
                  114,
                  105,
                  122,
                  101
                ]
              }
            ]
          }
        }
      ],
      "args": []
    },
    {
      "name": "updateConfig",
      "discriminator": [
        29,
        158,
        252,
        191,
        10,
        83,
        219,
        99
      ],
      "accounts": [
        {
          "name": "admin",
          "signer": true,
          "relations": [
            "config"
          ]
        },
        {
          "name": "config",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        }
      ],
      "args": [
        {
          "name": "admin",
          "type": "pubkey"
        },
        {
          "name": "treasury",
          "type": "pubkey"
        },
        {
          "name": "paused",
          "type": "bool"
        },
        {
          "name": "params",
          "type": {
            "defined": {
              "name": "configParams"
            }
          }
        },
        {
          "name": "nftUriBase",
          "type": "string"
        }
      ]
    },
    {
      "name": "upgradeConfig",
      "discriminator": [
        129,
        185,
        25,
        221,
        96,
        63,
        251,
        97
      ],
      "accounts": [
        {
          "name": "admin",
          "writable": true,
          "signer": true
        },
        {
          "name": "config",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": [
        {
          "name": "keeper",
          "type": "pubkey"
        },
        {
          "name": "nestLockSecs",
          "type": "i64"
        },
        {
          "name": "keeperWarCap",
          "type": "u64"
        }
      ]
    },
    {
      "name": "upgradeSpecies",
      "discriminator": [
        130,
        222,
        170,
        122,
        192,
        186,
        253,
        128
      ],
      "accounts": [
        {
          "name": "payer",
          "writable": true,
          "signer": true
        },
        {
          "name": "config",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "species",
          "writable": true
        },
        {
          "name": "systemProgram",
          "address": "11111111111111111111111111111111"
        }
      ],
      "args": []
    }
  ],
  "accounts": [
    {
      "name": "bounty",
      "discriminator": [
        237,
        16,
        105,
        198,
        19,
        69,
        242,
        234
      ]
    },
    {
      "name": "config",
      "discriminator": [
        155,
        12,
        170,
        224,
        30,
        250,
        204,
        130
      ]
    },
    {
      "name": "creature",
      "discriminator": [
        190,
        165,
        70,
        89,
        66,
        46,
        136,
        221
      ]
    },
    {
      "name": "genome",
      "discriminator": [
        26,
        47,
        177,
        71,
        3,
        124,
        4,
        7
      ]
    },
    {
      "name": "listing",
      "discriminator": [
        218,
        32,
        50,
        73,
        43,
        134,
        26,
        58
      ]
    },
    {
      "name": "nest",
      "discriminator": [
        230,
        248,
        228,
        97,
        178,
        146,
        242,
        39
      ]
    },
    {
      "name": "pendingConfig",
      "discriminator": [
        109,
        48,
        178,
        191,
        125,
        67,
        26,
        70
      ]
    },
    {
      "name": "referral",
      "discriminator": [
        30,
        235,
        136,
        224,
        106,
        107,
        49,
        64
      ]
    },
    {
      "name": "roll",
      "discriminator": [
        161,
        58,
        48,
        84,
        21,
        66,
        7,
        123
      ]
    },
    {
      "name": "species",
      "discriminator": [
        149,
        251,
        88,
        254,
        132,
        19,
        25,
        199
      ]
    }
  ],
  "events": [
    {
      "name": "boughtBack",
      "discriminator": [
        188,
        156,
        61,
        154,
        116,
        184,
        186,
        21
      ]
    },
    {
      "name": "bountyClosed",
      "discriminator": [
        93,
        75,
        96,
        53,
        212,
        127,
        82,
        120
      ]
    },
    {
      "name": "bountyPosted",
      "discriminator": [
        61,
        61,
        26,
        239,
        184,
        44,
        139,
        232
      ]
    },
    {
      "name": "configApplied",
      "discriminator": [
        193,
        101,
        90,
        205,
        113,
        125,
        184,
        13
      ]
    },
    {
      "name": "configProposed",
      "discriminator": [
        148,
        34,
        23,
        129,
        45,
        161,
        66,
        192
      ]
    },
    {
      "name": "creatureSold",
      "discriminator": [
        235,
        1,
        92,
        124,
        23,
        40,
        210,
        138
      ]
    },
    {
      "name": "delisted",
      "discriminator": [
        127,
        52,
        154,
        240,
        230,
        144,
        87,
        87
      ]
    },
    {
      "name": "fused",
      "discriminator": [
        21,
        204,
        251,
        12,
        200,
        182,
        121,
        202
      ]
    },
    {
      "name": "graduated",
      "discriminator": [
        51,
        241,
        66,
        50,
        140,
        245,
        156,
        192
      ]
    },
    {
      "name": "graduatedTrade",
      "discriminator": [
        251,
        195,
        90,
        54,
        150,
        197,
        248,
        251
      ]
    },
    {
      "name": "hatched",
      "discriminator": [
        19,
        239,
        110,
        239,
        79,
        219,
        18,
        107
      ]
    },
    {
      "name": "listed",
      "discriminator": [
        243,
        173,
        136,
        195,
        125,
        241,
        12,
        99
      ]
    },
    {
      "name": "melted",
      "discriminator": [
        21,
        93,
        115,
        74,
        137,
        4,
        202,
        152
      ]
    },
    {
      "name": "migrated",
      "discriminator": [
        2,
        66,
        164,
        53,
        158,
        122,
        128,
        236
      ]
    },
    {
      "name": "nested",
      "discriminator": [
        121,
        96,
        201,
        41,
        70,
        181,
        186,
        166
      ]
    },
    {
      "name": "poolFeesCollected",
      "discriminator": [
        218,
        74,
        163,
        42,
        8,
        152,
        57,
        242
      ]
    },
    {
      "name": "potFunded",
      "discriminator": [
        167,
        33,
        106,
        47,
        69,
        169,
        85,
        68
      ]
    },
    {
      "name": "randomnessBound",
      "discriminator": [
        32,
        171,
        10,
        17,
        24,
        220,
        215,
        187
      ]
    },
    {
      "name": "rebirthStarted",
      "discriminator": [
        89,
        152,
        226,
        57,
        206,
        241,
        254,
        176
      ]
    },
    {
      "name": "referralPaid",
      "discriminator": [
        70,
        190,
        133,
        42,
        145,
        213,
        87,
        197
      ]
    },
    {
      "name": "released",
      "discriminator": [
        232,
        229,
        255,
        136,
        101,
        189,
        15,
        220
      ]
    },
    {
      "name": "revealed",
      "discriminator": [
        180,
        7,
        199,
        88,
        154,
        19,
        181,
        154
      ]
    },
    {
      "name": "speciesCreated",
      "discriminator": [
        18,
        241,
        88,
        163,
        133,
        20,
        214,
        29
      ]
    },
    {
      "name": "traded",
      "discriminator": [
        225,
        202,
        73,
        175,
        147,
        43,
        160,
        150
      ]
    },
    {
      "name": "unnested",
      "discriminator": [
        251,
        62,
        101,
        100,
        126,
        145,
        94,
        38
      ]
    },
    {
      "name": "warChestPaid",
      "discriminator": [
        230,
        243,
        139,
        54,
        245,
        115,
        123,
        21
      ]
    }
  ],
  "errors": [
    {
      "code": 6000,
      "name": "paused",
      "msg": "xomu is paused"
    },
    {
      "code": 6001,
      "name": "badName",
      "msg": "Name must be 1-32 characters"
    },
    {
      "code": 6002,
      "name": "badSymbol",
      "msg": "Symbol must be 1-10 characters"
    },
    {
      "code": 6003,
      "name": "badUri",
      "msg": "Metadata URI is too long"
    },
    {
      "code": 6004,
      "name": "badSpecies",
      "msg": "Unknown class, element or palette"
    },
    {
      "code": 6005,
      "name": "badConfig",
      "msg": "Invalid config"
    },
    {
      "code": 6006,
      "name": "zeroAmount",
      "msg": "Amount must be greater than zero"
    },
    {
      "code": 6007,
      "name": "slippage",
      "msg": "Price moved beyond your slippage limit"
    },
    {
      "code": 6008,
      "name": "mathOverflow",
      "msg": "Math overflow"
    },
    {
      "code": 6009,
      "name": "offCurve",
      "msg": "This species is no longer on its bonding curve"
    },
    {
      "code": 6010,
      "name": "stillOnCurve",
      "msg": "Only possible once the species has graduated"
    },
    {
      "code": 6011,
      "name": "soldOut",
      "msg": "Not enough eggs left on the curve"
    },
    {
      "code": 6012,
      "name": "notAlive",
      "msg": "This creature is busy hatching or being reborn"
    },
    {
      "code": 6013,
      "name": "notPending",
      "msg": "Nothing to reveal"
    },
    {
      "code": 6014,
      "name": "tooEarly",
      "msg": "The reveal has to wait for the next slot"
    },
    {
      "code": 6015,
      "name": "notOwner",
      "msg": "You do not own this creature"
    },
    {
      "code": 6016,
      "name": "badAsset",
      "msg": "Not a Metaplex Core asset"
    },
    {
      "code": 6017,
      "name": "sameParents",
      "msg": "Fusion needs creatures of two different species"
    },
    {
      "code": 6018,
      "name": "cooldown",
      "msg": "This creature fused too recently"
    },
    {
      "code": 6019,
      "name": "notFusion",
      "msg": "Not a fusion species"
    },
    {
      "code": 6020,
      "name": "alreadyMigrated",
      "msg": "Already migrated"
    },
    {
      "code": 6021,
      "name": "unsupportedMint",
      "msg": "Tokens with transfer fees are not supported"
    },
    {
      "code": 6022,
      "name": "badVault",
      "msg": "Wrong vault account"
    },
    {
      "code": 6023,
      "name": "badRoute",
      "msg": "Fee routes are 10% steps adding up to 100%"
    },
    {
      "code": 6024,
      "name": "notOperator",
      "msg": "Only the admin or the keeper may do this"
    },
    {
      "code": 6025,
      "name": "notNested",
      "msg": "This creature is not in a nest"
    },
    {
      "code": 6026,
      "name": "nestLocked",
      "msg": "The nest is still locked"
    },
    {
      "code": 6027,
      "name": "bountyMismatch",
      "msg": "This creature does not match the bounty"
    },
    {
      "code": 6028,
      "name": "priceChanged",
      "msg": "The price changed"
    },
    {
      "code": 6029,
      "name": "notUpgradable",
      "msg": "This account does not need an upgrade"
    },
    {
      "code": 6030,
      "name": "selfReferral",
      "msg": "A wallet cannot refer itself"
    },
    {
      "code": 6031,
      "name": "badReferrer",
      "msg": "The referrer does not match the trader's referral"
    },
    {
      "code": 6032,
      "name": "badPool",
      "msg": "Wrong pool program or config"
    },
    {
      "code": 6033,
      "name": "overCap",
      "msg": "Payout is over the rate cap for this window"
    },
    {
      "code": 6034,
      "name": "notUpgradeAuthority",
      "msg": "Only the program's upgrade authority may initialize"
    },
    {
      "code": 6035,
      "name": "notPendingAdmin",
      "msg": "Only the proposed admin may accept"
    },
    {
      "code": 6036,
      "name": "adminChange",
      "msg": "Admin changes go through propose_admin and accept_admin"
    },
    {
      "code": 6037,
      "name": "overMaxFee",
      "msg": "The fee is higher than you allowed"
    },
    {
      "code": 6038,
      "name": "assetInUse",
      "msg": "This creature's NFT address is still in use"
    },
    {
      "code": 6039,
      "name": "badRandomness",
      "msg": "Not a Switchboard randomness account"
    },
    {
      "code": 6040,
      "name": "staleRandomness",
      "msg": "The randomness was not committed in the previous slot"
    },
    {
      "code": 6041,
      "name": "randomnessNotReady",
      "msg": "The randomness is not revealed in this slot"
    },
    {
      "code": 6042,
      "name": "notBound",
      "msg": "No randomness is bound to this roll yet"
    },
    {
      "code": 6043,
      "name": "bindTooEarly",
      "msg": "Randomness cannot be bound to this roll yet"
    },
    {
      "code": 6044,
      "name": "vrfDisabled",
      "msg": "This build takes its randomness from SlotHashes"
    },
    {
      "code": 6045,
      "name": "noRoll",
      "msg": "This roll needs its roll account"
    },
    {
      "code": 6046,
      "name": "wrongRandomness",
      "msg": "Wrong randomness account for this roll"
    },
    {
      "code": 6047,
      "name": "notUpgraded",
      "msg": "Run the account upgrade for this program version first"
    },
    {
      "code": 6048,
      "name": "crankTooSoon",
      "msg": "This coin was cranked moments ago; try again shortly"
    },
    {
      "code": 6049,
      "name": "useTimelock",
      "msg": "Fee terms and the treasury change through propose_config and apply_config"
    },
    {
      "code": 6050,
      "name": "notDue",
      "msg": "This config change is not due yet"
    },
    {
      "code": 6051,
      "name": "badGenomeName",
      "msg": "Genome names are 1 to 16 printable characters, and the list is full at 32"
    }
  ],
  "types": [
    {
      "name": "boughtBack",
      "docs": [
        "SOL from the burn pot bought tokens off the curve and burned them"
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "species",
            "type": "pubkey"
          },
          {
            "name": "sol",
            "type": "u64"
          },
          {
            "name": "tokens",
            "type": "u64"
          },
          {
            "name": "virtualSol",
            "type": "u64"
          },
          {
            "name": "virtualTokens",
            "type": "u64"
          },
          {
            "name": "realSol",
            "type": "u64"
          },
          {
            "name": "realTokens",
            "type": "u64"
          },
          {
            "name": "timestamp",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "bounty",
      "docs": [
        "SOL waiting for the first creature that matches; any species when",
        "`species` is the default key"
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "buyer",
            "type": "pubkey"
          },
          {
            "name": "species",
            "type": "pubkey"
          },
          {
            "name": "seed",
            "type": "u64"
          },
          {
            "name": "price",
            "docs": [
              "lamports, royalty included"
            ],
            "type": "u64"
          },
          {
            "name": "minRarity",
            "type": "u8"
          },
          {
            "name": "shiny",
            "type": "bool"
          },
          {
            "name": "founder",
            "type": "bool"
          },
          {
            "name": "createdAt",
            "type": "i64"
          },
          {
            "name": "bump",
            "type": "u8"
          },
          {
            "name": "royalty",
            "type": {
              "defined": {
                "name": "royaltyLock"
              }
            }
          }
        ]
      }
    },
    {
      "name": "bountyArgs",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "species",
            "docs": [
              "the default key takes any species"
            ],
            "type": "pubkey"
          },
          {
            "name": "price",
            "type": "u64"
          },
          {
            "name": "minRarity",
            "type": "u8"
          },
          {
            "name": "shiny",
            "type": "bool"
          },
          {
            "name": "founder",
            "type": "bool"
          }
        ]
      }
    },
    {
      "name": "bountyClosed",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "bounty",
            "type": "pubkey"
          },
          {
            "name": "buyer",
            "type": "pubkey"
          },
          {
            "name": "timestamp",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "bountyPosted",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "bounty",
            "type": "pubkey"
          },
          {
            "name": "buyer",
            "type": "pubkey"
          },
          {
            "name": "species",
            "type": "pubkey"
          },
          {
            "name": "price",
            "type": "u64"
          },
          {
            "name": "minRarity",
            "type": "u8"
          },
          {
            "name": "shiny",
            "type": "bool"
          },
          {
            "name": "founder",
            "type": "bool"
          },
          {
            "name": "timestamp",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "config",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "admin",
            "type": "pubkey"
          },
          {
            "name": "treasury",
            "type": "pubkey"
          },
          {
            "name": "paused",
            "type": "bool"
          },
          {
            "name": "params",
            "type": {
              "defined": {
                "name": "configParams"
              }
            }
          },
          {
            "name": "nftUriBase",
            "docs": [
              "NFT metadata lives at `nft_uri_base` + asset address"
            ],
            "type": "string"
          },
          {
            "name": "species",
            "type": "u64"
          },
          {
            "name": "bump",
            "type": "u8"
          },
          {
            "name": "prizeBump",
            "type": "u8"
          },
          {
            "name": "authorityBump",
            "type": "u8"
          },
          {
            "name": "keeper",
            "docs": [
              "the server's key: cranks reveals and buybacks, and pays raid and clash",
              "rewards out of the prize pool into species burn pots"
            ],
            "type": "pubkey"
          },
          {
            "name": "nestLockSecs",
            "docs": [
              "how long a creature must stay in its nest"
            ],
            "type": "i64"
          },
          {
            "name": "prizeDay",
            "docs": [
              "UTC day (unix secs / DAY) of `prize_spent`"
            ],
            "type": "u64"
          },
          {
            "name": "prizeSpent",
            "docs": [
              "lamports `fund_burn` and `award_prize` took out of the prize pool that day"
            ],
            "type": "u64"
          },
          {
            "name": "reserved",
            "type": {
              "array": [
                "u8",
                16
              ]
            }
          },
          {
            "name": "pendingAdmin",
            "docs": [
              "the admin `propose_admin` named, until it accepts"
            ],
            "type": "pubkey"
          },
          {
            "name": "ext",
            "docs": [
              "absent on configs written before it existed; `upgrade_config` adds it"
            ],
            "type": {
              "defined": {
                "name": "configTail"
              }
            }
          }
        ]
      }
    },
    {
      "name": "configApplied",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "treasury",
            "type": "pubkey"
          },
          {
            "name": "timestamp",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "configParams",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "feeBps",
            "docs": [
              "trade fee once the launch window is over"
            ],
            "type": "u16"
          },
          {
            "name": "creatorShareBps",
            "type": "u16"
          },
          {
            "name": "prizeShareBps",
            "type": "u16"
          },
          {
            "name": "snipeFeeBps",
            "docs": [
              "trade fee at second zero of a launch, fading to `fee_bps`"
            ],
            "type": "u16"
          },
          {
            "name": "snipeSecs",
            "type": "u32"
          },
          {
            "name": "parentShareBps",
            "docs": [
              "part of a fusion species' creator fees that flows to its two parents"
            ],
            "type": "u16"
          },
          {
            "name": "royaltyBps",
            "type": "u16"
          },
          {
            "name": "founders",
            "docs": [
              "the first hatches of every species are marked Founder"
            ],
            "type": "u16"
          },
          {
            "name": "launchFee",
            "type": "u64"
          },
          {
            "name": "initialVirtualSol",
            "type": "u64"
          },
          {
            "name": "initialVirtualTokens",
            "type": "u64"
          },
          {
            "name": "curveTokens",
            "type": "u64"
          },
          {
            "name": "totalSupply",
            "type": "u64"
          },
          {
            "name": "eggTokens",
            "docs": [
              "tokens locked inside every creature"
            ],
            "type": "u64"
          },
          {
            "name": "rebirthTokens",
            "type": "u64"
          },
          {
            "name": "hatchFee",
            "docs": [
              "SOL fee for hatching or rebirthing with tokens after graduation"
            ],
            "type": "u64"
          },
          {
            "name": "fusionFee",
            "type": "u64"
          },
          {
            "name": "fusionBurnTokens",
            "docs": [
              "tokens bought and burned on each parent curve by a fusion"
            ],
            "type": "u64"
          },
          {
            "name": "fusionParentFee",
            "docs": [
              "SOL paid to a parent that is no longer on its curve"
            ],
            "type": "u64"
          },
          {
            "name": "fusionCooldownSecs",
            "type": "i64"
          },
          {
            "name": "assetRent",
            "docs": [
              "lamports escrowed per hatch to pay for the NFT account"
            ],
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "configProposed",
      "docs": [
        "new fee terms or treasury queued; `apply_config` may apply them from `effective_at`"
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "treasury",
            "type": "pubkey"
          },
          {
            "name": "effectiveAt",
            "type": "i64"
          },
          {
            "name": "timestamp",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "configTail",
      "docs": [
        "fields Config gained after launch"
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "version",
            "docs": [
              "0 means absent"
            ],
            "type": "u8"
          },
          {
            "name": "keeperWarCap",
            "docs": [
              "lamports the keeper may pay out of war chests, across every species, per",
              "KEEPER_WAR_WINDOW; a stolen keeper key cannot empty them"
            ],
            "type": "u64"
          },
          {
            "name": "keeperWarAt",
            "docs": [
              "when `keeper_war_spent` was last booked"
            ],
            "type": "i64"
          },
          {
            "name": "keeperWarSpent",
            "type": "u64"
          },
          {
            "name": "reserved",
            "type": {
              "array": [
                "u8",
                32
              ]
            }
          }
        ]
      }
    },
    {
      "name": "creature",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "species",
            "type": "pubkey"
          },
          {
            "name": "asset",
            "type": "pubkey"
          },
          {
            "name": "committer",
            "docs": [
              "who paid for the pending hatch or rebirth and gets its escrow back"
            ],
            "type": "pubkey"
          },
          {
            "name": "seed",
            "docs": [
              "client-picked, so buyers racing in one slot never collide"
            ],
            "type": "u64"
          },
          {
            "name": "index",
            "type": "u64"
          },
          {
            "name": "backing",
            "type": "u64"
          },
          {
            "name": "escrow",
            "type": "u64"
          },
          {
            "name": "commitSlot",
            "type": "u64"
          },
          {
            "name": "state",
            "type": "u8"
          },
          {
            "name": "rarity",
            "type": "u8"
          },
          {
            "name": "shiny",
            "type": "bool"
          },
          {
            "name": "founder",
            "type": "bool"
          },
          {
            "name": "generation",
            "type": "u16"
          },
          {
            "name": "dna",
            "type": {
              "array": [
                "u8",
                32
              ]
            }
          },
          {
            "name": "lastFused",
            "type": "i64"
          },
          {
            "name": "bornAt",
            "type": "i64"
          },
          {
            "name": "bump",
            "type": "u8"
          },
          {
            "name": "assetBump",
            "type": "u8"
          },
          {
            "name": "ext",
            "docs": [
              "room for fields a later program adds; absent on creatures made before it existed"
            ],
            "type": {
              "defined": {
                "name": "creatureTail"
              }
            }
          }
        ]
      }
    },
    {
      "name": "creatureSold",
      "docs": [
        "a creature changed hands in the market, by listing or by bounty"
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "species",
            "type": "pubkey"
          },
          {
            "name": "creature",
            "type": "pubkey"
          },
          {
            "name": "seller",
            "type": "pubkey"
          },
          {
            "name": "buyer",
            "type": "pubkey"
          },
          {
            "name": "price",
            "type": "u64"
          },
          {
            "name": "royalty",
            "type": "u64"
          },
          {
            "name": "bounty",
            "type": "bool"
          },
          {
            "name": "timestamp",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "creatureTail",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "version",
            "docs": [
              "0 means absent"
            ],
            "type": "u8"
          },
          {
            "name": "reserved",
            "type": {
              "array": [
                "u8",
                31
              ]
            }
          }
        ]
      }
    },
    {
      "name": "delisted",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "listing",
            "type": "pubkey"
          },
          {
            "name": "creature",
            "type": "pubkey"
          },
          {
            "name": "seller",
            "type": "pubkey"
          },
          {
            "name": "timestamp",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "feeLock",
      "docs": [
        "fee terms snapshotted at launch, so a later config change cannot raise them"
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "version",
            "docs": [
              "0 means absent (a species launched before the lock existed)"
            ],
            "type": "u8"
          },
          {
            "name": "feeBps",
            "type": "u16"
          },
          {
            "name": "snipeFeeBps",
            "type": "u16"
          },
          {
            "name": "snipeSecs",
            "type": "u32"
          },
          {
            "name": "creatorShareBps",
            "type": "u16"
          },
          {
            "name": "prizeShareBps",
            "docs": [
              "version 2: the prize and fusion-parent shares are locked too, so no config",
              "change can make a coin's shares add up past the whole fee"
            ],
            "type": "u16"
          },
          {
            "name": "parentShareBps",
            "type": "u16"
          },
          {
            "name": "crankSlot",
            "docs": [
              "slot of the last buyback crank (see CRANK_GAP_SLOTS)"
            ],
            "type": "u64"
          },
          {
            "name": "reserved",
            "type": {
              "array": [
                "u8",
                9
              ]
            }
          }
        ]
      }
    },
    {
      "name": "fuseArgs",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "name",
            "type": "string"
          },
          {
            "name": "symbol",
            "type": "string"
          },
          {
            "name": "uri",
            "type": "string"
          },
          {
            "name": "classFromB",
            "docs": [
              "take the body plan of the second parent instead of the first"
            ],
            "type": "bool"
          },
          {
            "name": "palette",
            "type": "u8"
          },
          {
            "name": "route",
            "type": {
              "array": [
                "u16",
                4
              ]
            }
          },
          {
            "name": "maxSol",
            "docs": [
              "most lamports the fuser will pay: the fee plus feeding both parents"
            ],
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "fused",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "species",
            "type": "pubkey"
          },
          {
            "name": "fuser",
            "type": "pubkey"
          },
          {
            "name": "parents",
            "type": {
              "array": [
                "pubkey",
                2
              ]
            }
          },
          {
            "name": "creatures",
            "type": {
              "array": [
                "pubkey",
                2
              ]
            }
          },
          {
            "name": "solCost",
            "type": "u64"
          },
          {
            "name": "burned",
            "type": {
              "array": [
                "u64",
                2
              ]
            }
          },
          {
            "name": "timestamp",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "genome",
      "docs": [
        "classes and elements added after the program was built, appended after the compiled",
        "lists (genome::CLASSES, genome::ELEMENTS); indexes are append-only"
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "bump",
            "type": "u8"
          },
          {
            "name": "classes",
            "type": {
              "vec": "string"
            }
          },
          {
            "name": "elements",
            "type": {
              "vec": "string"
            }
          }
        ]
      }
    },
    {
      "name": "graduated",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "species",
            "type": "pubkey"
          },
          {
            "name": "realSol",
            "type": "u64"
          },
          {
            "name": "timestamp",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "graduatedTrade",
      "docs": [
        "a graduated coin traded on its Raydium pool through xomu"
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "species",
            "type": "pubkey"
          },
          {
            "name": "trader",
            "type": "pubkey"
          },
          {
            "name": "buy",
            "type": "bool"
          },
          {
            "name": "sol",
            "docs": [
              "lamports on the SOL side"
            ],
            "type": "u64"
          },
          {
            "name": "referral",
            "docs": [
              "lamports paid to the trader's referrer out of the creator fees"
            ],
            "type": "u64"
          },
          {
            "name": "timestamp",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "hatched",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "species",
            "type": "pubkey"
          },
          {
            "name": "creature",
            "type": "pubkey"
          },
          {
            "name": "buyer",
            "type": "pubkey"
          },
          {
            "name": "index",
            "type": "u64"
          },
          {
            "name": "solCost",
            "type": "u64"
          },
          {
            "name": "fee",
            "type": "u64"
          },
          {
            "name": "tokensIn",
            "type": "u64"
          },
          {
            "name": "burned",
            "type": "u64"
          },
          {
            "name": "virtualSol",
            "type": "u64"
          },
          {
            "name": "virtualTokens",
            "type": "u64"
          },
          {
            "name": "realSol",
            "type": "u64"
          },
          {
            "name": "realTokens",
            "type": "u64"
          },
          {
            "name": "timestamp",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "listed",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "listing",
            "type": "pubkey"
          },
          {
            "name": "species",
            "type": "pubkey"
          },
          {
            "name": "creature",
            "type": "pubkey"
          },
          {
            "name": "seller",
            "type": "pubkey"
          },
          {
            "name": "price",
            "type": "u64"
          },
          {
            "name": "timestamp",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "listing",
      "docs": [
        "a creature for sale at a fixed price; the listing holds the NFT meanwhile"
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "seller",
            "type": "pubkey"
          },
          {
            "name": "creature",
            "type": "pubkey"
          },
          {
            "name": "species",
            "type": "pubkey"
          },
          {
            "name": "asset",
            "type": "pubkey"
          },
          {
            "name": "price",
            "docs": [
              "lamports, royalty included"
            ],
            "type": "u64"
          },
          {
            "name": "listedAt",
            "type": "i64"
          },
          {
            "name": "bump",
            "type": "u8"
          },
          {
            "name": "royalty",
            "type": {
              "defined": {
                "name": "royaltyLock"
              }
            }
          }
        ]
      }
    },
    {
      "name": "melted",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "species",
            "type": "pubkey"
          },
          {
            "name": "creature",
            "type": "pubkey"
          },
          {
            "name": "owner",
            "type": "pubkey"
          },
          {
            "name": "index",
            "type": "u64"
          },
          {
            "name": "tokens",
            "type": "u64"
          },
          {
            "name": "timestamp",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "migrated",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "species",
            "type": "pubkey"
          },
          {
            "name": "sol",
            "type": "u64"
          },
          {
            "name": "tokens",
            "type": "u64"
          },
          {
            "name": "timestamp",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "nest",
      "docs": [
        "a creature resting in its nest; closing it ends the nest"
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "creature",
            "type": "pubkey"
          },
          {
            "name": "species",
            "type": "pubkey"
          },
          {
            "name": "owner",
            "type": "pubkey"
          },
          {
            "name": "nestedAt",
            "type": "i64"
          },
          {
            "name": "bump",
            "type": "u8"
          },
          {
            "name": "lock",
            "docs": [
              "absent on nests made before it existed, which follow the current config lock"
            ],
            "type": {
              "defined": {
                "name": "nestLock"
              }
            }
          }
        ]
      }
    },
    {
      "name": "nestLock",
      "docs": [
        "when the nest unlocks, fixed when the creature went in"
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "version",
            "docs": [
              "0 means absent (a nest made before the lock existed)"
            ],
            "type": "u8"
          },
          {
            "name": "unlockAt",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "nested",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "species",
            "type": "pubkey"
          },
          {
            "name": "creature",
            "type": "pubkey"
          },
          {
            "name": "owner",
            "type": "pubkey"
          },
          {
            "name": "timestamp",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "pendingConfig",
      "docs": [
        "a change to the fee terms or the treasury, waiting out CONFIG_TIMELOCK_SECS so",
        "holders see it coming; anyone may apply it once it is due"
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "treasury",
            "type": "pubkey"
          },
          {
            "name": "params",
            "type": {
              "defined": {
                "name": "configParams"
              }
            }
          },
          {
            "name": "effectiveAt",
            "type": "i64"
          },
          {
            "name": "bump",
            "type": "u8"
          }
        ]
      }
    },
    {
      "name": "poolFeesCollected",
      "docs": [
        "a graduated coin's Raydium creator fee, collected and split"
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "species",
            "type": "pubkey"
          },
          {
            "name": "creator",
            "type": "u64"
          },
          {
            "name": "protocol",
            "type": "u64"
          },
          {
            "name": "timestamp",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "potFunded",
      "docs": [
        "the prize pool or a graduated burn pot topped up a species pot"
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "species",
            "type": "pubkey"
          },
          {
            "name": "burn",
            "type": "u64"
          },
          {
            "name": "warChest",
            "type": "u64"
          },
          {
            "name": "timestamp",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "randomnessBound",
      "docs": [
        "a Switchboard randomness account was bound to a pending roll"
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "creature",
            "type": "pubkey"
          },
          {
            "name": "randomness",
            "type": "pubkey"
          },
          {
            "name": "seedSlot",
            "type": "u64"
          },
          {
            "name": "signer",
            "type": "pubkey"
          }
        ]
      }
    },
    {
      "name": "rebirthStarted",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "species",
            "type": "pubkey"
          },
          {
            "name": "creature",
            "type": "pubkey"
          },
          {
            "name": "owner",
            "type": "pubkey"
          },
          {
            "name": "index",
            "type": "u64"
          },
          {
            "name": "solCost",
            "type": "u64"
          },
          {
            "name": "fee",
            "type": "u64"
          },
          {
            "name": "burned",
            "type": "u64"
          },
          {
            "name": "timestamp",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "referral",
      "docs": [
        "who invited a wallet, set once by that wallet; trades that name it pay the",
        "referrer their share of the fee in the same transaction"
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "user",
            "type": "pubkey"
          },
          {
            "name": "referrer",
            "type": "pubkey"
          },
          {
            "name": "bump",
            "type": "u8"
          }
        ]
      }
    },
    {
      "name": "referralPaid",
      "docs": [
        "a trade paid the trader's referrer their share of the fee"
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "species",
            "type": "pubkey"
          },
          {
            "name": "trader",
            "type": "pubkey"
          },
          {
            "name": "referrer",
            "type": "pubkey"
          },
          {
            "name": "lamports",
            "type": "u64"
          },
          {
            "name": "timestamp",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "released",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "species",
            "type": "pubkey"
          },
          {
            "name": "creature",
            "type": "pubkey"
          },
          {
            "name": "owner",
            "type": "pubkey"
          },
          {
            "name": "index",
            "type": "u64"
          },
          {
            "name": "solOut",
            "type": "u64"
          },
          {
            "name": "fee",
            "type": "u64"
          },
          {
            "name": "virtualSol",
            "type": "u64"
          },
          {
            "name": "virtualTokens",
            "type": "u64"
          },
          {
            "name": "realSol",
            "type": "u64"
          },
          {
            "name": "realTokens",
            "type": "u64"
          },
          {
            "name": "timestamp",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "revealed",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "species",
            "type": "pubkey"
          },
          {
            "name": "creature",
            "type": "pubkey"
          },
          {
            "name": "asset",
            "type": "pubkey"
          },
          {
            "name": "owner",
            "type": "pubkey"
          },
          {
            "name": "index",
            "type": "u64"
          },
          {
            "name": "generation",
            "type": "u16"
          },
          {
            "name": "rarity",
            "type": "u8"
          },
          {
            "name": "shiny",
            "type": "bool"
          },
          {
            "name": "founder",
            "type": "bool"
          },
          {
            "name": "dna",
            "type": {
              "array": [
                "u8",
                32
              ]
            }
          },
          {
            "name": "late",
            "docs": [
              "the commit slot had aged out of SlotHashes, so the roll was forced Common"
            ],
            "type": "bool"
          }
        ]
      }
    },
    {
      "name": "roll",
      "docs": [
        "the pending genome roll of a hatch or rebirth, made at commit and closed at the",
        "reveal (its rent back to the committer). It pins the nest boost as it was when the",
        "buyer paid, and, in VRF builds, the Switchboard randomness account the roll uses."
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "creature",
            "type": "pubkey"
          },
          {
            "name": "payer",
            "docs": [
              "who paid the rent"
            ],
            "type": "pubkey"
          },
          {
            "name": "randomness",
            "docs": [
              "Switchboard randomness account bound to this roll; default until bound (VRF builds)"
            ],
            "type": "pubkey"
          },
          {
            "name": "seedSlot",
            "docs": [
              "that account's seed slot when bound"
            ],
            "type": "u64"
          },
          {
            "name": "commitSlot",
            "docs": [
              "slot of the hatch or rebirth commit"
            ],
            "type": "u64"
          },
          {
            "name": "boundSlot",
            "docs": [
              "slot randomness was last bound"
            ],
            "type": "u64"
          },
          {
            "name": "boost",
            "docs": [
              "genome::nest_boost at commit"
            ],
            "type": "u32"
          },
          {
            "name": "bump",
            "type": "u8"
          },
          {
            "name": "rebound",
            "docs": [
              "set once randomness was bound a second time: whoever re-binds could have seen the",
              "first value, so a re-bound roll is capped at Common and never shiny"
            ],
            "type": "bool"
          },
          {
            "name": "reserved",
            "type": {
              "array": [
                "u8",
                31
              ]
            }
          }
        ]
      }
    },
    {
      "name": "royaltyLock",
      "docs": [
        "the royalty a listing or bounty was made under"
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "version",
            "docs": [
              "0 means absent (posted before the lock existed)"
            ],
            "type": "u8"
          },
          {
            "name": "royaltyBps",
            "type": "u16"
          }
        ]
      }
    },
    {
      "name": "species",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "mint",
            "type": "pubkey"
          },
          {
            "name": "creator",
            "type": "pubkey"
          },
          {
            "name": "collection",
            "type": "pubkey"
          },
          {
            "name": "tokenProgram",
            "type": "pubkey"
          },
          {
            "name": "parents",
            "docs": [
              "the two species a fusion came from"
            ],
            "type": {
              "array": [
                "pubkey",
                2
              ]
            }
          },
          {
            "name": "kind",
            "type": "u8"
          },
          {
            "name": "class",
            "type": "u8"
          },
          {
            "name": "elements",
            "type": {
              "array": [
                "u8",
                2
              ]
            }
          },
          {
            "name": "palette",
            "type": "u8"
          },
          {
            "name": "graduated",
            "type": "bool"
          },
          {
            "name": "migrated",
            "type": "bool"
          },
          {
            "name": "virtualSol",
            "type": "u64"
          },
          {
            "name": "virtualTokens",
            "type": "u64"
          },
          {
            "name": "realSol",
            "type": "u64"
          },
          {
            "name": "realTokens",
            "docs": [
              "unsold tokens still on the curve"
            ],
            "type": "u64"
          },
          {
            "name": "eggTokens",
            "type": "u64"
          },
          {
            "name": "burnBps",
            "docs": [
              "wild species burn this share of every deposit"
            ],
            "type": "u16"
          },
          {
            "name": "wildFee",
            "docs": [
              "wild species charge this many lamports per hatch or rebirth"
            ],
            "type": "u64"
          },
          {
            "name": "creatorFees",
            "type": "u64"
          },
          {
            "name": "parentFees",
            "type": "u64"
          },
          {
            "name": "prizeFees",
            "type": "u64"
          },
          {
            "name": "protocolFees",
            "type": "u64"
          },
          {
            "name": "hatched",
            "docs": [
              "next hatch number, also the count ever hatched"
            ],
            "type": "u64"
          },
          {
            "name": "alive",
            "type": "u64"
          },
          {
            "name": "backing",
            "docs": [
              "tokens locked inside living creatures"
            ],
            "type": "u64"
          },
          {
            "name": "burned",
            "type": "u64"
          },
          {
            "name": "createdAt",
            "type": "i64"
          },
          {
            "name": "name",
            "type": "string"
          },
          {
            "name": "bump",
            "type": "u8"
          },
          {
            "name": "collectionBump",
            "type": "u8"
          },
          {
            "name": "route",
            "docs": [
              "Fee Router, picked at launch and locked: creator, cashback, burn, war",
              "chest. All zero (species from before the router) means all creator."
            ],
            "type": {
              "array": [
                "u16",
                4
              ]
            }
          },
          {
            "name": "burnPending",
            "docs": [
              "lamports waiting to buy the coin back and burn it"
            ],
            "type": "u64"
          },
          {
            "name": "warChest",
            "docs": [
              "lamports set aside for the species' fighters"
            ],
            "type": "u64"
          },
          {
            "name": "nested",
            "docs": [
              "creatures sitting in a nest"
            ],
            "type": "u64"
          },
          {
            "name": "warEpoch",
            "docs": [
              "six-hour window (unix secs / WAR_WINDOW) of `war_paid`"
            ],
            "type": "u64"
          },
          {
            "name": "warPaid",
            "docs": [
              "lamports paid out of the war chest in that window"
            ],
            "type": "u64"
          },
          {
            "name": "burnFunded",
            "docs": [
              "the part of `burn_pending` that came from the prize pool through `fund_burn`;",
              "it may only buy the coin back, or return to the prize pool"
            ],
            "type": "u64"
          },
          {
            "name": "graduatedAt",
            "docs": [
              "when the curve sold out; 0 for species that graduated before this was kept"
            ],
            "type": "i64"
          },
          {
            "name": "fees",
            "docs": [
              "the fee terms the species launched under; absent (zero) on older species,",
              "which follow the current config"
            ],
            "type": {
              "defined": {
                "name": "feeLock"
              }
            }
          }
        ]
      }
    },
    {
      "name": "speciesArgs",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "name",
            "type": "string"
          },
          {
            "name": "symbol",
            "type": "string"
          },
          {
            "name": "uri",
            "type": "string"
          },
          {
            "name": "class",
            "type": "u8"
          },
          {
            "name": "element",
            "type": "u8"
          },
          {
            "name": "palette",
            "type": "u8"
          },
          {
            "name": "route",
            "docs": [
              "Fee Router: creator, cashback, burn, war chest, locked for good"
            ],
            "type": {
              "array": [
                "u16",
                4
              ]
            }
          }
        ]
      }
    },
    {
      "name": "speciesCreated",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "species",
            "type": "pubkey"
          },
          {
            "name": "mint",
            "type": "pubkey"
          },
          {
            "name": "creator",
            "type": "pubkey"
          },
          {
            "name": "collection",
            "type": "pubkey"
          },
          {
            "name": "kind",
            "type": "u8"
          },
          {
            "name": "name",
            "type": "string"
          },
          {
            "name": "symbol",
            "type": "string"
          },
          {
            "name": "uri",
            "type": "string"
          },
          {
            "name": "class",
            "type": "u8"
          },
          {
            "name": "elements",
            "type": {
              "array": [
                "u8",
                2
              ]
            }
          },
          {
            "name": "palette",
            "type": "u8"
          },
          {
            "name": "parents",
            "type": {
              "array": [
                "pubkey",
                2
              ]
            }
          },
          {
            "name": "timestamp",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "traded",
      "docs": [
        "a plain token buy or sell on the curve; `sol` is what the trader paid",
        "(buy, fee included) or received (sell, after the fee)"
      ],
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "species",
            "type": "pubkey"
          },
          {
            "name": "trader",
            "type": "pubkey"
          },
          {
            "name": "isBuy",
            "type": "bool"
          },
          {
            "name": "sol",
            "type": "u64"
          },
          {
            "name": "fee",
            "type": "u64"
          },
          {
            "name": "tokens",
            "type": "u64"
          },
          {
            "name": "virtualSol",
            "type": "u64"
          },
          {
            "name": "virtualTokens",
            "type": "u64"
          },
          {
            "name": "realSol",
            "type": "u64"
          },
          {
            "name": "realTokens",
            "type": "u64"
          },
          {
            "name": "timestamp",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "unnested",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "species",
            "type": "pubkey"
          },
          {
            "name": "creature",
            "type": "pubkey"
          },
          {
            "name": "owner",
            "type": "pubkey"
          },
          {
            "name": "nestedAt",
            "type": "i64"
          },
          {
            "name": "timestamp",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "warChestPaid",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "species",
            "type": "pubkey"
          },
          {
            "name": "recipient",
            "type": "pubkey"
          },
          {
            "name": "amount",
            "type": "u64"
          },
          {
            "name": "timestamp",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "wildSpeciesArgs",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "name",
            "type": "string"
          },
          {
            "name": "uri",
            "type": "string"
          },
          {
            "name": "class",
            "type": "u8"
          },
          {
            "name": "element",
            "type": "u8"
          },
          {
            "name": "palette",
            "type": "u8"
          },
          {
            "name": "eggTokens",
            "docs": [
              "raw units of the outside token locked per creature (before the burn)"
            ],
            "type": "u64"
          },
          {
            "name": "burnBps",
            "type": "u16"
          },
          {
            "name": "wildFee",
            "type": "u64"
          },
          {
            "name": "creator",
            "docs": [
              "earns the creator share, usually the community's own wallet"
            ],
            "type": "pubkey"
          }
        ]
      }
    }
  ]
};
