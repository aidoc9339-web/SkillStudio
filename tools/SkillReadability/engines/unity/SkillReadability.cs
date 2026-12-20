using System;
using UnityEngine;
#if UNITY_EDITOR
using UnityEditor;
using System.IO;
#endif

[CreateAssetMenu(menuName = "SkillReadability/Data")]
public class SkillReadability : ScriptableObject
{
    [Serializable] public class Focus {
        public double x;
        public double y;
        public double w;
        public double h;
    }
    [Serializable] public class Data {
        public double version;
        public string mode;
        public double columns;
        public double rows;
        public double frames;
        public double threshold;
        public double screenLimit;
        public double focusLimit;
        public Focus focus;
    }
    public Data data;
    public string ToJson() => JsonUtility.ToJson(data, true);

    public static Data Parse(string json) {
        Data lab = JsonUtility.FromJson<Data>(json);
        if (lab == null || lab.version != 1)
            throw new ArgumentException("Expected a v1 SkillReadability Data input");
        return lab;
    }

#if UNITY_EDITOR
    [MenuItem("Tools/SkillReadability/Import JSON as new asset")]
    public static void Import() {
        string path = EditorUtility.OpenFilePanel("Select validated specification", "", "json");
        if (path.Length == 0) return;
        Data parsed = Parse(File.ReadAllText(path));
        var asset = CreateInstance<SkillReadability>();
        asset.data = parsed;
        AssetDatabase.CreateAsset(asset, AssetDatabase.GenerateUniqueAssetPath("Assets/SkillReadability.asset"));
        AssetDatabase.SaveAssets();
        Selection.activeObject = asset;
    }
    [MenuItem("Tools/SkillReadability/Export selected specification")]
    public static void Export() {
        var asset = Selection.activeObject as SkillReadability;
        if (!asset) throw new ArgumentException("Select a SkillReadability asset");
        string path = EditorUtility.SaveFilePanel("Export specification", "", "spec", "json");
        if (path.Length > 0) File.WriteAllText(path, asset.ToJson());
    }
#endif
}
