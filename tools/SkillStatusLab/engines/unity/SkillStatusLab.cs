using System;
using UnityEngine;
#if UNITY_EDITOR
using UnityEditor;
using System.IO;
#endif

[CreateAssetMenu(menuName = "SkillStatusLab/Data")]
public class SkillStatusLab : ScriptableObject
{
    [Serializable] public class DefinitionsItem {
        public string id;
        public string kind;
        public double power;
        public double durationMs;
        public double tickMs;
        public double cap;
        public string policy;
    }
    [Serializable] public class EventsItem {
        public double ms;
        public string action;
        public string status;
        public string target;
        public double amount;
    }
    [Serializable] public class Data {
        public double version;
        public double durationMs;
        public double hp;
        public double enemyHp;
        public DefinitionsItem[] definitions;
        public EventsItem[] events;
    }
    public Data data;
    public string ToJson() => JsonUtility.ToJson(data, true);

    public static Data Parse(string json) {
        Data lab = JsonUtility.FromJson<Data>(json);
        if (lab == null || lab.version != 1)
            throw new ArgumentException("Expected a v1 SkillStatusLab input");
        return lab;
    }

#if UNITY_EDITOR
    [MenuItem("Tools/SkillStatusLab/Import JSON as new asset")]
    public static void Import() {
        string path = EditorUtility.OpenFilePanel("Select validated specification", "", "json");
        if (path.Length == 0) return;
        Data parsed = Parse(File.ReadAllText(path));
        var asset = CreateInstance<SkillStatusLab>();
        asset.data = parsed;
        AssetDatabase.CreateAsset(asset, AssetDatabase.GenerateUniqueAssetPath("Assets/SkillStatusLab.asset"));
        AssetDatabase.SaveAssets();
        Selection.activeObject = asset;
    }
    [MenuItem("Tools/SkillStatusLab/Export selected specification")]
    public static void Export() {
        var asset = Selection.activeObject as SkillStatusLab;
        if (!asset) throw new ArgumentException("Select a SkillStatusLab asset");
        string path = EditorUtility.SaveFilePanel("Export specification", "", "spec", "json");
        if (path.Length > 0) File.WriteAllText(path, asset.ToJson());
    }
#endif
}
