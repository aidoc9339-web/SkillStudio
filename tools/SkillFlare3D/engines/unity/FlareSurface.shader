Shader "SkillFlare3D/Surface" {
 Properties {
   _Metallic("Metallic", Range(0,1))=0
   _Smoothness("Smoothness", Range(0,1))=0.4
   [HDR] _Glow("Emission",Color)=(0,0,0,1)
 }
 SubShader {
   Tags { "RenderType"="Opaque" }
   Cull Off
   CGPROGRAM
   #pragma surface surf Standard fullforwardshadows addshadow
   #pragma target 3.0
   struct Input { float4 color : COLOR; };
   half _Metallic, _Smoothness;
   half4 _Glow;
   void surf(Input i, inout SurfaceOutputStandard o) {
      o.Albedo=i.color.rgb;
      o.Metallic=_Metallic;
      o.Smoothness=_Smoothness;
      o.Emission=_Glow.rgb;
      o.Alpha=1;
   }
   ENDCG
 }
 FallBack "Diffuse"
}
