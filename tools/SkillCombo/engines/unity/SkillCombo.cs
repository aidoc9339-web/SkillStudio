using System;
using UnityEngine;
#if UNITY_EDITOR
using UnityEditor;
using System.IO;
#endif

[CreateAssetMenu(menuName = "SkillCombo/Data")]
public class SkillCombo : ScriptableObject
{
    [Serializable] public class Skills {
        public string id;
        public string name;
        public double cooldownMs;
        public double stunMs;
        public double cost;
        public double gain;
    }
    [Serializable] public class Links {
        public string from;
        public string to;
        public double atMs;
        public bool reset;
    }
    [Serializable] public class Data {
        public double version;
        public double mana;
        public double regenPerSec;
        public string[] starters;
        public Skills[] skills;
        public Links[] links;
    }
    public Data data;
    public string ToJson() => JsonUtility.ToJson(data, true);

    public static Data Parse(string json) {
        Data lab = JsonUtility.FromJson<Data>(json);
        if (lab == null || lab.version != 1)
            throw new ArgumentException("Expected a v1 SkillCombo Data input");
        return lab;
    }

#if UNITY_EDITOR
    [MenuItem("Tools/SkillCombo/Import JSON as new asset")]
    public static void Import() {
        string path = EditorUtility.OpenFilePanel("Select validated specification", "", "json");
        if (path.Length == 0) return;
        Data parsed = Parse(File.ReadAllText(path));
        var asset = CreateInstance<SkillCombo>();
        asset.data = parsed;
        AssetDatabase.CreateAsset(asset, AssetDatabase.GenerateUniqueAssetPath("Assets/SkillCombo.asset"));
        AssetDatabase.SaveAssets();
        Selection.activeObject = asset;
    }
    [MenuItem("Tools/SkillCombo/Export selected specification")]
    public static void Export() {
        var asset = Selection.activeObject as SkillCombo;
        if (!asset) throw new ArgumentException("Select a SkillCombo asset");
        string path = EditorUtility.SaveFilePanel("Export specification", "", "spec", "json");
        if (path.Length > 0) File.WriteAllText(path, asset.ToJson());
    }
#endif
}
