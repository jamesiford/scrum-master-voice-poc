# M11 gates

## Current round-two checkpoint (28 November 2026, ADR0048)

This table supersedes historical status/prerequisite claims below, not
their measurements. Final aggregate/deployment proof is recorded in
`r2-reconcile-M11.json`. Builds/readiness do not close human acceptance.

| Gate | Verdict | Latest evidence and denominator |
| --- | --- | --- |
| G1 | failed | Interleaved candidate Model2959/4458ms,n71; questions2973/4609ms,n54, M10 questiontail+12.94%. Rules3211/4357ms,n71/questions3347/4537ms,n53 fail guides;1second unmet. Candidatefalse; later default points and all historical failures retained |
| G2 | not_run | Native attribution/guest acoustic acceptance n0; roster-first tests are not real voices. Portal author subset measured separately inG3 |
| G3 | measured | Final actual authenticated approver/write/audit n1, item1 revision84; mandatory verify8/8 after one external transport retry. Teams/Copilot card/user acceptance n0 |
| G4 | failed | Final strict native OCR52/53 each1080/480; compact20px below24px; copiedTCP first/change/reconnect max153.51/113.80/147.02ms,n10each is not SDK/Teams delivery. Actual guest/mobile/encoder/recovery n0. Guarded retro30/30 separate from retained29/30 |
| G5 | not_run | Actual Copilot five-skill positive/negative/streaming turns n0; package/catalogue and local tests are prerequisites only |
| G6 | not_run | Native unattended stored-link joins0/10; HTTPS/renderer readiness is not joining or organiser RSC |
| G7 | measured | Latest frozen112synthetic cases; dates48/48/calendar40/40, intent/items/kinds111/112 each, errors/missing/escapedids0. Historical75%,n8 and39/48 failures retained. Real employee/CI/IQ quality n0 |
| G8 | failed | Latest zavag9/westus3 full cycles0/2; prompt-only fresh200/same-name404 and differentARM-ID404,n1each; cross-name reuse404/404 versus fresh unequal-name200,n1each. No safe repair; earlierzavag8 full1/2 historical and26-resource group disposed |
| G9 | measured | Historical3concurrent sessions/36turns/3audit chains; actual member/no-member/multi-team/other-tenant isolation matrix n0 |
| G10 | not_run | Real retrieval/citations/permission-negative/prebrief/evaluation n0; exact8a-fixtures.md missing and real boundary unbuilt. Consent/adminOBO complete |
| G11 | not_run | Content/source/billing/owner/negative queries n0; metadataOBO2/init2/tools-list1/12tools is not retrieval or spending approval. Consent complete |

Delivered: audit/hop/name/approved atomic reset surfaces and per-item
storage (zero413/5,400records/300syntheticstandups,max8,672bytes).
The portal has two configured tests. This checkpoint uses m11-p13-iq
runtime plus documentary PR25 evidence; its separate g9 hook changes
are not promoted here. All previous full-suite counts/images below are
historical, not this final deployment's proof.

Final aggregate1196 unique checks passes:1100 .NET,13 bridge unit,
2 portal,16 knowledge-tool,53 pure hooks/parsers and12 E2E.
Retrospective6/6 first; two standup visual-close cancellations are retained,
then corrected fixture6/6 (same eight-minute bound and all assertions).
Final UI Closed/leave delivery is not fixed: FILM-CLOSE-UX stays open.
Final verification's first5/8 failed on external Socket10054, with no
completed run; one unchanged retry8/8. Latest default Direct3971/5036ms,
n7/questions4331/5036ms,n5, zero talk-overs; inherited3472/5194ms,n12/
questions3537/5194ms,n9 remains. Worse medians and unequal single cohorts
prove neither parity nor causality; G1 remains failed.

## G8 fourth investigation: zavag9/westus3 (ADR0047)

**G8 remains failed; fresh full cycles0/2.** This is a completed bounded
investigation, not a greenfield success or a source-only repair claim.
Protected deployments are untouched; Direct/Acs/Share, Simulated Room,
native non-recording and false optimisation remain unchanged.

### Attempt2: new namespace and parent-key discrimination

| New control | Measured outcome; n=1 per incarnation |
| --- | --- |
| Prompt-only fresh namespace, genuine model deployment | POST200/read200,35.382s; no hosted runtime or inference |
| Prompt-only same-name recreation, same full ARM ID | After89.229s exact teardown/purge, new account/project internal IDs; POST404/read404,22.357s |
| Prompt-only same-name recreation, different resource group | After78.412s further disposal/purge, different full ARM ID; POST404/read404,17.650s. Immediate outcome only, not another long wait |
| Third incarnation disposal |79.280s; both exact owned scratch groups and recorded deleted-account names absent |
| Reused account name, fresh advertised custom subdomain | POST404/read404,18.125s; exact purge83.366s |
| Fresh account name, reused advertised custom subdomain | POST404/read404,21.414s; exact purge81.414s; third owned group/two recorded deleted-account names absent |
| Fresh account and fresh unequal advertised custom subdomain | Positive control POST200/read200,31.561s; exact teardown/purge87.570s |
| Final attempt2 scratch footprint | Four unique owned groups/five scoped deleted-account names absent; no directory-cascade claim |
| Resource Health | Unknown6/6, not proof of availability or application readiness |

The failure reproduces without a hosted container, hosted SDK or image
pull. Reusing the same full ARM ID is not necessary for the immediate404.
This narrows the service namespace boundary but does not identify an
internal implementation or a safe same-input hook repair.
The successful fresh unequal-name positive control rules out unequal names
alone as the explanation for both cross-name failures. Changing only one
alias is insufficient in these immediate controls; no specific backend key,
cache or tombstone implementation is proved. All six incarnations have
one actual creation/read pair; no new persistence windows or SDK retries.
The orthogonal account-name/custom-subdomain control is recorded in the
[new iteration ledger](g8-proof-4-attempt2-evidence.json); changed domains
are never G8 cycle credit or a shipped workaround. The attempt1 ledger and
completed three-hour windows remain unchanged.
All three required builds pass, .NET zero warnings/errors; no full suites
or protected-environment latency reruns. Added fixed costUSD0/hour,
actual GlobalStandard capacity1/token-priced model, inference0/hosted0.
Fresh consent authority remains the separately documented human gate;
no consent or privilege read loop is repeated.
The bounded attempt2 investigation is complete, but the safe repair and
two identical-input zavag9 cycles remain incomplete0/2. No exposed,
documented Basic namespace reset is established; Standard/BYO host
recovery is not silently substituted. Two corrected local harness defects
are retained separately from platform outcomes. No hook repair is shipped.
The complete attempt2 ledger contains193 requests/39 events, six actual
creation/read pairs and all cleanup iterations; final owned absence is
18:19:47UTC. Attempt1's1719-request ledger is retained, not recollected.

| Minimal control | Measured boundary / current outcome |
| --- | --- |
| Initial Services frontend accounts A/Q | Hosted metadata POST200 in17.25/17.56s; not Active/invocation proof |
| Raw parent delete |409 until explicit project deletion; supported child-before-parent order adopted |
| Fresh initial project propagation | Initial404 recovers200 without mutation; not every404 is the persistent defect |
| Exact recreated A/account/project | Original three-hour window10801.987s completes:89 v1 samples,88 Project-not-found/one expired-token401; credential gap retained, no recovery. Compatibility lookup also404 |
| Changed project only under recreated A | Original account, changed project lookup200 |
| New account B, original project name | Lookup200; rules out a globally unique project-name explanation |
| Ten-minute quiet period after Q purge | Original three-hour window10801.147s completes:89 v1 samples,88 Project-not-found/one expired-token401; credential gap retained, no recovery |
| Wait for deleted project mapping |60five-second reads still404; candidate deletion predicate not satisfied |
| Alternate advertised Account frontend A | Lookup200 while Services404; hosted POST200/20.35s, later ImageError without project AcrPull, not a working version |
| Primed Account frontend C, real SDK | First Active32943ms; create-to-readback60.791s, purge84.251s; second exact-name recreation404 on both read prechecks. Second SDK create was not attempted; no end-to-end alias repair established |
| Old name release R | DNS NXDOMAIN followed by a resolving read without recreation; one DNS failure is not stable release |
| Stable DNS release R | Both hostnames NXDOMAIN twice/two minutes apart, active/deleted ARM404; exact recreated project still404. Release predicate disproven |
| Current ARM API2026-11-01 E | First Active31820ms/create57.991s, purge80.409s; second lookup fails52/52 five-second reads |
| Account-only explicit Agents host C | Documented PUT201/readSucceeded200 in1.50/0.58s; project lookup still404. No BYO/storage or shipped capability host |
| Default versus non-default F | First target Active32839ms/create68.753s; parent DELETE504, absence read back before purge/recreation; second target fails52/52 reads |
| Confirmed project routing removal G | First create-to-Active-readback65.179s, purge90.892s; observed exact Project-not-found before parent deletion; second lookup fails52/52 |
| Unprimed default project under recreated F | Canonical default-project Agents lookup200 while previously used target404; documented _project alias404, not an accepted fallback |
| Other project services under recreated C | Connections/deployments200 while Agents404; failure is not all project services |
| Request revalidation C | HostedAgents=V1Preview and no-cache/Pragma reads both404; no header workaround |
| Current ContainerAgents=V1Preview A/C | Documented opt-in also404 on both; not a feature-header repair |
| Documented purge API2021-04-30 H | First actual Active; second52/52 lookup failures |
| Project-only recreation I | Parent internalId unchanged, new projectId; two actual Active cycles51.173s/101.322s, child teardown12.840s; not full empty proof |
| Reset failed recreated project G | Same current parent, same project name, new projectId; bounded readback still fails, not a recovery |
| Explicit container stop T | First Active37540ms; documented container GET/POST404 before any purge, so no completed-stop lifecycle result |
| Equivalent scoped Foundry User refresh E |53/53 lookup404 including prerequisite; temporary redundant entitlement removed/read404 at15:04:07UTC, not a repair |
| Authoritative subdomain release H | Current2024-10-01 predicate true twice/two minutes apart after active/deleted absence,121.715s; third incarnation fails52/52 lookup reads. Domain reservation release is not Agents namespace recovery |
| Endpoint disable and explicit last-version deletion T | Documented disable204/state-disabled200, version-delete200 and live empty-project200; generic agent-delete404 rejected. Same-name recreation still fails52/52 reads |
| Recover failed current account E without purge | Documented restore201 preserves parent internalId149a6e3c69374c92a7c347df422857b8; same-name recreated child fails52/52 reads, not recovery or full-empty credit |
| Audit positive controls C | Connections/deployments200 versus Agents404; another900s before owned-only metadata query still yields zero rows, not backend diagnosis or confirmed emission |
| Direct create after failed lookup H | Primary v1 POST200/23.510s creates version1, new blueprint/default identity; immediate primary version GET404. Completed paired readback: primary26/26 Project-not-found, alternate26/26 Active; no full repair credit |
| Actual create-first SDK U, Services frontend | First Active32810ms/create57.969s/purge84.967s; second exact-name SDK CreateAgentVersion itself returns404 Project-not-found, without a read precheck |
| Actual create-first SDK V, Account frontend | First Active31511ms/create51.131s/purge82.249s; second exact-name SDK CreateAgentVersion itself returns404 Project-not-found, without a read precheck |
| SDK/raw equivalence controls U | Captured SDK POST uses v1 and the same hosted definition/protocols; caller/tenant/audience match explicit CLI. Raw POST on this exact failed incarnation also404/0.482s; no SDK-only defect established |
| Changed agent name under failed U | New owned agent-name POST still404/0.699s with same account/project; failure is not confined to the old agent name |
| Exact C directory audit targets | Seven owned targets/36entries: three agent-associated principals/two applications record successful hard-delete before parent purge; old project/account managed principals record removal. Complete current directory absence is not assumed |
| First primary create A/Q after original windows | Both still404 after complete three-hour read windows,0.449/0.477s; accepted H creation is not a general aged-create repair |
| Authorised scratch disposal |30-resource group and all14 recorded active/deleted Foundry names absent,1140.563s; no full-empty-cycle credit |
| Authorised retired zavag8 disposal |26-resource group and one active/deleted Foundry name absent,1564.758s, completed17:51:11UTC; no full-empty-cycle credit |
| Final zavag9 footprint |Group404 at17:51:12UTC; never provisioned, VM deallocation not applicable. No directory/Key Vault soft-delete absence claim |

Actual portal consent403 `Authorization_RequestDenied` at13:48:13UTC and
dedicated media app write403 at13:52:23UTC are separate authority failures,
not the provider defect. Original privileged reads complete19/19 successfully
over10831.262seconds, with no Global Administrator observed; final exact
principal read17:04:37UTC returns four roles/no next page, neither GA nor PRA.
Exact
action/requests are in DEPLOY.md. Eighteen focused cleanup
checks and21greenfield checks pass; all three builds pass, solution
zero warnings/errors. No full suites or new latency probes are run.
The isolated hosted tool's existing NU1603 warning, Bicep's existing
dependsOn warning and portal's existing bundle advisory remain visible.
[Credential-free request/event evidence](g8-proof-4-evidence.json)
records every collected iteration and actual internal IDs; bounded
collection is complete, repairProven=false/fullEmptyCycles=0.
The deployer already inherits Foundry User and
Owner; a temporary equivalent scoped role failed and was removed, and no
role workaround is shipped. Current first-party westus3
retail meters confirmUSD0.0994/vCPU-hour and0.0118/GiB-hour:
1CPU/2GiB is0.1230 per aggregate active-session-hour, not an estimate of
billed idle/deployment time. S0 account/project/group/role objects add
USD0/hour fixed; no new model deployments or hosted invocations.
Current scoped AppLens reports Foundry unsupported, not a diagnosis.
Audit-only collection uses an existing retired owned workspace; six failed
Agents reads and the final query's zero rows provide no cause or confirmed
Agents Audit emission. No request content capture or new workspace.
DefinitionUSD0/hour fixed, ingestion variable. A second metadata-only query
after successful service controls and900s also returns zero rows.
The original A/Q polls encounter401 near credential expiry. One standard
renewal restores authorised404 reads; proactive UTC-expiry renewal continues
the original deadlines. The interruption remains evidence, not91/91 invented
samples. No lifecycle repair is shipped.
The C alias conclusion is corrected: its second SDK create was gated by a
failed read precheck, not executed. H now demonstrates accepted primary
creation and an actual Active version readable through the alternate
frontend despite primary Project-not-found. This is read/write/frontend
divergence, not proof that a new project lacks every agent resource.
Actual create-first same-name SDK controls on U/V both fail at second
creation. H's accepted write is a different incarnation/time control,
not evidence that raw REST or an alternate frontend repairs U/V.
Current retired zavag8 inventory is copied before disposal:26 ARM resources
at15:12:21UTC, including a storage Event Grid system topic, and media VM
PowerState/deallocated. The earlier25-resource snapshot stays historical;
no new topic was provisioned by this investigation. Its registry/workspace
remain until dependent experiments finish.
Final source builds pass again: solution36.921s wall time, zero warnings/errors,
actual portal/bridge production builds and18/21 focused checks pass. Printed
negative fixture FAIL lines are expected cases, not live SKU/quota failures.
An additional server-filtered exact-principal/Global-Administrator read
returns zero assignments/no next page at15:39:23UTC; original ten-minute
reads still continue to their three-hour bound.

| Gate | Current fourth-attempt verdict; other measurements retained |
| --- | --- |
| G1 | Failed; inherited Direct3472/5194ms,n12/questions3537/5194ms,n9, not rerun on protected environment |
| G2 | Native attribution/guest acoustic acceptance not_run,n0 |
| G3 | Prior measured approved revision83/audit,n1; fresh zavag9 writes not_run,n0 |
| G4 | Failed strict native OCR52/53; real guest/SDK delivery not_run,n0 |
| G5 | Actual Copilot acceptance not_run,n0 |
| G6 | Actual native joins not_run,0/10; readiness is not join acceptance |
| G7 | Prior synthetic112/date48/calendar40 measured;48/48 and40/40, not rerun |
| G8 | Failed; current zavag9 full cycles0/2; earlier successful1/2 remains historical |
| G9 | Prior3sessions/36turns/3audit chains retained; new live multi-team matrix not_run |
| G10 | Grounded permission/citation/latency fixture not_run,n0 |
| G11 | Work IQ content/scoping/billing/owner fixture not_run,n0 |

## Round 2 knowledge (ADR0046)

G10 remains **not_run,n0** for real retrieval, correct citations, uncited
answers, permission-negative queries, golden evaluation and added pre-brief
time. Required operator `8a-fixtures.md` is absent. No `IKnowledge`, live
OBO retrieval route, source-management page or four knowledge integrations
is implemented. Do not label absent calls as a measured flag-off pass.
The independent Node persona/evaluator tooling has16focused passing cases;
seven pure consent cases/two real hook parsers pass. Those synthetic
tool-only inputs are not live goldens. All three builds pass, .NET0warnings/
errors, no full suites. Graph consent/declarations are read back as complete;
no grants, new resources or public-client settings were changed.

The probe authenticates actual users for the portal scope and checks
application team access. It cannot yet exercise the missing knowledge
boundary. A reserved route/404 or an admin OBO metadata result is not
permission trimming. DEPLOY.md names the exact fixture/persona handoff
and conditional executable commands. Marker checks need source-owner
negative-output review; no guessed sources/questions or stand-in adapter.
Added fixed costUSD0/hour, knowledge usage n0, no runtime deployment.
Keep Acs/Share/Direct/Simulated Room, native non-recording, false
optimisation and historical G1/G4/G8 failures.
The [machine-readable result](r2-8a-M11.json) keeps null rates and explicit
n0 denominators, not success-shaped zeros.

