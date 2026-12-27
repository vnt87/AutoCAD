---
title: Try it with physics
name: Try it with physics
summary: Scenes in which the model has weight and friction: hinges, wheels, gears, motors, pushes, things that fall on it. Played in the app, measured with soma scene check.
order: 35
category: Check and present
default: on-demand
when: the user wants to try the model, asks whether it rolls, tips over, slides, falls shut or carries something in motion, or a scene is reported as not running
topics: What there is without a file; scenes/*.py; Joints; Actions; What it cannot do; Check
---
# Skill: Try it with physics

In the panel "Try it" the user plays with the model: it has weight and friction, parts can be pulled with the mouse, the floor can be tilted.
A scene says what turns and slides and adds buttons for what is worth trying.

## What there is without a file

Every model can be tried: what touches is one piece and stands on a floor. That answers "does it stand" and "when does it tip". Write a scene
when something moves, when parts only lie on each other, or when a push or a weight should be the same every time.

## scenes/*.py

```python
from soma.scene import Scene

s = Scene("Roll")
front = s.hinge(["Front axle", "Front wheel*", "Drive gear"], (25, 0, 16), (25, 1, 16), name="Front axle")
rear = s.hinge(["Rear axle", "Rear wheel*"], (-25, 0, 16), (-25, 1, 16), name="Rear axle")
idle = s.hinge("Idle gear", (3, 0, 22), (3, 1, 22))
s.gear(front, idle, teeth=(12, 12))

s.action("Push", s.push("Body", (0.3, 0, 0), seconds=0.3))
s.action("Drive", front.turn(60))
s.action("Stop", front.stop())
s.expect("Push", moved="Body", min=100)
```

- One file per topic, a file may hold several scenes. Lengths in mm, angles in degrees, forces in N, weights in kg, seconds.
- **Names** are those of `add_part`, `*` stands for anything. Positions are those in the model: import them (`from model import WHEEL, LENGTH`)
  instead of typing numbers that change with a parameter.
- Parts that touch and are not in a joint stay together. `s.loose("Lid")`: it only lies there. `s.join(["A", "B"])`: together although they
  do not touch. `s.fixed("Plate")`: screwed to the wall, does not move at all.
- `s.floor(z=, friction=0.5)`: without it the floor is at the lowest point. Something on a wall: `s.fixed(...)` and `s.floor(on=False)`.
- `s.material("Shelf*", "Plywood")` or a density in g/cm3. Without it everything weighs like PLA, and that decides what tips.

## Joints

- `s.hinge(parts, p1, p2)` turns about the axis through two points, right-handed about `p2 - p1`; `s.slider(parts, direction)` slides. The same
  axes as in `soma.anim`.
- What turns together goes into one joint (axle, both wheels, the gear on it). What sits on something that moves gets `parent=` that joint.
- `limits=(0, 110)`: end stops, 0 is how it is in the model. A lid needs them.
- `friction=`: torque in N mm (hinge) or force in N (slider) that holds it. Without it the joint turns easily, like plastic on plastic.
- `s.gear(a, b, teeth=(12, 24))` couples two hinges by their ratio. The teeth themselves do not touch.

## Actions

Each one is a button. One to six, named as what the user does ("Push", "Open the lid", "Hang a coat").

- `s.push(part, (x, y, z), seconds=, at=)` in N. A push of 0.2 s with the weight of the thing is already strong: 100 g is 1 N.
- `s.hang(part, kg, at)`: a weight at a point; the same button takes it away.
- `joint.to(110, seconds=1)` moves there and holds, `joint.turn(rpm)` is a motor, `joint.stop()` lets go.
- `s.tilt(15, toward=(1, 0, 0))` tilts the floor. The user also has a slider for it.
- `p = s.prop("Phone", at=(0, 0, 80), kg=0.2, box=(75, 8, 160), turn=((1, 0, 0), 15))` is a thing that is not in the model (`ball=`, `rod=`
  too). It is there from the start, or falls when an action does `p.place()`.

## What it cannot do

Rigid parts, one friction for everything, no play in the joints, no snap fits, springs, threads, cloth or water. Hollow and curved parts are
put together from simple bodies. Always call the result an estimate. Whether something breaks is a question for the analysis (`fem`).

## Check

```
soma scene build           # does every scene run, notes about parts that overlap
soma scene check           # runs them: what moves, tilts and turns after each action, and what expect() asked for
```

`s.expect(action, moved=part | tilt=part | turned=joint, min=, max=, seconds=3)` keeps a promise: the toy rolls at least 100 mm, the stand
tilts less than 5°. `action=None` means left alone. Read the report before telling the user: something that moves although nobody touched it
is a wrong joint, an overlap, or a model that really does not stand. Say which one it is.
