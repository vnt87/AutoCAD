"""Reference scene for rolling_toy.py: two axles that turn, and the gear beside them."""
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
s.expect("Push", turned=idle, min=90)
s.expect("Drive", tilt="Body", max=5)
