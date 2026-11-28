# ADR 0047: Diagnose hosted project recreation before claiming G8

Date: 2026-11-28
Status: Bounded investigation complete; G8 unresolved, no lifecycle repair claimed

## Attempt2: separate the namespace from hosted runtime and ARM identity

The continuation uses two new discriminating hypotheses, not another
unchanged SDK retry, authentication loop or quiet-period poll.
An actual prompt agent, with a deployed GlobalStandard gpt-4.1-mini
2025-04-14 model at capacity1, creates and reads successfully in35.382seconds.
No model invocation or hosted container is used. Exact agent deletion,
model deletion, child deletion, parent deletion and purge complete
in89.229seconds, with each absence read back. Immediate same-name
recreation has new account/project internal IDs but prompt-agent version
creation and read both return404 `Project not found`,22.357seconds overall.
The failure therefore does not require hosted-agent container execution,
image authentication, the hosted SDK or hosted-specific runtime state.

After a further78.412second exact-owned diagnostic disposal/purge, the
same account/project/agent/model names are recreated in a different
owned resource group. The full parent ARM resource ID now differs,
but both prompt creation and read still return404,17.650seconds overall.
This is an immediate creation control, not a new three-hour persistence
measurement. Merely changing resource group does not establish a repair;
the failure is not confined to reusing the identical full ARM resource ID.
All three account/project/model control-plane creations succeed.
Resource Health is Unknown for all three, not asserted Available.
The third incarnation is purged in79.280seconds; both groups and their
recorded deleted-account names are confirmed absent.

