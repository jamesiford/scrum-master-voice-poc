import { Play, Plus, RefreshCw } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useTeamId } from '../../team/TeamContext';
import { getSession, listSessions, prepareStandup, startSession } from '../../api/client';
import { useApiAction } from '../../hooks/useApiAction';
import { useApiQuery } from '../../hooks/useApiQuery';
import { Badge, type Tone } from '../../ui/Badge';
import { Button } from '../../ui/Button';
import { EmptyState } from '../../ui/Feedback';
import { Field, Input } from '../../ui/Form';
import { PageHeader } from '../../ui/PageHeader';
import { Table } from '../../ui/Table';
import { Tabs } from '../../ui/Tabs';
import { DemoReseedPanel } from '../demo/DemoReseedPanel';
import { LivePanel } from '../live/LivePanel';
import { QueryStatus } from '../QueryStatus';
import { PreBriefView } from './PreBriefView';
import { SessionTimeline } from './SessionTimeline';

const statusTone: Record<string, Tone> = { Prepared: 'brand', Live: 'ok', Ended: 'neutral' };
const ceremonyLabel: Record<string, string> = {
  DailyScrum: 'Daily scrum',
  Retrospective: 'Retrospective',
};
const visibleSessions = 4;

export type SessionTab = 'prebrief' | 'live' | 'recap' | 'latency';

/** The tab that answers the question most likely asked of a session in this state. */
function defaultTab(status: string | undefined): SessionTab {
  return status === 'Live' ? 'live' : status === 'Ended' ? 'recap' : 'prebrief';
}

/**
 * Standups page: prepare a standup, start it, and follow one session through its pre-brief, live run, recap and latency (SPEC 13).
 * One session is selected at a time and each stage is a tab, so nothing needs scrolling to find.
 * @param props - The tab to open first (the old Live console link opens the Live tab).
 * @returns The page.
 */