Mandatory existing-zavaw3 verification is **7/8**, exit1: the known
deallocated native VM fails exactly "The Windows media VM is not running."
No new allocation was authorised or attempted. The default standup,
real approved write/audit revision83,n1 and API/bridge health pass.
Direct current all-turn3472/5194ms,n12 and questions3537/5194ms,n9,
model10/12, talk-overs0. Previous r2-board after was3407/6497ms,n12,
questions3590/4663ms,n9: +1.91%/-20.06% all-turn and -1.48%/+11.39%
question deltas. **G1 remains failed**: question tail worsens, absolute
one-second target unmet. No favourable retry, promotion or knowledge
causal claim; both points use the unchanged runtime/default path.
Current hops p50/p95,n12 each: transcript0/199, analyser50/53,
decision223/282, orchestration1735/2156, VoiceLive1247/3065ms.
The harness label7da9e18 is not a deployment: actual API remains
abdd4ff/revision102, bridge339bb67/revision10, Running/ready.

## Round 2 native board (ADR0045)

**G4 failed; native not promoted.** The operator's current board gate is
the following four requirements, not historical raster identity.
Acs/Share/Direct and Simulated Room remain the working defaults.

| Requirement | Current measured boundary / verdict |
| --- | --- |
| (a) Every participant/guest receives screen share automatically, no viewer install/click/tab | Real VBSS send-only socket/Graph Sharer design and contract test; actual all-roster/guest/mobile UI **not_run,n0**. A required viewer action fails this requirement |
| (b) At least as intuitive, legible at meeting/mobile sizes, obvious speaker/item | Four actual standup states at1080p/480p; final native **52/53 phrases at each size**, strict100% fails empty-state `0 days left`. Glyph ink12/18/8px at720/1080/480 meets unchanged floors; human contact-sheet/mobile review **not_run,n0** |
| (c) Same browser information | [23-element source audit](r2-board-audit.md) maps standup/retro facts and visible limits; separate goal, larger body/coverage, actual-focus annotation, no dense-roster overlay. Non-recording native truthfully lacks saved follow-ups, so it is not equal to the saved-follow-up demo |
| (d) First/change within2seconds for every participant | Real copied-RGB24 TCP receiver maximum first/change/reconnect **153.51/113.80/147.02ms,n10 each**, all<=2000ms. Actual SDK encoder/Teams delivery/reconnect **not_run,n0**; no proxy closes those checks |

Thresholds were published at a90942d before measuring; fixed expected
phrases at36d2e84 were never changed in response to OCR. Native initial
51/53 atbothsizes, second52/53 atbothsizes, third53/53 at1080 and52/53
at480 are retained. Final32px numeric header gives52/53 atbothsizes;
do not select the earlier better result as final-source evidence.
Chromium remains unchanged:52/52 at1080,46/52 at480. The native sample
has one additional actual-current-item phrase; denominators are explicit.
No O/e-to-zero substitution, threshold loosening or edited comparison image.

Raw pixels/OCR/hashes/glyphs and unedited side-by-side
[1080p](r2-board/contact-1080.png) /
[480p](r2-board/contact-480.png) contact sheets are in `r2-board`;
first/second/third OCR JSONs remain alongside it. The TCP receiver copies
the full1280x720RGB24 frame and independently hashes it; it is not Graph
H264 encoding. Actual call cap1 encoder host CPU requires60one-second
samples, average<=70%,p95<=85%; this is **not_run,n0**, not idle/startup CPU.
Local reconnect is the real worker's `Reconnect()` re-share event on a
persistent TCP carrier, not a forced TCP/API WebSocket disconnect or
Graph/SDK negotiation. Those actual network recovery timings remain n0.

The worker's stop-before-recap-send defect is fixed. The owner waits up
to2seconds for a received completion-frame submission, explicitly reports
timeout, then retains the submitted share for2seconds before deletion.
That is not proof a guest saw the recap. No new Domain rule, approval
exception, route, store, resource, role or permission was added.
Dense retro/large-roster mobile legibility remains outside the four-state
standup sample. Compact>5member20px coverage is below the published24px
standup font floor: not an accepted exception or global legibility pass.
Native meeting-derived data still is not saved.

G1 before mandatory verification: Direct3448/4262ms,n12, questions
3448/4253ms,n9, model10/12, talk-overs0. Native TLS check fails, **7/8**;
working-path actual approval/audit passes, revision81,n1 write.
After deployed-runtime verification **8/8** while allocated: Direct
3407/6497ms,n12, questions3590/4663ms,n9, model10/12, talk-overs0;
actual approved write/audit revision82,n1. All-turn p50/p95 changes
-1.19%/+52.44%; questions +4.12%/+9.64%. **G1 remains failed; the
worse tail is not accepted or retried to turn green.**
These separate single-window observations are not the prior interleaved
latency cohort and cannot establish a native-board causal effect.
G1 and inherited failed/not_run gates are not promoted by local board tests.

All-turn hops, p50/p95 milliseconds, n12 in each column for every hop:

| Hop | Before | After |
| --- | --- | --- |
| Total | 3448/4262 | 3407/6497 |
| Speech end to transcript | 0/197 | 0/193 |
| Analyser | 51/57 | 51/106 |
| Decision model | 200/264 | 254/288 |
| Orchestration | 1699/2835 | 1801/2273 |
| Voice Live first audio | 1185/3004 | 1330/5323 |

[Runtime/lifecycle evidence](r2-board-runtime.json) records the exact
deployed native13a842d DLL; API102/bridge10 images, identities,
configuration, secrets and native roles remain unchanged. Native HTTPS/
renderer1280x720/cap1/non-recording passed at12:49:15UTC, not Teams
acceptance. The single authorised allocation ended with confirmed
Deallocated at12:58:26UTC: approximately0.921hours, estimated existing
computeUSD0.3224-0.3500, not actual billing; new fixed resourcesUSD0/hour.
API/bridge stay running; native readiness is historical, not current.
Future real-meeting checks require separately authorised VM allocation.

| Gate | Current scope / inherited boundary |
| --- | --- |
| G1 | Failed M10 experience/one-second target; native acoustic n0; separate before/after verification is not paired causal evidence |
| G2 | Native identity/guest acoustic acceptance not_run,n0; routing tests are not real participants |
| G3 | Measured working-path approval/write/audit, before revision81 and after82,n1 each; Teams/Copilot live matrix n0 |
| G4 | Failed strict zero-day OCR; requirements(a)-(d) above replace raster identity; historical retro29/30 and guarded30/30 retained, real rehearsal n0 |
| G5 | Real Copilot positive/negative/streaming not_run,n0; completed consent/catalogue not reopened |
| G6 | Actual stored-link native joins not_run,0/10; HTTPS/renderer readiness is not join acceptance |
| G7 | Prior measured synthetic112/date48/calendar40 pass48/48 and40/40; real employee/CI n0, not rerun here |
| G8 | Failed full empty proof1/2; no full provision/teardown in this step |
| G9 | Prior3sessions/36turns/3audit chains retained; new real multi-team matrix not_run,n0 |
| G10 | Actual authorised corpus/two-user retrieval/citations/leakage not_run,n0; completed consent/adminOBO not reopened |
| G11 | Actual approved lead/billing/channel/meeting-UID/source-enforcement fixture not_run,n0; metadata/OBO is not content proof |

Allthreebuilds/format/lints and focused17native/13Api/16architecture checks
pass; latestreport-generation1/1 also passes. No full suites:
r2-reconcile owns them. Exact organiser/observer/CPU and temporary
environment-wide adapter-selection/restoration steps are in DEPLOY.md.

## Round 2 Direct latency (ADR 0044)

**G1 failed; candidate not promoted.** Each phase completed twelve sessions:
three interleaved windows, two serial same-cast sessions per mode/window,
alternating order, no overlapping evaluation, resets or failed-cell retries.
Before is unchanged `3ddd40b`, after is `abdd4ff` with
`Voice:OptimiseTurnPreparation=true`. Final deployed selection is false.
Talk-overs remain **0** in each configuration, both phases.

All-turn hops, **p50/p95 ms** (the column denominator applies to every hop):

| Hop | Model before, n70 | Model after, n71 | Rules before, n71 | Rules after, n71 |
|---|---|---|---|---|
| Total | 3595/5176 | 2959/4458 | 3316/4161 | 3211/4357 |
| Speech end to transcript | 0/200 | 0/193 | 0/193 | 0/201 |
| Analyser | 50/60 | 49/57 | 50/57 | 50/56 |
| Decision model | 260/353 | 263/403 | 0/0 | 0/0 |
| Orchestration | 1900/2496 | 860/2374 | 1899/2361 | 1837/2303 |
| Voice Live first audio | 1473/2509 | 1424/2291 | 1469/2430 | 1334/2162 |

Question-only hops, **p50/p95 ms**, Clarify/Unblocker:

| Hop | Model before, n53 | Model after, n54 | Rules before, n53 | Rules after, n53 |
|---|---|---|---|---|
| Total | 3742/5176 | 2973/4609 | 3462/4161 | 3347/4537 |
| Speech end to transcript | 0/204 | 0/198 | 0/205 | 0/201 |
| Analyser | 51/60 | 49/57 | 50/57 | 50/59 |
| Decision model | 262/353 | 263/445 | 0/0 | 0/0 |
| Orchestration | 1960/2626 | 895/2434 | 1938/2391 | 1897/2479 |
| Voice Live first audio | 1473/2388 | 1397/2291 | 1483/2430 | 1290/2162 |

After versus unchanged westus3 M10 guides, **5% p50 / 10% p95**:

| Subset | M10 p50/p95 ms, n | After delta p50/p95 | Verdict |
|---|---|---|---|
| Model, all turns | 2994/4081, 36 | -1.17%/+9.24% | Guides met |
| Model, questions | 3050/4081, 27 | -2.52%/+12.94% | Tail failed |
| Rules, all turns | 2828/3876, 36 | +13.54%/+12.41% | Both failed |
| Rules, questions | 2944/3876, 27 | +13.69%/+17.05% | Both failed |

Model before exceeded M10 all-turn guides by 20.07%/26.83%; Rules
17.26%/7.35%. The after improvement is not full experience acceptance:
Model questions improve 20.55%/10.95% relative to the immediate before,
but still fail the M10 tail guide. Rules question tail worsens 9.04%
relative to before. Absolute p50 <=1000 ms remains unmet in both modes.

Every window's all-turn **p50/p95 ms, n**:

| Window | Model before | Model after | Rules before | Rules after |
|---|---|---|---|---|
| 1 | 3680/5328, 24 | 3024/4126, 24 | 3319/4657, 23 | 3337/4096, 23 |
| 2 | 3481/4082, 22 | 2714/4401, 24 | 3381/3927, 24 | 3120/3814, 24 |
| 3 | 3558/4598, 24 | 2885/4785, 23 | 3264/3871, 24 | 3482/4555, 24 |

P50 spread before 5.72%/3.58%, after 11.42%/11.60%. All raw cells were
retained. Chronological cohorts cannot exclude ambient drift or isolate
the two optimisations. Complete nearest-rank evidence, including each
window's questions, is in `r2-latency-before-M11.json` and
`r2-latency-after-M11.json`. Zero simulated transcription is not acoustic
speech-to-text or native Teams acceptance.

True avoids an unused assessment only with authoritative comments and no
correction, and overlaps independent prompt/team reads. False retains the
original preparation. Floor timers, item grounding and approvals stay.
The measured immutable image remains ready on zavaw3 revision 102 with
false/HTTP 200, exact cohort restoration and verified flag-only update.
The first-audio timestamp repair remains enabled: it removes subsequent
persistence from that diagnostic hop, not from perceived total latency.
Per-turn accounting excess 111 ms p50 before becomes -1/0 ms p50/p95
after, n71 each; do not sum hop percentiles or claim causal storage savings.
No full suites, threshold/golden changes, new resource/cost/human gate,
native acceptance or other environment lifecycle. G2-G11 retain their
earlier verdicts below.
Mandatory final verification is **7/8**, not a full pass: API/bridge
health, authentication, bot 401, scripted standup, approver-authored write
and audit pass; write n1, revision 80, correlation `zsa-ac533acd5046`.
Optional Windows hosting fails `The Windows media VM is not running.`;
actual zavaw3 VM instance view is `PowerState/deallocated`, with no native
lifecycle change in this step. Native calls/roster/acoustic acceptance
remain n0/not_run. This separate verification is not pooled into either
latency cohort. Final three builds pass, .NET zero warnings/errors;
119 focused checks, format and TypeScript lints pass, no full suites.

## Round 2 correctness (ADRs0041-0043)

Frozen112synthetic goldens preserve all original72 and add40date cases,
eligible spoken dates48, calendar resolution/abstention40. Historical
G7 dates6/8 (75%), timeout1, missing binary/intent9/1 remain evidence.
First extended run39/48 (81.25%), calendar33/40 fails unchanged release
thresholds. General team-scoped revised-target/sprint instructions then
give48/48dates and40/40calendar results; intent/items/kinds111/112 each,
accepted binary138/142 (97.18%), intent106/106, errors0/missing0/0/
escapedids0. The latest synthetic release passes unchanged0.7/0.6
thresholds; real employee/CI/knowledge/Work IQ content remain unrun.

Whole-team opening/recap/announcement replay and roster-first audio have
targeted Domain49/49 and Api10/10 proof. The old louderguest1000/member500
fixture suppressed member audio; now it forwards member500 and zero guest
PCM. Native real Teams acoustic acceptance remains n=0. Retrospective
required circle-back survives style overrides; the complete pre-guard
cohort has29/30 real-model retros, spoken29/30/answered30/30.
Run15 had no agent transcript/first-audio timing between return and answer,
no talk-over; it remains failed with no session retry. Completion without
audio could silently hand off against a stale cast caption. A new pure
Domain guard retries the real response at most twice, then fails explicitly;
original latency baseline is retained. Separate guarded retros pass30/30
complete real-model sessions, spoken/answered30/30, no session retries.
Final compiled3ddd40b model evaluation repeats48/48 dates,40/40 calendar,
111/112 intent/items/kinds, errors/missing/escaped ids0, releasePASS.
It ran after both cohorts; mandatory after verification passed8/8 and
native readiness5/5 without overlapping model load.
API-only3ddd40b/ACRds18 is digest-pinned on zavaw3 revision90, HTTP200;
identity/configuration/environment/bridge-image parity pass and defaults
are unchanged. The first cohort stayed on e7c31fa/revision89 throughout.

Before zavaw3 mandatory8/8/native readiness5/5 pass; Direct3418/4559ms,
n10, questions3469/4559ms,n8, model8/10, zero talkovers,18transcriptpieces,
genuine approverrevision78/completeaudit. After: Direct3615/4453ms,n12,
questions3628/4453ms,n9, model10/12, talkovers0/transcriptpieces19,
real approverrevision79/completeaudit. P50 worsens+5.76% beyond5%;
p95 improves2.33%. These are different windows/populations, not paired
or causal evidence. G1 remains failed: the worse point is a defect, not
an accepted experience trade-off or promotion. G2-G6
and G8-G11 inherit their measured/failed/not_run boundaries below, not
fresh acceptance from this correction. Content-free current details:
`r2-quality-M11.json`. Full suites belong to r2-reconcile.

| Gate | Current verdict and boundary |
| --- | --- |
| G1 | Failed historical experience and current p50 point:3418/4559ms,n10 to3615/4453ms,n12,+5.76%/-2.33%; native n0; no causal/accepted-regression claim |
| G2 | Native attribution/guest acoustic acceptance not_run,n0; focused routing is not human proof |
| G3 | Measured portal subset: real approver revisions78/79, complete audit,n1 each window; mandatory8/8; live Teams/Copilot n0 |
| G4 | Failed historical exact board parity11/11; pre-guard retrospective29/30, separate guarded30/30; real rehearsal n0 |
| G5 | Copilot real positive/negative/streaming not_run,n0; completed consent/catalogue not reopened |
| G6 | Native stored-link joins not_run,0/10; readiness5/5 is not join acceptance |
| G7 | Measured final compiled synthetic112/date48/calendar40;48/48 and40/40 pass unchanged thresholds; live quality/CI n0 |
| G8 | Failed full empty proof1/2; no lifecycle operation or new provider claim here |
| G9 | New multi-team/human matrix not_run,n0; prior3sessions/36turns/3audit chains retained |
| G10 | Source-grounded questions/citations/negative-user/latency not_run,n0; consent complete, real corpus/fixtures missing |
| G11 | Work IQ content/privacy/latency not_run,n0; consent complete, approved billing/owner/channel/meeting fixtures missing |

## Round 2 per-item storage

ADR 0040 adds team-partitioned card/follow-up/activity items and removes
the film publication's session/history growth path. No Domain rule, public
API, model, gate threshold or adapter default changes.
The unchanged zavaw3 baseline passes mandatory8/8/native5/5, actual
Direct3449/3987ms p50/p95,n8; questions3449/3987ms,n6, zero talkovers.
Approver-authored revision76 has complete audit. Initial read-only export
has Sessions20, ApprovalRecords35 and collections5, with private content
kept untracked. Live 300-standup/5,400-record load, actual composed-query
RUs and after-deployment proof are recorded in `r2-storage-M11.json`.
The digest-pinned zavaw3 API passes read-only preservation: 21 sessions,
37 approval records, 4 raw legacy sources and 13 authoritative/reset
record copies; marker1 and zero growing arrays/unattributed activities.
The load has zero HTTP413, max8,672bytes/total19,262,100bytes and49,830
createRU in683.4913s, excluding cleanup. At1/100/300 standups, n10 each:
cards point/session/composed1.33/3.64/13.60RU; followups1.14/3.23/13.18;
activities1.00/3.29/13.26. Each is flat at all checkpoints, including
real publication metadata in composed reads. Full lists scale with output.
All5400 exact generated items are removed; independent exact-team count0,
and both temporary probe grants are absent. Mandatory afterverify8/8 and
native readiness5/5 pass: Direct3631/6166ms,n11; questions3712/6166ms,n8;
model10/11/transcriptpieces19/talkovers0, approverrevision77/completeaudit.
After total points worsen+5.28%/+54.65% versus3449/3987ms,n8, different
windows/populations, not causal storage attribution. G1 remains failed:
this is not accepted parity or a promotion trade-off. Worst turn6166ms
has analyser51/model206/orchestration3211/firstaudio2814; do not add
overlapping hops. Defaults stay unchanged; owning performance work must
investigate without threshold changes or whole-document rollback.
These scripted samples do not close historical G1/Teams acceptance failures.
Full suites are reserved for r2-reconcile.

