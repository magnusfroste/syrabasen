#!/usr/bin/env python3
"""generate.py – samlar exakt de meningar appen säger till stemmer.json."""
import json
import os
import subprocess

HERE = os.path.dirname(os.path.abspath(__file__))
JS = """
const fs = require('fs');
require('./public/data.js');
const D = globalThis.LF;
const ut = Object.values(D.FRASER);
for (const nv of D.nivaer) {
  ut.push(nv.intro);
  ut.push(nv.fel1);
  for (const u of nv.uppgifter) {
    ut.push(u.q);
    ut.push(u.bra);
    ut.push(u.fel2);
  }
}
console.log(JSON.stringify([...new Set(ut)], null, 1));
"""
out = subprocess.run(["node", "-e", JS], cwd=HERE, capture_output=True, text=True)
assert out.returncode == 0, out.stderr
lista = json.loads(out.stdout)
with open(os.path.join(HERE, "stemmer.json"), "w", encoding="utf-8") as f:
    json.dump(lista, f, ensure_ascii=False, indent=1)
print(len(lista), "meningar")
