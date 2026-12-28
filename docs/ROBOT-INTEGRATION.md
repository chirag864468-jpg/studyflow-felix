# Future robot integration

The robot should connect through a dedicated `robot-adapter`, not directly to the database.

Planned responsibilities:
- microphone and speaker adapters
- camera/sensor adapters with explicit permission controls
- movement controller behind a safety supervisor
- event bridge to the FELIX backend
- offline-safe state and emergency stop behavior

The robot adapter should translate device events into shared FELIX contracts. Hardware-specific code remains isolated so the web assistant and laptop companion continue to work independently.
