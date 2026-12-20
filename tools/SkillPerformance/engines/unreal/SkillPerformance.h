#pragma once

#include "CoreMinimal.h"
#include "JsonObjectConverter.h"
#include "SkillPerformance.generated.h"

USTRUCT(BlueprintType)
struct FSkillPerformanceFramesItem
{
    GENERATED_BODY()
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Frame{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Ms{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double CpuMs{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double GpuMs{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Particles{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Draws{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    FString Active{};
};

USTRUCT(BlueprintType)
struct FSkillPerformanceData
{
    GENERATED_BODY()
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Version{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double TargetFps{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double ParticleLimit{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double DrawLimit{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    TArray<FSkillPerformanceFramesItem> Frames{};
};

namespace SkillPerformance
{
    inline bool Parse(const FString& Text, FSkillPerformanceData& Data)
    {
        return FJsonObjectConverter::JsonObjectStringToUStruct(Text, &Data, 0, 0) && Data.Version == 1;
    }

    inline bool Write(const FSkillPerformanceData& Data, FString& Text)
    {
        return FJsonObjectConverter::UStructToJsonObjectString(Data, Text);
    }
}
