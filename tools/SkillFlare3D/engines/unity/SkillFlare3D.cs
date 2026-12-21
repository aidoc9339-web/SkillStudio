using System;
using UnityEngine;

public sealed class SkillFlare3D : MonoBehaviour {
    [Serializable] public class Clip {
        public int version, frames;
        public float duration;
        public Node[] nodes;
    }
    [Serializable] public class Node {
        public string name, color;
        public float[] vertices, intensity, keys, emission;
        public bool lit;
        public float metallic, smoothness;
    }
    public TextAsset source;
    public Material additive;
    public Material surface;
    public bool loop;
    Clip clip;
    Mesh[] meshes;
    Transform[] parts;
    float elapsed;

    public static Mesh MakeMesh(Node n) {
        int count = n.vertices.Length / 3;
        if(count % 3 != 0 || !ColorUtility.TryParseHtmlString(n.color, out Color tint))
            throw new ArgumentException("Invalid mesh");
        if(QualitySettings.activeColorSpace == ColorSpace.Linear) tint = tint.linear;
        var vertices = new Vector3[count];
        var triangles = new int[count];
        var colors = new Color[count];
        for(int i=0; i<count; i++){
            int j = i*3;
            vertices[i] = new Vector3(n.vertices[j], n.vertices[j+1], -n.vertices[j+2]);
            colors[i] = tint * new Color(n.intensity[j], n.intensity[j+1], n.intensity[j+2]);
            triangles[i] = count-1-i;
        }
        var mesh = new Mesh {name=n.name, vertices=vertices, colors=colors, triangles=triangles};
        mesh.RecalculateNormals();
        return mesh;
    }
    static Vector3 V(float[] k,int i) => new Vector3(k[i],k[i+1],k[i+2]);
    static Quaternion Q(float[] k,int i) => new Quaternion(-k[i+3],-k[i+4],k[i+5],k[i+6]);
    public static void Pose(Transform t, Node n, float frame, int frames) {
        frame = Mathf.Clamp(frame,0,frames);
        int index=Mathf.Min((int)frame,frames-1), a=index*10,b=a+10;
        float f=frame-index;
        var k=n.keys;
        var p=Vector3.Lerp(V(k,a),V(k,b),f);
        p.z=-p.z;
        t.SetLocalPositionAndRotation(p,Quaternion.Slerp(Q(k,a),Q(k,b),f));
        t.localScale=Vector3.Lerp(V(k,a+7),V(k,b+7),f);
    }
    void Awake(){
        if(!source || !additive) throw new InvalidOperationException("Assign clip JSON and additive material");
        clip=JsonUtility.FromJson<Clip>(source.text);
        if(clip.version!=1 || clip.frames<1 || clip.duration<=0) throw new ArgumentException("Invalid clip");
        parts=new Transform[clip.nodes.Length];
        meshes=new Mesh[parts.Length];
        for(int i=0;i<parts.Length;i++){
            Node n=clip.nodes[i];
            var obj=new GameObject(n.name);
            parts[i]=obj.transform;
            parts[i].SetParent(transform,false);
            obj.AddComponent<MeshFilter>().sharedMesh=meshes[i]=MakeMesh(n);
            var renderer=obj.AddComponent<MeshRenderer>();
            if(n.lit && surface){
                renderer.sharedMaterial=surface;
                var block=new MaterialPropertyBlock();
                block.SetFloat("_Metallic",n.metallic);
                block.SetFloat("_Smoothness",n.smoothness);
                if(n.emission!=null && n.emission.Length==3)
                    block.SetColor("_Glow",new Color(n.emission[0],n.emission[1],n.emission[2]));
                renderer.SetPropertyBlock(block);
                renderer.shadowCastingMode=UnityEngine.Rendering.ShadowCastingMode.TwoSided;
            } else {
                renderer.sharedMaterial=additive;
                renderer.shadowCastingMode=UnityEngine.Rendering.ShadowCastingMode.Off;
            }
        }
    }
    void OnEnable(){ elapsed=0; Seek(0); }
    public void Seek(float seconds){
        elapsed=seconds;
        for(int i=0;i<parts.Length;i++)
            Pose(parts[i],clip.nodes[i],elapsed/clip.duration*clip.frames,clip.frames);
    }
    void Update(){
        elapsed+=Time.deltaTime;
        if(!loop && elapsed>=clip.duration){gameObject.SetActive(false);return;}
        Seek(elapsed%clip.duration);
    }
    void OnDestroy(){
        if(meshes!=null) foreach(var mesh in meshes) if(mesh) Destroy(mesh);
        if(parts!=null) foreach(var part in parts) if(part) Destroy(part.gameObject);
    }
}
