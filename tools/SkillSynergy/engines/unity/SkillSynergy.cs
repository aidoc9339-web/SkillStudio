using System;
using UnityEngine;
#if UNITY_EDITOR
using UnityEditor;
using System.IO;
#endif

[CreateAssetMenu(menuName = "SkillSynergy/Data")]
public class SkillSynergy : ScriptableObject
{
    [Serializable] public class SkillsItem {
        public string id;
        public string name;
        public double damage;
        public double mana;
        public double cooldownMs;
        public double hits;
        public double uptimePct;
    }
    [Serializable] public class EffectsItem {
        public string from;
        public string to;
        public double bonusPct;
    }
    [Serializable] public class Data {
        public double version;
        public double manaPerSec;
        public double maxSize;
        public double limit;
        public double warningPct;
        public SkillsItem[] skills;
        public EffectsItem[] effects;
    }
    public Data data;
    public string ToJson() => JsonUtility.ToJson(data, true);

    public static Data Parse(string json) {
        Data lab = JsonUtility.FromJson<Data>(json);
        if (lab == null || lab.version != 1)
            throw new ArgumentException("Expected a v1 SkillSynergy input");
        return lab;
    }

#if UNITY_EDITOR
    [MenuItem("Tools/SkillSynergy/Import JSON as new asset")]
    public static void Import() {
        string path = EditorUtility.OpenFilePanel("Select validated specification", "", "json");
        if (path.Length == 0) return;
        Data parsed = Parse(File.ReadAllText(path));
        var asset = CreateInstance<SkillSynergy>();
        asset.data = parsed;
        AssetDatabase.CreateAsset(asset, AssetDatabase.GenerateUniqueAssetPath("Assets/SkillSynergy.asset"));
        AssetDatabase.SaveAssets();
        Selection.activeObject = asset;
    }
    [MenuItem("Tools/SkillSynergy/Export selected specification")]
    public static void Export() {
        var asset = Selection.activeObject as SkillSynergy;
        if (!asset) throw new ArgumentException("Select a SkillSynergy asset");
        string path = EditorUtility.SaveFilePanel("Export specification", "", "spec", "json");
        if (path.Length > 0) File.WriteAllText(path, asset.ToJson());
    }
#endif
}
