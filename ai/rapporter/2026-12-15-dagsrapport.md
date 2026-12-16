# Dagsrapport 2026-12-15
**Siden i dag:** sund. Udgivet side GRØN, main grøn, men ingen nye funktioner er udgivet i dag (to ændringer er afvist).
## Ændret på siden (slået sammen)
- Intet i dag. På main kom kun ai-filer og billedhandlingens commit 64924e5 (25 nye billeder til retter, automatisk).
## Afvist eller rullet tilbage
- ai/2026-12-15-byg-graenser (8c4f2b2, [H]): afvist, forsøg 1 af 3. Byggeren fanger ikke en butik, hvis kildefil mangler helt (rød-hold RH1: exit 0 uden Rema). Ordmatch er kun advarsel; Ejeren skal afgøre kravet (selvmodsigende). Ret: fejl med butiksnavn + test. Se ai/rapporter/2026-12-15-kontrol.md.
- ai/2026-12-15-opskriftsside-overgang (2aec6de): afvist, procedural (rapporten mangler før/efter-tal for [H]); tæller ikke som forsøg. Selve ændringen opfylder acceptkriterierne.
- Ingen tilbagerulning.
## Data
- Retter: 548 i alt. Netto 50, Meny 72, Bilka 71, Rema 43, Kvickly 69, Lidl 75, 365discount 49, Spar 65, Min Købmand 54. Retter uden billede: 0 (1007 filer i billeder/).
- Feedback fra brugerne: ingen nye beskeder i dag (seneste feedbackfil 2026-11-25); intet HASTER.
## Sundhed
- Kontrol (kørt af mig, main cb12923): RESULTAT: BESTÅET (0 fejl, 12 advarsler). Udgivet side: nået, matcher main (Vagtpost 07:07 UTC, begge domæner, 548 retter; siden da kun ai-filer ændret). Browser-QA GRØN: 0 JS-fejl, intet vandret scroll, men 30 små tryk-flader (<40 px) på mobil (uændret problem).
- Ikke tjekket: sidefodens Chromium-test (Playwright mangler i kontrollantens session), skærmbilleder, udseende i browser, trafik/adfærd.
## I morgen
- Øverst: [BACKEND][H] "Byggeren stopper dårlige data" (femte røde main af samme årsag); Backend-udvikleren retter forsøg 2 (manglende kildefil + test). Frontend/Ejer: opskriftssiden-overgang får H-tal i rapporten.
## Til prøve hos Jonas
- Favoritter (udgivet 12-14, i "Vælg selv"): hvert retkort har en stjerne; tryk "Mine favoritter" øverst for kun at se dem. Er det tydeligt, hvad stjernen gør? Giver teksten "Gemt på denne enhed…" mening? Er det bedre end før, når du vil finde en ret igen?
## Til Jonas
- Intet
