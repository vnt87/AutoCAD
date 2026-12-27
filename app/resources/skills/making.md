---
title: Build plan
name: Build plan
summary: How the model is made in reality: which parts to print, cut or buy, the steps of the assembly, outlines at 1:1 on paper.
order: 34
category: Check and present
default: on-demand
when: the user wants to build the model for real, asks for a parts list, shopping list, assembly instructions or templates, or steps are reported as older than the model
topics: What there is without a file; make/plan.py; Good steps; Older than the model; Templates; Check
---
# Skill: Build plan

The build plan says what to make, what to buy and how it goes together. The app shows it in the Make panel (Parts, Buy, Steps) with every
step in 3D, and writes it as a PDF.

## What there is without a file

`soma plan build` works for every model: it counts parts of the same shape, measures each one (outline and thickness of a sheet, diameter and
length of a rod), lists screws, nuts and the like from `soma.fasteners` as things to buy, and suggests an order from what touches what. Run it
first and look at what is already right. Only write what the model cannot know.

## make/plan.py

```python
from soma import plan

plan.make("Shelf*", how="cut", material="Plywood 18 mm", note="Grain along the long side")
plan.make("Bracket", how="print", material="PETG", note="4 walls, 40 % infill")
plan.buy("Wood glue", note="any white glue")
plan.buy("Wood screws 4 x 40", qty=12, note="countersunk")

plan.step("Glue the shelves to the left side", "Put glue on the short edges. Let it dry for an hour.",
          parts=["Left side", "Shelf*"], tools=["2 clamps"])
plan.step("Screw on the back", "Measure both diagonals first: equal means square.", parts=["Back"], tools=["Screwdriver"])
```

- **Names** are the names given to `add_part`. `*` stands for anything. A name that matches nothing is reported.
- `plan.make(parts, how=, material=, note=)`: `how` is `print`, `laser`, `cut`, `mill`, `turn`, `bend` or `other`. With a known material the
  weight is worked out.
- `plan.buy(name, qty=1, note=, parts=)`: what is not in the model. For a part that **is** in the model but bought (a motor, a hinge), give it
  `role="hardware"` in `add_part`; `parts=` groups such parts under one name.
- `plan.step(title, text, parts=, tools=)`: in order. `parts` are the ones added in this step, each part in exactly one step. A step without
  parts (sand, paint, let it dry) is fine.
- The file only describes. Do not build geometry in it and do not import `model.py`.

## Good steps

- Begin with something that stands by itself, and never close off a place that is still needed: think about where the hand, the screwdriver
  and the clamp go.
- One action per step, the title as an instruction ("Press the axle into the wheels"), 2 to 10 steps. Say what to check before going on.
- Say what holds the parts: glue, press fit, screw with its size. Do not invent torque, drying times or loads you do not know.
- Write in the language of the user. Safety only where there is a real risk, in one sentence.

## Older than the model

`make/plan.seen.json` remembers how the parts looked and where they were when a step was written. When a part changes later, its step is
reported as older than the model. Read the step again:

- It is wrong now: change its text. That alone counts as checked.
- It still holds: `soma plan build --confirm` says so for all steps. Only use it after reading them all.

Do not edit or delete `make/plan.seen.json`; it belongs into the project.

## Templates

`soma plan template --part "Left side"` writes the outline of the largest flat face with its holes at 1:1: a PDF over as many pages as needed,
with marks to join them and a line of 100 mm to check the printer (`--paper Letter` for US paper). `--format dxf` or `svg` is for a laser
cutter. Without `--part` every flat part gets one. `plan.template("Bracket")` offers it in the app for a part that is not a flat sheet.
A template has no allowance for the saw or the laser beam: say so when it matters.

## Check

```
soma plan build            # quantities, sizes and steps; warnings at the end
soma plan pdf              # output/build-plan.pdf
soma plan template         # output/templates/
```

Compare the quantities with the model, look for warnings ("No step uses ..."), and tell the user what is a guess.
