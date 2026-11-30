namespace Zava.Scrum.Domain.Voice;

/// <summary>A voice-activity segment moved to the talker Teams reported after the segment began.</summary>
/// <param name="From">Who the segment was first credited to.</param>
/// <param name="To">Who it belongs to.</param>
/// <param name="InProgress">Whether the segment is still being spoken, so floor control saw speech start for <paramref name="From"/>.</param>
public sealed record SpeakerCorrection(string From, string To, bool InProgress);

/// <summary>
/// Credits each voice-activity segment to a talker. In Teams the mixed audio carries no speaker, and voice activity starts before the
/// roster says who is talking, so a segment is first credited to the best guess and corrected when the roster event arrives.
/// A segment can be corrected while it is still being spoken and for a short grace period after it ends, because Teams reports the
/// talker late when the previous talker was still the dominant speaker. Transcripts arrive in segment order, so each one takes the
/// oldest uncollected segment.
/// </summary>
/// <param name="lookback">How long a roster event keeps naming the talker.</param>
/// <param name="correctionGrace">How long after a segment ended a roster event may still correct it.</param>
/// <param name="expiry">How long a segment waits for its transcript before it is dropped.</param>
public sealed class UtteranceSpeakers(TimeSpan? lookback = null, TimeSpan? correctionGrace = null, TimeSpan? expiry = null)
{
    private readonly TimeSpan _lookback = lookback ?? TimeSpan.FromSeconds(2);
    private readonly TimeSpan _correctionGrace = correctionGrace ?? TimeSpan.FromSeconds(2);
    private readonly TimeSpan _expiry = expiry ?? TimeSpan.FromSeconds(30);
    private readonly List<Segment> _segments = [];
    private string? _lastActiveId;
    private DateTimeOffset _lastEventAt;

    /// <summary>Gets the talker a roster event named a moment ago, otherwise the fallback.</summary>
    /// <param name="now">The current time.</param>
    /// <param name="fallback">The best guess without a roster event, normally the member whose turn it is.</param>
    /// <returns>The member id.</returns>
    public string Resolve(DateTimeOffset now, string fallback) =>
        Recent(now) is { } named ? named : fallback;

    /// <summary>Records a roster "speaking" event and corrects the latest segment when it was credited to someone else.</summary>
    /// <param name="memberId">Who the roster says is talking or stopped.</param>
    /// <param name="active">Whether they started (true) or stopped (false).</param>
    /// <param name="now">The current time.</param>
    /// <returns>The correction, or null when nothing changed.</returns>
    public SpeakerCorrection? Report(string memberId, bool active, DateTimeOffset now)
    {
        ArgumentNullException.ThrowIfNull(memberId);
        _lastEventAt = now;
        if (!active || memberId.Length == 0)
        {
            return null;
        }

        _lastActiveId = memberId;
        if (_segments.Count == 0 || _segments[^1] is not { Confirmed: false } latest || latest.EndedAt is { } ended && now - ended > _correctionGrace)
        {
            return null;
        }

        latest.Confirmed = true;
        if (latest.Speaker == memberId)
        {
            return null;
        }

        var correction = new SpeakerCorrection(latest.Speaker, memberId, latest.EndedAt is null);
        latest.Speaker = memberId;
        return correction;
    }

    /// <summary>Starts a segment.</summary>
    /// <param name="now">The current time.</param>
    /// <param name="fallback">The best guess without a roster event.</param>
    /// <returns>The talker the segment is first credited to.</returns>
    public string Begin(DateTimeOffset now, string fallback)
    {
        Prune(now);
        var named = Recent(now);
        var speaker = named ?? fallback;
        _segments.Add(new Segment(speaker, now) { Confirmed = named is not null });
        return speaker;
    }

    /// <summary>Marks the open segment as finished speaking.</summary>
    /// <param name="now">The current time.</param>
    public void End(DateTimeOffset now)
    {
        var open = _segments.LastOrDefault(s => s.EndedAt is null);
        if (open is not null)
        {
            open.EndedAt = now;
        }
    }

    /// <summary>Takes the talker for the next transcript.</summary>
    /// <param name="now">The current time.</param>
    /// <param name="fallback">Used when no segment is waiting.</param>
    /// <returns>The member id.</returns>
    public string Take(DateTimeOffset now, string fallback)
    {
        Prune(now);
        if (_segments.Count == 0)
        {
            return Resolve(now, fallback);
        }

        var first = _segments[0];
        _segments.RemoveAt(0);
        return first.Speaker;
    }

    private string? Recent(DateTimeOffset now) =>
        _lastActiveId is not null && now - _lastEventAt < _lookback ? _lastActiveId : null;

    private void Prune(DateTimeOffset now) =>
        _segments.RemoveAll(s => now - s.StartedAt > _expiry);

    private sealed class Segment(string speaker, DateTimeOffset startedAt)
    {
        public string Speaker { get; set; } = speaker;

        public DateTimeOffset StartedAt { get; } = startedAt;

        public DateTimeOffset? EndedAt { get; set; }

        public bool Confirmed { get; set; }
    }
}
