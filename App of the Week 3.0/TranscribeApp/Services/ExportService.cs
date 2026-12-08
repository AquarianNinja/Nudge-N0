using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Text.Json;
using TranscribeApp.Models;

namespace TranscribeApp.Services;

public static class ExportService
{
    public static string ToSrt(List<WordStamp>? words, string fullText)
    {
        var sb = new StringBuilder();
        if (words is { Count: > 0 })
        {
            // Group words into caption cues: max 7 words or 4 seconds or 84 chars
            int idx = 1;
            var cue = new List<WordStamp>();
            foreach (var w in words)
            {
                cue.Add(w);
                var chars = cue.Sum(x => x.Text.Length + 1);
                var dur = w.End - cue[0].Start;
                var endPunct = w.Text.EndsWith('.') || w.Text.EndsWith('!') || w.Text.EndsWith('?');
                if (cue.Count >= 7 || dur >= 4.0 || chars >= 84 || endPunct)
                {
                    sb.AppendLine((idx++).ToString());
                    sb.AppendLine($"{Ts(cue[0].Start)} --> {Ts(cue[^1].End)}");
                    sb.AppendLine(string.Join(' ', cue.Select(x => x.Text)));
                    sb.AppendLine();
                    cue.Clear();
                }
            }
            if (cue.Count > 0)
            {
                sb.AppendLine((idx).ToString());
                sb.AppendLine($"{Ts(cue[0].Start)} --> {Ts(cue[^1].End)}");
                sb.AppendLine(string.Join(' ', cue.Select(x => x.Text)));
                sb.AppendLine();
            }
        }
        else
        {
            // No timestamps: one 5-second cue with the whole text
            sb.AppendLine("1");
            sb.AppendLine("00:00:00,000 --> 00:00:05,000");
            sb.AppendLine(fullText);
            sb.AppendLine();
        }
        return sb.ToString();
    }

    private static string Ts(double sec)
    {
        var t = TimeSpan.FromSeconds(Math.Max(0, sec));
        return $"{(int)t.Hours:00}:{(int)t.Minutes:00}:{(int)t.Seconds:00},{t.Milliseconds:000}";
    }

    public static string ToJson(string text, List<WordStamp> words) =>
        JsonSerializer.Serialize(new { text, words },
            new JsonSerializerOptions { WriteIndented = true });
}
