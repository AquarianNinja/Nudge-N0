using System.Collections.Generic;
using System.Text.Json.Serialization;

namespace TranscribeApp.Models;

public sealed class ModelInfo
{
    [JsonPropertyName("key")] public string Key { get; set; } = "nano";
    [JsonPropertyName("id")] public string Id { get; set; } = "";
    [JsonPropertyName("label")] public string Label { get; set; } = "";
    [JsonPropertyName("status")] public string Status { get; set; } = "";

    public override string ToString() => $"{Label} ({Status})";
}

public sealed class EngineInfo
{
    [JsonPropertyName("device")] public string Device { get; set; } = "cpu";
    [JsonPropertyName("models")] public List<ModelInfo> Models { get; set; } = new();
}

public sealed class WordStamp
{
    [JsonPropertyName("text")] public string Text { get; set; } = "";
    [JsonPropertyName("start")] public double Start { get; set; }
    [JsonPropertyName("end")] public double End { get; set; }
}

public sealed class TranscribeResult
{
    [JsonPropertyName("text")] public string Text { get; set; } = "";
    [JsonPropertyName("words")] public List<WordStamp>? Words { get; set; }
    [JsonPropertyName("elapsed")] public double Elapsed { get; set; }
    [JsonPropertyName("duration")] public double Duration { get; set; }
    [JsonPropertyName("model")] public string Model { get; set; } = "nano";
}

public sealed class LiveEvent
{
    [JsonPropertyName("type")] public string Type { get; set; } = "";
    [JsonPropertyName("text")] public string Text { get; set; } = "";
    [JsonPropertyName("words")] public List<WordStamp>? Words { get; set; }
    [JsonPropertyName("audio_time")] public double AudioTime { get; set; }
}

public static class LanguageList
{
    // First entry is the auto-detect sentinel, matching the server's null convention
    public static readonly string[] Items =
        { "Auto-detect", "ar", "de", "el", "en", "es", "fr", "it", "ja", "ko", "nl", "pl", "pt", "vi", "zh" };
}
