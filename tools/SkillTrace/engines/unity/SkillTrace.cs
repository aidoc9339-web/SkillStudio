using System;
using UnityEngine;
#if UNITY_EDITOR
using UnityEditor;
using System.IO;
#endif

[CreateAssetMenu(menuName = "SkillTrace/Data")]
public class SkillTrace : ScriptableObject
{
    [Serializable] public class SkillsItem {
        public string id;
        public string name;
        public double damage;
        public double mana;
        public double cooldownMs;
        public double hits;
    }
    [Serializable] public class EventsItem {
        public double ms;
        public string kind;
        public string cast;
        public string skill;
        public string actor;
        public string target;
        public string token;
        public double value;
    }
    [Serializable] public class Data {
        public double version;
        public SkillsItem[] skills;
        public EventsItem[] events;
    }
    public Data data;
    public string ToJson() => JsonUtility.ToJson(data, true);

    public static Data Parse(string json) {
        Data lab = JsonUtility.FromJson<Data>(json);
        if (lab == null || lab.version != 1)
            throw new ArgumentException("Expected a v1 SkillTrace input");
        return lab;
    }

#if UNITY_EDITOR
    [MenuItem("Tools/SkillTrace/Import JSON as new asset")]
    public static void Import() {
        string path = EditorUtility.OpenFilePanel("Select validated specification", "", "json");
        if (path.Length == 0) return;
        Data parsed = Parse(File.ReadAllText(path));
        var asset = CreateInstance<SkillTrace>();
        asset.data = parsed;
        AssetDatabase.CreateAsset(asset, AssetDatabase.GenerateUniqueAssetPath("Assets/SkillTrace.asset"));
        AssetDatabase.SaveAssets();
        Selection.activeObject = asset;
    }
    [MenuItem("Tools/SkillTrace/Export selected specification")]
    public static void Export() {
        var asset = Selection.activeObject as SkillTrace;
        if (!asset) throw new ArgumentException("Select a SkillTrace asset");
        string path = EditorUtility.SaveFilePanel("Export specification", "", "spec", "json");
        if (path.Length > 0) File.WriteAllText(path, asset.ToJson());
    }
#endif
}