## Current G8 fresh westus3 proof

Operator-selected fresh **zavag8/westus3** replaces the deleted former
eastus2 target (ADR0038). New successful full empty cycles1/2.
Prior404/409 failures remain historical evidence, not a support prerequisite
or an authorised target. Portal baseline consent/app roles and dedicated
media Calls.AccessMedia.All setup succeed automatically. Native and
real Teams acceptance remain separate. No protected deployment is mutated.

| Gate | Current verdict | Actual evidence |
| --- | --- | --- |
| G8 fresh westus3 greenfield | Failed1/2; closing work complete | Initial up206.1921s fails unused standalone realtime SKU before resources. Real managed Voice Live correction retains defaults; first full up1665.7626s/mandatoryverify8/8/407.4025s/native5/5 pass, Direct3417/3871ms,n10/questions3442/3871ms,n8, zero talkovers, approverrevision71/complete audit. First24resources/hosted1active and guarded purge1700.1703s/exactabsence/preserved13inputs pass. Second full empty up1192.4071s fails hosted creation with project404 despite ARM Succeeded/new identity/internalid; same-credential workingGET200. Seven bounded reads and supported hosted retry386.4755s remain404. Final no-state provision/deploy917.7072s fails404 despite actual RP upsert589.6757s and real builds; no empty-cycle credit or source-only fix established. Independent mandatory8/8/418.8114s/native5/5 pass,3338/3977ms,n12/revision73. Final native refresh260.3368s/ready5/5 and mandatory8/8/416.2082s pass, Direct3520/4592ms,n12/questions3742/4592ms,n9/modelreads10/12/humansegments19/talkovers0/revision75/completeaudit, not cycle credit. Only exact fresh VM deallocated68.8504s/PowerState-deallocated; all25 identities retained/API+bridge200/unchanged images/latest=ready. Automatic MDE.Windows comes from existing P2, not changed policy; actual base0.02/hour allocated/0 deallocated, disk+IP0.018150685/hour retained subtotal only. No support prerequisite/teardown bypass. Fresh cataloguePOST403 separate named human gate. Focused20/14/16/all3builds/.NET0warnings/errors pass; no full-suite reruns. See g8-proof-3-M11.json/ADR0038/0039/DEPLOY costs. |

Final Direct points versus first-cycle3417/3871ms are+3.01%/+18.63%,
different windows, not causal or paired acceptance. The worsened tail is
not an accepted trade-off; G1 remains failed and defaults remain Acs/Share/Direct.
G3's final genuine approver-authored comment is verify-79455612/revision75,
auditzsa-dc8089a89f16, one complete chain. Native readiness is not G2/G6/
RSC/guest acceptance; inherited failed/not_run gates remain unchanged.

## Film implementation checkpoint (27 November 2026)

Scope is only zavaw3/westus3. ADR0036 adds real authorised audit/latency
reads and participant identity presentation; ADR0037 records the separate
approved ADO reset and atomic application-publication boundary. Aggregate
source verification and actual deployment/live proof are complete.
No threshold, prompt/golden, Acs/Share/Direct or native non-recording change.

The unchanged harness baseline on source215fe44 is a real Simulated Room,
not Teams meeting acceptance: session81a1690b-b58d-410e-9a73-4c0fa9e4585f,
correlation564629bf03056c87cf14f4b57a12f537, total3419/4912ms p50/p95,n12;
questions3645/4912ms,n9; zero talk-overs, model10/12 and19 transcript pieces.
Hop intervals overlap and must not be added. The new counter excludes
uncalled model placeholders rather than fabricating samples.

After end, twelve own-session follow-ups are Sent and fourteen card outbox
records exist without invoking the manual send endpoint (finding1.20).
That proves automatic application/outbox behaviour, not Teams delivery.
Focused Application26/26, Domain3/3, API133/133 and portal2/2 pass; targeted
portal/bridge builds/typechecks/lints pass. Initial reset-focused29checks
pass. Real local Edge UI has no page errors, readable roster/guest names,
an empty counter with no numeric rows and actual API-backed audit session;
it is isolated local data, not a real approval or meeting.

The requested first .NET aggregate is1038/1039/0skips; only locked-mode
startup failed because a local journal read resolved an ADO credential.
The root is repaired without weakening identity/tests, and that unchanged
case plus3new durable-history cases pass:1042unique.NETcases have passing
evidence. Counts are Domain434,Application242,Infrastructure131,API190,
Architecture16,AgentHost9,Media20. Final solution7.74s/0warnings/errors;
both TS builds/typechecks/ESLint/Prettier pass, bridgeunit13/13,portal2/2.
One real Edge E2E aggregate passes12/12/0retries/0skips:
retro302.571s,standup369.451s,total673.170s. These are scripted, not Teams.
Existing hook17/17 passes after the new Bicep loop's BCP138 repair;
new configuration7cases/3hookparsers pass. Full C# format's only3new
line-ending failures and new history files pass focused repair/verification.
Goldens, models and gate thresholds are unchanged.

### Actual zavaw3 deployment and after measurements

Committed runtime339bb67 is deployed digest-pinned only to existing zavaw3,
API86/bridge10, both HTTP200. Actual existing ACR builds are API ds14 and
bridge ds13; local Docker daemon was unavailable. Official core validation
passes5/5, effective policy read includes8 inherited assignments, and existing
AcrPull/Cosmos collection/session/append-only approval roles are read back.
Only six owned demo reset environment keys are added; identities, secrets
metadata, configuration, resources, scale, probes and other environment
values match the immediate pre-deployment fingerprint. Added fixed cost
USD0/hour; no resource/role/policy/native/hosted/G8 lifecycle change.

Mandatory `infra\hooks\verify.ps1 -Runs 1` passes8/8, including native
readiness5/5 (not Teams acceptance). The unchanged cast harness finishes
in366s with12 timed turns/19 transcript pieces/zero talk-overs. Actual session
`8fc23213-7ec5-4954-a49a-98246050d180`, correlation
`d5870d3e2a682dfd06f82330c1e01fad`, is a Simulated Room run, not a Teams meeting.

| Measurement | Before p50/p95 ms | After p50/p95 ms | n before/after |
| --- | ---: | ---: | ---: |
| Total | 3419/4912 | 3140/4719 | 12/12 |
| Questions | 3645/4912 | 3957/4719 | 9/9 |
| Speech end to transcript | 0/259 | 0/205 | 12/12 |
| Grounding/analyser | 26/28 | 25/41 | 12/12 |
| Orchestration | 1496/2713 | 1732/2402 | 12/12 |
| Voice Live first audio | 1640/2417 | 1488/2877 | 12/12 |

These are independent single-run point estimates, not a formal paired gate
or a sub-second pass. Total improves279/193ms, but question median worsens
312ms; do not promote an adapter or change a threshold from these samples.
The product counter's six actual rows match every real harness sample.
Its real-model row is142/223ms,n10; legacy harness143/223ms,n12 includes
two rules placeholders and is not the same population. No browser-send
sample exists in this headless run, so no such row is fabricated.

All six automatically created own-session follow-ups are Sent after end;
eight actual outbox cards contain no manual verification-follow-up id.
No manual send endpoint is invoked. The separate manually proposed
verification follow-up is Applied and excluded from the automatic count.
This confirms finding1.20 application/outbox behaviour, not Teams delivery.
Its complete actual audit has Approved/Applied and item1/revision68; the
comment names **System Administrator**, the validated actor, and includes
`zsa-d5870d3e2a68`, authored by the actual Admin UPN. Anonymous audit/latency
requests independently return401. This authorised Admin's supplied team-b
query is ignored: both reads still resolve owning Payments, not team-b.
Negative-member/tenant isolation is covered by API/mediator tests; real
other-tenant/user fixture n0 is not manufactured.

### Actual guarded clean baseline

Before opt-in, all five entries are unmarked and reset refuses403 with no
registry mutation. Exact markers pass5/5; first operation
`86f3a14f-bc60-4b54-9540-51a27d24e88e` reviews29 seed keys/fields, then
uses the real Admin approval/apply/commit pipeline. Pending apply403,
premature commit409 and wrong operation team403 leave all ADO revisions
unchanged. All29 actual staged fields match:19 Demo Sprint/10 root backlog,
Sprint43 empty. Four reviewed connections,226 old follow-ups (214 open)
and20 sessions are logically hidden, leaving the active primary and
Daniel/Maya/Admin roster. Unknown real teams observed n0; no guessing.
Completed same-id replay keeps the next take and changes no ADO revisions.
Retained Approved/Applied records contain29 real revisions after cleanup,
with the actual System Administrator/UPN/tag comment. Atomicity is only
one application publication; external ADO remains recoverable, not ACID.

After capturing all after evidence, final reviewed operation
`67ad9b4c-2614-4af5-965b-d6b84e938a34` completes another approved29-item
baseline. Marker replay uses removal history and leaves all four cleaned
connections absent. The exact existing clean API revision86 is restarted
once to check durability, without image/config/native changes. Readback
still shows only the Active demo primary, Daniel/Maya/Admin roster and
zero sessions/follow-ups. All29 final fields match; completed replay changes
no ADO revision. Prior verification approval records and comment text are
byte-for-byte retained after cleanup/restart. API/bridge remain HTTP200.
Only the owned local API/bridge/Vite helpers are stopped and their exact
isolated data leaf removed; Azure remains running.

Inherited verdicts remain G1/G4/G7/G8failed, G3measured and
G2/G5/G6/G9/G10/G11not_run. The historical sections below are not new film
deployment or G8 cycle evidence.

## G8 second recovery attempt (27 November 2026)

**Current G8 failed/provider-blocked, newcycles0/2.** Initial purge
1641.7849s and exact empty readbacks pass. New fullup1205.4765s fails after
version1 creation30402ms: persistent HTTP404 `Project not found` on version,
agent and list routes, despite ARM Succeeded/fresh principal/internalId.
Controlled same-project cleanup removed the observed retained binding,
not the provider's entire project lifecycle problem. Thirteen focused
cleanup checks pass, including refusal of project404 as false agent absence.
Provider repair is required before another safe purge; independent native/
Direct verification and final VM-only deallocation are separate evidence.

Current unchanged calling-app PATCH/Calls.AccessMedia.All reconciliation
passes, n=1; historical403 is resolved for this operation. Controlled
data-plane cleanup of the retained owned hosted relay passes with404
readback, canary already absent. Pre-purge deleted account list[] and
projectSucceeded/old agent identity readbacks support a retained lifecycle
state cause: same-project recreation createsversion1 in30222ms and is
active43485ms, unchanged project identity and new instancec1aa55e6.
New guarded predown hook and13focused regression checks pass; existing
greenfield17checks and all3builds pass (.NET0warnings/errors).
Both new full empty up/verify cycles are pending, so G8 stays failed,
not a passing cleanup proxy. Final media VM deallocation is complete below.
ADR0035 and DEPLOY.md record scope/decision; older sections are historical.

Early privileged native recovery is now complete: actual certificate
registration/bootstrap and focused RequireReady5/5 pass. Baseline
verification7/8 in401.92s retained a native SSL check performed while
bootstrap was unfinished; subsequent focusednative5/5 recovers that check,
not a new full8/8baseline. Direct total3021/4168ms,n12,questions3136/4168ms,n9,
modelread10,humansegments19,talkovers0; realapproverrevision64 and complete
auditzsa-ace415470fde. Initial full purge passes1641.7849s; exact group/
account/vault absence and native/D4als_v7/Gen2/Direct/Acs/Share inputs read
back19:13:50Z. First NEW full up starts19:13:52Z from12be35e;
completed newcycles0/2.
[Content-free second-attempt evidence](g8-proof-2-M11.json) retains the
historical failure and controlled root-cause measurements.

Final independent recovery: native5/5 and mandatoryverify8/8 in376.6268s;
Direct total2862/4397ms,n12, questions3247/4397ms,n9, modelread10/12,
humansegments19/talkovers0, approverrevision66/auditzsa-67e38e91111a.
Baseline point deltas-5.26%/+5.49% satisfy existing5%/10% tolerances,
not paired/native/hosted acceptance; inherited G1 failures remain.
Final VMdeallocated19:51:52Z;25 resources retained/API+bridge200.
The final guarded down fails11.7053s at19:53:44Z before any deletion on
the same project404, proving live fail-closed handling. G8 newcycles0/2.
Known retained media disk/IPUSD0.018150685/hour plus foundations/usage;
computeUSD0.345/hour removed. F0nativebot fixedUSD0/hour.

Independent legal pages/package generation pass. Actual catalogue POST
20:00:28Z refuses403Forbidden for missing delegated catalogue scopes,
request47576c18-613e-4c3b-bb4a-8124f00f84d1, distinct from resolved
calling-app403. Teams administrator uploads only the generatedzavagf1.1.0
package/id654a0c74 per DEPLOY. No auth retry/CLI grant or zavaw3/mcm change.

## Reconciliation validation (27 November 2026)

One aggregate .NET run passes **968/968**, zero failures/skips: Domain424,
Application225, Infrastructure108, Api168, architecture14, AgentHost9 and
WindowsMediaBot20. Bridge unit13/13 and one sequential real E2E aggregate
12/12 pass: retrospective6/6 in310.03s, standup6/6 in387.26s, total698.74s.
No test retry or code/prompt/cast/assertion change. This is **993 unique
.NET/bridge checks** plus17/17 pure greenfield hook checks,1010 including
hooks. Expected negative hook fixtures are asserted refusals, not live
failures. Portal has no configured tests; build/lint is not a test pass.

All three builds, full C# formatting and both TypeScript typechecks,
ESLint/Prettier pass. Initial Debug compilation failed CS2012 on a locked
Infrastructure intermediate DLL during concurrent GateRunner compilation,
before any .NET tests ran. One isolated Release build with shared compilation
disabled passes35.18s, zero warnings/errors; no shared process was killed.
GateRunner's initial MSB3026 copy retry and the portal's existing606.42KB
chunk advisory are retained. No runtime change or redeployment.

Mandatory **zavaw3 verify8/8**, n=1, passes443.50s including compilation,
native hosting5/5, one genuine approver-authored item1/revision62 and complete
auditzsa-3bdc5aed233a, session3f38db03-353e-473f-ad06-72718b549bf8.
API imagegit-3d24f8e/revision85 and bridgegit-8859a7a/revision9 remain
Running/HTTP200; native VM running, no scoped restart. External governance's
prior8B-r7/8 failure/focused recovery remains historical, not erased.

| Hop | p50 / p95 ms | n |
| --- | --- | --- |
| Total | 3065 / 3933 | 12 |
| Transcript | 0 / 193 | 12 |
| Analyser | 25 / 29 | 12 |
| Decision | 147 / 177 | 12 |
| Orchestration | 1394 / 1750 | 12 |
| Voice first audio | 1577 / 2854 | 12 |

Questions3065/3651ms,n9; modelread10/12, humansegments19, talkovers0,
scripted standup368s. Versus preceding8B-r3319/3803ms,n12, point changes
-7.65%p50/+3.42%p95 are within the unchanged5%/10% regression tolerances.
Different windows and no runtime change do not prove causal/native/retrieval
parity. G1 stays failed on inherited measurements, G4 exact board and G7
dates/calibration failures remain; no new model evaluation. G8/G10/G11
are reconciled below, not passed by this checkpoint. Golden SHA256 matches
before/after; no thresholds, Domain rules, prompts or cast changed.
No new resource/grant/billing/governance policy or zavagf lifecycle operation;
fixed added costUSD0/hour, not an all-in consumption bill.
[Content-free aggregate evidence](reconcile-M11.json) records denominators,
runtime ids, failure/recovery and unchanged gate statuses.

## Current reconciled acceptance (27 November 2026)

This table supersedes prerequisite absence claims in historical sections;
it does not replace their measured failures or invent retrieval samples.

| Gate | Current result | Measured evidence and remaining boundary |
| --- | --- | --- |
| G8 final greenfield proof | Failed; provider-blocked | Previous1/2 proof/409/403 retained. Newcycles0/2: purge1641.7849s/empty readbacks pass; full up1205.4765s fails project404 afterversion1 creation30402ms. ARM Succeeded/newidentity; version/agent/list reads404. Guarded down11.7053s refuses before deletion. Independentverify8/8/376.63s/native5/5, Direct2862/4397ms,n12/revision66 are not cycle credit. VMdeallocated,25 resources retained/API+bridge200;13new/17existingchecks/all3builds pass. Exact provider action: DEPLOY/ADR0035. |
| G10 knowledge grounding | Not_run, n=0 | Consent/declaration reads n=1 each and genuine administrator Graph OBO/identity reads n=1 each pass; 5.362 s probe is not retrieval latency. Five teams have zero knowledge bases/stored memberships. Approved corpus, restricted document and real positive/negative members are missing; retrieval/citations/leakage/latency all n=0. |
| G11 Work IQ signals | Not_run, n=0 | WorkIQAgent.Ask consent/declaration reads n=1 each; genuine administrator OBO/initialisations n=2 each; tools/list n=1, HTTP 200/12 tools. Complete discovery 9.352 s is not retrieval latency or billing approval. Approved Copilot Credits assignment, lead/channel/meeting UID/negative-user fixtures are missing; content/scoping/leakage/latency all n=0. |

