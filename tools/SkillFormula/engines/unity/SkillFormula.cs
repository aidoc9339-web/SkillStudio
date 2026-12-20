using System;
using UnityEngine;
#if UNITY_EDITOR
using UnityEditor;
using System.IO;
#endif

[CreateAssetMenu(menuName = "SkillFormula/Data")]
public class SkillFormula : ScriptableObject
{
    [Serializable] public class VariablesItem {
        public string name;
        public double value;
    }
    [Serializable] public class Data {
        public double version;
        public string expression;
        public string axis;
        public double start;
        public double end;
        public double step;
        public string expected;
        public double maxJump;
        public VariablesItem[] variables;
    }
    public Data data;
    public string ToJson() => JsonUtility.ToJson(data, true);

    public static Data Parse(string json) {
        Data lab = JsonUtility.FromJson<Data>(json);
        if (lab == null || lab.version != 1)
            throw new ArgumentException("Expected a v1 SkillFormula input");
        return lab;
    }

#if UNITY_EDITOR
    [MenuItem("Tools/SkillFormula/Import JSON as new asset")]
    public static void Import() {
        string path = EditorUtility.OpenFilePanel("Select validated specification", "", "json");
        if (path.Length == 0) return;
        Data parsed = Parse(File.ReadAllText(path));
        var asset = CreateInstance<SkillFormula>();
        asset.data = parsed;
        AssetDatabase.CreateAsset(asset, AssetDatabase.GenerateUniqueAssetPath("Assets/SkillFormula.asset"));
        AssetDatabase.SaveAssets();
        Selection.activeObject = asset;
    }
    [MenuItem("Tools/SkillFormula/Export selected specification")]
    public static void Export() {
        var asset = Selection.activeObject as SkillFormula;
        if (!asset) throw new ArgumentException("Select a SkillFormula asset");
        string path = EditorUtility.SaveFilePanel("Export specification", "", "spec", "json");
        if (path.Length > 0) File.WriteAllText(path, asset.ToJson());
    }
#endif
}
