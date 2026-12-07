---
title: "AI Policy in a Fragmented World: Global Governance, the US-China Race, and Practical Guardrails (Dec 2026)"
slug: "ai-policy-fragmented-world-dec-2026"
date: "2026-12-07"
excerpt: "A fact-checked look at global AI governance, the US-China race and the latest US moves as of December 7, 2026, and how architecture-first guardrails keep AI systems accountable while the rules keep changing."
tags: ["AI Policy", "AI Governance", "US-China", "Export Controls", "AI Safety", "Guardrails", "Strategy"]
author: "Wayalabs"
category: "Strategy"
readTime: "16 min read"
status: "draft-for-review"
supersedes: "ai-policy-fragmented-world-nov-2026 (dated 2026-11-22)"
---

# AI Policy in a Fragmented World: Global Governance, the US-China Race, and Practical Guardrails

*Wayalabs analysis. Facts as of December 7, 2026 (first published November 22, 2026). Bracketed numbers point to the source list at the end.*

## 1. Executive Summary

There is still no single global rulebook for AI. The first UN Global Dialogue on AI Governance (Geneva, July 6–7, 2026) drew delegations from 163 countries but produced a co-chairs' summary, not binding rules [1]. Three main approaches sit side by side:

- **The United States** favors innovation first, using voluntary industry commitments, executive action and export controls. At APEC in Shenzhen on November 19, President Trump said the US opposes "any form of globalist regulation" of AI [3][4].
- **China** pairs state direction at home with institution-building abroad, chiefly the World AI Cooperation Organization (WAICO), founded in Shanghai on July 16, 2026 by 29 countries [9].
- **The European Union** is keeping the AI Act but has delayed key high-risk duties through the 2026 "AI Omnibus" [17].

Two coalitions give these approaches institutional form: the US-led Pax Silica (26 signatories) and WAICO (29 founders, about 37 signatories reported) [12][13][15].

The US still leads in compute and frontier models: Epoch AI estimates 72% of the world's new AI compute from 2022 through June 2026 went to the US, against about 10% to China [19]. China is closing in through open-weight models, cheaper inference and a large electricity advantage [21][22][23].

### What changed since November 22

- **BAAJA became law.** The House passed the Bipartisan American Affordability and Jobs Act 249–176 on December 1, and President Trump signed it on December 3. It includes ratepayer-protection provisions that make data centers bear more of their grid costs [42][43].
- **The SAFE AI Act moved from outline to discussion draft** (December 2). It has still not been introduced [47].
- **The Nvidia–Megaspeed affair escalated.** Commerce added Megaspeed and six affiliates to the Entity List on November 23. Nvidia's board reinstated CEO Jensen Huang the same day. He then testified to the Senate Banking Committee on December 3, and DOJ prosecutors are reportedly intensifying a criminal probe of people tied to Megaspeed [44][45][46].
- **Frontier capability evidence got sharper.** The UK AI Security Institute reported on December 1 that two OpenAI models solved its hardest cyber range, and US agencies said on December 2 that AI developers had disclosed weaknesses in some cryptography [49][50].
- **The White House accord got dates.** According to Semafor, signatories committed to year-end and end-of-January deadlines for internal safety teams, external auditors and board committees [48].
- **The UK debated and declined new law.** King Charles hosted the non-binding "Dumfries House Principles" on December 4, and the UK business secretary rejected a new AI law on December 6 [51].
- **US-China AI diplomacy stalled.** The incident channel is still not reported as operating, and a planned November dialogue session in Shenzhen reportedly did not take place [27][52].
- **Chinese open-weight and chip-stack news continued.** Alibaba released Qwen4-35B-A3B (about 35B parameters, about 3.8B active, Apache-2.0) on December 4, and DeepSeek open-sourced code to run its models on Huawei Ascend chips [54].

The practical lesson for builders is unchanged under any of these regimes: design accountability into the system, with clear data boundaries, approval gates before consequential actions, evaluation and monitoring, and a clear escalation path. Those are the practices Wayalabs builds with [40].

## 2. Current Global AI Policy Landscape

### The UN track: broad participation, no binding outcome

The Global Dialogue was set up under General Assembly resolution 79/325. Its first session brought together more than 3,000 participants, six heads of state or government and over 60 ministers [1]. The co-chairs found convergence in four areas: AI's development potential, persistent divides in compute and capacity, human rights (especially protecting children), and the view that "no single government, company or institution can govern AI alone" [1]. The next session is set for New York in May 2027, where the UN's Independent International Scientific Panel on AI is due to present its next full report [1][53]. The Panel published a thematic brief on AI capacity-building on November 22 [53].

In his September 2026 General Assembly address, Secretary-General Guterres warned that "the danger is not technology. The danger is technology without accountability," called for a multilateral AI risk-management framework with independent oversight, and warned against splitting into rival blocs [28].

### United States: innovation first, voluntary commitments, export controls