Both redo probes used the existing Easy Auth credential only in memory.
Deployed managed-identity federation is unproved, even though the real
Work IQ metadata adapters are built and unregistered in API `git-3d24f8e`.
Completed zavaw3 consent and catalogue publication are not open human gates;
real user/organiser RSC, source, billing, Exchange RBAC and evaluation CI
actions remain in DEPLOY.md. Preserve Acs/Share/Direct, Simulated Room,
native non-recording, stable hosted4 and inherited G1/G4/G7 failures.

## Work IQ redo (8B-r, 27 November 2026)

Actual WorkIQAgent.Ask grant/declaration n1 each are verified; consent is
completed. Real administrator OBO n2 and MCP initialisation n2 pass;
tools/list n1 returns HTTP200/12tools/server1.0.744.0/MCP2025-03-26.
Complete metadata probe9.352s,n1 includes CLI/credential acquisition and
is **not retrieval latency**. Existing confidential credential is memory-only
in the spike, not proof of the unregistered MI-federated OBO implementation.
Live schema exposes channel URL and meeting UID/is_series constraints;
actual pre-retrieval enforcement remains untested with real sources.

Five actual teams are disabled and have no channel bindings; no approved
named lead/meeting UID/negative-user fixture is supplied. Billing readback
is not_run: ARM inventory is not a Microsoft365 spending-policy assignment,
and browser readback could not be completed. No billing, grant or policy change.
ADRs0027/0034 and [work-iq-redo-M11.json](work-iq-redo-M11.json) distinguish
metadata discovery, contract tests and live content acceptance.

| Gate/check | Result | Denominator |
| --- | --- | --- |
| G11 content, citations, leakage | Not_run | Channel/helper/meeting queries0 each; negative queries0 |
| G11 content latency and product goldens | Not_run | Retrieval turns0; real product goldens0 |
| Consent and discovery prerequisites | Measured, not G11 acceptance | Grant/declaration1 each; OBO2; init2; tools/list1 |
| Independent code regressions | Pass | Infra15, Application44, Domain17, architecture14:90/90, no skips |
| Greenfield declaration preservation | Pass, no live writes | One actual fixture, two merges, directory writes0 |
| Existing pure greenfield hook regressions | Pass | 17/17; no Azure/Graph mutation |
| Build/format/lint | Pass | Three builds, zero .NET warnings/errors; no full suites |

Metadata-only classes are unregistered; no content fallback, connection UI,
retention store or four integrations are claimed. All team flags stay off;
M9c remains unbuilt. Fixed added resource cost USD0/hour, content calls0.
Baseline/after scripted verification is reported separately below;
inherited G1/G4/G7/G8 failures and Acs/Share/Direct/native
non-recording/stable hosted4 remain unchanged.

Baseline mandatory verify passes8/8: scripted standup378s,n1, Direct
3260/4421ms,n12, question3584/4421ms,n9, talkovers0. Genuine
approver-authored item1/revision60 and complete auditzsa-a64d25c02f61,
session3ae69a53-4433-466c-a597-bdd4cbd64793. Native HTTPS/renderer
readiness is not live Teams acceptance; G11 content remains n0.

Committed API source3d24f8e is deployed only to zavaw3, LinuxACRds12
169.977s, ready revision85/health200. Actual identity, entire configuration
(including secret names), env, resources, probes and scale compare exactly.
Core validator5/5 passes after two bounded snapshot corrections; raw
what-if has1API resourceModify/25Ignore/0Create/0Delete.
The helper's5Modify/3Delete counts are **property lines**, not deleted
resources. The secret-omitting snapshot is never deployed; execution changes
only the image. Existing AcrPull remains; no provision/up/down/role change.

After full verify initially passes7/8 and exits1: only optional native hosting
fails, **"The Windows media VM is not running."** The API/bridge, scripted
standup, actual approver write and audit all pass. Standup366s,n1;
Direct3319/3803ms,n12 versus3260/4421,n12 gives+1.81%p50/-13.98%p95.
Questions3319/3727ms,n9; talkovers0, decision-model reads10/12.
Actual item1/revision61, auditzsa-caf173dba2d2,
session4580c7dc-c287-4b57-9403-aacade6000c7.

Activity readback proves an external principal deallocated the existing
zavaw3 VM at08:46:13Z, during the run, not the API image update:
callerda847d8c-ee71-44de-b462-6775e7d649a7,
appa1a9c5b6-7a4f-4288-89ab-6805873f65d1, resolved by app-id readback
to **MCAPSGovernance-AutomationApp**. No resource-group DevTestLab schedule
or Automation account was found; the application's specific shutdown policy
was not investigated or changed.

One scoped restart succeeds. Focused `verify-media.ps1 -RequireReady`
passes5/5 checks, exit0,n1: Standard_D4s_v5 running, correct public DNS,
trusted HTTPS/no recording/cap1, actual1280x720 startup renderer and
unauthenticated API401. The initial full after run remains7/8, exit1;
the failed eighth check is recovered by this focused verification, not an
invented second full8/8 run. API revision85 and existing bridge remain running.
Native Teams acceptance and G11 content samples remain n0.

| Hop | Before p50 / p95 ms | After p50 / p95 ms | n per run |
| --- | --- | --- | --- |
| Total | 3260 / 4421 | 3319 / 3803 | 12 |
| Transcript | 0 / 208 | 0 / 289 | 12 |
| Analyser | 25 / 27 | 26 / 40 | 12 |
| Decision | 151 / 293 | 152 / 251 | 12 |
| Orchestration | 1587 / 2413 | 1541 / 1821 | 12 |
| Voice first audio | 1579 / 2480 | 1480 / 2606 | 12 |

## Foundry IQ redo (8A-r, 27 November 2026)

Actual grant/declaration reads n=1 each verify Graph delegated
Files.Read.All/Sites.Read.All on the zavaw3 portal app. Consent is complete.
Current registry reads find five teams, zero configured knowledge bases and
zero stored memberships; Search inventory n=1 finds zero services.
The actual administrator has a portal-audience caller assertion and a
Copilot licence, but no approved corpus or positive/negative fixture exists.
ADR0033 and [knowledge-redo-M11.json](knowledge-redo-M11.json) preserve evidence.
Genuine administrator portal-to-Graph OBO succeeds n1; matching Graph `/me`
identity read n1. Total bounded probe5.362s is not knowledge retrieval latency.
It uses the existing confidential-client credential in memory, not a shipped
secret-based adapter or deployed managed-identity federation proof.
The inherited hook preserves all actual declarations idempotently on n1 live
fixture/two merge applications/no live writes.

| Gate/check | Redo result | Denominator |
| --- | --- | --- |
| G10 retrieval/correct citations | Not_run | Real spike questions0/10; golden questions0/40 per knowledge base |
| G10 uncited answers/leakage | Not_run, not zero rates | Knowledge answers n0; denied-user queries n0 |
| G10 retrieval latency | Not_run | Knowledge-MCP calls n0 |
| Caller-OBO prerequisite | Measured, not G10 acceptance | Token exchange n1; same-caller Graph identity metadata n1 |
| Build regression | Pass | All three builds; .NET0warnings/errors; no full suites |

KNOWLEDGE-FIXTURE remains a real owner/user gate in DEPLOY.md. No new runtime,
source, resource, grant or fixed cost; no gratuitous redeployment.
Knowledge stays off live voice; Acs/Share/Direct, native non-recording,
stable hosted4 and inherited G1/G4/G7/G8 failures remain unchanged.

Mandatory existing-zavaw3 verify passes **8/8**, one run, scripted standup363s.
Actual approval author and complete audit match the caller, item1/revision59,
sessiond3cbef01-2b6d-4fe0-a239-62cea13e854a/tagzsa-ab6774e90361.
Harness source label655a6bb is not deployed imagegit-8859a7a/revision84.

| Hop | p50 / p95 ms | n |
| --- | --- | --- |
| Total | 2969 / 4875 | 12 |
| Transcript | 0 / 188 | 12 |
| Analyser | 25 / 26 | 12 |
| Decision | 152 / 335 | 12 |
| Orchestration | 1515 / 2747 | 12 |
| Voice first audio | 1289 / 2991 | 12 |

Questions3167/4875ms,n9; modelread10/12; talkovers0,n1run;
human transcript pieces19. Versus preceding documented zavaw3
3262/5307ms,n12, current point estimates are -8.98%/-8.14%.
Unchanged runtime/different windows are not paired knowledge-path proof.
No before/after knowledge samples exist; inherited G1 failures remain failed.
Optional native HTTPS/renderer/capability readiness passes, but organiser-RSC,
native Teams joins/attribution/board/barge-in remain not_run. No full suites.

## G8 recovery attempt 1 (26 November 2026 after20:00PT)

That retired attempt used the former eastus2 target; the operator has
since moved G8 to fresh zavag8/westus3, the proven hosted region.
zavaw3/mcm are not modified. Actual Global
Administrator readback, unchanged application/AllPrincipals consent
PATCH/readback n1 each, portal reconciliation and dedicated native
Calls.AccessMedia.All consent pass. Old group13resources.
Cheapest unrestricted compatible catalogue candidate: Standard_D4als_v7,
4available vCPUs,8GB,x64,Gen2-only,Windows consumption USD0.345/hour.
Family and regional quota used0/limit100; no quota request.
Gen2/purge parameters and native/permission/RBAC hook defects are addressed
in ADR0031; protected defaults remain unchanged for existing environments.
Focused hook regressions16/16 and all three builds pass, .NET0warnings/errors.
No full suites rerun. Both full empty up/verify cycles remain pending,
not passed at this checkpoint. Exact durations/failures will be appended.

Corrected preflight04:07:14Z to04:10:37Z: **202.8385s,exit0,n1**.
Preview27s, package<1s, official schema/Gen2 image/full C# format pass.
Initial old-group `down --purge` started04:13:08.8429494Z and is running;
20:22PT read found only deleting Cosmos/Container Apps environment.
Completed final up/verify cycles **0/2**. No new Azure resource yet.
Initial purge subsequently passed at04:40:11.4755627Z, **1622.6326s**
(27m02.63s), including the exact old resource group and Foundry purge.
The first up starts only after empty-group readback.
Public checkpoint is [g8-recovery-M11.json](g8-recovery-M11.json).
Known selected VM+E10disk+staticIPv4 estimateUSD0.363150685/hour,
before usage-based storage/vault/operations/egress; actual disk is still
unverified. Basic ACRUSD0.1666/day. Do not present these as an all-in bill.

First empty-up iteration started04:41:08.8381940Z from88d79a9 and created
target resources, but media vault creation failed BadRequest:
`The property "enablePurgeProtection" cannot be set to false. Enabling the
purge protection for a vault is an irreversible action.`
No matching deleted vault exists. ADR0031 records the correction: omit
that property for the explicitly disposable vault rather than emitting
false; defaults still emit true. Bicep and16focused checks pass.
This iteration is not a passed cycle; its partial footprint must be purged
before retrying a full empty up. Final duration is recorded when it exits.

Iteration exited04:49:21.3802308Z,**492.5420s,exit1,n1**;17target resources
were created. Actual D4als_v7 allocation and127GB StandardSSD_LRS/V2 disk
are Succeeded. Known VM+E10+IPv4 tariffUSD0.363150685/hour is now tied to
that readback, not an assumed disk. AZD's generic soft-deleted-resource
diagnostic was misleading; the actual API error and omission fix above win.

Failed-footprint purge passed04:51:57.1146390Z to05:09:02.1228983Z,
**1025.0083s (17m05.01s),exit0,n1**. Exact group absence readback false;
corrected empty preview passes29s. First empty-up iteration2 started
05:09:56.5199151Z from35812cd. Both completed verified cycles remain0/2.
The corrected vault now reaches Succeeded: actual readback has omitted
purge protection=null, softDelete=true, retention7days, EntraRBAC=true.
That resolves the observed BadRequest without modifying an existing vault.

At05:40Z both private-image apps are Succeeded with ready revisions
api--azd-1795757354/bridge--azd-1795757372 and image tag
azd-deploy-1795757159. Actual target child-scope ARM role assignments13,
including two registry-scoped AcrPull assignments; no unrelated role added.
The automatically issued media certificate is enabled and expires
2027-02-25T04:36:54Z. Native postdeploy bootstrap remains running; these are
provisioning observations, not yet a passed up or mandatory verification.

First corrected empty up **passed1828.7691s (30m28.77s),exit0,n1**,
05:09:56.5199151Z to05:40:25.2889925Z. Mandatory verify started05:40:51Z;
native trusted HTTPS/no-recording/cap1, real1280x720renderer and protected
401 checks pass. The standup/approved-write/audit portion is still running.
Completed verified cycles remain0/2 until that runner exits.

One authorised new-zavagf catalogue POST returned403 Forbidden:
`Missing scope permissions on the request. API requires one of
'AppCatalog.Submit, AppCatalog.ReadWrite.All, Directory.ReadWrite.All'.`
Requestf5606812-a404-4556-9256-78921efeb3a5,05:41:36Z. No authentication
retry or second equivalent upload attempt. Core Entra hooks succeeded.
This OAuth catalogue gate belongs to the new zavagf packages, not the
operator-completed zavaw3 uploads; exact administrator action is in DEPLOY.md.

First verification iteration exited1 after395.0662s: the standup completed
358s/12timed turns, but the conductor wrapper incorrectly placed
operation.json beside GateRunner result JSON. SummaryWriter deserialised
that metadata as a run and threw NullReferenceException atline27; approval
and audit checks were consequently skipped/failed. This is an invocation
layout defect, not a shipped runtime failure. The ignored wrapper now puts
GateOutput in a dedicated `runs` child directory; original evidence is
retained and the complete verify reran at05:47:54Z.
The preserved incomplete-iteration latency is3070/6599ms p50/p95,n12,
talkovers0,humansegments19; versus inherited Direct3262/5307ms,n12, the
p95 point estimate still fails the10% tolerance. G1 is not promoted.
Actual native task readback: SYSTEM,Running,AtStartup=true, executable
1.0.0+bef4d5b,last result267009 (running). No reboot or real Teams join claimed.

First complete verification **passes8/8**,05:47:54.0723372Z to
05:53:38.9021640Z,**344.8298s,exit0,n1**. Actual positive approved comment
verify-606d907a on item1 is authored by the signed-in approver; audit
zsa-6e033b0292c9 binds objectaeaec64b-d720-4996-9022-02fa0dcf043d to
revision55,session0dfba242-d1a3-4d73-ae8e-f54681252b90. No approval bypass.
Complete-run latency3251/3682ms p50/p95,n9,questionsn6,model-read8/9,
talkovers0,humansegments15; the different denominator and inherited failed
points remain explicit, not formal/native G1 acceptance.
First full footprint inventory25ARMresources; model/data-plane/Entra objects
are additional logical objects, priced by the existing consumption ledger,
not invented fixed charges. **Completed cycles1/2**; intervening authorised
purge has started before the second empty up.

Intervening purge **passes1639.2013s (27m19.20s),exit0,n1**,
05:54:02.8015505Z to06:21:22.0028777Z. Both the media vault and Foundry
account were purged. Exact group exists=false and matching deleted-vault/
Foundry lists[] prove the second start is empty. All three builds pass again,
.NET0warnings/errors32.03s;16focused checks and full C# format pass. No full
suites. The second full empty up/verify is next, not yet counted as complete.

Second iteration started06:23:09.5200057Z from8c8ade9, but actual submitted
native opt-in is false. Down erased MEDIA_HOST_ENABLED because main.bicep
also emitted that same configuration name as an output. Native resources
are omitted; **this reduced deployment does not count as cycle2**.
ADR0031 records the input-only correction and compiled cleanup-contract
regression17/17; all three builds pass, .NET0warnings/errors46.73s.
The invalid iteration must finish and be purged before restoring the
documented true input and restarting empty. The conductor now refuses
Up/Verify with missing/false native opt-in; no smaller-footprint false pass.

The invalid iteration ended06:40:26.2085805Z,**1036.6886s,exit1,n1**,
with14ARMresources. Image/app deployment succeeded, but hosted version
creation returned409: `The project workspace identity changed during
version creation. Read the current agent and retry.`
Request279ff8f7e9fdc6c39b993d57de16d99f. One current-agent GET200 retained
the first cycle's instance principal. Invalid-footprint purge started
06:42:11.3489783Z. ADR0032 records the exact-conflict recovery, capped at
two read-before-create retries; authentication and other errors are not
retried. Focused recovery tests6/6 and all three builds pass, solution
.NET0warnings/errors21.42s; isolated tool builds with its existing NU1603
preview dependency-resolution warning, without an SDK upgrade. Formatting
verification follows targeted line-ending repair; completed cycles remain1/2.

Invalid-footprint purge subsequently **passes1742.0244s (29m02.02s)**,
06:42:11.3489783Z to07:11:13.3733913Z,exit0,n1. Exact group=false and
matching deleted-vault/Foundry lists[] read back. All13 documented inputs,
including native=true, were restored/read after complete cleanup. Guarded
full second empty up started07:15:07.5243294Z from pushebfc085; mandatory
verification remains pending, completed cycles1/2. Formatting passes.
At07:22Z actual ARM deploymentzavagf-1795763991 submits native=true and
the real second media vault is Succeeded, protection omitted, softDelete/
EntraRBAC=true, retention7days. This is full provisioning, not native SKIP.

**Current G8 outcome: human-blocked, goal failed, 1/2 complete cycles.**
Full second empty up ended07:35:37.0795566Z after1229.5552272s,exit1,n1.
All three hosted creation calls returned the exact workspace409 despite
two successful current-agent reads; final request
f5e2882b465eff0ce347b4f56906cecc. No further equivalent retry.
Actual D4als_v7/127GB StandardSSD_LRS/V2/vault/private API/bridge images
provisioned, target roles11 including AcrPull2, footprint24resources.
Retained hosted version1/first image/instance principal differs from the
recreated project's SystemAssigned principal; root cause is unproven.
No speculative cleanup or SDK/identity change was made.

