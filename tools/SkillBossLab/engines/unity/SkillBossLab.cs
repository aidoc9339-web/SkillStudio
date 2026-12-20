using System;
using UnityEngine;
#if UNITY_EDITOR
using UnityEditor;
using System.IO;
#endif

[CreateAssetMenu(menuName = "SkillBossLab/Data")]
public class SkillBossLab : ScriptableObject
{
    [Serializable] public class HazardsItem {
        public string shape;
        public double x;
        public double y;
        public double size;
        public double angle;
        public double spread;
        public double warningMs;
        public double startMs;
        public double endMs;
    }
    [Serializable] public class Data {
        public double version;
        public double width;
        public double height;
        public double startX;
        public double startY;
        public double stepMs;
        public double speed;
        public double steps;
        public double radius;
        public HazardsItem[] hazards;
    }
    public Data data;
    public string ToJson() => JsonUtility.ToJson(data, true);

    public static Data Parse(string json) {
        Data lab = JsonUtility.FromJson<Data>(json);
        if (lab == null || lab.version != 1)
            throw new ArgumentException("Expected a v1 SkillBossLab input");
        return lab;
    }

#if UNITY_EDITOR
    [MenuItem("Tools/SkillBossLab/Import JSON as new asset")]
    public static void Import() {
        string path = EditorUtility.OpenFilePanel("Select validated specification", "", "json");
        if (path.Length == 0) return;
        Data parsed = Parse(File.ReadAllText(path));
        var asset = CreateInstance<SkillBossLab>();
        asset.data = parsed;
        AssetDatabase.CreateAsset(asset, AssetDatabase.GenerateUniqueAssetPath("Assets/SkillBossLab.asset"));
        AssetDatabase.SaveAssets();
        Selection.activeObject = asset;
    }
    [MenuItem("Tools/SkillBossLab/Export selected specification")]
    public static void Export() {
        var asset = Selection.activeObject as SkillBossLab;
        if (!asset) throw new ArgumentException("Select a SkillBossLab asset");
        string path = EditorUtility.SaveFilePanel("Export specification", "", "spec", "json");
        if (path.Length > 0) File.WriteAllText(path, asset.ToJson());
    }
#endif
}
