import { RefreshCw } from 'lucide-react';
import { useTeamId } from '../../team/TeamContext';
import { getRoster, syncRoster } from '../../api/client';
import { useApiAction } from '../../hooks/useApiAction';
import { useApiQuery } from '../../hooks/useApiQuery';
import { Badge } from '../../ui/Badge';
import { Button } from '../../ui/Button';
import { EmptyState } from '../../ui/Feedback';
import { Table } from '../../ui/Table';
import { QueryStatus } from '../QueryStatus';

/**
 * Roster (SPEC 13), shown as a tab of the Team page. DEMO: members come from the seed file; PROD: the Azure DevOps team.
 * @returns The roster.
 */
export function RosterPanel() {
  const teamId = useTeamId();
  const roster = useApiQuery((signal) => getRoster(teamId, signal), teamId);
  const sync = useApiAction(() => syncRoster(teamId));

  const onSync = async () => {
    await sync.run();
    roster.reload();
  };

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-2xl text-sm text-muted">
          The people the agent calls on, in speaking order. Local edits survive a sync.
        </p>
        <Button
          variant="primary"
          icon={<RefreshCw className="size-4" />}
          disabled={sync.busy}
          onClick={() => void onSync()}
        >
          Sync roster
        </Button>
      </div>
      <div className="grid gap-6">
        <QueryStatus loading={roster.loading || sync.busy} error={sync.error ?? roster.error} />
        {roster.data?.length === 0 && (
          <EmptyState title="No members yet" hint="Sync the roster to load the team." />
        )}
        {roster.data && roster.data.length > 0 && (
          <Table label="Roster" headings={['Order', 'Name', 'Pronunciation', 'Key', 'Today']}>
            {roster.data.map((m) => (
              <tr key={m.id}>
                <td className="px-4 py-3 text-muted">{m.speakingOrder}</td>
                <td className="px-4 py-3 font-medium">{m.displayName}</td>
                <td className="px-4 py-3 text-muted">{m.pronunciation}</td>
                <td className="px-4 py-3 text-muted">{m.key}</td>
                <td className="px-4 py-3">
                  <Badge tone={m.active ? 'ok' : 'warn'} dot>
                    {m.active ? 'Present' : 'Absent'}
                  </Badge>
                </td>
              </tr>
            ))}
          </Table>
        )}
      </div>
    </>
  );
}