The orthogonal control separates the reused account resource name
from its custom subdomain, which previous experiments kept identical.
Reused account name/fresh advertised subdomain returns creation/read404
in18.125seconds; fresh account name/reused advertised subdomain also
returns creation/read404 in21.414seconds. Their purges take83.366/81.414seconds
and the exact owned third group/two recorded deleted-account names are absent.
The fresh account/fresh unequal-subdomain positive control succeeds:
creation/read200 in31.561seconds, then exact teardown/purge87.570seconds.
Thus unequal names themselves are a working configuration, not the
explanation for both cross-name failures. Neither changing only the
account name nor changing only its endpoint alias establishes recovery.
This narrows the retained namespace association to reused account/endpoint
aliases across incarnations, but does not prove one specific backend key,
cache, tombstone or directory mechanism. Each incarnation has one actual
creation/read pair; the new failures are immediate, not new long-window
persistence measurements. Four unique owned groups and five scoped
deleted-account names are absent after the experiments.
[Current custom-subdomain guidance](https://learn.microsoft.com/azure/ai-services/cognitive-services-custom-subdomains)
says the subdomain is immutable after creation. Any changed-domain result
is diagnostic only: rotating endpoints or resource names between G8 cycles
would not satisfy the requirement. No reset operation, cache implementation
or safe same-input hook repair is inferred from these observations.
The [attempt2 request ledger](../gates/g8-proof-4-attempt2-evidence.json)
retains every new iteration separately from the completed attempt1 ledger.

All three required builds pass: .NET37.258seconds wall time with zero
warnings/errors, portal24.746seconds and bridge16.561seconds. No full suites
or protected-environment latency probes are rerun. Token-priced capacity1,
S0 accounts/projects and resource groups add USD0/hour fixed; inference0
and hosted sessions0. Existing portal chunk-size advice remains visible.
No shipped runtime, infrastructure, roles, consent or defaults change.

All new bounded hypotheses and their positive control are complete.
G8 remains failed0/2 and the repair/full proof portion remains incomplete.
Current capability-host documentation describes project hosts with BYO
Cosmos DB, storage and search connections; it does not establish a Basic
namespace-reset operation. No missing connections, unsupported reset,
retained parent, alias rotation or extra infrastructure is invented.
Consequently no hook repair is shipped and no zavag9 full cycle is attempted.
The separate exact consent-authority human action remains in DEPLOY.md.
Two private harness defects are corrected before the relevant account
creation: malformed read-only preflight400, and a single-element allowlist
guard failure followed by disposal of its empty group. Both remain in the
ledger/limitations, not classified as platform failures.

## Scope and established evidence

The fourth G8 attempt targets fresh `zavag9` in westus3. The teardown
and native deployment guards move from the retired `zavag8` proof to that
exact environment, resource group and subscription. Protected zavaw3 and
mcm remain untouched; Direct/Acs/Share and Simulated Room remain defaults.
No Application use case, endpoint, Domain rule or approval invariant changes.

The old zavag8 Agent Service lookup still returns HTTP404 at13:47:21UTC,
more than thirteen hours after its second recreation. ARM Resource Health
is Available, but that does not establish data-plane readiness. Model
deployment listing returns200 while hosted management returns404; new
preview-header and default-project-alias probes do not repair the path.
Both `Project not found` and `Subdomain does not map to a resource`
responses are retained rather than treating every404 as absent agents.

Minimal experiments use only owned `rg-zava-g8b-repro-e31974b3` in westus3,
S0 Foundry accounts and projects, with existing code-defined relay image
metadata. No model deployment, hosted invocation, VM or fixed-throughput
resource is added. Agent creation is not proof of invocation or G8.
Initial agent version creates succeed in17.25/17.56seconds; direct parent
deletion refuses409 `CannotDeleteResource` until projects are deleted.
The harness is corrected to the supported child-before-parent order.
A fresh project's initial404 recovers without a write, so an immediate
post-create404 alone is not the repeated-lifecycle defect.

## Current documented contract

[Recover or purge](https://learn.microsoft.com/azure/ai-services/recover-purge-resources)
documents48-hour account soft deletion and purge for same-name reuse.
[Create projects](https://learn.microsoft.com/azure/foundry/how-to/create-projects)
requires awaiting each project deletion before account deletion.
[Capability hosts](https://learn.microsoft.com/azure/foundry/agents/concepts/capability-hosts)
are optional for Microsoft-managed storage, not a mandatory hosted fix.
[Disaster recovery](https://learn.microsoft.com/azure/foundry/how-to/agent-service-disaster-recovery)
explicitly excludes Basic mode; its Standard-mode recovery durations and
capability reset are not automatically applicable to this footprint.
Machine Learning soft-delete rules do not prove an invisible workspace
tombstone: the supported owned-group inventory is empty.

## Decision and outstanding proof

Further isolated reads distinguish a missing resource from a stale route,
but do not yet establish the provider's internal cause. Recreated account A
has new account/project internal IDs; a changed project name under A and
the original project name under new account B return200, while the exact
recreated account/project tuple returns404. API-version changes do not fix
it. The account-advertised `cognitiveservices.azure.com` frontend initially
returns200 for A and the old zavag8 project when `services.ai.azure.com`
returns404. Actual hosted creation on A succeeds20.35seconds through that
frontend, but its version fails image authentication without the project
identity's AcrPull role: metadata creation is not an active deployment.

An independently primed account C tests changing frontends. Its actual SDK
version1 becomes Active in32943ms,
first minimal create-to-readback60.791seconds, with only project AcrPull
on the owned existing registry. Supported child/account deletion and purge
take84.251seconds. Immediate same-name recreation then returns404 through
both frontend read prechecks. Its second SDK create was not executed, so
this is not an end-to-end failed SDK cycle or a definitive alias disproof.
The experimental endpoint setting and template changes are removed before
publication; no alternate hostname, fallback or name rotation is shipped.
This is not two successful minimal or full cycles.

The ten-minute post-purge quiet variant also initially returns404.
The deleted-name experiment encounters actual DNS NXDOMAIN, then a
subsequent DNS read resolves again without account recreation. A single
DNS failure is not a verified global name-release predicate. Stable release
and the current registered/documented ARM API2026-11-01 are separate
bounded experiments, not accepted repairs. The original two-minute
project polls and ten-minute privilege reads completed their bounds below.

Two stable NXDOMAIN samples for both old R domains, two minutes apart,
plus active/deleted account ARM404, still produce404 after exact-name
recreation. DNS release is therefore not the repair. Current ARM lifecycle
E produces first Active31820ms/create57.991seconds/purge80.409seconds,
then52/52 second reads404. An account-only documented Agents capability host
on C provisions Succeeded in1.50/0.58seconds but leaves project404.
No project BYO host or added storage is used or shipped. The deployer
already inherits Foundry User and Owner. ARM advertises no backing
`amlWorkspace` link, so there is no discovered customer-owned workspace
to purge. Fixed non-default F is first Active32839ms/create68.753seconds;
parent DELETE504 is resolved by absence readback before purge/recreation,
not a blind retry. Its second target fails52/52 reads. Independently active
G waits for exact Project-not-found after child deletion before parent
deletion: create65.179seconds/purge90.892seconds, then52/52 second failures.
Previously unprimed F default-project Agents lookup returns200, while its
used target404; Connections/deployments on recreated C return200 while
Agents404. Request revalidation/hosted preview headers do not repair C.
This narrows the service/lifetime failure without proving a hidden cache
or workspace mechanism. Current scoped AppLens does not support Foundry.
The documented older purge API fails52/52 second reads. Project-only I
preserves parent internalId and reaches two actual Active cycles in
51.173/101.322seconds, child teardown12.840seconds. This is not full empty
credit. Resetting failed G's child under its current parent still fails.
The used Agents namespace's parent-incarnation boundary is now measured;
the internal implementation cause is not. Documented container GET/stop
on first Active T return404, so no completed-stop lifecycle result exists.
Original A/Q polling encounters401 near token expiry; standard renewal
restores authorised404. UTC-expiry checks resume their original deadlines
without an authentication loop, role change or invented missing samples.

An equivalent scoped Foundry User refresh on E fails53/53 Agents reads,
including its prerequisite, and is removed with ARM404 readback at15:04:07UTC.
It adds no entitlement beyond the inherited role and is not shipped.
Owned C Audit collection returns zero rows after six failed Agents reads:
neither the internal cause nor Agents Audit emission is established.
Authoritative H subdomain availability succeeds twice/two minutes apart
after active/deleted absence,121.715seconds; its third incarnation fails
52/52 lookup reads. This disproves domain-reservation release as the repair,
not a possible undocumented Agent Service propagation mechanism.
Supported endpoint disable204/state-disabled200 and explicit last-version
delete200 on T leave a live empty project. Subsequent generic Agent-not-found
DELETE404 is rejected, not relaxed in the shipped hook. The separate
same-name recreation still fails52/52 after live-project200/empty readback.
Documented account recovery201 without purge preserves failed E's current
parent internalId149a6e3c69374c92a7c347df422857b8; its same-name recreated child
also fails52/52. Neither operation repairs the namespace or earns full
empty credit. No failed diagnostic is added to the templates or hooks.
Successful Connections/deployments controls followed by900seconds and
another metadata-only Audit query still return zero rows. Public Q&A reports
related project-local Agent Service failures, but is not a reproduction or
an authoritative repair for this lifecycle. Current documented capability
settings redirect to environment setup; they do not document a Basic-mode
namespace-reset operation. Final source builds pass again, solution
36.921seconds/zero warnings/errors, with18/21 focused checks. Exact server-side
principal/Global-Administrator filtering returns zero assignments/no next
page at15:39:23UTC; the original privileged read window completed below.

Further H evidence changes the interpretation: despite failed primary
lookup, a first direct v1 POST creates version1 in23.510seconds with a new
blueprint/default identity. Immediate primary version read returns
Project-not-found, while the alternate version read returns200/Active.
This demonstrates read/write/frontend divergence and corrects the earlier
read-precheck proxy. Fresh actual SDK create-first controls on both
frontends now test the complete same-name minimal lifecycle. Their outcomes
are negative: U first Active32810ms/create57.969seconds/purge84.967seconds,
V first Active31511ms/create-to-Active51.131seconds/purge82.249seconds; both second actual
SDK CreateAgentVersion calls return404 Project-not-found, without a list
precheck. H's completed paired readback has26/26 primary404 and26/26 alternate
Active responses. It is a different incarnation/time control, not a raw REST
repair: U's first direct raw POST on its exact SDK-failed incarnation also
returns404 in0.482seconds. Local pre-transport capture confirms SDK v1 and
the same hosted definition/protocols; credential claim metadata confirms the
same tenant, caller and AI audience as explicit CLI. No SDK-only defect or
safe lifecycle fix is established. No repair is shipped or full-cycle credit
assigned. Recorded identities are retained; no CLI token is used
against Agent Identity management APIs, which current Learn rejects.
Changing only U's agent name also returns404 in0.699seconds. Exact
first-C directory audit filters return4 blueprint-principal and6 default
instance entries; each includes successful hard-delete around14:00:42-
14:00:43UTC, before project/account purge. This narrows a retained
per-agent-principal hypothesis, but is not current object readback or proof
that every related application/shared-project identity was removed.
Only ordinary AuditLog reads were used, not Agent Identity management.
Current operator recovery guidance still applies to Standard/BYO storage;
its destructive capability-host reset is not a documented Basic reset.
Project-owner audit associations identify two application targets and a
further related principal without an identity-management call. Seven
unique owned targets yield36 audit entries: all three agent-associated
principals and both applications record successful hard-delete before
parent purge; old project/account managed principals record removal.
This is recorded operation evidence, not current directory-object absence.
Neither an undeleted per-agent application nor an unremoved observed
principal is established as the namespace cause.
The original privileged read window completes19/19 successful requests
from13:49:05.598 to16:49:36.859UTC,10831.262seconds, without observing Global
Administrator. The final exact-principal GA/PRA query follows the remaining
original A/Q lookup controls. The separate fresh consent refusal remains;
no writes are repeated merely because a read succeeded.
A's original deadline completes at16:54:27.544UTC after10801.987seconds:
89 actual v1 samples,88 Project-not-found and one expired-token401.
The renewal gap remains explicit; no91/91 denominator is invented.
Its first primary creation on this current incarnation, after the entire
original window, still returns404. Q's original window completes at17:04:06.851UTC after10801.147seconds,
also89 actual v1 samples/88 Project-not-found/one expired-token401.
Both first primary creations after their complete original windows still
return404,0.449/0.477seconds. The final exact-principal directory read
at17:04:37.496UTC returns four roles/no next page, neither GA nor PRA.
No additional consent write or Agent Identity management call is made.

Authorised disposal completes after all study dependencies: the scratch
30-resource group/all14 recorded active/deleted Foundry names are absent
in1140.563seconds, and retired zavag8's26-resource group/one Foundry name
are absent in1564.758seconds, completed17:51:11UTC. Exact owned inventory,
tags and location are checked before either group deletion. A private
guard's JSON-escaped apostrophe caused a false named-agent-absence rejection;
parsing the error corrected it without relaxing semantics or replaying
successful deletes. Zavag9 group404 at17:51:12UTC confirms no provisioned
VM, not a deallocation. No complete directory cascade or soft-deleted
Key Vault absence is claimed. Disposal is not the shipped G8 down hook
and earns zero full-cycle credit. Bounded evidence collection is complete;
the implementation cause/safe repair remain unproven, so neither full
zavag9 cycle was attempted. The provider failure is independent of
the separate consent authority gate, not a human-only blocked result.

The [sanitised machine evidence](../gates/g8-proof-4-evidence.json)
retains each request, outcome, duration and observed identity change.
Current unauthenticated Azure Retail Prices API westus3 meters are
USD0.0994/vCPU-hour and0.0118/GiB-hour, or0.1230 for the test's
1CPU/2GiB per aggregate active-session-hour. Actual billing is not
established; no hosted invocation or new model deployment is run.

The only additional published correction is fail-closed teardown:
an exact requested-agent `not_found` response can prove absence;
project, workspace, subdomain and unrelated-agent404s cannot. Eighteen
focused checks pass. All three current source builds pass, solution
zero warnings/errors. The isolated hosted SDK retains its existing
NU1603 dependency-resolution warning; Bicep retains its existing
observability dependsOn warning. Neither is hidden as a lifecycle success.

Do not ship speculative waits, name rotation, capability hosts, broad roles
or a success-shaped teardown bypass. Completed immediate/ten-minute quiet
period, confirmed project-deletion, project/account-name and API-version
controls do not establish a repair. Both original two-minute lookup
windows ran for three hours with actual samples/gaps preserved above.
Any continuation needs new causal evidence before a repair and two full
empty cycles; repeating exhausted unchanged probes is not the next action.
The gate table and DEPLOY instructions retain actual samples, failed
variants and automated wait durations.

Fresh portal registration succeeds, but actual delegated consent refuses
HTTP403 `Authorization_RequestDenied` at13:48:13UTC, request
`bedbc1ba-13c5-4c61-ad2a-b2f54914761e`: `Insufficient privileges to complete
the operation.` Privileged reads completed every ten minutes for three
hours; no token loop, policy change or unrelated role grant was performed.
This is separate from the hosted-project defect. All three source builds
pass, .NET zero warnings/errors; no full suites are run.
