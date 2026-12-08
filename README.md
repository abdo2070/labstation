# Labstation V9

![Labstation V9 running in a browser](screenshot.png)

A browser-based 3D simulator of the **A-TEK AT-801 digital logic training station** (the lab station used in the physics lab). It renders the full trainer board and lets you build and test digital circuits on it: place ICs, wire them on the breadboard, flip switches, watch the LEDs and read the instruments.

This is **his own build**: the simulator, the board model and the app are his work, made by **Eng. Abdulrahman Mohamed**. The AT-801 name and A-TEK branding on the board are part of the training station it simulates and are kept exactly as they appear in the app.

## What it models

- **7400-series DIP-14 ICs:** 7408 (AND), 7432 (OR), 7400 (NAND), 7486 (XOR), 7402 (NOR, reversed pins), 7404 (NOT)
- **Diode:** 1N4148 (conducts forward, blocks in reverse)
- **Resistors:** 220 Ω, 1 kΩ, 4.7 kΩ, 10 kΩ (4-band colour code)
- **LEDs:** red, green, yellow, blue (3D, anode to cathode)
- **Switches:** SW1–SW8 data switches, logic switches, clock and pulse buttons
- **Breadboard** with a full hole grid, plus jumper wires in six colours
- **Power:** variable regulated supply with +12 V / −12 V rails, 5 V and GND, and ±12 V AC
- **Instruments:** multimeter, oscilloscope, counter, logic indicators
- **Signal source:** function generator (square wave) and potentiometers (500 Ω / 50 kΩ)

## How to run it

**Live:** https://labstation-v9-web.vercel.app

**Source:** this repository. Every push to `main` redeploys the live site automatically.

**Locally:** the build is a static site, so open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Using the board

- Drag to orbit, pinch or scroll to zoom, arrow keys or two-finger pan to move the view, `R` resets the view.
- Pick a part from the Components Library, then click the board to place it. Wire with the Wire tool.
- **Reset Settings** returns every knob, switch and supply to its default.
- **Save** and **Load** move a circuit in and out as a file; the last circuit is also kept automatically.
- **Load Example Circuit** drops in a ready-made circuit for the selected IC.

## Notes

- This is the same build that ships in the **Labstation V9** Android app; the web version runs the same code in any desktop or mobile browser.
- Desktop Chrome, Edge, Firefox and Safari are all fine. On a phone, "Add to Home Screen" gives it a full-screen app feel.
