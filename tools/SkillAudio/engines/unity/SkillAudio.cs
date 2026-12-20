using System;
using UnityEngine;
#if UNITY_EDITOR
using UnityEditor;
using System.IO;
#endif

[CreateAssetMenu(menuName = "SkillAudio/Data")]
public class SkillAudio : ScriptableObject
{
    [Serializable] public class CuesItem {
        public string id;
        public double ms;
        public double durationMs;
        public double gainDb;
        public double peakDb;
        public double pan;
    }
    [Serializable] public class Data {
        public double version;
        public double voiceLimit;
        public double ceilingDb;
        public CuesItem[] cues;
    }
    public Data data;
    public string ToJson() => JsonUtility.ToJson(data, true);

    public static Data Parse(string json) {
        Data lab = JsonUtility.FromJson<Data>(json);
        if (lab == null || lab.version != 1)
            throw new ArgumentException("Expected a v1 SkillAudio input");
        return lab;
    }

#if UNITY_EDITOR
    [MenuItem("Tools/SkillAudio/Import JSON as new asset")]
    public static void Import() {
        string path = EditorUtility.OpenFilePanel("Select validated specification", "", "json");
        if (path.Length == 0) return;
        Data parsed = Parse(File.ReadAllText(path));
        var asset = CreateInstance<SkillAudio>();
        asset.data = parsed;
        AssetDatabase.CreateAsset(asset, AssetDatabase.GenerateUniqueAssetPath("Assets/SkillAudio.asset"));
        AssetDatabase.SaveAssets();
        Selection.activeObject = asset;
    }
    [MenuItem("Tools/SkillAudio/Export selected specification")]
    public static void Export() {
        var asset = Selection.activeObject as SkillAudio;
        if (!asset) throw new ArgumentException("Select a SkillAudio asset");
        string path = EditorUtility.SaveFilePanel("Export specification", "", "spec", "json");
        if (path.Length > 0) File.WriteAllText(path, asset.ToJson());
    }
#endif
}
