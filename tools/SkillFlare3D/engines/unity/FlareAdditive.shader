Shader "SkillFlare3D/Additive" {
 SubShader {
  Tags { "Queue"="Transparent" "RenderType"="Transparent" }
  Pass {
   Blend One One
   Cull Off
   ZWrite Off
   CGPROGRAM
   #pragma vertex vert
   #pragma fragment frag
   #include "UnityCG.cginc"
   struct Output { float4 pos : SV_POSITION; half4 tint : COLOR; };
   Output vert(float4 v : POSITION, half4 c : COLOR) {
    Output o;
    o.pos = UnityObjectToClipPos(v);
    o.tint = c;
    return o;
   }
   half4 frag(Output i) : SV_Target { return i.tint; }
   ENDCG
  }
 }
}