- **Executive framework.** On July 23, 2025, the White House released America's AI Action Plan and signed Executive Order 14319, "Preventing Woke AI in the Federal Government," which sets neutrality and truthfulness requirements for the large language models federal agencies buy [2]. On December 11, 2025, Executive Order 14365 directed a Justice Department task force to challenge state AI laws the administration considers onerous, and called for a national framework. It does not itself preempt any state law [58].
- **APEC Shenzhen (November 19).** Trump said: "we oppose any form of globalist regulation or anything to control and stifle SI, and we won't allow that to happen." ("SI," for super intelligence, is the administration's preferred term for AI.) He also said AI has "some bad elements" that need careful management [3][4]. Xi Jinping said the two countries should ensure AI "always remains under human control" [5]. Treasury Secretary Bessent later said the two leaders agreed that humans should always be involved in major military AI decisions [6].
- **White House Accord (September 29, 2026).** This "Joint Commitment on Frontier Responsibilities" was signed by the President and leaders of Google, Anthropic, Meta, OpenAI, xAI and Nvidia. It sets four layers of control: internal controls that monitor capabilities and alignment, an internal team that checks them, an independent external auditor or evaluator, and an independent board committee that oversees fixes [7]. It is voluntary; Trump called it "morally binding" [8]. On December 3, the task force (chaired by Director of National Intelligence Jay Clayton) and signatory representatives reportedly agreed deadlines: December 31 to create internal safety teams and engage external auditors, and January 31 to set up independent committees to review compliance and to set standards for internal controls. That account rests on one administration official quoted by Semafor, which also notes that the accord still lacks clear repercussions for missing a deadline and that the definition of the "critical areas" to be monitored was still unclear [48].
- **State preemption.** No federal statute preempts state AI laws. The fight has shifted to Congress, where a Democratic House takes over in January and the leading frontier-AI bill is being rewritten to preserve stronger state rules [58].

### China: state direction at home, institution-building abroad

At home, China regulates AI through targeted rules rather than one comprehensive statute. Examples include rules on generative AI services, algorithmic recommendation, deep synthesis, AI-content labeling and, since July 15, 2026, AI companion ("anthropomorphic interaction") services [18][55]. The State Council's 2026 legislative plan calls for "accelerating comprehensive legislation" on AI, but no draft law has been published [18].

Abroad, Beijing built WAICO, an intergovernmental body headquartered in Shanghai. Its 29 founding members include Russia, Brazil, Indonesia, Malaysia, Pakistan, Kazakhstan, South Africa and Kenya [9][10][11]. Indonesia's ministry describes its purpose as capacity building, access to AI services, and open, inclusive AI development under the UN framework [11]. Secondary sources report eight more signatories in late July (including Vietnam and Iran), for about 37 in all, a figure not confirmed by an official WAICO source [12]. I found no new members reported in December [59].

### European Union: regulation, on a slower timetable

The AI Act remains the most comprehensive binding framework. The AI Omnibus, finally approved by the Council in June 2026 and now in force, delays high-risk obligations to December 2, 2027 for stand-alone Annex III systems and August 2, 2028 for AI embedded in regulated products [17]. Separately, since August 2, 2026 the Commission's AI Office can enforce the obligations on general-purpose AI models, with fines of up to 3% of global turnover or €15 million [60]. The separate "digital omnibus" on GDPR and data rules is not settled: the Council has a position, but Parliament's is not expected until early 2027 [61].

### United Kingdom: principles, not a statute

The UK has no frontier-AI bill or statutory AI regulator. On December 4, King Charles III hosted a Buckingham Palace event at which big technology firms including Nvidia, Google and Microsoft agreed to ten "Dumfries House Principles," drawn up by the Ditchley Foundation. They stress human accountability ("power carries responsibility and should not be unaccountable"), safety and transparency by design, and fair sharing of AI's benefits. They are not law [51]. On December 6, Business Secretary Jonathan Reynolds told the BBC a new AI law would be "counterproductive" because it could cost the UK access to frontier models; the Guardian reports officials also fear a new regulator could lead the US to stop giving AISI early access to the most advanced tools [51]. Prime Minister Andy Burnham has said he wants international AI regulation to be a priority when the UK hosts the G20 next year [51].

### Competing blocs: Pax Silica and WAICO

The State Department launched Pax Silica in December 2025 to secure the AI supply chain, from critical minerals and energy to chips, models and infrastructure [13][14]. It had 24 signatories after its June 2026 summit and 26 by October 23, 2026; I found no new signatory since [14][15]. On November 15, the US and nine partners signed a San Francisco Declaration that set up working groups on AI supply-chain security [16].

The two blocs barely overlap. Kazakhstan is the clearest dual member, and Singapore, a Pax Silica signatory, has reportedly been invited to join WAICO [12][13]. Asia is split: Japan, South Korea, India, the Philippines and Singapore are in Pax Silica, while Indonesia, Malaysia, Cambodia, Laos and (reportedly) Vietnam are in WAICO [11][12][13]. The next major venue for US-China AI contact is the G20 Leaders' Summit in Miami on December 14–15, where Xi is expected and AI is on the US agenda [62].

## 3. US-China AI Race Dynamics

### Where the US leads

- **Compute.** From 2022 through June 2026, the US received about 72% of the world's new AI compute capacity (19.8 million of 27.4 million H100-equivalents). China received about 10%, including chips it made itself [19].
- **Frontier models and capability.** Anthropic released Claude Fable 5 on June 9, 2026 [20]. Independent write-ups in July still put Fable 5 and OpenAI's GPT-5.6 ahead of China's best model overall [21]. On December 1, the UK's AI Security Institute (AISI) reported that OpenAI's GPT-6 Astra and GPT-6.2 Astra solved its hardest cyber range, with safeguards disabled. The range is a simulated network with no active defenders, so it does not show real-world attack success [50].
- **Capital.** Anthropic's November IPO priced at a fully diluted valuation of about $1.5 trillion [26].

### Where China is gaining

- **Open-weight models.** Moonshot AI announced Kimi K3 on July 16, a 2.8-trillion-parameter mixture-of-experts model, and has since published Kimi K3.1 Pro weights (release date not confirmed on the model card) [21][56]. Moonshot's own benchmarks show it beating several US models but trailing Fable 5 and GPT-5.6 [21]. Zhipu (Z.ai) released GLM-5.3 on August 14, with open weights later that month [22]. In December, Alibaba released Qwen4-35B-A3B (about 35B parameters, about 3.8B active, Apache-2.0) on December 4, and DeepSeek open-sourced inference code for Huawei's Ascend chips [54].
- **Electricity.** China generated 10.6 trillion kWh in 2025, about a third of global output and 2.4 times the US total, and plans about 1,500 GW more capacity for 2026–2030 [23]. Analysts in the same reporting warn that power does not make up for a chip gap [23].
- **Data centers.** Chinese sources report more than 250 "intelligent computing" (AI) centers built or under construction. That count dates from 2024 and covers AI-focused centers, not all data centers [41].
- **Self-reliance under export controls.** Huawei says Ascend chips now outsell Nvidia's in China [25]. The congressional US-China Economic and Security Review Commission (USCC) still assesses that Huawei's Ascend and Cambricon chips trail Nvidia and AMD [24].

### Pressure points

- **USCC 2026 Annual Report (November 18).** The commission says China is trying to evade export controls to obtain advanced Nvidia-class chips for "intelligentized warfare." It also says Chinese developers distill US models, often through fraudulent accounts, then release cheaper open-weight alternatives, and it recommends limits on Chinese open weights in sensitive US uses [24]. A Treasury-led idea to require US firms to disclose use of Chinese AI models was reported on November 18; I found no rule or announcement since [63].
- **Chip leakage.** At the December 3 Senate hearing, Huang said "computers are being smuggled" into China with Nvidia chips, while maintaining that Nvidia complied with export laws [46]. China's commerce ministry opposed the November 16 remote-access rule and warned of countermeasures [57].
- **Diplomacy.** After their September summit, the two governments agreed to create an AI incident channel [27]. As of early December, I found no report that it is operating. A planned November session of the Bessent–He Lifeng AI dialogue in Shenzhen reportedly did not take place, although the leaders did agree on human involvement in military AI decisions [6][52].
- **The bipolar cost.** The UN Secretary-General's warning about a "Great Fracture" into rival blocs captures the concern of many smaller states [28]. Pax Silica deals such as Paraguay's minerals-and-hydropower pact and WAICO's capacity-building offer compete for the same middle powers [11][15].

## 4. Latest US Developments (to December 7, 2026)

### Since November 22

- **BAAJA is law.** The Senate passed the Bipartisan American Affordability and Jobs Act, sponsored by Senator Shelley Moore Capito, 62–33 on November 19 [29]. The House accepted the Senate version without changes, 249–176, on December 1, and the President signed it on December 3 [43][42]. The White House says it will "require data center developers to pay for the electricity generation and transmission needed to power their facilities" [42]. Senate-stage reporting put the threshold at data centers above 20 MW, so check the enacted text. Grid Strategies estimated that the Senate text's transmission-pricing change would collect about $55 billion from data centers over ten years, $35 billion of it on top of current charges. That is an estimate, excludes Texas and depends on FERC rules [29][30]. The law is mainly a permitting overhaul, and critics object to its environmental rollbacks [43].
- **Entity List and Nvidia.** On November 23, BIS added seven Megaspeed-linked entities in Malaysia, Singapore and Thailand to the Entity List [44]. Nvidia's board reinstated Huang as CEO that day, after he had resigned on November 12 [45][46]. On December 3, Huang testified publicly to the Senate Banking Committee. Committee members signaled subpoenas for Nvidia directors, and the committee voted to subpoena Commerce Secretary Lutnick if he does not appear voluntarily; he has said he will testify publicly on December 17 [46]. CNN reports, citing people briefed on the matter, that DOJ prosecutors are intensifying a criminal probe of people associated with Megaspeed; it also reports that Trump and Attorney General Todd Blanche have said Huang has no criminal liability, and that DOJ has subpoenaed Nvidia and some employees, who are cooperating [64].
- **SAFE AI Act discussion draft.** On December 2, Representatives Beyer, Jacobs and Maloy publicly circulated draft text expanding their November 19 outline (CAISI would draft minimum requirements). It would require enforceable frontier safety frameworks, incident reporting, government-overseen evaluations with accredited third-party verifiers, a narrow emergency authority with judicial review, civil penalties and whistleblower protection. It would not generally cover startups or preempt more protective state laws, and the sponsors aim to introduce it in the next Congress [47].
- **Accord deadlines.** On December 3, the task force and signatories reportedly agreed deadlines for audit and oversight steps (Section 2) [48]. The Super Intelligence Force's 120-day assessment, as I understood the October announcement, would land in late January or early February 2027; I did not find a dated source for the exact due date [38].
- **Cryptography.** On December 2, the Office of the National Cyber Director, NSA and CISA said US AI companies had disclosed discoveries affecting some cryptography in use, and assessed no immediate, widespread threat [49]. On December 5, OpenAI and Anthropic said they had separately found weaknesses in underlying mathematics while testing unreleased models, that NIST post-quantum standards are unaffected, and that they are moving their own systems to post-quantum cryptography by the first half of 2027 [49].
- **FRONTIER Act.** H.R. 9925, the bill that would bar new state obligations on frontier developers in listed risk areas, was still in committee as of the most recent tracker I found (early November). I could not confirm reports of a revised version [58].
- **Defense bill.** The FY2027 NDAA is not law, and the House-passed text has no state-AI-law moratorium [65].

### States

No state has lost an AI law to preemption. New York's RAISE Act takes effect January 1, 2027, requiring qualifying frontier developers to report critical safety incidents within 72 hours [66]. Colorado rewrote its 2024 AI Act; the new law is scheduled to take effect January 1, 2027, but a stipulated federal court order bars the Attorney General from starting enforcement until after a ruling on xAI's expected injunction request, and the court made no finding on the law's validity (per a tracker current to November 4; I did not check later filings) [58]. California's SB 53 already requires frontier safety plans and incident reporting. The November 16 state report's proposals for independently verified safety protocols and emergency shutdown authority are still recommendations, not law [34]. I found no new action on California's November 19 subpoena to Nvidia [33].

### Earlier in November (unchanged)

- **Chip licensing and remote access.** A House Foreign Affairs Committee review found Commerce had approved 879,868 Nvidia H200 and AMD MI325X-class chips for China-linked companies across 21 licenses as of May 11, 2026. Approvals do not mean shipments [35]. The policy behind those approvals began with Trump's December 8, 2025 announcement and a January 15, 2026 BIS rule moving such chips to case-by-case review [67]. On November 16, BIS issued an interim final rule requiring licenses when overseas data centers provide large amounts of advanced compute remotely to China-headquartered companies. BIS updated its FAQ on December 1 [36][57].
- **New caucus.** On November 19, Representatives Whitesides, Moran and Beyer launched the bipartisan House AI Safety and Innovation Caucus [39].
- **California.** AG Rob Bonta's November 19 investigative subpoena asks whether advanced chips or confidential information reached China [33].
- **House Science.** The committee's bipartisan AI package was marked up on June 25, 2026, not in November [32].
- **Voluntary testing.** CAISI tests frontier models before release under voluntary agreements, with no release veto [37].
- **Context.** Democrats won both chambers in November and take over on January 3 [23][29].

## 5. Wayalabs Approach: Practical Guardrails in a Fragmented Policy Environment

Wayalabs is a small AI solutions studio, not a frontier lab, so most rules above do not apply to it directly. Its working rules still mirror the same control ideas at the scale of a single business [40]:

- **Architecture first.** "Work begins with architecture, data boundaries, and acceptance criteria rather than assumed outcomes."
- **Chatbots (live).** Each chatbot is "grounded in approved sources, with a human handoff," with escalation boundaries and evaluation questions.
- **Agents (research).** "Agents and orchestrators are in active development." The work covers "tool permissions, durable state, and review before consequential actions."
- **Deploy.** Each system ships with "observability, guardrails, and integration testing," and "every system launches with monitoring and a clear escalation path."
- **Optimise.** After launch, the studio runs evaluation cycles that review conversation logs, agent traces and conversion data.
- **Operator environments.** Grok sessions work in one isolated checkout per project, "draft changes... then stop for approval," and do "no unattended posting, purchasing, or deployment." The OpenClaw "Echo" runtime runs in a private cloud network, sandboxed, with tools behind gates.
- **Values.** Outcomes over features, reliability over novelty, speed without shortcuts, and strategy then execution.

One honest caveat: not everything is human-gated. Wayalabs' Urban Stone permit lead-sourcer "runs unattended." Its scope is narrow: it emails matched permits to the internal sales inbox and files them in a private CRM, and it contacts no one outside [40].

### Mapping policy themes to project-level controls

| Policy theme | Where it appears | Project-level equivalent at Wayalabs |
|---|---|---|
| Human control | Xi at APEC; Bessent on military AI; UN Dialogue; Dumfries House Principles [1][5][6][51] | Approval before consequential actions; human handoff in chatbots |
| Safety frameworks with thresholds | SAFE AI draft; White House Accord [7][47] | Acceptance criteria and failure modes agreed before building |
| Evaluations and testing | CAISI; AISI cyber ranges; SAFE AI verifiers [37][47][50] | Evaluation questions; scheduled evaluation cycles |
| Incident reporting | SAFE AI draft; NY RAISE Act; US-China channel [27][47][66] | Monitoring plus a defined escalation path |
| Emergency shutdown | California proposal; SAFE AI emergency authority [34][47] | Gated tools and sandboxed runtimes that can be cut off |
| Layered oversight with dates | The Accord's four layers and reported deadlines [7][48] | Operator drafts; a person approves before anything is pushed |
| Least privilege for autonomous tools | AISI's autonomous cyber results [50] | Tool permissions, sandboxing and access scope for agents |
| Data and access boundaries | EU AI Act; remote-access rule [17][36] | Data boundaries, access scope, per-project credentials |

The AISI result matters for agent builders: a model that can plan and chain steps against a hardened network without help is a model whose tool access should be narrow, logged and revocable [50].

## 6. Implications and Recommendations

**For businesses and SMBs adopting AI**

1. **Write down the boundaries.** Before a build starts, record which data the system may use, which systems it can touch, and what "good" looks like.
2. **Gate consequential actions.** Payments, outbound messages, publishing and record changes should wait for a person, at least until evaluation data justifies relaxing that.
3. **Ask vendors for evidence.** Ask what they test, how incidents are reported, and who can switch the system off. Frontier labs now face those questions from regulators; they are reasonable to ask your own vendors.
4. **Check where models and compute come from.** Given the USCC recommendations, the remote-access rule and the Entity List, know the origin of model weights and hosting, especially for regulated work [24][36][44].
5. **Plan for cryptography changes.** Agencies and two frontier labs are accelerating post-quantum migration. Ask vendors and IT providers for their timelines [49].
6. **Watch energy costs.** BAAJA's ratepayer provisions may shift costs toward data centers, which could affect inference prices over time [30][42].

**For builders and studios**

1. **Treat outlines and pledges as signals, not law.** The SAFE AI Act is a draft, the Accord is voluntary, and California's shutdown authority is a recommendation. Build so you can comply quickly.
2. **Check whether state rules reach you.** New York's RAISE Act applies to qualifying large frontier developers, not typical application builders, but it shows the direction [66].
3. **Make logs and traces the default.** The same records support quality work, client audits and any incident report.
4. **Keep open-weight options open, with care.** Open models from many countries are competitive. Choose them for deployment control, and document their license and origin.
5. **Scope autonomy narrowly,** and disclose any unattended job and its limits.

## 7. Conclusion

AI policy in December 2026 is fragmented by design. Washington is betting on speed, voluntary commitments and control of the compute stack, and has just enacted energy-cost rules for data centers. Beijing is betting on open models, cheap power and new institutions. Brussels is still regulating, on a slower clock, and London has chosen principles over statute. Binding cooperation has not gone beyond principles and an incident channel that is not reported to be running.

At the same time, the evidence of fast-rising capability is harder to ignore, from cyber ranges to cryptography. For most organizations, waiting for the rules to settle is not a plan. The controls that recur across every proposal (human approval, evaluation, incident reporting and the ability to stop a system) can be built into a project now. That is the approach Wayalabs takes: clear boundaries, gated actions and measured iteration.

**What to watch next:** House Intelligence closed-door hearing, to which Huang has been invited (Dec 9); BIS Undersecretary Kessler, whom Senate Banking has asked to testify (Dec 10); G20 Miami (Dec 14–15); Lutnick's Senate hearing (Dec 17); accord deadlines (Dec 31 and Jan 31); New York RAISE Act and Colorado's new law (Jan 1); new Congress (Jan 3); Super Intelligence Force assessment (expected about late Jan or early Feb; date unconfirmed); UN Global Dialogue in New York (May 2027).

---

## Notes on sources and uncertainty

- Many events are days old (December 1–6), and details may change. The G20 summit, the December 9, 10 and 17 hearings, and the accord deadlines are still ahead.
- The **accord deadlines** come from a single Semafor report quoting one administration official. I could not confirm them in a primary document [48].
- The **~$55B BAAJA figure** is one consultancy's estimate of the Senate text; the House passed that text unchanged, but the figure depends on FERC rulemaking and data-center growth, and excludes Texas [30][43].
- **BAAJA's data-center threshold** (20 MW) comes from Senate-stage reporting; I did not check the enacted text [29].
- **AISI's cyber result** was obtained with safeguards disabled, in a simulated network without active defenders, and with a misconfiguration giving the models a head start. One news headline called it an "encryption" test; the primary source describes a cyber range [50]. The separate cryptography disclosures are described by agencies and the labs in general terms only [49].
- **Kimi K3 benchmark claims** are largely self-reported by Moonshot [21]. **The 250+ Chinese AI computing centers** is a 2024 trade-press count [41]. **WAICO membership beyond the 29 founders** comes from secondary sources [12].
- **The US-China incident channel and the Shenzhen dialogue** rely on independent trackers and analysts, not official statements [27][52].
- **The 879,868 chip approvals** are licenses as of May 11, 2026, not shipments [35].
- **UK details** (the Dumfries House event, the business secretary's remarks) come from news reports; I did not find primary UK government statements [51].
- The **Colorado and NY RAISE details** come partly from law-firm and tracker summaries [58][66].
- **Wayalabs descriptions** are quoted from wayalabs.com as of December 7, 2026 [40].
- Edward's original draft reached the November review with about 2,100 characters missing; that passage was rebuilt from sources.

## Sources

1. UN, Global Dialogue on AI Governance, Co-Chairs' Summary (Sept 2026): https://www.un.org/global-dialogue-ai-governance/sites/default/files/2026-09/ai_dialogue_co-chairs_summary.pdf
2. White House, "Preventing Woke AI in the Federal Government" (July 23, 2025): https://www.whitehouse.gov/presidential-actions/2025/07/preventing-woke-ai-in-the-federal-government/ ; CSET recap of the AI Action Plan: https://cset.georgetown.edu/article/trumps-plan-for-ai-recapping-the-white-houses-ai-action-plan/
3. Euronews/AFP, Trump rejects global AI regulation (Nov 19, 2026): https://www.euronews.com/2026/11/19/us-president-trump-rejects-global-ai-regulation-as-chinas-xi-calls-for-cooperation-on-safe
4. The Hindu/AFP, Trump opposes "globalist regulation" (Nov 19, 2026): https://www.thehindu.com/news/international/trump-says-us-opposes-globalist-regulation-of-ai/article71719874.ece
5. Xinhua via gov.cn, Xi meets Trump (Nov 19, 2026): https://english.www.gov.cn/news/202611/19/content_WS6afed4bbc6d00ca5f9a0e787.html
6. SCMP, Bessent on human involvement in military AI (Nov 21, 2026): https://www.scmp.com/news/china/diplomacy/article/3375321/xi-trump-agree-military-ai-decisions-must-involve-humans-bessent-says
7. American Presidency Project, White House Accord on Super Intelligence (Sept 29, 2026): https://www.presidency.ucsb.edu/documents/white-house-accord-super-intelligence
8. The Hill, AI firms sign "morally binding" pledge (Sept 29, 2026): https://thehill.com/homenews/administration/6118906-tech-ceos-sign-white-house-ai-accord/
9. Reuters, 29 countries sign agreement establishing WAICO (July 16, 2026): https://www.reuters.com/world/china/twenty-nine-countries-sign-agreement-establish-global-ai-cooperation-body-2026-07-16/
10. Xinhua via gov.cn, WAICO signing ceremony (July 16, 2026): https://www.gov.cn/yaowen/liebiao/202607/content_7075832.htm
11. Indonesia Komdigi, founding members and WAICO functions (July 17, 2026): https://portal.komdigi.go.id/kanal-publik/berita-kini/10399
12. Wikipedia, WAICO (secondary; later signatories and invitees): https://en.wikipedia.org/wiki/World_Artificial_Intelligence_Cooperation_Organization
13. US State Department, Pax Silica: https://www.state.gov/pax-silica
14. US State Department, Outcomes of the Second Pax Silica Summit (June 26, 2026): https://www.state.gov/releases/office-of-the-spokesperson/2026/06/outcomes-of-the-second-pax-silica-summit
15. US State Department, Paraguay becomes 26th signatory (Oct 23, 2026): https://www.state.gov/releases/office-of-the-spokesman/2026/10/united-states-welcomes-paraguay-as-newest-pax-silica-signatory/
16. US State Department, San Francisco Declaration (Nov 15, 2026): https://www.state.gov/releases/office-of-the-spokesman/2026/11/the-san-francisco-declaration-on-the-secure-foundations-of-enduring-prosperity
17. European Commission, AI Omnibus enters into force: https://digital-strategy.ec.europa.eu/en/news/ai-omnibus-enters-force ; Council final approval (June 29, 2026): https://www.consilium.europa.eu/en/press/press-releases/2026/06/29/artificial-intelligence-council-gives-final-green-light-to-simplify-and-streamline-rules/
18. State Council 2026 legislative work plan (May 11, 2026): https://www.gov.cn/yaowen/liebiao/202605/content_7068353.htm ; SCMP on the planned comprehensive AI law: https://www.scmp.com/news/china/politics/article/3353834/what-do-chinas-plans-comprehensive-new-ai-law-mean-future-technology
19. Epoch AI, AI chip imports data and methodology: https://epoch.ai/data/ai-chip-imports-documentation/methodology ; Dealroom summary: https://dealroom.co/news/167570-us-holds-72-of-global-ai-compute-eu-trails-at-5/
20. Anthropic, Claude Fable 5 and Claude Mythos 5: https://www.anthropic.com/news/claude-fable-5-mythos-5
21. Moonshot AI, Kimi K3 model card: https://huggingface.co/moonshotai/Kimi-K3 ; Simon Willison, "Kimi K3" (July 16, 2026): https://simonwillison.net/2026/jul/16/kimi-k3/ ; Reuters (July 17, 2026): https://www.reuters.com/world/china/chinas-moonshot-unveils-worlds-largest-open-ai-model-closing-us-rivals-2026-07-17/
22. Z.ai, GLM-5.3: https://z.ai/blog/glm-5.3 ; weights: https://huggingface.co/zai-org/GLM-5.3
23. The Straits Times, "In the AI race with the US, this is the one advantage China has" (Nov 21, 2026): https://www.straitstimes.com/asia/in-the-ai-race-with-the-us-this-is-the-one-advantage-china-has
24. USCC, 2026 Annual Report to Congress: https://www.uscc.gov/annual-report/2026-annual-report-congress ; Reuters (Nov 18, 2026): https://www.reuters.com/5f374b32b07b/world/china/china-seeks-advanced-nvidia-chips-ai-weapons-despite-us-curbs-report-says-2026-11-18/
25. The Register, Huawei says Ascend sales top Nvidia in China (Sept 30, 2026): https://www.theregister.com/systems/2026/09/30/huawei-boss-claims-homegrown-ai-chip-sales-top-nvidia-in-china/5300266
26. AP, Anthropic IPO at a $1.5 trillion valuation: https://apnews.com/article/anthropic-ipo-pricing-70b660ddf900d90bbf484ecdf1fb441c
27. DW, China and US agree on an AI incident channel (Sept 26, 2026): https://www.dw.com/en/china-us-agree-to-set-up-channel-for-ai-safety-incidents/a-79443351 ; Horizon Search Institute, Searchlight 033: https://horizonsearch.org/publications/searchlight/033/ ; Inferama (Dec 2, 2026): https://www.inferama.com/en/news/united-states-and-china-agree-on-a-communication-channel-for-ai-incidents
28. UN, Secretary-General's address to the 81st General Debate (Sept 22, 2026): https://gadebate.un.org/en/81/secretary-general-united-nations
29. DCD, Senate passes BAAJA (Nov 20, 2026): https://www.datacenterdynamics.com/en/news/us-senate-passes-bill-requiring-data-centers-to-pay-more-for-grid-infrastructure/ ; Roll Call (Nov 19, 2026): https://rollcall.com/2026/11/19/sweeping-permitting-overhaul-passes-senate-on-to-house
30. Grid Strategies, Grid Funding from Data Centers in BAAJA (Nov 2026): https://gridstrategiesllc.com/grid-funding-from-data-centers-in-baaja/
31. Rep. Beyer, SAFE AI Act outline release (Nov 19, 2026): https://beyer.house.gov/news/documentsingle.aspx?DocumentID=9310
32. House Science Committee, markup (June 2026): https://science.house.gov/2026/6/full-committee-markup-of-h-r-9341-9363-2385-5351-5584-6461-8893-9333-9334-and-9372
33. California Attorney General, subpoena to Nvidia: https://oag.ca.gov/news/press-releases/attorney-general-bonta-serves-investigative-subpoena-nvidia
34. California GovOps, "AI Safety in 2026 and Beyond": https://www.govops.ca.gov/wp-content/uploads/sites/11/2026/11/FINAL_-AI-Safety-in-2026-and-Beyond-v2.pdf
35. AP via Moneycontrol, nearly 880,000 AI chips cleared for China (Nov 21, 2026): https://www.moneycontrol.com/news/business/nearly-880-000-ai-chips-cleared-for-china-but-bessent-sees-no-need-for-fresh-nvidia-curbs-14085929.html
36. BIS, rule on remote access (Nov 16, 2026): https://www.bis.gov/press-release/bis-issues-rule-addressing-remote-access-american-super-intelligence-technology ; Federal Register: https://www.federalregister.gov/documents/2026/11/19/2026-23529/addressing-remote-access-to-advanced-semiconductors
37. Reuters, Microsoft, Google and xAI to share models with the US government (May 5, 2026): https://www.reuters.com/legal/litigation/microsoft-xai-google-will-share-ai-models-with-us-govt-security-reviews-2026-05-05/
38. CNN, Trump names leadership of AI task force (Oct 4, 2026): https://www.cnn.com/2026/10/04/politics/trump-ai-task-force-jay-clayton
39. Rep. Whitesides, House AI Safety and Innovation Caucus (Nov 19, 2026): https://whitesides.house.gov/2026/11/19/reps-whitesides-moran-and-beyer-launch-first-congressional-caucus-focused-on-ai-safety-and-innovation/
40. Wayalabs: https://wayalabs.com and https://wayalabs.com/about
41. TMTPost (Chinese), on intelligent computing centers: https://www.tmtpost.com/7366006.html
42. White House, Fact Sheet: President Trump signs BAAJA into law (Dec 3, 2026): https://www.whitehouse.gov/fact-sheets/2026/12/fact-sheet-president-trump-signs-bipartisan-american-affordability-and-jobs-act-into-law/
43. NPR, House passes BAAJA (Dec 1, 2026): https://www.npr.org/2026/12/01/nx-s1-6060144/house-permitting-reform-bill-baaja ; USA Today: https://www.usatoday.com/story/news/politics/2026/12/01/permitting-bill-passes-house-data-centers/93036228007/ ; Daily Beltway (vote detail): https://dailybeltway.com/congress/permitting-overhaul-heads-to-trump-after-house-passes-it-249-176/
44. Federal Register, Additions to the Entity List (Nov 25, 2026): https://www.federalregister.gov/documents/2026/11/25/2026-23999/additions-to-the-entity-list
45. Nvidia, Board reinstates Jensen Huang (Nov 23, 2026): https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Board-Reinstates-Jensen-Huang-as-President-CEO-and-Board-Director/
46. CBS News, takeaways from Huang's Senate testimony (Dec 4, 2026): https://www.cbsnews.com/news/nvidia-jensen-huang-senate-hearing-takeaways/ ; CNBC on the Lutnick hearing (Dec 2, 2026): https://www.cnbc.com/2026/12/02/howard-lutnick-nvidia-china-senate-banking.html
47. Rep. Beyer, SAFE AI Act discussion draft: https://beyer.house.gov/news/documentsingle.aspx?DocumentID=9319 ; Nextgov/FCW: https://www.nextgov.com/artificial-intelligence/2026/12/bipartisan-house-proposal-looks-create-frontier-ai-safety-requirements/417586/
48. Semafor, task force sets accord deadlines (Dec 3, 2026): https://www.semafor.com/article/12/03/2026/trump-ai-task-force-sets-first-safety-control-deadlines-for-frontier-labs
49. ONCD, NSA and CISA joint statement (Dec 2, 2026): https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities ; OpenAI and Anthropic joint statement (Dec 5, 2026): https://openai.com/index/joint-statement-recent-advances-cryptography/
50. UK AISI, GPT-6 Astra and GPT-6.2 Astra solve Zero Energy (Dec 1, 2026): https://www.aisi.gov.uk/blog/gpt-6-astra-and-gpt-6-2-astra-solve-zero-energy-our-hardest-cyber-range-to-date
51. BBC, Dumfries House Principles (Dec 2026): https://www.bbc.com/news/articles/cq4gnw481y3mo ; The Guardian, UK business secretary rejects AI law (Dec 6, 2026): https://www.theguardian.com/technology/2026/dec/06/business-secretary-jonathan-reynolds-rejects-calls-new-uk-law-regulate-ai
52. The Diplomat, "What Happened to the China-US AI Talks?" (Nov 2026): https://thediplomat.com/2026/11/what-happened-to-the-china-us-ai-talks/
53. UN Independent International Scientific Panel on AI: https://www.un.org/independent-international-scientific-panel-ai/en
54. Hugging Face, Qwen 4: https://huggingface.co/blog/qwen4 ; SCMP, DeepSeek open-sources code for Huawei chips (Dec 2026): https://www.scmp.com/tech/tech-trends/article/3376558/deepseek-open-sources-code-run-ai-models-huawei-chips-amid-us-nvidia-scrutiny
55. CAC, Interim Measures for AI Anthropomorphic Interaction Services (Chinese): https://www.cac.gov.cn/2026-04/10/c_1777558395078289.htm
56. Hugging Face, Kimi K3.1 Pro: https://huggingface.co/moonshotai/Kimi-K3.1-Pro
57. Global Times, China opposes US remote-access restrictions (Nov 2026): https://www.globaltimes.cn/page/202611/1374476.shtml ; BIS remote-access FAQ (Dec 1, 2026): https://www.bis.gov/media/documents/faq-12.1.2026.pdf
58. White House, EO 14365 (Dec 11, 2025): https://www.whitehouse.gov/presidential-actions/2025/12/eliminating-state-law-obstruction-of-national-artificial-intelligence-policy/ ; Broadband Breakfast on the preemption fight (Nov 29, 2026): https://broadbandbreakfast.com/privacy-group-epic-contends-no-president-or-agency-can-erase-state-ai-laws/ ; Recording Law preemption tracker (secondary): https://www.recordinglaw.com/us-laws/ai-laws/state-ai-law-preemption/
59. ITIF, WAICO timeline (Nov 23, 2026): https://itif.org/publications/2026/11/23/waico-timeline/
60. EU AI Act Service Desk, Commission enforcement powers for advanced models (Aug 2, 2026): https://ai-act-service-desk.ec.europa.eu/en/ai-act/faq/commissions-enforcement-powers-related-ai-act-obligations-providers-most-advanced-models
61. EU Digital Policy, Digital Omnibus (GDPR/data) status: https://eudigitalpolicy.eu/instruments/data-omnibus/
62. G20 Miami 2026: https://g20.org/ 
63. Reuters (exclusive), administration weighs requiring disclosure of Chinese AI use (Nov 18, 2026): https://www.reuters.com/5f374b32b07b/world/china/trump-administration-weighs-forcing-us-firms-disclose-chinese-ai-use-2026-11-18/
64. CNN, DOJ intensifies Megaspeed probe (Dec 2, 2026): https://edition.cnn.com/2026/12/02/politics/megaspeed-nvidia-chips-justice-department
65. NDAA tracker (secondary), FY2027 status (Dec 3, 2026): https://ndaa.ai/updates/2026-11-23
66. NY DFS, Information for Frontier Developers: https://www.dfs.ny.gov/digit/Frontier-Developers ; NY Senate bill S8828: https://www.nysenate.gov/legislation/bills/2025/S8828
67. CRS, U.S. Export Controls and China: Advanced Semiconductors (R48642, Dec 2, 2026): https://www.everycrsreport.com/files/2026-12-02_R48642_4669e0b3dfc3d3e41628409ea90b59e7fd8138e3.html ; Federal Register, BIS rule (Jan 15, 2026): https://www.govinfo.gov/content/pkg/FR-2026-01-15/html/2026-00789.htm

## Appendix: Fact-check status (as of December 7, 2026)

### A. Claims from the November 22 edition, rechecked

| Claim | Status Dec 7 | Note | Source |
|---|---|---|---|
| UN Global Dialogue, Geneva, July 6–7, 163 countries | Verified, unchanged | Next session May 2027; Panel brief Nov 22 | [1][53] |
| "Preventing Woke AI" order and AI Action Plan, July 23, 2025 | Verified | EO 14319 | [2] |
| Trump at APEC: "control and stifle SI" (not "or") | Corrected (earlier), unchanged | Nov 19 | [3][4] |
| White House Accord, Sept 29 | Verified, updated | Deadlines reportedly set Dec 3 (single source) | [7][48] |
| WAICO, July 16, 29 founders; about 37 members | Verified, unchanged | No new members found in December | [9][12][59] |
| Pax Silica 26 signatories | Verified, unchanged | No new signatory found in December | [15] |
| US 72% of new AI compute (Epoch) | Verified, unchanged | China about 10% | [19] |
| Fable 5; Kimi K3; GLM-5.3 | Verified, unchanged | Kimi K3.1 Pro weights now published; release date not confirmed | [20][21][22][56] |
| China electricity 2.4x; 250+ AI computing centers | Verified; flagged | 250+ is a 2024 count | [23][41] |
| USCC report Nov 18 | Verified, unchanged | | [24] |
| Anthropic IPO about $1.5T | Verified, unchanged | | [26] |
| US-China AI incident channel | Flagged, unchanged | Agreed Sept; still not reported as operating; Shenzhen dialogue session reportedly did not take place | [27][52] |
| BAAJA passed Senate 62–33 on Nov 19 | Verified; superseded | House passed 249–176 Dec 1; signed Dec 3 | [29][42][43] |
| About $55B from data centers | Verified as an estimate | Grid Strategies; Senate text, which the House passed unchanged | [30][43] |
| SAFE AI Act outline | Verified; superseded | Discussion draft circulated Dec 2; not introduced | [31][47] |
| House Science AI bills | Corrected (earlier) | June 25, 2026 | [32] |
| California AG subpoena to Nvidia | Verified; no update found | | [33] |
| California shutdown and mandatory safety | Verified as recommendations | Not enacted | [34] |
| About 880k chips approved, Dec 2025 to May 2026 | Verified; wording sharpened | 879,868 as of May 11, 2026; policy began Dec 8, 2025 announcement and Jan 15, 2026 rule; approvals are not shipments | [35][67] |
| BIS remote-access rule | Verified, updated | In effect Nov 19; FAQ updated Dec 1; China objects | [36][57] |
| Voluntary testing (CAISI) | Verified, unchanged | | [37] |
| Super Intelligence Force | Verified, updated | Assessment due about late Jan/early Feb 2027 | [38][48] |
| House AI caucus | Verified, unchanged | | [39] |
| EU AI Omnibus delays | Verified, unchanged | GPAI enforcement powers since Aug 2; data omnibus pending | [17][60][61] |
| Chinese AI law planned | Partially verified, unchanged | No draft published | [18] |
| Wayalabs guardrail wording | Verified | Re-fetched Dec 7 | [40] |

### B. New claims added in this edition

| Claim | Status | Note | Source |
|---|---|---|---|
| House passed BAAJA 249–176 on Dec 1 | Verified | Accepted Senate version unchanged | [43] |
| Trump signed BAAJA on Dec 3 | Verified | White House fact sheet | [42] |
| Megaspeed and six affiliates added to Entity List Nov 23 | Verified | Seven entities in MY, SG, TH | [44] |
| Huang resigned Nov 12 and was reinstated Nov 23 | Verified | Nvidia release; CBS for resignation date | [45][46] |
| Huang testified to Senate Banking Dec 3; said "computers are being smuggled" with Nvidia chips | Verified | CBS; he also said Nvidia complied with export law | [46] |
| Lutnick to testify publicly Dec 17 | Verified | Scheduled, not yet occurred; committee voted to subpoena if he does not appear | [46] |
| DOJ intensifying criminal probe; Trump and AG Blanche say Huang has no criminal liability | Reported | CNN, anonymous sources for the probe | [64] |
| SAFE AI Act discussion draft text, Dec 2 | Verified | Nextgov; not introduced; sponsors aim for 120th Congress | [47] |
| Accord deadlines Dec 31 and Jan 31 | Unverified beyond one source | Semafor, one official | [48] |
| ONCD, NSA and CISA statement on cryptography Dec 2 | Verified | Primary text | [49] |
| OpenAI and Anthropic cryptography statement Dec 5 | Verified | Primary text | [49] |
| AISI: GPT-6.2 Astra solved Zero Energy in all 12 runs | Verified, caveated | Safeguards off; simulated network | [50] |
| Dumfries House Principles, Dec 4 | Verified | Ten principles, non-binding; BBC | [51] |
| UK business secretary rejects AI law, Dec 6 | Verified | Guardian; BBC interview | [51] |
| Alibaba Qwen4-35B-A3B, Apache-2.0, Dec 4 | Verified | HF blog | [54] |
| DeepSeek open-sources Ascend inference code | Reported | SCMP and Caixin headlines | [54] |
| MOFCOM opposes remote-access rule | Verified | Global Times; MOFCOM statement | [57] |
| NY RAISE Act effective Jan 1, 2027; 72-hour reporting | Verified | NY sources | [66] |
| G20 Miami Dec 14–15 | Verified | Xi attendance expected, not confirmed | [62] |
| Disclosure rule for Chinese AI use | Not enacted | Idea only | [63] |
| Federal preemption statute | None enacted | EO 14365 does not itself preempt; Colorado's law faces a court-ordered enforcement pause |
| FRONTIER Act revised text | Unverified | Only introduced H.R. 9925 (in committee) confirmed | [58] |
