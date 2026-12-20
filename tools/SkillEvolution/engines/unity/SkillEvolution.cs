using System;
using UnityEngine;
#if UNITY_EDITOR
using UnityEditor;
using System.IO;
#endif

[CreateAssetMenu(menuName = "SkillEvolution/Data")]
public class SkillEvolution : ScriptableObject
{
    [Serializable] public class Nodes {
        public string id;
        public string name;
        public double level;
        public double cost;
        public string[] requires;
    }
    [Serializable] public class Data {
        public double version;
        public double level;
        public double budget;
        public string[] owned;
        public Nodes[] nodes;
    }
    public Data data;
    public string ToJson() => JsonUtility.ToJson(data, true);

    public static Data Parse(string json) {
        Data lab = JsonUtility.FromJson<Data>(json);
        if (lab == null || lab.version != 1)
            throw new ArgumentException("Expected a v1 SkillEvolution Data input");
        return lab;
    }

#if UNITY_EDITOR
    [MenuItem("Tools/SkillEvolution/Import JSON as new asset")]
    public static void Import() {
        string path = EditorUtility.OpenFilePanel("Select validated specification", "", "json");
        if (path.Length == 0) return;
        Data parsed = Parse(File.ReadAllText(path));
        var asset = CreateInstance<SkillEvolution>();
        asset.data = parsed;
        AssetDatabase.CreateAsset(asset, AssetDatabase.GenerateUniqueAssetPath("Assets/SkillEvolution.asset"));
        AssetDatabase.SaveAssets();
        Selection.activeObject = asset;
    }
    [MenuItem("Tools/SkillEvolution/Export selected specification")]
    public static void Export() {
        var asset = Selection.activeObject as SkillEvolution;
        if (!asset) throw new ArgumentException("Select a SkillEvolution asset");
        string path = EditorUtility.SaveFilePanel("Export specification", "", "spec", "json");
        if (path.Length > 0) File.WriteAllText(path, asset.ToJson());
    }
#endif
}