Independent media reconciliation failed7.9183946s,exit1,n1, before native
certificate/bootstrap. Exact403 Authorization_RequestDenied:
`Insufficient privileges to complete the operation.`
Date2026-11-27T07:40:44; request/client-request
07d95ae3-fd0a-4479-9442-9e7d14dd3abf. DEPLOY.md quotes the complete
error and administrator/support actions. No authentication retry or role
activation. Current native VM is unbootstrapped, unlike first-cycle
TLS/task/renderer readiness; known VM/disk/IPUSD0.363150685/hour remains
allocated plus variable charges for authorised continuation.
Independent public-pages and messaging-package hooks passed,exit0,n1
each,4.1405256s total (07:44:58.8972806Z to07:45:03.0378062Z).
Catalogue upload remains a named OAuth gate; no new auth attempt.

Final independent mandatory verify **passes8/8 in361.4580309s**,exit0,n1,
07:46:27.3643022Z to07:52:28.8223331Z, source7501b98. It explicitly
prints `MEDIA-TLS: native readiness NOT verified`; optional VM/DNS success
is not native bootstrapping, a live acceptance sample or cycle2 credit.
Actual session17190e28-c4cc-409c-bb6a-a87e23c175f1, item1revision58,
audit zsa-1e117c8f2430, approver objectaeaec64b-d720-4996-9022-02fa0dcf043d
and actual comment authoradmin@MngEnvMCAP763514.onmicrosoft.com verified.

| Hop | Final p50/p95 ms | n |
|---|---:|---:|
| Total speech end to first audio | 2821/4189 | 10 |
| Transcript | 0/95 | 10 |
| Analyser | 29/140 | 10 |
| Decision | 162/296 | 10 |
| Orchestration | 1447/1772 | 10 |
| Voice first audio | 1064/2248 | 10 |

Questions2836/4189ms,n7; modelread9/10; humansegments15; talkovers0,n1run.
First complete3251/3682ms,n9 to final2821/4189ms,n10 is p50-13.23%,
**p95+13.77%, fails10% tail tolerance**. Different time windows and
unchanged hot-path code are not causal/paired parity; G1 remains failed.
Inherited zavaw3 baseline3262/5307ms,n12 and earlier failed point estimates
are retained. Completed full greenfield cycles stay1/2.
Final required solution/portal/bridge builds all pass,59.5560s total,
07:54:32.6265882Z to07:55:32.1825998Z; .NET41.61s,0warnings/errors.
Existing portal606.42KB advisory and isolated preview NU1603 remain.
No full suites rerun. Final read-only exact-group inventory confirms24 ARM
resources; no resource, policy, role or protected-environment mutation.

| Gate | Current status | Denominator and decisive evidence |
|---|---|---|
| G8 full greenfield | Human-blocked; failed goal | 1/2 complete cycles; persistent409 plus actual privileged403 |
| G1 Direct latency | Failed point estimate; historical failures retained | First-to-final p95+13.77%,n9/10; native/paired samples n0 |
| Native G6/live G1/board | Not_run | New native meeting samples n0; allocated VM is not bootstrapped |

The operator completed zavaw3 Graph retrieval and WorkIQAgent.Ask delegated
consents and both catalogue uploads. Those administrator gates are closed;
real fixture/billing/Exchange/CI/user/organiserRSC gates remain.
G5/G6/G10/G11 still not_run,n0; old absence/refusal entries below are historical.

## Final validation (26 November 2026)

The final checkpoint runs the configured suites once, aggregated, without
changing goldens, thresholds, Domain rules, prompts or adapters. Gate failures
remain failures even when build checks pass. ADR 0030 records this boundary.

| Gate | Final status | Measurement and denominator |
| --- | --- | --- |
| G1 latency | Failed; formal/native acceptance not_run | Latest Direct 3262/5307 ms p50/p95, n12; versus preceding 3398/4707 ms n12, p50 -4.00%, p95 +12.75% (10% tolerance). Historical p50 +6.19% remains failed; native n0 |
| G2 identity/attribution | Native not_run; portal identity measured | Exact approver object id and ADO author n1; native speaker/overlap n0 |
| G3 audit/author | Measured portal subset | Final verify 8/8; actual positive approval/write/audit n1, revision53 on item1, tag zsa-35420fdf8067. New negative/Teams/Copilot samples n0 |
| G4 parity/rehearsal | Failed exact board parity; configured suites pass after focused retry | .NET947/947, bridge unit13/13, standup6/6 and retrospective6/6 on unchanged focused retry. Initial real E2E11/12 retained; exact board identity still differs11/11; real Teams/Copilot rehearsal n0 |
| G5 Copilot | Not_run | Consenting/permission-negative/streaming live turns n0; local tests are not channel proof |
| G6 native join | Not_run | Trusted HTTPS, running VM, no-recording/cap1, actual1280x720renderer and unauthenticated401 measured; stored-link joins0/10 |
| G7 trace/evaluation | Failed release gate | Real synthetic n72: intent/items98.6%, kinds94.4%, dates75%n8; one timeout, five fallbacks, missing binary/intent probabilities9/1. Trace/span metadata12/12; live quality/modelCI n0 |
| G8 final greenfield | Failed prerequisite; unchanged | D4s_v5 NotAvailableForSubscription in eastus2, quota0/100 used; privileged deployer authority absent. Both final up/verify cycles n0; no G8 operation here |
| G9 multi-team | Not_run in final checkpoint | New concurrency/second-org/human matrix samples n0; historical three sessions/36turns/three chains retained |
| G10 knowledge | Not_run, unbuilt | Retrieval/citation/permission/latency n0; exact consent/corpus/two-user gates in DEPLOY.md |
| G11 Work IQ | Not_run, unbuilt | Owner-OBO/source/privacy/latency n0; exact consent/billing/source gates in DEPLOY.md |

### Aggregate suites and checks

One `dotnet test ZavaScrum.slnx -c Release --no-build --no-restore` invocation
passes **947/947**, failed0/skipped0. All seven retained TRX files were
independently summed. No full .NET suite was rerun.

| Suite | Final passed / total |
| --- | ---: |
| Domain | 424 / 424 |
| Application | 225 / 225 |
| Infrastructure | 93 / 93 |
| Api | 168 / 168 |
| Architecture | 14 / 14 |
| AgentHost | 3 / 3 |
| Windows MediaBot | 20 / 20 |
| Bridge unit | 13 / 13 |
| Bridge standup E2E | 6 / 6, 371.16s |
| Bridge retrospective E2E, initial | 5 / 6, 351.44s |
| Bridge retrospective E2E, focused retry | 6 / 6, 267.29s |
| Portal | 0 configured tests; no runner or test script |

The initial real E2E aggregate has11passes/1failure/0cancelled/0skipped in
723.75s. Its retrospective records step-away and circle-back, but Voice Live
says "Thank you, noted. I'll hand the floor back to the facilitator" instead
of the requested question. The unchanged cast consequently never delivers
Daniel's correction. The actual team-scoped circle-back prompt reads back as
`Default` with the correct question; no deterministic interpretation defect
is established. One focused unchanged retrospective retry passes6/6 in
267.29s (runner268.17s), failed0/cancelled0/skipped0. No code, prompt,
cast or assertion change was made; the initial deviation remains a reliability
risk, not a fixed deterministic defect. No second retry or passing-suite rerun.
All **972 configured unique checks** now have passing evidence:947.NET plus
25bridge. The retry executes six existing cases, not six new tests.

All three builds, both TypeScript typechecks/ESLint/Prettier and full C#
format verification pass. Release solution build27.67s, zero warnings/errors;
portal retains its existing606.42KB chunk advisory. Retained raw test,
verification and model output belongs to the ignored run log, not the repo.
No runtime deployment, resource configuration, role, quota or policy change;
no resource added (fixed USD0/hour). Local E2E uses isolated Json data and
attached API/bridge helpers, not deployed data or approval authority.
Both helpers are stopped, ports5089/5099 released and the exact temporary
Json directory/launcher removed. Public content-free counters/provenance are
in [final-validation-M11.json](final-validation-M11.json).

### Final deployed harness

Explicit `azd exec -e zavaw3` runs the existing `verify.ps1 -Runs 1` and retains
its GateRunner output. All eight mandatory checks pass, including actual
approver-authored `verify-49f548e2`, revision53 on item1, and the complete
`zsa-35420fdf8067` audit chain. Session
`aab034b6-ab06-47b9-939f-58c2e45b4e62`, trace
`35420fdf80672ff45b53aab3d18c3c4d`; all12turns have trace/span metadata.
One scripted Direct run takes380s,19transcript pieces, zero talk-overs;
questions p50/p953330/5307ms,n9; decision model10/12turns.

| Hop | p50 ms | p95 ms | n |
| --- | ---: | ---: | ---: |
| Total | 3262 | 5307 | 12 |
| Speech end to transcript | 0 | 205 | 12 |
| Analyser | 26 | 27 | 12 |
| Decision model | 141 | 166 | 12 |
| Orchestration | 1507 | 2062 | 12 |
| Voice Live first audio | 1350 | 3720 | 12 |

Versus the preceding step9after3398/4707ms,n12, latestp50-4.00% but
p95+12.75% fails the unchanged10% tail tolerance. Versus step9before
3200/5600ms,n10, latest+1.94%/-5.23%; neither comparison erases any
historical failure or establishes causality. One scripted run is not formal
G1's model matrix, native latency, human attribution or rehearsal.
The printed Teams checklist is unchecked historical ACS guidance, not proof.

The final real G7 gate exits1:72synthetic cases, dates75% eligible n8,
one B01 timeout2520ms, five rules fallbacks, escaped ids0, rejected
candidates0/35 and three outside-id challenges. Binary threshold0.7:
precision94.4%n71,639probabilities, missing9, Brier0.0302/ECE0.0756.
Intent threshold0.6:precision98.5%n67,71probabilities, missing1,
Brier0.0405/ECE0.1079. Golden before/after SHA256 is unchanged:
`e1c580be02de6629818a22f597b2b1c721eae3efc87b397ed52b055812c8ae37`,
the historical semantic-LF hash. No retry discards this failure.

## Final documentation checkpoint (conductor 10, 26 November 2026)

This is the final **measured status**, not an all-green release claim.
Historical stage results below remain evidence, not current native/Copilot
proof. The final validation above supersedes only the pending test checkpoint.

| Gate | Final status | Measurement and denominator |
| --- | --- | --- |
| G1 latency | Failed; formal/native acceptance open | Latest Direct p50 3200 -> 3398 ms (+6.19%, tolerance5%), n10/12; p95 5600 -> 4707 ms. Earlier 4A held relay point estimates, not confidence bounds; no native samples |
| G2 identity/attribution | Identity checks measured; native not_run | Verified portal actor/revision n1; native speaker/human overlap n0. Synthetic tagged bytes are not attribution |
| G3 audit/author | Measured portal subset | Actual session/proposal/approved/applied/revision52 chain n1; separate unapproved403/refusal n1. Live Teams/Copilot approval n0 |
| G4 parity/rehearsal | Failed exact board parity; final rehearsal open | Native/Chromium exact identity differs11/11; prior full checkpoint849.NET+24bridge pass. Final Teams/Copilot rehearsal n0 |
| G5 Copilot | Not_run | Five skills/package1.1.0 implemented and local checks62/62; live consenting/negative/streaming turns n0 |
| G6 native join | Not_run | Trusted TLS/SYSTEM reboot readiness measured; actual stored-link unattended joins0/10 |
| G7 trace/evaluation | Failed release gate | API/bridge workbook211hop samples/433team-tagged records, prohibited keys0; model dates75%n8, overall goldensn72. Hosted5 completed paired samples0, modelCI/livequality n0 |
| G8 final greenfield | Failed prerequisite; proof not_run | One preflight231.30s/exit1, native-capacity failure; existing zavagf group13resources. Both final up/verify cycles n0; no teardown |
| G9 multi-team | Historical partial measurement; full matrix open | Three concurrent scripted sessions completed,36turns,3audit chains; ten-team/second-org/human matrix unrun |
| G10 knowledge | Not_run, unbuilt | Retrieval/citation/permission/latency n0; consent/corpus/two-user fixture outstanding |
| G11 Work IQ | Not_run, unbuilt | Owner-OBO/source/privacy/latency n0; consent/billing/source fixtures outstanding |

### Latency chronology

Nearest-rank total p50/p95; scripted cast is not real speech transcription.
Different regions/capacities/windows are not causal comparisons. No failed
sample is removed by a later better run.

| Baseline/stage | Total p50/p95 ms | Samples | Verdict/boundary |
| --- | ---: | --- | --- |
| M10 local decision/rules | 3827/4907;3116/3905 | 35turns each,3runs | Local baseline only |
| M10 deployed eastus2 decision/rules | 2994/4081;2828/3876 | 36turns each,3runs | Deployed baseline |
| 3 identity | 3071/4755 | 32turns,3runs | Measured, not native |
| 3A concurrency | 3400/4919 | 36turns,3concurrent sessions | Three sessions, not ten |
| 3B realtime/silence | 2.1rules3301;mini3342 p50 | 18standups/model quality review | Mini rejected; preserve2.1/800ms. About25% window drift |
| 5A delegated writes | 3806/4626 | 32turns,3runs | Tolerances not established; author proof separate |
| 4 initial hosted/model | 5679p95 vs4720direct | 35-36turns/cell | Failed+20%p95 |
| 4A larger hosted/model | 3239/4504 vs3197/4269direct | 201-211turns/cell,6rounds | Point estimates+1.3%/+5.5%; confidence bounds do not establish tolerances |
| 6B fallback before/after | 3419/4435 ->3311/5115 | 11turns each | Failed+15.3%p95 |
| 7 fallback before/after | 3230/3958 ->3338/5508 | 12turns each | Failed+39.16%p95 |
| 8 initial/final fallback | 3301/7343;3304/4503 vs3272/4379before | 12turns/run | Initial+67.69%p95 failed; final+0.98%/+2.83% point estimates held |
| 8A/8B | Not_run | n0 | No runtime/integration change |
| 9 fallback before/after | 3200/5600 ->3398/4707 | 10/12turns | Failed+6.19%p50; improvedp95 does not erase it |
| 10 docs/G8 | Not_run | n0 new turns/cycles | No runtime deployment or repeated latency proxy |

### Final G8 attempt

The historical target was `zavagf`/`eastus2`; it is operator-deleted and
never reused. Current G8 is fresh `zavag8`/`westus3`, subscription
`4b0dd31f-5379-4acc-8dcd-60f2929d2513`; the existing resource group
`rg-zava-scrum-zavagf` contains13resources. One current full preflight ran
03:04:32.2709665Z to03:08:23.5667972Z on27November (231.2965s):

```text
FAIL quota: Windows VM Standard_D4s_v5
Not enough  vCPU quota in eastus2
1 check(s) failed. Nothing was provisioned.
```

Model quota: chat1300/2000free need100; realtime10/10free need10
(own10addedback); decision4300/4500free need100. Azure resource/RBAC and
Azure DevOps administrator checks pass. Graph's delegated-scope preflight
passes, but the actual current direct directory roles are only Agent Registry
Administrator, Agent ID Developer, Agent ID Administrator and Global Reader.
The time-limited Global Administrator authorisation ended14:27PT; there is
no current application/privileged-consent administrator proof.
No Entra mutation, role activation or auth retry was made.

One explicit `list-skus --all` diagnostic confirms Standard_D4s_v5
`NotAvailableForSubscription` in eastus2 (location plus zones1/2/3).
Actual quota is used0/limit100 for both standardDSv5Family and total cores:
the failed preflight's empty-family/quota wording is incorrect. The failure
is SKU availability, not a reason to request quota. `g8-M11.json` freezes
these public metadata results and zero completed deployment cycles.

| Required cycle | Outcome | Timing/sample |
| --- | --- | --- |
| Initial teardown of existing old group | Not_run; cannot safely rebuild with failed prerequisites | n0 |
| First final-solution empty `azd up` + verify | Not_run | n0; preflight failure above, not a deployment |
| `azd down --purge` between verified runs | Not_run | n0 |
| Second final-solution empty `azd up` + verify | Not_run | n0 |

Exact recovery actions/owners are DEPLOY.md G8-DEPLOYER-AUTHORITY and
G8-MEDIA-CAPACITY; no quota/subscription/policy change is authorised.
Keep the old group and zavaw3 running; earlier smaller-runtime cycles below
do not prove this footprint. This step adds no resource, USD0/hour fixed cost.
The existing verify subset already prints PASS/FAIL and runs actual
GateRunner/portal-author/audit checks; formal G1-G11 reporting and film UI
remain out of this documentation-only subset.

## Content-free observability and evaluation (conductor 9, 2026-11-26)

G7 is **release-blocking and failed**, not a reason to discard working adapters.
The frozen72 authored synthetic goldens are not employee utterances or live
knowledge/Work IQ source evidence. Final measured report and both line-ending
hashes are in `docs/gates/decision-M11`.

