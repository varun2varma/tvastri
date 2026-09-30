# TVASTRI character model (optional GLB)

Drop a rigged model at `public/models/tvastri-character.glb`. If present it is loaded automatically;
otherwise the procedural stand-in is used. (The GLB path is not yet tested with a real asset.)

Bone / node names the physics looks for (case-sensitive):

- `Head` — head pivot (head lags the body)
- `Hair_<group>_0`, `Hair_<group>_1`, `Hair_<group>_2` — hair chains, root → tip (e.g. `Hair_Back1_0`)
- `Jacket_Hem_<n>_0`, `Jacket_Hem_<n>_1` — jacket hem chains
- `Backpack` — backpack pivot
- `Arm_L`, `Arm_R` — arms

Chains are driven by flight velocity/acceleration in `components/character/HairPhysics.ts`; tune in `DEFAULT_HAIR_TUNING`.
