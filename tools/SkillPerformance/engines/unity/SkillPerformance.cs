using System;
using UnityEngine;
#if UNITY_EDITOR
using UnityEditor;
using System.IO;
#endif

[CreateAssetMenu(menuName = "SkillPerformance/Data")]
public class SkillPerformance : ScriptableObject
{
    [Serializable] public class FramesItem {
        public double frame;
        public double ms;
        public double cpuMs;
        public double gpuMs;
        public double particles;
        public double draws;
        public string active;
    }
    [Serializable] public class Data {
        public double version;
        public double targetFps;
        public double particleLimit;
        public double drawLimit;
        public FramesItem[] frames;
    }
    public Data data;
    public string ToJson() => JsonUtility.ToJson(data, true);

    public static Data Parse(string json) {
        Data lab = JsonUtility.FromJson<Data>(json);
        if (lab == null || lab.version != 1)
            throw new ArgumentException("Expected a v1 SkillPerformance input");
        return lab;
    }

#if UNITY_EDITOR
    [MenuItem("Tools/SkillPerformance/Import JSON as new asset")]
    public static void Import() {
        string path = EditorUtility.OpenFilePanel("Select validated specification", "", "json");
        if (path.Length == 0) return;
        Data parsed = Parse(File.ReadAllText(path));
        var asset = CreateInstance<SkillPerformance>();
        asset.data = parsed;
        AssetDatabase.CreateAsset(asset, AssetDatabase.GenerateUniqueAssetPath("Assets/SkillPerformance.asset"));
        AssetDatabase.SaveAssets();
        Selection.activeObject = asset;
    }
    [MenuItem("Tools/SkillPerformance/Export selected specification")]
    public static void Export() {
        var asset = Selection.activeObject as SkillPerformance;
        if (!asset) throw new ArgumentException("Select a SkillPerformance asset");
        string path = EditorUtility.SaveFilePanel("Export specification", "", "spec", "json");
        if (path.Length > 0) File.WriteAllText(path, asset.ToJson());
    }
#endif
}
