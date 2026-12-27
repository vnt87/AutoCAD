"""Reference scene for box_with_lid.py: the lid only lies on the box, a book falls on it."""
from soma.scene import Scene

s = Scene("Lid")
s.loose("Lid")
book = s.prop("Book", at=(0, 0, 120), kg=0.4, box=(60, 40, 15), turn=((0, 1, 0), 10))
s.action("Drop a book", book.place())
s.action("Push the lid", s.push("Lid", (0.4, 0, 0), seconds=0.2))
s.action("Tilt by 15°", s.tilt(15))
s.action("Level again", s.tilt(0))
s.expect(None, moved="Lid", max=1)