| Check | Measured result | Samples |
| --- | --- | --- |
| Real Microsoft-Decision plus unchanged grounding | Intent/items98.6%,kinds95.8%; no model faults,4rulesfallbacks | n72 |
| Spoken dates | Failed75% against >=95% release policy; first spoken phrase is not necessarily the revised target | n8 eligible, not72 |
| Rules fallback | Intent95.8%,items97.2%,kinds55.6%,dates0%; no probabilities or comment capability invented | n72; datesn8 |
| Calibration0.7 | Accepted precision94.5%,Brier0.0298,ECE0.0750,missing0 | 648binary probabilities;73accepted |
| Calibration0.6 | Accepted intent precision98.5%,Brier0.0415,ECE0.1109,missing0 | 72intent probabilities;68accepted |
| Item guard | Zero escaped ids;0/36 rejected candidates. Adapter bounds candidates itself, so zero is not a universal adversarial guarantee | 3explicit outside-id challenge mentions |
| Foundry live quality/safety/groundedness | Not run: required message inputs conflict with content capture OFF; explicit rubric disabled, not an invalid scheduled pass | n0 |
| Knowledge and Work IQ quality | Not run, sources unbuilt; no invented citations/signals | n0 |
| Local privacy/trace/approval/architecture | Pass; actual normal exporter suppresses immutable content events; verified parent metadata never replaces explicit team ownership | privacy/native16,approval9,decision14,relay3,architecture14,bridgeHTTPtrace1 |
| Build/format/typecheck/lint | All three builds, full C# format and both TS typechecks/linters pass | targeted only; no full-suite rerun |
| Workbook/live deployment acceptance | Saved template matches; all4 panels queried live;16hop rows,211session-hop samples across API/bridge/model/approval/write; approval precedes the1successful write | one Direct scripted session, not native/hosted acceptance |
| Before Direct Simulated Room latency | p50/p95 total3200/5600ms,356s,zero talk-overs | n10 turns |
| After Direct Simulated Room latency | p50/p95 total3398/4707ms,397s,zero talk-overs; p50+6.19%,p95-15.95% | n12 turns, one run |
| Real refusal/approval/audit | Mandatory verify8/8; approver-authored revision52; unapproved apply403followup.not_approved, then fixture rejected; writes remain1 | positive1,negative1 |
| Live metadata privacy | 18dimension keys on433team-tagged requests/dependencies; prohibited key occurrences0; Insights logs/exceptions0 in probe window | bounded metadata-only read, not a universal proof |
| Hosted candidate5 | Two creates exceeded readiness deadline; own sessions became active, paired protocol probe returned424 and produced no completed report; both stopped, stable4 at100% retained | validated paired/hosted trace samples0 |
| CI real-model configuration | Rules reporting wired; actual repository variables empty, model job not enabled; default-branch schedule requires merge | live CI model samples0; named identity-owner prerequisite |

Release policy/commands are in `demo/evaluation/README.md`; daily CI reports
non-blockingly, `--release-check` returns1 for unmet or absent model evidence.
Initial n72 with one timeout and kinds94.4% remains in the run log. The corrected
calibration inventory omits Progress because the real adapter never asks it;
goldens, thresholds and Domain rules were not tuned to improve results.
Frozen live metadata and all before/after denominators are in
`observability-M11.json`. API/bridge8859a7a revisions84/9 are latest=ready;
nativee8c95b6 DLL hash/SYSTEM boot task/content-off settings and real renderer
are verified. Non-telemetry environment hashes, identities, scale and secret
names match the original snapshot. Hosted5 was not promoted.
One established Voice Live connection span is not a Teams join sample; join
reliability and human barge-in remain n0. Turn/approval/rejection/refusal counters
are12/1/1/1. The workbook's approval check is a necessary session-level
condition, not a substitute for the exact follow-up/caller/revision audit.
The fallback p50 point estimate fails the historical5% tolerance and remains
above the1s target; n12/one run cannot pass formal G1's matrix. The improved
p95 does not erase earlier failures or prove a causal improvement.

| Gate | Step9 handoff |
| --- | --- |
| G1 | Formal/native not_run; fallback measured, p50 tolerance failed |
| G2 | Native speaker/human barge-in not_run; scripted talk-overs0 is not attribution proof |
| G3 | Measured positive1/negative1; exact real caller/revision chain passes |
| G4 | Inherited exact-board identity failure retained; no new encoder/participant sample |
| G5 | Copilot human/permission-negative acceptance not_run |
| G6 | Native Teams joins/roster/organiser RSC not_run |
| G7 | Failed dates75%n8; actual API/bridge workbook checked; hosted5/live quality/real-model CI gaps explicit |
| G9 | No new multi-team human samples; local ownership guards retained |
| G10 | Knowledge unbuilt/not_run |
| G11 | Work IQ unbuilt/not_run |

Native G1/G2/G6, CopilotG5, multi-teamG9 and G10/G11 have no new human samples.
Prior exact-board/fallback failures remain. Preserve Acs/Share/Direct and native
non-recording; there is no native decision/approval/write path to trace.
Added fixed cost USD0/hour; existing variable model/ingestion/build charges
and two temporary hosted-session allocations, both stopped. No tariff invented.

## Work IQ contract and blocked spike (conductor 8B, 2026-11-26)

ADR 0027 adds independent consent/evidence contracts and an **unregistered**
Application reader, not a live signal adapter or four product integrations.
Actual Graph metadata proves the Work IQ service principal exists and the
portal has **no Work IQ grant**. Current Learn requires delegated
`WorkIQAgent.Ask`, approved Copilot Credits usage/spending assignment and
discovery of the live schema. No consenting owner, audience-safe channel/
meeting/negative-user fixture or billing assignment is established.
8A Graph retrieval consent is a different resource, not a Work IQ prerequisite.

| Gate/check | Step 8B result | Sample and evidence |
| --- | --- | --- |
| G11 live owner consent/revoke and expiry | Not run | n=0 caller-OBO Work IQ calls; metadata is not consent proof |
| G11 disabled-team / other-team / private-source leakage | Not run | n=0 live negative queries; no zero-leakage claim |
| G11 channel evidence / chase wording / helper / review goldens | Not run | n=0 real source-labelled product cases; contract fixtures do not close M9c |
| G11 Work IQ latency | Not run | n=0 Work IQ retrieval samples |
| G1 before/after voice latency | Not run | n=0 new turns; no voice path, runtime registration or deployment change |
| Consent and scope contract checks | Pass | Domain 17; Application 36 WorkSignal checks (32 real-mediator port-fake, four policy), plus 24 Copilot/approved-write regressions; architecture 14 |
| Existing runtime health | Measured readiness only | n=1 healthz HTTP 200, body Healthy; unchanged deployment |

Local checks exercise the actual Domain rules and unregistered reader through
the real mediator with fakes only at the ports and a test-only presentation
query. They cover disabled-team zero provider/scope calls for all operations,
named owner/tenant/membership, revocation including during a provider call,
board/meeting scope, channel/group/roster/provenance, age/size/HTTPS rejection,
distinct at-most-three helpers and a typed unavailable state distinct from
valid empty results. The four positive synthetic fixtures return citations,
not live card integration or review proposal conversion.

DEPLOY.md names WORK-SIGNALS-CONSENT / WORK-SIGNALS-BILLING /
WORK-SIGNALS-FIXTURE. No scope is granted, policy/billing changed or source
read performed. No private mail/chat or broad `ask` call was made.
Do not treat post-filtering private results as proof of no private reads.
No new runtime, resource, store or cache, so no new deployment or
`verify.ps1` approval write. Acs/Share/Direct, native non-recording and prior
failed gates remain unchanged. G2 to G7, G9 and G10 have no new live samples.
Added fixed cost USD 0/hour, billable Work IQ queries n=0.

All **91 focused checks** pass, with no failures/skips. .NET Release build
has zero warnings/errors; portal and bridge builds and linters pass.
Full C# format verification passes with no changes.
No full suites or E2E rerun; the next full checkpoint remains after prompt 10.
Portal's existing >500kB bundle advisory is unchanged.

## Foundry IQ prerequisites (conductor 8A, 2026-11-26)

**Historical attempt:** both absent retrieval scopes below were subsequently
granted by the operator and verified in8A-r. ADR0033 records current evidence.
The source/two-user fixture is still open; G10 remains not_run,n=0.

**Blocked before the required permission spike**, not a measured gate
failure or completed integration (ADR 0026). Live metadata reads succeeded:
the administrator can read the SharePoint root and has a Copilot licence,
but the portal application's actual Graph consent is only
`User.Read openid profile`, missing both delegated retrieval scopes.
No approved source/denied-user fixture is established. No Search service
exists in the authorised resource group; none was provisioned to stand in
for the blocked experiment.

| Gate/check | Step 8A result | Sample and evidence |
| --- | --- | --- |
| G10 correct citation rate | Not run | n=0 real questions; no approved source-labelled corpus |
| G10 uncited answers | Not run | n=0 answers; zero is not a measured rate |
| G10 permission leakage | Not run | n=0 caller-OBO and denied-user queries; metadata access is not trimming proof |
| G10 retrieval latency | Not run | n=0 retrieval samples; no MCP knowledge base exercised |
| G1 voice latency | Not run | n=0 new turns; no runtime changes, previous measurements/failures retained |
| Build regression | Pass | .NET Release 0 warnings/0 errors; portal and bridge builds exit 0 |
| Existing runtime health | Measured readiness only | n=1 HTTP 200; API git-d041890, latest=ready --0000082, not a new deployment |

G2 to G7, G9 and G11 have no new acceptance samples. Inherited failures
and native/Copilot human gates remain unchanged. No full suites or
before/after voice runs were repeated for this documentation-only blocked
checkpoint; it adds no voice or other runtime. The portal retains its
pre-existing Vite bundle-size advisory. Added fixed cost USD 0/hour.
DEPLOY.md names exact consent, corpus and real-user actions. Resume the spike
before implementing consumers; do not substitute Blob-only or admin retrieval.

## Copilot channel (conductor 8, 2026-11-26)

ADR 0025 implements five real-mediator skills using membership resolution and
the asker's OBO token, never the service reader. Toolkit schema/rules pass on
both source and generated 1.25/version 1.1.0 manifests. The actual generated
zavaw3 app/bot/Copilot ids all match `bed81a44-b97d-4687-9ad3-c4cf546f6689`;
portal SSO is `265790b8-88a7-4975-bb8f-3fe381bb19ea`. There is no personal tab
or new RSC. Existing Azure DevOps AllPrincipals `user_impersonation` consent
was read back, not assumed from app declarations.

The signed-in Graph catalogue read returned Forbidden for missing AppCatalog
scopes after the administrator window expired. No authentication loop or
tenant policy/role change. DEPLOY.md/DEMO.md give the exact tenant upload,
admin review and consenting-user acceptance steps. Eligible user update
consent can propagate between contexts according to current Learn; an
administrator cannot force the user update.

| Gate/check | Step 8 result | Sample and evidence |
| --- | --- | --- |
| G1 native conversational latency | Not run | n=0 native; the Direct before/after harness is fallback regression only |
| G2 native attribution | Not run | n=0 new live samples; prior failures/prerequisites unchanged |
| G3 approver-authored writes | Measured portal subset | n=1 final approved comment, real approver author and complete audit chain; verify 8/8, not Copilot SSO |
| G4 full parity / rehearsal | Prior exact board parity failed; no full suite rerun | Prior checkpoint 849 .NET / 24 bridge passes retained; exact identity still fails 11/11 |
| G5 real Copilot skills, permission-negative and streaming | Not run | n=0 authorised Copilot turns; local tests/package validation are separate evidence |
| G6 stored-link native joins | Not run | n=0; existing catalogue/calendar/verified-roster/organiser-RSC gates unchanged |
| G7 observability / decision goldens | Not run | n=0 new live acceptance samples |
| G9 live multi-team matrix / concurrency | Not run | n=0 live; local membership/no-team/multi-team/isolation checks pass |
| G10 Foundry IQ grounding | Not run in step 8 | No new source or acceptance sample |
| G11 Work IQ consent / privacy | Not run in step 8 | Native non-recording and existing consent boundary unchanged |
| Local skill / permission / manifest checks | Pass | Domain 4, real-mediator skills 17 plus mediator compatibility 7, Infrastructure 11, Api 9, architecture 14: 62/62 |

All three builds, both TypeScript typechecks/linters and full C# formatting
pass. Focused tests cover actual-assignee selection, unretracted/readable
commitments, team-local dates, no-team/admin/multi-team/roster/consent refusals,
cross-credential HTTP isolation and model/id guards. Custom title/state labels
with unknown references are omitted; cards offer at most five source actions.
The automatically resolved team's use-case span/log/metric and model-source
context carry its identifier, tested through the real mediator.
No full suite rerun before the post-prompt-10 checkpoint. Added fixed cost
USD 0/hour.

### Step 8 Direct Simulated Room regression

Before: one deployed run, **12 timed turns**, **387 s**, **19 transcript
pieces**, **zero talk-overs**, API/native source `0d07e83`, bridge `c25287f`.
Total p50/p95 **3272/4379 ms**; analyser **26/27**, decision **160/240**,
orchestration **1522/2449**, Voice Live first audio **1718/2646**.
Decision model used **10/12** turns. Initial deployment `29f87e7` passed all
eight mandatory checks: one run, **12 turns**, **390 s**, **19 transcript
pieces**, zero talk-overs, total **3301/7343 ms**. Its p95 point estimate
failed (**+67.69%**) with Voice Live first-audio p95 **5496 ms**. That failed
sample is retained, not replaced by the final measurement.

Final committed runtime `d041890` is deployed as API image `git-d041890`,
ready revision `ca-api-3fsyvjqqjw5go--0000082`. ACR run `dss` succeeded
in **162 s**. The final mandatory verification passes **8/8**: one run,
**12 turns**, **379 s**, **19 transcript pieces**, **zero talk-overs**.

| Hop | Before p50/p95 ms | Final p50/p95 ms | Timed turns per run |
| --- | ---: | ---: | ---: |
| Total, speech end to first audio | 3272/4379 | 3304/4503 | 12 |
| Speech end to transcript | 0/212 | 0/201 | 12 |
| Analyser, rules and grounding | 26/27 | 26/57 | 12 |
| Decision model call | 160/240 | 161/240 | 12 |
| Orchestration | 1522/2449 | 1554/2488 | 12 |
| Voice Live first audio | 1718/2646 | 1439/2436 | 12 |

Final total point estimates change **+0.98% p50 / +2.83% p95**, within
the historical 5%/10% fallback regression thresholds. Questions alone:
before **3615/4379 ms**, final **3349/4503 ms**, **n=9** each; the decision
model reads **10/12** turns in each run. Percentiles are nearest-rank.
This is one before/final pair, not the formal three-run/model matrix or
native G1; absolute p50 remains above the SPEC's 1 s target.
No native or Copilot latency claim, or erased historical tail failure.

Final G3 sample: comment `verify-31084cd3`, ADO revision **51**, session
`ddbb0ca4-139f-4e84-be88-df73c296591f`, audit tag `zsa-c3e96bb06f29`,
authored by the real approver. The bridge remains `m11-7-c25287f`,
ready revision `--0000007`; native host and non-recording are unchanged.
Existing env, secrets, identity, scale and other Easy Auth properties
hash-match; only the two exact public legal paths were added. Both return
HTTP 200. Final gate summary/raw turns and verification are retained in
the untracked run log, `p8-final-after-verify` and `8-final-verify.txt`.
Later documentation-only commits do not change this deployed runtime.

## Full test checkpoint after prompt 7 (tests-1, 2026-11-26)

One aggregate `dotnet test ZavaScrum.slnx --no-build --no-restore` run passed
**849/849**, with zero failures or skips. Counts exceed every required G4
baseline; hosted and Windows-native projects are included rather than omitted.

| Suite | G4 baseline | Checkpoint passed / total |
| --- | ---: | ---: |
| Domain | 388 | 403 / 403 |
| Application | 143 | 170 / 170 |
| Infrastructure | 73 | 88 / 88 |
| Api | 132 | 151 / 151 |
| Architecture | 7 | 14 / 14 |
| AgentHost | Not specified | 3 / 3 |
| MediaBot (Windows) | Not specified | 20 / 20 |
| Bridge unit tests | Not specified | 12 / 12 |
| Bridge standup E2E | Not specified | 6 / 6 |
| Bridge retrospective E2E | Not specified | 6 / 6 |
| Portal tests | Not configured | 0 configured; no test runner or test script |

All three builds pass; solution build has zero warnings/errors. Both
TypeScript typechecks and ESLint/Prettier checks pass. The existing portal
bundle-size advisory is not a build failure. Full C# formatting exposed
16 pre-existing whitespace-only files; these are corrected on the tip branch
and full `dotnet format --verify-no-changes` passes, without changing runtime
behaviour. Ownership is earlier prompts 3/3A and 5A, not prompt 7.

Real bridge E2E passed **12/12**, zero failed/cancelled/skipped: one
retrospective in **298.3 s** and one standup in **366.4 s**, **666.4 s**
for the aggregate invocation. They used an isolated local Json store on
ports 5089/5099 with actual zavaw3 Azure services.
Initial setup cancelled all 12 assertions before execution because the local
credential chain stopped at inaccessible IMDS; valid Azure CLI tokens were
confirmed and the documented local credential selector was applied. A local
HTTPS/websocket invocation mistake was also corrected before the passing run;
neither required a shipped-code or test change. Helpers and temporary data
were removed after completion. No full .NET suite was rerun for whitespace.
No native participant, encoder, meeting-event delivery or latency gate is
inferred from these tests. Existing failed exact board parity and fallback
latency point estimates below remain failed. No resources or deployment
settings changed; added fixed cost is USD 0/hour.

Commands: `dotnet build ZavaScrum.slnx --no-restore`;
`dotnet test ZavaScrum.slnx --no-build --no-restore`;
`dotnet format ZavaScrum.slnx --verify-no-changes --no-restore`.
For each TypeScript project, run its existing `build`, `typecheck` and `lint`
scripts. Bridge unit checks use `npm test --prefix src\meeting-bridge`.
The two real E2E suites run once together from `src\meeting-bridge` with
`node --import tsx --test --test-concurrency=1 e2e\standup.e2e.ts e2e\retro.e2e.ts`;
local configuration prerequisites are in DEMO.md. Retained TRX and complete E2E
output are in the untracked `.m11-plan\run-log\tests-1-results` and
`tests-1-e2e-configured.txt`.

