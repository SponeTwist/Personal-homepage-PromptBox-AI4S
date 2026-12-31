window.PROMPTBOX_DATA = {
  "meta": {
    "title": "PromptBox / promptgen",
    "generated": "2026-12-31",
    "source": "real manifests + audit-cg output",
    "note": "Desensitized: no job IDs, no server paths, no raw data.",
    "scope": "A–C 段：8 套体系完成；7 套新肽 22/22，D4W16 重做版 21/22（anchor 待定）。D–H 生产段在集群侧执行；D4W16 基线已跑通全流程。"
  },
  "totals": {
    "systems": 8,
    "verified_systems": 7,
    "total_atoms": 521317,
    "new_atoms": 455790,
    "audit_checks": 22,
    "stages": 8,
    "code_lines": 792,
    "tests": 7,
    "templates": 14,
    "mdp_per_system": 13
  },
  "systems": [
    {
      "id": "d4g16",
      "name": "D4G16",
      "segid": "PG",
      "anchorDefine": "PG_anchor",
      "nickname": "超小体积 · 柔性",
      "trait": "甘氨酸无侧链，体积极限对照",
      "sequence": "DDDDGGGGGGGGGGGGGGGG",
      "q_pep": -4,
      "itp_atoms": 163,
      "itp_q": -4.0,
      "anchor_local": 158,
      "anchor_global": 5582,
      "mspa_atoms": 5424,
      "nomen_atoms": 43241,
      "full_atoms": 64801,
      "phpc_count": 140,
      "phpc_atoms": 21560,
      "lipid_atoms_per": 154,
      "pot": 118,
      "cla": 114,
      "tip3_atoms": 37422,
      "tip3_waters": 12474,
      "box_a": 91.35,
      "box_c": 96.11,
      "check_count": 22,
      "audit": {
        "pass": 22,
        "warn": 0,
        "fail": 0
      },
      "status": "verified",
      "checks": [
        {
          "level": "PASS",
          "msg": "topol.top present"
        },
        {
          "level": "PASS",
          "msg": "index.ndx present"
        },
        {
          "level": "PASS",
          "msg": "step5_input.gro present"
        },
        {
          "level": "PASS",
          "msg": "step6.0_minimization.mdp present"
        },
        {
          "level": "PASS",
          "msg": "step7_production.mdp present"
        },
        {
          "level": "PASS",
          "msg": "toppar/ present"
        },
        {
          "level": "PASS",
          "msg": "peptide molecule auto-detected: PG x1"
        },
        {
          "level": "PASS",
          "msg": "PHPC x140 (== 140)"
        },
        {
          "level": "PASS",
          "msg": "topol has #include \"toppar/PG.itp\""
        },
        {
          "level": "PASS",
          "msg": "topol has #ifdef PG_anchor"
        },
        {
          "level": "PASS",
          "msg": "PG.itp: 163 atoms, q = -4.000 e"
        },
        {
          "level": "PASS",
          "msg": "PG: 20 CA; C-term CA = itp atom #158"
        },
        {
          "level": "PASS",
          "msg": "MspA mutations: 90/91/93 = ASN in all 8 chains (24 total)"
        },
        {
          "level": "PASS",
          "msg": "lipid identity: PHPC 21560 atoms = 140 x 154 (DPhPC, not POPC)"
        },
        {
          "level": "PASS",
          "msg": "counts: full=64801 PHPC=140 POT=118 CLA=114 TIP3=12474 waters"
        },
        {
          "level": "PASS",
          "msg": "K-Cl = 4 == -Q_peptide (4)"
        },
        {
          "level": "PASS",
          "msg": "peptide residues 369-388 all present (20)"
        },
        {
          "level": "PASS",
          "msg": "NoMen atoms (full - PHPC) = 43241"
        },
        {
          "level": "PASS",
          "msg": "hexagonal box: a=b=91.35 A, c=96.11 A, gamma=120"
        },
        {
          "level": "PASS",
          "msg": "ion conc = 0.5 M (step2.2_ions_count.str)"
        },
        {
          "level": "PASS",
          "msg": "[D-stage prep] anchor: PG.itp atom #158 -> global index 5582"
        },
        {
          "level": "PASS",
          "msg": "[D-stage prep] NoMen atoms = 43241"
        }
      ],
      "note": ""
    },
    {
      "id": "d4a16",
      "name": "D4A16",
      "segid": "PA",
      "anchorDefine": "PA_anchor",
      "nickname": "小体积 · 疏水",
      "trait": "丙氨酸侧链最小疏水",
      "sequence": "DDDDAAAAAAAAAAAAAAAA",
      "q_pep": -4,
      "itp_atoms": 211,
      "itp_q": -4.0,
      "anchor_local": 203,
      "anchor_global": 5627,
      "mspa_atoms": 5424,
      "nomen_atoms": 43279,
      "full_atoms": 64839,
      "phpc_count": 140,
      "phpc_atoms": 21560,
      "lipid_atoms_per": 154,
      "pot": 119,
      "cla": 115,
      "tip3_atoms": 37410,
      "tip3_waters": 12470,
      "box_a": 91.4,
      "box_c": 96.05,
      "check_count": 22,
      "audit": {
        "pass": 22,
        "warn": 0,
        "fail": 0
      },
      "status": "verified",
      "checks": [
        {
          "level": "PASS",
          "msg": "topol.top present"
        },
        {
          "level": "PASS",
          "msg": "index.ndx present"
        },
        {
          "level": "PASS",
          "msg": "step5_input.gro present"
        },
        {
          "level": "PASS",
          "msg": "step6.0_minimization.mdp present"
        },
        {
          "level": "PASS",
          "msg": "step7_production.mdp present"
        },
        {
          "level": "PASS",
          "msg": "toppar/ present"
        },
        {
          "level": "PASS",
          "msg": "peptide molecule auto-detected: PA x1"
        },
        {
          "level": "PASS",
          "msg": "PHPC x140 (== 140)"
        },
        {
          "level": "PASS",
          "msg": "topol has #include \"toppar/PA.itp\""
        },
        {
          "level": "PASS",
          "msg": "topol has #ifdef PA_anchor"
        },
        {
          "level": "PASS",
          "msg": "PA.itp: 211 atoms, q = -4.000 e"
        },
        {
          "level": "PASS",
          "msg": "PA: 20 CA; C-term CA = itp atom #203"
        },
        {
          "level": "PASS",
          "msg": "MspA mutations: 90/91/93 = ASN in all 8 chains (24 total)"
        },
        {
          "level": "PASS",
          "msg": "lipid identity: PHPC 21560 atoms = 140 x 154 (DPhPC, not POPC)"
        },
        {
          "level": "PASS",
          "msg": "counts: full=64839 PHPC=140 POT=119 CLA=115 TIP3=12470 waters"
        },
        {
          "level": "PASS",
          "msg": "K-Cl = 4 == -Q_peptide (4)"
        },
        {
          "level": "PASS",
          "msg": "peptide residues 369-388 all present (20)"
        },
        {
          "level": "PASS",
          "msg": "NoMen atoms (full - PHPC) = 43279"
        },
        {
          "level": "PASS",
          "msg": "hexagonal box: a=b=91.40 A, c=96.05 A, gamma=120"
        },
        {
          "level": "PASS",
          "msg": "ion conc = 0.5 M (step2.2_ions_count.str)"
        },
        {
          "level": "PASS",
          "msg": "[D-stage prep] anchor: PA.itp atom #203 -> global index 5627"
        },
        {
          "level": "PASS",
          "msg": "[D-stage prep] NoMen atoms = 43279"
        }
      ],
      "note": ""
    },
    {
      "id": "d4f16",
      "name": "D4F16",
      "segid": "PF",
      "anchorDefine": "PF_anchor",
      "nickname": "大体积 · 疏水",
      "trait": "苯丙氨酸芳香侧链",
      "sequence": "DDDDFFFFFFFFFFFFFFFF",
      "q_pep": -4,
      "itp_atoms": 371,
      "itp_q": -4.0,
      "anchor_local": 353,
      "anchor_global": 5777,
      "mspa_atoms": 5424,
      "nomen_atoms": 43821,
      "full_atoms": 65381,
      "phpc_count": 140,
      "phpc_atoms": 21560,
      "lipid_atoms_per": 154,
      "pot": 121,
      "cla": 117,
      "tip3_atoms": 37788,
      "tip3_waters": 12596,
      "box_a": 91.73,
      "box_c": 96.44,
      "check_count": 22,
      "audit": {
        "pass": 22,
        "warn": 0,
        "fail": 0
      },
      "status": "verified",
      "checks": [
        {
          "level": "PASS",
          "msg": "topol.top present"
        },
        {
          "level": "PASS",
          "msg": "index.ndx present"
        },
        {
          "level": "PASS",
          "msg": "step5_input.gro present"
        },
        {
          "level": "PASS",
          "msg": "step6.0_minimization.mdp present"
        },
        {
          "level": "PASS",
          "msg": "step7_production.mdp present"
        },
        {
          "level": "PASS",
          "msg": "toppar/ present"
        },
        {
          "level": "PASS",
          "msg": "peptide molecule auto-detected: PF x1"
        },
        {
          "level": "PASS",
          "msg": "PHPC x140 (== 140)"
        },
        {
          "level": "PASS",
          "msg": "topol has #include \"toppar/PF.itp\""
        },
        {
          "level": "PASS",
          "msg": "topol has #ifdef PF_anchor"
        },
        {
          "level": "PASS",
          "msg": "PF.itp: 371 atoms, q = -4.000 e"
        },
        {
          "level": "PASS",
          "msg": "PF: 20 CA; C-term CA = itp atom #353"
        },
        {
          "level": "PASS",
          "msg": "MspA mutations: 90/91/93 = ASN in all 8 chains (24 total)"
        },
        {
          "level": "PASS",
          "msg": "lipid identity: PHPC 21560 atoms = 140 x 154 (DPhPC, not POPC)"
        },
        {
          "level": "PASS",
          "msg": "counts: full=65381 PHPC=140 POT=121 CLA=117 TIP3=12596 waters"
        },
        {
          "level": "PASS",
          "msg": "K-Cl = 4 == -Q_peptide (4)"
        },
        {
          "level": "PASS",
          "msg": "peptide residues 369-388 all present (20)"
        },
        {
          "level": "PASS",
          "msg": "NoMen atoms (full - PHPC) = 43821"
        },
        {
          "level": "PASS",
          "msg": "hexagonal box: a=b=91.73 A, c=96.44 A, gamma=120"
        },
        {
          "level": "PASS",
          "msg": "ion conc = 0.5 M (step2.2_ions_count.str)"
        },
        {
          "level": "PASS",
          "msg": "[D-stage prep] anchor: PF.itp atom #353 -> global index 5777"
        },
        {
          "level": "PASS",
          "msg": "[D-stage prep] NoMen atoms = 43821"
        }
      ],
      "note": ""
    },
    {
      "id": "d4q16",
      "name": "D4Q16",
      "segid": "PQ",
      "anchorDefine": "PQ_anchor",
      "nickname": "大体积 · 亲水",
      "trait": "谷氨酰胺极性侧链",
      "sequence": "DDDDQQQQQQQQQQQQQQQQ",
      "q_pep": -4,
      "itp_atoms": 323,
      "itp_q": -4.0,
      "anchor_local": 308,
      "anchor_global": 5732,
      "mspa_atoms": 5424,
      "nomen_atoms": 43467,
      "full_atoms": 65027,
      "phpc_count": 140,
      "phpc_atoms": 21560,
      "lipid_atoms_per": 154,
      "pot": 118,
      "cla": 114,
      "tip3_atoms": 37488,
      "tip3_waters": 12496,
      "box_a": 91.59,
      "box_c": 96.0,
      "check_count": 22,
      "audit": {
        "pass": 22,
        "warn": 0,
        "fail": 0
      },
      "status": "verified",
      "checks": [
        {
          "level": "PASS",
          "msg": "topol.top present"
        },
        {
          "level": "PASS",
          "msg": "index.ndx present"
        },
        {
          "level": "PASS",
          "msg": "step5_input.gro present"
        },
        {
          "level": "PASS",
          "msg": "step6.0_minimization.mdp present"
        },
        {
          "level": "PASS",
          "msg": "step7_production.mdp present"
        },
        {
          "level": "PASS",
          "msg": "toppar/ present"
        },
        {
          "level": "PASS",
          "msg": "peptide molecule auto-detected: PQ x1"
        },
        {
          "level": "PASS",
          "msg": "PHPC x140 (== 140)"
        },
        {
          "level": "PASS",
          "msg": "topol has #include \"toppar/PQ.itp\""
        },
        {
          "level": "PASS",
          "msg": "topol has #ifdef PQ_anchor"
        },
        {
          "level": "PASS",
          "msg": "PQ.itp: 323 atoms, q = -4.000 e"
        },
        {
          "level": "PASS",
          "msg": "PQ: 20 CA; C-term CA = itp atom #308"
        },
        {
          "level": "PASS",
          "msg": "MspA mutations: 90/91/93 = ASN in all 8 chains (24 total)"
        },
        {
          "level": "PASS",
          "msg": "lipid identity: PHPC 21560 atoms = 140 x 154 (DPhPC, not POPC)"
        },
        {
          "level": "PASS",
          "msg": "counts: full=65027 PHPC=140 POT=118 CLA=114 TIP3=12496 waters"
        },
        {
          "level": "PASS",
          "msg": "K-Cl = 4 == -Q_peptide (4)"
        },
        {
          "level": "PASS",
          "msg": "peptide residues 369-388 all present (20)"
        },
        {
          "level": "PASS",
          "msg": "NoMen atoms (full - PHPC) = 43467"
        },
        {
          "level": "PASS",
          "msg": "hexagonal box: a=b=91.59 A, c=96.00 A, gamma=120"
        },
        {
          "level": "PASS",
          "msg": "ion conc = 0.5 M (step2.2_ions_count.str)"
        },
        {
          "level": "PASS",
          "msg": "[D-stage prep] anchor: PQ.itp atom #308 -> global index 5732"
        },
        {
          "level": "PASS",
          "msg": "[D-stage prep] NoMen atoms = 43467"
        }
      ],
      "note": ""
    },
    {
      "id": "d4s16",
      "name": "D4S16",
      "segid": "PS",
      "anchorDefine": "PS_anchor",
      "nickname": "小体积 · 亲水",
      "trait": "丝氨酸羟基侧链",
      "sequence": "DDDDSSSSSSSSSSSSSSSS",
      "q_pep": -4,
      "itp_atoms": 227,
      "itp_q": -4.0,
      "anchor_local": 218,
      "anchor_global": 5642,
      "mspa_atoms": 5424,
      "nomen_atoms": 43276,
      "full_atoms": 64836,
      "phpc_count": 140,
      "phpc_atoms": 21560,
      "lipid_atoms_per": 154,
      "pot": 120,
      "cla": 116,
      "tip3_atoms": 37389,
      "tip3_waters": 12463,
      "box_a": 91.42,
      "box_c": 96.02,
      "check_count": 22,
      "audit": {
        "pass": 22,
        "warn": 0,
        "fail": 0
      },
      "status": "verified",
      "checks": [
        {
          "level": "PASS",
          "msg": "topol.top present"
        },
        {
          "level": "PASS",
          "msg": "index.ndx present"
        },
        {
          "level": "PASS",
          "msg": "step5_input.gro present"
        },
        {
          "level": "PASS",
          "msg": "step6.0_minimization.mdp present"
        },
        {
          "level": "PASS",
          "msg": "step7_production.mdp present"
        },
        {
          "level": "PASS",
          "msg": "toppar/ present"
        },
        {
          "level": "PASS",
          "msg": "peptide molecule auto-detected: PS x1"
        },
        {
          "level": "PASS",
          "msg": "PHPC x140 (== 140)"
        },
        {
          "level": "PASS",
          "msg": "topol has #include \"toppar/PS.itp\""
        },
        {
          "level": "PASS",
          "msg": "topol has #ifdef PS_anchor"
        },
        {
          "level": "PASS",
          "msg": "PS.itp: 227 atoms, q = -4.000 e"
        },
        {
          "level": "PASS",
          "msg": "PS: 20 CA; C-term CA = itp atom #218"
        },
        {
          "level": "PASS",
          "msg": "MspA mutations: 90/91/93 = ASN in all 8 chains (24 total)"
        },
        {
          "level": "PASS",
          "msg": "lipid identity: PHPC 21560 atoms = 140 x 154 (DPhPC, not POPC)"
        },
        {
          "level": "PASS",
          "msg": "counts: full=64836 PHPC=140 POT=120 CLA=116 TIP3=12463 waters"
        },
        {
          "level": "PASS",
          "msg": "K-Cl = 4 == -Q_peptide (4)"
        },
        {
          "level": "PASS",
          "msg": "peptide residues 369-388 all present (20)"
        },
        {
          "level": "PASS",
          "msg": "NoMen atoms (full - PHPC) = 43276"
        },
        {
          "level": "PASS",
          "msg": "hexagonal box: a=b=91.42 A, c=96.02 A, gamma=120"
        },
        {
          "level": "PASS",
          "msg": "ion conc = 0.5 M (step2.2_ions_count.str)"
        },
        {
          "level": "PASS",
          "msg": "[D-stage prep] anchor: PS.itp atom #218 -> global index 5642"
        },
        {
          "level": "PASS",
          "msg": "[D-stage prep] NoMen atoms = 43276"
        }
      ],
      "note": ""
    },
    {
      "id": "d4t16",
      "name": "D4T16",
      "segid": "PT",
      "anchorDefine": "PT_anchor",
      "nickname": "小体积 · 两亲",
      "trait": "苏氨酸羟基 + 甲基",
      "sequence": "DDDDTTTTTTTTTTTTTTTT",
      "q_pep": -4,
      "itp_atoms": 275,
      "itp_q": -4.0,
      "anchor_local": 263,
      "anchor_global": 5687,
      "mspa_atoms": 5424,
      "nomen_atoms": 43323,
      "full_atoms": 64883,
      "phpc_count": 140,
      "phpc_atoms": 21560,
      "lipid_atoms_per": 154,
      "pot": 118,
      "cla": 114,
      "tip3_atoms": 37392,
      "tip3_waters": 12464,
      "box_a": 91.47,
      "box_c": 95.98,
      "check_count": 22,
      "audit": {
        "pass": 22,
        "warn": 0,
        "fail": 0
      },
      "status": "verified",
      "checks": [
        {
          "level": "PASS",
          "msg": "topol.top present"
        },
        {
          "level": "PASS",
          "msg": "index.ndx present"
        },
        {
          "level": "PASS",
          "msg": "step5_input.gro present"
        },
        {
          "level": "PASS",
          "msg": "step6.0_minimization.mdp present"
        },
        {
          "level": "PASS",
          "msg": "step7_production.mdp present"
        },
        {
          "level": "PASS",
          "msg": "toppar/ present"
        },
        {
          "level": "PASS",
          "msg": "peptide molecule auto-detected: PT x1"
        },
        {
          "level": "PASS",
          "msg": "PHPC x140 (== 140)"
        },
        {
          "level": "PASS",
          "msg": "topol has #include \"toppar/PT.itp\""
        },
        {
          "level": "PASS",
          "msg": "topol has #ifdef PT_anchor"
        },
        {
          "level": "PASS",
          "msg": "PT.itp: 275 atoms, q = -4.000 e"
        },
        {
          "level": "PASS",
          "msg": "PT: 20 CA; C-term CA = itp atom #263"
        },
        {
          "level": "PASS",
          "msg": "MspA mutations: 90/91/93 = ASN in all 8 chains (24 total)"
        },
        {
          "level": "PASS",
          "msg": "lipid identity: PHPC 21560 atoms = 140 x 154 (DPhPC, not POPC)"
        },
        {
          "level": "PASS",
          "msg": "counts: full=64883 PHPC=140 POT=118 CLA=114 TIP3=12464 waters"
        },
        {
          "level": "PASS",
          "msg": "K-Cl = 4 == -Q_peptide (4)"
        },
        {
          "level": "PASS",
          "msg": "peptide residues 369-388 all present (20)"
        },
        {
          "level": "PASS",
          "msg": "NoMen atoms (full - PHPC) = 43323"
        },
        {
          "level": "PASS",
          "msg": "hexagonal box: a=b=91.47 A, c=95.98 A, gamma=120"
        },
        {
          "level": "PASS",
          "msg": "ion conc = 0.5 M (step2.2_ions_count.str)"
        },
        {
          "level": "PASS",
          "msg": "[D-stage prep] anchor: PT.itp atom #263 -> global index 5687"
        },
        {
          "level": "PASS",
          "msg": "[D-stage prep] NoMen atoms = 43323"
        }
      ],
      "note": ""
    },
    {
      "id": "d4y16",
      "name": "D4Y16",
      "segid": "PY",
      "anchorDefine": "PY_anchor",
      "nickname": "大体积 · 两亲",
      "trait": "酪氨酸酚羟基芳香侧链",
      "sequence": "DDDDYYYYYYYYYYYYYYYY",
      "q_pep": -4,
      "itp_atoms": 387,
      "itp_q": -4.0,
      "anchor_local": 368,
      "anchor_global": 5792,
      "mspa_atoms": 5424,
      "nomen_atoms": 44463,
      "full_atoms": 66023,
      "phpc_count": 140,
      "phpc_atoms": 21560,
      "lipid_atoms_per": 154,
      "pot": 122,
      "cla": 118,
      "tip3_atoms": 38412,
      "tip3_waters": 12804,
      "box_a": 91.77,
      "box_c": 97.34,
      "check_count": 22,
      "audit": {
        "pass": 22,
        "warn": 0,
        "fail": 0
      },
      "status": "verified",
      "checks": [
        {
          "level": "PASS",
          "msg": "topol.top present"
        },
        {
          "level": "PASS",
          "msg": "index.ndx present"
        },
        {
          "level": "PASS",
          "msg": "step5_input.gro present"
        },
        {
          "level": "PASS",
          "msg": "step6.0_minimization.mdp present"
        },
        {
          "level": "PASS",
          "msg": "step7_production.mdp present"
        },
        {
          "level": "PASS",
          "msg": "toppar/ present"
        },
        {
          "level": "PASS",
          "msg": "peptide molecule auto-detected: PY x1"
        },
        {
          "level": "PASS",
          "msg": "PHPC x140 (== 140)"
        },
        {
          "level": "PASS",
          "msg": "topol has #include \"toppar/PY.itp\""
        },
        {
          "level": "PASS",
          "msg": "topol has #ifdef PY_anchor"
        },
        {
          "level": "PASS",
          "msg": "PY.itp: 387 atoms, q = -4.000 e"
        },
        {
          "level": "PASS",
          "msg": "PY: 20 CA; C-term CA = itp atom #368"
        },
        {
          "level": "PASS",
          "msg": "MspA mutations: 90/91/93 = ASN in all 8 chains (24 total)"
        },
        {
          "level": "PASS",
          "msg": "lipid identity: PHPC 21560 atoms = 140 x 154 (DPhPC, not POPC)"
        },
        {
          "level": "PASS",
          "msg": "counts: full=66023 PHPC=140 POT=122 CLA=118 TIP3=12804 waters"
        },
        {
          "level": "PASS",
          "msg": "K-Cl = 4 == -Q_peptide (4)"
        },
        {
          "level": "PASS",
          "msg": "peptide residues 369-388 all present (20)"
        },
        {
          "level": "PASS",
          "msg": "NoMen atoms (full - PHPC) = 44463"
        },
        {
          "level": "PASS",
          "msg": "hexagonal box: a=b=91.77 A, c=97.34 A, gamma=120"
        },
        {
          "level": "PASS",
          "msg": "ion conc = 0.5 M (step2.2_ions_count.str)"
        },
        {
          "level": "PASS",
          "msg": "[D-stage prep] anchor: PY.itp atom #368 -> global index 5792"
        },
        {
          "level": "PASS",
          "msg": "[D-stage prep] NoMen atoms = 44463"
        }
      ],
      "note": ""
    },
    {
      "id": "d4w16",
      "name": "D4W16",
      "segid": "PG",
      "anchorDefine": "PG_anchor",
      "nickname": "重做版 · 大体积疏水",
      "trait": "锚定口径待拍板；当前 21 PASS + 1 WARN",
      "sequence": "DDDDWWWWWWWWWWWWWWWW",
      "q_pep": -4,
      "itp_atoms": 435,
      "itp_q": -4.0,
      "anchor_local": 413,
      "anchor_global": 5837,
      "mspa_atoms": 5424,
      "nomen_atoms": 43967,
      "full_atoms": 65527,
      "phpc_count": 140,
      "phpc_atoms": 21560,
      "lipid_atoms_per": 154,
      "pot": 120,
      "cla": 116,
      "tip3_atoms": 37872,
      "tip3_waters": 12624,
      "box_a": 91.87,
      "box_c": 96.43,
      "check_count": 22,
      "audit": {
        "pass": 21,
        "warn": 1,
        "fail": 0
      },
      "status": "anchor_pending",
      "checks": [
        {
          "level": "PASS",
          "msg": "topol.top present"
        },
        {
          "level": "PASS",
          "msg": "index.ndx present"
        },
        {
          "level": "PASS",
          "msg": "step5_input.gro present"
        },
        {
          "level": "PASS",
          "msg": "step6.0_minimization.mdp present"
        },
        {
          "level": "PASS",
          "msg": "step7_production.mdp present"
        },
        {
          "level": "PASS",
          "msg": "toppar/ present"
        },
        {
          "level": "PASS",
          "msg": "peptide molecule auto-detected: PG x1"
        },
        {
          "level": "PASS",
          "msg": "PHPC x140 (== 140)"
        },
        {
          "level": "PASS",
          "msg": "topol has #include \"toppar/PG.itp\""
        },
        {
          "level": "WARN",
          "msg": "topol has no #ifdef PG_anchor (anchor added later at stage D?)"
        },
        {
          "level": "PASS",
          "msg": "PG.itp: 435 atoms, q = -4.000 e"
        },
        {
          "level": "PASS",
          "msg": "PG: 20 CA; C-term CA = itp atom #413"
        },
        {
          "level": "PASS",
          "msg": "MspA mutations: 90/91/93 = ASN in all 8 chains (24 total)"
        },
        {
          "level": "PASS",
          "msg": "lipid identity: PHPC 21560 atoms = 140 x 154 (DPhPC, not POPC)"
        },
        {
          "level": "PASS",
          "msg": "counts: full=65527 PHPC=140 POT=120 CLA=116 TIP3=12624 waters"
        },
        {
          "level": "PASS",
          "msg": "K-Cl = 4 == -Q_peptide (4)"
        },
        {
          "level": "PASS",
          "msg": "peptide residues 369-388 all present (20)"
        },
        {
          "level": "PASS",
          "msg": "NoMen atoms (full - PHPC) = 43967"
        },
        {
          "level": "PASS",
          "msg": "hexagonal box: a=b=91.87 A, c=96.43 A, gamma=120"
        },
        {
          "level": "PASS",
          "msg": "ion conc = 0.5 M (step2.2_ions_count.str)"
        },
        {
          "level": "PASS",
          "msg": "[D-stage prep] anchor: PG.itp atom #413 -> global index 5837"
        },
        {
          "level": "PASS",
          "msg": "[D-stage prep] NoMen atoms = 43967"
        }
      ],
      "note": "anchor 定义待拍板：当前缺 #ifdef 锚定块"
    }
  ],
  "stages": [
    {
      "key": "A",
      "title": "构建肽链",
      "en": "Build peptide",
      "tool": "Python zmat builder",
      "output": "peptide.pdb",
      "gate": "残基数 = 序列长；重原子数 ≈ 期望 ±3%；逐残基原子数核对",
      "state": "verified",
      "stateLabel": "8 套已执行",
      "note": "早期用 Avogadro，后弃用；改为自研 zmat builder，对照 CHARMM-GUI 参考骨架 RMSD 0.0019 Å。"
    },
    {
      "key": "B",
      "title": "对齐与组装",
      "en": "Align & assemble",
      "tool": "VMD Tcl",
      "output": "complex.pdb",
      "gate": "肽轴夹角 < 5°；径向偏移 < 1 Å；重叠 = 0；肽链 chain ID = W",
      "state": "verified",
      "stateLabel": "8 套已执行",
      "note": "rotate_to_z → align → check；复现基线 0.0025 Å。"
    },
    {
      "key": "C",
      "title": "膜 / 离子 / 溶液",
      "en": "CHARMM-GUI",
      "tool": "CHARMM-GUI",
      "output": "gromacs/ 拓扑套件 + 22 项审计",
      "gate": "PhPC 140（70/70）、KCl 0.5 M、TIP3P、CHARMM36m、六方盒、300 K；22 项自动审计",
      "state": "verified",
      "stateLabel": "8 套已审计",
      "note": "22 项检查覆盖产物、肽/膜身份、MspA 突变、电荷、盒、anchor、NoMen；grompp 干跑在集群侧。"
    },
    {
      "key": "D",
      "title": "集群准备",
      "en": "Cluster prep",
      "tool": "trjconv / grompp / Slurm",
      "output": "NoMen.gro · tpr · mdp",
      "gate": "SOLU_SOLV 切割；anchor 原子组；NoMen 原子数；grompp rc=0（集群）",
      "state": "cluster",
      "stateLabel": "集群侧执行",
      "note": "anchor 全局号 = 5424 + PX.itp 最后一个 CA；NoMen = full − PHPC。"
    },
    {
      "key": "E",
      "title": "平衡链",
      "en": "Equilibration",
      "tool": "GROMACS",
      "output": "min → eq1 … eq7",
      "gate": "EM 收敛；T ±5 K 内、std < 5 K；密度 std < 5 kg/m³；.cpt 完整",
      "state": "cluster",
      "stateLabel": "集群侧执行",
      "note": "9 个阶段用 afterok 依赖串成一条链；eq7 起 anchor 生效。"
    },
    {
      "key": "F",
      "title": "生产 MD",
      "en": "Production MD",
      "tool": "GROMACS（GPU）",
      "output": "run_DC_1 → run_DC_2",
      "gate": "stage1 加场 + anchor；stage2 自由；无 LINCS 错误；稳定不穿膜",
      "state": "cluster",
      "stateLabel": "集群侧执行",
      "note": "50 mV 直流场驱动过孔，随后撤场自由演化。"
    },
    {
      "key": "G",
      "title": "稳定窗与谱",
      "en": "Steady window → PSD / VDOS",
      "tool": "CurTra.py / PSD.py / VDOS.py",
      "output": "PSD / VDOS .dat + 分量分解",
      "gate": "0 FAIL；selftest；kinetic T；VACF 末端→0；peak match",
      "state": "cluster",
      "stateLabel": "集群侧执行",
      "note": "电流 → FFT-PSD；VACF → VDOS；七组原子分组 + 动态掩码。"
    },
    {
      "key": "H",
      "title": "整理交付",
      "en": "Deliverables",
      "tool": "Origin / CSV",
      "output": "Origin 可读表 + README",
      "gate": "文件齐；无 NaN；列名带单位",
      "state": "cluster",
      "stateLabel": "集群侧执行",
      "note": "按交付清单整理，论文/报告可直接出图。"
    }
  ],
  "categories": [
    {
      "label": "产物完整性",
      "from": 0,
      "to": 5,
      "note": "topol / index / gro / mdp / toppar"
    },
    {
      "label": "肽 / 膜 / 突变",
      "from": 6,
      "to": 13,
      "note": "识别、脂身份、命名、原子数、24×ASN"
    },
    {
      "label": "组成 / 电荷 / 盒",
      "from": 14,
      "to": 19,
      "note": "原子计数、K−Cl、残基、NoMen、六方盒、盐浓度"
    },
    {
      "label": "D 段预检",
      "from": 20,
      "to": 21,
      "note": "anchor 全局号、NoMen 原子数"
    }
  ]
};
