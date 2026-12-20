using System;
using UnityEngine;
#if UNITY_EDITOR
using UnityEditor;
using System.IO;
#endif

[CreateAssetMenu(menuName = "SkillTest/Data")]
public class SkillTest : ScriptableObject
{
    [Serializable] public class SkillsItem {
        public string id;
        public string name;
        public double damage;
        public double mana;
        public double cooldownMs;
        public double hits;
    }
    [Serializable] public class ObservedItem {
        public string caseId;
        public bool actual;
    }
    [Serializable] public class Data {
        public double version;
        public double range;
        public SkillsItem[] skills;
        public ObservedItem[] observed;
    }
    public Data data;
    public string ToJson() => JsonUtility.ToJson(data, true);

    public static Data Parse(string json) {
        Data lab = JsonUtility.FromJson<Data>(json);
        if (lab == null || lab.version != 1)
            throw new ArgumentException("Expected a v1 SkillTest input");
        return lab;
    }

#if UNITY_EDITOR
    [MenuItem("Tools/SkillTest/Import JSON as new asset")]
    public static void Import() {
        string path = EditorUtility.OpenFilePanel("Select validated specification", "", "json");
        if (path.Length == 0) return;
        Data parsed = Parse(File.ReadAllText(path));
        var asset = CreateInstance<SkillTest>();
        asset.data = parsed;
        AssetDatabase.CreateAsset(asset, AssetDatabase.GenerateUniqueAssetPath("Assets/SkillTest.asset"));
        AssetDatabase.SaveAssets();
        Selection.activeObject = asset;
    }
    [MenuItem("Tools/SkillTest/Export selected specification")]
    public static void Export() {
        var asset = Selection.activeObject as SkillTest;
        if (!asset) throw new ArgumentException("Select a SkillTest asset");
        string path = EditorUtility.SaveFilePanel("Export specification", "", "spec", "json");
        if (path.Length > 0) File.WriteAllText(path, asset.ToJson());
    }
#endif
}