## Board share and meeting events (conductor 7, 2026-11-26)

ADR 0024 adds a genuine selectable native VBSS adapter and typed scheduled
meeting events. ACS canvas, Acs and Direct remain defaults. The administrator
attempted publication of the updated messaging package; Graph refused missing
delegated catalogue scopes despite the active admin role. Actual-calendar,
verified member identities, organiser RSC and real participants remain gates
in DEPLOY.md. No personal tab without positive S7 evidence.

| Gate/check | Step 7 result | Sample and evidence |
| --- | --- | --- |
| G1 native share latency | Not run | n=0 native; Direct Simulated Room before/after is fallback-only |
| G2 native attribution | Not run | n=0 live; join/leave/guest ownership is covered by focused gateway tests |
| G3 approver-authored writes | Measured portal subset | n=1 approved comment and complete audit chain; mandatory verify.ps1 passes, not a native speech write or Teams SSO proof |
| G4 parity / rehearsal | Failed exact board parity; live rehearsal/full suites not run | n=11 genuine Chromium/native board states; all differ; n=0 live native rehearsal; checkpoint owns full suites |
| G5 Copilot | Not run in step 7 | No new sample; preserve historical evidence below |
| G6 stored-link native joins | Not run | n=0; live meeting prerequisites absent |
| G7 observability / decision goldens | Not run in step 7 | Board images are not decision/trace acceptance |
| G9 multi-team matrix / concurrency | Not run in step 7 | Focused isolation tests are not the full live matrix |
| G10 Foundry IQ grounding | Not run in step 7 | No new sample; preserve historical evidence below |
| G11 Work IQ consent / privacy | Not run in step 7 | No new sample; preserve historical evidence below |
| Board automatically visible to every participant/guest <=2 s | Not run | n=0; renderer/socket readiness is not participant delivery |
| Board change visible <=2 s | Not run | n=0 native |
| Encoder CPU per meeting / cap | Not run | n=0; cap remains 1, not a measured capacity |
| Scheduled meeting start/end delivery | Not run | n=0 live; real-mediator tests verify isolation/idempotence, not delivery |
| Fallback latency point estimates | Failed p95 tolerance | n=12 turns per run; total p50 +3.34%, p95 +39.16%; not formal/native G1 |

Eleven golden fixtures use the actual existing Chromium canvas: waiting, empty,
agenda, speaker-highlight, covered-clipped-six, standup-complete,
retro-round-empty, retro-round-notes, retro-themes, retro-actions, retro-complete.
Their captured PNGs, native output, provenance, hashes and regional
measurements are in `src/tests/Zava.Scrum.MediaBot.Tests/BoardGoldens`.
Worst compared region (retro-complete/header): channel MAE **2.273/255**,
changed pixels **4.988%**, geometry maximum
channel difference **1**. Tests use explicit 2.5/255 MAE and 6% regional change
tolerance for browser/Skia text shaping; **exact identity fails all eleven**. Do not
remove ACS or mark the native visual gate passed. Native non-recording completion
intentionally changes saved-follow-up wording, tested separately.

Focused checks: board renderer 5/5, board lifecycle/failure recovery 7/7,
native gateway/ephemeral retro 13/13, Application meeting events/normal end
20/20, Domain session/lifecycle 10/10, SDK presentation 3/3 and dependency
architecture 14/14 (including the dependency subset). These are local code checks, not native meeting samples.

The deployed native DLL hash matches the local published Release DLL and its
product version contains source0d07e83. SYSTEM task Running, one boot trigger,
last run2026-11-26T22:09:09Z; real renderer readiness passes. This is artifact/
hosting proof, not encoder load, meeting-event delivery or participant visibility.

### Step 7 deployed fallback regression, Direct Simulated Room

Before: one run, **12 timed turns**, 382 s, 19 transcript pieces, zero
talk-overs; API/bridge images `m11-6b-1b7a614`. After: one run, **12 timed
turns**, 398 s, 19 transcript pieces, zero talk-overs. API/native source
`0d07e83`, API image `m11-7-0d07e83`, bridge image `m11-7-c25287f`.
API/bridge ready revisions are `--0000080` / `--0000007`. The runner source
label is not an image hash; the final documentation-only commit does not
change deployed runtime. Mandatory `verify.ps1` passes all eight checks,
including native renderer/capability protection, approver-authored comment
and complete audit chain. Raw before/after and summaries are in `m11-p7`.

| Hop | Before p50 / p95 ms | After p50 / p95 ms |
| --- | --- | --- |
| Total turn | 3230 / 3958 | 3338 / 5508 |
| Transcript | 0 / 192 | 0 / 198 |
| Analyser | 27 / 27 | 27 / 40 |
| Decision model | 152 / 167 | 144 / 236 |
| Orchestration | 1520 / 1967 | 1576 / 3798 |
| First Voice Live audio | 1564 / 2292 | 1459 / 1908 |

Total p50 rises 108 ms (3.34%); p95 rises 1550 ms (39.16%), exceeding the
historical 10% tolerance. The orchestration tail is larger. Question-only
before/after is 3350/3958 versus 3642/5508 ms, **n=9 each**, with p50 +8.72%.
Each run uses the decision model on 10/12 turns. These nearest-rank one-run
estimates fail the fallback latency point comparison; they neither establish
causality nor pass formal G1's >=30 questions/3 runs and model-on/off matrix.
Simulated transcript p50 zero does not exercise speech-to-text. Native G1
remains **not run, n=0**; preserve defaults, not a speculative timing fix.
The printed, unchecked Teams checklist is historical ACS guidance, not native
roster/share/rehearsal or native saved-follow-up evidence.

## Native media hosting checkpoint (conductor 6a/6b, 2026-11-26)

The Windows host and trusted Azure DNS-label certificate are deployed in zavaw3/westus3. Native acceptance remains unrun: the catalogue POST lacked delegated OAuth scopes, the disabled/simulated schedule contains no real meeting links, Daniel/Maya lack roster Entra object ids, and organiser RSC/real voices are outstanding. The rows below refer only to GraphMedia; historical ACS, Simulated Room and hosted-relay evidence is not native-media evidence.

Real SDK/HTTPS readiness reports no recording and cap 1; it survived an idle VM reboot with no manual task start. The running SYSTEM task has one at-startup trigger. Scoped VM vault/container roles read back correctly. This is hosting readiness, not media handshake or capacity acceptance.

| Gate | Native status | Sample size / evidence |
| --- | --- | --- |
| G1 latency with extra media hop | Not run | n=0 native; fallback before/after harness is not an extra-hop measurement |
| G2 participant attribution >=95% | Not run | n=0 live; 90/90 already identity-tagged synthetic frames (30 per identity) prove routing, not SDK attribution or voice recognition |
| G6 ten stored-link joins | Not run | n=0; TLS and tenant media consent completed, catalogue/stored calendar/organiser RSC remain |
| Live barge-in <=500 ms, cancel/truncate/answer | Not run | n=0 human; synthetic stop dispatch 29.6 ms after the 350 ms threshold, n=1, with cancellation/truncation at 120 played ms; not audible cessation or a spoken answer |
| Unconditional barge-in, synthetic opening state | Failed | n=1 state probe; sustained 600 ms speech does not cancel because the shared opening exception remains |

Local Windows parser/amplitude tests: 8/8; real-mediator adapter: 3/3; expanded ephemeral gateway: 7/7; media capability/ownership: 3/3; existing API sign-in classification: 1/1; architecture: 14/14. These are code checks, not gate measurements. Strongest-guest overlap suppresses quieter member audio; opening/recap/absent-announcement exceptions remain. GraphMedia saves no audio-derived transcript/follow-up and has no native board share yet. ACS and Direct voice stay the defaults. See ADR 0023 and DEPLOY.md.

### 6b deployed fallback regression, Direct Simulated Room

Before: one run, 11 timed turns, 373 s wall, 17 transcript pieces, zero talk-overs. The runner label `0619189` names its source checkout, not the old deployed API image (`api-zavaw3:azd-deploy-1795640105`, revision `--0000077`). After: one run, 11 timed turns, 381 s wall, 17 transcript pieces, zero talk-overs; runner checkout `e1a1f78`, API/bridge images `m11-6b-1b7a614`. Mandatory `verify.ps1` passed all eight checks, including approver-authored Azure DevOps comment and complete audit chain. This comparison preserves the fallback path; it cannot pass native G1.

| Hop | Before p50 / p95 ms | After p50 / p95 ms |
| --- | --- | --- |
| Total turn | 3419 / 4435 | 3311 / 5115 |
| Transcript | 0 / 195 | 0 / 192 |
| Analyser | 28 / 33 | 27 / 62 |
| Decision model | 215 / 410 | 164 / 368 |
| Orchestration | 1536 / 1966 | 1601 / 3813 |
| First Voice Live audio | 1670 / 2164 | 1364 / 2407 |

Total p50 fell 108 ms; p95 rose 680 ms (15.3%), with a larger orchestration tail. The fallback p95 point estimate exceeds the historical G1 10% tolerance, so this fallback latency comparison is **failed on that point estimate**, not a pass. These are nearest-rank estimates over 11 turns per run, not confidence bounds or proof of a native-hop regression; native G1 remains not run. The harness's printed Teams rehearsal checklist is unchecked historical ACS guidance, not evidence of a native rehearsal or native saved follow-ups.

Status after prompt 1. A gate is **open** until its evidence is recorded in ADR 0015. Numbers are measured, not expected.

| Gate | Question | Status | Evidence |
| --- | --- | --- | --- |
| S1 | Keep the Teams app and bot id on publish | Failed for direct publish | Generated manifest uses the agent instance identity as `botId` and the agent GUID as `id`; Learn forbids changing them |
| S2 | Meeting events for a Foundry-registered bot | Not run | Agents SDK sample requires a Teams-managed bot; Foundry registration type unknown |
| S3 | Hosted agent availability and fit | Passed with preview caveats | West US 3 supported; cold start 3.4 to 4.1 s; warm 0.23 to 0.31 s; version `Active` in 18 to 21 s; `$HOME` survives idle; .NET Activity adapter is beta |
| S4(a) | Agent identity reads Azure DevOps | **Failed** | Token works; Azure DevOps cannot add a `ServiceIdentity` (`VS403283`), control service principal added fine |
| S4(b) | Delegated user token writes as the user | Passed with a caveat | Revision author was the signed-in user; real on-behalf-of exchange not run |
| S4(c) | Deny the agent write while the user writes | Not testable | The agent identity has no Azure DevOps access |
| S5 | Media bot joins from the join URL | Not run | Needs a Windows VM and a live meeting |
| S6 | Per-participant audio over `invocations_ws` with barge-in | Partly measured | Binary round trip p50 81 to 82 ms, p95 100 to 108 ms from a laptop; no media bot, no Voice Live, no barge-in test |
| S7 | Bot-shared board and side-panel tab | Not run | Needs S5 |

## Latency baseline for M11 (M10 build)

Measured with `tools/GateRunner` (see DEMO.md, "Gate runner"): the Simulated Room cast, autopilot, three runs per configuration, against a **local** stack built from commit `84498ad` (the M10 build that is deployed). The raw JSON is in `docs/gates/baseline-M10/`. Any M11 change re-runs the tool with the same labels and pastes the result here.

Caveats, stated rather than hidden:

- **Local, not deployed.** The deployed API is behind Easy Auth and the az CLI cannot obtain a token for it, so the runner (which accepts `--api` and `--token`) was not run against Azure. The deployed image is the same commit, but network distance to Voice Live differs. Running it against Azure needs a token for the portal app registration.
- **Speech end to transcript reads 0 at p50.** In the Simulated Room the cast text reaches the gateway directly rather than through speech-to-text, so this hop is not exercised; it is only meaningful in a Teams meeting.
- **The orchestration hop includes the silence wait** (`Voice__SilenceMs`, 800 ms by default in this configuration) plus the reconcile, because the floor waits for silence before it asks the model to speak.
- The decision-model run is about 0.7 s slower at p50 than rules (3,827 against 3,116 ms), but the decision model call itself is 282 ms p50. The rest of the gap is in Voice Live first audio (1,862 against 1,582 ms) and in turns where the model recorded more notes, so it is not all attributable to the model; three runs are too few to separate them.

#### decision (build 84498ad, 3 runs)

| Hop | p50 ms | p95 ms | n |
| --- | ---: | ---: | ---: |
| Total (speech end to first audio) | 3827 | 4907 | 35 |
| Speech end to transcript | 0 | 202 | 35 |
| Analyser (rules and grounding) | 24 | 36 | 35 |
| Decision model call | 282 | 393 | 35 |
| Orchestration (floor, silence, reconcile) | 1520 | 2440 | 35 |
| Voice Live first audio | 1862 | 3362 | 35 |

Questions only (Clarify and Unblocker turns): p50 3850 ms, p95 4907 ms, n 26.
Read by the decision model: 29 of 35 turns; the rest used the rules.
API-reported session p50 per run: 3995, 3357, 3644 ms.

#### rules (build 84498ad, 3 runs)

| Hop | p50 ms | p95 ms | n |
| --- | ---: | ---: | ---: |
| Total (speech end to first audio) | 3116 | 3905 | 35 |
| Speech end to transcript | 0 | 202 | 35 |
| Analyser (rules and grounding) | 21 | 27 | 35 |
| Decision model call | 0 | 0 | 35 |
| Orchestration (floor, silence, reconcile) | 1614 | 2023 | 35 |
| Voice Live first audio | 1582 | 2400 | 35 |

Questions only (Clarify and Unblocker turns): p50 3173 ms, p95 3905 ms, n 26.
Read by the decision model: 0 of 35 turns; the rest used the rules.
API-reported session p50 per run: 3166, 3116, 3072 ms.

Percentiles are nearest-rank over every timed turn in every run of the section; no values are interpolated.


## Identity and traceability (prompt 3: G2 and G3)

Measured on the greenfield environment `zavagf` (`eastus2`), built by `azd up` from an empty resource group with the prompt 3 code (28 min 5 s: 24 min 28 s provisioning, 3 min 37 s deployment). Logs are in `docs/gates/m11-p3-logs/`.

### G2: identity (passed)

