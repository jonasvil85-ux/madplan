"""Fælles grænser for datakvalitet. Bruges af BÅDE scripts/byg_retter.py (stopper bygget) og scripts/tests/kontrol.py.
Ændres en grænse, sker det kun her, så byggeren og kontrollen aldrig kommer ud af trit."""
MIN_RETTER_PR_BUTIK = 40   # en butik med færre retter giver en ensidig uge og gør kontrollen rød
MAX_RET_PRIS = 450         # kr for hele retten (pris_i_alt); dyrere retter må ikke udgives
