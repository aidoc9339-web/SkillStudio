using System;
using UnityEngine;
#if UNITY_EDITOR
using UnityEditor;
using System.IO;
#endif

[CreateAssetMenu(menuName = "SkillRegression/Data")]
public class SkillRegression : ScriptableObject
{
    [Serializable] public class BeforeItem {
        public string id;
        public string name;
        public double damage;
        public double mana;
        public double cooldownMs;
        public double hits;
    }
    [Serializable] public class AfterItem {
        public string id;
        public string name;
        public double damage;
        public double mana;
        public double cooldownMs;
        public double hits;
    }
    [Serializable] public class Data {
        public double version;
        public double tolerancePct;
        public BeforeItem[] before;
        public AfterItem[] after;
    }
    public Data data;
    public string ToJson() => JsonUtility.ToJson(data, true);

    public static Data Parse(string json) {
        Data lab = JsonUtility.FromJson<Data>(json);
        if (lab == null || lab.version != 1)
            throw new ArgumentException("Expected a v1 SkillRegression input");
        return lab;
    }

#if UNITY_EDITOR
    [MenuItem("Tools/SkillRegression/Import JSON as new asset")]
    public static void Import() {
        string path = EditorUtility.OpenFilePanel("Select validated specification", "", "json");
        if (path.Length == 0) return;
        Data parsed = Parse(File.ReadAllText(path));
        var asset = CreateInstance<SkillRegression>();
        asset.data = parsed;
        AssetDatabase.CreateAsset(asset, AssetDatabase.GenerateUniqueAssetPath("Assets/SkillRegression.asset"));
        AssetDatabase.SaveAssets();
        Selection.activeObject = asset;
    }
    [MenuItem("Tools/SkillRegression/Export selected specification")]
    public static void Export() {
        var asset = Selection.activeObject as SkillRegression;
        if (!asset) throw new ArgumentException("Select a SkillRegression asset");
        string path = EditorUtility.SaveFilePanel("Export specification", "", "spec", "json");
        if (path.Length > 0) File.WriteAllText(path, asset.ToJson());
    }
#endif
}