| Check | Evidence |
| --- | --- |
| Display name alone is never an identity | `ActorIdentityTests`, `TeamsActorTests`: a name, an empty id or the zero id is refused (`identity.object_id_required`); `ApprovalIdentityTests.Approve_ADisplayNameThatMatchesTheRosterButNotTheObjectId_...` refuses a Teams user called "Priya S." whose object id is not the roster member's, writes nothing and appends no record |
| Authority by object id, tenant and role | `ApprovalAuthorityTests` (own follow-up, someone else's, Scrum Master items, administrator, wrong tenant even for an administrator, wrong channel, each portal role) |
| Legacy decisions | `FollowUpTests.Restore_LegacyApprovalWithNoIdentity_...`: shows `unverified (legacy)`, is never written, cannot be approved again |
| In-app token validation | `PortalAuthorizationTests`: no token, Easy Auth headers only, another tenant, wrong audience, wrong issuer, no `oid`, no `tid`, expired, wrong signing key: all 401 |
| Roles on every route | `PortalAuthorizationTests`: reader and no-role behaviour; approve with Reader or Admin only is 403; operate (`/api/demo/reset`) is 403 for Reader and Approver and allowed for Admin; a test enumerates every `/api` route: reader on all, admin on every change, approver on every approve or reject |
| Roster object id from Graph | Live: after `POST /api/teams/team-payments/members/sync` the member `admin` (mapped to `ADMIN_UPN`) carried `entraObjectId` `aeaec64b-...`, equal to `ADMIN_OBJECT_ID`; the API log shows the Graph `GET /v1.0/users/{upn}` calls. Daniel and Maya have no account, so none |
| Fail closed with no client id | `NoClientIdTests`: outside Development every portal route is 401, health stays up |

Test totals after this change: Domain 348, Application 129, Infrastructure 64, Api 26, Architecture 7; all pass. Build has no warnings.

### G3: chain up to the Azure DevOps comment (passed; author attribution is prompt 5A, below)

- **Application tests, real mediator:** `ApprovalIdentityTests.AuditChain_StandupApprovedInTeamsAndInThePortal_IsCompleteBackToTheSession` approves one follow-up as a Teams member and one in the portal and asserts: the session, two proposals with hashes, four append-only records (Approved then Applied for each, the Applied record pointing at its decision and carrying revisions), channels Teams then Portal, and every written attribution ending `Correlation: zsa-<tag>`. Other tests prove the write is refused without a matching approval record, or if the proposal changes after approval, and that a chain with a missing link lists it.
- **Deployed, `verify.ps1`:** all seven checks pass (`docs/gates/m11-p3-logs/verify-pass.log`), including a follow-up approved through the API with the deployer's token, the comment found on work item 1 with `Correlation: zsa-...`, and `Audit chain complete`: `zsa-31116ae1b878: approved by object id aeaec64b-d720-4996-9022-02fa0dcf043d, revision 31 on #1`. The records are read back from the Cosmos `ApprovalRecords` container.
- **Deployed, `GateRunner --check-audit`:** three runs, three complete chains (`zsa-ae925f81550b`, `zsa-ecaca2f47de7` and the first run's), each with 2 records and the approver's object id. A real comment reads: "Approved by System Administrator in the portal, proposed by Zava Scrum Agent from the 2026-11-25 standup. Correlation: zsa-ecaca2f47de7".
- **Earlier attempts, stated:** the first `azd up` stopped because azd needed `adminObjectId` before the preprovision hook could set it (now an optional parameter that `entra-post.ps1` also applies), and the second at a Graph query that does not support filtering `appRoleAssignedTo` by principal (now filtered in the hook). The first `verify.ps1` timed out in the standup after 12 minutes on a fresh deployment (bridge health also timed out once); the second run was interrupted by an environment change I made during it. The harness now waits up to 20 minutes, and the third run passed.

### Latency re-run (deployed, decision model on, three runs, `docs/gates/m11-p3-deployed/`)

| Hop (p50 / p95 ms, n 32) | Prompt 3 | Deployed M10 baseline (n 36) |
| --- | ---: | ---: |
| Total (speech end to first audio) | 3071 / 4755 | 2994 / 4081 |
| Analyser | 25 / 26 | 25 / 28 |
| Decision model call | 154 / 271 | 147 / 242 |
| Orchestration | 1560 / 1913 | 1446 / 1889 |
| Voice Live first audio | 1524 / 2622 | 1440 / 2584 |

The audio path does not use the mediator for identity or the audit trail, and nothing was added to a turn, so the difference (+77 ms at p50, +674 ms at p95) is within what three runs against Voice Live vary by (a different Container Apps environment from the baseline, same region and models). It is recorded, not explained away.

### Not verified

- **Cosmos platform denial.** The custom role gives the managed identity create and read only on `ApprovalRecords`; the code never replaces, and writes and reads through it worked. I did not attempt a replace through the data plane to see the platform refuse it.
- **A Teams approval from a real Teams user.** The Teams app upload is a human gate, so the `Activity.From.AadObjectId` path is covered by unit tests with constructed activities, not a live card action.
- **Portal sign-in in a browser.** The SPA build passes `tsc`, ESLint and Prettier, and the API accepts the token the SPA would send (the verify token has the same audience and scope), but I did not drive the MSAL sign-in redirect in a browser.
- **Destroy and rebuild** is still open from G8 (prompt 2); this deployment is a second `azd up`, not a teardown.

## Greenfield (G8)

Environment `zavagf`, resource group `rg-zava-scrum-zavagf`, `eastus2`, subscription `4b0dd31f-...`, tenant `fb049398-...`. Logs are in `docs/gates/g8-logs/`.

| Step | Result | Time |
| --- | --- | --- |
| `azd provision` into an empty resource group (first `azd up`) | Infrastructure created. The `ado-setup` hook then failed (it called a list endpoint Azure DevOps does not support); fixed and re-run | 21 min 12 s (Container Apps environment alone 13 min 30 s) |
| `ado-setup`, `entra-post` re-run (idempotent) | Pass | about 1 min |
| `azd deploy` (remote ACR builds, both apps, Teams package) | Pass | 4 min 21 s |
| `verify.ps1` | **All checks passed** (health, bearer token through Easy Auth, bot endpoint 401, Simulated Room standup through GateRunner, follow-up approved via the API and its comment found on work item 1; audit chain SKIP until prompt 3) | about 5 min |
| `azd down --purge` | Pass; resource group removed, Foundry account purged | 28 min 59 s |
| Second `azd up` | **Not completed.** `preprovision` stopped at `entra-portal-app.ps1`: Graph returned `Authorization_RequestDenied`. The deployer's privileged Entra role (active during the first run) is no longer active, so this is the documented deployer-permission gate, not a template fault | 1 min |

**Not proven:** the second `azd up` and its `verify`, so the "destroy and rebuild" half of G8 is open. Re-activate the Entra role (Application Administrator or equivalent; `preflight.ps1` lists what is needed) and run `azd up` then `pwsh infra/hooks/verify.ps1`. A new subscription was not available.

Defects the first run found and fixed: the Azure DevOps entitlement hook used an unsupported GET; Easy Auth rejected a valid Azure CLI bearer token until `allowedApplications` included the Azure CLI client; `azd down` clears any output whose name equals an input, so `ADMIN_UPN` and `AZURE_TENANT_ID` outputs were removed from `main.bicep`.

### G1 deployed baseline (M10 build 84498ad, greenfield environment)

Raw JSON and `summary.md` are in `docs/gates/baseline-M10-deployed/` (three runs per configuration, the Simulated Room cast against the deployed API with an Entra bearer token). These replace the local-stack figures as the baseline for later stages.

| Hop (p50 / p95 ms, n 36) | Decision model | Rules only |
| --- | ---: | ---: |
| Total (speech end to first audio) | 2994 / 4081 | 2828 / 3876 |
| Analyser | 25 / 28 | 29 / 39 |
| Decision model call | 147 / 242 | 0 / 0 |
| Orchestration | 1446 / 1889 | 1580 / 2042 |
| Voice Live first audio | 1440 / 2584 | 1381 / 1894 |

Against the local baseline (3827 / 3116 ms p50) the deployed runtime is faster, and the decision model adds about 0.17 s at p50 (2994 against 2828 ms) rather than 0.7 s.

## G9: concurrent standups across teams (westus3, `zavaw3`, build c3083b7)

Three Simulated Room standups ran at the same time through `tools/GateRunner --teams team-payments,team-g9-b,team-g9-c --check-audit`. The two extra teams were registered through the team registry API as copies of team-payments (same Azure DevOps project and area) and set Active. Ten teams were not run live (decision: three prove concurrency; realtime quota in westus3 is 5 per model).

| Measure | Result |
| --- | --- |
| Concurrent standups | 3, all completed, 379 s wall clock |
| Timed turns | 36 (12 per standup) |
| Total p50 / p95 | 3400 ms / 4919 ms |
| Single-standup verify run, same environment | p50 3439 ms / p95 4400 ms (10 turns) |
| API-reported session p50 | 3544, 3262, 3492 ms |
| Audit chain per team | complete (session, proposal, approval record), 3 of 3 |

Raw results: `docs/gates/g9-three-concurrent-westus3/`. Not shown by this run: cross-team isolation under load beyond the audit chains, and real Teams or Voice Live capacity beyond three sessions.

### Quota request for ten concurrent standups (to be filed by the owner)

Realtime capacity is the limit. After M11 prompt 3B (ADR 0019) the only realtime deployment is `gpt-realtime-2.1`; `gpt-live-1` is removed. Quota is one row per model: in westus3 `OpenAI.GlobalStandard.gpt-realtime-2.1` has a limit of 10, of which the `mcm` environment holds 5, so one new environment can take 5. Removing `gpt-live-1` frees its own row only; it does not raise the `gpt-realtime-2.1` limit.

Request: raise `OpenAI.GlobalStandard.gpt-realtime-2.1` in westus3 (and the chosen production region) from 10 to at least 20, so two environments can each hold 10. Whether one capacity unit supports one concurrent standup is an assumption: three concurrent standups ran at capacity 5 (G9), which is consistent with it but does not prove ten. The parameters stay `realtimeCapacity` and `realtimeSku` in `infra/main.bicep`. Status: **to be filed by the owner**.

### Note: bridge health timeout in the first westus3 verify run

The bridge /healthz route does no slow work and no browser work (Chromium launches lazily on the first Teams join, not at start). Probed afterwards it answered 200 in about 0.5 s each time (five probes). The failing check ran about a minute after the new bridge revision was created, so the replica was most likely still starting; this is a hypothesis, not proven. Changes: HTTP startup, readiness and liveness probes on /healthz for both apps, and erify.ps1 retries the health routes for up to three minutes. The G8 rebuild runs erify.ps1 immediately after zd up and will show whether the timeout recurs.

## G8: destroy and rebuild in westus3 (`zavaw3`): closed by the owner after one rebuild

Environment `zavaw3` (westus3), `REALTIME_CAPACITY=5`, `REALTIME_SKU=GlobalStandard`. Build 090bf4d (the Graph `--resource` fix on top of 3A).

| Step | Result | Time |
| --- | --- | --- |
| First `azd up` (build c3083b7) | passed | 14m30s |
| First `verify.ps1` | 6 of 7; bridge health timed out once | about 4 min |
| `azd down --purge` | passed | 27m09s |
| Rebuild `azd up` from an empty group, build 090bf4d | **passed** | 15m25s |
| `verify.ps1` on the rebuild | **7 of 7 passed** (both health routes 200, bearer token, bot 401, Simulated Room standup, follow-up written to Azure DevOps, audit chain complete). Single-standup p50 3470 ms, questions only p50 3730 ms and p95 6427 ms (n 9). | 6m50s |

Two things went wrong on the way and are recorded as they happened. (1) A rebuild attempt failed in preflight because the Azure CLI reused a cached Graph token (`TokenCreatedWithOutdatedPolicies`); the hooks now pass `--resource https://graph.microsoft.com`. (2) A later attempt failed preflight on quota (0 of 10 free) because the torn-down Foundry account was still soft-deleted and holding quota; `azd down --purge` had been interrupted, and purging the account freed it. Neither is a template fault, but the second shows `azd down --purge` must be allowed to finish.

Closed on the owner's decision: a second destroy-and-rebuild cycle was not run (the rebuild above is the proof that an empty environment comes up and verifies), and the westus3 deployed baseline (`baseline-M10-deployed-westus3/`) was not saved. The 3B work will measure a westus3 baseline itself. The westus3 p50 (3439 to 3470 ms) against 2994 ms in eastus2 is region and capacity, not a regression. That teardown is historical; zavaw3 was subsequently rebuilt and is running.
It is protected from G8, which now targets only fresh zavag8/westus3
by operator decision; the former eastus2 target is retired (ADR0038).

## 3B: realtime model and silence (ADR 0019)

Evidence in `docs/gates/m11-p3b/` (start with its README). Environment `zavaw3`, westus3.

| Measure | Result |
| --- | --- |
| Candidates | `gpt-realtime-2.1` and `gpt-realtime-2.1-mini`, same Azure TTS voice; `gpt-live-1` not tested by design |
| Latency, same mode, next to each other | p50 within 100 ms (rules only 3301 against 3342 ms; decision model on 4192 against 4253 ms); mini p95 worse |
| Quality (transcript read of 18 standups each) | 2.1 raised 87 % of flagged items, mini 72 %; mini repeated a turn 8 times, 2.1 never; mini finished 139 timed turns, 2.1 finished 215 |
| Choice | keep `gpt-realtime-2.1` |
| Silence 800 / 650 / 500 ms | no difference measurable, nobody was talked over; keep 800 ms |
| Drift | the same configuration moved about 25 % between time windows, so G1 at 5 % and 10 % cannot be re-confirmed by measurement; the default path is unchanged |
| Deployments | `gpt-live-1` removed; mini added for the test and removed |
| Not done | listening to audio; a longer pause test; the westus3 deployed baseline folder (closed by the owner under G8) |

## 5A: delegated Azure DevOps writes (ADR 0020)

| Item | Result |
| --- | --- |
| Rule and handlers (Domain, Application, real mediator, fakes at the ports) | **Passed.** No token, another person's token and a refused exchange are each refused before a write; an approve with no token is refused before the record is written; a retry by someone else is refused; the approver's retry writes once. |
| Managed-identity write path | **Removed.** The only writer is built per write from the approver's token. |
| ACS connection string | **Removed** from the bridge, docs and settings. |
| Hooks and Bicep | **Passed in `zavaw3` (westus3).** The second attempt (after Entra roles were restored) stopped once at the bot OAuth connection: the provider name must be `Aadv2WithFic` (fixed). The third `azd up` completed (provision 4m41s, deploy 5m05s). |
| G3 live, portal | **Passed.** `verify.ps1` 7 of 7 (`m11-p5a-logs/verify-pass.log`): the Azure DevOps comment on #1 is authored by `admin@MngEnvMCAP763514.onmicrosoft.com` (the approver) with `Correlation: zsa-466f0ef309e5`, and the audit chain is complete (revision 43). |
| G3 Teams | **Not verified.** Needs the Teams app upload (human gate) and a real user. |
| Latency (G1), deployed `zavaw3`, three runs, n 32 (`m11-p5a-logs/verify-latency-3runs.log`) | **Total p50 3806 ms, p95 4626 ms** against the westus3 figures of 3439 to 3470 ms p50 (G8 and 3B baselines): about +10 % p50. The change adds no work to the voice turn (the exchange runs at approval, not in a turn), and the same build varied about 25 % between time windows in 3B, so this is recorded as within that drift, not proven equal; the 5 % and 10 % tolerances cannot be confirmed by measurement. `verify.ps1` also passed 7 of 7 again (comment authored by the approver, revision 45). |

G3 second approver without write access refused: covered by Application and Infrastructure tests (403 becomes `ado.approver_cannot_write`, nothing written); **not run live** (needs a second Entra user without project access).

G3 for Teams stays open until a real user approves from a card (human gate).

## Prompt 4: hosted agent (ADR 0021, ADR 0015 S6)

| Item | Result |
| --- | --- |
| S6 relay (paired, interleaved, 64 turns per run, two runs, `docs/gates/m11-p4/s6-*.json`) | **Held.** Paired difference in turn time p50 +48.5 and +7.5 ms, p95 of the turn +230 and +178 ms (about 4 % of the baseline p95). Barge-in not slowed. New hosted session connect +2.4 s, first reconnect after the 15-minute idle stop +4 s (6.8 s). Written into ADR 0015 S6. |
| 0a one Cosmos item per session, partitioned by team, with migration | **Done.** `Sessions` container in Bicep; `SessionMigration` at API start; deployed in `zavaw3`, `verify.ps1` 7 of 7 through the new store. Unit tests for migration, idempotence, per-team items and reset. |
| Hosted agent and voice relay (`src/Zava.Scrum.AgentHost`), port 8088, `invocations_ws`, team required | **Done and deployed** (agent versions 1 to 4, canary agent version 1). |
| Voice gateway, ceremony agents, Teams and Copilot handlers moved into the host | **Not done** (ADR 0021, "Not moved"). |
| Kill the host mid-standup and resume (step 2) | **Test passes** (`HostRestartTests`, loopback sockets). Not run against a real platform stop of the relay carrying a standup. |
| Pre-warm and the result on the session (step 3) | **Done, deployed.** 3585 ms cold, 2320 ms on a new session of a running agent; `hostWarmUp` in `GET /api/sessions/{id}`. |
| Versions and rollout (step 4) | **Done with a difference.** The platform refuses a percentage split on one endpoint; canary is two agents chosen per session and team. Live: 50 % canary gave 8 of 14 sessions to the canary (the rest before the revision rolled over), rollback gave 8 of 8 stable once the revision settled. |
| azd and Bicep (step 6) | Hook, roles, `voiceRoute`, `Sessions` container added; `azd up` and two `azd deploy` ran in `zavaw3`. Destroy and rebuild **not run**. |
| No Azure DevOps credential in the host | **Test passes** against `src/Zava.Scrum.AgentHost`. |
| **G1 on the hosted runtime, first run** (three interleaved rounds, 35 to 36 turns per cell; **superseded by 4A below**) | **p50 holds** (model on +30 ms, +0.9 %; off +65 ms, +2.1 %). **p95 with the model on does not hold:** 5679 against 4720 ms (+20 %), worse in all three rounds; with the model off hosted was lower (4251 against 4594 ms). The slowest hosted turns were orchestration outliers with normal voice latency. Stopped as the prompt requires; default stays direct; options in ADR 0021. |
| G4 parity | Domain 397, Application 152, Infrastructure 85, Architecture 11, AgentHost 3, Api 132 pass, zero warnings. Bridge suite unchanged. The 10-step Teams rehearsal was **not run**. |

## Prompt 4A: G1 on the hosted route, settled (ADR 0021, "G1 settled")

| Item | Result |
| --- | --- |
| Interleaved comparison, direct and hosted, decision model on and off, six rounds, three concurrent standups per run, 201 to 211 turns per cell (`docs/gates/m11-p4a/`) | **Done.** Model on: direct p50 3197 / p95 4269, hosted 3239 / 4504. Model off: direct 2990 / 4604, hosted 3041 / 4246. |
| Paired and pooled differences (hosted minus direct) | p50 +42 ms (+1.3 %, interval -3.1 to +5.7 %) and +51 ms (+1.7 %, -1.9 to +6.0 %); p95 +235 ms (+5.5 %, -6.1 to +16.2 %) and -358 ms (-7.8 %, -16.3 to +18.9 %). Per-round p50 differences: hosted slower in 5 of 6 (model on) and 4 of 6 (off) rounds. |
| **G1 verdict** | **Holds on the point estimates in all four cells** (p50 within 5 %, p95 within 10 %); not proven inside the tolerance at 95 % (intervals reach +6 % at p50 and +16 to +19 % at p95). The first run's 20 % p95 was small-sample noise. Gate not tuned. |
| Slowest turns | With the model on the hosted tail is voice-dominated (62 % of the turn; voice median 3152 against 2667 ms), consistent with the relay hop; with the model off it is orchestration-dominated on both routes. The earlier "orchestration outliers" reading is corrected. |
| Decision | Hosted is a **documented option**; **direct stays the default**. Switch: `azd env set VOICE_ROUTE Hosted` and `azd provision`, or `VoiceLive__RelayEndpoint` on the API (docs/DEMO.md). |
| Defects found | Cards, follow-ups and bot activities are still single Cosmos documents and fail with 413 after about 90 standups (both routes); the harness missed the end of a standup in about a third of long runs (fixed in `RoomRun`). See ADR 0021. |
| 10-step Teams rehearsal | **Not run.** It needs the Teams app of this environment uploaded (a human gate in `docs/DEPLOY.md`; the app catalogue cannot be read with the current Graph permissions, so I could not confirm it) and people in a real meeting. Nothing was substituted. |

## Prompt 5B: agent identity (ADR 0022)

| Item | Result |
| --- | --- |
| Agent identity adopted (agentIdentity, blueprint) | **Verified live** in `zavaw3` by `agent-identity.ps1`. |
| No secret on the identity; none in the host source | **Verified** (Graph: no credentials; architecture test over `src/Zava.Scrum.AgentHost`). |
| Sponsor | **Verified** (`admin@`). |
| Agent sign-ins with agentType | **Verified** (5 recent rows, `agenticAppInstance`). |
| Conditional Access policies | **Not created, not tested** (human gate, DEPLOY.md). |
