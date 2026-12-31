# Smart Agriculture Soil Moisture Monitoring System

**Author:** Hasham Asim  
**Platform:** Arduino (Embedded Systems & IoT)  
**Domain:** Precision / Smart Agriculture  

> *Note: This documentation describes the standard architecture, operating logic, and reference wiring of the Arduino soil moisture monitoring system. Update exact sensor calibration thresholds or pin assignments if your physical build differs.*

---

## 1. Overview & Problem Statement
Traditional irrigation often relies on fixed schedules or guesswork, leading to either **over-watering** (water waste, root damage, nutrient leaching) or **under-watering** (crop stress and reduced yield).

The **Smart Agriculture Soil Moisture Monitoring System** uses an Arduino microcontroller and a soil moisture sensor to continuously read substrate moisture levels and classify soil status into actionable states (**Dry**, **Moderate / Optimal**, **Wet**), helping guide timely and efficient watering decisions.

## 2. System Objectives
- Read real-time soil moisture values via an analog sensor input.
- Convert raw ADC values (`0–1023`) into easy-to-understand moisture percentages and status categories.
- Provide immediate local feedback via serial monitor (and optional LED / buzzer / LCD indicators).
- Support future expansion to automated irrigation (relay + water pump) and cloud/IoT dashboards.

## 3. Core Hardware Components (Reference Setup)
| Component | Purpose |
| :--- | :--- |
| Arduino Board (e.g., Uno / Nano) | Reads sensor data and executes threshold logic |
| Soil Moisture Sensor (Analog / Capacitive or Resistive) | Measures volumetric moisture resistance/capacitance in soil |
| Jumper Wires & Breadboard | Signal, power (`5V`), and ground (`GND`) connections |
| USB Cable / External 5V Supply | Powers the Arduino and enables Serial Monitor output |
| *Optional:* LEDs / Buzzer / 16×2 LCD / Relay & Pump | Visual alerts, on-site readout, or automated irrigation control |

## 4. Reference Circuit Connections
| Sensor Pin | Arduino Pin |
| :--- | :--- |
| `VCC` | `5V` |
| `GND` | `GND` |
| `A0` (Analog Out) | `A0` |

## 5. System Workflow
```text
[ Soil Moisture Sensor ]
          │
          ▼  (Analog Voltage → 10-bit ADC: 0–1023)
[ Arduino Microcontroller ]
          │
          ▼  (Calibration & Threshold Comparison)
   ┌──────┼──────────┐
   ▼      ▼          ▼
[ Dry ] [ Optimal ] [ Wet ]
   │
   ▼
[ Serial Monitor / Status Alert / Optional Pump Trigger ]
```

## 6. Reference Calibration & Decision Logic
Because different soils and sensors produce different raw readings, calibrate by recording:
- **Dry reference (`DRY_VALUE`):** Sensor in open air / completely dry soil (higher raw value on resistive sensors).
- **Wet reference (`WET_VALUE`):** Sensor in fully moistened soil (lower raw value on resistive sensors).

Typical decision bands (mapped to percentage `0%–100%`):
- **0% – 30% (`DRY`):** Irrigation recommended.
- **31% – 70% (`OPTIMAL`):** Healthy moisture range; no watering needed.
- **71% – 100% (`WET`):** Soil saturated; pause irrigation.

## 7. Future Enhancements
- Use a **capacitive soil moisture sensor** for improved corrosion resistance.
- Add an **ESP8266 / ESP32** module for Wi-Fi telemetry and mobile dashboard alerts.
- Integrate a **relay module and solenoid valve / water pump** with hysteresis logic to automate watering safely.
- Add **solar power + deep-sleep modes** for low-power outdoor field deployments.