export function SessionsPage({ initialTab }: { initialTab?: SessionTab }) {
  const teamId = useTeamId();
  const [selected, setSelected] = useState<string | null>(null);
  const [tab, setTab] = useState<SessionTab | null>(initialTab ?? null);
  const [showAll, setShowAll] = useState(false);
  const [minutes, setMinutes] = useState(15);
  const sessions = useApiQuery((signal) => listSessions(teamId, signal), teamId);
  const detail = useApiQuery((signal) => getSession(selected ?? '', signal), selected);
  const prepare = useApiAction(() => prepareStandup(teamId));
  const start = useApiAction((id: string, m: number | undefined) => startSession(id, m));

  const ordered = [...(sessions.data ?? [])].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
  const newest = ordered[0];
  useEffect(() => {
    if (!selected && newest) setSelected(newest.id);
  }, [selected, newest]);

  const select = (id: string, next: SessionTab | null = null) => {
    setSelected(id);
    setTab(next);
  };

  const onPrepare = async () => {
    const id = await prepare.run();
    if (id) {
      sessions.reload();
      select(id, 'prebrief');
    }
  };

  const onStart = async (id: string, kind: string) => {
    // A retrospective takes its own timebox (Retro:Minutes), not the standup field.
    const result = await start.run(id, kind === 'Retrospective' ? undefined : minutes);
    if (result) {
      window.open(result.roomUrl, '_blank');
      sessions.reload();
      detail.reload();
      setTab('live');
    }
  };

  const refresh = () => {
    sessions.reload();
    detail.reload();
  };

  const session = detail.data;
  const active = tab ?? defaultTab(session?.status);
  const rows = showAll ? ordered : ordered.slice(0, visibleSessions);

  return (
    <>
      <PageHeader
        title="Standups"
        description="Each session is one standup: a pre-brief built from Azure DevOps, the live run, and everything that was recorded."
        actions={
          <>
            <Field label="Timebox (min)" className="w-28">
              <Input
                type="number"
                min={1}
                value={String(minutes)}
                onChange={(e) => setMinutes(Math.max(1, Number(e.target.value) || 15))}
                aria-label="Timebox in minutes"
              />
            </Field>
            <Button
              variant="ghost"
              icon={<RefreshCw className="size-4" />}
              onClick={refresh}
              aria-label="Refresh"
            />
            <Button
              variant="primary"
              icon={<Plus className="size-4" />}
              disabled={prepare.busy}
              onClick={() => void onPrepare()}
            >
              Prepare now
            </Button>
          </>
        }
      />
      <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
        <QueryStatus
          loading={prepare.busy || start.busy || sessions.loading}
          error={prepare.error ?? start.error ?? sessions.error}
        />
        {sessions.data?.length === 0 && (
          <EmptyState
            title="No sessions yet"
            hint="Prepare a standup to build the pre-brief from the current sprint."
            action={
              <Button variant="primary" onClick={() => void onPrepare()}>
                Prepare now
              </Button>
            }
          />
        )}
        {ordered.length > 0 && (
          <div className="grid gap-2">
            <Table
              label="Sessions"
              headings={['Prepared', 'Ceremony', 'Status', 'Flagged items', '']}
            >
              {rows.map((s) => (
                <tr
                  key={s.id}
                  aria-selected={s.id === selected}
                  className={s.id === selected ? 'bg-brand-soft/40' : 'hover:bg-subtle/50'}
                >
                  <td className="px-4 py-3">{new Date(s.createdAt).toLocaleString()}</td>
                  <td className="px-4 py-3">{ceremonyLabel[s.kind] ?? s.kind}</td>
                  <td className="px-4 py-3">
                    <Badge tone={statusTone[s.status] ?? 'neutral'} dot>
                      {s.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">{s.flaggedItems}</td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <Button
                        size="sm"
                        variant={s.id === selected ? 'primary' : 'secondary'}
                        onClick={() => select(s.id)}
                      >
                        View
                      </Button>
                      {s.status === 'Prepared' && (
                        <Button
                          size="sm"
                          icon={<Play className="size-3.5" />}
                          disabled={start.busy}
                          onClick={() => void onStart(s.id, s.kind)}
                        >
                          Simulated Room
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </Table>
            {ordered.length > visibleSessions && (
              <div>
                <Button size="sm" variant="ghost" onClick={() => setShowAll((v) => !v)}>
                  {showAll ? 'Show the latest only' : `Show all ${ordered.length} sessions`}
                </Button>
              </div>
            )}
          </div>
        )}
        {selected && <QueryStatus loading={detail.loading && !session} error={detail.error} />}
        {selected && (
          <Tabs
            label="Session views"
            value={active}
            onChange={(id) => setTab(id as SessionTab)}
            tabs={[
              { id: 'prebrief', label: 'Pre-brief' },
              {
                id: 'live',
                label: 'Live',
                badge: session?.status === 'Live' ? 'Live' : undefined,
              },
              { id: 'recap', label: 'Recap and timeline' },
              { id: 'latency', label: 'Latency' },
            ]}
          >
            {active === 'prebrief' &&
              (session?.preBrief ? (
                <PreBriefView brief={session.preBrief} />
              ) : (
                <EmptyState title="No pre-brief" hint="This session has no pre-brief." />
              ))}
            {active === 'live' && (
              <LivePanel key={selected} sessionId={selected} view="live" onChanged={refresh} />
            )}
            {active === 'recap' &&
              (session && session.status !== 'Prepared' ? (
                <SessionTimeline session={session} />
              ) : (
                <EmptyState
                  title="Nothing recorded yet"
                  hint="The recap and timeline appear once the standup has run."
                />
              ))}
            {active === 'latency' && (
              <LivePanel key={selected} sessionId={selected} view="latency" onChanged={refresh} />
            )}
          </Tabs>
        )}
        <details className="rounded-xl border border-line bg-surface p-4">
          <summary className="cursor-pointer text-sm font-medium">Demo tools</summary>
          <div className="mt-4">
            <DemoReseedPanel
              onCompleted={() => {
                setSelected(null);
                setTab(null);
                sessions.reload();
              }}
            />
          </div>
        </details>
      </div>
    </>
  );
}
