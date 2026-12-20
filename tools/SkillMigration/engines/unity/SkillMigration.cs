using System;
using UnityEngine;
#if UNITY_EDITOR
using UnityEditor;
using System.IO;
#endif

[CreateAssetMenu(menuName = "SkillMigration/Data")]
public class SkillMigration : ScriptableObject
{
    [Serializable] public class SkillsItem {
        public string id;
        public string name;
        public double x;
        public double y;
        public double z;
        public double radius;
        public double cooldown;
        public double damage;
        public double mana;
        public double hits;
    }
    [Serializable] public class Data {
        public double version;
        public string source;
        public string target;
        public double pixelsPerMeter;
        public SkillsItem[] skills;
    }
    public Data data;
    public string ToJson() => JsonUtility.ToJson(data, true);

    public static Data Parse(string json) {
        Data lab = JsonUtility.FromJson<Data>(json);
        if (lab == null || lab.version != 1)
            throw new ArgumentException("Expected a v1 SkillMigration input");
        return lab;
    }

#if UNITY_EDITOR
    [MenuItem("Tools/SkillMigration/Import JSON as new asset")]
    public static void Import() {
        string path = EditorUtility.OpenFilePanel("Select validated specification", "", "json");
        if (path.Length == 0) return;
        Data parsed = Parse(File.ReadAllText(path));
        var asset = CreateInstance<SkillMigration>();
        asset.data = parsed;
        AssetDatabase.CreateAsset(asset, AssetDatabase.GenerateUniqueAssetPath("Assets/SkillMigration.asset"));
        AssetDatabase.SaveAssets();
        Selection.activeObject = asset;
    }
    [MenuItem("Tools/SkillMigration/Export selected specification")]
    public static void Export() {
        var asset = Selection.activeObject as SkillMigration;
        if (!asset) throw new ArgumentException("Select a SkillMigration asset");
        string path = EditorUtility.SaveFilePanel("Export specification", "", "spec", "json");
        if (path.Length > 0) File.WriteAllText(path, asset.ToJson());
    }
#endif
}
