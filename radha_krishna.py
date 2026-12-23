import turtle
import math

screen = turtle.Screen()
screen.bgcolor("#140814")
screen.title("Radha Krishna & Heart")

t = turtle.Turtle()
t.speed(0)
t.pensize(2)

# 1. Draw Heart
t.color("#ff4d79")
t.penup()
t.goto(0, -10)
t.pendown()

for i in range(0, 628, 4):
    angle = i / 100
    x = 16 * (math.sin(angle) ** 3) * 10
    y = (13 * math.cos(angle) - 5 * math.cos(2 * angle) - 2 * math.cos(3 * angle) - math.cos(4 * angle)) * 10
    t.goto(0, -10)
    t.goto(x, y)

# 2. Draw Golden Bansuri (Flute)
t.penup()
t.goto(-140, -140)
t.color("#f7c96d")
t.pensize(6)
t.pendown()
t.goto(140, -110)

# 3. Draw Peacock Feather Motif
t.penup()
t.goto(0, 150)
t.pensize(3)
for color, radius in [("#1e90ff", 14), ("#00c896", 24), ("#f7c96d", 34)]:
    t.color(color)
    t.penup()
    t.goto(0, 150 - radius)
    t.pendown()
    t.circle(radius)

# 4. Write Message
t.penup()
t.goto(0, -185)
t.color("#fff5f8")
t.write("Radha Krishna - Forever Love", align="center", font=("Arial", 16, "bold"))

t.hideturtle()
turtle.done()