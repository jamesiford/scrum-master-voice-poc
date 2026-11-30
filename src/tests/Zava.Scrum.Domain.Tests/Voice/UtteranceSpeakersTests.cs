using Zava.Scrum.Domain.Voice;

namespace Zava.Scrum.Domain.Tests.Voice;

public sealed class UtteranceSpeakersTests
{
    private static readonly DateTimeOffset T0 = new(2026, 11, 30, 5, 0, 0, TimeSpan.Zero);

    private static DateTimeOffset At(double seconds) => T0.AddSeconds(seconds);

    [Fact]
    public void Begin_NoRosterEvent_CreditsTheFallback()
    {
        var speakers = new UtteranceSpeakers();

        Assert.Equal("m-maya", speakers.Begin(At(0), "m-maya"));
    }

    [Fact]
    public void Begin_RosterEventJustBefore_CreditsThatTalker()
    {
        var speakers = new UtteranceSpeakers();
        speakers.Report("m-daniel", true, At(0));

        Assert.Equal("m-daniel", speakers.Begin(At(0.5), "m-maya"));
        Assert.Null(speakers.Report("m-daniel", true, At(1)));
    }

    [Fact]
    public void Report_AfterSegmentBegan_MovesItToTheRealTalker()
    {
        var speakers = new UtteranceSpeakers();
        speakers.Begin(At(0), "m-maya");

        var correction = speakers.Report("m-daniel", true, At(1));

        Assert.Equal(new SpeakerCorrection("m-maya", "m-daniel", InProgress: true), correction);
        speakers.End(At(8));
        Assert.Equal("m-daniel", speakers.Take(At(9), "m-maya"));
    }

    [Fact]
    public void Report_LongSegmentStillOpen_IsCorrectedWhenTeamsReportsTheTalkerLate()
    {
        var speakers = new UtteranceSpeakers();
        speakers.Begin(At(0), "m-maya");

        var correction = speakers.Report("m-daniel", true, At(6));

        Assert.Equal(new SpeakerCorrection("m-maya", "m-daniel", InProgress: true), correction);
    }

    [Fact]
    public void Report_LongAfterTheSegmentEnded_LeavesItAlone()
    {
        var speakers = new UtteranceSpeakers();
        speakers.Begin(At(0), "m-maya");
        speakers.End(At(2));

        Assert.Null(speakers.Report("m-daniel", true, At(5)));
        Assert.Equal("m-maya", speakers.Take(At(6), "m-maya"));
    }

    [Fact]
    public void Report_AfterSegmentEnded_CorrectsTheRecordButNotTheFloor()
    {
        var speakers = new UtteranceSpeakers();
        speakers.Begin(At(0), "m-maya");
        speakers.End(At(1.5));

        var correction = speakers.Report("m-daniel", true, At(2));

        Assert.Equal(new SpeakerCorrection("m-maya", "m-daniel", InProgress: false), correction);
    }

    [Fact]
    public void Report_ConfirmedSegment_IsNotMovedByAnotherTalker()
    {
        var speakers = new UtteranceSpeakers();
        speakers.Report("m-daniel", true, At(0));
        speakers.Begin(At(0.5), "m-maya");

        Assert.Null(speakers.Report("m-admin", true, At(1)));
        Assert.Equal("m-daniel", speakers.Take(At(2), "m-maya"));
    }

    [Fact]
    public void Report_StopEvent_NeverCorrects()
    {
        var speakers = new UtteranceSpeakers();
        speakers.Begin(At(0), "m-maya");

        Assert.Null(speakers.Report("m-daniel", false, At(1)));
        Assert.Equal("m-maya", speakers.Take(At(2), "m-maya"));
    }

    [Fact]
    public void Take_BackToBackSegments_ReturnsEachTranscriptsOwnTalker()
    {
        var speakers = new UtteranceSpeakers();
        speakers.Begin(At(0), "m-maya");
        speakers.Report("m-daniel", true, At(0.8));
        speakers.End(At(9));
        speakers.Begin(At(9.4), "m-maya");
        speakers.Report("m-admin", true, At(10));
        speakers.End(At(19));

        Assert.Equal("m-daniel", speakers.Take(At(10.5), "m-maya"));
        Assert.Equal("m-admin", speakers.Take(At(20), "m-maya"));
    }

    [Fact]
    public void Take_SegmentNeverTranscribed_ExpiresInsteadOfShiftingEveryLaterTranscript()
    {
        var speakers = new UtteranceSpeakers();
        speakers.Begin(At(0), "m-daniel");
        speakers.End(At(1));
        speakers.Begin(At(60), "m-maya");
        speakers.End(At(62));

        Assert.Equal("m-maya", speakers.Take(At(64), "m-admin"));
    }

    [Fact]
    public void Take_NoSegment_FallsBackToTheRecentTalkerThenTheFallback()
    {
        var speakers = new UtteranceSpeakers();

        Assert.Equal("m-admin", speakers.Take(At(0), "m-admin"));
        speakers.Report("m-daniel", true, At(1));
        Assert.Equal("m-daniel", speakers.Take(At(1.5), "m-admin"));
        Assert.Equal("m-admin", speakers.Take(At(10), "m-admin"));
    }
}
